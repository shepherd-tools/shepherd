import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createFixture } from './fixture.js';

function signal(pid: number, action: 0 | 'SIGKILL') {
  try {
    return process.kill(pid, action);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ESRCH') return false;
    throw error;
  }
}

it('terminates a stalled CLI and its independent child at the deadline', async () => {
  const files = createFixture();
  const dir = files.migration('checkout-apply');
  const preload = path.join(dir, 'stall.mjs');
  const pids = path.join(dir, 'pids');
  const fixture = createFixture({ preload: pathToFileURL(preload).href });
  function recordedPids(): number[] {
    return JSON.parse(readFileSync(pids, 'utf8'));
  }

  try {
    // The child must survive a parent-only kill so the test detects an orphan.
    writeFileSync(
      preload,
      `
      import { spawn } from 'node:child_process';
      import { writeFileSync } from 'node:fs';
      const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
      writeFileSync(new URL('./pids', import.meta.url), JSON.stringify([process.pid, child.pid]));
      await new Promise(resolve => child.on('close', resolve));
    `
    );
    await expect(fixture.runCLIWithTimeout(1500, 'version')).rejects.toThrow('version timed out');
    const processes = recordedPids();
    expect(processes).toHaveLength(2);
    for (const pid of processes) {
      // Reaping a terminated process can lag behind delivery of the signal.
      for (let attempt = 0; attempt < 40 && signal(pid, 0); attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 25));
      }
      expect(signal(pid, 0)).toBe(false);
    }
  } finally {
    try {
      if (existsSync(pids)) {
        for (const pid of recordedPids()) signal(pid, 'SIGKILL');
      }
    } finally {
      fixture.cleanup();
      files.cleanup();
    }
  }
}, 10000);
