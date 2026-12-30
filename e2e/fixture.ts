import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { dump, load } from 'js-yaml';

const cli = path.resolve(__dirname, '../lib/cli.js');

export function createFixture() {
  const root = mkdtempSync(path.join(tmpdir(), 'shepherd-e2e-'));
  const id = path.basename(root);

  function migration(name: string) {
    const source = path.join(__dirname, 'assets', name, 'shepherd.yml');
    const spec = load(readFileSync(source, 'utf8')) as Record<string, unknown>;
    writeFileSync(path.join(root, 'shepherd.yml'), dump({ ...spec, id }));
    return root;
  }

  function runCLI(...args: string[]) {
    return execFileSync(process.execPath, [cli, ...args], {
      encoding: 'utf8',
      env: { ...process.env, SHEPHERD_DOT_DIRECTORY: root },
    });
  }

  return {
    migration,
    runCLI,
    repoDir: (repo: string) => path.join(root, id, 'repos', repo),
    cleanup: () => rmSync(root, { recursive: true, force: true }),
  };
}
