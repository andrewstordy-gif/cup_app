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

Pending exact source/visual/probe/bundle evidence, operating-model DoD PASS/N/A rationales, independent disposition, changelog note and prospective/PR/main/postmerge references. Stage1 owner check is evidence above; Stage2 actual phone appearance pending. No fullV1/pilot/VoiceOver/NFC certification.
