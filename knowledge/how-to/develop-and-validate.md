---
title: Develop and validate
created: 2026-10-22
updated: 2026-12-08
tags: [development, validation]
status: active
source: Project setup conversation and existing server knowledge, 2026-10-22
---

# Develop and validate

**TL;DR:** The module loads directly as browser JavaScript without a build step. Validate changed files locally, then verify implemented behavior in a designated Foundry test world.

## Details

From the module root:

```bash
git status --short
node --check scripts/main.js
python3 -m json.tool module.json > /dev/null
python3 -m json.tool lang/en.json > /dev/null
python3 -m json.tool lang/ru.json > /dev/null
```

Check that every script, stylesheet and language path in `module.json` exists and that translation keys match. Add focused tests for new behavior; do not infer runtime compatibility from syntax checks.

Run `node --test` for the full suite or `node --test tests/mask-store.test.mjs` for storage. Run `node --check` on each changed JavaScript module. No build or lint tool is configured.

```python
# Run with python3 from the module root.
import json
from pathlib import Path
def read(path):
    return json.loads(Path(path).read_text())
def keys(obj, prefix=()):
    return {path for k, v in obj.items() for path in
            (keys(v, prefix + (k,)) if isinstance(v, dict) else [prefix + (k,)])}
manifest = read("module.json")
for path in manifest["esmodules"] + manifest["styles"] + [x["path"] for x in manifest["languages"]]:
    assert Path(path).is_file(), path
assert keys(read("lang/en.json")) == keys(read("lang/ru.json"))
```

For runtime testing, agree on a test world, enable the module there when authorized and reload the browser after script changes. Check browser errors and the actual token behavior. A newly added module may need Foundry to rediscover installed packages; request a restart only if needed and authorized. Keep campaign activation and service restarts under the user's control.

For authorized browser checks, follow [Use Playwright MCP for Foundry checks](use-playwright-mcp-for-foundry.md) for isolated GM and player sessions, HTML snapshots and screenshots of the rendered canvas. Record observed results and pending steps for each role.

Before marking a Foundry version verified in the manifest, exercise the implemented behavior on that version. Record useful findings and known compatibility limits in the knowledge base.

## Editor smoke check

Use the runtime case in [Check an enabled Foundry module](../../../knowledge-base/how-to/check-a-foundry-module.md). Record the designated host, Foundry build, module revision and roles for this run. The [environment note](../reference/environment.md) records the current test-world arrangements.

As GM, open **Portrait Mask Editor** in Configure Settings, frame a dedicated static portrait and save. Confirm the editor closes and one green success notification appears on the GM client. Compare the rendered crop on two matching tokens in the GM and player sessions. Reopen the editor to verify persistence, remove the mask and confirm the original art returns on both clients. The [editor verification procedure](verify-portrait-mask-editor.md) owns the fixtures, role checks and recorded observations.

## Related

- [Environment](../reference/environment.md)
- [Module overview](../topics/module/_overview.md)
- [Verify static token masks in Foundry](verify-static-token-masks.md)
- [Verify the portrait mask editor in Foundry](verify-portrait-mask-editor.md)
