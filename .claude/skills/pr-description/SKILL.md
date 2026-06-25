---
name: pr-description
description: Draft a pull request title and body from workspace changes, prioritizing git diffs when available and falling back to inspected files when the workspace is not a git repository.
---

# PR Description Skill

Use this skill when the user asks for a PR description, release note summary, change log, or a review-ready summary of current work.

## Objective

Turn the current code changes into a concise, accurate PR message that explains:
- what changed
- why it changed
- how it was implemented
- how it was validated
- any known limitations or follow-up work

## Workflow

1. Find the change source of truth.
- Prefer git-aware signals first: staged/unstaged changed files, diffs, or explicit user-provided diff context.
- If the workspace is not a git repository, state that clearly and fall back to reading the files that were explicitly mentioned, recently edited, or obviously relevant to the request.

2. Read only the smallest set of files needed.
- Focus on files that directly express user-facing behavior, data flow, error handling, or documentation changes.
- Avoid broad repo exploration when a local slice is enough to explain the change.

3. Extract PR-ready facts.
- Behavior changes
- New routes, UI states, or recovery flows
- Documentation updates
- Validation performed
- Risks, assumptions, and gaps

4. Write the PR message.
- Do not invent tests, diffs, or motivations that were not verified.
- If validation was limited, say so directly.
- If git is unavailable, say the message is based on inspected workspace files rather than an actual git diff.

## Writing Rules

- Prefer a specific action-oriented title.
- Keep the summary short and outcome-focused.
- Group related changes together rather than listing every file.
- Mention implementation details only when they help reviewers understand impact.
- Include testing only if it was actually run or clearly verified.
- Call out constraints such as missing git history, missing tests, or inferred scope.

## Default Output Format

### Title
<single-line PR title>

### Summary
<1 short paragraph>

### Changes
- <change group 1>
- <change group 2>
- <change group 3>

### Validation
- <check performed>
- <check performed or note that no automated validation was run>

### Notes
- <risk, limitation, or follow-up>

## Fallback Behavior

If no git diff is available:
- say that the workspace is not a git repository
- base the PR message on inspected files only
- avoid phrases like "this diff" or "the patch" unless an actual diff was provided

## Review Bar

The final PR description should help a reviewer answer these questions quickly:
- What changed for users or developers?
- Where is the risky behavior?
- Was the change validated?
- Is anything still missing?