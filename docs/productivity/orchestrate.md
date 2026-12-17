## What it does

`orchestrate` gives each area of work a [subagent](https://www.aihero.dev/ai-coding-dictionary/subagent) that can take follow-ups throughout the session. You keep sending requests in one conversation. The coordinating [agent](https://www.aihero.dev/ai-coding-dictionary/agent) tracks who owns each task and checks each result before it tells you the work is done.

## When to reach for it

Type `/orchestrate` or ask the agent to delegate incoming tasks by area for the rest of the session. A single request to run several tasks in parallel applies only to that request.

## Prerequisites

Your tool must support delegation. Background work, queue controls and automatic completion updates depend on the host.

## Follow one task through the queue

Suppose you are reviewing a website. You ask one agent to improve the navigation and another to check the setup instructions. While they work, you send more feedback.

| Your message | What happens |
| --- | --- |
| “Keep the existing navigation order.” | The navigation agent gets a correction to its current task. |
| “Also check the footer links.” | The navigation agent gets a separate task. It can check the footer even if the navigation changes fail. |
| “Take screenshots of the new navigation.” | The coordinator holds this task until it verifies the changes and the assigned agent can access them. |

## Common questions

**Can I keep sending work while an agent is busy?**

Yes. A queued item has a confirmed place in the host's queue. A held item stays with the coordinator, which records what must happen before it can send the task. If the host needs another message to continue, the coordinator tells you.

**Will the same agent handle related research?**

Yes, when it still has the right context and access. An independent review goes to a fresh agent.

**How do I end the session?**

Ask to end orchestration to stop assigning new work and get a summary. To stop work already in progress, say which tasks to cancel.

## It's working if

- You can ask who owns a task and see what is running, queued or held.
- A correction updates the original task without creating a duplicate.
- Each completed task has its own result, even when one agent handles several requests.

## Where it fits

This is a standalone skill for work that arrives over time. For a single research question, use [research](https://aihero.dev/skills-research). For help choosing a workflow, use [ask-matt](https://aihero.dev/skills-ask-matt).
