# PERF-DATA-001 — Measure slow session loading, score population and Save

- Status: Diagnostic investigation complete with independent bounded review PASS, 2 December 2026. Stage1 follow-up delivered for owner testing; native/device timing attribution remains unverified.
- Follow-up: Owner authorized Stage1 in PERF-FORM-CACHE-001. Immutable bundled-digest reuse merged through PR56/main24f21fd and delivered to the existing development server; phone acceptance pending. This supersedes the initial no-fix-allocation status for Stage1 only. Query/recovery-queue work remains unallocated.
- Owner: Project Manager; separate temporary author and independent QA/architecture/privacy review required before any production persistence/query change.
- Authority: PRODUCT_SPEC local persistence/offline durability and deterministic saved-response recovery; AI operating model release gates. Preserve all acknowledged Save semantics, context fences, immutable form pins and local participant isolation.
- Sources: TF-FB-006 (Save/scan-open delay), TF-LEG-006 (Legacy saved scores populate slowly), TEST-NFC-TRIAL-001 (iPhone8 multi-second Save), new owner recording `ScreenRecording_12-02-2026 16-19-10_1.MP4`.
- Objective: Identify and time distinct list-load, session-detail load, committed score population and explicit Save stages, then propose the smallest evidenced fix.
- Non-scope: NFC workflow changes, firmware, UI redesign, schema migration, deleting/resetting phone databases, importing private databases, replacing durability with optimistic success, cloud sync, dependency upgrades or release publishing.
- Current served source: clean normal main8cdac266be221006e48f5b4095bee1170fded508, Metro development clients0.1.0(5). Recording exact source/device not independently embedded; contextual identity below.
- Current work allocation: PM coordination on codex/china-testflight. Temporary diagnostic author `legacy_form_clean_author`, isolated branch `codex/perf-data-001` / `output/worktrees/perf-data-001` from current clean main8cdac26. Scope: read actual Sessions/list/detail/form Save repository/SQLite/contract paths; ignored synthetic benchmark harnesses and timing artifacts; this canonical record. No production source changes, phone database access, runtime swap or publishing. Independent different-agent QA/architecture/privacy diagnosis review required before reporting a confirmed bottleneck. Any fix needs PM allocation and before-source task update.
- Risk: Diagnosis low; query/write/persistence fixes potentially high and require proportionate independent architecture/security/privacy/QA review plus prospective and exact-post integration validation.

## Acceptance / diagnostic boundary

1. Separate measured UI intervals from actual SQL time, JS work, repository validation, transaction serialization, rendering and development overhead. Do not declare database root cause from a spinner/video alone.
2. Reproduce with synthetic data and exact candidate identity; instrument only bounded stages, without logging note text, tag payloads or private database contents. Compare matched development/release conditions before blaming development overhead or hardware.
3. Preserve two-phone independent results, scoring/form-pin checks, acknowledged-save durability, offline recovery and revision/completion fences. No data-reset workaround.
4. Before implementation: concrete bottleneck evidence, isolated scope/author/review allocation. After implementation: independent review, relevant regressions and candidate bundle; protected prospective/exact-post gates and owner timing comparison. No fix or speedup claimed at intake.

## Initial recording inspection

Attachment local path `/Users/andrewstordy/Downloads/ScreenRecording_12-02-2026 16-19-10_1.MP4`, duration8.2233 seconds decoded locally using AVFoundation. Two-second sampled frames show menu at0s, Sessions `Loading / Loading saved sessions…` at2s, four session rows at4s, Legacy Test2Dec details with BP86.00 at6s. BP86.00 plus older17Nov sessions and notched/cellular status bar are consistent with primary iPhone13mini rather than freshly reset iPhone8; this is inference, not hardware metadata verification. User states database retrieval generally slow. Qualitative iPhone8 Save delays are separate observed evidence, not measured by this navigation clip. Half-second frame inspection pending for tighter visible-state intervals. Raw video and frames remain ignored local artifacts; no upload/database access/source change.

### Half-second visible-state review

PM inspected17 sampled frames at0.5s increments. Menu remains at0.5s; Sessions Loading is visible at1.0/1.5/2.0/2.5s; four rows appear by3.0s. Thus the visible list wait is approximately2s, with half-second sampling uncertainty and no tap marker; this is not a SQL benchmark. Sessions remains visible through5.0s; by5.5s Legacy Details already shows BP and its populated86.00 score. No distinct blank-score phase or additional details-load duration can be isolated from these samples; do not treat the2s between list appearance and navigation as database work, because the user tap time is unknown. This tighter inspection qualifies the preliminary chat observation about a second wait. No Save action occurs in the clip.

Observed symptom: noticeable list loading for only four sessions, plus separate owner-reported multi-second iPhone8 Saves. Database execution, validation/serialization, UI work and development overhead remain unmeasured causes. Next diagnostic work should instrument distinct stages with synthetic records and exact candidate identity, then independently review a small fix if a bottleneck is established. Current task has no implementation or gate waiver.

## Handoff / review / release

Author handoff e457f65 and independent bounded diagnosis PASS d325c24 are recorded below. PM mirrored this reviewed record into the persistent project checkout. No implementation, hardware speedup or release claim. Changelog N/A for evidence-only investigation.

## Investigation allocation — owner request 2 December

Andrew explicitly asks to investigate the cause of slow loading and saving. Diagnostic author should profile the actual source against small synthetic databases using existing harness patterns, separating database calls from JavaScript/contract/hash validation, redundant reads/initialisation, transactions and UI scheduling. Capture counts/timing for four-session list, one-session details, Legacy/CVA read and explicit Save, including repeated warm operations and relevant scaling. Never use private phone records or print note text. Establish what is measured on Mac/synthetic runtime versus what still needs device profiling; do not infer native speedup from Node. Root coordinates and can independently inspect callers. Deliver exact reproducible commands/source identity/findings and remaining uncertainties; independent review follows. NFC recovery source remains separate and held.

## Author diagnostic entry

Initial copied PM scope5269b29, before diagnostic code/artifacts. Author legacy_form_clean_author; isolated codex/perf-data-001 / output/worktrees/perf-data-001 from verified clean synchronized main8cdac266be221006e48f5b4095bee1170fded508. Operating-model authority/review boundaries and PRODUCT_SPEC6.8/10.1–10.3 durability/performance/privacy read. Allocation is diagnostic only, ignored synthetic harnesses/artifacts + this record; no production/test/source/phone/runtime mutation, and no resumption of held NFC diagnosis.

## Diagnostic author handoff — 2 December2026

Evidence-only author checkpoint **ec2abef**, source byte-identical to clean main **8cdac266be221006e48f5b4095bee1170fded508**. No production/test changes. Four synthetic creator sessions, two CVA/two Legacy, one active3-cup sample/session, current pins and valid complete source responses. Seeded through existing actual repository fixture APIs with synthetic verification, no copied owner receipts/data or physical NFC operations. No scaling beyond this bounded case; repeat20-edit queue models workload amplification.

### Reproduce / stable local evidence

Working directory `/Volumes/external/codex-worktrees/china-testflight/cup_app/output/worktrees/perf-data-001`:

```sh
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node output/profile-data.cjs 1 > output/metrics-1.jsonl 2> output/profile-errors.log
```

Node22.14.0/darwin-arm64 on Mac, real on-disk synthetic SQLite, actual repository/contract/profile source. Ignored harness SHA256 **2a7bb4ed54401b3385ba3ebfecc14ceda1a6c0c9b790c546a4ba07010da7e7d4**. Stable final raw metrics `output/metrics-1.json` SHA256 **ad663e3d2d2b368075c9b59793a21451261769ec10cccffca2f12acbc3b25ea1**; JSONL **fb8ebd7ca690e82d4220bc3cc82a24af321c7aeef8861f41d7c84d0ae4ec6d88**. Artifact contains counts/times/table-category totals only, no note contents, raw tag/user payloads or private records. Every run creates a new process-named synthetic database under ignored output; do not use phone databases.

Instrumentation clones the existing synthetic fixture adapter in memory, intercepts SQLite prepare+execute, counts actual adapter AsyncStorage reads, wraps actual canonical/SHA/contract exports and records exclusive-transaction wrappers. Local loader resolves JS/index modules into a shared instrumentation cache; no source file is rewritten. Actual Sessions `loadSessions` function is AST-extracted/evaluated from source with real repository and projection/status/form helpers; state setters are recording adapters, no React/render/GPU timing. Details measurement reproduces its parallel setup-presentation/status calls and optional pending-read branch, not full native screen rendering. Form measurements are actual public reads and durably acknowledged Save calls. Legacy burst uses the real queue and repository in a stable current context; it does not execute the entire screen lineage/epoch closure or assert UI correctness.

### Final bounded measurements

Representative warmed repeat1 below; list repeat2 included to show variability. SQL time is synchronous SQLite prepare+execute time, not native bridge roundtrip. Hash/contract totals are inclusive and overlap: **do not add them as independent buckets**. Storage count is actual adapter getItem requests.

| Operation | SQL calls | SHA calls (manifest) | Storage gets | Exclusive transactions | Mac wall ms | SQLite ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Warm raw listSessions | 1 | 0 | 0 | 0 | 0.07 | 0.05 |
| Actual Sessions loader,4rows | 649 | 312 (232) | 64 | 8 | 65.18 (repeat2:88.05) | 8.10 (repeat2:18.78) |
| Legacy Details initial presentation/status | 90 | 41 (31) | 11 | 1 | 8.75 | 0.98 |
| CVA saved response read | 90 | 40 (30) | 5 | 1 | 7.60 | 1.13 |
| Legacy saved response read | 114 | 44 (33) | 10 | 1 | 10.40 | 1.32 |
| CVA explicit acknowledged Save | 299 | 142 (108) | 22 | 2 | 35.99 | 6.49 |
| Legacy explicit acknowledged Save | 363 | 137 (100) | 31 | 2 | 29.86 | 4.80 |
|1 Legacy edit recovery + explicit Save | 621 | 244 (181) | 54 | 4 | 57.71 | 9.76 |
|20 queued Legacy edit recoveries + explicit Save | 5523 | 2277 (1720) | 491 | 42 | 960.03 | 128.26 |

Final Sessions loader hashes999224bytes, with36.89ms SHA and12.70ms external canonicalization;232/312 hashes are immutable manifest-shaped content. CVA Save hashes412161bytes/15.92ms SHA, Legacy478498bytes/16.96ms SHA. Those inclusive call times demonstrate repeated work on this Mac, not an additive partition or phone bottleneck proof.

Queue decomposition: one edit waits23.69ms before explicit Save begins, then33.83ms explicit work. Twenty edits wait924.60ms, then35.33ms explicit work. A prior exploratory run of same stable-context model measured502ms queued work; wall timing varies materially with JIT/scheduler/GC/storage. Final raw metrics above are authoritative for this run. Structural per-recovery increment is258SQL,107SHA (81manifest),23storage reads and2transactions, matching1-vs20 equation exactly. Each current Legacy edit enqueues a recovery command with no debounce/coalescing; explicit Save waits behind the immutable queue. Actual user delay depends on typing timing and how much backlog remains, not simply total characters ever entered.

Cold phases are separate: initial schema/empty list36.79ms/85SQL/1txn; fresh-module populated raw list13.42ms/10SQL/1txn. Warm list remains1SQL/no txn, confirming initialization/migration is cached rather than rerun on each operation. The first full actual Sessions helper invocation224.55ms includes Node/Babel helper/module/JIT bootstrap and is excluded from warmed timing; do not call it a production React/native load cost. Seeding and module transformation setup are outside the warm operation measurements.

Artificial sensitivity ONLY: inserting a1ms JS await per SQL adapter request yields Legacy Save538.94ms;1ms per AsyncStorage get yields95.65ms. These are deliberately modeled delays, not measured or estimated iPhone bridge costs, and include timer-floor/scheduling variance. They show amplification sensitivity, not causation or a device speedup prediction.

### Evidence-supported findings / next bounded candidates

1. The raw sessions SELECT is tiny in this synthetic workload. Actual list enrichment repeats deep presentation/state/pin work per row, including a second full setup presentation through getSessionSetupAccess. SQL/native-request and immutable-manifest hashing amplification are measured; replacing only the raw SELECT would miss most work.
2. Acknowledged Saves perform hundreds of queries and repeated contract/hash checks, plus acknowledged reread and actor/revision/context checks. These are real semantic/durability fences, not disposable overhead. Many repeats may be safely reusable only within a reviewed, context-bound operation; no such optimization is approved here.
3. Legacy's per-edit serialized recovery backlog is a second distinct latency mechanism; one Save can wait for many earlier recoveries even before its own work. Blindly debouncing/dropping recovery risks crash durability and is not an authorized fix.
4. A small candidate for separate allocation is memoizing the digest/canonical representation of already deep-frozen bundled manifests while retaining full custom-registry/mapping/identity rejection semantics; this targets repeated CPU without removing database/actor/ack guards. It is a proposal, not implemented or proven as sufficient for phone delay. A consolidated validated per-row projection could reduce duplicated presentation work but needs architecture/privacy/consistency design; do not simply substitute tasting purpose for setup-purpose access checks.

### Native/device limits and review status

This adapter has a single synchronous SQLite connection and a serialized exclusive-transaction queue. To execute the actual list loader's intentional concurrent status reads, its fixture-only outer-read assertion is removed **in memory only**: those reads can join an in-flight synthetic transaction, unlike Expo's separate transaction connection. This can change scheduling/visibility; healthy immutable read fixture counts/work amplification are useful, but queueWait/locking/transaction duration are not native proof. Existing production/test source guards are unchanged.

Installed expo-sqlite withExclusiveTransactionAsync opens a NEW native connection (`useNewConnection:true`), init/BEGIN/COMMIT/close for each call. Eight list/2single-save/42burst transaction counts imply that many wrapper invocations, **not measured native open/close times**. Node timings omit native bridge/new-connection cost, Hermes/React rendering, device filesystem/durability behavior, development/release differences and iPhone hardware. No exact explanation of the owner's~2s clip or iPhone8 Save has been established. Profile identity get serialization/native requests are counted, but real bridge latency is unmeasured. No performance target or speedup PASS claim.

Diagnosis/software evidence author COMPLETE; independent different-agent QA/architecture/privacy review pending. No implementation, caching/query change, acknowledged-save weakening, schema migration, app bundle/native build, live runtime swap, phone DB access/reset/export, tag operation, publication or changelog work. Handoff record is the only tracked change. PM should select a separately scoped fix only after independent diagnosis review; actual-device before/after timing remains necessary. Held NFC task worktrees/evidence preserved and not resumed.


## Independent diagnosis review — 2 December2026

- Reviewer `cva_footer_info_review`, separate author instance, covering QA/methodology, architecture/callgraph and privacy boundaries. **PASS for bounded diagnostic evidence and its stated limits**, author clean handoff **e457f65**, production source **8cdac266be221006e48f5b4095bee1170fded508**. This approves neither a performance fix nor a confirmed native/device root cause or speedup.
- Independently traced actual Sessions loader, public presentation/status/setup-access/read/Save paths, Legacy edit queue, profile serialization, cached local DB/migration and installed Expo transaction implementation. Confirmed repeated full presentation per row, deep response/status validation, repeated frozen-manifest digest work and uncoalesced recovery queue. No explicit sleep/timer/busy_timeout found in these app paths; existing indexes alone do not prove or rule out query-plan issues. No EXPLAIN/device evidence supports a missing-index or slow SQLite-engine conclusion.
- Independently checked frozen harness SHA256 **2a7bb4ed54401b3385ba3ebfecc14ceda1a6c0c9b790c546a4ba07010da7e7d4** and metrics SHA256 **ad663e3d2d2b368075c9b59793a21451261769ec10cccffca2f12acbc3b25ea1**. Reran final harness in an ignored copy changing only its metrics output filename, preserving author evidence. Command: `../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node output/independent-final-profile.cjs 1 > output/independent-final-metrics-1.jsonl 2> output/independent-final-profile-errors.log`; output `output/independent-final-metrics-1.json`. Exit0, assertions pass; exact source identity/Node22/darwin-arm64 recorded. No phone/private records or production/test files touched.
- Exact structural counters independently reproduced: raw warm list1SQL; actual AST Sessions loader649SQL/312SHA(232manifest)/64storage gets/8transactions; CVA read90SQL and Legacy read114; CVA Save299SQL/142SHA/22gets/2transactions; Legacy Save363SQL/137SHA/31gets/2transactions. The earlier exploratory API-only enrichment omitted projection helpers and counted292SHA/212manifest; it is **not** the final actual-loader metric. Wrapping actual imported exports measures inclusive overlapping work; no additive resolve/validate/score/SHA partition is justified.
- Actual existing queue + repository stable-context model independently reproduces1edit+Save621SQL/244SHA/54gets/4transactions and20edits+Save5523SQL/2277SHA/491gets/42transactions. Difference divided by19 is258SQL/107SHA/23gets/2transactions per recovery exactly. Independent20-edit queue waits **626.30ms** before explicit Save starts, then **33.97ms** explicit work; author run925ms/35ms and prior502ms illustrate variability. This proves a synthetic backlog mechanism, not a forecast based simply on characters typed; the real UI can drain between edits and its full lineage/epoch callback is not benchmarked.
- Independent warm loader repeat1 was **136.03ms** wall/18.88ms SQLite prepare+execute/72.51ms SHA, versus author's65.18ms/8.10ms/36.89ms. Independent raw list0.089ms, CVA read7.98ms and Legacy read11.95ms; timings vary with JIT/scheduling/GC/filesystem and other host work. Deterministic operation counts are stronger evidence than one absolute timing. Empty-schema initialization and fresh-module populated raw-list checks are correctly separated; first Node/Babel helper bootstrap is excluded from production conclusions. No sample/session scaling beyond4×1 was required by PM for this bounded diagnosis.
- Methodology limitations independently verified: single Node SQLite connection/serialized BEGIN IMMEDIATE fixture plus relaxed outer-read assertion allows concurrent caller reads to join its in-flight transaction. Expo instead creates/init/closes a fresh transaction connection and uses BEGIN. Thus synthetic queueWait/locking/visibility are not native concurrency measurements. Actual native bridge/profile storage, connection-open/close, Hermes/React painting, phone filesystem/durability and development/release differences remain unmeasured. Artificial1ms request delays are sensitivity models only. No exact explanation for the owner's roughly2s recording or phone Save latency has been established.
- Privacy/scope PASS: synthetic creator records are generated locally through real APIs; synthetic verification is explicitly a fixture, not owner or physical evidence. Metrics expose counts/times/table categories only; no note/tag/user payload or private database imported/exported. Only canonical documentation changed in Git; no production/runtime/schema/data-reset/NFC/publication operation. A separate cache/query/recovery optimization requires fresh allocation and its own guard/durability/privacy review. Existing read-after-commit, actor/revision, immutable-pin and crash-recovery fences must not be removed on the strength of these measurements.
- Diagnosis task is complete within its scope. PM may select a small separately reviewed candidate, with native before/after validation still needed; no implementation or changelog gate applies to this evidence-only task. Reviewer changed only this record and yields clean ownership to PM after this commit.
