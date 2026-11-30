# UI-CARD-CONSISTENCY-002 — Stage1 persistent Legacy core note boxes

- **Status:** PM approved before implementation,30 November2026. Andrew explicitly chose CVA styling as the shared reference and requested small stages with an owner check after each. This supersedes the audit's Legacy-reference recommendation.
- **Objective, this stage only:** Expanded active Legacy cards always show Fragrance / Aroma and General notes summary boxes, including when their supported saved fields are empty. Preserve all existing styling until the next checked stage.
- **Authority:** PRODUCT_SPEC §6.6 independent note/form meaning, §6.8 identity/inactive/revision controls; FR-013/014/035. UI_STYLE_GUIDE existing notes/states. UI-CARD-CONSISTENCY-001 source audit and30Nov owner direction. No NDEF/data/scoring contract change.
- **Base/branch/worktree:** verified clean main/origin dea72c9a12226575f878d7b81f122fcd0411e36e; codex/ui-card-consistency-002-empty-legacy; output/worktrees/ui-card-consistency-002.
- **Scope:** src/features/forms/legacy/LegacySampleCard.js; scripts/legacy-sample-card-check.js meaningful empty/loading/error/context assertions; bounded UI_STYLE_GUIDE note-state clarification and this record. No helper/schema changes expected. Release Manager owns CHANGELOG. Other files/shared APIs require PM coordination.
- **Non-scope:** CVA or Legacy typography/colours/radii/padding/defects/headers/scores/info geometry, new input fields, roast-note capture, note-source relabeling, data/repository/scoring/NFC/native/Metro actions by author. TF-LEG-006 delay remains explicitly deferred; do not change fetch frequency/timing/snapshot cancellation under this stage.
- **People/risk:** temporary legacy_card_stage1 author; different independent legacy_card_review code/QA/UX/read-boundary review; legacy_card_release protected integration. Low presentation risk; empty vs unavailable must stay truthful.

## Acceptance criteria

1. Expanded ACTIVE Legacy card retains the Fragrance / Aroma and General notes sections in their existing order for populated, empty and new/unassessed saved responses. Empty supported fields show neutral `No notes saved yet.` inside the existing note surface. These are read-only summaries; do not introduce text inputs or write placeholders to storage.
2. A successful current read establishing no response/empty string may show empty. In-flight read displays a clear loading placeholder; failed/unavailable context must not falsely say no saved notes. Retain current error/retry block and snapshot/context guards. No fetching/loading performance change; differentiate states through presentation only.
3. Populated notes/descriptor pills retain exact existing source/meaning, palette, per-source dedup and text. Placeholder text must never be parsed into flavour pills. No fabricated observations or attribution; no rewriting/migration. General notes remains mixed response.notes, not Flavour-only.
4. Collapsed/inactive cards keep existing suppression. Old saved notes/pills cannot survive sample/status/reader/retry changes; late responses cannot resurrect them. No new reads or effects; existing handlers/permissions untouched.
5. All other layout, typography, score/header/info/defect/roast rendering stays byte/behaviour equivalent except necessary note-placeholder wiring. Existing optional roast/defect sections remain as-is in this deliberately small stage; no general drawer redesign.
6. Existing Legacy actual-component probe updated meaningfully for populated/empty/whitespace/missing-response/loading/error/retry/inactive and stale contexts; existing CVA card probe remains PASS. Exact candidate iOS JS bundle PASS. Independent source/actual-component 320pt/enlarged empty+filled comparison, with browser/native limits. No unrelated suites/mirror-style-only tests.
7. Durable independent PASS and proportionate prospective current-main validation BEFORE protected exact-head PR merge, exactpostmerge checks. Gates: Legacy+CVA card probes and explicit-source bundle. Broader SQLite/NFC checks N/A because no repository/flow changes; repeat only if a new concern justifies them.
8. PM sync normalmain/reload existingMetro37900. Owner inspects empty Legacy first card, then populated card. STOP later stages until this stage's actual owner appearance feedback, as requested. No native reinstall/data operation.

## Staged continuation — approved direction, not simultaneous implementation

1. Current stage: Legacy core note boxes persist with truthful placeholders. Existing Legacy visual style deliberately retained for a clean owner check.
2. After check, separately scoped Legacy visual alignment to CVA: note font15/600, panel surface/padding/radius, relevant section/identity/final-score/card styling. Preserve all existing source-specific notes, defect icons/cup data, independent Cup assessment and provenance; do not remove data merely to imitate older CVA omissions. Each coherent visual increment has its own record/review/owner check.
3. Separately scoped CVA empty-note consistency and saved-detail refresh. First reconcile actual supported visible note sources; preserve all recorded category notes. Current canonical noteGroups omit empty upstream and detailData cache can retain old data. Explicitly assign and test required presentation/context boundaries before changing that stage; do not repair opportunistically now.
4. Remaining shared defect/spacing/control polish only after review of the preceding stage. Dedicated CVA roast notes/schema and deferred Legacy form population latency stay outside this presentation sequence.

## Handoff / review / DoD / release

Pending. Record exact source/tests and required DoD PASS/N/A rationales, empty/unavailable distinctions, independent findings/disposition, changelog note and prospective/PR/main/postmerge evidence. Owner checkpoint is still pending until reported; software checks are not phone/VoiceOver/NFC/pilot certification.
