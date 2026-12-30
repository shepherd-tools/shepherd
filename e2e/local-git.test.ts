import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createFixture } from './fixture.js';

const repo = 'example/project';

describe('Local Git workflows', () => {
  let fixture: ReturnType<typeof createFixture>;
  let env: NodeJS.ProcessEnv;
  let migration: string;
  let remote: string;
  let seed: string;
  let work: string;

  function git(dir: string, ...args: string[]) {
    return execFileSync('git', args, { cwd: dir, env, encoding: 'utf8', stdio: 'pipe' }).trim();
  }

  function run(command: string, ...args: string[]) {
    return fixture.runCLI(command, migration, ...args);
  }

  function checkout() {
    expect(run('checkout', '--repos', repo)).toContain('Checked out 1 out of 1 repos');
  }

  function publish(branch: string) {
    git(seed, 'commit', '--allow-empty', '-m', 'Independent change');
    git(seed, 'push', remote, 'HEAD:refs/heads/' + branch);
    return git(seed, 'rev-parse', 'HEAD');
  }

  beforeEach(() => {
    env = {
      PATH: process.env.PATH,
      LC_ALL: 'C',
      SHEPHERD_GITHUB_ENTERPRISE_URL: 'fixture.invalid',
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_ALLOW_PROTOCOL: 'file',
      GITHUB_TOKEN: 'offline-fixture',
      SHEPHERD_GITHUB_PROTOCOL: 'https',
      SHEPHERD_GITHUB_ENTERPRISE_BASE_URL: 'fixture.invalid',
    };
    fixture = createFixture({
      env,
      preload: pathToFileURL(path.join(__dirname, 'local-github.mjs')).href,
    });
    migration = fixture.migration('checkout-apply');
    env.XDG_CONFIG_HOME = migration;
    const config = path.join(migration, 'git', 'config');
    mkdirSync(path.dirname(config));
    remote = path.join(migration, 'origin.git');
    seed = path.join(migration, 'seed');
    work = fixture.repoDir(repo);

    // file:// preserves the CLI's shallow clone behavior. Restrict all Git traffic to disk.
    git(
      migration,
      'config',
      '--file',
      config,
      'url.' + pathToFileURL(remote).href + '.insteadOf',
      'https://fixture.invalid/' + repo + '.git'
    );
    git(migration, 'config', '--file', config, 'user.name', 'Fixture');
    git(migration, 'config', '--file', config, 'user.email', 'fixture@example.invalid');
    git(migration, 'init', '--bare', '-b', 'main', remote);
    git(migration, 'init', '-b', 'main', seed);
    writeFileSync(path.join(seed, 'existing.txt'), 'original');
    git(seed, 'add', 'existing.txt');
    git(seed, 'commit', '-m', 'Initial commit');
    git(seed, 'push', remote, 'main');
    checkout();
  });

  afterEach(() => fixture.cleanup());

  it('clones the default revision and fetches later changes on repeated checkout', () => {
    const initial = git(remote, 'rev-parse', 'main');
    expect(git(work, 'rev-parse', 'HEAD')).toBe(initial);
    expect(git(work, 'branch', '--show-current')).toBe(fixture.id);
    expect(git(work, 'rev-parse', '--is-shallow-repository')).toBe('true');
    const next = publish('main');
    checkout();
    expect(git(work, 'rev-parse', 'origin/main')).toBe(next);
    expect(git(work, 'rev-parse', 'HEAD')).toBe(initial);
  });

  it('applies, commits and pushes only the expected change', () => {
    const parent = git(work, 'rev-parse', 'HEAD');
    run('apply');
    expect(readFileSync(path.join(work, 'testfile.js'), 'utf8')).toBe('some content\n');
    expect(git(work, 'status', '--porcelain')).toBe('?? testfile.js');
    run('commit');
    expect(git(work, 'rev-parse', 'HEAD^')).toBe(parent);
    expect(git(work, 'log', '-1', '--format=%s')).toMatch(/^feat: test migration\s+\[shepherd\]$/);
    expect(git(work, 'diff', '--name-only', parent, 'HEAD')).toBe('testfile.js');
    expect(git(work, 'status', '--porcelain')).toBe('');
    run('push');
    expect(git(remote, 'rev-parse', fixture.id)).toBe(git(work, 'rev-parse', 'HEAD'));
    expect(git(remote, 'rev-parse', 'main')).toBe(parent);
  });

  it('protects independent remote commits until explicitly forced', () => {
    // A shallow clone tracks only main. Track the migration branch for the safety check.
    git(work, 'config', 'remote.origin.fetch', '+refs/heads/*:refs/remotes/origin/*');
    const other = publish(fixture.id);
    expect(run('push')).toContain('Found non-Shepherd commits');
    expect(git(remote, 'rev-parse', fixture.id)).toBe(other);
    run('push', '--force');
    expect(git(remote, 'rev-parse', fixture.id)).toBe(git(work, 'rev-parse', 'HEAD'));
  });

  it('reports a server rejection and preserves the remote tip', () => {
    const other = publish(fixture.id);
    git(remote, 'config', 'receive.denyNonFastForwards', 'true');
    expect(run('push', '--force')).toContain('non-fast-forward');
    expect(git(remote, 'rev-parse', fixture.id)).toBe(other);
  });

  it('resets staged, unstaged and untracked changes while preserving HEAD', () => {
    const head = git(work, 'rev-parse', 'HEAD');
    const file = path.join(work, 'existing.txt');
    writeFileSync(file, 'staged');
    git(work, 'add', 'existing.txt');
    writeFileSync(file, 'unstaged');
    writeFileSync(path.join(work, 'untracked.txt'), 'untracked');
    run('reset');
    expect(git(work, 'status', '--porcelain')).toBe('');
    expect(readFileSync(file, 'utf8')).toBe('original');
    expect(git(work, 'rev-parse', 'HEAD')).toBe(head);
  });
});
