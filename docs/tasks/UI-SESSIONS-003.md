# UI-SESSIONS-003 — Remove generated list ordinals

- **Status:** Proposed; record before implementation, awaiting PM approval.
- **Authority:** Owner explicitly removes generated Session N labels from Sessions list. PRODUCT_SPEC §6.8 actual public session names/identity privacy and existing controls. UI-SESSIONS-002 Quiet rows works on phone at62c93fb; wider appearance approval still pending.
- **Base/branch/worktree:** clean main/origin `62c93fb28ede36a56da57c02ca51b71f40a877c7`; `codex/ui-sessions-003-remove-ordinal`; `output/worktrees/ui-sessions-003`.
- **Objective:** Remove generated ordinal row code from visual list, accessibility, search and delete dialog name; retain actual titles including a user name Session 1.
- **People/dependencies/risk:** legacy_card_stage1 author; different legacy_card_review independent QA/UX/privacy/read-boundary; Release Manager protected integration. Depends Quiet rows. Low display/name-versus-ordinal risk.
- **Expected files:** CuppingSessionScreen.js generated code projection/references only (unused map index removal allowed); scripts/session-card-upload-label-check.js meaningful actual-screen fixtures and intentionally affected source normalization; bounded UI_STYLE_GUIDE.md Quiet rows code-label correction; this record. No shared identity helper, Details screen, repository, styles or other contract changes. Existing name-visibility and UI-only parity run unchanged.
- **Non-scope:** Actual session name/fallback/display ID removal, coffee blind projection changes, data/storage/protocol, form/status/upload/order/loader/action-policy changes, unrelated layout/styles, native/device/Metro/main operations. PM/Release owns CHANGELOG.

## Acceptance / decisions

1. Remove only generated `code: visibleIdentity.identityHidden ? Session ordinal : empty` and all resulting list row code visual/open/delete accessibility/search/delete-name parenthetical references. No substring filtering/replacement of real titles. Blind coffee protection remains projectSavedSessionIdentity, not anonymous session labels.
2. Retain actual projected sessionName, row.sessionDisplayId fallback and Untitled Session fallback exactly. A real title Session 1 stays visible, searchable and passed to open/delete dialog; a differently named hidden-identity session has no extra Session 1 line/search/a11y alias. Public stored Details session code is distinct and unchanged.
3. Keep existing form/type/date/state/upload accessibility/model, Quiet rows styles, order, query calls, callbacks/deletion guards and warning safety content verbatim except removal of generated parenthetical beside name. No data or stored code changed.
4. Updated actual-screen probe covers hidden identity with no generated line/a11y/search alias, actual title Session 1 retained through render/search/open/delete warning, valid pin form metadata/retained status and public title fallback, unchanged read/order/navigation/cancel/confirm/delete handler semantics. Preserve all applicable prior assertions; normalize only removed generated code in historical search/handler comparison if required, with exact permitted delta asserted.
5. Exact-source checks: updated session-card-upload-label-check, unchanged session-name-visibility-check and candidate-root UI-only participant parity, explicit candidate-entry iOS JS bundle/diff check. `session-code-display-check.js` audited: exercises real stored Details display ID with SQLite/session-title bindings, not generated Sessions ordinal; no file/fixture/source change, full SQLite matrix N/A to this list-only removal. Verify Details/identity/protocol files unchanged; do not imply stored public codes were removed.
6. Different-instance QA/UX/privacy/read-boundary review and proportionate actual-source narrow/enlarged visual check before Release Manager prospective current-main/protected head-matched PR and exact postmerge gates. PM coordinates owner checkpoint; no author main/push/Metro/native/device/data actions or physical certification.

## Audit / handoff

At62c93fb the loader creates code solely from list index when identityHidden; references occur in row text, open/delete labels, filter and delete title. This is not the stored public session reference. Existing source audit confirms session-code-display-check targets CuppingSessionDetailsScreen/SessionTitleSummary and remains outside source scope. Prior design example Session 2 does not establish a stored user-note field.

Implementation, exact-source evidence/DoD, independent disposition and protected release references pending. Changelog intent: remove redundant generated Session N list labels while preserving actual names and stored public references.
