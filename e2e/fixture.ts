import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { dump, load } from 'js-yaml';

const cli = path.resolve(__dirname, '../lib/cli.js');

export function createFixture(options: { env?: NodeJS.ProcessEnv; preload?: string } = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'shepherd-e2e-'));
  const id = path.basename(root);

  function migration(name: string) {
    const source = path.join(__dirname, 'assets', name, 'shepherd.yml');
    const spec = load(readFileSync(source, 'utf8')) as Record<string, unknown>;
    writeFileSync(path.join(root, 'shepherd.yml'), dump({ ...spec, id }));
    return root;
  }

  function invocation(args: string[]) {
    const nodeArgs = options.preload ? ['--import', options.preload] : [];
    return {
      argv: [...nodeArgs, cli, ...args],
      env: { ...(options.env ?? process.env), SHEPHERD_DOT_DIRECTORY: root },
    };
  }

  function runCLI(...args: string[]) {
    const { argv, env } = invocation(args);
    return execFileSync(process.execPath, argv, { stdio: 'pipe', encoding: 'utf8', env });
  }

  function runCLIWithTimeout(timeoutMs: number, ...args: string[]): Promise<string> {
    const { argv, env } = invocation(args);
    const windows = process.platform === 'win32';
    return new Promise((resolve, reject) => {
      // On POSIX, put the CLI and its Git/SSH children in their own process group.
      const child = spawn(process.execPath, argv, {
        env,
        detached: !windows,
        stdio: ['ignore', 'pipe', 'pipe'],
      });
      let stdout = '';
      let stderr = '';
      child.stdout.setEncoding('utf8').on('data', (chunk) => (stdout += chunk));
      child.stderr.setEncoding('utf8').on('data', (chunk) => (stderr += chunk));
      const timer = setTimeout(() => {
        try {
          if (child.pid) {
            if (windows) {
              execFileSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { timeout: 5000 });
            } else {
              process.kill(-child.pid, 'SIGKILL');
            }
          }
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code !== 'ESRCH') {
            child.kill('SIGKILL');
            reject(error);
            return;
          }
        }
        reject(new Error(`Shepherd ${args[0]} timed out after ${timeoutMs} ms`));
      }, timeoutMs);
      child.once('error', (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.once('close', (code, signal) => {
        clearTimeout(timer);
        if (code === 0) resolve(stdout);
        else reject(new Error(`Shepherd ${args[0]} exited with ${signal ?? code}: ${stderr}`));
      });
    });
  }

  return {
    id,
    migration,
    runCLI,
    runCLIWithTimeout,
    repoDir: (repo: string) => path.join(root, id, 'repos', repo),
    cleanup: () => rmSync(root, { recursive: true, force: true }),
  };
}
