import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createFixture } from './fixture.js';

// Opt in through test:github. The normal E2E suite never pushes to GitHub.
const repo = process.env.SHEPHERD_TEST_REPO;
const token = process.env.GITHUB_TOKEN;
if (!repo || !/^[\w-]+\/[\w.-]+$/.test(repo) || !token) {
  throw new Error('Set SHEPHERD_TEST_REPO=owner/repo and GITHUB_TOKEN for live GitHub tests');
}

beforeAll(() => {
  const metadata = JSON.parse(
    execFileSync('gh', ['api', '--hostname', 'github.com', 'repos/' + repo], {
      encoding: 'utf8',
      env: { ...process.env, GH_TOKEN: token },
    })
  );
  expect(metadata.full_name.toLowerCase()).toBe(repo.toLowerCase());
  if (!metadata.private)
    throw new Error('Use a private fixture so Git reads require authentication');
  expect(metadata.permissions.push).toBe(true);
});

it.each(['ssh', 'https'])(
  'checks out, commits, pushes and fetches over %s',
  (protocol) => {
    const env: NodeJS.ProcessEnv = {
      PATH: process.env.PATH,
      SSH_AUTH_SOCK: process.env.SSH_AUTH_SOCK,
      GITHUB_TOKEN: token,
      GH_TOKEN: token,
      SHEPHERD_GITHUB_PROTOCOL: protocol,
      SHEPHERD_GITHUB_ENTERPRISE_BASE_URL: 'github.com',
      GIT_TERMINAL_PROMPT: '0',
    };
    const fixture = createFixture({ env });
    const work = fixture.repoDir(repo);
    const ref = 'refs/heads/' + fixture.id;
    const tracking = 'refs/remotes/origin/' + fixture.id;

    function git(...args: string[]) {
      return execFileSync('git', args, { cwd: work, env, encoding: 'utf8', timeout: 30000 }).trim();
    }

    function remoteTip() {
      return git('ls-remote', '--refs', 'origin', ref).split(/\s+/)[0];
    }

    try {
      const migration = fixture.migration('checkout-apply');
      env.XDG_CONFIG_HOME = migration;
      mkdirSync(path.join(migration, 'git'));
      writeFileSync(
        path.join(migration, 'git', 'config'),
        [
          '[user]',
          'name = Shepherd integration',
          'email = shepherd@example.invalid',
          '[credential "https://github.com"]',
          'helper =',
          'helper = !gh auth git-credential',
          '',
        ].join('\n')
      );

      const checkout = () => {
        expect(fixture.runCLI('checkout', migration, '--repos', repo)).toContain(
          'Checked out 1 out of 1 repos'
        );
      };
      checkout();
      const url = protocol === 'ssh' ? 'git@github.com:' : 'https://github.com/';
      expect(git('remote', 'get-url', 'origin')).toBe(url + repo + '.git');
      expect(git('remote', 'get-url', '--push', 'origin')).toBe(url + repo + '.git');
      expect(git('branch', '--show-current')).toBe(fixture.id);
      const parent = git('rev-parse', 'HEAD');
      writeFileSync(path.join(work, fixture.id + '.txt'), fixture.id, { flag: 'wx' });
      fixture.runCLI('commit', migration);
      const commit = git('rev-parse', 'HEAD');
      expect(git('rev-parse', 'HEAD^')).toBe(parent);
      expect(remoteTip()).toBe('');
      try {
        fixture.runCLI('push', migration);
        expect(remoteTip()).toBe(commit);

        // The shallow clone tracks only the default branch. Require a fresh fetch.
        git('config', '--add', 'remote.origin.fetch', '+' + ref + ':' + tracking);
        git('update-ref', '-d', tracking);
        checkout();
        expect(git('rev-parse', tracking)).toBe(commit);
      } finally {
        // A lease prevents cleanup from deleting another writer's commit.
        if (remoteTip())
          git('push', '--force-with-lease=' + ref + ':' + commit, 'origin', ':' + ref);
        expect(remoteTip()).toBe('');
      }
    } finally {
      fixture.cleanup();
    }
  },
  120000
);
