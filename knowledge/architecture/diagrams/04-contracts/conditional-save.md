---
title: Conditional save
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Conditional save

Source revision `dc9a20d`. [MaskStore.save and #write](../../../../scripts/mask-store.mjs) validate and copy inputs before enqueueing. An omitted expectation permits any current record, null expects an absent record, and a record expects canonical equality at the proposed path. Invalid input can throw synchronously. An identical record returns a copy without writing. Older supported collections retain their version until the saved shape or border needs a newer one. A stale snapshot rejects the queued operation and the editor shows a conflict. Each client owns a separate queue. Another GM can write between a read and a set. [Queue and compatibility tests](../../../../tests/mask-store.test.mjs)

```mermaid
flowchart TD
    I[Draft and expectation] --> V{Valid inputs?}
    V -->|No| F[Reject invalid input]
    V -->|Yes| Q[Wait for local write queue]
    Q --> G{Ready GM?}
    G -->|No| X[Reject write]
    G -->|Yes| C[Read and validate collection]
    C -->|Invalid| X
    C -->|Valid| A{Expectation satisfied?}
    A -->|No| M[MaskConflictError]
    A -->|Yes| B{Record changed?}
    B -->|No| O[Return record copy]
    B -->|Yes| W[Persist entire collection]
    W -->|Success| O
    W -->|Failure| X
```

[Parent view](../03-workflows/save-from-picker.md) · [Owning subject](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
