# UI-SCORE-INFO-003 — Circled score information at heading right

- **Status:** Protected PR32 merged; exact postmerge software PASS,30 November2026. Owner phone appearance pending. Andrew selected Heading right from UI-SCORE-INFO-002 and explicitly requested implementation on both forms.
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

### Protected integration / exactpostmerge evidence

- [PR32](https://github.com/andrewstordy-gif/cup_app/pull/32) merged exact final head **ea580a59fe200c5216989d1e3b61a4cc5cd54b43** into unchanged live main **a6e8b0f99cbee1ac5be3ebc8f2456b6efd7ec2cf**. Final task-only evidence delta from testede8dbcfe preserved source/guide/changelog. Connected PR metadata non-draft/mergeable/exact head/base; empty combined statuses not treated as approval. Durable independent3d43a9c/executed scoped gates supplied software evidence.
- Live protection enforced admins/PR rule, no forcepush/delete, technical reviewcount0/no requiredCI. Normal head-matched merge without admin bypass/direct main push produced **dea72c9a12226575f878d7b81f122fcd0411e36e**, parentsa6e8b0f/ea580a5, tree **8c9c2263a02f3aa60e814fbd3dfcb838f8a3bab0**, equal to validated final prospective tree.
- Exact remote merge isolated checkout: existing Legacy+CVA actual-component probes **both PASS**, explicit-source iOS JS bundle **PASS**, SHA256 **b84d4c7aebb9702698f001124226bb1bda26fbc1eb1d5f5ce2f1c1b1654c0d94**, identical to independently reviewed/prospective source. Clean checkout/diffcheck PASS. Logs/results/bundle ignored under output/worktrees/ui-score-info-003-prospective/output/ui-score-info-003-release/postmerge-* and postmerge.jsbundle. No broader suites run; no new concern justified them.
- Protected integration/exactpostmerge software DoD **PASS**. PM notified it may sync normalmain and refresh existingMetro37900. No native/install/data/device/server operation by Release Manager. Owner physical appearance/touch/VoiceOver still unverified; no pilot claim. TF-LEG-006 and staged CVA drawer remain deferred. Postmerge evidence retained on task branch; main holds premerge approval snapshot.
- PM observed clean normal main fast-forwarded/synchronized to **dea72c9a122**. Existing Metro37900 reload initially produced no output; normal devicectl foreground launch with current payload succeeded11:53:22UTC. Subsequent Metro fresh iOS bundles88ms/64ms, one module, with only existing deprecation warnings. Current JS load observed, owner circled-icon position/appearance still pending. No install/native/data operations. Evidence-only record yielded to PM after push.

### Release preparation

- Clean task yielded with durable independent PASS **3d43a9cea197649b0c47eed3ff692c9a14f01624** for source **b49cfaf2e74e8801cf582c3663cf6416e4bb0faf**, documentation8e546c2; conditional PM go fulfilled. Fresh main **a6e8b0f99cbee1ac5be3ebc8f2456b6efd7ec2cf** unchanged. Release Manager edits only scoped changelog/task; reviewed source/guide unchanged.
- Proportionate required prospective/exactpost gates: existing Legacy+CVA card probes and explicit candidate JS bundle. SQLite/NFC/native/data/server/device actions N/A for no-data/no-flow visual change; owner phone appearance remains pending after PM normalmain/Metro37900 refresh.

### Prospective validation / software approval

- Isolated prospective **e8dbcfeec869ed544940e41f2d8dba83ead4d43d** checked before main changed against current main **a6e8b0f99cbee1ac5be3ebc8f2456b6efd7ec2cf**, an ancestor. Candidate/prospective merge tree both **24638a0f7b4ac135bb578568611a4d95d6b386ba**, no conflict or material change.
- Verified Node22 existing Legacy+CVA actual-component probes **both PASS**; explicit candidate-relative iOS JS bundle **PASS**, SHA256 **b84d4c7aebb9702698f001124226bb1bda26fbc1eb1d5f5ce2f1c1b1654c0d94**, matches independent source. Clean checkout/diffcheck PASS. Ignored logs/results/bundle under prospective output/ui-score-info-003-release.
- Integration software approval **PASS**: independent3d43a9c/no findings, scoped acceptance/existing behavior checks, bundled icon/source visual UX/accessibility review with native limits, bundle, guide/changelog/handoffs/clean history. New style-mirroring tests **N/A** (reversible presentation covered by existing probes plus visual review). Contract/security/storage/NFC/native and broader SQLite gates **N/A** (no data/flow/runtime boundary changes). Actual phone touch/VoiceOver/appearance remains unverified. Exact protected head/base and postmerge gates still required; final task-only evidence preserves source/guide/changelog.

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


### Independent review —30 November2026

**Reviewer:** /root/legacy_card_review, different instance from author. **Software PASS** at runtime **b49cfaf2e74e8801cf582c3663cf6416e4bb0faf**; author evidence **8e546c2** confirmed task-documentation-only and tree clean before this record. Code/QA/UX review has no unresolved findings in the assigned low-risk scope.

- Independently ran the existing Legacy and CVA actual-component probes on exact b49cfaf: **both PASS**, retaining actual shared dialog opening, closed-content absence, dismissal/context boundaries, provenance/warnings, no-parent-side-effect and accepted card regressions. No new style-mirroring test was added. Broader SQLite/NFC suites N/A because no data/flow changes; not run. Candidate explicit-source iOS JS bundle independently verified SHA256 **b84d4c7aebb9702698f001124226bb1bda26fbc1eb1d5f5ce2f1c1b1654c0d94**, matching author773-module/four-asset evidence; no duplicate bundle/native build.
- Source diff changes only shared heading width/space-between placement, nonshrinking44-point target and explicit info-circle name. Existing icon_status token supplies22-point neutral visible glyph within44-point target. Heading can shrink/wrap without shrinking typography. AppIcon adds only a guarded info-circle → bundled Ionicons information-circle-outline route with accessible=false; old info/default consumers and all other routes remain unchanged. Dialog content/hooks/actions, card wiring, event handlers, data reads, score values/geometry and CVA note spacing are untouched.
- Independent actual-source shared heading/ScoreInformation/IconButton/AppIcon rendering inspected for both Legacy and CVA heading strings at320pt,390pt and320pt2× text. Labels remain leading, circled icon trailing, with no overlap; the visible circle remains small rather than filling the touch target. Both form wiring paths are exercised by the existing card probes. Screenshots/HTML/renderer retained in ignored `output/ui-score-info-003-review/`, including `score-info-heading-320.png`, `score-info-heading-390.png` and `score-info-heading-320-large.png`.
- Glyph evidence uses the actual bundled Ionicons.ttf and information-circle-outline glyphmap codepoint62361/U+F399 through a minimal Ionicons leaf adapter; AppIcon's new production route and token/colour pass through actual source. This is truthful bundled-glyph browser rendering, not a Unicode circled-i substitute. Browser adapters use React Native Web/SSR, styled noninteractive Pressable divs and synthetic enlarged Text. Card section widths/padding are fixtures matching each form's content inset; the displayed87.75 is illustrative. Native focus/touch/VoiceOver and actual phone font rendering remain unverified. `git diff --check` PASS; only assigned icon/heading/guide/task files changed.

**Yield:** Task record yielded to Release Manager after this review commit. Required prospective current-main checks, protected exact-head PR integration and exact postmerge two-probe/bundle validation remain mandatory. Native build/install/data/NFC/security-architecture gates N/A for this isolated no-data/no-flow visual refinement, with no fullV1/pilot claim. Owner phone appearance pending after normal-main Metro refresh. TF-LEG-006 and staged CVA drawer checkpoint remain deferred; no performance/cache/drawer expansion authorized here.
