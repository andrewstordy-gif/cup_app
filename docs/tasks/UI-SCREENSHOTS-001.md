# UI-SCREENSHOTS-001 — Genuine simulator screenshot preparation

- **Status:** PM-approved initial scope, committed before support work, 1 December 2026.
- **Objective:** Prepare actual Cup native simulator client from named main and enable five genuine UI captures (session preparation, scan entry, CVA tasting, notes, results). Owner rejected invented HTML screens and explicitly requested simulator use.
- **Authority:** PRODUCT_SPEC §6.6/6.8; operating-model named-main test builds and explicit physical-evidence limits; UI_STYLE_GUIDE. This is screenshot preparation, not new app functionality.
- **Base:** clean named main/origin b3337a10005177560c74b7f189cc27de945ac8bf.
- **Branch/worktree:** codex/ui-screenshots-001; output/worktrees/ui-screenshots-001.
- **Author:** simulator_screenshots temporary agent; PM coordinates live UI captures/review.
- **Scope/files:** this record and ignored output containing build logs, simulator client, screenshot artifacts and optional deterministic display-fixture scripts. App source/config/native dependencies and production contracts remain unchanged.
- **Non-scope:** Production source/schema/scoring/manifest/NFC edits, any phone data or install, owner-data copying, main/Metro actions, push/merge, fabricated physical NFC success. No private database reuse.
- **Dependencies:** Xcode simulator runtime/tool access and existing Pods. Ongoing UI-CVA-APPEARANCE-002 is separate; it may enter screenshots only after protected main integration, never arbitrary-branch user-test serving.
- **Risk:** Low isolated simulator/build work; realistic UI depends on display fixtures whose provenance must remain explicit.

## Acceptance

1. Actual native client built from identifiable named main with simulator SDK and code signing disabled, without production changes.
2. Task-owned simulator contains client, leaving owner devices/data and existing running simulator contents untouched.
3. Any fixture data seeded only in task-owned simulator; describe plan to PM before writing fixture data. Seeded states are display fixtures, not proof of scan/assignment/verification behavior.
4. Actual UI screenshot artifacts captured via simulator, not invented design elements; report exact build/JS source and limitations.
5. No physical NFC, native-device acceptance, TestFlight or full release claim from this work.

## Validation and handoff

Initial record first. Build/install/runtime provenance and logs follow. Production unit/merge gates N/A: no production implementation. Final screenshot visual review and source fidelity by PM remain required. Physical NFC and actual-phone evidence explicitly unverified. No changelog entry warranted for output-only preparation.

## Preparation checkpoint

Owner selected iPhone 15 Pro. Original existing model is iOS17.5; two task-owned fresh allocations failed when the internal disk had only102MiB free. Compiler discovery independently failed with ENOSPC. ExternalTMPDIR permits Swift discovery; external custom simulator-device set was rejected by CoreSimulator daemon permissions, without changing global permissions. PM/root recovered only disposable task-owned temporary caches; one bounded fresh standard-set retry succeeded:1535B5F3-815F-4966-9041-0AEC326819A5, Cup Screenshots iPhone15Pro, iOS26.2. Boot succeeded. Existing simulators/phone contents preserved.

Initial nativebuild failed ENOSPC; first retry had invalid combined generic-destination/-arch command, corrected to ARCHS=arm64. Current unsigned Debug simulator build uses normal namedmain b3337a1, external DerivedData/TMPDIR, ONLY_ACTIVE_ARCH=YES. Logs under output; nativebuild result pending.

PM authorized ignored-output native display-fixture harness importing exact named-main real screens/components with mocked READ boundaries only, separate Metro8083 (owner8081 untouched). No stored receipts, observation provenance, schema, production data, or physical NFC proof is fabricated. Five proposed real UI captures: Sessions list; SessionDetails assigned list; CVA tasting top; CVA notes; completed SessionDetails expanded result. Demo fixtures will be explicitly identified as screenshot data, not full workflow tests. Source may follow newer namedmain after protected UI002 integration; no arbitrarybranch user-test source.

## Paused preparation / concrete environment blocker

PM stopped further screenshot work while the Mac repeatedly stalls under native setup/storage pressure. No native client or screenshots have completed. Build process28998 (tool session35169) is the task-owned unsigned arm64 simulator build; interrupt requested, preserve output/DerivedData and simulator-build-arm64.log. Task-owned simulator1535B5F3-815F-4966-9041-0AEC326819A5 had booted successfully; shutdown requested in session85868, confirmation pending. No existing simulator, owner phone, app data or Metro8081 changed. No fixture harness files or mocked data writes performed.

Recovery after environment health: confirm no task-owned build remains, verify simulator state via simctl list, then rerun xcodebuild from named current main with externalTMPDIR, ARCHS=arm64 ONLY_ACTIVE_ARCH=YES CODE_SIGNING_ALLOWED=NO and the retained externalDerivedData. The first attempt ENOSPC and corrected arm64 retry logs remain. Complete real native client build/install before screenshot captures; use approved read-only actual-screen fixture harness on separate8083 only after PM resumes. Do not label proposed/incomplete captures as actual app screenshots.
