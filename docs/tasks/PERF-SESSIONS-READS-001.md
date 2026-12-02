# PERF-SESSIONS-READS-001 — Remove duplicate Sessions-list setup presentation read

- Status: Owner-authorized Stage2, initial record before implementation, 2 December2026.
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
