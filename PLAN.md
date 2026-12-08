# Close the mask editor after Save

Approved CLI-agent workflow on `task/close-editor-on-save`, based on `b288b0f`.

1. In `scripts/mask-editor.mjs`, await the save and release the pending-write guard. Close the editor and show one local green Foundry success notification using the existing translated Saved string. Keep failed, stale and pending saves open. Preserve Remove feedback and picker focus restoration.
2. In `tests/mask-editor.test.mjs`, exercise the Save action, pending and rejected saves, conflict handling, successful close, notification and reopening. Adapt existing shape and border coverage.
3. Update README, editor knowledge notes and verification instructions. Check changed JS syntax, full Node suite, manifest paths, locale parity and knowledge links. Use a routine CLI builder followed by independent CLI review.
4. After merge approval and designation of a test world, exercise Settings, picker and API as GM. Check persistence, visible green feedback after close, picker focus and failure behavior. Record observed role results.
