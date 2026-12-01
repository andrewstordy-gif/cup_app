# UI-SCREENSHOTS-001 — Genuine simulator screenshot preparation

- **Status:** Capture work complete, 1 December 2026; PM owns final A3 landscape PDF, visual approval and authorized Drive delivery.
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

## Restart recovery

Recovered clean b21a8ed task, task-owned simulator preserved and shut down, no old build process. Main still named b3337a1. Resumed build revealed inherited Xcode build-location preference directing intermediates to another project's generated-output folder despite derivedDataPath. Stopped only task build10765 viaSIGINT, did not inspect/clean that other project's outputs, and restarted with explicit process-local SYMROOT/OBJROOT task paths plus2jobs/externalTMPDIR. Compiler outputs now resolve to task-owned DerivedData. No global preference or project source changed.

Prepared ignored native-fixture project with actual named-main screen imports, standard native SafeAreaView/StatusBar, exact shared UI/theme, mock sessionRepository reads, no database/store writes. Fake display cup IDs and verified display field are not receipts or enrollment proof; they exist only in the mocked read DTO needed to render assigned sample cards. All exposed write actions throw, scan callbacks are inert; capture task never invokes them. Screens are native display examples, not end-to-end workflow validation. Separate Metro8083, production8081 untouched.

## Completed native capture handoff — 1 December 2026

Preferred genuine Cup simulator build succeeded (`** BUILD SUCCEEDED **`, exit0) in `output/simulator-build-final-isolated.log`. Native source baseline b3337a10005177560c74b7f189cc27de945ac8bf; UI JavaScript imports exact protected integrated main b58b8e13d640df938687d69683468934a1b477d3. Native files were unchanged by that UI integration. Task branch contains documentation only; no app source, native configuration or lockfile changes.

Normal-main Pods lacked a tracked ExpoCrypto dependency. PM authorized isolated exact dependency clone and `pod install --deployment` in this task worktree. It succeeded with tracked Podfile.lock unchanged and equal to ignored Pods/Manifest.lock. Main Pods and global Xcode preferences were not changed. Successful build used task-owned TMPDIR/DerivedData, SYMROOT/OBJROOT/SHARED_PRECOMPS_DIR and two jobs. Genuine unsigned Debug Cup 0.1.0(5), bundle com.andrewstordy.cup, installed only on task-owned iPhone15Pro simulator1535B5F3-815F-4966-9041-0AEC326819A5, iOS26.2. Temporary official ExpoGo fallback was abandoned once the preferred native build succeeded; final images are genuine Cup client, not ExpoGo.

Five actual native screenshots, all1179×2556, visually checked without developer menu, loading overlay or ExpoGo breadcrumb:

1. `output/screenshots/01-sessions.png` — real Sessions list.
2. `output/screenshots/02-assigned-samples.png` — assigned sample cards in pending SessionDetails.
3. `output/screenshots/03-cva-assessment.png` — actual current CVA fragrance/aroma controls and notes.
4. `output/screenshots/04-tasting-notes.png` — general tasting notes, flavour pills, Uniformity and collapsed Defects.
5. `output/screenshots/05-expanded-result.png` — completed expanded card notes and final score.

Demo fixture uses three physical cup slots, all eight ratings7, no non-uniform/bean/roast defects. Display89.50 is calculated by actual `inspectCvaResponse(createCvaDraft(3), ...)`, not a hardcoded screen score. Read-only flavour observations match the recorded fragrance/general notes. Native AX actions positioned notes/results; no screenshot pixels were edited. Existing actual debug route label and unavailable upload controls are preserved.

`output/screenshot-provenance.json` records native/JS source, fixture/image hashes and limits. `output/native-fixture/` contains ignored reproducible read-only harness; Metro8083 remains available for PM inspection. Owner Metro8081 and owner phone/data were untouched. PM will compose the requested single A3 landscape PDF and upload to the owner-selected Brochures Drive folder; this child did not compose/upload it.

Evidence limits: display fixtures only, no real database writes, no NFC hardware verification, no owner-phone acceptance, no TestFlight availability or full workflow certification. Final PM visual review is separate from these capture checks. No production implementation gates or changelog entry required for documentation/ignored-artifact-only task.

## PM delivery evidence

PM reports one A3 landscape420×297mm PDF at `/Volumes/external/codex-worktrees/china-testflight/cup_app/output/pdf/cup-app-five-screens-a3-landscape.pdf`, one page/five embedded full-resolution images, pypdf validation and rendered visual QA PASS. Authorized upload to Brochures folder10aTon2wNYGDz4_ne81xpjUYQEGeYXE7i; PDF file1Ien7W1Fa35FBl7OFwQWKglBan4idaSOx, metadata readback confirms application/pdf,778281bytes and correct parent. [Drive delivery](https://drive.google.com/file/d/1Ien7W1Fa35FBl7OFwQWKglBan4idaSOx/view?usp=drivesdk). No sharing changes or individual PNG uploads.

Final05 was refreshed after initial PDF composition to make descriptor pills match screenshots03/04 exactly. PM notified to regenerate/re-upload PDF using latest05; final delivery confirmation belongs to PM. Score/build/UI source unchanged.
