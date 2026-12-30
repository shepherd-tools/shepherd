# Agent instructions

## Dependency management

Every dependency uplift must include a fresh installation, a regenerated
`package-lock.json`, and a full test-suite run after installation.

1. Update the intended dependency versions in `package.json`.
2. Remove `node_modules` and `package-lock.json`, then install all dependencies,
   including development dependencies, to regenerate the lockfile:

   ```sh
   rm -rf node_modules
   rm -f package-lock.json
   npm install --include=dev
   ```

   `npm update` or `npm ci` alone does not satisfy this requirement: the uplift
   must refresh dependency resolution from `package.json` with a fresh install.

3. Run lint, build, and the full unit and end-to-end test suites against the fresh
   installation:

   ```sh
   npm run lint
   npm run build
   npm test -- --runInBand
   npm run e2e-test -- --runInBand
   ```

   Run both test suites in full. Targeted tests and CLI smoke checks are
   supplementary and do not replace either suite. Ensure the end-to-end test
   prerequisites are available before running it.

4. Review and include both `package.json` and the regenerated `package-lock.json`
   in the change. Report the validation results, including any failures, skipped
   tests, or blocked checks. If a required suite cannot run, report the blocker
   and leave validation explicitly incomplete.
