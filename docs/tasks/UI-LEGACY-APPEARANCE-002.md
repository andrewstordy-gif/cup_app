# UI-LEGACY-APPEARANCE-002 — Approved clean Legacy tasting form

- Status: Software integrated through protected PR51; exact postmerge checks PASS, 1 December 2026. Owner native acceptance pending; initial record preceded production edits.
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

## Author handoff — 1 December 2026

- Initial record commit **f34bf6d** preceded source. Exact stable source/test commit **7e59c742540c4a4f38de8b9bf988f5acdb45adb3** (production **24cc98d**, final header-probe adjustment only in7e59c74). This handoff changes documentation only.
- Changed Legacy tasting screen and directly affected presentation/keyboard/header probes; new actual-screen appearance probe. Narrow ProductSpec6.6 exception and guide record the owner-approved display. No shared production/CVA/card/scoring/repository/protocol/native source changed.
- Trusted identity panel and unavailable-temperature opt-ins, plain total, removal of intro and result duplicate. Native quality and observation selectors/order remain; conditional extended-range provenance remains. Cup-set selection/select-all and consistency remain untouched.
- Three visible notes titles with compact64 minimum, native measured growth/shrink, primitive event capture and geometry-generation fencing. React note keys include load epoch, so A–B–A cannot revive old field state; only recorded aroma/general source text is tokenized into existing pills. Native Done/focus/blur/read-only wiring retained.
- White Defects disclosure defaults closed and resets per loaded context; adjacent chevron/right deduction, existing typed selectors and conditional severity/defect notes when open. Actual local score errors and repository failed-Save defect errors open it; missing severity stays `—`. No replacement summary/helper/i controls or new Save workflow.
- Existing recovery, autosave queue, lineage and permission logic is unchanged; no data migration or implicit upload. Legacy success remains its existing cleared message.

### Exact-source validation

All eight commands individually exit0, then repeated as a fail-fast set at **7e59c74**:

```sh
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-appearance-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-ui-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-select-all-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-save-queue-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/notes-keyboard-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/defect-dialog-reachability-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/form-contract-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/assessment-header-check.js
git diff fc73af4 --check
```

Actual appearance probe runs the real Legacy component and callbacks with explicit native/shared-leaf adapters and repository double, using the real score contract/save queue/tokenizer. Covers identity guard, canonical/unknown result, seven rulers/four observations/three cup sets, typed defects/severity/missing severity, failed-Save auto-opening, A–B–A disclosure/note keys, read-only/load failure and source-only pills/empty notes/focus/native size changes. It is software evidence, not native rendering or physical persistence verification. Pure contract239 checks and existing queue/select-all/keyboard/dialog/header regressions pass. Header test changed only approved Legacy caller opt-in expectation; parser/default/zero/negative tests retained.

Explicit candidate App iOS JS bundle (exit0,778 modules/four assets):

```sh
TMPDIR="$PWD/output/validation-tmp" ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/legacy-clean-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev false
```

Ignored entry registers `App` imported from `../App`, avoiding shared dependency-tree resolution to normal main. Bundle log `output/legacy-clean-bundle.log`; bundle SHA256 **1491945ff3ca00c718c855725c7e0612db38e01bf737209537d1f593f707a4b9**. Production source unchanged during bundle; final7e59c74 changes test expectation/task scope only.

### Inherited obsolete database fixture — explicitly not PASS

Unchanged `scripts/legacy-vertical-check.js` exits1 before UI or assertions at line83: `Unsupported sample-code profile. No session was saved.` Reproduced on clean baseline **fc73af4** in `/Volumes/external/code/cup_app` and this candidate using the same Node22 command. Its old DB setup conflicts with current required sample-code provenance. No database gate was weakened or fake receipts introduced. Actual screen observation/native-selector wiring is protected by the retained Legacy UI probe; scoring contracts/queue checks pass. PM/reviewer should disposition this known inherited broad-fixture limitation, not count it as a passing candidate DB matrix.

### Definition of done / release boundaries

- Scoped acceptance/source and targeted checks/bundle/diff: author PASS within software evidence limits.
- Independent QA/UX/privacy/light boundary review: pending different-agent evidence; author does not self-approve. Reviewer receives clean source and record ownership after this handoff.
- Native iPhone rendering/keyboard/DynamicType/VoiceOver and physical NFC acceptance: not performed; no device/Metro/native actions or data exposure. User development-build acceptance remains pending release.
- Persistence/schema/NDEF/scoring-policy/native build broad gates: N/A to unchanged sources, with inherited fixture failure above explicitly retained. No claim of full pilot readiness.
- Protected current-main prospective integration, exact-head PR, main merge/postmerge checks, changelog and device delivery: PM/Release Manager responsibility pending independent approval.
- Changelog intent: approved clean Legacy tasting display, compact labelled source notes/flavour pills and collapsible typed defects while preserving Legacy scores/controls.


## Independent review — 1 December 2026

- Reviewer: `cva_footer_info_review`, a different agent from the implementation author. Responsibilities covered: QA, UX/UI, privacy/disclosure and lightweight shared-interface boundary review.
- Verdict: **PASS for this scoped software change** on exact source/tests **7e59c742540c4a4f38de8b9bf988f5acdb45adb3**, author clean handoff **97d904a**. No blocking findings. This is not release approval or native/device acceptance.
- Independently reran all eight commands in the author gate block above: actual Legacy appearance, Legacy UI, select-all, save queue, notes keyboard, defect-dialog reachability, pure form contract (239 checks), and shared assessment header: all PASS. `git diff fc73af4 --check` PASS. Verified the full candidate diff, including the narrowly allocated header-test expectation and specification/UI-guide changes; no CVA or shared production source was changed.
- Independently reproduced the unchanged `legacy-vertical-check.js` failure at line83 (`Unsupported sample-code profile. No session was saved.`) on both this candidate and clean main **fc73af4** using Node22. This is an inherited obsolete database setup, **not a passing gate**. It occurs before vertical UI assertions; actual screen/UI and pure-contract evidence cover the preserved seven exact quarter-mark selectors and four vertical observations proportionately. No fixture receipts or scoring/store changes were introduced to hide the failure. Broad database-matrix conformance is not claimed.
- Verified trusted stored identity is still the only identity source; loading/denied identity cannot fall back to route metadata. Existing optional identity/header APIs are used without changing defaults. Missing temperature is hidden only for the two Legacy header call sites; shared parser/default/finite zero/negative checks remain passing. No new network, logging, persistence, protocol, permission or sharing path was added.
- Verified Legacy quality order, exact native selector/lower-range reveal/provenance, cup checks/select-all eligibility, severity and clean-bean exclusions remain intact. Unknown totals and missing severity remain unknown; collapsed defect controls auto-open for actionable validation/failed Save. Context/load epochs reset disclosure and native chooser state across A–B–A. Save/recovery queue, revision/removal guards and canonical totals retain their existing source behavior; no success-message timer was added.
- Notes retain `aroma_qualities`, `notes` and `defect_description` sources, visible matching titles and empty inputs; only the first two produce recorded-source pills. Focus/blur, native Done and keyboard avoidance are retained. Compact growth handles invalid/native released events and geometry-generation changes without scaling typography; load-epoch keys separate note measurements between contexts.
- Inspected actual-source layout proof at **320 and 390** points, Defects closed and open, in ignored `output/independent-review/legacy-{320,390}-{closed,open}.png`. Captured the actual component host tree with the test repository double, then rendered actual private ruler/notes components, theme and shared cup/defect/identity leaves through React Native Web. No visible overlaps or horizontal overflow found; deduction is right-aligned and the collapsed drawer has no grey box, summary or bottom divider. Header/glyph/native-modal/scroll viewport are adapters, and text-area growth uses browser measurement for this proof; these pictures are not native screenshots or keyboard/VoiceOver/Dynamic Type acceptance. Adapter-only list-key/pointer warnings and Chrome display-link diagnostics did not affect successful renders.
- The plain Total score footer is covered by the explicit owner-approved section6.6 presentation exception. Canonical calculation, pins, numeric precision, adaptation/extended-quality metadata and existing Session Details information/history/export qualification remain unchanged; the review does not invent a new policy or explanation flow.
- Remaining gates: Release Manager protected prospective integration/exact head/postmerge checks and development-build delivery, then Andrew's native visual/keyboard acceptance. Author candidate-App bundle evidence is recorded above; no TestFlight availability, physical NFC verification or pilot-ready claim is made.
- Canonical record ownership is now yielded cleanly to PM/Release Manager after this review commit; no production source edits were made by the reviewer.

## Release preparation

Release Manager verified clean independent approval **0f31285c2fdbd927011061422577a882634d8e39** for exact source/tests **7e59c742540c4a4f38de8b9bf988f5acdb45adb3**, author handoff **97d904a**. Fresh live main remains **fc73af4ebf48440bd11157d2af253183fc12254d**. Scoped changelog/task preparation only; reviewed runtime, probes and approved specification/guide remain unchanged. PM authorizes prospective current-main validation of the eight recorded targeted checks and explicit candidate-App bundle before protected exact-head PR, followed by separate exact postmerge checks. Inherited legacy-vertical pre-UI database fixture failure remains explicitly not PASS; broad unchanged DB/NFC/native matrices are not substituted for the meaningful actual-screen/queue/contracts checks. Owner physical acceptance remains pending, with no RM phone/Metro/native action.

## Prospective integration / software approval

Before main changed, isolated prospective **7dcf888fd1e4d3eb2cc172138a4612ff0354c9c0** trial-merged release candidate **35c0c8a638710589deb4b0442b27aa2005a1490e** against freshly verified live main **fc73af4ebf48440bd11157d2af253183fc12254d**. No conflicts; candidate and prospective tree both **847667b8c7d6d2fc6afd5d9f0e3349bd964e5ea4**. Reviewed production, probes, specification exception and guide remain byte-identical to source/tests7e59c74.

**PASS** all eight exact prospective author gate commands using the recorded Node22 executable: actual Legacy appearance, Legacy UI, select-all, Save queue, notes keyboard, typed defect dialog, pure form contract239 checks and shared assessment header, each exit0. **PASS** same explicit candidate `../App` iOS export/external TMPDIR,778modules/fourassets/exit0. Bundle SHA256 **1491945ff3ca00c718c855725c7e0612db38e01bf737209537d1f593f707a4b9**, byte-identical to independently reviewed author evidence. Clean checkout and diff-check PASS; ignored entry/assets/bundle under prospective output. Inherited legacy-vertical database fixture remains explicitly NOT PASS; unchanged-domain broad DB/NFC/native limits are retained, not waived.

**Scoped release software DoD PASS:** acceptance/source, eight meaningful relevant regressions, independent QA/UX/privacy/light boundary and narrow source layouts, explicit bundle, approved specification/guide, clean handoff, no unrelated changes and changelog satisfied. Owner physical appearance remains pending; this is not full V1/pilot approval. Only task evidence changes after these checks; final exact-head/base protection and separate exact postmerge checks remain required.

## Protected integration and exact postmerge evidence

Final task-evidence-only PR head **a92e93527aa50a6082bfcc55a833c3cb06b01d86** was trial-merged to isolated **9fe6c5b9b20016158cbc43cc91e49b236243b4e7**. Its tree **7852f9471e63a37466a9b7b9b0c5d92a8bc51d78** exactly matched the candidate, and runtime/probes/specification/guide/changelog paths were unchanged from tested prospective7dcf888. Live main/base remained fc73af4 immediately before controlled integration. PR51 reported CLEAN/MERGEABLE and was merged with `gh pr merge 51 --merge --match-head-commit a92e93527aa50a6082bfcc55a833c3cb06b01d86`, without admin bypass or direct main push.

Protected [PR51](https://github.com/andrewstordy-gif/cup_app/pull/51) merged to actual main **ce2b1f41d11a8b47f27e4e880ad3d30ff9aa0e9e**, tree **7852f9471e63a37466a9b7b9b0c5d92a8bc51d78** matching final prospective. After fetching the actual merge object, separate exact-postmerge validation ran in the clean detached isolated checkout: all eight recorded targeted commands **PASS**, each exit0 (actual Legacy appearance/UI, select-all, Save queue, notes keyboard, typed defect dialog, pure form contract239 checks and shared header). Same explicit candidate `../App` iOS export/external TMPDIR **PASS**,778modules/fourassets/exit0. Bundle SHA256 **1491945ff3ca00c718c855725c7e0612db38e01bf737209537d1f593f707a4b9**, byte-identical to independent/prospective evidence. Clean checkout/diff-check PASS.

Scoped software release DoD PASS as recorded. The unchanged obsolete legacy-vertical database setup remains explicitly NOT PASS, with baseline reproduction and meaningful affected-path coverage above; no receipts, production checks or scoring were weakened. Unchanged-domain broad DB/NFC/native requirements retain N/A reasons for this presentation task, not full V1/pilot approval. PM may sync the normal checkout and coordinate Metro/owner phone appearance and native keyboard checks. RM performed no normal-main source edits, Metro/phone/native operations or owner-data access. This final evidence commit changes only this record and is preserved on the task branch.

- **Reviewed source/tests:** 7e59c742540c4a4f38de8b9bf988f5acdb45adb3
- **Independent approval:** 0f31285c2fdbd927011061422577a882634d8e39
- **Final PR head:** a92e93527aa50a6082bfcc55a833c3cb06b01d86
- **Merged main:** ce2b1f41d11a8b47f27e4e880ad3d30ff9aa0e9e
- **Merge reference:** https://github.com/andrewstordy-gif/cup_app/pull/51
