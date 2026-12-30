import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createFixture } from './fixture.js';

const testRepos = ['aorinevo/shepherd-test-repo-1', 'aorinevo/shepherd-test-repo-2'];

describe('CLI End-to-End Tests', () => {
  let fixture: ReturnType<typeof createFixture>;

  beforeEach(() => {
    fixture = createFixture();
  });

  afterEach(() => {
    fixture.cleanup();
  });

  it('should display help information', () => {
    expect(fixture.runCLI('--help')).toMatchSnapshot();
  });

  it('should display version information', () => {
    expect(fixture.runCLI('version').trim()).toMatch(/^\d+\.\d+\.\d+/);
  });

  it('should successfully run checkout on a migration targeting a single repo', () => {
    const migration = fixture.migration('checkout-apply');
    expect(fixture.runCLI('checkout', migration)).toMatchSnapshot();
  });

  it('should successfully run checkout on a migration targeting multiple repos', () => {
    const migration = fixture.migration('checkout-apply');
    const output = fixture.runCLI('checkout', migration, '--repos=' + testRepos.join(','));
    expect(output).toContain('Checked out 2 out of 2 repos');
    for (const repo of testRepos) expect(output).toContain(repo);
  });

  it('should successfully run apply on a migration', () => {
    const migration = fixture.migration('checkout-apply');
    const repos = ['shepherd-tools/shepherd', ...testRepos];
    const checkout = fixture.runCLI('checkout', migration, '--repos=' + repos.join(','));
    expect(checkout).toContain('Checked out 3 out of 3 repos');

    const output = fixture.runCLI('apply', migration);
    for (const repo of repos) {
      expect(output).toContain(repo);
      const file = path.join(fixture.repoDir(repo), 'testfile.js');
      expect(readFileSync(file, 'utf8')).toBe('some content\n');
    }
  });
});
