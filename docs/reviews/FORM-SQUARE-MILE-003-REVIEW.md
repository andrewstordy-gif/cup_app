# FORM-SQUARE-MILE-003 — Independent shared-styling review

- Reviewer: `/root/square_mile_preview_review`, independent of author.
- Exact candidate: `9fa4dd354f0276a77ec9ad9c67cfa939ad5684f3`.
- Baseline: `79653537fa6618b1b729e3822ed879190c78c4ab`.
- Worktree: `/private/tmp/cup-square-mile-styling`, branch `codex/square-mile-shared-styling`; clean at review.
- Date: 3 December2026.
- Outcome: **PASS for scoped source/UI and mocked interaction QA; no unresolved findings. Physical/native visual acceptance NOT TESTED.**

## Actual reference comparison

Read FORM-SQUARE-MILE-003, shared `AssessmentSampleIdentity`, `NotesInput`, canonical CVA `CaptureNotes`/footer, Legacy `NotesField`, `focusNotesAboveKeyboard` and the exact one-file candidate diff. The user-approved003 scope supersedes the original HTML's18px/130px notes design in favour of existing native shared styling; this is deliberate, not a new interpretation.

- Identity now actually renders shared AssessmentSampleIdentity with appearance=panel, Example coffee/Square Mile and the same clamped width/616 scale as canonical CVA. Its existing22/800 name,15/600 secondary,2px process gap,16px vertical padding and26×scale horizontal padding come from the shared component; old feature-local identity styles removed.
- General comments label uses unscaled secondary-body15/600. Shared NotesInput defaults supply input15/600, notes surface/border/radius/padding and iOS Done accessory; no font override remains.
- Input starts at64 minimum/explicit height. Positive finite content-size measurements use ceil(height)+2, floored64; empty comments reset64. Width/fontScale geometry changes reset64 and generation identity rejects stale callback closures, including A→B→A. Input text itself remains unchanged by sizing/pill presentation.
- Focus hides KeywordPillRow and invokes the actual shared keyboard helper with ScrollView ref and spacing.md offset; blur restores pills and cancels helper work. Prior helper work is cancelled on refocus and unmount cleanup. Keyword matcher/vocabulary unchanged.
- Footer matches the selected canonical CVA reference: top spacing.sm10, gap spacing.md16, horizontal26×scale, bottom spacing.lg24×scale, surface and thin border. Existing unscaled18/600 label,30/700 value and shared56px blue SCAN CUP stay unchanged.
- Six rectangular controls, indicator order, null/zero state, manual Overall independence, collapsed picker, selection-close/same-value semantics, shared AppIcon and development guard are unchanged in diff. No production routes/menu/registry/storage/NFC/service changed; scan remains disabled with no callback.

## Validation and finding disposition

- Independently reran `/private/tmp/check-square-mile-styling.cjs` against the frozen source: PASS. Covers shared panel/scale; notes content growth, invalid measurement rejection, blank reset; stale initial-width callback after375→320 and375→320→375; focus helper/cancellation and pill hide/restore without changing comments; Overall picker open/select/close/same-value retention; all six zero choices leave Overall unchanged; indicator zero/null; actual keyword deduplication; disabled/no-callback scan; production null render.
- Pre-freeze source finding: an initial geometry-string-only guard could admit a stale callback after an A→B→A resize. Author adopted the existing Legacy generation-ref pattern; focused A→B→A check now passes. No unresolved findings.
- Exact baseline-to-candidate whitespace check PASS; one source file changed,39insertions/15deletions. Clean author worktree confirmed.
- Author reports exact final preview-entry iOS development bundle PASS650modules/6assets at `/private/tmp/square-mile-styling.ios.bundle`; reviewer did not rerun bundle.

## Limits and next gate

Mocked hooks do not verify actual native height events, keyboard motion, touch, scroll, Dynamic Type or VoiceOver. No corrected phone/simulator screenshot inspected. Native appearance and keyboard acceptance remain Andrew's actual phone check after RM prospective and post-merge gates. Screen-entry bundle is not a full app installation or production bundle proof. No merge, install, NFC, save/recovery/offline, real form integration or TestFlight action performed by reviewer.
