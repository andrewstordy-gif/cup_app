# FORM-SQUARE-MILE-006 — controlled form view review

- Reviewer: `/root/square_mile_preview_review`, independent of UI source author `/root/legacy_form_clean_author`.
- Candidate: `779ed7e65437410a1fd9e55756d3451a877abce5` (two source/test files only).
- Worktree: `output/worktrees/square-mile-form-view-006`.
- Date: 4 December 2026.
- Initial verdict: **CHANGES REQUIRED** for one footer styling finding below. No other actionable source findings.

## Finding

P2: `CustomSquareMileFormView` passes `style={styles.scanButton}` to its single shared footer button unconditionally. That style sets action blue, and `full_page_button` applies caller style after its default/disabled styles. Consequently the parent-selected SAVE action renders blue instead of the style guide's charcoal, while disabled/busy actions also override shared muted styling. The agreed API has no independent style override. Apply scan blue only to the enabled SCAN CUP action, allowing shared default SAVE and disabled/busy styling; add a focused assertion. Existing preview need not change.

## Checks and bounded conclusions

Independently read the exact new component and fixture, shared NotesInput/full_page_button implementation and existing004 whole-box helper. Approved005 six independent indicator controls remain integer −1..1 with zero defaults provided by parent; Overall is nullable, first minus7/plus8 then clamped1..14, never computed from indicators. Functional updaters preserve newest parent state and other fields; displayed score is noneditable and footer mirrors Overall. All source response authority remains parent owned. Nullable comments display empty without rewriting raw null; deterministic keyword pills disappear during focus and restore on blur. Busy blocks notes/steppers and primary; primaryDisabled alone leaves editing enabled. Identity appears only from explicit permittedIdentity. No actor, persistence, NFC, network or navigation authority/import was added. Production rendering is intentional for this presentational component; runtime exposure remains integration gated.

Keyboard measurement/generation, bounded editor, whole-box alignment, blur/hide/unmount cancellation and hidden focused chrome follow existing004 implementation. This source review does not close the outstanding physical13mini keyboard issue. Wrapper must remount using a response/sample/actor context key to prevent local focus/measurement lifetime crossing contexts; the component documents this obligation. Wrapper must supply canonical validated response/defaults, trusted identity, current actions and busy/disabled state, and own Save/Scan lifecycle and stale-context guards.

Independently executed candidate fixture `node scripts/custom-square-mile-view-check.js`, approved005 `node scripts/square-mile-steppers-check.js`, and004 `node scripts/square-mile-notes-box-check.js`: all PASS. Diff whitespace PASS; worktree clean. Fixture's byte-identical styles assertion does not establish correct SAVE/disabled rendered styling; finding above follows actual shared style precedence.

No native screenshot, physical keyboard/phone/NFC, storage/recovery integration, complete app bundle, release or user acceptance claimed. Author's standalone production-frame bundle is separate from full application integration evidence.

## Corrected exact-candidate review

- Final candidate: `687d92164d9e8cc34062c8ed1519582a0f269114`, source correction atop `779ed7e65437410a1fd9e55756d3451a877abce5`; clean worktree.
- Final verdict: **PASS for the controlled presentational view source/UX/QA slice.** Footer finding resolved; no remaining actionable findings.
- Read exact correction: scan blue now applies only when the case-insensitive primary label is SCAN CUP and neither disabled nor busy. SAVE uses shared charcoal; disabled/busy SAVE and SCAN CUP use shared muted background. No other component behavior changed. The focused fixture now executes the actual shared FullPageButton with distinct color tokens and verifies final style precedence for these five states rather than relying on the prior mocked boundary.
- Independently reran `custom-square-mile-view-check.js`, `square-mile-steppers-check.js` and `square-mile-notes-box-check.js`: all PASS at exact final HEAD. Correction whitespace PASS. Source integration requires both source commits779ed7e and687d921, excluding intervening branch-specific task snapshot commits.
- All integration obligations and physical/full-app limitations above remain. This approves no store/schema/routing activation and does not close004 physical keyboard acceptance. Separate production source author owns wrapper/context-key/trusted identity and Save/Scan orchestration; review after integration remains necessary.
