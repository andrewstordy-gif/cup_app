# FORM-SQUARE-MILE-001 — Square Mile app implementation readiness

- Status: readiness audit and isolated native draft preview completed with independent source/UI/QA review, 3 December 2026; production implementation/integration not started.
- Product owner: Andrew Stordy. PM: /root, coordination branch `codex/china-testflight`.
- Audit agent: /root/square_mile_readiness; read-only comparison against normal main, no code ownership granted yet.
- User instruction: start the process of implementing the Square Mile form in the app, alongside the website purchasing review work.

## Phone preview delivery authorised — 3 December

Andrew explicitly requests loading the Square Mile preview into the development build on his phone. This supersedes the earlier stage's no-integration/install limit for delivery of this reviewed, development-only transient preview. Do not add production form selection, saving or NFC support. Release Manager assigned exact candidate `9133f8b7e00337317bdd591a39e6a7b4471c2518`: verify current clean/synchronized main, independent approval, prospective integration checks before main mutation, controlled protected merge and post-merge checks; record named main commit and evidence. Source/check changes invalidate approval and require fresh review. Production gate remains `__DEV__`, no new NFC compatibility contract. No resets, data deletion or native replacement needed unless fresh evidence proves otherwise; prefer existing development client and Metro reload from named main after gates. Root owns read-only device/server audit and opening the existing app; RM owns source integration and changelog. Physical display acceptance remains owner confirmation, not inferred from bundling.

Phone-readiness audit found Style Guide dispatch exists but has no reachable MENU_ITEMS entry in current AppNavigator (only Profile/Cupping Sessions/Cup Settings). Author assigned a minimal additional shared-file ownership: `src/navigation/AppNavigator.js` MENU_ITEMS guarded `__DEV__` Style Guide entry targeting the existing dispatch, no new route/navigation contract or scanner change. Required independent review includes development visibility/production omission and existing menu entries unchanged. RM holds merge until the corrected exact candidate is approved; earlier two-file review does not approve this later diff. iPhone13mini available/paired via elevated devicectl; Metro8081 already listening. No app replacement/data change performed.

## Authority and scope

Read PRODUCT_SPEC FR-028B, FR-028/028A, form/scoring requirements and FR-052/064; NDEF_PROTOCOL approved form mappings; RELEASE_1_ARCHITECTURE_DATA_CONTRACT immutable form identity/routing/persistence; UI_STYLE_GUIDE; design/source record `UI-SQUARE-MILE-001.md`. This record authorises readiness work and staged implementation planning, not silent amendment of the current two-form production contract. No email sending authorised by this task.

James-confirmed source: manual Overall 1–14, below7 fails; six independent indicators Sweetness, Acidity, Mouthfeel, Aftertaste, Structure, Cooling, each −1/0/+1; indicators never calculate Overall. Andrew-approved proposal uses one General comments field with existing automatic descriptor pills and Total score/Scan cup footer matching current forms. Unselected and numeric zero stay distinct.

## Stage boundaries

1. Read-only source audit: map form registry/manifest, setup selection, screens, persistence, sample summary, NFC routing and eventual shared-results/export boundaries. Identify exact integration files and tests; preserve CVA/Legacy behaviour.
2. Prepare isolated development-only form preview as first reviewable implementation increment after readiness and scope review, using existing UI/descriptor components. Keep it out of production session selection/NFC writes until form policy and immutable compatibility contract are approved. Do not infer draft preview is a production form or durable-results implementation.
3. Resolve James's outstanding increments, compulsory entries/null-versus-zero, sample-versus-cup scope and current labels; explicitly approve product and compatibility contract before production integration. No invented or reserved NFC enum in this task.
4. Separate persistence/routing/summary and reviewer projection integration into small reviewed tasks, then real two-phone NFC/save/offline checks against an identifiable release candidate.

## Non-scope and ownership

Read-only stage owns no production/shared files, schema, protocol, navigation contract or repository API. No phone reset, install, NFC write, cloud/backend/account work, deployment, main merge or TestFlight release. Website PM separately owns the local purchasing review prototype. Existing task/dependency owners must be coordinated before implementation touches their files. PM does not become production-code author.

## Risk and review

Production form integration is high risk for scoring meaning, immutable identity and NFC routing. Require independent QA/UX plus architecture/security/privacy review of those eventual changes. Initial audit is not implementation approval or physical evidence. Development preview will need its own exact-commit independent UI/QA review; release requires prospective integration and post-merge checks under the operating model.

## Acceptance and handoff

- Source-backed integration map and staged file ownership/dependencies recorded.
- Confirmed requirements distinguished from open questions; no invented defaults persist into production.
- First small preview scope concrete and reviewable without modifying existing form behaviour or NFC protocol.
- Exact audit baseline, code/test paths, findings and next step recorded below when available.

Audit completed below. No production tests/build/device results claimed.

## Read-only audit completed

Baseline main `6a1ecc33cfe644b4a6c3d0c1f4b0317aa027b9b2`. Registry/validation/projection: `src/features/forms/contract/index.js` and manifests; trusted tag route guard: `src/features/forms/sessionFormRoute.js`; setup/cards: `src/features/cupping/screens/CuppingSessionDetailsScreen.js`; dispatch: `src/navigation/AppNavigator.js`; persistence/completion: `src/data/sessionRepository.js`, `localDatabase.js`, `integratedSessionSchema.js`, `localTastingState.js`; existing CVA store reference `src/features/cupping/data/cvaResponseStore.js`; descriptor reuse `src/features/cupping/data/flavourKeywords.js`. Square Mile must never write into CVA/Legacy response storage or alias either NFC form. No speculative f=3 assigned.

Independent exact-candidate review: PASS for `9133f8b7e00337317bdd591a39e6a7b4471c2518`, no actionable findings. Source/UI/QA review and independently rerun scoped harness/whitespace checks recorded in `docs/reviews/FORM-SQUARE-MILE-001-PREVIEW-REVIEW.md`. Reviewer confirms isolated preview scope and no production contract changes. Author preview-entry bundle evidence is distinct from full app/device rendering; no simulator, phone install, production bundle, NFC, save/offline or TestFlight verification. This later review supersedes the author handoff's earlier PENDING marker. Next stage: actual native visual acceptance/integration preparation plus resolution of James's outstanding contract questions; no merge/release authorised or claimed here.

## Stage 1 preview author assignment

### Author handoff — 3 December

Development menu follow-up frozen at `cf71c195657bf32694ef61b298b9b6b3a843edd1`, same branch/worktree. One insertion in `src/navigation/AppNavigator.js`: append a Style Guide item only under `__DEV__`, targeting the pre-existing exact `Style Guide` route. Existing dispatch and the three original menu items unchanged. Scoped VM check extracts actual MENU_ITEMS and verifies production3/development4, original entries identical, and new menu route matches existing dispatch; PASS. An uncommitted spelling mismatch was caught by this check and corrected before freeze. Whitespace PASS; worktree clean; new exact-commit independent review required before integration. No phone/Metro action by author.

- Author: `/root/square_mile_preview_author`; branch `codex/square-mile-preview`, worktree `/private/tmp/cup-square-mile-preview`.
- Exact candidate: `9133f8b7e00337317bdd591a39e6a7b4471c2518`, based on clean main/origin-main `6a1ecc33cfe644b4a6c3d0c1f4b0317aa027b9b2`. Source worktree clean after commit; no merge/push/install.
- Changed only new `src/features/forms/square-mile/SquareMilePreviewScreen.js` and minimal `src/features/style-guide/screens/StyleGuideScreen.js` entry. Both entry and render use `__DEV__`; no AppNavigator, production form selector, registry/manifest/hash, database, scanner or protocol change.
- Manual Overall1–14 provisional integer choices; six independent explicit−1/0/+1 indicators with deselect-to-null. Shared Header, NotesInput (including existing iOS Done accessory), KeywordPillRow/readable contrast and keyword matcher reused. Total score footer mirrors Overall; Scan cup is visibly labelled PREVIEW and disabled with no callback. All component state transient; leaving destroys entries.
- Scoped mocked-React checks at exact candidate PASS: Overall stays8 while all six indicators select0; zero differs from untouched/null; deselect returns null; Chocolate/Orange descriptors deduplicate using actual matcher; scanner disabled/no callback; production render null. Temporary harness `/private/tmp/check-square-mile-preview.cjs` is author validation evidence, not committed tests or physical verification.
- Explicit-entry development iOS bundle PASS: `expo export:embed --entry-file src/features/forms/square-mile/SquareMilePreviewScreen.js --platform ios --dev true`,660modules/6assets; output `/private/tmp/square-mile-preview.ios.bundle`. Full Expo export initially failed resolving AppEntry through shared node_modules symlink; no config/source workaround introduced. The successful preview entry bundle validates this screen's dependency graph, not full app installation.
- `git diff HEAD^ --check` PASS; no new dependencies/palette/typography tokens. Typography unscaled; controls44minimum, overall wraps; keyboard avoiding shell. Browser/simulator/physical viewport/VoiceOver testing NOT PERFORMED, independent review PENDING, production dead-code elimination NOT separately verified. New source is not a user-test build and not on either phone/TestFlight.
- Open decisions unchanged: Overall increments, compulsory inputs/null semantics, sample/cup scope, descriptor vocabulary/export contract; no defaults persisted. Changelog-worthy summary: development-only draft form preview for design iteration; no production form support added. CHANGELOG untouched.

Proceed with an isolated draft native preview, not phone installation or release. Author branch `codex/square-mile-preview` from audited clean current main, separate worktree. Owned scope: new `src/features/forms/square-mile/` preview screen and minimal development-only entry in `src/features/style-guide/screens/StyleGuideScreen.js`; avoid `AppNavigator.js` by using the existing style-guide shell. Entry and preview unavailable in production via `__DEV__` guard. If that shell cannot host it without a new navigation contract, stop that integration and return to PM.

Local component state only; no Save, database, real scanner, production manifest or selector. Show concise draft identity. Provisional integer Overall1–14 and six three-way indicators retain null/zero distinction, single comments with existing keyword pills; footer matches current Total score/Scan cup tokens, scan affordance visibly preview-only and never invokes NFC. Do not add SCA defects/uniformity/instruction panels. Required validation: independence of Overall from indicators, label/order/range and descriptor reuse, no production persistence/routing changes, bundle/build appropriate to preview, exact-commit independent UI/QA source review. Physical installation/device checks remain not tested. Author handoff must provide exact commit/branch, file diff, tests and limitations before any merge consideration.

## Controlled phone-preview integration preparation — 3 December

Latest independently approved source **cf71c195657bf32694ef61b298b9b6b3a843edd1**, including the minimal development-menu follow-up; original two-file source **9133f8b** unchanged. PM expressly authorized existing-phone preview delivery and controlled protected integration. RM preserves these approved task/review snapshots from PM coordination without touching its unrelated working files. Scope is three development-preview source files plus canonical task/review and RM changelog; no production form/NFC/persistence/pin/schema/native/config/dependency changes. Existing signed development client is reusable. Full candidate-relative App development bundle and scoped source/menu/form-routing checks are required prospectively and on exact merged main. Normal checkout, Metro and phone remain root-owned; native visual acceptance pending.

## Prospective full-App validation — 3 December

Fresh remote main **6a1ecc33cfe644b4a6c3d0c1f4b0317aa027b9b2** was unchanged. Trial of preparation **81ae83f** in isolated `output/worktrees/square-mile-preview-prospective` produced **cee9675addce6a521dd4f653c6a3cf163554d6cf**, tree **288100372e8afb018e641e1c148520d28546ddaa**. Independently reran author hook harness with only its root binding relocated to this candidate: manual Overall/indicator independence, null/zero/deselect, actual descriptor deduplication, disabled scanner/no callback and production null PASS. Actual extracted MENU_ITEMS evaluated development4/production3, original3 unchanged and new route equal to existing Style Guide dispatch; source development guards PASS. Existing239 form contract and session-form routing guards PASS. Diff PASS.

Required **full App development bundle** now PASS, beyond the earlier screen-only bundle. Ignored entry `output/square-mile-app-entry.js` imports `../App` and registers Expo root, resolving candidate App/AppNavigator without changing production config or shared symlink. Command with existing Node22: `TMPDIR="$PWD/output/validation-tmp" <node22> node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/square-mile-app-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev true`. Exit0,888 modules/nine assets; SHA256 **84f5ccf472e47949a664c4198a5d350435846640ae3b389f2bb7db3350a27b65**. Preview included in development graph; no production dead-code-elimination or native visual claim. Scoped checks are `output/check-square-mile-preview.cjs`, `output/check-menu.cjs`, `scripts/form-contract-check.js`, `scripts/session-form-routing-check.js`, run using existing Node22. Final metadata-only task commit must leave source/changelog unchanged and final prospective/candidate tree equal before protected exact-head PR. Named-main postmerge checks and owner phone navigation/render acceptance remain pending.
