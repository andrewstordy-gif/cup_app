# UI-LEGACY-APPEARANCE-004 — Remove Legacy select-all actions

- Status: PM-authorized implementation; initial scope before source, 1 December2026.
- Authority: Owner explicitly requests removing Select all eligible cups and Select all cups from Legacy Clean Cup/Sweetness, retaining individual cup selectors. PRODUCT_SPEC6.6/6.8 and UI_STYLE_GUIDE apply; no scoring-policy change.
- Base: verified clean synchronized main/origin d898b8c385e1d84aae17688775b9248cbc91f304. Branch codex/ui-legacy-appearance-004; isolated output/worktrees/ui-legacy-appearance-004.
- Author: legacy_form_clean_author. Different-agent independent QA/UX/light privacy/boundary review; protected Release Manager integration required.
- Scope: LegacyCuppingScreen.js remove bulk UI/unused props/wires/styles/imports/calculations, directly affected appearance/select-all/UI checks, brief correction of now-obsolete guide pattern and this record.
- Non-scope: reusable legacyCupSelection helper deletion, scoring/individual cup-selection/unknown-versus-zero/clean-bean exclusion/read-only/save changes; CVA/shared source/spec policy/native/main/changelog/push/Metro/phone actions.
- Risk: Low, reversible presentation removal.

## Acceptance

1. No Legacy Select all eligible cups or Select all cups actions remain. Individual Uniformity/Clean Cup/Sweetness selectors remain with numeric assessment, null/zero behavior, read-only constraints and existing handlers unchanged.
2. Clean/bean exclusions, actionable validation and exact-score behavior unchanged. Keep reusable pure bulk helper and its useful regression checks even though Legacy no longer renders bulk actions.
3. Update actual appearance and directly affected wiring assertions to verify absent bulk UI plus manual selectors/clean exclusions. Proportionate actual appearance/UI/select-all/contracts checks and explicit candidate-App iOS bundle/diff pass against exact source.
4. No device/NFC/native or owner acceptance claim from software checks. Independent review and controlled integration pending; author does not self-approve.

## Handoff / review / release

Pending. Changelog intent: Legacy cup checks retain individual cup controls with the two unwanted bulk actions removed.
