# UI-SCREENSHOTS-001 — Genuine simulator screenshot preparation

- **Status:** PM-approved initial scope, committed before support work, 1 December 2026.
- **Objective:** Prepare actual Cup native simulator client from named main and enable five genuine UI captures (session preparation, scan entry, CVA tasting, notes, results). Owner rejected invented HTML screens and explicitly requested simulator use.
- **Authority:** PRODUCT_SPEC §6.6/6.8; operating-model named-main test builds and explicit physical-evidence limits; UI_STYLE_GUIDE. This is screenshot preparation, not new app functionality.
- **Base:** clean named main/origin b3337a10005177560c74b7f189cc27de945ac8bf.
- **Branch/worktree:** codex/ui-screenshots-001; output/worktrees/ui-screenshots-001.
- **Author:** simulator_screenshots temporary agent; PM coordinates live UI captures/review.
- **Scope/files:** this record and ignored output containing build logs, simulator client, screenshot artifacts and optional deterministic display-fixture scripts. App source/config/native dependencies and production contracts remain unchanged.
- **Non-scope:** Production source/schema/scoring/manifest/NFC edits, any phone data or install, owner-data copying, main/Metro actions, push/merge, fabricated physical NFC success. No private database reuse.
- **Dependencies:** Xcode simulator runtime/tool access and existing Pods. Ongoing UI-CVA-APPEARANCE-002 is separate; it may enter screenshots only after protected main integration, never arbitrary-branch user-test serving.
- **Risk:** Low isolated simulator/build work; realistic UI depends on display fixtures whose provenance must remain explicit.

## Acceptance

1. Actual native client built from identifiable named main with simulator SDK and code signing disabled, without production changes.
2. Task-owned simulator contains client, leaving owner devices/data and existing running simulator contents untouched.
3. Any fixture data seeded only in task-owned simulator; describe plan to PM before writing fixture data. Seeded states are display fixtures, not proof of scan/assignment/verification behavior.
4. Actual UI screenshot artifacts captured via simulator, not invented design elements; report exact build/JS source and limitations.
5. No physical NFC, native-device acceptance, TestFlight or full release claim from this work.

## Validation and handoff

Initial record first. Build/install/runtime provenance and logs follow. Production unit/merge gates N/A: no production implementation. Final screenshot visual review and source fidelity by PM remain required. Physical NFC and actual-phone evidence explicitly unverified. No changelog entry warranted for output-only preparation.
