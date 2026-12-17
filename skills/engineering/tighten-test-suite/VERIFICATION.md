# Verification protocols

Use these protocols during Step 5 of `tighten-test-suite`. Match the protocol to the kind of change.

## Paired benchmarks (harness, isolation, fixture, and runner changes)

1. Warm up the last accepted version `A` and candidate `B` equally on a quiet machine with no concurrent benchmark jobs.
2. Bypass every cache layer (both test-result caches and task/build caches) and run three alternating pairs: `AB`, `BA`, `AB`.
3. Compute paired gain and relative range for each side:
   - `gain = 100 * (A - B) / A`
   - `range(X) = 100 * (max(X) - min(X)) / median(X)`
4. Reject noisy runs where `range(A) > 5%` or `range(B) > 5%`.
5. Keep `B` when it wins all three pairs and median paired gain exceeds both the noise and the target threshold (5% on the first pass; 2% on follow-up ideas only when both ranges stay under 2%).
6. When the suite runs on constrained CI runners, repeat the comparison at the discovered CI worker count as well as local default parallelism.

## Coverage tripwire

Before running mutants on a consolidation batch, compare before/after line and branch coverage for the affected area. Investigate any unexpected drop immediately. Coverage is a cheap tripwire only: a line that stays covered can still lose its only assertion.

## Mutant protocol (proving every boundary still goes red)

For every confirmed risk boundary affected by deleted, merged, or re-scaffolded tests:

1. Create a disposable copy of the repository (outside the working tree) so live edits stay clean.
2. Inject one targeted **mutant** in the disposable copy that breaks the exact rule guarded by that boundary. For multi-field rules, ensure a second field cannot mask the mutant.
3. Run the surviving test suite for that area and verify that a named surviving test goes **red** on the intended assertion (a build failure, syntax error, or timeout proves nothing).
4. Remove the mutant and confirm the same test passes cleanly.
5. For changed setup helpers, also confirm a valid input succeeds through the new setup so a passing refusal test is not masking an unrelated crash.

Where the repository's ecosystem has a mutation testing tool (such as Stryker, mutmut, or cargo-mutants), you may use it inside the disposable copy to surface surviving mutants faster. Keep the targeted risk-boundary mutant checks as the acceptance gate.

## Order-shuffle check

Run every modified test suite with randomized test order to catch hidden shared state.

- Prefer the runner's built-in shuffle flag when one exists.
- If the runner requires an external shuffle plugin that is not installed in the repository, install and run it inside the disposable copy only so repository dependencies stay intact.
