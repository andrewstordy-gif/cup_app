# FORM-SQUARE-MILE-006 — Stage2A independent storage source QA

- Exact candidate: `a1d29eedefaee0f80de509ce4212c8ab250f590d`, `/private/tmp/cup-square-mile-contract`, clean tree.
- Reviewer: `/root/square_mile_preview_review`; implementation author: `/root/square_mile_preview_author`.
- Date: 4 December 2026.
- Verdict: **PASS for bounded Stage2A implementation/source QA. No actionable findings.** Separate architecture/security review remains independently owned by readiness. Reviewer authored the preceding storage design, which readiness reviewed independently; this record reviews the different author's actual implementation and does not self-approve that design.

## Hold — session ID compatibility finding

The verdict above is historical and **not current approval**. Integration preparation discovered that candidate a1d29ee incorrectly requires sessionId to match a UUID, while actual sample-code profile sessions use a 14-character session identifier. Its storage fixture used a UUID session identifier and masked this interoperability defect. Stage2A is HOLD / CHANGES REQUIRED pending corrected exact source and realistic ID fixture, reviewed against the actual cross-module ID contract. No activation or user database was touched.

## Source findings

Read exact five-file diff and adapter in full against the approved contract and Stage2A scope. Schema v5/user_version9 adds only dedicated custom revision/recovery tables and current index. Historical v1–4 DDL/hash recognition remains explicit, including preserved v4 fingerprint. Recognition validates complete bundled schema fingerprint, marker and user_version before writes; unknown/tampered shapes fail closed. v4 skips the older direct-reassignment rebuild. Earlier versions follow their established upgrades before the custom addition; each step validates the expected schema. Existing bootstrap exclusive transaction covers DDL, marker and version changes; fresh creation uses the same exact new schema. No best-effort runtime schema repair/reset was added.

Dedicated committed source stores canonical raw response, recorded descriptors, exact pin/count, actor, revision, completion/result and timestamp. Partial valid null-Overall responses remain incomplete with null result; final result is recomputed/checked from manual Overall. Default zero/null/blank input creates no initial response/recovery/ownership; intentional clearing after a prior revision preserves committed completion history. Optional absent/null comments are safe in the meaningful-input predicate without raw-source rewriting. Reads reject invalid source/result/descriptors/ownership rather than coerce them into SCA values. Recorded descriptors are read from their committed revision without future re-extraction.

Adapter scope requires explicit trusted registry/authorize capability, valid session/sample/actor IDs, canonical matching context token/removal generation/binding. Context independently joins correct session/sample, verifies f3/pin/mode/count, and rejects foreign streams/source. Input is captured before first await. Save/recovery/discard compare expected source revision, pin, count, fingerprint, tasting context, removal generation and exact recovery token/revision. Late authorization is rechecked before returning payload and before/after writes; caller must supply the owning exclusive transaction so late failures roll back. Adapter intentionally owns no transaction, participant/progress/completion/reopen orchestration or UI authority. Those remain later repository integration gates.

Recovery is actor-specific, separately revisioned, bound to current source/context/fingerprint, and excluded from committed results. Stale ineligible recovery returns no response; guarded exact-row deletion cannot remove a newer draft. No default registry, selector, NFC reader/writer, repository lifecycle, navigation or form routing activation is present. Historical CVA/Legacy source tables and form definitions are unchanged.

## Independently executed exact-candidate evidence

Using `/Users/andrewstordy/.nvm/versions/node/v22.13.1/bin/node`:

- `scripts/custom-square-mile-storage-check.js`: PASS on real isolated SQLite. Exact recognized v1/v2/v3/v4→v5/user9, rollback and tamper rejection, historical session/sample/CVA/Legacy raw bytes preserved, partial/final/default source, recorded descriptors, CAS dimensions, ownership, recovery clearing/stale isolation, post-write authority/context failure rollback and frozen input.
- `scripts/integrated-bootstrap-check.js`: PASS fresh/on-disk/reopen boundary, whole-schema/constraint/marker rejection, atomic retry and concurrent initialization; old/unrelated storage untouched.
- `scripts/custom-square-mile-contract-check.js`: PASS strict custom contract and held default activation.
- `scripts/form-contract-check.js`: PASS239 checks.
- `scripts/cva-response-contract-check.js`: PASS historical hashes/successor semantics.
- `scripts/form-manifest-cache-check.js`: PASS immutable/default registry/cache safeguards.
- Exact diff whitespace PASS; clean source worktree.

This does not verify a production repository caller, actor-aware aggregate/completion/reopen/removal integration, full app bundle, migration on a user's database, physical NFC, keyboard, offline phone retention, live sharing or TestFlight. The internal transaction/capability contract must be preserved and independently reviewed in the later wrapper; f3 production exposure remains held until the complete slice passes.

## Corrected ID contract — final disposition

Exact corrected candidate `4ada3e78765cafe3cd401d2566e05207ae4c187c`: **PASS for bounded Stage2A implementation/source QA**, superseding the hold and prior candidate. Read the two-file correction and checked actual cross-module identity generation/validation: `secureIdentifiers.generateSessionReference()` emits fourteen lowercase alphanumeric characters; repository `saveSessionWithSamples` uses `sampleCodeProfile.validSession`, while sample IDs use `generateDomainId()` UUIDs and actor IDs remain UUIDs. Adapter now imports/reuses that actual session predicate, retaining UUID checks only for sample/actor. No broader metadata/form activation occurs through this import; sampleCodeProfile's existing f1/f2 support is unchanged. No dependency cycle or DB-open/radio effect is introduced by that pure module import.

The storage fixture now exercises the real fourteen-character session identifier through its entire migration/source/recovery/authority flow and explicitly rejects a UUID session identifier. Independently reran the full real SQLite storage fixture and integrated bootstrap fixture at exact4ada3e7: both PASS. Correction whitespace PASS, clean tree, exact HEAD verified. Schema hash/DDL and all other reviewed code remain byte-unchanged from prior candidate; preceding contract regression evidence remains applicable to those untouched modules. No new physical or integration claims; all later gates remain as recorded above.
