---
title: Adopted project principles
created: 2026-12-08
updated: 2026-12-08
tags: [principles, workflow]
status: active
---

# Adopted project principles

Use the linked local rule or decision to check what the maintainer has adopted.

| Subject | Local rule and source |
|---|---|
| System independence | Keep the masking feature usable independently of the host game system. [Standalone module](../decisions/2026-10-22-standalone-module.md) |
| Languages | Write project notes and commits in English and keep English and Russian UI keys aligned. [Agent hard rules](../../AGENTS.md#hard-rules) · [Key parity check](../how-to/develop-and-validate.md) |
| Regression evidence | Begin bug fixes with a failing test or document why the runner cannot reproduce the issue. Verify rendering claims in a designated world. [Agent hard rules](../../AGENTS.md#hard-rules) |
| Live delivery | Prepare a linked task worktree. Obtain approval before merging into the served checkout. The user handles pushes. [Local merge procedure](../how-to/merge-a-task-branch.md) |
| Soft game rules | Warn before confirmation and keep the result marked. Enforce permission and schema guards strictly. [Accepted warning policy](../decisions/2026-11-23-warn-not-block.md) |

For a new standing rule, record the maintainer’s approval, fill in the shared principle blank and register the local note here. See [Write project notes](../how-to/write-notes.md#templates).
