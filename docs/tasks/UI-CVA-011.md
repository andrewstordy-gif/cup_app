# UI-CVA-011 — Optional saved CVA Defect notes summary

- **Status:** Prepared for PM approval before source work,30 November2026. Owner confirms CVA note changes work, accepting the UI-CVA-010 freshness checkpoint in current838aec69 context only; not full-release/device certification. Owner explicitly approves the missing neutral Defect notes section next.
- **Authority:** PRODUCT_SPEC §6.6 independent/source-faithful defect observations, §6.8 current saved/local/Blind boundaries; UI_STYLE_GUIDE existing note surfaces/quiet neutral copy. No protocol/schema/scoring change.
- **Base/branch/worktree:** clean normalmain/origin838aec69d63240f5146a1c3f8653cbe7dbb7a99d; codex/ui-cva-011-defect-notes; output/worktrees/ui-cva-011.
- **Objective:** Show an existing saved shared defect description in expanded CVA details, neutrally labelled Defect notes, after bean/roast groups and before Final Score.
- **Scope:** CoffeeSampleCard.js optional text derivation/rendering inside the existing successful-current-details fragment; scripts/cva-sample-card-check.js meaningful source/visibility/freshness checks; this record. Use existing section/notesBox/notesBoxText styles. Other source/fixtures require a reproduced failure and PM allocation; Release Manager owns CHANGELOG.
- **Non-scope:** New fields/inputs/read APIs/storage/draft writes, generated descriptor pills/categories, changes to selection/scoring/description source, parent or child freshness/cache/permission logic, empty-note boxes, existing group/style/layout redesign, Legacy/native/NFC/performance work.
- **People/risk:** legacy_card_stage1 author; different legacy_card_review independent QA/UX/privacy/read-boundary reviewer; legacy_card_release protected integration. Low presentation/source-attribution risk.

## Acceptance / source decisions

1. Use only existing getLatestDefectEntry(detailData.defects).defectDescription, already derived from the matching successful current UI-CVA-010 read snapshot. Canonical projection and historical latest/fallback row policy remain unchanged. No new read, fallback text, migration or draft source.
2. Show Defect notes only for string content whose trim() is nonempty; render the original saved string exactly, without changing stored bytes. Empty/missing/whitespace-only values omit the section. Description may exist without selected defect flags and must still show.
3. Separate neutral section after existing bean/roast groups, before Final Score; same existing CVA note surface/typography/radius and spacing. Shared description is not bean-only or roast-only. No descriptor parsing/pills, even if text includes known flavour words. No note/defect/score semantics changed.
4. Existing detailsReady/current-context/loading/failure/collapse/inactive/default-expansion guards apply unchanged. Old descriptions cannot survive sample/session/status/revision/refresh/failure transitions; other notes, pills, headings, total/info, warnings, controls and read counts stay unchanged.
5. Meaningful actual CVA probe checks canonical/historical saved exact text, no selected flags, empty/whitespace/missing omission, neutral order/non-attribution/no generated pills, frozen source/no new reads, and failure/context/inactive/collapse suppression. Existing Legacy probe remains PASS. Exact-source gates: these two card probes and explicit candidate-source iOS JS bundle; no unrelated suites unless a new concern warrants them.
6. Independent QA/UX/privacy/read-boundary PASS; prospective current-main same scoped checks BEFORE protected head-matched PR merge, exactpostmerge validation. PM alone syncs normalmain/Metro/owner handoff. No author main/push/Metro/native/device/data operations; no NFC/VoiceOver/pilot claim.

## Handoff / evidence / DoD

Record-only checkpoint: clean main/origin838aec69 verified, shared description/current detailsReady placement inspected; no source edits yet, await PM approval. Exact source/probe/bundle, operating-model DoD PASS/N/A rationales, independent disposition, changelog and protected release references follow implementation. Changelog intent: CVA sample details now include saved shared Defect notes without attributing them solely to bean or roast observations. CVA empty-note boxes remain separately scoped.
