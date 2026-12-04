# FORM-SQUARE-MILE-006 — independent native binding/source QA

- Exact source candidate `91c4b15da6aadfadb8f5c755e02b9234bf0c62ac`, including view extension `af2ee1131b922600bed6b6def64f894ad0c9eb2f`.
- Worktree `output/worktrees/square-mile-native-binding-006`; HEAD6310ba5 adds task handoff only, source/scripts unchanged from reviewed91c4b15. Clean tree.
- Reviewer `/root/square_mile_preview_review`, independent of UI author `/root/legacy_form_clean_author`; 4 December2026.
- Verdict **PASS for isolated binding/controlled-view extension source and software QA.** No actionable findings. This is not runtime activation or physical acceptance.

## Superseding hold — uncertain committed mutation

The verdict above is historical, **not current approval**. Architecture review reproduced a P1: completed Blind tasting with revealed identity, edit/save successfully commits and re-hides in SQLite, then a generic acknowledgement read fails; wrapper retained its old visible identity because the error did not match its authority-failure regex. Stage binding is HOLD / CHANGES REQUIRED. Failure handling must hide stale identity after uncertain mutations and verify current actor before retaining private UI, with real commit-then-generic-error regression evidence. Await corrected exact candidate; no physical or runtime activation implied.

## Source review

Read wrapper, local queue, view extension and focused probes in full, including real shared pill data shape and existing source authority contracts. Wrapper loads the repository's actor-fenced response and permitted identity only; route coffee metadata is not used for disclosure. Current lifetime combines route/sample/count, distinct load generation and actor. Old load/save callbacks cannot publish or navigate a replacement/ABA lifetime; inner view remount key includes sample/actor/load generation. Opening/default materialization causes no writes. Null/absent comments remain a display concern, not a raw response rewrite.

Functional edits update the newest local response and enqueue a frozen copy. Queue freezes commands from only its own last accepted acknowledgment, serializes recovery/Save/discard, guards actor/lifetime before and after async work, and checks pin/count/removal generation on accepted acknowledgment. Failure latches and never rebases by rereading another database revision. Wrapper exposes SAVE while pending and SCAN CUP after explicit successful Save. Scan/back without edits drain the queue and guard current actor; failed Save/recovery cannot claim success, trigger Scan or implicitly save during navigation. Explicit Leave is the only unsaved discard path, with Stay untouched and exact accepted recovery CAS; an uncertain newer durable recovery is retained when stale discard fails. Busy suppresses concurrent edits/actions. Actor/authority failure clears private response/identity and allows a safe explicit Back without a write; ordinary failure preserves readonly UI and retained draft for recovery.

View readOnly disables editing without introducing a false busy spinner or blocking parent-authorized Scan. Committed pills use recorded descriptors exactly, including recorded colors; pending edits use existing deterministic matcher. Approved005 controls, manual Overall/footer, charcoal Save/blue enabled Scan and muted disabled state remain. No shared UI/helper/navigation/schema/codec source was modified by this slice. Keyboard004 whole-box behavior is reused with its known physical limitation still open.

## Independently executed evidence

Using Node22:

- `custom-square-mile-binding-check.js`: PASS actual wrapper callbacks and actual repository with real synthetic SQLite. Open/Blind trusted identity, defaults no mutation, queued frozen payload/accepted draft lineage, Save/manual score/descriptors, Scan no implicit Save, recovery reopen and Stay/Leave, partial committed Save, completed Blind edit/re-hide, readonly, save/recovery failure latch, uncertain commit retention, actor-switch private UI clearing, stale/ABA route/load/count fences.
- `custom-square-mile-view-check.js`: PASS controls/state/functional updates, readOnly, recorded versus pending pills, exact shared button style precedence, focus lifecycle and nullable comments.
- `square-mile-notes-box-check.js`: PASS existing full-box/clamping/cancellation regression fixture.
- Exact combined source whitespace PASS; clean tree and no source differences between91c4b15 and handoff6310ba5 verified.

The harness models React/native surfaces; it does not establish physical keyboard/caret/Done behavior. Standalone author production-frame bundle661modules/oneasset is not a complete App bundle. No physical NFC, user database mutation, real app navigation, device offline retention, runtime activation, sharing or TestFlight acceptance claimed. Integrator must pick sourceaf2ee11 and91c4b15 only, exclude branch task snapshots, preserve repository actor/CAS guarantees and validate final native route/back/scan handling in the complete integrated candidate.

## Uncertain committed mutation — corrected final review

Exact final source `9303c6f7237e5075496229a8d47e15e817a41ab9`, atop91c4b15 andaf2ee11: **PASS for bounded binding source/software QA**, superseding the hold. HEAD7826069 is documentation-only with identical source/scripts; clean tree verified. The sole source correction suppresses permittedIdentity whenever loaded.failed is true, independent of error message matching. Existing failure guard verifies current actor before retaining any private response; B/null/unverifiable actor clears response and saved state. Confirmed same actor can retain readonly local text with disabled action while identity stays hidden; this does not acknowledge an uncertain Save.

Independently reran the entire actual-wrapper/real-SQLite binding check at corrected source: PASS. New regression first completes/reveals Blind Overall8, then edits and executes the real repository Save commit followed by generic `SQLite read failed`; database is reopened/re-hidden and UI identity is null while same actor's own local text is retained readonly. Separate real-commit→generic-error cases switching to actorB or null clear the private view and do not Scan/navigate. Previous queue/CAS/lifecycle/stale-route checks also reran PASS. Exact correction whitespace PASS. Source integration now additionally requires9303c6f, excluding7826069 task snapshot. All physical/full-App/runtime limitations remain; no claim that a mocked native render proves device privacy behavior.
