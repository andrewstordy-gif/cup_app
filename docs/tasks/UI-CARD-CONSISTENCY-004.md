# UI-CARD-CONSISTENCY-004 — Legacy frame, spacing and typography to CVA

- **Status:** PM approved before implementation,30 November2026. After accepting compact pills, Andrew asked what remains; PM identified Legacy frame/spacing/typography then separate CVA empty-note work. Andrew explicitly replied “please go ahead”. This is the next small, owner-checked visual stage, not CVA data/context implementation.
- **Objective:** Bring the remaining common Legacy frame and text hierarchy into line with existing CVA styling while retaining true Legacy fields, source groupings, approved notes/pills/score information and all behaviour.
- **Authority:** PRODUCT_SPEC §6.6 form/source/scoring meaning and §6.8 permissions/context; UI_STYLE_GUIDE neutral card/typography/summary rules; UI-CARD-CONSISTENCY-001 owner-selected CVA reference. Latest choice supersedes earlier44-point Legacy expanded final-score presentation; numeric value/precision remains canonical. No NDEF/persistence/form-contract change.
- **Base/branch/worktree:** clean normalmain/origin d43c64e533d16f5e530bd5975ce4528ffd02a26e; codex/ui-card-consistency-004-frame-type; output/worktrees/ui-card-consistency-004.
- **Scope:** LegacySampleCard.js presentation/styles/layout wrappers only; scripts/legacy-sample-card-check.js only if an existing assertion is tied to intentionally replaced presentation, preserving semantic/privacy/control assertions; bounded UI_STYLE_GUIDE update and this task. CVA source is read-only reference. Release Manager owns CHANGELOG. No other source/shared/theme changes without PM coordination.
- **Non-scope:** Saved data/read frequency/lifecycle effects/snapshot matching, form fields/labels/notes attribution, CVA, score calculation/response validation/protocol, score measurement algorithm/rotated token precision, note/pill visual styles already accepted, info-dialog behaviour, defect icons, performance delayTF-LEG-006, native/install/backup/data operations. No broad component extraction/refactor or inaccessible shrink-to-fit.
- **Roles/risk:** temporary legacy_card_stage1 author; different legacy_card_review independent code/QA/UX/read-boundary reviewer; legacy_card_release protected integration. Low/moderate presentation/layout risk; controls/row bounds need evidence if wrappers change.

## Acceptance criteria / bounded presentation map

1. Legacy card radius14 and quietBorder match CVA; expanded separators use the same border. Common expanded sections use14×scale horizontal/vertical padding. Headings use current text_caption12/600 and0.3 letter spacing like CVA; no font-size layout scaling.
2. Coffee/process identity values use CVA16/600/letterSpacing0. Apply specifically to identity; do not silently alter Legacy-only canonical Cup assessment values or their meaning just because both currently share styles.value. Preserve inactive identity suppression/access.
3. Expanded Final score uses CVA text_secondary_metric30 with800 weight/ink/0.2 letter spacing and the same heading/value separation; total bytes/precision/provenance/info button/qualifiers unchanged. Do not change global typography or other primary_metric consumers.
4. Align common collapsed frame spacing and expand glyph to CVA reference using only presentational wrappers/styles where needed:16×scale sides,18×scale top,10×scale bottom and12×scale group gaps,22-point chevron. Preserve44-point-or-larger action targets. Do not add/remove/nest new actionable controls, change callbacks/permissions or copy CVA-specific edit controls into Legacy. Existing role-specific state labels remain truthful.
5. Retain distinct Legacy source sections/fields and existing order. Align comparable heading-to-value/note spacing with CVA where straightforward, but do not merge/drop sources or redesign the drawer. Approved note text/surface12padding/10×scale radius, compact grey pills and persistent core empty/loading/unavailable boxes stay intact. Record any source-structure spacing difference intentionally retained instead of claiming whole-card pixel equivalence.
6. Preserve seven-quality rotated summary13/700/two-decimal values, upright total/minimum48height/56total width/native measurement guards; available row width may follow the aligned outer frame and must remeasure normally, never clip. Explicitly inspect narrow width/enlarged text and no score-wrap regression. No geometry helper edit.
7. Exact existing Legacy+CVA card probes and explicit-source iOSJSbundle PASS. If legacy probe specifically asserts old44-point expanded rendering, update only that expectation to scoped30 without weakening semantic guards; global token itself remains44. No new mirror-style tests. Independent actual-source side-by-side normal/enlarged320/390 collapsed/expanded/empty/filled visuals and controls/source review, with browser/native limitations. No unrelated SQLite/NFC suites unless a new concern warrants them.
8. Durable independent PASS, prospective current-main same scoped checks BEFORE protected head-matched PR merge, exactpostmerge checks. PM sync normalmain and single existingMetro46022 reload; owner phone check of frame/text before separately scoped CVA supported empty-note/context work. No reinstall/data operation.

## Remaining work and handoff

This stage completes the assigned common Legacy visual frame/text alignment, not the entire two-form project. Canonical CVA still filters empty note groups and its detail cache still needs fresh sample/status/revision context. That remains separately scoped after this owner check; no fake CVA roast-note field or data inference. True7vs8 qualities/source-specific fields and Legacy Cup assessment remain appropriate form differences.

Implementation ready for exact-source validation; independent review/integration pending.

### Author handoff

- Taskd1e020d preceded source. LegacySampleCard presentation only, necessary existing Legacy presentation expectations, bounded guide/task changed. No other source/shared/helper/theme changes. Read/effect/current-snapshot/info context/callback/permission logic untouched.
- Common card radius14/quietBorder and matching dividers; expanded section padding14×scale and caption letterSpacing0.3. Identity gets its own16/600/ink/letterSpacing0 style; original18-point Cup assessment values retained. Final score becomes scoped secondary_metric30/800/ink/letterSpacing0.2 with2×scale heading-value separation; global primary_metric44 unchanged.
- Two noninteractive collapsed wrappers apply CVA sides16/top18/bottom10/groupgap12×scale. Existing header/score/expand/remove actionable controls are neither added nor nested differently;44-point header/expand targets stay, chevron22. Removed old score-row outer vertical padding/extra summary margin in favor of common group spacing; seven-quality helper/rotation/font/min48/min56/native callbacks unchanged. Native ScrollView continues measuring actual available width.
- Existing Legacy probe expected expanded44 rendering now expects scoped30, retaining global44 token assertion. Existing narrow-row fixture inset calculation now uses32×scale rather than old12×scale (16 sides rather than6), and actual320pt row callback width becomes267.44 instead of279.04. All precision/lifecycle/privacy/control assertions retained, no new style-mirroring tests.
- Retained structural differences: Legacy has seven qualities versus CVA eight, independent truthful saved/draft/loading labels and no copied CVA edit control, separate General/Defect note sources and Cup assessment, and optional roast sections. Accepted note/pill internals and existing source-section gap10 retained; sources are not merged into CVA's multi-category note group container. Identity grouping/final heading spacing match comparable CVA fields; no pixel-identical whole-card claim.
- Changelog-worthy: Legacy common frame, section spacing, coffee/process text and expanded final-score hierarchy now follow CVA styling while preserving all Legacy fields, results and controls.

### Validation / limitations

Exact source/two probes/explicit bundle follow after stable commit. Independent actual-source collapsed/expanded/empty/filled320/390/enlarged side-by-side review pending; browser is not native proof. Phone/VoiceOver/NFC/pilot acceptance unverified; no main/push/Metro/native/data operations. Owner checks frame/text before later CVA empty-note/context task.

### Author Definition of Done

- Acceptance/appropriate existing tests/regressions/bundle: pending exact-source evidence below. New mirror-style tests N/A for bounded visual change; necessary prior rendered-size/width expectations updated without weakening semantic guards.
- No unrelated refactoring/data/behavior changes: PASS, presentational wrappers/styles only. Guide updated; technical/scoring/protocol docs N/A, unchanged.
- UI/accessibility: common CVA tokens/layout, wrapped/shrinking text and existing44-point targets retained; no font scaling/clipping workaround. Independent actual-source visual/controls review pending. Physical phone/VoiceOver N/A at author software gate, explicitly unverified.
- Security/privacy/reliability/data-loss changes N/A, no access/read/selection/storage/scoring operation changed; existing card contexts/control/privacy tests still run. Broader SQLite/NFC suites N/A per proportionate task scope.
- Independent findings, prospective and exactpostmerge gates pending reviewer/Release Manager, not waived.
- Clean inspectable history/handoff/changelog: source/evidence commits follow; changelog note supplied above, Release Manager owns file. Remaining stages await owner checkpoint.
