---
title: Conditional save
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Conditional save

How does `MaskStore.save` keep a stale editor from overwriting the record it loaded? At `b288b0f`, `save` copies the draft and `#write` copies any expected record before queuing. Invalid inputs can throw synchronously. An omitted `expected` accepts any current record, `null` requires absence, and a supplied record must match the canonical record at `mask.src`. [MaskStore.save, #write and #persist](../../../../scripts/mask-store.mjs)

```mermaid
flowchart TD
  Save["MaskStore.save: validateMask(input)"] --> Queue["#write: validate expected record, then enqueue on #queue"]
  Queue --> Auth{"#canWrite(): ready GM?"}
  Auth -->|No| Reject["Reject the caller’s promise"]
  Auth -->|Yes| Read["#read: validate collection from settings.get"]
  Read -->|Invalid collection| Reject
  Read -->|Valid| Expect{"Expectation omitted or equal to current record at mask.src?"}
  Expect -->|No| Conflict["Reject with MaskConflictError"]
  Expect -->|Yes| Same{"Canonical mask already stored?"}
  Same -->|Yes| Copy["Return structuredClone(mask)"]
  Same -->|No| Write["records.set, then #persist via settings.set"]
  Write -->|Success| Copy
  Write -->|Failure| Reject
```

`#persist` writes the whole collection, keeping its version or raising it when a shape or border requires it. The editor displays a conflict on `MaskConflictError`. A failed write reaches the caller while `result.catch` keeps the local queue usable. Two GMs have separate queues, so both can pass the check before either settings write completes. [Editor conflict handler](../../../../scripts/mask-editor.mjs) · [Storage implementation](../../../../scripts/mask-store.mjs)

The store tests exercise expected absence, a caller mutating its queued snapshot, stale shape-only edits, and recovery after a failed settings write. [Conditional write and persistence tests](../../../../tests/mask-store.test.mjs)

[Parent view](../03-workflows/save-from-picker.md) · [Owning subject](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
