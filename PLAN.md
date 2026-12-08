# Document the existing Dynamic Token Mask architecture

Document the behavior shipped at `dc9a20d7b1d1f0af8991acab8e12c5cb29665be6` on branch `task/document-existing-architecture`. The architect owns the source traces, diagrams and documentation review. The first batch crosses several components and uses the standard tier. The scope is documentation of the existing module.

Start at the [project assignment](knowledge/architecture/_overview.md#project-agent-assignment) and follow the [documentation procedure](knowledge/how-to/architecture/document-existing-architecture.md) and [adopted principles](knowledge/principles/_overview.md). Record the source revision, automated evidence and dated Foundry observations separately. Carry unknown revisions, untested roles and unresolved callers forward as explicit gaps.

## Batch 1. Follow one mask save through four diagram levels

1. Pin the baseline in [Implementation baseline](knowledge/architecture/migration-baseline.md). Inventory the manifest, lifecycle hooks, settings, public API and runtime callers. Identify declared compatibility and the Foundry builds and host systems recorded in existing observations. Compare the earlier mask-edit trace at `7bdd703` with the pinned code.
2. Trace the GM's picker action through image loading, editor draft, geometry, expected snapshot, queued setting write and change notification to matching token art on each client. Record the path and symbol at each handoff and link the relevant tests and role observations.
3. Write one Markdown diagram page in each [diagram level](knowledge/architecture/_overview.md#diagrams). Level 1 places the module among Foundry, clients and API consumers. Level 2 names the owners and labels what crosses each component boundary. Level 3 follows the save in time from GM input to player-visible art. Level 4 specifies the conditional write, including its inputs, permitted writer, result, stale-edit behavior and queue scope.
4. Register each diagram in its level index with a reading hint. Link each to its parent view, subject note, source symbols, evidence and pending checks. Update the [module map](knowledge/architecture/current-system-map.md), [component boundaries](knowledge/architecture/component-boundaries.md) and [state and authority](knowledge/architecture/state-and-authority.md) for the traced path.

**Checkpoint 1** — Render all four diagrams. Starting from the architecture overview, find the stored key, the component that checks a stale edit and the path by which a player sees the result. Confirm that the queue diagram states what it guarantees within one client and what remains possible with two GMs.

Checkpoint 1 completed on 2026-12-08. All four Mermaid diagrams rendered in the standalone viewer. The overview route reaches the stored key, local queue checks and player update path. Knowledge checks passed and the six isolated test files passed all 78 cases. Historical GM/player evidence and open caller traces are listed in the [baseline](knowledge/architecture/migration-baseline.md).

## Batch 2. Trace the other entry points and shared contracts

1. Follow settings, file picker and public API callers separately. Trace save, removal, cancel, reload and older stored records. Record when consumers can use the API, each permission check and what data survives reload.
2. Trace ordinary tokens, held drags, scene configuration previews, prototype thumbnails, implicit and explicit ring subjects, and native image transitions. Record path selection, crop inputs, invalidation and texture restoration or release for each applicable path.
3. Populate [Foundry integration](knowledge/architecture/foundry-integration.md), [rules and resolution](knowledge/architecture/rules-and-resolution.md) and [content and compatibility](knowledge/architecture/content-and-compatibility.md). Extend the first batch’s subject notes and baseline inventory. Link shared geometry, shapes and border calculations to their consumers.
4. Add Level 3 diagrams where the sequence or authority differs and Level 4 diagrams where a caller has a distinct contract. Use reload or removal, ring subject selection and the lifetime of a transition texture as concrete cases to check against source.

**Checkpoint 2** — Every inventoried entry point leads to an owner and source evidence or a named gap. Walk an explicit ring subject, a legacy mask read and an interrupted transition from entry point to outcome. Check that the notes identify where each path differs from an ordinary placed token.

Checkpoint 2 completed on 2026-12-08 against `dc9a20d`. All 15 hook registrations map to the [Foundry integration inventory](knowledge/architecture/foundry-integration.md). Starting from the overview, each of the three [checkpoint walks](knowledge/architecture/migration-baseline.md#caller-evidence) reached the responsible source and a matching regression test. The five new diagrams rendered in the standalone viewer. The six isolated Node test files passed all 78 cases, and the knowledge checks passed. Live evidence comes from the earlier runs listed in the baseline.

## Batch 3. Verify and hand off the baseline

1. Follow the [architecture review procedure](knowledge/how-to/architecture/review-architecture-documentation.md). Render every diagram and inspect arrow direction, labels, parent links and reading order. Test the checkpoint questions starting from the overview. Correct documentation defects and record design concerns and evidence gaps separately.
2. Run `node --test` against the pinned runtime source. Record its result separately from historical GM and player observations, including the revision, build and role wherever available. List any fresh live check needed with its scenario and role.
3. Run the [knowledge checks](knowledge/how-to/write-notes.md#check-it-worked), inspect the Markdown diff and check navigation from the README and knowledge index. Update entry links and the Codex calibration record as applicable. Move lasting evidence into the baseline before retiring this task plan at finish.

**Checkpoint 3** — Report the source and documentation revisions, changed pages, diagram and navigation results, automated checks, and remaining gaps by caller or role. Submit the documentation branch for merge approval.
