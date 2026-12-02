# PERF-SESSIONS-READS-001 — Remove duplicate Sessions-list setup presentation read

- Status: Independent PASS; PM-authorized Stage2 release preparation, 2 December2026.
- Owner: Andrew asks to reduce duplicate session reads, keep change small for phone testing before any further stage.
- Base: verified clean normal main/origin24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6, Stage1 immutable digest cache retained. Reconcile fresh origin before work/release.
- Authority: PRODUCT_SPEC6.8.1/6.8.2, FR-001/011/013/014/035/036 (per-session role, privacy and saved lifecycle); RELEASE_1_ARCHITECTURE_DATA_CONTRACT2.2. UI_STYLE_GUIDE quiet rows unchanged. PERF-DATA-001 diagnosis and PERF-FORM-CACHE-001 measurements are evidence, not product policy.
- Objective: Eliminate only the second full presentation read currently hidden behind `getSessionSetupAccess` for each Sessions-list row. Use the already validated same-row presentation's purpose-independent `tasting.canManageSetup` boolean for the list affordance, subject to independent proof that purpose/identity/privacy/authorization semantics remain correct.
- Implementation author: legacy_form_clean_author, isolated `codex/perf-sessions-reads-001` / `output/worktrees/perf-sessions-reads-001` from clean current main. PM coordinates; independent different-agent architecture/security/privacy/QA review and controlled release required.
- Owned scope: `src/features/cupping/screens/CuppingSessionScreen.js`, directly relevant actual-source Sessions-list regression probe(s) in scripts, this task. Existing ignored profiling harness may compare baseline/candidate with preserved artifacts. No repository API or schema changes.
- Non-scope: `sessionRepository.js`, `localDatabase.js`, profile store, form cache/manifests/scoring/pins, sample-status read optimization, Session Details or assessment screens, Save/ack/revision/recovery queue, NFC/firmware, new shared cache/API/dependency, visual redesign, private phone databases/reset/export. Do not combine a second optimization into this stage.
- Risk: Small UI caller change affects permission affordance; mandatory independent privacy/architecture/QA checks. No caller cache across rows/loads/actors. No relaxation of authoritative per-action stored-profile/role/context checks.

## Acceptance

1. One validated `getLocalTastingPresentation(row.id,{purpose:'tasting'})` per list row remains, plus existing sample-status read. Remove only redundant setup presentation call/import. `canManageSetup` must be explicit validated true or deny; do not guess from status, creator flags, NDEF or presence of saved responses.
2. Prove `canManageSetup` is purpose-independent in current authoritative presentation logic; keep tasting-purpose identity projection, sample counts/status/order/title/form/date/upload labels exactly as before for stable valid inputs. Never substitute setup-purpose coffee identity into list projections.
3. Existing setup/deletion/NFC/data action APIs still independently revalidate actor/role/context; list affordance does not grant authority. Actual-source tests cover creator preparation, started/completed/reopened creator, participant, unsupported/historical/unknown profile/pin and missing permission denial. Fresh loads reflect new stored actor/state; cancelled/stale load cannot update current screen. No persistent permission/session result memoization.
4. Compare baseline24f21fd/candidate exact actual Sessions loader with same synthetic fixtures. Row outputs identical; reduced duplicate database/identity/transaction work measured. Saved responses/results unchanged. No phone-speed prediction from Mac timing.
5. Relevant existing Sessions style/count/status/role regression gates plus meaningful actual-source duplicate-read/permission tests and pure form/cache checks pass. Candidate explicit-App iOS JS bundle, independent review, prospective current-main then exact-post release checks required. Production change remains minimal.
6. Deliver only checked main to existing development client at safe saved checkpoint. Owner compares Sessions list loading, checks visible names/counts/status and opens retained BP72.33 before next stage. Session Details delays and Legacy queued recovery remain separate outstanding work. Do not claim all performance solved.

## Handoff / review / release

Pending. Initial record must be committed before source. If presentation reuse cannot preserve the permission/privacy boundary within this one-caller scope, stop that portion and return to PM rather than expanding repository APIs. Author provides changelog intent; PM/Release alone consolidates CHANGELOG. No main/publishing/runtime/phone actions by author/reviewer.

## Author entry

Initial PM scope copied from c175207 before source. Author legacy_form_clean_author; isolated codex/perf-sessions-reads-001 / output/worktrees/perf-sessions-reads-001 from verified clean main24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6. Read per-session role/privacy/lifecycle authority and architecture2.2; no repository/action/API boundary changes allocated. Private list affordance reuse only, subject to independent purpose audit and final review.

## Author handoff — Stage2, 2 December2026

Initial scope **7e5cfbe** preceded source. Stable source/probes **9ee4acf1918363eb03c3421718162c5cc8b0dcfe** (production **0ae9ef435842ce94610a642c10ef1450ca838c30** unchanged; final commit strengthens denial-test catches only), based on clean main24f21fd. Production diff is one caller only: remove duplicate getSessionSetupAccess import/call; derive canManageSetup as `presentation.tasting?.canManageSetup === true`. Existing sample-status call and all row/style/action fields retained. No repository/cache/Details/Save/queue/profile/NFC/API changes.

### Permission/privacy audit before implementation

Author, PM and independent architecture/privacy reviewer confirmed source boundary before edit: getLocalTastingPresentationWithDb computes Boolean canManageSetup before any purpose-dependent preparation/identity projection. Both purposes return that same field. getSessionSetupAccess merely runs another setup presentation and returns it. Candidate retains original tasting-purpose projection, never setup-purpose coffee identity. Stricttrue denies missing/malformed values. List flag describes the validated row snapshot, not an authorization lease; no cache across rows/loads/actors. Current card does not consume this property and navigator opens by session.id; actual setup/data/NFC operations revalidate actor/role/context independently. Whole-local-session deletion remains available to existing roles and is unchanged.

### Focused software checks

Meaningful gates exit0 on exact source content; final denial-test refinement reruns new probe at9ee4acf, others unchanged from0ae9ef4:

```sh
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/sessions-presentation-read-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/session-card-upload-label-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/session-name-visibility-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/form-contract-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/form-manifest-cache-check.js
git diff 24f21fd --check
```

New probe executes actual complete Sessions effect (including cleanup/catch/finally), real projection/status/count/pin helpers and exact baseline24f loader for stable boolean row parity. Proves one tasting presentation+unchanged status call per row, no duplicate access read, stricttrue versus undefined/null/truthy string/number/object/array/missing-tasting denial, immutable input, all stable row fields/privacy unchanged. Cancelled/deferred old success or failure cannot overwrite new row/permission/error/loading state. Real isolated SQLite current repository proves purpose equivalence for empty creator preparation, assigned Blind preparation (tasting hides coffee while setup can show it), started/completed/reopened creator, participant and unavailable actor; participant cannot get owned setup. Genuine supported historical CVA2.0.0 empty fixture remains readable/no setup grant, unsupported/damaged pins deny or throw. No fake owner data/receipts used; fixtures only.

Updated existing Quiet rows/card/count/status/action gate removes only obsolete duplicate-call/import expectations; all other style, counts, badge, order, labels, search, delete/open/Cancel/footer assertions retained. Session-name72-projection gate, pure239 contracts and Stage1 immutable-digest trust checks pass.

**Inherited gate explicitly NOTPASS:** `saved-session-blind-identity-check.js` exits1 at line115 on candidate and unchanged clean baseline24f21fd because it demands removed generated `Session ${index + 1}` list labels. Owner removed those labels in an earlier approved change. Reproduced baseline with same Node22; log `/private/tmp/perf-stage2-baseline-blind.log`. Did not edit this unrelated stale expectation or restore unwanted labels. New actual-source privacy/role/purpose tests and retained session-name/card gates protect current required behavior. Reviewer/PM should disposition this inherited mismatch rather than report it as passing.

### Bounded paired actual-loader measurement

Ignored `output/profile-sessions-comparison.cjs` is the prior reviewed diagnostic adapter narrowed to the actual Sessions loader ONLY after seeding four valid synthetic sessions/one3-cup sample each. Stage1 cache is present in BOTH baseline24f and candidate0ae; no full unaffected Save benchmark or new snapshot API. Warm helper/DB setup outside three repeats. It AST-extracts actual loader from each source and invokes real repository/projection helpers. Baseline artifacts from earlier stages preserved.

```sh
PROFILE_SOURCE_ROOT=/Volumes/external/code/cup_app PROFILE_SOURCE_COMMIT=24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6 PROFILE_LABEL=baseline ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node output/profile-sessions-comparison.cjs 1 > output/baseline.jsonl 2> output/baseline.err
PROFILE_SOURCE_ROOT="$PWD" PROFILE_SOURCE_COMMIT=0ae9ef435842ce94610a642c10ef1450ca838c30 PROFILE_LABEL=candidate ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node output/profile-sessions-comparison.cjs 1 > output/candidate.jsonl 2> output/candidate.err
node output/compare-sessions.cjs
```

Harness SHA256 **091ff509a02479732c1823827d372a5786c434866e8f77510d96e0851fa09822**; `output/sessions-baseline.json` **96f9595db5945a4338fd8b7bd98aaf2a336f524441211216498d60935d49aa90**; `output/sessions-candidate.json` **8aabab9eec7b727b5f1fc384c455c6efedbc36824008cf935e2b20fa3462c9e2**. Complete row-output hash identical **a68fc7df990bc347d9249ac2981246275f091c26ef7436badecd26ed69ce5c86**; saved-response/result meaning hash identical **851eabfd4fdcb4dd3700eecda217da39b1964d2009a2e3d9de0f4151df91a41c**.

All three repeats:649→345SQL calls,64→38AsyncStorage gets,8→4exclusive transaction wrappers,80→40remaining SHA calls. Mac Node warmed wall14.75–16.54ms baseline versus8.02–8.92ms candidate. This is synthetic work-count/timing evidence, not a phone speedup guarantee. Existing PERF-DATA-001 caveats retained: single synchronous connection adapter permits concurrent outer status reads unlike Expo separate transaction connections, excludes native open/close/bridge/Hermes/React/device behavior; no timing buckets added together or inferred user wait.

### Candidate bundle / definition of done

```sh
TMPDIR="$PWD/output/validation-tmp" ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/sessions-read-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev false
```

Explicit ignored entry imports candidate `../App` and registers via Expo. JS bundle exit0,777modules/four assets, SHA256 **4f3a34914d127555f301a57107731ace77759a851c9b3912b26d6cf8e76d69c7**; log `output/sessions-read-bundle.log`. Built at production0ae9ef4; final9ee4acf test-only refinement has empty production-screen diff, so no repeat bundle needed.

Scoped implementation/purpose audit/targeted checks/paired parity/bundle/diff author PASS within stated limits and inherited stale gate explicit. Final independent architecture/privacy/QA review pending; protected current-main prospective/exact-head PR/separate postmerge and development delivery remain RM/PM responsibilities. No phone/private DB/reset/export/runtime/main/push/changelog operations. Owner timing/names/counts/status/BP72.33 readback and bounded Save remain device gate; do not assume prior session completion status stayed unchanged after owner's saved note edit. Stage1 retained; Details delay/recovery queue remain separate outstanding work. Changelog intent for RM: eliminate duplicate Sessions setup presentation while preserving validated permission and existing row projection. Author yields clean canonical ownership after final evidence commit.


## Independent architecture / privacy / QA review — 2 December2026

- Reviewer `cva_footer_info_review`, different author instance. **PASS for Stage2**, exact final source/probes **9ee4acf1918363eb03c3421718162c5cc8b0dcfe**, production **0ae9ef435842ce94610a642c10ef1450ca838c30**, clean author handoff **b988e94**. No blocking findings. No device-speed/owner acceptance implied.
- Independent pre-source and final callgraph audit confirms canManageSetup is computed as Boolean before all purpose-dependent preparation/coffee projection; getSessionSetupAccess merely repeats setup presentation and returns that same permission field. Candidate keeps the original tasting-purpose read/projection and status call, removes only duplicate import/call, and derives stricttrue/otherwisefalse without a cross-row/load cache. Current card does not use this field and navigation opens by ID; the list snapshot never becomes authority for later setup/NFC actions. Existing stored actor/role/context checks remain in those operations. Whole-local-session deletion remains available to existing local roles; no creator-only policy was invented.
- Independently reran all five final focused gates listed above and `git diff 24f21fd --check`: actual Sessions effect/SQLite permission probe, Quiet rows/count/status/actions gate,72 session-name projections,239 pure form contract, and Stage1 cache trust probe all PASS. Reviewed source/test diffs including final test-only refinement keeping assertions outside read-error catches. No repository/store/schema/profile/identity/cache/Save/queue/NFC/Details/native source changes.
- New actual-effect evidence checks one tasting presentation+status per row, strict denial for missing/null/malformed truthy permission, stable full row parity and deferred cancelled/stale success/failure cannot update newer rows/error/loading. Real SQLite proves purpose equivalence and tasting-versus-setup blind identity redaction, creator preparation/started/completed/reopened lock, participant and unknown actor denial. Review requested a genuine supported historical CVA2 fixture; it is now readable yet grants no setup access. Damaged/unknown pins deny or throw without a caller guess. Participant/stale actor cannot use a prior list flag to obtain owned setup. A snapshot may become stale after loading, as before; authoritative action checks remain required, unchanged and tested.
- **Inherited gate NOTPASS:** independently executed unchanged saved-session-blind-identity-check.js on candidate and runtime-identical baseline24f21fd (PERF-FORM-CACHE-001 worktree source equality checked). Both exit1 at line115 with the obsolete generated Session-label assertion. This is not counted as a passing gate or silently fixed/waived. Current actual-effect blind-purpose test, stable full-row privacy parity, retained projected-title/search checks and72 name-projection/card regressions provide meaningful coverage for this one-caller change. No removed generated labels were reintroduced.
- Independently checked profiling harness SHA **091ff509a02479732c1823827d372a5786c434866e8f77510d96e0851fa09822** and reran paired actual Sessions AST loaders with separate review labels, preserving frozen author artifacts. Baseline runtime confirmed identical to24f21fd; candidate production0ae9ef4. Outputs `output/sessions-review-baseline.json` / `output/sessions-review-candidate.json` match complete row hash **a68fc7df990bc347d9249ac2981246275f091c26ef7436badecd26ed69ce5c86** and saved semantic hash. All3 repeats reproduce649→345SQL,64→38storage gets,8→4transaction wrappers,80→40SHA calls. Independent wall times15.45–16.75ms→8.68–9.61ms on Mac are illustrative only; native transaction connections/bridge/Hermes/React/phone behavior remain unmeasured and single-connection diagnostic caveats apply.
- Privacy/scope: synthetic records only, no phone/private database/tag/runtime access or payload logging. Existing tasting identity projection, fields/count/status/order and per-action trust boundaries retained. Candidate-App JS bundle evidence above is not a signed native build or physical acceptance. Stage1 cache remains; no second repository/status/Save/queue optimization is hidden in this change.
- Review source scope complete; PM/RM protected prospective/head-matched/postmerge checks and safe development delivery remain. Owner loading/name/count/status and BP72.33 checks are still required before another stage. Reviewer changed only this record, now yielded cleanly to PM/Release Manager after review commit.

## Release preparation

RM confirms independent architecture/privacy/QA PASS **b819920**, clean author handoff **b988e94**, exact source/probes **9ee4acf1918363eb03c3421718162c5cc8b0dcfe** (production0ae9ef4 unchanged). Scoped caller/probes/task and RM changelog only; Stage1 remains and held NFC, Details, repository and Save-queue changes stay excluded. PM authorizes fresh-main prospective five-check/explicit-App-bundle validation, protected exact-head PR and distinct postmerge gates. Inherited generated-label test remains explicit NOTPASS, with source/current-purpose privacy replacement evidence above; no waiver or unrelated test fix. RM leaves normal checkout, Metro and phones untouched.

## Prospective integration — 2 December 2026

Fresh fetch confirmed unchanged main **24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6**. Isolated trial of preparation **8f3d490** produced **23786d0e14be3e8bab64caa1b09ca1fb5533d335**, tree **94e72a25a3ce122d7babf47296663271d43cdda2**. All five exact focused commands independently exit0 PASS: actual Sessions effect/purpose/privacy/role/cancellation, Quiet rows/count/status/actions,72 name projections,239 pure contracts and Stage1 cache trust. Diff PASS. Explicit candidate-relative App iOS bundle above exits0 PASS,777 modules/four assets; SHA256 **4f3a34914d127555f301a57107731ace77759a851c9b3912b26d6cf8e76d69c7** matches author. Inherited generated-label gate remains NOTPASS as independently reproduced/dispositioned above; it was neither fixed nor counted among passing gates. Final record-only evidence must leave runtime/probes/changelog unchanged and final prospective/candidate trees equal before exact-head PR. Exact postmerge checks and owner device acceptance remain separate pending gates; held NFC/Details/Save-queue work stays excluded.
