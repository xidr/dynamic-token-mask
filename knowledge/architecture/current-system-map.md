---
title: "Module map"
created: 2026-12-08
updated: 2026-12-08
tags: [architecture]
status: active
---

# Module map

At `dc9a20d`, the [manifest](../../module.json) loads one browser entry point, [scripts/main.js](../../scripts/main.js). Module `dynamic-token-mask` version 0.1.0 declares Foundry 14 as its minimum, English and Russian locales, and a stylesheet. It declares no verified build, required game system, dependency or pack.

A GM chooses an image and saves a frame. Foundry stores that frame once per world under the exact image path. Each ready client derives eligible token textures locally. Other modules and macros can access the store and editor through the module API installed during `init`. Writes require a ready GM client. Historical build and role evidence is indexed in the [implementation baseline](migration-baseline.md).

[Module context diagram](diagrams/01-system/module-context.md) · [Architecture overview](_overview.md)
