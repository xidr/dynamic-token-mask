---
title: "Reuse existing owners"
created: 2026-12-08
updated: 2026-12-08
tags: [principles]
status: active
source: ../decisions/2026-12-08-module-architecture-and-principles.md
---

# Reuse existing owners

Trace callers before changing or extracting a shared operation. Reuse an existing owner where its inputs, authority, side effects and recovery match. Keep caller-specific policy with its caller.

## Check

For a change shared by the picker, editor or public API, trace two real callers when available. Record what must agree, where their permissions or behavior differ, and how each reaches the owner. [Component boundaries](../architecture/component-boundaries.md)

[Local adoption decision](../decisions/2026-12-08-module-architecture-and-principles.md)
