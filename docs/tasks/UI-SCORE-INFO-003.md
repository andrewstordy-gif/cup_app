# UI-SCORE-INFO-003 — Circled score information at heading right

- **Status:** PM approved before implementation,30 November2026. Andrew selected Heading right from UI-SCORE-INFO-002 and explicitly requested implementation on both forms.
- **Objective:** Shared ScoreInformation heading uses full available width, Final score label at leading edge and neutral circled i at trailing edge. Keep22-point visible icon within44-point action target, same on both cards.
- **Authority:** PRODUCT_SPEC §6.6 scoring provenance/meaning and §6.8 card permissions; UI_STYLE_GUIDE neutral tokens/dialogs/accessibility; owner-approved preview score-info-position.html. No scoring or NDEF contract change.
- **Base/branch/worktree:** clean normalmain/origin a6e8b0f99cbee1ac5be3ebc8f2456b6efd7ec2cf; codex/ui-score-info-003-heading-right; output/worktrees/ui-score-info-003.
- **Scope:** src/features/cupping/components/ScoreInformation.js (heading layout/icon name only), src/components/ui/AppIcon.js ONLY a new explicit circled-info glyph route using existing bundled Ionicons information-circle-outline, leaving existing info glyph/default consumers unchanged; UI_STYLE_GUIDE bounded pattern update and this task. No new dependencies/colours. If an existing exact shared icon pattern solves it, no AppIcon modification needed. Different shared files require PM coordination. Release Manager owns CHANGELOG.
- **Non-scope:** Information content/modal/context/handlers, card data/layout beyond this heading, CVA pill spacing, existing score geometry, performance/loading, pending CVA expanded stage, storage/NFC/scoring/native builds/installs/data operations. No unrelated refactor.
- **People:** Temporary legacy_card_stage1 author; different legacy_card_review independent code/UX/QA reviewer; legacy_card_release protected integration. Low visual risk.

## Acceptance criteria / proportionate validation

1. Both cards use the same shared heading-right placement/circled icon as approved. Heading stretches to card content edge; label and icon cannot overlap at320px/enlarged text, caption can wrap. Circle remains a small22-point neutral outline, action target44; do not turn whole touch target into a large visible circle. Use established tokens, no responsive font-size scaling.
2. Existing accessible button name/role, disabled/absent conditions, event propagation, dialog/context lifecycle, closed content absence, dismiss paths and warnings are unchanged. No new reads/mutations. Existing uncircled info/default icon consumers unchanged.
3. No new implementation-mirroring/style-only test is required for this reversible presentation change. Existing Legacy and CVA actual-component probes must PASS with current shared dialog behaviours. Actual-source visual inspection covers both forms at320/390 and enlarged text, with actual circle glyph or truthful glyph-rendering evidence; distinguish browser from phone.
4. Explicit-source iOSJSbundle PASS on exact source. Durable independent PASS, prospective current-main checks before protected head-matched PR merge and exactpostmerge checks: the two relevant card probes + candidatebundle. SQLite/NFC unrelated suites N/A—no data/flow changes. Repeat broader tests only on new failures/concerns, not by default.
5. PM sync clean normalmain/reload existingMetro37900. Owner phone appearance remains pending until reported. No reinstall/native/versioning/data operation. Preserve deferred performance feedback TF-LEG-006 and staged CVA drawer checkpoint.

## Handoff / review / DoD / release

Pending source/exact checks/independent source visual review and protected release evidence. Record each operating-model DoD PASS or N/A with rationale, final source/PR/main and device limits. This small visual task is not fullV1/pilot/native-accessibility certification.
