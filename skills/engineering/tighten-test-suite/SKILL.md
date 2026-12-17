---
name: tighten-test-suite
description: Measure a test suite, tighten slow harnesses and redundant tests, and prove every risk boundary still kills a mutant.
disable-model-invocation: true
---

# Tighten Test Suite

Make an existing test suite **tight**: fast, deterministic, and low-overhead without losing protection on real behaviour. Speed and case count are goals; every change stays only when measurements prove a win and every affected risk boundary still kills a **mutant** by turning a surviving test **red** on the intended assertion.

## Knobs

Settle four knobs before touching anything. Default any knob the user omitted and state the values:

| Knob | Values | Default |
| --- | --- | --- |
| **Mode** | `audit`, `apply` | `audit` |
| **Base** | Commit SHA or branch ref | Remote default branch HEAD, resolved to one full SHA |
| **Policy** | `exact-duplicates`, `consolidate`, `two-tier` | `consolidate` |
| **Target** | Optional wall-time or size goal | None (proof always outranks any target) |

**Policy implies edit scope:**

- `exact-duplicates`: test files and test helpers only (cheaper independent setup plus strict duplicates).
- `consolidate`: test files and test helpers (merges overlapping tests on the same seam and replaces combinatorial repetition with boundary cases).
- `two-tier`: everything in `consolidate`, plus test runner configs, task-cache inputs, CI workflows, and docs to split a **tight** local sanity suite from the full CI suite.

Production application code and package dependencies stay intact across all policies. List any production-code speedup or production leak in the report for a separate pull request.

## Process

### 1. Lock

Settle the knobs, resolve **Base** to one full commit SHA, and work in an isolated checkout at that SHA using offline synthetic data. Verify `HEAD` matches **Base** before running anything.

*Done when the knobs, full Base SHA, and isolated checkout path are recorded.*

### 2. Reconcile inventory

Dispatch an inventory subagent with a **fresh context window** so later editing steps stay out of view. Its sole job is to discover every test runner, package script, standalone script test, CI job, and env-gated, browser, or database check from the repository itself, then run them and compare all tracked test files against the files that actually executed.

*Done when every tracked test file is classified in a ledger as `executed`, `skipped`, `env-gated`, or `orphaned`, with the runner and command that proves it.*

### 3. Baseline

Record matched uncached timings at **Base**, naming every cache layer bypassed (both test-result caches and build or task caches). Record medians across repeated clean runs along with machine specs and worker counts for both local default parallelism and the repository's discovered CI runner parallelism.

When baseline reveals a flake or teardown leak (such as an unclosed client, timer, or port):

- If **Mode** is `apply` and the leak lives strictly in test code, fix it and verify stability before starting optimization batches.
- If **Mode** is `audit` or the leak lives in production code, record it as a gap and tell the user to investigate production leaks with `diagnosing-bugs`.

*Done when baseline timings, file and case counts, worker counts, bypassed cache layers, and flake disposition are recorded.*

### 4. Rank and confirm boundaries

Rank opportunities by expected time saved, run frequency, and risk, keeping test-scope items separate from deferred production-code ideas.

- In `audit` mode, stop here and emit the report following [REPORT.md](REPORT.md).
- In `apply` mode, list the distinct risk boundaries in scope (such as authentication, permissions, tenant isolation, persistence and recovery, external IO or webhooks, and critical rendered output) and confirm that list with the user before deleting or merging any test.

*Done when the audit report is delivered (in `audit` mode) or the user confirms the risk-boundary list (in `apply` mode).*

### 5. Tighten in batches

Work one ranked area or harness change at a time, verifying each batch before starting the next. Read [VERIFICATION.md](VERIFICATION.md) for benchmark pairing, coverage tripwires, order-shuffle checks, and the **mutant** protocol.

- **Harness, isolation, fixture, or runner changes:** run paired `AB/BA/AB` benchmarks with the noise gate at both local and CI parallelism.
- **Consolidation and deduplication:** batch by area. When folding sequential checks into cohesive journey tests, call the Skill tool with "tdd" and keep assertions at public seams. Run a before/after coverage diff as a cheap tripwire, run an order-shuffle check, and kill a **mutant** at each affected risk boundary in a disposable copy so a surviving test goes **red** on the intended assertion.
- **Two-tier split:** under `Policy = two-tier`, follow [TWO-TIER.md](TWO-TIER.md) to split the **tight** local command from the full CI suite and run a post-split reconcile ledger.
- **Config, isolation, or CI review:** whenever a batch changes runner config, test isolation, cache config, or CI workflows, dispatch an independent reviewer subagent with a **fresh context window** to check for silent skips, missing CI checks, and production-code drift before keeping the batch.

Revert any batch that fails its verification gate and continue with the next ranked idea.

*Done when every kept batch passes its verification gate and every rejected batch is cleanly restored.*

### 6. Sweep and report

Search active docs, scripts, and CI workflows for every deleted or renamed test path, update them, and spot-check the updated commands. Re-run full uncached verification (all tests, typechecking, linting, and repo checks) against **Base** and emit the final report following [REPORT.md](REPORT.md).

*Done when zero stale test paths remain in active docs, scripts, or CI, full verification passes cleanly, and every added, removed, renamed, or skipped test is accounted for.*
