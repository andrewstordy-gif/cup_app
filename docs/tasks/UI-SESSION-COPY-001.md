# UI-SESSION-COPY-001 — Quiet routine Session Details footer copy

- **Status:** PM approved cab4da4 before implementation,30 November2026. Owner approved removing passive read-only footer explanations and routine Loaded saved session message on both forms. Record cab4da4 preceded all source edits; PM explicitly approved its scope before implementation.
- **Product Specification references:** PRODUCT_SPEC §6.8 per-session role/permissions/local state and blind identity; FR-013/014/035. UI_STYLE_GUIDE quiet professional language and existing feedback/actions. Removing passive explanation does not change access policy.
- **Technical specification references:** N/A, no protocol/scoring/data/storage contract change. Existing operating model and task template followed.
- **Objective:** Remove normal other-profile and tasting-started read-only explanation paragraphs at bottom of shared Session Details, and routine successful-load notification. Keep useful checking/failure feedback and all actionable operation guidance, errors and confirmations.
- **Non-scope:** Cards, styles/layout, performance/loading policy, permission/role computation, handlers/callbacks, field editability, NFC/journal/recovery flows, saved data, source projection, scoring/notes, ActiveSessionScreen copy, native/build/install/versioning/data operations. No broad copy cleanup.
- **Expected files/contracts affected:** src/features/cupping/screens/CuppingSessionDetailsScreen.js only the passive ownership footer rendering and successful-load status text; scripts/local-tasting-ui-check.js only affected footer-copy assertions and meaningful rendered ownership-state matrix; scripts/draft-recovery-load-check.js only intended successful-status expectation and seeded cancelled-load sentinel. This record. No shared API/contract changes. Other files require PM coordination. Release Manager owns CHANGELOG.
- **Dependencies:** clean verified normalmain/origin565b1e7f2f499b23201e85eb16d2859625f21d44, previous card stage integrated. No product decision outstanding.
- **Risk level:** Low presentation/copy risk; checking/failure and cancellation preservation require evidence.
- **Branch/worktree:** codex/ui-session-copy-001; output/worktrees/ui-session-copy-001, isolated from verified565b1e7. Author writes only this branch.
- **Authoring agent:** temporary legacy_card_stage1.
- **Required reviewer(s):** different instance legacy_card_review covers independent code/QA/UX/permission-boundary; legacy_card_release protected integration. PM coordinates approval and normal-main/phone handoff.

## Acceptance criteria

1. Shared Session Details on both forms no longer renders the normal other-profile paragraph beginning Session setup is read-only on this profile, or the tasting-started paragraph beginning Tasting has already begun. Only their passive footer occurrences are removed. Same-prefix actual action-denial errors in handlers/repository calls remain untouched.
2. Checking local session ownership… remains while setupAccess does not yet establish the current session. Local ownership could not be checked… failure/reopen guidance remains on failed ownership checks. Owned/current normal read-only states add no new explanatory copy. No permission/visibility/action expression changes elsewhere.
3. Successful load no longer displays Loaded saved session. Replace only that successful setter text with empty status at the same existing point; retain cancellation guards, timing and effect structure, rather than leaving obsolete prior status or adding a new load effect. Actual action errors, save/write confirmations, failed-load messages, pending-addition/removal/reassignment guidance and all other status setters/renderers remain unchanged.
4. Both existing form branches receive the shared copy refinement. No source/data/NFC writes, new reads, styles, card changes or actual action/permission changes. Passive paragraph removal must not erase operational warnings with similar words.
5. Meaningful bounded validation: existing local-tasting-ui-check uses actual footer JSX/state evaluation for checking/current-owner/current-foreign/current-started/failed/mismatched-session/no-session cases; preserve existing ActiveSessionScreen checks and unrelated action assertions. Existing draft-recovery-load-check expects quiet successful status and uses a seeded prior status for cancelled-load preservation, retaining actual full-load/SQLite/journal/race assertions. No unrelated fixture repair/new test framework.
6. Run these two directly affected probes plus existing pending-blind-card-check (shared screen ownership/identity bindings) and explicit candidate-source iOS JavaScript bundle on exact source. Existing card-only/other database/NFC suites N/A unless a new concern justifies them. Independent review confirms only intended screen fragments changed. Record browser/native limits; no physical NFC/VoiceOver/pilot claim.
7. Durable independent PASS, prospective current-main same scoped checks BEFORE protected head-matched PR merge, exactpostmerge validation. PM alone coordinates normalmain/Metro reload and owner screen check. No author push/main/Metro/native/device/data operation.

## Decisions

- Source at565b1e7 contains one successful-load setter at screen line531 and one passive ownership footer conditional around2317. Actual read-only action errors at1032/1081/1488 are preserved. Existing dedicated draft-removal/reassignment guidance and scanStatusMessage rendering remain untouched.
- Existing local-tasting-ui-check hardcodes both passive footer strings. Existing draft-recovery-load-check expects Loaded saved session on success and uses absence of that string as cancellation evidence. Update only the intended expectations; cancelled load must preserve a seeded status sentinel exactly, not pass a weakened empty-string comparison.
- Minimal screen-only copy change. No style guide amendment needed because no design pattern changes. PM explicitly approved cab4da4 as written before source implementation.

## Implementation handoff

- **Files changed:** Shared CuppingSessionDetailsScreen.js two copy locations; directly affected local-tasting-ui-check.js and draft-recovery-load-check.js; this record.
- **Implementation summary:** Only normal passive ownership footer paragraphs suppressed; unresolved/current-failed ownership still renders original checking/retry copy. Successful-load setter now clears routine notification at the same existing point. Operational status renderers, same-prefix action denials, permissions, effects and recovery branches unchanged.
- **Tests/checks run:** Actual footer JSX state table added to existing local UI probe for both forms: pending/mismatched/failed/current foreign/current started/owned/no-session plus action status/removal/reassignment feedback. Existing ActiveSessionScreen assertions retained. Recovery probe quiet-success expectation updated, cancellation now requires exact seeded-status preservation. Exact source/probes/bundle follow stable commit.
- **Known limitations:** Shared source review/software checks do not establish phone or native accessibility behavior.
- **Unresolved issues:** None from author implementation; independent review/integration pending.
- **Changelog-worthy information:** Session Details omits passive read-only and routine successful-load paragraphs while retaining operational status/feedback.

## Tests and evidence

Normalmain/origin565b1e7f2f499b23201e85eb16d2859625f21d44 verified clean before isolation; record cab4da4 approved before source. Exact task-source/probes/bundle follow stable source commit. Prospective and exactpostmerge checks remain separately required. No native/device/data actions performed.

## Review findings

- **Outcome:** Pending stable implementation and independent review.
- **Findings by severity / required corrections:** Pending.

## Definition of Done

All implementation/review/release items pending at this record-only approval checkpoint. Final handoff will mark each PASS or N/A with rationale: acceptance; proportionate updated/relevant tests; bundle; scope/docs/UI; permission/privacy/reliability; exact source and clean history; prospective current-main before merge; exactpostmerge; explicit physical-device limits; independent findings and handoffs. No gate waived by approving this record.

## Final references

- **Final commit:** Pending.
- **Merge reference:** Pending.
