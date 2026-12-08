---
title: Conditional writes
created: 2026-12-08
updated: 2026-12-08
tags: [architecture, diagram]
status: active
---

# Conditional writes

How do save and remove protect the record an editor loaded? At `b288b0f`, `MaskStore.save` validates and copies the draft, while `MaskStore.remove` validates the exact source path. Both call `#write`, which copies any expected record before queuing. Invalid inputs can throw synchronously. An omitted `expected` accepts any current record, `null` requires absence, and a supplied record must match the canonical record at the target path. [MaskStore.save, remove and #write](../../../../scripts/mask-store.mjs)

```mermaid
flowchart TD
  Save["save: validateMask(input)"] --> Queue["#write: validate expected record and enqueue"]
  Remove["remove: validateSource(src)"] --> Queue
  Queue --> Auth{"#canWrite(): ready GM?"}
  Auth -->|No| Reject["Reject caller’s promise"]
  Auth -->|Yes| Read["#read: validate collection from settings.get"]
  Read -->|Invalid| Reject
  Read -->|Valid| Expect{"Expectation omitted or equal to current record at src?"}
  Expect -->|No| Conflict["Reject with MaskConflictError"]
  Expect -->|Yes| Op{"Which operation was queued?"}
  Op -->|Save| Same{"Canonical mask already stored?"}
  Same -->|Yes| Copy["Return structuredClone(mask)"]
  Same -->|No| Put["records.set, then #persist at required version"]
  Put -->|Success| Copy
  Put -->|Failure| Reject
  Op -->|Remove| Deleted{"records.delete(src)?"}
  Deleted -->|No| Absent["Return false without writing"]
  Deleted -->|Yes| Persist["#persist at current version"]
  Persist -->|Success| Removed["Return true"]
  Persist -->|Failure| Reject
```

Both operations persist the whole collection through `settings.set`. Save raises the version only when a shape or border requires it. Remove preserves the version even when deleting the last record. An absent key returns `false` only after the expectation check passes. If the editor expected a record that another client already deleted, it receives `MaskConflictError`. [Storage implementation](../../../../scripts/mask-store.mjs) · [Editor conflict handler](../../../../scripts/mask-editor.mjs)

A failed write reaches the caller while `result.catch` keeps the local queue usable. Two GMs have separate queues, so both can pass the check before either settings write completes. The store tests cover stale saves and removals, absent-key removal, version preservation, and recovery after a failed write. [Conditional write and persistence tests](../../../../tests/mask-store.test.mjs)

[Parent workflow: Save from the picker](../03-workflows/save-from-picker.md) · [Parent workflow: Remove a mask and reload](../03-workflows/remove-and-reload.md) · [Owning subject](../../state-and-authority.md) · [Evidence and pending checks](../../migration-baseline.md)
