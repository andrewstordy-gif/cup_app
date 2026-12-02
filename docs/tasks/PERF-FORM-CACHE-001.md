# PERF-FORM-CACHE-001 — Reuse bundled immutable form digest checks

- Status: Stage1 integrated through protected PR 56; exact postmerge software gates PASS, 2 December 2026. Owner phone acceptance pending.
- Owner request: “Please go ahead with the first stage, reducing the repeated form checks. Keep it as a small change so I can test it on my phone before we move on.”
- Base: verified clean main/origin8cdac266be221006e48f5b4095bee1170fded508; reconcile fresh origin before starting/release.
- Authority: PRODUCT_SPEC6.6, FR-028B (exact supported mapping), FR-031/035/039 (durability/revisions unaffected); RELEASE_1_ARCHITECTURE_DATA_CONTRACT2.1; existing immutable manifest/registry/form pins. PERF-DATA-001 author e457f65/review d325c24 diagnose repeated digest work; no device-speed attribution established.
- Objective: Avoid repeatedly canonicalizing/hashing the same already deep-frozen bundled manifest. Reuse only its derived digest within the JS process; continue all per-call caller registry/profile/form/identity checks.
- Scope/owned files: `src/features/forms/contract/index.js`, proportionate contract-cache regression probe in `scripts/` (or focused extension to form-contract-check), this task. Existing ignored PERF-DATA-001 profiler can measure candidate, preserving baseline artifacts. No new dependencies or public cache API.
- Non-scope: sessionRepository/localDatabase/profile/SQL changes; scoring/manifests/registry pins/version/hash changes; caching mutable registry entries, response/session/access/result/context data; Save acknowledgement, actor/revision/privacy checks; Legacy recovery queue; NFC workflows; visual design; guide; phone database/reset/install; production publishing beyond ordinary reviewed merge/development delivery.
- Implementation: temporary author legacy_form_clean_author, isolated `codex/perf-form-cache-001` / `output/worktrees/perf-form-cache-001` from current main. PM owns coordination only. Different independent reviewer covers architecture/QA/security/privacy and focused release agent performs protected integration. No overlap with held NFC feature.
- Risk: Small code surface but shared form-trust boundary; independent architecture/privacy/QA review mandatory. Reject unsupported/ambiguous/tampered current registry and identities exactly as before, including after cache warming. Do not broaden historical support.

## Acceptance

1. Only already deep-frozen, module-owned bundled manifest content has its canonical digest reused. First resolution still computes/verifies the actual bundled content against the selected entry; failed digest calculation never produces a success/default. Cache lifetime is process/module lifetime, not persisted state.
2. Every call still checks profile, integer form enum, registry cardinality and entry key/version/hash, and trusted pinned identity shape/match. Mutable custom registries must reflect edits/duplicates/removals after a successful warm call. No cached success object/identity reused for caller mutation.
3. All current/historical scoring, malformed inputs, exact pins and unsupported mappings retain existing outputs; no form version/hash/manifest changes. Historical CVA branches use the same bounded immutable-digest reuse where appropriate; no cache of response hashes/actor/session tokens.
4. Actual source regression proves reduced bundled digest work across repeated lookups and preserved warm-cache rejection cases (wrong/mutated hash/key/version/profile/form, ambiguous/absent rows, identity mutation, returned identity mutation). Existing pure239 contract gate and relevant routing/read-save integration checks pass; add only meaningful focused cases.
5. Compare unchanged synthetic workload with candidate: report manifest hash counts and total work/timing, exact source/artifact identity; SQL/storage/transaction counts and saved outputs must remain unchanged. Mac results are not phone speedup acceptance.
6. Candidate explicit-App iOS JS bundle, independent review and prospective current-main then exact-post controlled merge checks pass. Development delivery only from checked main. Owner tests loading/list/saved totals and a bounded Save before any next-stage change. No claim that Stage1 solves all latency.

## Handoff / review / release

Pending. Author supplies changelog intent; only PM/Release owns CHANGELOG. No source work before this record is preserved in the isolated task. Root will update normal checkout/Metro only at a safe owner checkpoint; retain saved phone records and no physical tag writes.

## Author entry

Initial PM scope copied from a9726a2 before source. Author legacy_form_clean_author; isolated codex/perf-form-cache-001 at verified clean main8cdac266be221006e48f5b4095bee1170fded508. Only private immutable bundled-manifest digest reuse plus focused probes/task allocated. Independent architecture/privacy/QA reviewer assigned; no production/data/runtime/phone change outside allocation.

## Author handoff — Stage1, 2 December2026

Initial task **9e8410a** preceded source. Stable source/probe **1cc58dce69e95b8da158a0e12b542569b6bbf55e**, from clean main8cdac26. One production file changed: private WeakMap stores derived digest for the five already deep-frozen module-owned manifests. First successful digest computation is retained; throwing computation leaves no cache entry. Every existing profile/form/registry cardinality/key/version/hash/pinned-identity expression remains live. No public cache API, result/identity/registry/session/response cache, manifest/pin/version/hash change or broadened historical support.

### Targeted conformance evidence

Commands exit0 against exact source content1cc58dc (first three before commit, subsequent actual UI/read-save workload after commit; source unchanged throughout):

```sh
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/form-manifest-cache-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/form-contract-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/session-form-routing-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/cva-response-ui-save-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-appearance-check.js
git diff 8cdac26 --check
```

Focused new actual-source test proves exactly five hashes/canonicalizations across repeated active+historical resolutions, live warm-cache rejection of mutated caller profile/form/key/version/hash, duplicate/removed rows, malformed/mutated pinned identity and returned-identity mutation isolation. Cold wrong registry hash rejects, later valid row succeeds without a cached success. Canonical/digest exceptions do not seed cache; tampered bundled JSON injected before isolated module initialization still rejects cold/warm. All nested manifest content is frozen; public exports unchanged. Historical CVA versions preserved; historical Legacy support not invented. Existing239 contract assertions and routing cases pass. Actual CVA Save/timer and Legacy read/Save/source/disclosure/context probes pass.

### Paired synthetic comparison — unchanged data/request semantics

Ignored comparison copies the frozen PERF-DATA-001 harness into this task; original baseline artifacts unchanged. Only diagnostic additions are explicit source/output labels and a SHA256 of final `{form,complete,response,result}` per sample to compare saved meanings without printing note text. Baseline uses actual clean main8cdac26 source; candidate uses1cc58dc. Both run sequentially on Mac Node22 with4synthetic sessions/1active3-cup sample each, valid actual repository setup/read/Save calls, same actual Sessions AST loader and real SQLite adapter. No phone/private data.

```sh
PROFILE_SOURCE_ROOT=/Volumes/external/code/cup_app PROFILE_SOURCE_COMMIT=8cdac266be221006e48f5b4095bee1170fded508 PROFILE_LABEL=baseline ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node output/profile-cache-comparison.cjs 1 > output/baseline.jsonl 2> output/baseline.err
PROFILE_SOURCE_ROOT="$PWD" PROFILE_SOURCE_COMMIT=1cc58dce69e95b8da158a0e12b542569b6bbf55e PROFILE_LABEL=candidate ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node output/profile-cache-comparison.cjs 1 > output/candidate.jsonl 2> output/candidate.err
```

Harness SHA256 **062feb8d67fac43f82020931f8d0e3ad656665135e7c96ae832efebe71e0e950**. Baseline `output/metrics-baseline-1.json` SHA256 **ef462615b41bc8a5f23b170765b195d7119d057f86a23b54eb1afc6461e02cc2**; candidate `output/metrics-candidate-1.json` SHA256 **ddd0bb9271a4bb74e69df11f67a41335c5d183c315c849fee1d8b9c153b5e37d**. Final saved-output semantic hash identical: **04c5b7b0a08965e6c144d159e686b802a28a489a6c9305fba72d7d4813f78660**. A direct comparison asserts SQL calls, AsyncStorage gets and exclusive-transaction count unchanged for every measured workload, not just rows shown below.

| Warm operation (repeat1) | SQL/storage/transactions, unchanged | SHA calls baseline→candidate | Manifest SHA baseline→candidate | Mac wall ms baseline→candidate |
| --- | --- | --- | --- | --- |
| Actual4-row Sessions loader |649/64/8|312→80|232→0|56.03→15.50|
| CVA response read |90/5/1|40→10|30→0|6.79→2.07|
| Legacy response read |114/10/1|44→11|33→0|8.90→2.24|
| CVA explicit acknowledged Save |299/22/2|142→34|108→0|27.24→10.86|
| Legacy explicit acknowledged Save |363/31/2|137→37|100→0|28.53→7.32|
|20Legacy queued recoveries+Save |5523/491/42|2277→557|1720→0|474.11→118.07|

Bundled digest work disappears after warm resolution; response/context/history/schema hashes remain and are not cached. Queue/query/native request counts do not improve in Stage1. Timings are illustrative Mac measurements under Node instrumentation, not production percentages or phone speedup acceptance. PERF-DATA-001 native/single-connection/JIT/overlapping-inclusive-time limitations still apply: no native open/close/bridge/Hermes/React/device development-versus-release measurement. Original baseline diagnostic artifacts and held NFC work remain preserved. Stage1 does not claim to solve all loading/Save latency.

### Definition of done / release boundary

Scoped implementation, focused contract/routing/read-save probes, semantic-output/request-count comparison and source diff author PASS within software limits. Independent different-agent architecture/QA/security/privacy review pending; no self-approval. Candidate-App bundle evidence follows below; native/phone timing and saved-total/one-bounded-Save acceptance remain owner gate after protected current-main prospective/head-matched PR/exact-post integration. No data/store/query/actor/ack/recovery queue/NFC/UI/guide/dependency/native change; no live runtime/phone/push/main/changelog action. Changelog intent for RM: reuse immutable bundled-manifest digests while retaining fresh per-call mapping and identity validation. Author yields canonical record after final evidence commit.

`node output/compare-results.cjs` exits0, reproducing semantic equality and every-operation SQL/storage/transaction equality, plus warm SHA reductions equalling removed manifest checks. Original PERF-DATA-001 frozen harness/metrics hashes rechecked unchanged. Explicit candidate-App iOS JS bundle exit0 at1cc58dc,777modules/four assets; ignored `output/form-cache-entry.js` imports candidate `../App` and registers through Expo. Bundle log `output/form-cache-bundle.log`; SHA256 **dbc567775f5e0bf42406b5d203e0103b7e519e01b69092d0921bfdf66a61a985**. Source/probe unchanged after validation. Final handoff changes record only; independent review ownership yielded now.


## Independent architecture / security-privacy / QA review — 2 December2026

- Reviewer `cva_footer_info_review`, different agent from author. **PASS for Stage1 source change**, exact source/probe **1cc58dce69e95b8da158a0e12b542569b6bbf55e**, author clean handoff **3bb3f47**. No blocking findings. Release/device acceptance remains separate.
- Independently reran all five listed focused gates (manifest cache,239 pure contract,routing,actual CVA Save/timer and Legacy appearance/read/Save/source probe), plus `git diff 8cdac26 --check`: all PASS. Full source diff is one private WeakMap/helper and four calls replacing repeated digest calculation. Manifests are already recursively frozen before any helper use; helper call sites accept only the five module-owned bundled objects. No arbitrary/caller object or mutable registry entry is a cache key, and no resolution/identity/result/access/response state is cached.
- Trust boundary reviewed directly: every current profile/integer-form/registry cardinality/key/version/hash comparison and pinned identity shape/match remains live, with a fresh returned identity object. Digest is set only after successful canonicalization and SHA; exceptions cannot populate a default. Warm mutation/duplication/removal, returned identity mutation, cold wrong hash then valid row, injected digest/canonical failures and pre-initialization corrupted manifest probes pass. Exact current and existing historical CVA semantics are preserved, with no new historical Legacy support or public cache interface. No pin/version/hash/scoring/SQL/profile/actor/acknowledgement/recovery/NFC change.
- Independently checked comparison harness SHA **062feb8d67fac43f82020931f8d0e3ad656665135e7c96ae832efebe71e0e950** and reran it sequentially with separate review labels/output artifacts, leaving author artifacts intact. Baseline used the PERF-DATA-001 worktree runtime, independently confirmed identical to8cdac26; candidate used this exact task source. Same actual Sessions AST loader, repository/contract and real on-disk synthetic SQLite workload. Commands are the author comparison commands above with baseline root `../perf-data-001` and labels `review-baseline` / `review-candidate`; results `output/metrics-review-baseline-1.json` and `output/metrics-review-candidate-1.json`.
- Independently compared **every** measured workload label and SQL/bridge/storage/exclusive-transaction counts: no differences. Final saved semantic hash agrees across both runs and author evidence: **04c5b7b0a08965e6c144d159e686b802a28a489a6c9305fba72d7d4813f78660**. All actual repository read/Save assertions passed; response/context/history/schema hashes continue executing.
- Warm manifest hashes independently fall232→0 for list,30→0 for CVA read,33→0 for Legacy read,108→0 for CVA Save,100→0 for Legacy Save and1720→0 for20 recoveries+Save. Corresponding total SHA counts312→80,40→10,44→11,142→34,137→37,2277→557 match author evidence. Independent illustrative Mac wall times: list58.24→17.44ms, CVA Save28.17→11.22ms, Legacy Save29.37→8.64ms,20-recovery burst490.91→118.47ms. These prove eliminated repeated bundled work in the harness, not phone performance or that all latency is fixed. SQL/storage/transaction and queue-request volume remain unchanged.
- Methodology/privacy limits remain explicit: synthetic records only; no private phone data, note/tag payload logging, device/runtime action or production test/source changes by reviewer. Node single-connection adapter and artificial latency sensitivity omit native bridge/connection/Hermes/React/durability behavior; inclusive timing buckets must not be added, and matched phone before/after is still required. No cache of personal data or new retention/network exposure.
- Scope is complete for independent source review. Protected prospective/current-head/postmerge gates, development delivery at a safe owner checkpoint and owner checks of list/loading/saved totals/one bounded Save remain PM/RM gates before another stage. Reviewer changed only this task record and yields clean ownership after this commit.

## Release preparation

RM confirms independent architecture/security-privacy/QA PASS **5e1f43c**, clean author handoff **3bb3f47**, exact source/probe **1cc58dce69e95b8da158a0e12b542569b6bbf55e**. Only contract index, focused synthetic cache probe, canonical task and RM changelog enter this release. No held NFC or data/UI/native change is included. PM authorizes fresh-main prospective five-check/explicit-App-bundle validation, protected exact-head PR and distinct exact postmerge gates. Owner phone speed/saved-total/Save acceptance remains separate; RM leaves normal checkout, Metro and phones untouched.

## Prospective integrated validation — 2 December 2026

Fresh remote fetch confirmed unchanged main **8cdac266be221006e48f5b4095bee1170fded508**. Isolated trial of preparation **a3a5d80** produced **00ee60548788b814169a35d802a7c4f722704f3c**, tree **d519400161eff73046b67ead47ac06a35eb50aa3**. Independently executed all five exact focused commands above: cache adversarial checks,239 pure contracts,routing,actual CVA Save/timer and Legacy appearance/read/Save probes all exit0 PASS. Diff check PASS. Explicit candidate-relative App bundle command above exit0 PASS,777 modules/four assets; SHA256 **dbc567775f5e0bf42406b5d203e0103b7e519e01b69092d0921bfdf66a61a985** matches author. Prior independent paired semantics/request-count evidence remains scoped evidence, not a phone timing claim. Final task evidence is metadata only: verify unchanged source/probe/changelog and equal final prospective/candidate tree before exact-head PR; distinct actual postmerge checks and phone acceptance remain pending. Held NFC changes and other performance stages are excluded.

## Protected merge and exact postmerge — 2 December 2026

Final task head **e85f2a2c4165682d49e1dc1abefe1d7032e70642** and final local trial **ae647e2cad01484494fe648d3409c7e539b96f3f** share tree **3ad4e4a6e11fd5d9cb1c3ebc46c0de7abaecca45**. Final metadata-only evidence changed no source/probe/changelog from validated00ee605. Published only this four-file scoped task to the existing authorized private repository. [PR 56](https://github.com/andrewstordy-gif/cup_app/pull/56) was CLEAN/MERGEABLE at the exact head, with live main still **8cdac266be221006e48f5b4095bee1170fded508**. Controlled `gh pr merge 56 --merge --match-head-commit e85f2a2c4165682d49e1dc1abefe1d7032e70642` used no admin override or direct main push. Merge at **2026-12-02T16:54:02Z** produced **24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6**.

Fetched and checked actual merged main detached in the isolated prospective checkout. Exact main tree **3ad4e4a6e11fd5d9cb1c3ebc46c0de7abaecca45** equals the validated final trial. Distinct postmerge execution of all five listed focused probes exit0 PASS: immutable cache adversarial cases;239 pure contracts; session-form routing; actual CVA Save/timers; actual Legacy appearance/read/Save. Clean worktree and diff PASS. Reran explicit candidate-relative App iOS bundle command: exit0/four assets, SHA256 **dbc567775f5e0bf42406b5d203e0103b7e519e01b69092d0921bfdf66a61a985**, identical to author/prospective. Cached postmerge bundler reported727 modules versus777 clean prospective; bundle output bytes match.

PM notified checked main is ready for normal-checkout fast-forward/development delivery at owner checkpoint. RM changed no normal checkout, Metro, phone/tag or saved data; held NFC source and other performance stages remain excluded. Owner phone list/loading/saved-total/one-bounded-Save acceptance is still pending and must precede another stage. Mac profiling establishes removed repeated bundled work with unchanged requests/semantics, not a phone-speed improvement or complete latency solution. Final record-only evidence commit follows these validations.


## PM development delivery — 2 December2026

Normal clean main `/Volumes/external/code/cup_app` fast-forwarded to reviewed merge24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6 after Release Manager exact-post gates passed. Existing Metro PTY36861/port8081 stayed running. Explicit reload produced a fresh iOS AppEntry bundle92ms; this proves a connected client requested the updated bundle, not which phone or performance acceptance. No native reinstall/data reset/tag write. Current native Debug0.1.0(5) remains the existing developer client. Owner to reopen/reconnect iPhone8 Cup if needed, compare Sessions/list and retained BP72.33/XS86.00 plus a bounded Save. Stage2 queries/recoveryqueue and held NFC fix remain excluded. Stop here for owner feedback before further optimization.

## Owner recording after delivery — performance still pending

Owner supplies `/Users/andrewstordy/Downloads/RPReplay_Final1796231674.MP4` in response to iPhone8 reopen/Sessions comparison. Duration18.3183s; local half-second samples inspected under ignored `output/performance-stage1-phone-review`. No SIM status bar, two current sessions and BP72.33 are consistent with participant iPhone8. This is contextual identity, not embedded source/hardware metadata. Metro has another fresh130ms iOS bundle request since delivery; its logs do not identify the requesting phone. Inspector list returned empty at inspection and cannot establish per-phone bundle identity.

Visible states: menu through4.0s; by4.5s Sessions lists both current sessions as Complete. At7.0–9.0s Session Details shows `Checking saved session form…` and `Checking local session ownership…`, with temporary Untitled/Draft placeholders. At9.5–12.0s Sessions shows Loading; at12.5s Legacy Test2Dec Details is populated, Complete, BP72.33/seven7.00 visible. These are approximate visible-state intervals, not tap-to-SQL measurements; touches/cancellation timing and any unseen intervening state are unknown. Do not infer a stale-navigation bug or regression from the screen switches alone. Earlier baseline clip was likely primary iPhone13mini/four rows, so this is NOT a controlled same-device before/after speed comparison.

Noticeable multi-second delay remains; do not mark overall performance accepted or declare Stage1 sufficient. Retained BP72.33 is visually corroborated in this clip; notes/XS and one bounded explicit Save still need owner check. Next add one full stop to iPhone8 BP General tasting notes, Save, time until button returns to SCAN CUP and verify72.33. This deliberately limits recovery backlog to one edit. No Stage2 implementation or additional optimization authorized by this video intake.

### Bounded Save recording

Owner reports “about0.5s” and supplies `/Users/andrewstordy/Downloads/RPReplay_Final1796232391.MP4`, duration11.7667s. Local half-second samples inspected under ignored `output/performance-stage1-save-review`. BP/Legacy A starts with72.33 and General tasting note `Phone B general note`; a full stop is added, keyboard dismissed, SAVE displayed, and SCAN CUP/72.33 visible by9.0s through10.5s. Record one-character explicit Save/result consistency PASS by owner report plus video corroboration; timing approximately0.5s is Andrew's estimate, not an independently measured tap-to-ack interval. Samples show SAVE approx6.5–8.5s, but no touch marker establishes the exact tap; do not convert that whole interval into a measured Save duration or claim a numeric before/after speedup. General note after the action visibly ends with a full stop. No long-note burst, cold recovery or all-device timing acceptance inferred.

Stage1 software and bounded phone Save checks now have evidence; significant navigation/loading waits remain in the prior recording. Recommended next separately scoped stage is reducing duplicated read/presentation work for Sessions loading, with retained authority/privacy/identity checks and separate phone comparison. Do not start Stage2 or alter the Legacy recovery queue without owner authorization.
