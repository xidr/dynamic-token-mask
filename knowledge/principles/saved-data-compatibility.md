---
title: "Saved data compatibility"
created: 2026-12-08
updated: 2026-12-08
tags: [principles]
status: active
source: ../decisions/2026-12-08-module-architecture-and-principles.md
---

# Saved data compatibility

Preserve the meaning of records already saved in a world, including image identity, geometry and border defaults. For a changed format, specify its version, reader, writer and migration trigger in the [storage reference](../reference/mask-storage.md).

## Check

Read an existing record through the normal API, make the relevant write, and reopen it. Check preserved fields and permissions. Where a write may fail, check recovery after rejection and retry. [Compatibility record](../architecture/content-and-compatibility.md)

[Local adoption decision](../decisions/2026-12-08-module-architecture-and-principles.md)
