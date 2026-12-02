# TEST-NFC-TRIAL-001 — Ordinary NFC cupping rehearsal

- **Status:** In progress with Andrew, 2 December2026: CVA routing on both phones, distinct local saved results and online cold-reopen recovery (including primary defects) PASS by owner report. Offline, Legacy and session-completion cases remain untested. Setup/build/reset operations are separately recorded in REL-DEV-003/004; no firmware or battery-run change.
- **Objective:** Establish whether users can scan an ordinary NFC cup, reach its correct session/sample/form, save and recover their own tasting, and use two phones independently.
- **Authority:** PRODUCT_SPEC §6.6/6.7/6.8, FR-013/014/020/022/028A/028B/031/035; NDEF_PROTOCOL; SPRINT-001. Preserve separate write/read-back verification and existing permissions. This is a bounded test plan, not full pilot certification or new product scope.
- **Candidate:** Accepted CVA and Legacy appearance, named main `485790e224956a5da9325ba61ee619049a2552ed` (PR53). Development checkout `/Volumes/external/code/cup_app`; owner iPhone 13 mini uses the existing Cup development client. Latest recorded native client0.1.0(5) is historical context: verify actual installed version/build on each phone below. JavaScript commit and native build are separate identities.
- **PM/test lead:** Cup App PM with Andrew. No production implementation assigned. Any confirmed fix gets its own scoped task and review/release gates.
- **Non-scope:** Cloud sharing/synchronisation, accounts, additional forms, Legacy Blind support, new timers/transcription, firmware/battery testing, destructive data reset, automated tag repair or release publication.

## 1. Setup and run identity — 15–20 minutes

Fill this in together before starting. Use disposable test sessions/tags; preserve existing cupping records. Use only NFC stickers/cups explicitly available for this rehearsal. If a tag contains another assignment, follow normal inspection/consent/write/separate verification; never erase it just to bypass a failure.

| Field | Phone A — creator | Phone B — participant |
|---|---|---|
| Tester / run date and time | — | — |
| Phone model / iOS version | — | — |
| Cup app version / build / distribution (development or TestFlight) | — | — |
| Confirmed served JS commit or standalone release commit | — | — |
| Online network / offline method | — | — |
| Result: PASS / FAIL / NOT TESTED | NOT TESTED | NOT TESTED |

- Both phones charged/unlocked, NFC permission available; local evidence folder chosen. Confirm the native client is compatible and both phones run the intended candidate. An older TestFlight build is not evidence for today's candidate. If Phone B lacks a suitable build, record the two-phone section BLOCKED/NOT TESTED and prepare its distribution separately; do not silently install or publish here.
- Prepare two clearly named **test** sessions: one current CVA, one current Legacy **Open**. Prefer two samples in each session and one or more actual tags per sample (four tags minimum for that arrangement). Record actual physical cup counts; do not invent extra cups to match a fixture.
- If using one-cup samples, Uniformity's fixed one-cup rule is expected. A multi-cup Uniformity check is NOT TESTED unless a real multi-cup sample is available; add that coverage explicitly if needed before wider trial.
- Assign through the normal creator workflow. A sample counts as ready only after successful separate read-back verification and the required Save/Lock steps. Do not rewrite tags during subsequent read-only routing checks.
- Do not delete/reinstall the app, clear storage, change firmware or interrupt a separate battery run. Obtain any needed backup/change authorization separately.

| Physical label on cup/tag | Test session alias | Sample code shown by app | Form | Physical cup position/count | Assignment verified? |
|---|---|---|---|---|---|
| A | CVA test | DG (owner-reported) | CVA | count3 confirmed by tasting cup circles; card count not visible | PASS — owner confirms separate verification |
| B | CVA test | 8C (owner-reported) | CVA | count3 confirmed by tasting cup circles; card count not visible | PASS — owner confirms separate verification |
| C | Legacy test | — | Legacy Open | — | NOT TESTED |
| D | Legacy test | — | Legacy Open | — | NOT TESTED |

Use neutral labels in repository evidence; keep raw tag identifiers, payloads, real coffee names and private notes out of shared logs. Store screenshots locally and link them by filename.

## 2. Physical routing — 20–30 minutes

For every row enter PASS, FAIL or NOT TESTED and an evidence/bug reference. A beep alone is not a successful route.

| # | Action | Expected result | Result | Evidence/bug |
|---|---|---|---|---|
| 1 | On A, scan each labelled tag from Home using the app's scan action. | Correct saved test session, assigned sample code and CVA/Legacy form. Legacy stays Open. Cup position/count agrees with the assignment. | NOT TESTED | — |
| 2 | Alternate CVA and Legacy tags, then alternate two samples within a form/session. | No previous sample's values or wrong form; no guessed/fallback form. Open identity agrees with the test map. If a CVA sample is Blind, protected identity stays hidden until permitted local completion. | NOT TESTED | — |
| 3 | Scan the same assigned tag three times, returning to Home/Details between scans. | Same target each time; no duplicate session/sample, unintended edit, rewrite or loss of prior results. Record successes/attempts and elapsed scan-to-form time. | NOT TESTED | — |
| 4 | Repeat one scan from Session Details and one using the tasting form's Scan Cup action. | Chosen physical cup opens its own assigned sample/form through each entry point. | NOT TESTED | — |

If a scan fails, record the visible native/app state and elapsed time. Try one deliberate normal retry if safe; stop a repeated blind scan loop and triage rather than clearing/reassigning the tag.

## 3. Explicit Save and recovery — 30–45 minutes

Run steps5–10 **once for CVA and once for Legacy**. Mark each result `CVA: … / Legacy: …`. Before closing, wait for actual successful explicit Save; do not equate typing, a beep, a timer or an optimistic UI change with a saved result.

| # | Action | Expected result | Result (each form) | Evidence/bug |
|---|---|---|---|---|
| 5 | Enter all required quality ratings/cup assessments, distinct aroma/general notes, one bean defect and one roast observation, plus shared Defect notes. | Required controls remain usable. Legacy bean severity is selected when required; a bean-defective cup is not simultaneously Clean Cup. Record exact scores, selected cup/type/severity, notes and displayed total before Save. | NOT TESTED / NOT TESTED | — |
| 6 | Press Save and wait for success. Record elapsed time and whether any error appears. | Success only after accepted local save; failed validation/write stays actionable. No unintended scan or upload. Captured values become the comparison baseline. | NOT TESTED / NOT TESTED | — |
| 7 | Return to Details and expand the sample card. | Correct sample, same saved scores/total, notes and defect selections in their supported sections; nothing copied from another sample. | NOT TESTED / NOT TESTED | — |
| 8 | After acknowledged Save, close Cup from the app switcher, reopen, find session and rescan its tag. | Same saved baseline, correct form/sample, no duplicate. Assessments must not reset or silently change. | NOT TESTED / NOT TESTED | — |
| 9 | While candidate is loaded, disable Wi-Fi/mobile data (and confirm NFC remains usable). Edit one note/score, explicitly Save offline, then revisit/rescan. | Local scan/save works without cloud. Acknowledged changes survive navigation and rescan; no upload/synchronisation assumed. Record a new baseline. | NOT TESTED / NOT TESTED | — |
| 10 | Close/reopen offline, inspect saved baseline, then reconnect and inspect again. | Standalone candidate reopens offline and retains the saved revision after reconnection. A development client that cannot bootstrap without Metro is an **offline launch NOT TESTED/BLOCKED**, not proof of data loss: reconnect, inspect data, and repeat later on the standalone build. | NOT TESTED / NOT TESTED | — |

Record persistence by comparing exact entered values; matching a displayed total after reopening is not independent verification of the scoring formula. **Known CVA limit:** unsaved crash-draft recovery is not established. This checklist closes only after acknowledged Save and makes no promise about edits killed before Save. If someone deliberately tests unsaved termination, record it separately as known-gap coverage; do not conflate it with losing acknowledged saved data. Legacy remains Open-only; do not attempt a hidden Legacy session.

## 4. Two-phone rehearsal — 30–45 minutes

| # | Action | Expected result | Result | Evidence/bug |
|---|---|---|---|---|
| 11 | On B scan one CVA tag, then one Legacy tag assigned by A. Confirm actual session/sample/form. | Joined local copies contain physically scanned samples only; B has no creator setup permission. No entire unscanned roster or form substitution. | NOT TESTED | — |
| 12 | On each phone enter deliberately different valid scores/notes for the **same** physical sample; Save on each. Repeat for the other form. | Each phone retains its own result. B's Save never overwrites A's and vice versa; no cloud synchronisation expected. Log separate baselines per phone/form. | NOT TESTED | — |
| 13 | Close/reopen/rescan on both phones; include at least one offline Save/reopen check on B with the development-client caveat above. | Each phone recovers its own baseline and correct target. No cross-phone or cross-sample note/score leakage. | NOT TESTED | — |
| 14 | Finish required saved assessments for each phone's locally active samples, then use Complete Session locally. | Only that phone's saved local coverage governs completion. Missing required scores block completion; B's completion does not complete A. Supported CVA Blind reveal is local/revision-specific; Legacy stays Open. | NOT TESTED | — |
| 15 | Save one deliberate changed rating/note after completion on A, leaving B untouched; reopen/rescan both. | A retains the changed revision and reopens locally; B's saved values/state remain unchanged. No tag rewrite/upload. Any protected CVA identity re-hides according to its saved revision. | NOT TESTED | — |

## 5. Evidence and bug log

Keep one line per observation. Use exact source/build and anonymous tag label, not raw NFC payloads. Capture screenshots/video around a failure if safe; do not repeat a destructive action for a recording.

| ID | Step/form/phone/tag | Expected → actual | Attempts / elapsed time | Screenshot/log path | Severity / task / disposition |
|---|---|---|---|---|---|
| OBS-01 | — | — | — | — | — |
| OBS-02 | — | — | — | — | — |
| OBS-03 | — | — | — | — | — |

## 6. Stop, triage and readiness decision — 15 minutes

**Stop the affected path immediately** for lost/changed acknowledged saved data, wrong cup/session/sample/form, another taster's results, protected identity exposure or false assignment-verification success. Preserve the tag and local data; do not clear/reassign/delete/reinstall or continue on contaminated results. Record last successful step, exact candidate and evidence; PM scopes reproduction/fix independently. A fix requires review and repeat of affected checks on its exact integrated candidate. Repeated scan failure or inability to obtain an honest Save acknowledgement also blocks that path pending triage.

- [ ] **GO — limited supervised NFC user trial:** both forms route correctly; repeat scans, acknowledged saved-data recovery and independent two-phone results pass; no unresolved critical routing/data/privacy failure. A named standalone install/distribution route is verified. Any noncritical limitation is explicitly communicated. This is not full V1/pilot signoff.
- [ ] **HOLD — software path passes, distribution/offline proof missing:** e.g. Phone B unavailable, mismatched build, development-only offline bootstrap, or no installed standalone candidate. Finish missing evidence; do not call it shareable/ready yet.
- [ ] **NO-GO — confirmed blocker:** wrong target/form, lost saved data, privacy/verification failure or reproducible blocking scan/save fault. Fix and retest before inviting users.

Decision: **NOT TESTED**. Exact candidate(s): —. Open bug IDs and untested rows: —. Test lead/date: —. Next action/owner: —.

Preparation validation: specifications/current commit and existing documentation placement checked; no physical execution or pass result claimed. Native, NFC, save/recovery, firmware/battery, publication and release gates are unexecuted/N/A to preparation only. This record is the shared run sheet; append actual evidence tomorrow rather than duplicating the specification.

## Run log — 2 December 2026

Launcher preflight found no8081 listener on Mac; current clean source remainsb7768ac. PM restarted existing Expo development server from normal main, session95020/port8081, same advertised192.168.68.107 URL. No app install/reset/source/tag changes. Owner can tap saved recent cup entry; this Mac-side server interruption is separate from saved-data recovery and does not establish cause/timing of earlier offline image issue. Cold-reopen read-back still pending.

Offline read-back: Andrew explicitly confirms DG reopened while Wi-Fi/MobileData stilloff, General note `Phone A orange offline` and79.50 retained. Record offline NFC routing/read-back after acknowledged local Save PASS in already loaded development client. Then instructed network-on close/reopen/rescan; screenshot `Screenshot 2026-12-02 at 12.08.08.png` shows Expo development launcher, no discovered servers, saved recent cup URL192.168.68.107:8081. This is a bootstrap/reconnection checkpoint, not saved-data recovery/loss evidence; cold-reopen read-back remains pending after tapping existing recent entry. No reset/reinstall/DB/firmware change warranted.

Loaded-client offline Save: following instruction to change primaryDG General tasting notes to synthetic `Phone A orange offline` with Wi-Fi/Mobile Data off, Andrew confirms Save succeeded and total remains79.50. Record owner-reported offline explicit Save/displayed total PASS for already loaded development client. Updated note read-back, offline NFC rescan and post-reconnection cold reopen still pending; no standalone offline launch or performance timing claim. Keep client loaded and both connections off for next Home→DG scan/read-back.

Offline precondition owner confirms: iPhone13mini Wi-Fi and Mobile Data off; DG form remains visible in the already loaded development client. Also reports Home cup image not loading. Record loaded-form availability PASS for this state only, offline image observation in UI-OFFLINE-HOME-001 (static project asset source verified; development delivery/caching explanation unproven). Do not reload/close current client or infer offline cold launch. Next edit General tasting notes to synthetic `Phone A orange offline`, explicitly Save and verify79.50 before offline rescan.

Primary DG defect cold-reopen: after close/reopen/rescan, Andrew explicitly confirms nonuniformcup2, Phenoliccup3, Overdevelopedcup1, shared defect note and79.50 retained. Then rescans DG on iPhone8 and answersyes to unchanged84.25/both Phone B notes/zero uniformity+bean deductions/no roast defects/no defect notes. Record primary defect mask/note recovery and A-change-does-not-overwrite-B checkpoint PASS (owner-reported); both directions now observed for this local CVA sample. No network sync inferred. Next limited offline test: keep primary development-client DG loaded, turn off Wi-Fi/mobile data, confirm screen remains available before editing/Save/rescan. Offline cold bootstrap remains a separate standalone-build gate, not claimed here.

Primary DG defect fixture Save: Andrew confirms79.50 after instructed all7 ratings + nonuniformcup2/Phenoliccup3/Overdevelopedcup1/shared `Phone A defect check`. Then returns to Details and expands DG; explicitly confirms total79.50, both original Phone A notes, Phenolic andOverdeveloped entries and new Defect notes visible. Record owner-reported updated Save total and card projection PASS for this fixture. Per-cup mask recovery after cold reopen remains pending; no offline or Legacy inference. Next close/reopen/rescan primaryDG, confirm exact selection positions, shared note and79.50.

Participant DG online cold-reopen: after explicit iPhone8 Save and requested close/reopen/rescanDG, Andrew confirms all eight ratings6, both Phone B notes and84.25 retained. Owner-reported second-phone saved-baseline recovery PASS; together with primary unchanged89.50 observation, separate local saved assessments survive this tested online restart/rescan path. No offline or defect-entry recovery yet. Next primary synthetic defect fixture: all ratings7, nonuniformcup2, Phenoliccup3, Overdevelopedcup1 (roast observation), shared `Phone A defect check`; verify expected current-contract total79.50 before/after Save and later reopen. This planned fixture is not yet an actual test result.

Distinct participant baseline: directed iPhone8 DG all eight ratings6, synthetic aroma `Phone B pear`, general `Phone B lemon`, zero Uniformity/bean deductions and explicit Save. Pure current-contract precheck (no phone data) confirmed all6/threecups→84.25 and all7→89.50; Andrew confirms84.25 on iPhone8. Then after primary rescanDG, Andrew explicitly confirms all ratings7, both Phone A notes and89.50 unchanged. Record distinct displayed saved totals and B-save-does-not-overwrite-A checkpoint PASS (owner report); no cloud sync assumed. Participant notes/rating retention after cold reopen still pending; next close/reopen/rescan on iPhone8 and verify all6/Phone B notes/84.25. Defect and offline/Legacy coverage still pending.

After primary saved89.50 baseline, Andrew rescans DG on iPhone8 and explicitly confirms unselected ratings, empty notes and no total. Record absence of primary's saved response in second phone's own assessment PASS (owner observation). This does not yet prove independent bidirectional Save/reopen or any cloud behavior. Next enter distinct Phone B synthetic values and explicitly Save, then compare primary unchanged.

Primary DG online cold-reopen baseline: instructed return Home, close from app switcher, reopen and rescan DG on iPhone13mini; Andrew confirms all eight ratings7, both synthetic Phone A notes and total89.50 remain. Record this precise acknowledged-save→close/reopen/rescan retention scenario owner-reported PASS. No defects yet; no offline termination or unsaved recovery/other form inference. Next inspect DG on iPhone8 for empty own ratings/notes/absent total, ensuring no Phone A results imported before entering a separate Phone B baseline.

Primary DG/CVA A baseline: Andrew reports entering all eight ratings7 and prescribed synthetic notes `Phone A apple` (Fragrance/Aroma) / `Phone A orange` (General tasting), then explicitly Save earlier than PM's intended defect step. Accepted this as an initial baseline, not a failure. Asked expected total89.50 with zero uniformity/bean deductions; Andrew confirms89.50 displayed. Record owner-reported explicit Save + displayed baseline PASS. No defect selections/defect notes have been exercised yet, and no save timing/full acknowledgement inspection or cold-reopen persistence is inferred. Next return Home, close/reopen Cup on primary, rescan DG and compare all ratings/notes/total before modifying defects.

Second-phone second scan from Details: Andrew confirms “8C opens as CVA B, and DG and8C are both listed on the iPhone8.” Record requested 8C→CVA B routing and two locally scanned samples PASS (owner report) on current candidate b7768ac. Together with primary checks, both CVA sample codes route correctly on both phones in this rehearsal. This is not the full three-repeat/other-form/offline matrix or independent saved-result evidence. Next enter synthetic Phone A test scores/notes on primary DG, then defects and explicit Save before close/reopen checks.

Second-phone first scan: instructed iPhone8 Home→Scan Cup on DG; Andrew confirms “yes, DG opens.” This confirms expected code opens by owner report, not a separate explicit all-fields/count check. After Back to Session Details, Andrew confirms DG is the only sample listed. Record scanned-only local roster checkpoint PASS on this fresh second-phone store; no full creator roster inherited in this observation. Next scan8C from iPhone8 Details, verify CVA B and resulting DG/8C local list. Other-form participant, independent scoring, offline/restart and completion remain untested.

On b7768ac, after PM instructs Home scan second set on iPhone13mini and check code8C/CVA B/CVA form/three Uniformity circles, Andrew confirms “yes, all four match.” Record second CVA primary-phone routing/count checkpoint owner-reported PASS. Alongside earlier DG screenshot, both CVA targets match their expected primary-phone identities; no wrong-target report. Repeated-three scans, other entrypoints, participant routing, required saved values/reopen/offline and Legacy still untested. Next: iPhone8 Home scan physical DG set and compare same code/name/form/count without entering scores yet.

After delivery of b7768ac and request to reopen DG/CVA A, Andrew confirms “Yes, that text has gone.” Record owner acceptance of missing-score checklist/review-link cleanup for this view. Do not infer physical save-timer, other incomplete states or full trial acceptance. Next planned action: from Home on iPhone13mini scan second set8C, verify CVA B/code8C and three Uniformity cup controls before entering scores. Alternate/repeat/participant/Legacy/save/offline rows still untested.

UI-CVA-APPEARANCE-005 delivered after explicit owner authorization “Yes, push and merge the CVA cleanup” to existing private Cup GitHub repository. Independent review plus three targeted checks (including genuine partial/full acknowledgements and239 form contracts), prospective candidate-relative App bundle and distinct exact-post checks/bundle PASS. Protected PR54 merged main `b7768ac6fa3fc4a8373f4d406fd0ccf3ceab1ea8`. PM fast-forwarded clean normal development checkout and sent Metro90934 reload; fresh iOS bundles completed after reload. No native install, data/reset/tag operation for this fix. Physical test candidate changes from485790e to b7768ac at this checkpoint; earlier DG evidence remains tied to485790e. Checklist/link removed; short draft acknowledgement expires3s; errors/newer-edit warnings/completion validation preserved. Owner visual recheck pending before resuming scans/scores. Cup-count card follow-up remains separate/unimplemented.

First CVA routing evidence: Andrew reports scan opened CVA form and supplies `Screenshot 2026-12-02 at 11.09.28.png`; PM visually confirms codeDG, identityCVA A/Washed(Wet), Uniformity three circles and no final score. Record expected DG→CVA A/form/count UI match for this one owner-performed scan; do not infer repeated/alternate/second-phone/Legacy/offline/save passes. Screenshot additionally shows routine missing-eight-ratings checklist and Review first unfinished field link, which owner requests removed for clean design. UI-CVA-APPEARANCE-005 assigned separately; pause further test input during scoped visual change. Current physical-test baseline remains485790e until reviewed new-main delivery; no phone data or NFC changes requested by fix. Cup-count card omission stays separate UI-SAMPLE-CUP-COUNT-001.

Andrew reports sample codesDG and8C in requested A/B order and notes count is not visible on these sample cards. Record code mapping A→DG/B→8C (owner-reported); Save/Lock/PENDING not separately explicitly stated. UI omission tracked in UI-SAMPLE-CUP-COUNT-001; current source confirms CVA count subtitle gated by final score. No count correction/source swap during physical routing test. Next scan DG after locking, verify correct form/name and three Uniformity cup controls as actual count evidence.

After the second-set reassignment warning and same-cup write/check guidance, Andrew confirms “Yes, verification succeeded.” Second CVA assignment/separate verification owner-reported PASS. Both CVA sets now have verification reports; generated codes, displayed count, final session Save/Lock/PENDING and actual scan-to-form routing still need confirmation. No Legacy assignment or tasting result tested yet.

Second-set reassignment screenshot captured: `/Users/andrewstordy/Downloads/Screenshot 2026-12-02 at 11.04.05.png`. Dialog title Reassign Cup?; body “We can't check its previous session. Reassigning may interrupt it.”; Cancel/Reassign Cup. This corroborates existing TF-FB-003 copy observation on the current test candidate; it does not establish the previous session was active or a read/write failure. Second sample assignment/verification remains pending. PM explains normal existing-assignment warning: proceed only if owner is repurposing this test cup and it is not needed in another ongoing session, using the same physical cup for the app's write and separate verification. No bypass, forced clear or code/UI change.

Creator setup: Andrew reports saving new `CVA Test 2 Dec` on iPhone13mini and reaching Session Details. PM directed first sample CVA A/Washed(Open)/three cups. App presented reassignment dialog; Andrew proceeded before recording wording and reports cup added. Asked explicitly whether app required a separate second scan and whether verification succeeded; Andrew answered “yes.” Record first assignment/separate verification as owner-reported PASS only. Exact warning wording, old assignment status, tag family, generated sample code and displayed count remain unrecorded; do not infer those or independent NFC inspection. Capture dialog on second set before proceeding. Physical Home/Details/form routing, save/reopen/offline and second-phone results remain NOT TESTED.

Physical inventory owner-reported: four sets, each three cups including one NFC cup (twelve physical cups/four NFC cups total). Plan two CVA samples and two Legacy Open samples, each physical cup count3; one NFC cup identifies each set for this rehearsal. Assignment/tag capabilities and any existing records are not yet physically tested. No session/sample code or successful write/verification inferred from inventory.

Andrew confirms QR launch on iPhone8 and empty Sessions list. Fresh-store visible setup checkpoint PASS (owner-reported); physical routing/save/reopen/offline/two-phone rows remain NOT TESTED. iPhone8 is the intended participant, primary iPhone13mini the creator; next identify available ordinary NFC stickers/cups before creating test assignments. Existing assigned cups must not be overwritten without normal inspection/consent/separate verification.

Owner later directs fresh databases rather than retention of old ones. REL-DEV-003 completed verified ordinary backup and installed Debug5; old all-file retention check never passed and is not trial evidence. REL-DEV-004 then reversibly archived only iPhone8 active Cup session DB; canonical database family absent, one archive hash matches,40unrelatedfiles/profile/history and off-phone backup unchanged. Primary iPhone13mini remains untouched. Owner QR launch/current-source Home/empty Sessions pending. Use NEW sessions/observations for subsequent save/reopen tests; never treat deliberate reset as an acknowledged-save loss or proof of old-record recovery. The profile is retained, so this is a fresh session store, not fresh identity or full reinstall.

Second-phone USB preflight: Xcode identifies iPhone8 on iOS16.7.16; primary iPhone13mini is on iOS26.6.1. CoreDevice lists the older phone unavailable, but Xcode lists USB available and Expo's existing read-only InstallationProxy lookup succeeds. Cup-only metadata reports `com.andrewstordy.cup`0.1.0/build6, ApplicationTypeUser, get-task-allowfalse; BetaApp flag absent, so TestFlight origin is not independently proven although build matches the recorded older TestFlight release and owner believes it is TestFlight. This is NOT the current Metro-served accepted candidate. Retained reviewed Debug client exists at REL-DEV-STAGE1 artifact path, minimum iOS15.1; retained profile covers this device and expires22June2027. Current artifact signature/hash/native compatibility must be reverified before reuse. Asked explicit permission for ordinary Documents/Library backup to ignored `output/phone-backup-2026-12-02-iphone8`, followed by data-preserving in-place developer-client replacement. Approval pending; no backup, app stop, installation, source change or tag operation performed. Two-phone test remains NOT TESTED pending matched candidate.

Andrew confirms primary phone connected/unlocked and a second iPhone available. Read-only CoreDevice inventory identifies the available primary device as iPhone13mini. Cup-only app inventory verifies installed developer app `com.andrewstordy.cup`, version0.1.0/build5. Clean normal main is still `485790e224956a5da9325ba61ee619049a2552ed`; no source changes. Metro was stopped and PM started the existing development server on8081 (session90934); CoreDevice launched the installed Cup with its existing development-client URL and Metro received an iOS bundle request. No reinstall/reset/tag operation. Primary on-screen Home, OS version, tag availability and second phone model/build remain to confirm. Asked Andrew whether second Cup install is TestFlight/development/absent; do not treat its existence as a matched candidate. All physical routing/save/reopen/offline/two-phone result rows remain NOT TESTED.
