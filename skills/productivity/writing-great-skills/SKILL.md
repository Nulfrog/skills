---
name: writing-great-skills
description: Use when creating, revising or simplifying a reusable agent skill.
---

# Writing great skills

## Start with the request

Identify the result the user can check and the decision a capable agent might get wrong. Check existing skills and project rules. Treat missing details as inputs.

## Write the smallest useful draft

Use this format in the target skills directory. One action can fit in one section. Keep a fixed order only where changing it could cause a failure.

```markdown
---
name: <skill-name>
description: "<What the skill does and when to use it.>"
---

# <Task>

<What the user receives and how to check it.>

## <Action>

<What the agent must decide or do. How to tell when it is done.>
<If approval is required, say where to stop and what permits the next action.>
```

## Cut and review

For each instruction, ask “What would the agent do differently without this?” Cut defaults and repetition. Link to shared rules.

If the user requests the council or a review by Fable and Opus, start each reviewer with a fresh context window. Give both the same request and draft for independent, read-only review. Fable identifies omissions that could cause a specific failure. Opus challenges unnecessary steps. The original author weighs both against the request and revises once.

## Check the result

Walk through one matching request and one near miss without taking external actions. Check the result and where the agent stops. Save the skill as `<skill-name>/SKILL.md`. Show an example prompt and report any untested behaviour.
