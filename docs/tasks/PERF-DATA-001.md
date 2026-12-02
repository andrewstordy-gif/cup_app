# PERF-DATA-001 — Measure slow session loading, score population and Save

- Status: Owner-authorized diagnostic investigation, 2 December 2026. No production fix allocated yet.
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

Pending diagnostic allocation; no implementation, review PASS, hardware speedup or release claim. Changelog N/A at evidence-only intake.

## Investigation allocation — owner request 2 December

Andrew explicitly asks to investigate the cause of slow loading and saving. Diagnostic author should profile the actual source against small synthetic databases using existing harness patterns, separating database calls from JavaScript/contract/hash validation, redundant reads/initialisation, transactions and UI scheduling. Capture counts/timing for four-session list, one-session details, Legacy/CVA read and explicit Save, including repeated warm operations and relevant scaling. Never use private phone records or print note text. Establish what is measured on Mac/synthetic runtime versus what still needs device profiling; do not infer native speedup from Node. Root coordinates and can independently inspect callers. Deliver exact reproducible commands/source identity/findings and remaining uncertainties; independent review follows. NFC recovery source remains separate and held.
