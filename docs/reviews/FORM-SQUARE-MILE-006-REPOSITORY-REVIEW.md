# FORM-SQUARE-MILE-006 — Stage2B independent repository QA

- Exact final candidate: `b96e08575f23905291d2b137ae36c1d4bc51ebca`, including Stage2B `8625040287ea022aa1b0b39a8f093c890c2b92f6`.
- Worktree `/private/tmp/cup-square-mile-contract`, clean at final review; reviewer `/root/square_mile_preview_review`, source author `/root/square_mile_preview_author`; 4 December 2026.
- Verdict: **PASS for bounded Stage2B repository implementation/source QA.** No remaining actionable findings within this isolated slice. Readiness architecture/security review is separate. Reviewer authored the earlier design, independently approved by readiness; this is review of the other author's code, not self-approval of that design.

## Source and lifecycle

Read three-file Stage2B diff plus exact late-read correction and relevant existing authority/completion/removal paths. Custom repository access constructs its own private capability from current actor, exact custom pin/mode/count, setup lock, enrolled/scanned target, removal generation and activation binding. UI commands cannot supply actor/capability/registry. Freeze-before-await and optimistic source/pin/count/fingerprint/context/draft checks precede ownership/reopen changes and are repeated by the adapter. Save/source/descriptors/result, tasting revision/progress, recovery clear and completed edit/re-hide occur in the existing exclusive transaction. Recovery/discard do not start or complete tasting. Untouched defaults do not fabricate ownership/history; partial meaningful Save starts but cannot complete. Unchanged Save preserves completion/reveal; real edits and intentional clearing reopen without erasing historical started/completed evidence.

Custom semantic aggregate includes exact source and recorded descriptors, keeps manual Overall independent, and excludes recovery. Source reads are actor-aware, check owner before private source and validate pin/count/mode/source/result; foreign source is not projected as another actor's notes. Existing f1/f2 aggregate shapes remain unchanged. Completion validates active enrolled saved responses and uses existing revision-qualified completion evidence. Removal clears custom source/recovery and revokes activation; stale late saves fail rather than resurrect removed work. Session deletion removes new child rows through existing cleanup.

Readiness caught a blocking late actor race in8625040: getCustomSquareMileResponse checked actor inside transaction but could return A's private data after a switch at transaction completion. Final b96e085 adds the post-transaction actor guard. Focused creator and participant afterCommit switches now reject with actor_changed, while A's source remains recoverable for A. Original8625040 is not approved. Write acknowledgement already rechecks actor and exact committed/recovery/tasting fingerprint after reread.

Unactivated participant legacy fallback still restricts f1/f2; the accepted enrolled participant path delegates to the same guarded active-selection machinery as creator, and its custom removal is covered. Final runtime activation must audit all route/setup/codec/default-registry/fallback paths; this source slice does not activate f3 and is not independently releasable.

## Independently executed evidence

Node22 `/Users/andrewstordy/.nvm/versions/node/v22.13.1/bin/node`:

- `custom-square-mile-repository-check.js`: PASS exact final source. Real isolated SQLite with actual repository; creator/participant × Open/Blind default/recovery/partial/final/manual score/descriptors/completion/unchanged Save/edit/clear/re-hide/removal, late authority rollback, read/write afterCommit actor races and session deletion. Fixture directly seeds candidate because setup/NFC exposure remains held. It compares actual f1/f2 aggregate JSON and hashes byte-for-byte to005cb03's localTastingState implementation: PASS.
- `creator-active-completion-check.js`: PASS both existing forms, predecessor/retired rows, active-only saved completion, restart/idempotence, reveal/reopen, token/actor/rollback/corruption behavior.
- `completed-tasting-edit-check.js`: FAIL before completing suite, `ReferenceError: setDefectsDisclosure is not defined` in its extracted screen harness. Independently reproduced identical error/stack on clean baseline005cb03af14d14be73929f1a711b0f10ffacf733 at `/Volumes/external/code/cup_app`; this is pre-existing test-harness failure, not a passing check or introduced regression. Do not infer its unexecuted cases passed. New repository fixture and existing active-completion suite provide bounded affected lifecycle evidence above.
- Exact Stage2B whitespace PASS; final HEAD/clean tree verified.

No complete-App bundle, installed build, UI wrapper integration, physical NFC, two-phone/offline device run, migration of user data, live sharing or TestFlight acceptance claimed. The separate physical004 keyboard issue remains open. Runtime activation/integration gates remain mandatory.
