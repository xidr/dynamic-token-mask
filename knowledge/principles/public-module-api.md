---
title: "Public module API"
created: 2026-12-08
updated: 2026-12-08
tags: [principles]
status: active
source: ../decisions/2026-12-08-module-architecture-and-principles.md
---

# Public module API

Preserve documented API discovery, readiness, arguments, results, errors and permissions. Route public writes through the same checks as UI writes. Specify a versioned transition for incompatible changes.

## Check

Exercise the affected public entry point and compare it with its ordinary caller. For a mask-store change, check the returned record or error and which role can write. Use the existing [storage API reference](../reference/mask-storage.md).

[Local adoption decision](../decisions/2026-12-08-module-architecture-and-principles.md)
