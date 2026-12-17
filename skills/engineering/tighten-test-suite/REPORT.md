# Report format

Present the audit or final verification report concisely in chat, or write it to a Markdown file in the OS temp directory when the inventory is large and link its absolute path.

Include every section below:

1. **Run conditions:** Base SHA, head SHA (in `apply` mode), mode, policy, optional target, machine specs, runtime versions, worker counts (local and CI), and every cache layer bypassed.
2. **Inventory summary:** total tracked test files vs executed, skipped, env-gated, and orphaned files, plus any baseline flakes fixed or handed off to `diagnosing-bugs`.
3. **Matched uncached deltas:** keep **files**, **cases**, and **elapsed wall time** in separate columns, and keep **focused**, **package**, and **full-suite** timings separate. Include CI-constrained worker timings where measured. Under `two-tier`, show both fast local and full CI rows.
4. **Boundary mutant ledger** (in `apply` mode): one row per confirmed risk boundary listing the mutant injected, the surviving test that went **red**, and the exact assertion.
5. **Experiments log:** accepted batches and rejected ideas, with raw timings and the reason each was kept or reverted.
6. **Stale path sweep** (in `apply` mode): docs, scripts, and CI files updated for deleted or renamed test paths, plus spot-check results.
7. **Untried and deferred ideas:** remaining test ideas not attempted, any branch-protection gaps under `two-tier`, and production-code speedups deferred for separate pull requests.
