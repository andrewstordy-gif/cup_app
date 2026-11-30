# UI-DEFECT-PILLS-001 — Compact grey defect pills on both cards

- **Status:** PM approved before implementation,30 November2026. Andrew approved compact-grey-defect-card.html and explicitly requested applying smaller grey defect pills to BOTH CVA and Legacy cards. Small owner-checked stages remain in force.
- **Objective:** Identical shared neutral compact presentation for recorded bean and roast defects: grey filled pills, smaller labels/icons, no separate large icon disc or outlined outer pill. Preserve full recorded label/cup text and existing icon meanings.
- **Authority:** PRODUCT_SPEC §6.6 independent response/defect/scoring meaning; §6.8 local visibility and roles; UI_STYLE_GUIDE shared tokens/defect observations/accessibility. UI-DEFECT-ICON-002 owner-approved mock refinement. No technical NDEF/form/data contract change.
- **Base/branch/worktree:** clean main/origin f2ae0afb09d9a0c258264ed8a5ca9ebc4833d154; codex/ui-defect-pills-001-compact-grey; output/worktrees/ui-defect-pills-001.
- **Scope:** new src/features/cupping/components/DefectPill.js reusable read-only component; LegacySampleCard.js and CoffeeSampleCard.js replace only existing selected defect-pill rendering with shared component; DefectsSection.js may ONLY export its existing DEFECT_ICON_NAMES mapping without altering its contents or picker behaviour, enabling correct shared glyph names on CVA pills (Legacy already supplies semantic icons). No other picker changes. Existing Legacy/CVA card probes may receive bounded meaningful shared-component/selected-unselected/source-preservation coverage; creator-scan-activation/pending-blind probe JSX leaf mocks ONLY if a newly reproduced loader failure requires them, with assertions unchanged. UI_STYLE_GUIDE bounded pattern update and task. Release Manager owns CHANGELOG; any other files/contracts require PM coordination.
- **Non-scope:** Note/empty-state/read/caching logic, full CVA drawer stage, missing CVA cup-number projection, defect selection/assessment/scoring/copy, labels/underlying response values, headers/score/info geometry, other card typography/corners, global AppIcon redesign, NFC/storage/network/native/install/data operations, performance feedback TF-LEG-006. No opportunistic refactor.
- **Roles/risk:** temporary legacy_card_stage1 author; different independent legacy_card_review code/QA/UX/read-boundary reviewer; legacy_card_release protected integration. Low/moderate display risk, two related card sources share one presentation component.

## Routine presentation clarification before implementation

PM resolved AC1 sentence case versus AC3 current title wording: approved mock sentence-case presentation wins. CVA known option titles may be display-only sentence-cased locally at the card caller (OVERDEVELOPED -> Overdeveloped; UNEVEN ROAST -> Uneven roast). Source values, full wording/meaning and selection remain unchanged. Legacy source-derived label/cup strings stay byte-exact. Shared pill renders supplied label with textTransform none; no new shared API except the permitted mapping export.

## Bounded compatibility evidence before edit

A load-only compile of pending-blind-card-check.js through its existing native-leaf harness (without running database scenarios) reproduced BABEL_PARSE_ERROR at new DefectPill.js:11: the generic helper transpiles modules but does not enable JSX for imported native leaves. Add only the permitted new DefectPill leaf mock to that harness; retain every assertion. Focused Legacy+CVA probes continue executing the REAL shared component. The full creator-scan-activation-check then independently reproduced the same DefectPill.js:11 JSX parse failure in its Legacy-specific loader. Add only the same new DefectPill leaf mock there; run both full compatibility probes because both are edited, with all assertions preserved.

## Acceptance criteria

1. Both bean and roast pills on both summaries use identical shared panel grey background, inkSoft text/icons, no outer stroke, no separate28-point disc. Approved compact geometry: text12/600, lineHeight16, letterSpacing0, sentence/mixed case; padding4vertical/10horizontal, gap6, radius15, icons compact12 letter abbreviations/14 flame within a minimum16-point inline slot. Reuse text_caption with approved case/spacing overrides; no text font-size layout scaling. Layout values may use existing scale.
2. Icon slot and labels grow/wrap for actual enlarged text; no fixed clipping/shrinking or disabling scaling. Pill fits available width and rows wrap. No44-point action target needed because pills remain display-only, never buttons. Full readable defect names/cup text remain accessible; glyphs decorative and flame semantic unchanged.
3. Legacy retains exact existing source-derived defect.label, including its physical cups. CVA retains current full title wording/type visibility with the display-only sentence casing clarified above; use existing DEFECT_ICON_NAMES to add matching available glyphs for its already-recorded bean/roast types. Do not invent missing cup lists, infer assessed-none, calculate deductions or read new data. The extra symbols convey only the same type already named in the text.
4. Existing note surfaces/empty placeholders, per-card source data, context/inactive suppression, events/permissions, result/cup assessment and observation-only roast/Other semantics unchanged. No writes/reads/effects added. Existing current CVA detail cache is deferred, not silently certified fixed.
5. Both actual-component probes execute the REAL shared pill; verify selected/unselected types, unchanged labels/cups, source immutability/inactive and no new reads. Retain existing modal/header/note checks. UI-only style mirroring tests unnecessary; independent actual-source component/card visuals at320/390 and enlarged text cover approved size/colour/wrapping and real glyph where feasible. Bounds/native limitations explicit.
6. Scoped exact-source checks: Legacy+CVA card probes, defect-dialog-reachability probe (nonbreaking mapping export/shared picker use) and explicit candidate iOSJSbundle. Reproduce any inherited failure against untouched main; no unrelated fixture repair or falsePASS. Required unchanged creator/pending-blind probes run only if loader compatibility edits are necessary.
7. Durable independent PASS, then prospective current-main same scoped checks BEFORE protected head-matched PR merge and exactpostmerge checks. PM sync normalmain/reload existingMetro46022. No reinstall. Ask owner to check the bean and roast grey pills as ONE stage; later card/empty-CVA work waits feedback.

## Remaining consistency work — do not overclaim

Already matched: note surfaces/text, summary numeric treatment, circled information control; Stage1 Legacy core note boxes persist. Still different: outer card corners/borders, section padding/headings, identity and expanded final-score sizes, some affordances, and canonical CVA empty-note handling/source-context refresh. Defect pills will match after this task; the whole cards will not yet be identical. Retain true form differences (7vs8 qualities, distinct note sources and Legacy Cup assessment). Andrew's status question was answered candidly while this authorised stage continued.

## Handoff / review / DoD / release

Implementation complete at source5911ff55ec5ef444dd019b9bc665355e323d4ce4; independent review/integration pending.

### Author handoff

- Taskf29b3bf preceded source; case clarification and reproduced compatibility decisions recorded before their respective edits. Shared read-only DefectPill replaces only existing selected bean/roast pill bodies on both cards. Existing DEFECT_ICON_NAMES is now exported without contents/picker changes, and CVA uses that exact map. No global AppIcon edits.
- Shared token-based panel fill and inkSoft caption12/600/line16/no transformation/zero letter spacing, no stroke/icon disc; padding4×10/gap6/radius15 layout-scaled, compact12 letter or14 flame glyph with unscaled minimum16 intrinsic slot, full label able to wrap. Display-only accessible label group, glyph decorative through existing AppIcon. No fixed-size clip/shrink or disabled font scaling.
- Legacy full source-derived labels/cup strings stay byte-exact. CVA known titles receive only PM-approved local display casing and their existing mapped type glyphs; no invented cup metadata. Other content, source fields, reads/effects, notes/placeholder/score/info geometry, selection and observation-only semantics unchanged. Broader CVA detail cache/performance work remains deferred.
- Both focused probes execute REAL DefectPill. Legacy checks exact cup labels and display-only accessibility alongside frozen saved data/no-new-read/lifecycle checks. CVA reads actual option/icon constants for its native picker leaf mock and tests all selected types, unselected Overdeveloped, inactive suppression, no invented cups, immutable source and exactly three pre-existing detail reads. No style-only mirror tests.
- Only new-leaf mocks added to creator/pending harnesses after documented JSX failures; no assertions changed. Those full probes join the three required checks for this exact source. No unrelated fixtures repaired.
- Changelog-worthy: both summaries use matching compact neutral grey defect pills with smaller existing type icons and readable labels; Legacy physical cup text and CVA recorded type selection retained. Whole-card matching is not claimed.

### Validation / limitations

Exact source **5911ff55ec5ef444dd019b9bc665355e323d4ce4**, clean while checked. Runtime Node22.14.0 at ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node (existing official verified validation tooling). All exited0:

- `node scripts/legacy-sample-card-check.js`: PASS REAL shared pill in actual Legacy card, full labels/cups/read-only accessibility, source immutability/no added reads/inactive contexts plus existing notes/placeholders/defects/info/geometry checks.
- `node scripts/cva-sample-card-check.js`: PASS REAL shared pill in actual CVA card, actual exported option/icon names for all selected types, sentence-case display, unselected/inactive suppression, no invented cups, frozen source and exactly three existing detail reads; all previous header/notes/info/geometry/default ScoreRow checks retained.
- `node scripts/defect-dialog-reachability-check.js`: PASS unchanged shared picker reachability/selection wiring after additive mapping export.
- `node scripts/creator-scan-activation-check.js`: PASS full existing SQLite/restart + Details/card/scan/Nav access/activation assertions after the reproduced new-leaf compatibility mock; all assertions unchanged.
- `node scripts/pending-blind-card-check.js`: PASS full existing SQLite + screen/card masking and data-preservation assertions after reproduced new-leaf compatibility mock; all assertions unchanged.
- `git diff --check`: PASS.
- Explicit candidate-source iOS JS bundle: PASS774modules/4assets. Command `node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/defect-pills-entry.js --platform ios --bundle-output output/ui-defect-pills-001-ios/main.jsbundle --assets-dest output/ui-defect-pills-001-ios --dev false`. Ignored entry imports registerRootComponent from expo and App from ../App, then registers App, explicitly resolving candidate App/src rather than main AppEntry behind shared dependencies. SHA256 **fb1065364e3a36c24925b3f447e3f2aed525d0495d0c45be6663e983b46c2b11**. Ignored artifacts only; no native/package/config/dependency edits.

 Independent320/390/enlarged actual-source and bundled-glyph inspection pending. Phone/VoiceOver/NFC/pilot certification unverified; no main/push/Metro/native/device/data operations. Owner checks bean+roast pills as one small stage before later consistency work.

### Author Definition of Done

- Acceptance/meaningful existing tests/required regressions/bundle: PASS author software evidence above; independent source/glyph visual review and owner appearance remain separate.
- No unrelated refactoring/data/product changes: PASS, selected defect presentation and mapping export only. Guide updated; technical/scoring/protocol docs N/A, no contract change.
- UI/accessibility: approved shared compact caption/icon layout, intrinsic slot and wrapping full label, neutral recorded-data styling. Independent visual/accessibility/read-boundary review pending; native phone/VoiceOver N/A at author software gate, explicitly unverified.
- Security/privacy/reliability/data-loss changes N/A, no data/access/read/selection/persistence changes. Existing inactive/context/immutable data tests retained; full edited compatibility probes required. Broad unassigned suites N/A by proportionate task scope.
- Independent findings, prospective and exactpostmerge gates pending reviewer/Release Manager, not waived.
- Clean inspectable history/handoff/changelog: PASS source5911ff5 and evidence-only follow-up; changelog note supplied above, Release Manager owns file. Remaining whole-card/CVA empty-note stages await owner feedback.
