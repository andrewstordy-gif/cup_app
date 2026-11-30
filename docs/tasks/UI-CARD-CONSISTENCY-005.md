# UI-CARD-CONSISTENCY-005 — Shared Defect notes consistency

- **Status:** Protected PR42 merged; exactpostmerge software PASS,30 November2026. Owner UI checkpoint pending. PM approved record4c9f32d before source implementation.
- **Authority:** PRODUCT_SPEC §6.6 source-faithful independently versioned SCA observations and §6.8 permitted saved sample details; existing UI_STYLE_GUIDE note surfaces and neutral defect attribution. No technical contract changes.
- **Objective:** Align Legacy shared Defect notes with CVA: optional saved text after the roast group, immediately before Final score, preserving original text bytes.
- **Base/branch/worktree:** clean main/origin `27cc8c762a670f736f343fbdaba9d144dbef6699`; `codex/ui-card-consistency-005-defect-notes`; `output/worktrees/ui-card-consistency-005`.
- **People/dependencies/risk:** author legacy_card_stage1; different legacy_card_review independent QA/UX/privacy reviewer; Release Manager protected integration. Depends on accepted Legacy drawer and UI-CVA-011. Low presentation/source-attribution risk.
- **Expected files:** `src/features/forms/legacy/LegacySampleCard.js`, `src/features/forms/legacy/legacyCardPresentation.js`, `scripts/legacy-sample-card-check.js`, this task. Existing CVA source/probe unchanged. Other files require PM allocation after reproduction.
- **Non-scope:** New fields/reads/storage/drafts/inputs/scoring, new descriptor generation, freshness/performance rewrite, NFC, geometry/styles, CVA source, empty-box policy, merging shared description with dedicated roast notes. PM/Release owns CHANGELOG.

## Acceptance / decisions

1. Move only Legacy's neutral shared Defect notes section after Cup assessment and dedicated roast notes/roast defects, immediately before Final score when present. Dedicated `response.roast_level_note` remains separate Roast notes; shared `response.defect_description` is not roast-only or bean-only. Do not fabricate a CVA roast-note field.
2. Derive shared defect text only from the existing current committed response. Render a string only when `trim()` is nonempty, preserving the original string for display. Missing/null/malformed/empty/whitespace-only values omit this optional section; selected defect flags are not required. Other note projections remain unchanged.
3. Preserve existing source/current-snapshot/recovery exclusion, loading/error/inactive/collapse behavior, controls, read counts, accepted styles/headers/geometry and score/info semantics. No placeholders, parser/pills or source mutation for shared defect text.
4. Meaningful existing Legacy probe checks description-only/no flags, whitespace/malformed omission, exact multiline original bytes, neutral section ordering, dedicated roast source distinction, immutable source, unchanged reads and failure/context suppression. Existing CVA probe passes unchanged. Explicit candidate-entry iOS JS bundle and diff check pass on exact source commit.
5. Independent different-instance QA/UX/privacy PASS before Release Manager prospective current-main checks and protected head-matched PR integration. Exact postmerge evidence is separate; PM handles normalmain/Metro and owner check. No author main/push/Metro/native/device/data operations or physical NFC claims.

## Baseline audit

At `27cc8c7`, `legacyCardPresentation` projects shared description through trimming `text()`; JSX displays any truthy projection independently of selected flags, but places the section before Cup assessment/roast. Read-only Node assertion with description-only response and no flags confirmed nonempty text is projected, with surrounding whitespace removed. No additional saved nonempty-description omission was reproduced; no private device data was read. Any new omission outside placement/preservation must be reproduced and returned to PM before expanding scope.

## Handoff / evidence / review

### Protected integration / exactpostmerge evidence

- [PR42](https://github.com/andrewstordy-gif/cup_app/pull/42) merged exact final head **85b390fea34ceed74c94ce0e3735f2f135ddfff6** into unchanged live main **27cc8c762a670f736f343fbdaba9d144dbef6699**. Final task-only delta from tested027b130 preserved source/probe/changelog. Connected metadata non-draft/mergeable/exact head/base; empty statuses not used as approval. Durable independentf1ec48d/executed assigned gates supplied software approval.
- Live protection enforced admins/PRrule, forcepush/delete disabled, technical reviewcount0/no requiredCI. Normal exacthead merge without bypass/directmainpush produced **ec6beac56ec1586e4e4ceb62970fdde51729bda5**, parents27cc8c7/85b390f, tree **e801c3f7c28a0b0300c848e42a6f64f9f3f3b689**, equal to validated final prospective tree.
- Exact remote merge isolated checkout: Legacy+CVA existing probes **both PASS**, explicit candidate-relative iOSJSbundle **PASS**, SHA256 **b45dfd81f3e26b68d9129e0201c13f17eac47df43994689bed2a453b03732089**, identical to independent/prospective source. Clean checkout/diffcheck PASS; ignored logs/results/bundle under output/worktrees/ui-card-consistency-005-prospective/output/ui-card-consistency-005-release/postmerge-* and postmerge.jsbundle; no unrelated tests.
- Protected integration/exactpostmerge software DoD **PASS**. PM notified normalmain may be synced/Metro90548 refreshed; no native/install/data/device/server action by Release Manager. Owner shared-note section appearance/VoiceOver/NFC/fullV1 unverified; dedicated roast source and separate emptybox stage preserved. Taskbranch retains postmerge evidence; main holds premerge approval snapshot.
- PM live handoff: clean normalmain fast-forwarded/confirmed **ec6beac**. Metro90548 running, reload reported **No apps connected**. One bounded existing-app launch acquired tunnel/usage assertion then timed out15seconds/exit2; no automatic retry. No fresh bundle observed. Source current/server ready, phone updated appearance unconfirmed; owner must open/unlock Cup. No native/install/storage operations. Evidence-only record yielded after final push.

### Release preparation

- Clean yield/durable independent QA/UX/privacy PASS **f1ec48db8fef380889bcdaf7464187f0347efc5f** verified for source **0ea3f3514ad9044ea7ae1d03fe195ef30818245a**, authordocs874f5ea; PM release go fulfilled. Fresh main **27cc8c762a670f736f343fbdaba9d144dbef6699** unchanged. Only scoped changelog/task release edits; source/probe unchanged.
- Prospective/exactpost gates: Legacy+CVA probes plus explicit-source JSbundle. No broader tests/native/data/device/server actions. Owner shared-note appearance remains pending; emptybox/fetchpolicy outside scope.

### Prospective validation / software approval

- Isolated prospective **027b13030a421ca86f618f284b8ae80e1e766c1c** validated before main changed against freshly fetched main **27cc8c762a670f736f343fbdaba9d144dbef6699**, an ancestor. Candidate/prospective merge tree both **bf5d74e84d8d47780e25c0b7053e7ca1f37ea7ab**, no conflict/material source change.
- Verified Node22 existing Legacy+CVA probes **both PASS**; explicit candidate-relative iOSJSbundle **PASS**, SHA256 **b45dfd81f3e26b68d9129e0201c13f17eac47df43994689bed2a453b03732089**, matches independent source. Clean checkout/diffcheck PASS; ignored logs/results/bundle under prospective output/ui-card-consistency-005-release.
- Software approval/DoD **PASS** scoped acceptance/meaningful exact-source and order/omission/freshness tests/existing regressions/bundle, independent QA/UX/privacy review, no unrelated changes, clean history/handoffs/changelog/resolved findings. New guide/visualpattern/native/scoring/protocol/data/read/architecture/NFC/broader suites **N/A**, existing presentation/source contracts unchanged. Owner appearance/VoiceOver/NFC/fullV1 unverified. Final task-only evidence preserves source/tests/changelog; exact protected head/base/exactpost mandatory.

Pending approved implementation, exact-source two card probes and explicit candidate JS bundle, proportionate DoD PASS/N/A evidence, separate independent disposition and release references. No new product/spec decision required. Changelog intent: Legacy shared Defect notes now follows roast observations before Final score and preserves saved text exactly, consistently with CVA. Empty-note-box policy remains a later separate stage.

### Author handoff — 30 November 2026

Source **0ea3f3514ad9044ea7ae1d03fe195ef30818245a**. Only two runtime edits: relocated existing shared description section; original nonempty string retained by its projection. Existing styles, dedicated roast note projection, readers and source gates are unchanged. No further omission reproduced.

Exact-source validation uses verified Node22.14.0 at `../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node` (`NODE22`):
- PASS `NODE22 scripts/legacy-sample-card-check.js`: actual card tests new section order; description-only/no flags; missing/null/malformed/empty/whitespace omission; exact multiline text; separate dedicated roast source; source immutability/one existing read; loading/failure/inactive suppression. Existing stale refresh fixture includes shared description sentinel, and all previous lifecycle/geometry/scoring-source checks pass.
- PASS unchanged `NODE22 scripts/cva-sample-card-check.js`.
- PASS `NODE22 node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/legacy-defect-notes-entry.js --platform ios --bundle-output output/ui-card-consistency-005-ios/main.jsbundle --assets-dest output/ui-card-consistency-005-ios --dev false`:774 modules/four assets. Ignored validation entry uses Expo registerRootComponent and imports candidate `../App`, avoiding symlink dependency entry resolving main. SHA256 **b45dfd81f3e26b68d9129e0201c13f17eac47df43994689bed2a453b03732089**.
- PASS `git diff --check`; clean tested-source tree. Following evidence commit is documentation-only.

**Author DoD:** PASS scoped software acceptance, meaningful automated coverage, existing regressions, bundle, no unrelated churn, UI source/style/neutral attribution check, privacy/reliability/read-boundary self-review (existing current committed gate and no new reads/writes), clean inspectable source history, implementation/changelog handoff. N/A protocol/schema/contract documentation: none changed. N/A author physical device/NFC/native/VoiceOver certification: no such testing performed; source tests/bundle do not establish device or pilot readiness. Independent QA/UX/privacy disposition is awaiting different reviewer and remains required, as do Release Manager prospective integrated-main checks before merge and exact postmerge validation. PM coordinates subsequent owner UI check; author performed no main/push/Metro/native/device/data operations.

### Independent QA/UX/privacy review — PASS,30 November2026

Different agent instance `legacy_card_review` reviewed exact source **0ea3f3514ad9044ea7ae1d03fe195ef30818245a** and docs-only evidence **874f5ea**. No findings or unresolved blockers. Reviewer made no production edits.

- **Acceptance/QA PASS:** independently ran assigned Legacy and unchanged CVA card probes using verified Node22.14.0; both exited0. Actual Legacy rendering proves neutral Defect notes after Cup assessment/dedicated roast group and before Final score, description-only/no flags, missing/null/malformed/empty/whitespace omission, original multiline whitespace bytes, no generated icons/pills, separate dedicated roast source, immutable payload and unchanged one-read behavior. Prior stale-context test now includes shared description; failure/loading/inactive suppression and previous lifecycle/geometry checks retained.
- **UX/source/privacy PASS:** only existing section placement and one nonempty-string projection changed. The original saved string is rendered, trim tests presence only. Dedicated roast_level_note and all other note projections remain separate and unchanged; no description-to-roast attribution or data fabrication. Existing styles/controls/current committed snapshot/recovery exclusion retained; no new reads/writes/API/scoring/cache changes. Actual component/order assertions provide proportionate presentation evidence for this unchanged surface; no new browser fixture or physical-device claim.
- **Evidence/DoD PASS:** independently verified candidate-entry import of `../App` and bundle SHA256 **b45dfd81f3e26b68d9129e0201c13f17eac47df43994689bed2a453b03732089**, matching author evidence. `git diff --check` passed and handoff was clean/docs-only after reviewed source. Scope, regression, attribution/read-boundary and concise handoff requirements satisfied. Protocol/schema/contract changes N/A, none; native/NFC/VoiceOver/pilot certification N/A at this software gate, explicitly unverified.

Task record yielded to Release Manager after the review commit for required prospective current-main validation, protected head-matched PR integration and separate exact postmerge checks. PM owner appearance checkpoint follows; empty-note-box and other visual changes remain outside this task.
