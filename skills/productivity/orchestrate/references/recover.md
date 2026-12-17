# Recover the register

Pause new dispatch while reconciling uncertain entries. Use the host's available history, delivery receipts and queue records. The tool names below apply to T3 Code. If a record is unavailable, keep the affected item on hold until you can confirm its state. Verify any terminal results as described in [On completion](../SKILL.md#on-completion-or-a-terminal-result).

1. Read the parent history with `t3_thread_read`. Include the activity view for tool receipts. Reconstruct the latest user instructions, owners, item IDs, changes, holds and release conditions in order.
2. If child identities are missing, page through `t3_thread_list` with `includeSubagents: true` in the relevant project and environment. Match parent or delegation IDs and dispatch receipts. Titles alone are insufficient.
3. For confirmed children, compare history and active runs with every page of `t3_queue` list. Match item IDs to deliveries, reassignments and individual run results. Preserve holds that exist only in the parent.
4. For an interrupted cancellation, check the original stop scope, saved queue and cancellation receipt. Rebuild a missing snapshot from sends and edits. Resume [Cancel work](cancel.md) at the last confirmed step. Restore work only after confirmed termination and only when the original scope permits it.

Resume dispatch for reconciled items. Report remaining gaps and hold uncertain work until its ownership and delivery are clear.
