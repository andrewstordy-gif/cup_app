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
