# UI-LEGACY-010 — Completed-session initial Legacy card expansion

- **Status:** Prepared for PM approval,30 November2026; record committed before source edits. Owner requests Legacy cards default expanded in completed sessions like current CVA.
- **Authority:** PRODUCT_SPEC §6.6 form/source meaning, §6.8 local completion/identity/inactive rules; UI_STYLE_GUIDE separate expand versus open actions. Existing operating model/task template applies. No protocol/scoring/data contract changes.
- **Objective:** Match CVA's mount-only initial expansion: Legacy accepts defaultExpanded=false, initializes useState(defaultExpanded), and receives existing isSessionComplete from the shared Session Details Legacy branch.
- **Base/branch/worktree:** clean normalmain/origin5bdf765c05e5883c534eec915720dd67ba6e782f; codex/ui-legacy-010-complete-expansion; output/worktrees/ui-legacy-010.
- **Scope:** src/features/forms/legacy/LegacySampleCard.js optional prop/state initializer only; src/features/cupping/screens/CuppingSessionDetailsScreen.js Legacy defaultExpanded prop only; scripts/legacy-sample-card-check.js meaningful state/lifetime regression; scripts/local-tasting-ui-check.js narrow actual shared-screen Legacy/CVA prop binding proof; this record. CVA card is read-only reference. Other files require PM coordination; Release Manager owns CHANGELOG.
- **Non-scope:** Forced expansion effects, state reset/new keys, parent lifecycle/status/completion/reveal changes, reads/fetch timing/cache, controls/permissions/handlers, card styling/content/scoring/notes/NFC/storage/native/data operations. No whole-card/CVA empty-note or performance work.
- **Roles/risk:** legacy_card_stage1 author; different legacy_card_review independent code/QA/UX/inactive boundary reviewer; legacy_card_release protected integration. Low UI-state risk.

## Acceptance / decisions

1. Exactly match existing CVA mount-only semantics. Omitted/false starts collapsed; true starts expanded. Manual collapse/expand persists across rerenders, status/default prop changes do not force reopening. No new effects, keys or parent load changes.
2. Shared Session Details passes the same existing isSessionComplete value to Legacy as CVA. It is the session's explicit local status, not any sample's score completeness. Preserve all existing active/inactive keys, props and callbacks.
3. Inactive remains fully suppressed even if defaultExpanded=true. Read/snapshot/cancellation/info context guards and action permissions unchanged. No new reads caused by expansion initialization (Legacy already reads independently of expansion).
4. Extend existing actual Legacy probe for default closed/open, manual toggle/rerender persistence, true->false prop transition and inactive true; retain all current semantic/privacy/geometry/notes/info checks. Existing local UI probe evaluates both actual JSX defaultExpanded expressions for complete/noncomplete and confirms same isSessionComplete source. Existing CVA card probe remains PASS.
5. Exact-source gates: Legacy+CVA card probes, narrow updated local-tasting-ui-check and explicit candidate-source iOS JS bundle. No unrelated SQLite/NFC suites by default. If a newly reproduced historical JSX snapshot needs an additive prop expectation, stop for PM coordination rather than weaken it silently.
6. Durable independent PASS, prospective current-main same checks BEFORE protected head-matched PR merge, exactpostmerge validation. PM handles normalmain/Metro/owner check. No author push/main/Metro/native/device/data operations; software does not establish native/NFC/VoiceOver/pilot certification.

## Handoff / evidence / review / DoD

Preparation only: verified clean main/origin5bdf765 and current source difference (CVA has useState(defaultExpanded), Legacy useState(false); parent passes flag only to CVA). No source edits/tests yet; await explicit PM approval. Source/tests/bundle, required DoD PASS/N/A rationales, independent findings, changelog and prospective/PR/main/postmerge references follow implementation. Changelog intent: completed Legacy sessions initially show expanded sample details like CVA, while respecting manual toggles and inactive suppression.
