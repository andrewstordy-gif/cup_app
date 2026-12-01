# UI-CVA-APPEARANCE-003 — Remove tasting-footer information control

- **Status:** PM-approved initial scope; record committed before implementation, 1 December 2026.
- **Authority:** Owner explicitly requests removing circled information button from canonical CVA total-score/Scan footer (15:05 screenshot). PRODUCT_SPEC §6.6/6.8 versioned scoring, adapted qualification and unchanged Save/Scan; UI_STYLE_GUIDE; operating model.
- **Objective:** Remove only the footer information control and its unused local wiring; keep total, adapted qualifier and existing actions.
- **Base/branch/worktree:** Clean main/origin b58b8e13d640df938687d69683468934a1b477d3; codex/ui-cva-appearance-003; output/worktrees/ui-cva-appearance-003.
- **Author/review:** cva_footer_info_author; different independent reviewer covers QA/UX/privacy read boundary; Release Manager protected integration.
- **Risk:** Low, presentation removal only.
- **Expected files:** src/features/cupping/screens/CanonicalCvaScreen.js; scripts/cva-appearance-check.js narrowly affected actual-footer assertions; docs/UI_STYLE_GUIDE.md only the now-obsolete footer-info paragraph (PM allocated); this task. No shared file ownership.
- **Non-scope:** Scores/policies/metadata/history/persistence/NFC/privacy/notes/defects/Legacy/shared components/native/config/changelog; no replacement control or unasked copy. Author does not change main/Metro/device or push/merge.

## Acceptance / decisions

1. Canonical CVA tasting footer exposes no ScoreInformation control/import/hook or unused footer-only wrapper; total remains canonical and non-five-cup adapted label remains visible.
2. Existing shared ScoreInformation and Session Details Final score information remain unchanged and retain full canonical provenance; stored result label/pin/version/history is not erased. Owner chooses no information control in this footer. No replacement control or copy is introduced.
3. Existing Scan/Save action, pending/error/read-only/brewing/context guards and other information buttons remain unchanged; numerical precision/source unchanged.
4. Relevant actual appearance and Save probes pass, asserting footer absence and retained values/qualifier. Remove only now-irrelevant footer-information mock lifecycle case; retain shared component lifecycle check/default regression coverage. Candidate-relative iOS JS bundle and diff-check pass on exact source.
5. Different-instance review and narrow-footer layout inspection precede Release Manager prospective current-main validation/protected exact-head PR and distinct exact postmerge validation. No physical/native/NFC or owner acceptance inferred from software.

## Handoff / evidence / DoD

Initial record before code; exact source, commands, results, limitations and independent disposition follow. Changelog intent: remove CVA tasting footer information button, preserving total/adapted label and Session Details information.
