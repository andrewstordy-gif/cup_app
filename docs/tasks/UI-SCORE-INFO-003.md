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

Implementation complete at source b49cfaf2e74e8801cf582c3663cf6416e4bb0faf; independent review/release pending.

### Author handoff

- Task35978af preceded source work. Only shared ScoreInformation heading row/icon name and an additive AppIcon route changed, plus bounded guide/task. Heading row now uses full width and space-between; caption can shrink/wrap, icon target cannot shrink and retains44-point minimum. Existing icon_status token supplies22-point glyph/44-point target. No card, modal, hooks, text content, event, notes, geometry or data changes.
- New explicit AppIcon info-circle route uses existing bundled Ionicons information-circle-outline, preserving accessible=false decoration and existing size/colour/style props. Existing info and all other routes/consumers unchanged; no new dependency/asset/theme values.
- No new style-mirroring tests added, as task directs. Exact existing Legacy+CVA behavioral probes and explicit candidate-source iOS JS bundle passed on source b49cfaf2e74e8801cf582c3663cf6416e4bb0faf. Independent actual-source320/390/enlarged glyph/layout inspection pending.
- Changelog: both sample cards place a small neutral circled information icon at the trailing edge of Final score heading, preserving the original scoring-information interactions.

### Exact-source validation

Source **b49cfaf2e74e8801cf582c3663cf6416e4bb0faf**, clean during checks. Runtime Node22.14.0 at ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node (existing official verified validation tooling). All exited0:

- `node scripts/legacy-sample-card-check.js`: PASS existing actual card/info/context/notes/provenance/geometry regressions, no new test edits.
- `node scripts/cva-sample-card-check.js`: PASS existing actual card/info/context/warnings/spacing/default ScoreRow/geometry regressions, no new test edits.
- `git diff --check`: PASS.
- Explicit candidate-source iOS JS bundle: PASS773modules/4assets. Command `node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/score-info-entry.js --platform ios --bundle-output output/ui-score-info-003-ios/main.jsbundle --assets-dest output/ui-score-info-003-ios --dev false`. Ignored validation entry imports registerRootComponent from expo and App from ../App, then registers App, so candidate App/src is used rather than main behind shared dependency AppEntry. SHA256 **b84d4c7aebb9702698f001124226bb1bda26fbc1eb1d5f5ce2f1c1b1654c0d94**. No native/config/package changes.

### Definition of Done at author handoff

- Acceptance/automated regressions/bundle: PASS author software evidence above; actual-source visual review remains separate. New tests N/A, reversible heading/icon styling covered by existing behavior probes and independent visual review.
- No unrelated refactoring/product/data changes: PASS. Guide updated for approved placement; behavioral/protocol contract docs N/A, unchanged.
- UI/accessibility: existing caption/icon_status tokens, wrapping caption and unshrinking44-point target; independent visual review pending. Physical phone/VoiceOver N/A at author software gate, explicitly unverified.
- Security/privacy/reliability/data-loss specialist changes N/A: no data/reads/mutations/permission/lifecycle changes; existing actual card privacy/context regressions still required. SQLite/NFC suites N/A by proportionate task gates, unchanged systems.
- Independent review/findings, prospective and exact postmerge gates: pending reviewer/Release Manager, not waived.
- Clean inspectable history/handoff/changelog: PASS source b49cfaf and evidence-only follow-up; changelog note supplied above. No main/push/Metro/device/data operations. Deferred TF-LEG-006 and CVA drawer checkpoints remain unchanged.
