# PERF-FORM-CACHE-001 — Reuse bundled immutable form digest checks

- Status: Owner-authorized Stage1, initial record before implementation, 2 December2026.
- Owner request: “Please go ahead with the first stage, reducing the repeated form checks. Keep it as a small change so I can test it on my phone before we move on.”
- Base: verified clean main/origin8cdac266be221006e48f5b4095bee1170fded508; reconcile fresh origin before starting/release.
- Authority: PRODUCT_SPEC6.6, FR-028B (exact supported mapping), FR-031/035/039 (durability/revisions unaffected); RELEASE_1_ARCHITECTURE_DATA_CONTRACT2.1; existing immutable manifest/registry/form pins. PERF-DATA-001 author e457f65/review d325c24 diagnose repeated digest work; no device-speed attribution established.
- Objective: Avoid repeatedly canonicalizing/hashing the same already deep-frozen bundled manifest. Reuse only its derived digest within the JS process; continue all per-call caller registry/profile/form/identity checks.
- Scope/owned files: `src/features/forms/contract/index.js`, proportionate contract-cache regression probe in `scripts/` (or focused extension to form-contract-check), this task. Existing ignored PERF-DATA-001 profiler can measure candidate, preserving baseline artifacts. No new dependencies or public cache API.
- Non-scope: sessionRepository/localDatabase/profile/SQL changes; scoring/manifests/registry pins/version/hash changes; caching mutable registry entries, response/session/access/result/context data; Save acknowledgement, actor/revision/privacy checks; Legacy recovery queue; NFC workflows; visual design; guide; phone database/reset/install; production publishing beyond ordinary reviewed merge/development delivery.
- Implementation: temporary author legacy_form_clean_author, isolated `codex/perf-form-cache-001` / `output/worktrees/perf-form-cache-001` from current main. PM owns coordination only. Different independent reviewer covers architecture/QA/security/privacy and focused release agent performs protected integration. No overlap with held NFC feature.
- Risk: Small code surface but shared form-trust boundary; independent architecture/privacy/QA review mandatory. Reject unsupported/ambiguous/tampered current registry and identities exactly as before, including after cache warming. Do not broaden historical support.

## Acceptance

1. Only already deep-frozen, module-owned bundled manifest content has its canonical digest reused. First resolution still computes/verifies the actual bundled content against the selected entry; failed digest calculation never produces a success/default. Cache lifetime is process/module lifetime, not persisted state.
2. Every call still checks profile, integer form enum, registry cardinality and entry key/version/hash, and trusted pinned identity shape/match. Mutable custom registries must reflect edits/duplicates/removals after a successful warm call. No cached success object/identity reused for caller mutation.
3. All current/historical scoring, malformed inputs, exact pins and unsupported mappings retain existing outputs; no form version/hash/manifest changes. Historical CVA branches use the same bounded immutable-digest reuse where appropriate; no cache of response hashes/actor/session tokens.
4. Actual source regression proves reduced bundled digest work across repeated lookups and preserved warm-cache rejection cases (wrong/mutated hash/key/version/profile/form, ambiguous/absent rows, identity mutation, returned identity mutation). Existing pure239 contract gate and relevant routing/read-save integration checks pass; add only meaningful focused cases.
5. Compare unchanged synthetic workload with candidate: report manifest hash counts and total work/timing, exact source/artifact identity; SQL/storage/transaction counts and saved outputs must remain unchanged. Mac results are not phone speedup acceptance.
6. Candidate explicit-App iOS JS bundle, independent review and prospective current-main then exact-post controlled merge checks pass. Development delivery only from checked main. Owner tests loading/list/saved totals and a bounded Save before any next-stage change. No claim that Stage1 solves all latency.

## Handoff / review / release

Pending. Author supplies changelog intent; only PM/Release owns CHANGELOG. No source work before this record is preserved in the isolated task. Root will update normal checkout/Metro only at a safe owner checkpoint; retain saved phone records and no physical tag writes.

## Author entry

Initial PM scope copied from a9726a2 before source. Author legacy_form_clean_author; isolated codex/perf-form-cache-001 at verified clean main8cdac266be221006e48f5b4095bee1170fded508. Only private immutable bundled-manifest digest reuse plus focused probes/task allocated. Independent architecture/privacy/QA reviewer assigned; no production/data/runtime/phone change outside allocation.
