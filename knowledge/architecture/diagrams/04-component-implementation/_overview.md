---
title: "Level 4 · Component implementation"
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagrams]
status: active
---

# Level 4 · Component implementation

These diagrams follow shipped code at `b288b0f`. Each starts at a store or renderer entry point and follows the branches that produce the caller-visible result. Open the parent workflow for the sequence across components.

- [Conditional save](conditional-save.md) — Read when: tracing what happens to a stale edit.
- [Ring subject selection](ring-subject-selection.md) — stored and prepared subject paths. Read when: choosing the mask key and the source pixels.
- [Transition target lifetime](transition-target-lifetime.md) — guarded substitution and release. Read when: checking which texture a completing context may restore.

[Previous level](../03-workflows/_overview.md) · [Related subject](../../content-and-compatibility.md) · [Architecture assignment](../../_overview.md#project-agent-assignment)
