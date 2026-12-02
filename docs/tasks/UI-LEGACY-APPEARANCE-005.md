# UI-LEGACY-APPEARANCE-005 — Remove empty Legacy ruler prompt words

- Status: PM-authorized implementation, initial record before source, 2 December2026.
- Authority: Owner explicitly requests removing visible Choose mark / Choose from Legacy unassessed ruler values, screenshot Screenshot 2026-12-02 at13.41.47.png. PRODUCT_SPEC6.6/6.8 and existing UI guidance apply; no scoring/default policy change.
- Base: verified clean main/origin b7768ac6fa3fc4a8373f4d406fd0ccf3ceab1ea8. Branch codex/ui-legacy-appearance-005; isolated output/worktrees/ui-legacy-appearance-005.
- Author: legacy_form_clean_author. Independent different-agent QA/UX/light boundary review and protected Release Manager integration required.
- Objective/scope: LegacyCuppingScreen.js seven quality/four vertical unassessed visible value slots blank instead of prompt words; directly affected actual Legacy appearance/UI probes and this task only.
- Non-scope: Guide (owned by active NFC task), changelog, NFC/source/store/helpers/scoring/pins/native/spacing redesign, main/push/Metro/phone actions. No copying NFC candidate source.
- Risk: Low presentation-only removal.

## Acceptance

1. Unassessed ruler value slots show no Choose mark / Choose words or replacement placeholder/default. Retain existing value Text slots/styles for layout stability.
2. Selected exact numeric0/quarter values and intensityN/5 unchanged; entire rulers remain pressable with unchanged native exact selectors, not-assessed/choose accessibility, read-only state, validation and modal instructions.
3. Proportionate actual Legacy appearance/UI and pure239 contract checks, candidate-App iOS JS bundle and diff PASS against exact source. No obsolete DB matrices/unaffected broad suites. Device acceptance not inferred.

## Handoff / review / release

Pending. Changelog intent for PM/RM: remove unassessed Legacy ruler prompt words while preserving real values and accessible/native selection.
