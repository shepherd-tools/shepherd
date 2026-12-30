import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createFixture } from './fixture.js';

it('terminates a stalled CLI and its Git child at the deadline', async () => {
  const files = createFixture();
  const dir = files.migration('checkout-apply');
  const preload = path.join(dir, 'stall.mjs');
  const pids = path.join(dir, 'pids');
  const fixture = createFixture({ preload: pathToFileURL(preload).href });
  try {
    // Git waits for EOF on a pipe held open by the CLI.
    writeFileSync(
      preload,
      `
      import { spawn } from 'node:child_process';
      import { writeFileSync } from 'node:fs';
      const git = spawn('git', ['hash-object', '--stdin']);
      writeFileSync(new URL('./pids', import.meta.url), JSON.stringify([process.pid, git.pid]));
      await new Promise(resolve => git.on('close', resolve));
    `
    );
    await expect(fixture.runCLIWithTimeout(1500, 'version')).rejects.toThrow('version timed out');
    for (const pid of JSON.parse(readFileSync(pids, 'utf8'))) {
      // Reaping a terminated process can lag behind delivery of the signal.
      for (let attempt = 0; attempt < 40; attempt++) {
        try {
          process.kill(pid, 0);
        } catch (error) {
          if ((error as NodeJS.ErrnoException).code === 'ESRCH') break;
          throw error;
        }
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      expect(() => process.kill(pid, 0)).toThrow();
    }
  } finally {
    fixture.cleanup();
    files.cleanup();
  }
}, 10000);
