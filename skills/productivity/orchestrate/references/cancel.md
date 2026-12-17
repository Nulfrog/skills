# Cancel work

Choose the scope the user requested. Pause dispatch to affected owners. Verify any terminal results using [On completion](../SKILL.md#on-completion-or-a-terminal-result). Use the host's queue and cancellation controls. The tool names below apply to T3 Code. Treat a cancellation request as pending until a terminal result arrives. If the host cannot stop only the requested work, report the wider effect before taking action.

## One queued item

Remove only the requested item. In T3 Code, use `t3_queue` with `action: "cancel"`, the child `threadId` and `queuedRunId`. Record confirmation. If the write fails, check the queue and run history. Stop an active run only if the request covers it. Leave a completed result intact.

## Whole agent or all work

Stop each affected active task with the host's cancellation tool (`task_cancel` in T3 Code). Cancel any remaining queued turns in scope and close corresponding parent holds. Record confirmed outcomes and outstanding effects. For a stop or reduction in agent count, start no replacements and restart no stopped work.

## One active item while later work continues

1. **Save the queue.** In the parent record, preserve every page of `t3_queue` list in send order. Keep item and run IDs, dependencies, attachment references and recoverable briefs. Use `t3_queue` read and refer to original sends and edits for truncated text. Keep source pointers in the record so private material stays out of status updates. Record affected descendants and PR watches.
2. **Confirm the target.** Use `t3_thread_read` and the dispatch receipt to match the active run to its task. If the target finished, leave its successor alone. If uncertain, hold and resolve the mismatch. Otherwise call `task_cancel` with the confirmed task ID. Record the receipt.
3. **Reconcile after termination.** Compare the snapshot with child history and the current queue. Check partial edits, turns that started during cancellation, descendants and watches. Keep finished results and surviving deliveries. Flag effects that need attention.
4. **Restore once.** In saved order, send only authorized, unfinished work with no surviving delivery. Check current priorities and dependencies first. Hold items with uncertain delivery, missing inputs or unclear ownership. Preserve stable item IDs and record new task and run IDs beside old ones. Finish when every saved item is accounted for. Resume dispatch for the remaining work.
