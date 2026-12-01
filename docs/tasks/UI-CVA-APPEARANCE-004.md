# UI-CVA-APPEARANCE-004 — Owner-approved clean CVA tasting form

- **Status:** Software integrated through protected PR50; exact postmerge checks PASS, 1 December 2026. Owner device acceptance pending.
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

## Independent review — PASS, 1 December 2026

Different reviewer instance `cva_footer_info_review` independently reviewed exact source **bbe3d5c2c12810a20dfe998f3d19184d7bc40101** and clean author handoff **7e99421**. No production edits by reviewer and no unresolved findings.

- **QA PASS:** independently ran the three exact-source commands above: actual cva-appearance, actual cva-response-ui-save including success-message clock races, and actual assessment-header checks, all exit0. Success appears until2999ms and expires at3000ms; repeated same-text acknowledgements restart their own lifetime; stale callbacks cannot overwrite newer pending/error/draft/newer-edit messages, A-B-A read errors, deferred newer failure updates or unmounted state. Source inspection confirms generation/current-context/load-epoch guards recheck when the functional updater executes, cancellation on message updates/new Save/load/unmount, and no new persistence side effect. Draft and failure text receive no expiry timer.
- **UX PASS within software limits:** generated exact candidate screen host trees with real theme/shared leaves and sequentially captured/inspected all four320/390px closed/open views under ignored `output/ui-cva-appearance-004-review/clean-{320,390}-{closed,open}.png`. Requested intro/instruction-information/visible summary copy is absent; eight rating rows, three labelled source-local note fields, coloured data pills, guarded gray identity, plain Total score/full79.50 and Scan action remain readable without overlap. Closed Defects retains heading/chevron/numeric deduction, expanded view retains actual selectors/pills/notes/separators. Host header/footer-button/glyph adapters are explicit; header visibility itself is verified by actual shared-component tests, not inferred from the visual adapter. Browser captures are not native Dynamic Type, VoiceOver or physical phone evidence.
- **Header/default-boundary PASS:** optional hideUnavailableTemperature defaultsfalse; only canonical loading/tasting callers opt in. Parser-derived valid zero/negative readings remain, malformed/unavailable readings become no rightContent only when opted in. Other callers/default placeholder/navigation are unchanged. No Smart Cup/brewing/source rule altered. Private instruction heading now has no hidden instruction state or replacement controls; required unassessed/validation guidance and measured missing-field opening remain.
- **Scope/spec/privacy PASS:** PRODUCT_SPEC6.6 change is the narrowly owner-approved canonical tasting-footer wording exception only; adaptation/calculation/independent-input policy and metadata/history meaning are explicitly preserved, and Legacy qualification remains unchanged. Existing Session Details score information retains provenance. Guide matches the approved display and three-second acknowledgement behavior. Independently confirmed empty diffs to repository/services/scoring contracts/Legacy/card sources and no reads/writes/exports added. Source identity guards, canonical numeric source/precision, Save/Scan actions and permission boundaries remain.
- **Bundle/evidence PASS:** explicit ignored entry registers candidate `../App`; independently verified author bundle SHA256 **0a07e9d21c4821e2155e85fe1109acf908a3416f44b74996069e383ede68b983** and recorded successful765-module/four-asset export. Diff check and clean author yield pass; initial record predates source. N/A storage/schema/NDEF/calculation/native pipeline/broad DB gates because those sources/behaviors are untouched; the timer changes are explicitly covered by actual Save/context probes. Native/phone/NFC/keyboard/VoiceOver/owner acceptance remains unverified. Independent software approval does not waive prospective integrated-main validation, protected exact-head PR or separate exact postmerge checks, nor certify full product readiness.

Reviewer yields the clean task to Release Manager after this review-only evidence commit.

## Release preparation

Release Manager verified clean independent approval **e9951ff7601e6209f5262242b916915417ad2b39** for exact source **bbe3d5c2c12810a20dfe998f3d19184d7bc40101** and author handoff **7e99421**. Live main remains clean baseline **c43f3c579d5dcbe00b7e701d3ade94864838f8dd**. Scoped changelog/task preparation only; reviewed production, probes, Product Specification exception and guide remain unchanged. PM authorizes normal protected integration after prospective current-main appearance/Save/header and explicit candidate-App bundle checks, with separate exact postmerge validation. Owner physical appearance remains pending; no native/phone/Metro action by Release Manager.

## Prospective integration / software approval

Before main changed, isolated prospective **ad880899bbe78faebaea9786969b442a50bc27d0** trial-merged release candidate **11da38407c076075fb8c2e9306dd1fb89ae8ba9c** against fresh live main **c43f3c579d5dcbe00b7e701d3ade94864838f8dd**. No conflicts; candidate and prospective tree both **f65e7b9c636622b905427f0168210edc6530080e**. Production, probes, owner-approved Product Specification exception and guide remain byte-identical to independently reviewed source bbe3d5c.

**PASS** exact prospective cva-appearance, cva-response-ui-save and assessment-header checks using the verified Node22 executable and commands in the author handoff, each exit0. **PASS** same explicit candidate `../App` iOS export, process-local external TMPDIR, four assets, exit0; fresh Metro summary778modules (author765 cached summary), byte-identical bundle SHA256 **0a07e9d21c4821e2155e85fe1109acf908a3416f44b74996069e383ede68b983**. PASS clean prospective checkout/diff-check. Ignored validation files under prospective output. No broad DB/native/device evidence inferred; unchanged-domain N/A reasons above remain applicable.

**Release software DoD PASS:** scoped acceptance, three relevant actual-source regressions, independent QA/UX/privacy/light boundary review and source-based narrow views, explicit bundle, owner-approved specification/guide wording, no unrelated churn, clean handoffs and changelog satisfied. Owner physical appearance remains pending; this is not full V1/pilot approval. Only task evidence changes after these checks; final exact-head/base protection and separate exact postmerge checks remain required.

## Protected integration and exact postmerge evidence

Final task-evidence-only head **275b36407beaaf6aad87fbfc503972a8dd3926e8** was trial-merged to isolated **ed7b0d663d52f9cd5ec2ed024d984018e1ccd056**. Tree **54427f794fe06efa8e8bbb6b896f17b6d7a8e269** exactly matched the candidate; production/probes/Product Specification/guide/changelog paths remained unchanged from tested prospective ad880899. Live main/base was rechecked c43f3c5 immediately before integration. PR50 reported CLEAN/MERGEABLE and was merged with `gh pr merge 50 --merge --match-head-commit 275b36407beaaf6aad87fbfc503972a8dd3926e8`, without admin bypass or direct main push.

Protected [PR50](https://github.com/andrewstordy-gif/cup_app/pull/50) merged to actual main **fc73af4ebf48440bd11157d2af253183fc12254d**, tree **54427f794fe06efa8e8bbb6b896f17b6d7a8e269** matching final prospective. After fetching the actual merge object, separate exact-postmerge checks in the clean detached isolated checkout **PASS** actual cva-appearance, cva-response-ui-save including acknowledgement races, and assessment-header, all exit0; same candidate-relative explicit App iOS export/external TMPDIR **PASS**,778modules/fourassets/exit0. SHA256 **0a07e9d21c4821e2155e85fe1109acf908a3416f44b74996069e383ede68b983**, byte-identical to independent/prospective evidence. Clean checkout/diff-check PASS.

Scoped software release DoD PASS as recorded; unchanged-domain N/A reasons are retained, not full V1/pilot approval. PM may fast-forward the normal development checkout and coordinate Metro/owner appearance checks. Owner physical Save timing, available/unavailable temperature and appearance are not inferred from software/browser evidence. Release Manager performed no normal-main source edits, phone/Metro/native operations or owner-data access. This final evidence commit changes only this record and is preserved on the task branch.

- **Reviewed source:** bbe3d5c2c12810a20dfe998f3d19184d7bc40101
- **Independent approval:** e9951ff7601e6209f5262242b916915417ad2b39
- **Final PR head:** 275b36407beaaf6aad87fbfc503972a8dd3926e8
- **Merged main:** fc73af4ebf48440bd11157d2af253183fc12254d
- **Merge reference:** https://github.com/andrewstordy-gif/cup_app/pull/50
