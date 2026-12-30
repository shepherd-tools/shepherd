# Agent instructions

## Dependency management

Every dependency uplift must include a fresh installation, a regenerated
`package-lock.json`, a full test-suite run after installation, and an assessment
of its impact on audit findings and build performance. Include those assessments
in the PR description as required by the repository-wide requirements below.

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

## End-to-end validation for every change

For every change, including documentation and configuration changes, run the
full `npm run e2e-test -- --runInBand` suite on every Node.js version in the CI
matrix. Targeted tests and CLI smoke checks do not replace this requirement.
Ensure the suite's prerequisites are available, and report each Node.js version
and its results, including failures, skipped tests, or blocked checks. If any
required run cannot be completed, explain the blocker and mark validation
incomplete. The separate authenticated GitHub suite is not part of this default
suite and has its own prerequisites.

## Pull request descriptions

These baseline requirements apply to every PR, including code, dependency,
configuration, and documentation changes. Put the following in the PR description
itself; chat replies, comments, and linked reports may supplement it but do not
replace it:

- The problem or purpose and the resulting behavior, with relevant scope and
  compatibility considerations.
- Validation commands and results, including failures, skipped tests, and blocked
  checks. Distinguish checks that ran from checks that were not run.
- A populated audit impact table and an explanation of findings, following the
  procedure below.
- A populated build performance impact table and an explanation of the measured
  change, following the procedure below.
- Material risks, limitations, and follow-up work.

Capture the audit and build baselines from the PR base commit in an isolated
checkout, installing its committed lockfile with `npm ci --include=dev`. Compare
that baseline with the proposed change using the procedures below. For changes
that do not uplift dependencies, use a fresh `npm ci --include=dev` installation
for the proposed change as well; dependency uplifts must follow the lockfile
regeneration procedure above.

Include both tables even when no impact is expected or dependencies are
unchanged. Report measured results rather than assuming zero change. If a check
is blocked, retain its table, mark affected values as `Not measured`, and explain
the blocker and incomplete validation. Never invent measurements or omit a table
because the change seems small.

Keep the description current as the PR changes. Rerun an assessment when its
inputs change, and state which commits were assessed. Existing measurements may
be retained for later edits that cannot affect the result, such as changes only
to `AGENTS.md` or the PR description, with that limitation stated explicitly.

### Audit impact

Run `npm audit --json` and `npm audit --omit=dev --json` against both the base and
updated lockfiles using the same npm version, registry, and audit options. Capture
the results close together so advisory database changes do not distort the
comparison. An audit exit code indicating vulnerabilities is a finding to report;
a network or registry error is a blocked check, not a zero count.

Include this table in the PR description, with each delta calculated as updated
minus base. Use the vulnerability counts reported by npm consistently rather
than mixing them with counts of advisories or dependency paths.

| Severity | Base: all | Updated: all | Delta: all | Base: production | Updated: production | Delta: production |
| -------- | --------- | ------------ | ---------- | ---------------- | ------------------- | ----------------- |
| Low      | —         | —            | —          | —                | —                   | —                 |
| Moderate | —         | —            | —          | —                | —                   | —                 |
| High     | —         | —            | —          | —                | —                   | —                 |
| Critical | —         | —            | —          | —                | —                   | —                 |
| Total    | —         | —            | —          | —                | —                   | —                 |

Explain which findings were resolved, introduced, or remain, identifying affected
packages and whether they are direct or transitive dependencies. Assess any
new findings or severity increases even if the overall count falls. Explain
remaining remediation and whether it requires changes beyond the PR's scope.
Keep observed findings distinct from any assumptions about exploitability.

### Build performance impact

Compare `npm run build` on the base and updated checkouts using the same machine,
Node.js and npm versions, environment, and measurement method. Use the fresh
dependency installation for each checkout. Run one untimed warm-up followed by at
least five timed builds per checkout, removing the generated `lib/` directory
before every build. Run builds sequentially without concurrent tests or installs.

Include this table in the PR description. Report elapsed wall-clock time, the
median, and the minimum–maximum range. Calculate the median's absolute and
percentage change relative to the base; positive changes mean slower builds.

| Metric                 | Base | Updated | Change |
| ---------------------- | ---- | ------- | ------ |
| Median clean build (s) | —    | —       | —      |
| Clean build range (s)  | —    | —       | —      |
| Number of timed builds | —    | —       | —      |

Record the compared commit IDs, machine/platform, Node.js and npm versions, and
any measurement limitations. Explain material regressions and avoid attributing
small timing differences to the change when they may be measurement noise. If
either assessment is blocked, include the table with unavailable values marked
explicitly and report the blocker; do not invent results.
