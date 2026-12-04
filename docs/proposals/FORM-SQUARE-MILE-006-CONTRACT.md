# FORM-SQUARE-MILE-006 — Custom - Square Mile contract and integration plan

Status: review candidate, 4 December 2026. This isolated documentation change proposes canonical amendments under Andrew's explicit new-form requirement. No registry, selector, database, response code or NFC write is changed. Production activation remains behind the staged gates below; contract approval is not a claim that the app implements it.

Authority: PRODUCT_SPEC section6.6A/FR-010/FR-028B, NDEF_PROTOCOL section6, RELEASE_1_ARCHITECTURE_DATA_CONTRACT sections2.1/10.1, task FORM-SQUARE-MILE-006. Exact display everywhere: `Custom - Square Mile`. This is the owner's custom workflow, not an official Square Mile/SCA form and not the future generic Purchasing/selection template.

## Proposed immutable identity

| Item | Value |
| --- | --- |
| Protocol profile | `ndef4-r1` (unchanged payload/record shapes) |
| Numeric form value | `3`, first unused positive value after existing1/2 |
| Form key | `custom_square_mile_cupapp` |
| Form version | `1.0.0` |
| Definition | [custom-square-mile-v1.definition.json](custom-square-mile-v1.definition.json) |
| Canonical SHA-256 | `7517750f232fd3bb2f9501d7716dd1398f7eb18c517308174262e2bc59b567ff` |

The proposed f=3 was unused in the audited `005cb03af14d14be73929f1a711b0f10ffacf733` two-entry registry and canonical enum. It is additive, never aliases1/2, and is not assigned by this document alone before canonical review/approval. Numeric choice is an implementation compatibility decision under the approved third-form requirement, not a new user-facing policy question.

Hash is SHA-256 of the JSON definition encoded by the existing `src/features/forms/contract/canonical.js` `canonicalize` function (`cup-form-definition-jcs-v1`), not the pretty-printed file bytes. It was independently cross-checked using Node crypto over the same canonical bytes. The hash is outside the hashed definition. At activation, copy the exact reviewed definition into the bundled manifests and verify this digest; future semantic changes require a new version/hash and explicit compatibility decision, never a read-time upgrade.

## Capture, draft, Save and result meaning

- Response source fields: `indicators` (all six ordered keys), `overall`, `general_comments`. One response per local participant/sample; context cup count1–8 is assignment metadata, never a scoring multiplier.
- New responses initialise all six indicators0, Overallnull and comments empty. Initialisation, opening and serialisation alone do not dirty or mark tasting started. Missing persisted indicator keys are invalid/corrupt evidence, not permission to repair old saved input to zero. Zero is a valid entered/default value and requires no user tap.
- Indicators are integer−1/0/+1; Overall integer1–14 or null while incomplete; comments optional string/absent/null. No unknown/SCA response fields, coercion, quarter-unit score conversion, defect deductions or pass/fail classifier.
- Overall stepper firstminus7/firstplus8 and then±1 bounds1–14; indicators independent. FR-031 uncommitted recovery drafts protect unsaved work without committing state. Separately, explicit partial Save may commit a structurally valid null-Overall response/revision: this is an incomplete committed response, not an uncommitted draft, and it has no final score/completion coverage. Meaningful saved input is non-null Overall OR a non-zero indicator OR nonblank comments; an explicit meaningful partial Save updates started/reopen/revision state atomically under the existing contract. Default zeros alone do not start/complete tasting, and draft storage alone provides no Save acknowledgement, reveal or upload consent. Saved started/ever-completed history never resets when inputs return to defaults.
- A complete valid result projects manual Overall as `exact_score={numerator:overall,denominator:1}`, `display_score=String(overall)`, `adapted=false`, `label="Custom - Square Mile"`, plus exact identity/cup_count and the existing form-aware export envelope. No `score_quarter_points` or Legacy component values. `adapted=false` means cup count has no effect, not official SCA conformance.
- Comments are authoritative; existing deterministic keyword matching supplies recorded descriptor annotations/pills without changing text or score. Save source input, descriptors, revision and projections atomically through the repository contract. Do not add unsupported vocabulary or cloud AI.
- Open and Blind are both supported by the existing product identity policy. Preserve creator preparation exception, account-free participant capture, revision-specific explicit completion/reveal and re-hide after saved edits. No Legacy Open-only limitation is copied to this new form.

## Compatibility and privacy

The existing `ndef4-r1` wire payload carries numericf3 in the same NDEF4 fields (one Text record for NTAG, four ordered records for Smart Cup). No notes, scores, participants, consent or grants go on the tag. No automatic retagging, preview migration, old response conversion or form changes on already pinned responses.

Keep active f1 CVA3.0.0 hash`38d02095523c13def4dc1d29bb25cbeaebb4bcfd1d94ade60ad278642b8b6051` and f2 Legacy4.0.0 hash`977ae56dedaa331920d40f9c62fe77a8ce67b3dac2d19db86a252746a56061bf` unchanged, with all historical definitions/pins/read-only rules. Current two-form clients reject f3 through their registry; untested historical builds require explicit negative compatibility tests. Participants in the trial must run a verified compatible build. Unknown values remain visibly unsupported; no f≠2→CVA or f≠1→Legacy fallback may be used.

Smart Cup firmware must preserve/report numericf3 unchanged under the existing app-owned metadata contract; no new firmware behavior is claimed. Physical NTAG and any intended Smart Cup path require read/write/read-back evidence. An unsupported firmware/client path is blocked rather than silently rewritten.

The normal app has no completed live shared-results service and the website is fixture-only. This form task must not imply automatic upload/dashboard delivery. Existing explicit consent/revision/outbox semantics stay intact; unready live adapters must reject unsupported identities instead of misclassifying them or sending automatically.

## Sequenced integration ownership and gates

PM assigns each source increment before authoring; no parallel edits to these shared files. This proposal owns documentation only.

| Stage | Expected files/interfaces | Required evidence before next gate |
| --- | --- | --- |
| 1. Pure form contract | `src/features/forms/contract/index.js`, new bundled manifest, scoped contract tests | Exact reviewed digest; explicit form-aware validation/scoring tested under an isolated candidate capability; defaults/null/partial/complete cases; immutable f1/f2 and historical tests; unknownf rejects. Replace existing `else Legacy` assumption with explicit dispatch. Keep the default production registry/reader mapping f1/f2-only until stage4: merely adding f3 to the active registry could make an externally written tag reach an unfinished fallback even without a visible selector. No production f3 read/bootstrap, selector or write yet. |
| 2. Repository and local lifecycle | New dedicated custom response store; `src/data/sessionRepository.js`, `integratedSessionSchema.js`, `localTastingState.js`, descriptor/revision adapters | Trusted session pin/revision checks; atomic source/descriptors/result save; incomplete draft recovery; meaningful started predicate; no defaults-triggered state; saved completion/reopen/re-hide; two local participants isolated. No CVA/Legacy row reuse. Schema/storage design reviewed before migration code. |
| 3. Guarded setup/routing/cards | `src/features/cupping/constants/sessionDetails.js`, `src/data/sampleCodeProfile.js`, `src/features/forms/sessionFormRoute.js`, `src/navigation/AppNavigator.js`, SessionDetails/card projection, production custom screen | Exact display label and3-way branches; Open+Blind identity gating; correct form from all trusted contexts; own form summary with six indicators/manualOverall/comments; footer Save/Scan follows existing forms. Preserve original captures/history; no partial selector until entire slice works. |
| 4. NFC and activation | Existing metadata serializer/classifier/assignment/verification flows, immutable offline bootstrap, route conformance tests | f3 survives normalisation/write/read-back; unsupported/mismatch/old-client failures; interruption/reassignment/duplicate scans; no participant data on tag. Only now activate the registry/read/bootstrap capability, complete selectable form and f3 writes together after prospective integration review. Until this gate, f3 remains locally unsupported despite its allocated canonical contract. |
| 5. Review/export compatibility | Form-aware snapshot/projection/CSV allowlists as required by existing interfaces | Preserve same-form typed totals, indicators, notes, revisions and exact identity; no legacy/cva scoring fallback; unknown consumer rejects safely. No new sharing backend under this task. |
| 6. Named-main device acceptance | RM/root controlled release and existing phone client | Physical two-phone correct session/sample/form routing; Save/reopen/rescan/offline retention; independent results; Open+Blind/completion edits; keyboard004 physical acceptance recorded separately. No simulator-only NFC claim. |

No genuine new product scoring question remains: defaults, required Overall, optional comments, sample-level scope, label and Open/Blind application are settled in the canonical task/PM scope. James feedback may motivate a future version, but is not a gate to this owner-approved custom contract. Outstanding implementation decisions (dedicated store/migration shape, immutable snapshot adapter capability, compatible firmware/client evidence) are technical review gates, not invented defaults or requests to repeat UI approval.

## Proposal validation

Documentation and definition only; production source/manifests unchanged. JSON parses, canonical digest equals the independently calculated SHA-256, source f1/f2 definitions/registry and historical pins compare byte-identically to baseline, and `git diff --check` passes. No app bundle, database migration, phone operation, NFC test, upload, website or TestFlight completion is claimed. Exact commit and independent architecture/security/UX/QA dispositions are recorded in FORM-SQUARE-MILE-006 handoff.
