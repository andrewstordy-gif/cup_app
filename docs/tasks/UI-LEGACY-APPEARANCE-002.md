# UI-LEGACY-APPEARANCE-002 — Approved clean Legacy tasting form

- Status: PM-approved implementation, 1 December 2026. Initial record before production edits.
- Authority: Owner approved full Legacy proposal and open Defects view, then requested implementation; PM allocation based on UI-LEGACY-APPEARANCE-001 (cf5239a), PRODUCT_SPEC §6.6/6.8 and UI_STYLE_GUIDE. Exact approved proposal: thread visualization `legacy-defects-open.html`.
- Objective: Apply approved clean CVA visual language to Legacy tasting while retaining Legacy scoring meaning and actual controls.
- Base: clean synchronized main/origin fc73af4ebf48440bd11157d2af253183fc12254d.
- Branch/worktree: codex/ui-legacy-appearance-002; output/worktrees/ui-legacy-appearance-002.
- Author: legacy_form_clean_author. Independent different-agent QA/UX/privacy/light boundary review and protected Release Manager integration required.
- Risk: Moderate presentation/disclosure/notes context risk; no persistence/scoring contract changes.
- Allocated files: LegacyCuppingScreen.js; new private Legacy appearance/notes helper if required; directly affected actual Legacy UI/vertical/select-all/keyboard/dialog tests; PM additionally allocated assessment-header-check.js caller expectation only and focused actual appearance probe; narrow PRODUCT_SPEC §6.6 presentation wording and UI_STYLE_GUIDE; this record. Existing shared optional APIs only; shared source changes require PM allocation.
- Non-scope: CVA/sample-card/scoring/pins/store/schema/NDEF/permissions/animation/native/config/dependencies, exports/history, Drive/PDF, changelog/main/push/Metro/phone actions.

## Acceptance and decisions

1. Opt into existing trusted identity panel and unavailable-temperature hiding; retain identity guards and valid zero/negative temperatures. Remove form/mode/count intro and lengthy Result section. Plain Total score footer retains canonical number/precision and existing Save/Scan.
2. Owner approval authorizes a narrow tasting-footer presentation exception for Legacy as already approved for CVA. Extend only that PRODUCT_SPEC §6.6 wording; adapted/extended qualifications remain in existing Session Details information and canonical history/export contracts. No numeric, pin or policy migration.
3. Preserve seven quarter-mark rulers/order, actual native exact-choice modal, 0–10 quarter choices with explicit lower reveal and meaningful selected extended-range provenance; preserve four observation scales/native pickers.
4. Preserve Uniformity/Clean Cup/Sweetness cup checks, unassessed states, select-all eligibility, severity/clean-bean consistency and all actionable errors.
5. Three visible compact growing note fields: Fragrance / Aroma notes (aroma_qualities), General tasting notes (notes), Defect notes (defect_description). Preserve native Done/focus/blur/keyboard/source/context. Source-only flavour pills under first two fields via existing tokenizer/KeywordPillRow; no new data or placeholders as pills.
6. Default closed white Defects disclosure with adjacent chevron and flush-right canonical bean deduction, no extra summary/information/helper text. Expanded same typed bean/roast selectors, conditional severity and shared defect notes. Auto-open for actionable defect errors/failed Save and reset context safely A–B–A.
7. Existing recovery/autosave/save queue/lineage/removal/fingerprints/adoption/permission/completion/blind guards unchanged. Legacy successful Save already clears message; no invented timer or Save redesign.
8. Actual-screen presentation/source/unknown/read-only/load/Save failure/queue/selection/contracts regressions, proportionate affected checks, explicit candidate App iOS bundle and diff check. Exact-source evidence and independent review before release. No hardware claims from software checks.

## Handoff / review / release

Pending implementation. Changelog intent for PM/RM: clean Legacy tasting layout, labelled growing source-note fields/pills and collapsible defects while preserving Legacy inputs and scoring. No device acceptance or TestFlight availability claimed.
