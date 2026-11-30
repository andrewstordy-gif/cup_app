# UI-CARD-CONSISTENCY-002 — Stage1 persistent Legacy core note boxes

- **Status:** Independent software review PASS,30 November2026; protected integration and owner Stage1 appearance checkpoint pending. Andrew explicitly chose CVA styling as the shared reference and requested small stages with an owner check after each. This supersedes the audit's Legacy-reference recommendation.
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

### Release preparation

- Durable independent PASS **d55b6fe96475cbb903f5c4e783794b525596f73a** covers finalsource **bf73ac398d4674f5c3ce1a53d88423a4ffe106da**/authordocs3d7d7c6; task clean/yielded, conditional PM go fulfilled. Fresh main **dea72c9a12226575f878d7b81f122fcd0411e36e** unchanged. Release Manager owns only scoped changelog/task edits, no source/probe/guide changes.
- Proportionate prospective/exactpost gates: existing Legacy+CVA probes plus explicit candidate iOS JS bundle. No unrelated DB/NFC/native/data/device/server actions. Actual owner empty+populated appearance check remains prerequisite for later consistency stages; approved CVA visual direction retained.

### Prospective validation / integration approval

- Isolated prospective **1636d35271bc6e575ca09b388ad223a01f6361e6** validated before main changed against freshly fetched main **dea72c9a12226575f878d7b81f122fcd0411e36e**, an ancestor. Candidate/prospective merge tree both **621db665a13a0c4cf46323a8e1de735a786d0b4f**, no conflict/material source change.
- Existing Legacy+CVA actual-component probes **both PASS** with verified Node22; explicit candidate-relative iOS JS bundle **PASS**, SHA256 **b187d969b6c1c5ab160b01b36ce9d566e4deffdf43e8d22e31b1b91de8348753**, matches independently reviewed source. Clean checkout/diffcheck PASS. Ignored logs/results/bundle under prospective output/ui-card-consistency-002-release.
- Software integration approval **PASS** after independentd55b6fe/no findings and exact scoped gates. DoD **PASS** software acceptance/meaningful updated tests/current relevant regressions/JSbundle, actual-source browser UX/accessibility review with limits, no unrelated changes, bounded guide, independent read/lifecycle/privacy review, clean history/handoffs/changelog. **N/A** native/radio/storage/schema/network/security-architecture changes and broader SQLite/NFC suites because no new reads/flow or such changes. Actual owner appearance/VoiceOver remains unverified and later-stage prerequisite; no pilot claim. Final task-only approval evidence must preserve source/tests/guide/changelog; protected exacthead/currentbase and exactpost gates remain mandatory.

Implementation complete at source bf73ac398d4674f5c3ce1a53d88423a4ffe106da; independent review and integration pending.

### Author handoff

- Task3c82277 preceded implementation. Only LegacySampleCard core NoteSection placeholder wiring changed, plus existing Legacy state regression, bounded guide and this record. Existing styles, all other sections, headers/info/scores, read timing/frequency/effects/snapshot guards, source helper and CVA remain untouched.
- Both Fragrance / Aroma and General notes are now rendered whenever the active Legacy drawer is expanded. Existing committed note text takes precedence. Successful current nonfailed reads with no response/empty/whitespace source fields show No notes saved yet. In-flight reads show Loading saved notes…; failed or unavailable/missing reader context shows Saved notes unavailable. Existing assessment error/retry block remains unchanged.
- Tokenization receives only actual nonempty committed note text; empty/loading/unavailable placeholders never become descriptor input. No new reads, writes, inputs, data mutation or source attribution changes. Recovery drafts remain excluded and stale/current context gating remains unchanged.
- Meaningful actual-component tests cover persistent section order, populated behavior, no response/missing/empty/whitespace, loading/failed retry/unavailable contexts, read counts, frozen source bytes/recovery exclusion, collapsed/inactive suppression. Existing canonical/notes/defects/info/measurement/lifecycle regressions remain intact; CVA probe unchanged. No style-mirroring test added.
- Changelog: expanded Legacy cards now keep their two core note summary boxes visible, using truthful empty/loading/unavailable messages without changing note styling or saved data.

### Validation / limitations

Exact source **bf73ac398d4674f5c3ce1a53d88423a4ffe106da**, clean while checked. Runtime Node22.14.0 at ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node (existing official verified validation tooling). All commands exited0:

- `node scripts/legacy-sample-card-check.js`: PASS actual populated/empty/missing/whitespace/loading/error/retry/unavailable/collapse/inactive/current-context notes, immutable saved/recovery data, one read per requested snapshot and all existing descriptor/defect/canonical/info/score geometry/lifecycle checks.
- `node scripts/cva-sample-card-check.js`: PASS unchanged actual CVA/default ScoreRow/header/info/spacing/geometry regressions.
- `git diff --check`: PASS.
- Explicit candidate-source iOS JS bundle: PASS773modules/4assets. Command `node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/card-consistency-entry.js --platform ios --bundle-output output/ui-card-consistency-002-ios/main.jsbundle --assets-dest output/ui-card-consistency-002-ios --dev false`. Ignored validation entry imports registerRootComponent from expo and App from ../App, then registers App, ensuring candidate App/src rather than main AppEntry behind shared dependencies. Bundle SHA256 **b187d969b6c1c5ab160b01b36ce9d566e4deffdf43e8d22e31b1b91de8348753**. Validation artifacts ignored; no native/package/config changes.

 Independent320/enlarged empty-versus-filled source review pending. Owner appearance checkpoint remains pending until reported. No phone/VoiceOver/NFC/pilot claim, native build/install/Metro/data operation or future-stage work.

### Author Definition of Done

- Task acceptance/meaningful tests/existing relevant regressions/bundle: PASS author software evidence above; independent source visual review and owner appearance remain separate.
- No unrelated refactoring/product/data changes: PASS; stage1 placeholder presentation only. Guide updated; contract/protocol docs N/A because unchanged.
- UI/accessibility: existing note surfaces and tokens preserved, truthful read states; independent visual review pending. Physical phone/VoiceOver N/A at author software gate, explicitly unverified.
- Security/privacy/reliability: unchanged read contexts/cancellation/inactive suppression exercised; independent read-boundary review pending. New storage/NFC/network/data-loss changes N/A, none made. Broader SQLite/NFC suites N/A by this task's proportionate gates.
- Independent findings, prospective and exactpostmerge gates: pending reviewer/Release Manager, not waived.
- Clean inspectable history/handoff/changelog: PASS source bf73ac3 and evidence-only follow-up; changelog note supplied above, Release Manager owns file. Future stages stop until owner feedback as required.


### Independent review —30 November2026

**Reviewer:** /root/legacy_card_review, separate instance from author. **Software PASS** for code, scoped QA, UX and read-boundary review at runtime **bf73ac398d4674f5c3ce1a53d88423a4ffe106da**. Author evidence **3d7d7c6** is task-documentation-only; tree clean before this review. No unresolved findings within Stage1 scope.

- Independently ran existing Legacy and CVA actual-component probes on exact bf73ac3: **both PASS**. Legacy additions cover successful no-response/empty/whitespace fields, in-flight loading, failed unavailable state, retry, unavailable read context, placeholder descriptor exclusion, immutability/no extra reads and collapsed/inactive suppression. Existing populated notes/pills, canonical result, context/cancellation, info and score geometry assertions remain. CVA unchanged. No broader DB/NFC suite or new style-only tests run because repository/flow behavior is unchanged.
- Source changes only persistent Fragrance / Aroma and General NoteSection rendering plus actual-note-versus-placeholder wiring. Successful current saved read establishes `No notes saved yet.`; loading says `Loading saved notes…`; failed/missing current saved context says `Saved notes unavailable.`. Existing error/retry block remains. Placeholder strings never enter the flavour tokenizer. Populated source text/pills, recoveryDraft exclusion, neutral source attribution and optional roast/defect sections remain intact. No input/store writes, reads/effects/fetch-frequency changes or latency fix.
- Styles are unchanged: Stage1 deliberately retains current Legacy typography/surfaces/padding/radii, as well as headers/controls/scores/info. This does not implement later CVA-reference visual alignment. Existing render-time context guards prevent old notes/pills from being displayed while a new read is pending; cancelled/late replies and inactive/collapsed states remain covered by the existing component tests plus new state assertions.
- Independent actual LegacySampleCard/helper/shared-pill source inspected in expanded empty and populated cases at320pt and2× text. Both supported note headings/boxes remain visible when empty; neutral placeholders wrap without clipping, no coloured placeholder pills appear, populated notes/pills keep their source and layout. Artifacts/renderer under ignored `output/ui-card-consistency-002-review/`, including `legacy-core-notes-320-empty.png`, `legacy-core-notes-320-filled.png` and corresponding large variants. Browser adapters use React Native Web/SSR, injected successful committed snapshot, existing macOS font-metric fixtures, synthetic width/fontScale and enlarged Text emulation; icon leaves are textual stand-ins and Pressables use styled noninteractive divs for browser-only rendering. These are note-layout checks, not native interaction/font/VoiceOver/NFC certification. Loading/error/retry truthfulness is independently tested through actual component hooks, not claimed from static screenshots.
- Independently verified final explicit-source bundle SHA256 **b187d969b6c1c5ab160b01b36ce9d566e4deffdf43e8d22e31b1b91de8348753**, matching author773-module/four-asset export. No duplicate bundle/native build. `git diff --check` PASS; only assigned card/probe/guide/task files changed. Scoring/contracts, CVA, shared styles, data/access/security architecture, native install/signing and persistence/NFC gates N/A with no changes in those areas. No pilot claim.

**Yield:** Task record yielded to Release Manager after this documentation commit. Required current-main prospective validation, protected exact-head PR process and exact postmerge two-probe/bundle gates remain mandatory. After normal-main Metro refresh, Andrew must check an empty Legacy card then a populated one. **Stop later consistency stages until this actual owner appearance checkpoint**, preserving his CVA-style direction; no subsequent visual/CVA cache/performance implementation is authorized by this review. TF-LEG-006 remains deferred.
