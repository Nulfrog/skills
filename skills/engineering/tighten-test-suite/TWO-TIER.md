# Two-tier test suites (local sanity vs full CI)

Follow this reference when `Policy = two-tier`.

## Splitting by slow boundary

Separate tests by execution boundary rather than duplicating test files:

- **Fast local tier (`test`):** pure unit tests, domain and contract tests, and lightweight integration tests that give a **tight** edit loop after agent or developer changes.
- **Full CI tier (`test:full`):** every test in the repository, including browser/PDF rendering, container or database suites, and slow multi-step replays.

Keep direct focused runs working with no extra flags: invoking the native runner against a single heavy test file must run that file normally so agents can verify targeted changes before pushing.

## Post-split reconcile

After splitting the two tiers, re-run the full inventory reconciliation and confirm:

1. Every tracked test file runs in the full tier with zero newly orphaned files.
2. Tests that require external binaries (such as headless browsers) fail fast with a clear setup message when the binary is absent, rather than silently skipping.
3. Task-runner cache configs declare external file inputs read by tests for both the fast and full tasks.

## CI triggers and branch protection

Configure CI so the full tier is a real gate, not an optional script:

1. Trigger the full tier on non-draft pull requests, pushes to the default branch, and manual dispatch. Keep concurrency cancellation enabled on pull requests.
2. Split slow serial verification steps (such as typechecking and linting) into parallel jobs where safe, and gate expensive unrelated app builds on pull requests by changed paths only when skipped jobs still report clean status checks.
3. Check whether branch protection requires the full-tier CI check on pull requests. If branch protection is absent or does not require the full-tier check, flag it explicitly in the report so the fast local tier does not silently become the only gate.
4. Update repository agent instructions (`AGENTS.md` / `CLAUDE.md`) and READMEs to state what `test` vs `test:full` runs, and instruct agents to run the targeted heavy test file locally whenever they edit a heavy subsystem.
