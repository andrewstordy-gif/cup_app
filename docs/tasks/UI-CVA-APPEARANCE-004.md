# UI-CVA-APPEARANCE-004 — Owner-approved clean CVA tasting form

- **Status:** Implementation and author validation complete; clean handoff to independent reviewer, 1 December 2026. Release/device acceptance pending.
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


### Author handoff — 1 December 2026

- Initial scope commit: `9de16a6`, before source edits; PM approved. Exact source: `bbe3d5c2c12810a20dfe998f3d19184d7bc40101`, based on `c43f3c579d5dcbe00b7e701d3ade94864838f8dd`. This final handoff commit changes this record only.
- Implemented all six bounded presentation/lifecycle decisions above. Header opt-in defaults false; its existing parser retains finite zero/negative values. No score derivation, source guard, persistence, history/export, NFC, Legacy or sample-card source changed.
- Success expiry uses a generation and cancelled timer, context/load epoch/mounted guards and a guarded functional state update. Starting a Save or changing any message invalidates earlier success expiry. Only exact current successful `Assessment saved.` expires; draft, validation, error, pending/newer-edit acknowledgements retain their behavior.
- Visible collapsed Defects summary text is removed; existing truthful accessibility summary remains. No replacement UI copy/control was introduced. Full expanded defect inputs remain.
- Owner-authorized plain CVA tasting footer is documented only as a narrow PRODUCT_SPEC §6.6 presentation exception. Canonical adaptation and independent-input qualification, metadata, history/export contracts and existing Session Details information remain; Legacy qualification policy is unchanged.

### Exact-source author validation

Working directory: `output/worktrees/ui-cva-appearance-004` (absolute repository parent `/Volumes/external/codex-worktrees/china-testflight/cup_app`). Node executable: `../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node`.

Each command below completed with exit 0 against source `bbe3d5c`:

```sh
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/cva-appearance-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/cva-response-ui-save-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/assessment-header-check.js
git diff c43f3c579d5dcbe00b7e701d3ade94864838f8dd --check
TMPDIR="$PWD/output/validation-tmp" ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/cva-clean-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev false
```

- Appearance probe: actual screen preserves numeric source/unknown state, score controls, notes/pills, guarded identity and shared defaults while removing requested presentation clutter.
- Save probe: existing save/completion/source regressions plus exact 3-second expiry, repeated same-text success restart, newer Save/error/draft/edits, A–B–A context, deferred functional update and unmount timer cases pass.
- Header probe: unavailable opt-in hides placeholder; default callers and real readings including zero/negative remain unchanged.
- Bundle explicit ignored entry `output/cva-clean-entry.js` imports `App` from `../App` and registers it through Expo, ensuring this candidate rather than the shared dependency tree's normal checkout entry. Durable log `output/ui004-bundle.log`: 765 modules, bundle and four assets written, exit 0.
- iOS JS bundle: `output/ios/main.jsbundle`, SHA-256 `0a07e9d21c4821e2155e85fe1109acf908a3416f44b74996069e383ede68b983`.
- Proportionate source-based narrow render prepared at `output/clean-preview-320-1-closed.html` via existing ignored capture/render adapters. Independent reviewer separately reports all three gates and 320/390 open/closed source views PASS with no findings; reviewer will record its own durable evidence after this clean author yield.

### Definition of done / boundaries

- Implementation: complete within declared files; source commit stable and no production changes after validation.
- Author targeted checks, explicit candidate App bundle and diff check: PASS.
- Independent QA/UX/privacy/light architecture approval: pending durable reviewer record. Author yields record ownership now; no self-approval claimed.
- Protected prospective integration/exact-head PR, release and exact postmerge checks: Release Manager responsibility, pending.
- Physical iPhone/NFC, development build acceptance and TestFlight availability: not tested or claimed by this task. No native rebuild/device/Metro/main/push/changelog action performed.
- Broad database/NFC matrices and native pipeline: not applicable to this presentation-only change; actual Save/context and header regressions are the relevant targeted checks. No private data was uploaded.
- Changelog intent for PM/RM: simplify canonical CVA tasting display, hide unavailable temperature only there and briefly acknowledge successful Save while preserving canonical data and calculations.
