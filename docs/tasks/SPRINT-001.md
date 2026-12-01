# SPRINT-001 — Offline TestFlight milestone, 30 November–4 December 2026

- **Status:** Product Owner selected a polished TestFlight milestone for real cupping on 30 November, with remaining V1 work explicitly tracked. Target is Friday 4 December; it is a target subject to validation, not a promise or full V1/pilot approval. As of1December, the owner has accepted CVA and Legacy tasting-form appearance in the development build; reliability/device and standalone TestFlight gates remain separate.
- **PM:** /root, Andrew's single interface. Temporary implementation/review/release agents assigned per small task; no production implementation by PM. Normal protected-main process and mandatory specialist gates remain unchanged.
- **Authority:** PRODUCT_SPEC §§5.1,6.6,6.8,10,18 and applicable P0 requirements; NDEF_PROTOCOL; RELEASE_1_ARCHITECTURE_DATA_CONTRACT. This milestone does not amend or waive any requirement. Each implementation needs its own canonical task record before source work.
- **Audit baseline:** Clean normal checkout /Volumes/external/code/cup_app, main/local origin and live remote 53d3c907ba20af1b634c579a74ec933df3324e59. Live read-only release audit confirmed PR30 merged and protection enforced; zero GitHub required reviews/checks means independent durable/process gates remain essential. No fetch, source edits, installations, builds, devices or tests during this sprint audit. PM coordination checkout is codex/china-testflight; old coordination-only records do not substitute for current main.
- **Scope:** A clearly identified, standalone owner/pilot TestFlight test build of the existing local workflow, both approved SCA forms, truthful coherent UI and reliable acknowledged local saves. New cloud, accounts, service/production-storage or extra-form work is outside this milestone; their V1 obligations remain below. Existing prototype storage is not presented as production-protected.
- **Non-scope:** Square Mile/third forms, timer/Smart Cup additions, AI transcription/descriptor service, completion-animation redesign, general refactoring, production/cloud launch or public App Store submission. No permission to remove NFC read-back, weaken blind protections, invent notes/source categories or delete prototype data.

## Intended sequence — replan from evidence daily

| Day | Focus | Concrete exit |
| --- | --- | --- |
| Mon 30 Nov | Reconcile baseline/feedback, Legacy drawer appearance checkpoint, then finish separately scoped CVA drawer with refresh-safe saved details | Source-faithful expanded cards; no stale/cross-sample data; accepted headers unchanged. CVA stage waits the agreed Legacy owner check, not new scope approval. |
| Tue 1 Dec | Measure and reproduce reported NFC read inconsistency and Save/scan-open latency; fix highest-impact confirmed causes in separate tasks | Recorded scenarios/timings, actionable errors, durable Save semantics and physical retry evidence. Preserve separate write verification. |
| Wed 2 Dec | Reliability/form completion pass and feature freeze | Both forms complete/edit/reopen correctly offline; assess CVA unsaved crash-draft gap explicitly; fix reproducible data-loss/incorrect-result issues first. No cosmetic work displaces them. |
| Thu 3 Dec | Exact-candidate offline/device regression and realistic cupping | Both forms, creator/participant on two phones, ordinary NFC tags, restart/rescan/reassignment/cancel/completion/edit cases. Aim for a realistic multi-sample session; record actual sample/taster count, never infer full pilot criterion. Candidate bugs only. |
| Fri 4 Dec | Release fixes, protected exact-main release and TestFlight verification | Named source, next verified Apple build number, independent release review, signed standalone build, Apple processing/install, concise owner test plan and known-limits record. Distribution timing depends on Apple/signing/access; no guaranteed processing time. |

The daily plan is a capacity ordering, not preapproved broad implementation scope. No parallel edits to shared card/repository/NFC contracts. Independent audit/QA/design or nonoverlapping small work can run in parallel; same-contract work, integration and device acceptance are sequenced. Keep main user-testable after every merge. Fix a broken main before further merges.

## First concrete step and current checkpoint

### Current checkpoint — 1 December, after form appearance approval

### End-of-day report and proposed 2 December plan

Prepared shared run sheet: [TEST-NFC-TRIAL-001](TEST-NFC-TRIAL-001.md). All results are initially NOT TESTED; covers build identity, physical routing, acknowledged-save/offline recovery and independent two-phone results, stop/triage and a limited-user-trial readiness decision. Preparation does not authorize a firmware/battery operation or build publication.

Owner stopped for the day after explicitly accepting both CVA and Legacy tasting-form appearance. Main/development checkout is clean at `485790e224956a5da9325ba61ee619049a2552ed` (PR53); today's protected changes PR48–53 comprise CVA cleanup, shared opt-in presentation, clean Legacy layout and owner-requested text/bulk-action corrections. Acceptance is bounded appearance approval, not physical-tag/save/recovery or standalone-release evidence. Existing iPhone13mini development client received Metro delivery; no new native phone installation or TestFlight upload today. Last recorded factory TestFlight release is0.1.0(6), not rechecked in App Store Connect at this report. Separate UI-SCREENSHOTS-001 completed native simulator display-fixture screenshots and PM-delivered A3 PDF; these are presentation artifacts, not NFC workflow evidence.

Andrew reaffirms priority: a shareable cupping app for users testing ordinary NFC cup-to-correct-form linking. Proposed tomorrow: (1)30–45min controlled ordinary-tag checks, one current CVA and one current Legacy session, correct session/sample/form routing and repeat scans; (2)30–45min scores/notes/defects Save, close/reopen/rescan and offline checks, distinguishing explicit saved data from the known CVA unsaved-crash gap; (3)45–60min two-phone creator/participant rehearsal using physically scanned samples, independently saved results and correct form routing; (4)30min release triage and standalone TestFlight candidate readiness/signing/build-number check. Allow2–4h separately for a small reproducible blocker plus review/release, with no guarantee until diagnosed. Aim for a confirmed distribution route and small-user test checklist, not further UI redesign/new forms/cloud scope. Friday target remains conditional; build/upload/Apple processing and actual distributed-install acceptance are still pending.

Outstanding: reported intermittent NFC reads and Save/scan-open/Legacy score-population delay have not been measured or fixed today; preserve TF-LEG-006 feedback-only status until explicitly selected. Known CVA unsaved crash recovery, Legacy Open-only and production/cloud/full-pilot gaps remain. Legacy broad vertical DB fixture fails on old provenance setup before UI; recorded inherited NOTPASS, not converted to success. No newly identified unresolved blocking finding in today's scoped UI reviews; this does not certify the physical trial path. Independent review and targeted prospective/postmerge probes plus candidate-App bundles passed for every merged UI stage (final removal four focused checks including239 pure contract assertions).

Andrew accepted CVA appearance (UI-CVA-APPEARANCE-001/004) and now Legacy appearance after UI-LEGACY-APPEARANCE-004, served from main `485790e224956a5da9325ba61ee619049a2552ed`. Earlier pending appearance statements below are historical checkpoints superseded by this acceptance. Both forms and the revised Sessions list are development-build increments; no new TestFlight availability is implied. PM recommends next a small real-phone ordinary-NFC-tag save/reopen/rescan test on each form, checking exact scores/notes/defects and expanded summaries, followed by a two-phone session. Measure scan-to-form and Save acknowledgement delays separately if observed; TF-LEG-006 remains a deferred diagnosis/fix until selected, not silently implemented. No new implementation is authorized by this planning recommendation. Retain Friday's milestone boundary and unresolved full V1 gaps.

UI-LEGACY-009 is software integrated at baseline main, but actual Legacy expanded appearance has not been reported. PM asked Andrew one question on30Nov: looks right / not checked / needs corrections. Pending response. The next implementation is the already-requested CVA expanded drawer stage, with an explicit fresh committed detail context to prevent stale note/defect display. Create its task only after coordinating current sources/owner checkpoint. Preserve source-specific canonical notes, neutral shared defect notes, existing correctly sourced pills and per-cup defect icons; roast observations above final score. Canonical CVA has no dedicated roast-note field and no canonical deduction-component projection; adding either is separately scoped, not invented in the card. Legacy mixed response.notes remains General notes.

## Milestone acceptance and release rules

### Owner follow-up — Sessions list appearance, 30 November

Andrew requests work on the Sessions list **after finishing Session Details**. Evidence: owner screenshot `Screenshot 2026-11-30 at 14.38.33.png`, showing large session cards, extensive vertical spacing, session metadata/status and persistent Not uploaded text. Owner assessment: the screen does not look good. This records the observation and sequence, not an approved replacement design or implementation task. PM will present a quiet, coherent mockup for approval before small staged changes. Preserve search, actual session names, per-session role/state, deletion warnings/controls, truthful upload status and accessibility; do not infer permission to remove operational information. No Sessions-list source changes in UI-SESSION-COPY-001.

- Record the exact commit/build and the scenarios actually exercised. Do not substitute a development-client Metro reload for the distributed standalone TestFlight build.
- Existing local creator and account-free participant workflows, both forms, acknowledged save/reopen/rescan, completion/edit and supported blind behaviour receive targeted actual-device evidence. Prototype gaps remain explicitly named.
- No known acknowledged-data-loss, wrong-total, wrong-target, unsafe NFC success, exposed protected identity or unresolved HIGH/CRITICAL defect is accepted in the changed/tested milestone paths. If found, fix, hold the affected path or postpone the milestone; do not waive it to meet Friday.
- Lack of CVA unsaved crash recovery remains a specific V1 gap until implemented and verified. A correct explicit Save must be tested separately; document recovery limits without claiming FR-031 complete. Any reliability task adding persistence needs the full applicable security/recovery review.
- Complete per-task tests/reviews, prospective current-main checks, protected PR integration and exact postmerge checks. Consolidate relevant device evidence for the final release, proportionate to changed paths; no wasteful unrelated-suite reruns or conversion of inherited failures to PASS.
- Friday output includes release notes, clear disabled/unavailable cloud functionality, and remaining work. TestFlight milestone is not full V1, encrypted production readiness, Android qualification, China-online qualification or pilot-ready signoff.

## Full V1 gaps remain mandatory

1. Fresh encrypted production local store, platform key/recovery/forward-migration and finite retention/deletion/backup/audit policy.
2. Durable unsaved draft/event guarantees, deterministic manual/QR fallback and remaining cross-platform/accessibility/physical-tag qualification.
3. Authenticated host/workspace, explicit limited paid/trial/pilot entitlements, session-scoped expiring account-free grants and tenant isolation.
4. Explicit Upload/Share consent, immutable durable outbox, replacement/deletion races, idempotent ordered service ingestion and truthful acknowledgements. Current Upload is disabled.
5. Host portal shared results/aggregates/exclusion audit/history/search, CSV and printable/PDF outputs with pilot-customer roundtrip acceptance.
6. Required blind behaviour beyond the documented local increment; Legacy is currently Open-only and must not be represented as completed Release1 blind coverage.
7. Provider/dependency approval and repeated real mainland-China tests for all mandatory online paths; offline China use does not establish FR-065.
8. Complete requirement-to-evidence release record including supported iOS/Android/tag devices, accessibility, a realistic10-sample/5-taster session and actual export workflow.

Full V1 dependency chain: approved policies/provider -> protected production data boundary -> service identity/session grants/authorisation -> explicit outbox/idempotent ingestion -> portal/exports -> China and end-to-end release validation. UI work cannot replace that chain.

## Decisions, access and reporting

- **Approved by Andrew:** Friday target is the polished TestFlight milestone, not all specified V1. Existing two-form-only scope retained.
- **Owner feedback:** CVA and Legacy tasting-form appearance accepted1December. Next real-device reliability step recommended above; ask further product questions one at a time when they actually block an assigned task.
- **PM/specialists decide:** Small-task decomposition, ordinary copy/style choices, diagnostic instrumentation with minimal safe logs, test strategy, file ownership, sequencing and independent review.
- **Escalate when needed:** New product/architecture scope, genuine spec ambiguity, account/signing credentials or billing approval, destructive action, provider/jurisdiction and finite commercial/retention policy decisions for later V1 work.
- **External constraints:** Confirm signing/App Store Connect/build history at release time; arrange supported test devices/tester availability. Do not assume prior authentication, owner phone state or current TestFlight install.
- **Cadence:** Brief daily delivered/testable/blocked/next update; track findings in their task records and this sprint record. Reassess remaining capacity by Wednesday; defer optional polish before accepting reliability risk.

## Handoff / final evidence

- **30Nov owner UI refinement:** User selected CVA styling for both cards, consistent supported empty note boxes, small stages/checkeach. Stage1 UI-CARD-CONSISTENCY-002 only makes Legacy Fragrance/Aroma and General notes boxes persist with truthful placeholders, before visual changes. Stage2+ use CVA reference, preserving actual form/source differences. Owner check after each is now an explicit dependency. Separate UI-SCORE-INFO-001/003 changes are integrated through PR31/32; no full CVA drawer or performance fix inferred. TF-LEG-006 video score-population delay is feedback-only and explicitly deferred for now.

Sprint plan/coordination only. Independent read-only audit instances v1_sprint_gap_audit and legacy_card_release supplied baseline/gap evidence. No new implementation/QA/build result is claimed by this planning record. Daily progress, new canonical task links, exact final source/build, remaining defects and owner acceptance are pending.
