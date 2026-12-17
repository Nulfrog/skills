## What it does

`tighten-test-suite` audits a repository's tests, speeds up slow harnesses, consolidates redundant test cases, and optionally splits a **tight** local sanity check from a full CI suite. Speed and case count are goals, while killing a **mutant** at every affected risk boundary is the fixed limit: a change stays only when measurements prove an improvement and a surviving test still turns **red** on the intended assertion.

Production application code and dependencies stay intact throughout the run. Any speedup that requires changing production code is recorded for its own pull request, and any production leak found during baseline is handed off rather than patched inline.

## When to reach for it

You invoke this by typing `/tighten-test-suite`; the [agent](https://www.aihero.dev/ai-coding-dictionary/agent) will not reach for it on its own.

| Situation | How to invoke it |
| --- | --- |
| Slow suite, unclear why | Run with the default `audit` mode to get a reconciled file ledger, uncached timings, and ranked candidates with zero edits. |
| Bloated or repetitive tests | Run with `apply` and `consolidate` to tighten harnesses, merge overlapping tests onto public seams, and prove each risk boundary still goes red. |
| Heavy browser or replay tests slowing every agent edit | Run with `apply` and `two-tier` to split a fast local sanity command from the full pull-request CI suite. |

Where it is confusable with siblings:

- To write new behaviour test-first, use [tdd](https://aihero.dev/skills-tdd).
- To chase one stubborn failure or production flake, use [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs).
- To survey module structure rather than the test suite, use [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture).

## Knobs and the mutant gate

Three leading words drive the skill: **tight** (the fast, low-overhead feedback loop you want), **mutant** (a deliberate fault injected into a disposable copy), and **red** (the binary proof that a surviving test still fails on the intended assertion).

Four knobs set the run up front: **Mode** (`audit` or `apply`), **Base** (resolved to one full commit SHA), optional **Target**, and **Policy**, which works as a ladder that sets edit scope automatically:

| Policy | Scope and behaviour |
| --- | --- |
| `exact-duplicates` | Test files and test helpers only: cheaper independent setup and strict duplicate removal. |
| `consolidate` | Test files and test helpers: merges overlapping tests on the same seam and replaces combinatorial repetition with boundary cases. |
| `two-tier` | Everything in `consolidate`, plus test runner configs, task-cache inputs, CI workflows, and docs to separate fast local checks from full CI. |

Before any test is deleted or merged, the skill confirms the list of risk boundaries with you (such as authentication, permissions, tenant isolation, persistence, external IO, and critical output). Each batch then clears a coverage tripwire, an order-shuffle check, and a **mutant** check at every affected boundary.

## Common questions

**Why does it default to `audit` mode?**

Because agents guess wrong about where test time goes until they measure it. An uncollected test file, a hidden CI script check, or one slow browser setup often outweighs hundreds of small unit tests. Reconciling tracked files against executed files first gives you the real bottlenecks before anything changes.

**Why does the inventory step run in a separate subagent?**

When later pruning steps sit in the same [context window](https://www.aihero.dev/ai-coding-dictionary/context-window), models tend to rush the inventory to get to editing. Giving the inventory [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent) a fresh context window keeps it focused on classifying every tracked test file.

**What happens if the best speedup requires a production code change?**

The skill leaves production code alone and lists the idea in the deferred section of its report so it can go through its own pull request and review.

**Why does `two-tier` check branch protection?**

Splitting a fast local suite from a full CI suite creates a silent risk: if pull requests do not require the full CI check, the fast local tier quietly becomes the only gate. Checking branch protection surfaces that gap immediately.

## It's working if

- Every tracked test file appears in the reconciled ledger as `executed`, `skipped`, `env-gated`, or `orphaned`.
- Matched uncached timings show wall time, file counts, and case counts separately, including CI-constrained worker counts where relevant.
- Every confirmed risk boundary lists the mutant injected, the surviving test that went red, and the exact assertion.
- `git diff --name-only` shows zero production application files and zero dependency changes.
- Active docs, scripts, and CI workflows contain no references to deleted or renamed test paths.

## Where it fits

`tighten-test-suite` is **periodic maintenance**, the test-suite counterpart to [improve-codebase-architecture](https://aihero.dev/skills-improve-codebase-architecture). Run it when local feedback loops slow down or after a burst of feature work piles up redundant tests. Its neighbours:

- [tdd](https://aihero.dev/skills-tdd) supplies the public-seam discipline used when consolidating tests into cohesive journeys.
- [diagnosing-bugs](https://aihero.dev/skills-diagnosing-bugs) takes over when baseline uncovers a production flake or leak rather than a test-only teardown bug.
- [retro](https://aihero.dev/skills-retro) captures lasting environment improvements after a session.

For which skill fits a situation, [ask-matt](https://aihero.dev/skills-ask-matt) is the router over the whole set.
