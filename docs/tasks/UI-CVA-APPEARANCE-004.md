# UI-CVA-APPEARANCE-004 — Owner-approved clean CVA tasting form

- **Status:** PM-approved initial scope, committed before implementation, 1 December 2026.
- **Authority:** Owner one-question interview and approval of combined `cva-clean-review.html` (PM record UI-CVA-APPEARANCE-001 at447acb2); PRODUCT_SPEC §6.6/6.8; UI_STYLE_GUIDE; operating model. UI003 is completed history and not resumed.
- **Objective:** Remove agreed tasting-screen clutter while preserving all assessments, notes/pills, canonical values, data/provenance and existing operational behavior.
- **Base/branch/worktree:** clean live main/origin c43f3c579d5dcbe00b7e701d3ade94864838f8dd; codex/ui-cva-appearance-004; output/worktrees/ui-cva-appearance-004.
- **Author/review:** cva_footer_info_author; independent QA/UX/privacy/light architecture review of header opt-in and message lifecycle; Release Manager protected integration.
- **Risk:** Moderate UI timing/context boundary; no persistence/scoring change.
- **Expected files:** CanonicalCvaScreen.js; private CanonicalCvaAppearance.js heading simplification; AssessmentHeader.js optional hideUnavailableTemperature default false; directly affected scripts/cva-appearance-check.js, cva-response-ui-save-check.js and assessment-header-check.js; narrowly affected UI_STYLE_GUIDE.md and PRODUCT_SPEC.md §6.6 presentation wording; this record. Other shared files require PM coordination.
- **Non-scope:** Legacy/old CVA/card/export/history/PDF/screenshot changes, scoring/pin/store/schema/NDEF/privacy/source-guard changes, shared default appearance, native/dependency/config changes, changelog, main/Metro/device/push/merge actions.

## Acceptance / approved decisions

1. Remove canonical CVA introductory form/mode/cup-count line and both collapsed Defects summary lines. Keep Defects heading/chevron/numeric deduction and all expanded selectors/notes, unassessed states, validation and measured missing-field focus. No invented zero/assessed state.
2. Footer says plain `Total score`, with unchanged canonical numerical source and precision and existing Scan/Save actions; no adapted text or information button. Add only the narrow owner-approved PRODUCT_SPEC §6.6 CVA tasting-footer presentation exception. Canonical adaptation/independent-input qualification remains in existing Session Details info and existing export/history contracts; no calculation/pin/history migration or Legacy qualification change.
3. Remove Uniformity/Bean/Roast instruction information controls and hidden instructional text; do not replace with persistent copy or new controls. Existing required validation/unassessed guidance remains.
4. Successful current `Assessment saved.` is visible and announced, then hides after ordinary3-second delay. Only that success message expires; draft/validation/error/pending/newer-edit messages remain. Stale acknowledgement timers cannot clear a new message/save/error or another sample/context; cancel on updates/context changes/unmount, no autopersistence.
5. Canonical CVA header opts into hiding unavailable temperature/icon, including loading view. Preserve actual finite readings, zero/negative; existing default header callers retain unavailable indicator. Smart Cup source guards/brewing paths unchanged.
6. Keep trusted gray identity, all eight score controls, three labelled visible note inputs and colored source-local pills, scoring/validation/permissions/read-only/keyboard/completion/disclosure/source boundaries. Shared header opt-in defaults unchanged.
7. Meaningful actual-screen/timer/regression/temperature/default tests plus explicit candidate App iOS bundle and source diff checks pass on exact source; proportionate independent QA/UX/privacy/light boundary review. Prospective integrated current-main validation and protected exact-head PR precede main change; separate exact postmerge checks. Native/physical acceptance not inferred.

## Handoff / evidence

Initial scope before code. Changelog intent: clean canonical CVA tasting display and briefly show successful Save acknowledgement, with measured temperatures and existing data/scoring preserved. Exact commands/commits, review/DoD and release references follow.
