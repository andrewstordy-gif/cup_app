# UI-CARD-CONSISTENCY-003 — Stage2 CVA-style Legacy note surfaces

- **Status:** PM approved before implementation,30 November2026. Andrew selected CVA styling for both cards and small owner-checked stages. Stage1 UI-CARD-CONSISTENCY-002 empty General notes box was explicitly confirmed; PM then asked whether a populated Legacy card still showed notes and coloured pills correctly, and Andrew answered yes. Both required Stage1 phone checks are accepted; no broader device acceptance inferred.
- **Objective:** Match ONLY Legacy read-only note surfaces/text to current CVA reference. This is the next small checkable stage, not the remaining whole-card/CVA drawer work.
- **Authority:** PRODUCT_SPEC §6.6 source-specific note/form meaning, §6.8 identity/inactive/revision rules; UI_STYLE_GUIDE current notes and approved owner CVA reference; UI-CARD-CONSISTENCY-001/002. No technical scoring/NDEF/persistence change.
- **Base/branch/worktree:** clean normalmain/origin044a067548606bf6d8e301da888696206b36723f; codex/ui-card-consistency-003-cva-note-style; output/worktrees/ui-card-consistency-003.
- **Scope:** src/features/forms/legacy/LegacySampleCard.js note styles and per-note radius assignment ONLY; bounded UI_STYLE_GUIDE update and this task. No shared/theme or tests/source helper changes expected; coordinate any additional file before editing. Release Manager owns CHANGELOG.
- **Non-scope:** Headings/section dividers/outer padding/card radius/identity/final-score sizing, defect-pill styles, header/row/info button, CVA, empty-state logic/read frequency/caching, note text/field meaning, placeholders, stored data/scoring/NFC/native operations. TF-LEG-006 performance delay remains feedback-only. No unrelated refactor.
- **Agents/risk:** temporary legacy_card_stage1 author; different independent legacy_card_review code/UX/QA reviewer; legacy_card_release protected integration. Low reversible visual risk.

## Acceptance / proportional validation

1. All existing Legacy note surfaces (Fragrance/Aroma, General notes, saved Defect notes and saved Roast notes when present) use exact existing CVA note treatment: typography.text_secondary_body15/600, colour inherited inkSoft, letterSpacing0; background colors.panel#eef0f2; padding12; corner radius10×scale. Numeric text/font sizes never scale with layout. Read-only note boxes only, no input/control change.
2. Stage1 persistent core boxes and truthful empty/loading/error placeholders stay identical in meaning/visibility; populated raw notes/pills, source grouping, notes-to-pill gap, data immutability and inactive/context suppression unchanged. No parsing placeholders or fabrication. Optional defect/roast sections remain optional for this stage; no new fields.
3. All other styles/content/handlers/data/read paths unchanged. Minimum coherent change to the existing note styles and rendered note surfaces, not a helper/framework extraction. Existing CVA source is read-only reference, not assigned for edit.
4. No new implementation-mirroring style test required. Existing Legacy+CVA actual-component probes PASS; exact candidate iOSJSbundle PASS. Independent actual-source320/390/enlarged empty/filled note visual comparison verifies the intended matching values and no clipping. Distinguish browser from phone; no new NFC/SQLite suite absent a new concern.
5. Durable independent PASS; prospective current-main two card probes+explicitbundle before protected head-matched PR merge; exactpostmerge same scope. Broader native/data/security gates N/A because presentation-only and no changed reads/mutations.
6. PM sync normalmain/reload existingMetro46022. Ask Andrew one appearance checkpoint on Legacy empty and populated note surfaces. Later card/typography/CVA-empty stages remain held for that response, per requested small rollout. No reinstall/data operations.

## Later stages remain authorised in direction, separately scoped

Use CVA styling, not the previous audit's Legacy recommendation. After this note-surface checkpoint, align remaining selected card typography/container/spacing without losing form-specific content; later fix CVA supported empty-note presentation with explicitly assigned fresh committed-detail context. Preserve recorded extra CVA categories and do not invent dedicated roast notes or new deduction calculations. These stages are not part of this commit.

## Handoff / review / DoD / release

Implementation complete at source a89320d691a3ca60e967fa48832f9f0b8287f2c4; independent review/integration pending.

### Author handoff

- Task2a9e3ed preceded all changes. Interrupted edits were inspected and preserved before resuming; no tests or bundle had started before that interruption. Only existing Legacy note style and three rendered note-radius assignments changed, plus bounded guide/task. No test/helper/framework/shared file edits.
- Existing Fragrance / Aroma and General note boxes, their Stage1 placeholders, optional Defect notes and optional Roast notes now use the exact CVA reference treatment: inherited text_secondary_body15/600/inkSoft, letterSpacing0, panel background, padding12, radius10×scale. Typography remains unscaled.
- Every note field, placeholder state, descriptor source/palette/gap, optional section, heading, container, final score, header/score/info geometry, icon, handler and read/context path remains unchanged. No data/scoring/persistence/inputs/NFC/native changes. Future icon and CVA stages remain outside this task and await separate checkpoints.
- No new style-mirroring tests; existing actual Legacy+CVA probes and candidate-source JS bundle provide proportionate regression evidence, with independent empty/filled/enlarged source visual review.
- Changelog-worthy: Legacy read-only note boxes now use CVA-matching text and neutral surfaces, including saved defect/roast notes, without changing saved content or note state behavior.

### Validation / limits

Exact source **a89320d691a3ca60e967fa48832f9f0b8287f2c4**, clean during checks. Runtime Node22.14.0 at ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node (existing official verified validation tooling). All exited0:

- `node scripts/legacy-sample-card-check.js`: PASS unchanged actual Legacy empty/loading/unavailable/current-context and populated note/pill/defect/info/score/measurement regressions. No test source edits.
- `node scripts/cva-sample-card-check.js`: PASS unchanged actual CVA/default ScoreRow/header/info/spacing/geometry regressions. No test source edits.
- `git diff --check`: PASS.
- Explicit candidate-source iOS JS bundle: PASS772modules/4assets. Command `node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/card-consistency-entry.js --platform ios --bundle-output output/ui-card-consistency-003-ios/main.jsbundle --assets-dest output/ui-card-consistency-003-ios --dev false`. Ignored entry imports registerRootComponent from expo and App from ../App, then registers App, explicitly resolving candidate App/src rather than main AppEntry behind shared dependencies. SHA256 **cc6f6676a5c922a647518ea2575eaa7c421a70fa4668648c5f5bb5d5c849dc96**. Ignored validation artifacts only, no native/package/config edits.

 Independent actual-source320/390/enlarged empty/filled review pending. Stage1 owner checks are recorded above; Stage2 phone appearance is still pending. No phone/VoiceOver/NFC/pilot certification, native build/install/Metro/data operation or later-stage implementation.

### Author Definition of Done

- Acceptance/existing automated regressions/bundle: PASS author software evidence above; independent source visual review and owner appearance remain separate. New style-mirroring tests N/A for this low-impact reversible styling change; existing semantic/lifecycle probes retained.
- Scope/no unrelated refactoring/product changes: PASS, note styling only. Guide updated; behavioral/protocol contract docs N/A, unchanged.
- UI/accessibility: existing CVA typography and neutral colours, no font scaling, no clipping rules; independent source visual review pending. Physical phone/VoiceOver N/A at author software gate and explicitly unverified.
- Security/privacy/reliability/data-loss changes N/A: no data/access/read/context/handler mutations. Existing card boundary regressions still run; broader SQLite/NFC suites N/A per approved proportionate gates.
- Independent findings, prospective and exactpostmerge gates pending reviewer/Release Manager; no gate waived.
- Clean inspectable history/handoff/changelog: PASS source a89320d and evidence-only follow-up; changelog note supplied above, Release Manager owns file. Later stages held until owner check.
