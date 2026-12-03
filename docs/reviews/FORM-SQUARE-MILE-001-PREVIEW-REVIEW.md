# FORM-SQUARE-MILE-001 — Independent preview source/QA review

- Reviewer: `/root/square_mile_preview_review`, separate instance from author.
- Date: 3 December 2026.
- Exact candidate: `9133f8b7e00337317bdd591a39e6a7b4471c2518`.
- Baseline: `6a1ecc33cfe644b4a6c3d0c1f4b0317aa027b9b2`.
- Author worktree: `/private/tmp/cup-square-mile-preview`, branch `codex/square-mile-preview`; clean at review.
- Outcome: **PASS for draft preview source/UI/QA review; no actionable findings.** This is not merge, native device, production form or pilot approval.

## Scope and evidence

Reviewed both changed files: new `src/features/forms/square-mile/SquareMilePreviewScreen.js` and the small `StyleGuideScreen.js` entry. Compared with task, UI-SQUARE-MILE-001 confirmed requirements, current FR-010/028B/030–032 boundaries, canonical NDEF form mapping, existing UI typography/spacing/button/NotesInput/KeywordPillRow patterns.

- Manual Overall is local nullable state with provisional integer1–14 choices. Six indicators are separate local state, exact approved labels/order and −1/0/+1. Indicator handlers never change Overall, and selected zero differs from untouched/null.
- Single General comments field reuses NotesInput; existing keyword matcher and KeywordPillRow provide recorded coloured descriptors/deduplication/readable text treatment. No new descriptor vocabulary or score calculation introduced.
- Footer uses current `text_body` label and `text_secondary_metric` score; disabled `SCAN CUP · PREVIEW` has no callback. Source imports no NFC/storage/session result service.
- Style guide import, entry and subview dispatch are development-gated; preview returns null outside development. No AppNavigator, production selector, manifest/registry/hash, schema, NDEF enum or persistence changed.
- Shared typography is unscaled; score circles have44px minimum targets, native radio roles and selected state, named groups, notes label, token colours and established circular/notes/footer styling. Source allows score wrapping and indicator wrapping at narrow widths.
- Independently re-ran scoped author hook harness `/private/tmp/check-square-mile-preview.cjs`: PASS for Overall independence across all six indicator zero selections, explicit zero/null deselection, shared descriptor deduplication, disabled scan/no callback and production null render. These are mocked React checks, not device evidence.
- Independently ran exact candidate diff whitespace check: PASS.
- Author reports explicit-entry iOS development bundle PASS,660modules/6assets. Bundle artifact exists at `/private/tmp/square-mile-preview.ios.bundle`. Reviewer did not rerun bundle; this screen-entry bundle does not validate full app navigation or installation.

## Explicit limitations

No simulator/phone rendering, VoiceOver, keyboard/physical touch, screen clipping, production dead-code elimination, install, NFC, save/recovery/offline, TestFlight or full app bundle verified. Full Expo export was blocked by existing symlinked dependency/AppEntry root resolution; no production config workaround added. Device/layout acceptance and release/integration gates remain separate. James's increments/required-entry/sample-versus-cup questions remain unresolved and cannot become production policy through this draft.

## Development-menu follow-up review — 3 December

- Fresh exact candidate: `cf71c195657bf32694ef61b298b9b6b3a843edd1`, parent `9133f8b7e00337317bdd591a39e6a7b4471c2518`; source worktree clean.
- Outcome: **PASS**, no unresolved findings. This is fresh approval for the changed candidate, not an inference from the earlier two-file review.
- Scope: exactly one new line in `src/navigation/AppNavigator.js` adding the `__DEV__` conditional Style Guide MENU_ITEMS entry. Existing three menu entries, navigation handler, existing dispatch, scanner/session routing and prior preview source remain unchanged.
- Pre-freeze working-tree inspection found a route spelling mismatch (`StyleGuide` versus existing `Style Guide`). Author corrected it before committing; the erroneous draft was never approved. Frozen menu value is exactly `Style Guide` and resolves to the existing dispatch.
- Independently evaluated the actual extracted MENU_ITEMS literal with Node VM under development false/true: production has exactly3 entries; development has4; first3 deep-equal production; added key/label/route exactly match expected values and existing dispatch. PASS.
- Exact follow-up diff whitespace check PASS. Earlier preview-source review and scoped hook evidence apply unchanged to the two byte-identical preview files.
- Physical phone navigation/rendering and production bundle dead-code elimination remain unverified. RM must still run prospective/post-merge integration gates; no source merge or installation performed by reviewer.
