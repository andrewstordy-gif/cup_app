# UI-CARD-CONSISTENCY-005 — Shared Defect notes consistency

- **Status:** Proposed; record committed before source, awaiting PM approval.
- **Authority:** PRODUCT_SPEC §6.6 source-faithful independently versioned SCA observations and §6.8 permitted saved sample details; existing UI_STYLE_GUIDE note surfaces and neutral defect attribution. No technical contract changes.
- **Objective:** Align Legacy shared Defect notes with CVA: optional saved text after the roast group, immediately before Final score, preserving original text bytes.
- **Base/branch/worktree:** clean main/origin `27cc8c762a670f736f343fbdaba9d144dbef6699`; `codex/ui-card-consistency-005-defect-notes`; `output/worktrees/ui-card-consistency-005`.
- **People/dependencies/risk:** author legacy_card_stage1; different legacy_card_review independent QA/UX/privacy reviewer; Release Manager protected integration. Depends on accepted Legacy drawer and UI-CVA-011. Low presentation/source-attribution risk.
- **Expected files:** `src/features/forms/legacy/LegacySampleCard.js`, `src/features/forms/legacy/legacyCardPresentation.js`, `scripts/legacy-sample-card-check.js`, this task. Existing CVA source/probe unchanged. Other files require PM allocation after reproduction.
- **Non-scope:** New fields/reads/storage/drafts/inputs/scoring, new descriptor generation, freshness/performance rewrite, NFC, geometry/styles, CVA source, empty-box policy, merging shared description with dedicated roast notes. PM/Release owns CHANGELOG.

## Acceptance / decisions

1. Move only Legacy's neutral shared Defect notes section after Cup assessment and dedicated roast notes/roast defects, immediately before Final score when present. Dedicated `response.roast_level_note` remains separate Roast notes; shared `response.defect_description` is not roast-only or bean-only. Do not fabricate a CVA roast-note field.
2. Derive shared defect text only from the existing current committed response. Render a string only when `trim()` is nonempty, preserving the original string for display. Missing/null/malformed/empty/whitespace-only values omit this optional section; selected defect flags are not required. Other note projections remain unchanged.
3. Preserve existing source/current-snapshot/recovery exclusion, loading/error/inactive/collapse behavior, controls, read counts, accepted styles/headers/geometry and score/info semantics. No placeholders, parser/pills or source mutation for shared defect text.
4. Meaningful existing Legacy probe checks description-only/no flags, whitespace/malformed omission, exact multiline original bytes, neutral section ordering, dedicated roast source distinction, immutable source, unchanged reads and failure/context suppression. Existing CVA probe passes unchanged. Explicit candidate-entry iOS JS bundle and diff check pass on exact source commit.
5. Independent different-instance QA/UX/privacy PASS before Release Manager prospective current-main checks and protected head-matched PR integration. Exact postmerge evidence is separate; PM handles normalmain/Metro and owner check. No author main/push/Metro/native/device/data operations or physical NFC claims.

## Baseline audit

At `27cc8c7`, `legacyCardPresentation` projects shared description through trimming `text()`; JSX displays any truthy projection independently of selected flags, but places the section before Cup assessment/roast. Read-only Node assertion with description-only response and no flags confirmed nonempty text is projected, with surrounding whitespace removed. No additional saved nonempty-description omission was reproduced; no private device data was read. Any new omission outside placement/preservation must be reproduced and returned to PM before expanding scope.

## Handoff / evidence / review

Pending approved implementation, exact-source two card probes and explicit candidate JS bundle, proportionate DoD PASS/N/A evidence, separate independent disposition and release references. No new product/spec decision required. Changelog intent: Legacy shared Defect notes now follows roast observations before Final score and preserves saved text exactly, consistently with CVA. Empty-note-box policy remains a later separate stage.
