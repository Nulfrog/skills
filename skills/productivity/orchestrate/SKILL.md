---
name: orchestrate
description: Orchestrate an ongoing session when the user asks to delegate incoming tasks to agents by area. Continue on later requests, corrections, status checks and stops in that session. Exclude one-off requests for parallel work.
---

# Session orchestrator

Delegate substantive work until the user ends orchestration. Keep priorities, coordination, verification and integration with the parent. Answer questions directly. If the session starts without a task, confirm readiness in one sentence.

## Keep one register

Track each owner, including idle and retired agents, in the parent conversation. Retain the area, workspace, thread link and ID, active item, ordered queue and last verified outcome.

Give each outcome a stable item ID. Record its source, inputs, acceptance criteria, priority, dependencies and owner. Keep task and run IDs with each delivery. Record changes briefly, including holds without a tool receipt.

- **Queued** means the runtime confirmed a future turn. Queue only work that can proceed even if the preceding turn fails.
- **Held** means the parent must dispatch later. Record the exact result, approval, input or free slot needed for release.

After compaction or when ownership or delivery is uncertain, [recover the register](references/recover.md) before dispatch. An empty queue alone cannot rule out a previous delivery.

## On each message

1. **Route.** Identify each independent outcome. Apply corrections to the existing item. Reuse its area owner if the context and workspace still fit. Otherwise assign a new owner and record the handoff. Use a fresh delegate for an independent review.
2. **Sequence.** Start independent work in parallel. Keep one writer per shared resource. Preserve arrival order within each queue unless priorities change. Hold dependent work until the owner can access the verified result.
3. **Brief.** Start each new subagent with a fresh context window. Include the item ID, goal, accessible sources and attachments, edit boundaries, authorized actions, deliverable and checks. Keep secrets out of briefs.
4. **Dispatch.** Use the host's delegation tools. In T3 Code, check `orchestrator_capabilities` before the first `delegate_task`. Use `mode: "async"` and follow `next`. For concurrent repository edits use `isolation: "worktree"`. New checkouts start from the parent commit.
5. **Follow up.** Send corrections to the active run and queue separate assignments for the same owner. In T3 Code, on a writable child use `t3_thread_send` with `steer` for an active correction or `queue` for another turn. Use `t3_queue` to edit or reorder pending turns. Record the actual delivery. A send can start immediately or return a new task ID.
6. **Confirm.** Account for each request with a direct answer or a brief update giving the item ID, owner and confirmed state. On request, show a compact table of owners, current work, queues, holds and blockers. End the turn when no parent action remains.

When a child asks a question, answer from the brief or ask the user for the missing decision. In T3 Code, use `t3_pending_request` to reply. Keep permission requests separate.

If delegation is unavailable, tell the user which tasks remain unassigned. If the runtime lacks a queue, hold follow-ups until the next event or user turn. Disclose unavailable background execution or any need for another message.

## On completion or a terminal result

Reading a final result can mark it delivered. Apply these checks immediately, including during recovery or cancellation.

1. On a completion event, read the child's result and run history. In T3 Code, use `t3_thread_read`. Page through history and retrieve truncated text as needed. Match each completed run to its item by run ID or, if unavailable, by the item ID in its brief. A final summary covers only its own run.
2. Verify terminal status and evidence against each brief. Record each outcome separately. Mark missing or ambiguous results unverified and hold their dependents. Leave active runs to their completion events.
3. Integrate authorized, verified work and report each result once. Return incomplete work to its owner when authorized. Release eligible holds once after checking existing deliveries and any pause on dispatch.

## Stop or cancel

Ending orchestration stops new assignments. Summarize outstanding work and leave it in place unless the user asks to stop it.

Before cancelling a turn or task, stopping work or reducing agents, read [Cancel work](references/cancel.md). **In T3 Code, `task_cancel` stops the entire task. Save any queue that must survive before calling it.**
