# PERF-SESSIONS-READS-001 — Remove duplicate Sessions-list setup presentation read

- Status: Owner-authorized Stage2, initial record before implementation, 2 December2026.
- Owner: Andrew asks to reduce duplicate session reads, keep change small for phone testing before any further stage.
- Base: verified clean normal main/origin24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6, Stage1 immutable digest cache retained. Reconcile fresh origin before work/release.
- Authority: PRODUCT_SPEC6.8.1/6.8.2, FR-001/011/013/014/035/036 (per-session role, privacy and saved lifecycle); RELEASE_1_ARCHITECTURE_DATA_CONTRACT2.2. UI_STYLE_GUIDE quiet rows unchanged. PERF-DATA-001 diagnosis and PERF-FORM-CACHE-001 measurements are evidence, not product policy.
- Objective: Eliminate only the second full presentation read currently hidden behind `getSessionSetupAccess` for each Sessions-list row. Use the already validated same-row presentation's purpose-independent `tasting.canManageSetup` boolean for the list affordance, subject to independent proof that purpose/identity/privacy/authorization semantics remain correct.
- Implementation author: legacy_form_clean_author, isolated `codex/perf-sessions-reads-001` / `output/worktrees/perf-sessions-reads-001` from clean current main. PM coordinates; independent different-agent architecture/security/privacy/QA review and controlled release required.
- Owned scope: `src/features/cupping/screens/CuppingSessionScreen.js`, directly relevant actual-source Sessions-list regression probe(s) in scripts, this task. Existing ignored profiling harness may compare baseline/candidate with preserved artifacts. No repository API or schema changes.
- Non-scope: `sessionRepository.js`, `localDatabase.js`, profile store, form cache/manifests/scoring/pins, sample-status read optimization, Session Details or assessment screens, Save/ack/revision/recovery queue, NFC/firmware, new shared cache/API/dependency, visual redesign, private phone databases/reset/export. Do not combine a second optimization into this stage.
- Risk: Small UI caller change affects permission affordance; mandatory independent privacy/architecture/QA checks. No caller cache across rows/loads/actors. No relaxation of authoritative per-action stored-profile/role/context checks.

## Acceptance

1. One validated `getLocalTastingPresentation(row.id,{purpose:'tasting'})` per list row remains, plus existing sample-status read. Remove only redundant setup presentation call/import. `canManageSetup` must be explicit validated true or deny; do not guess from status, creator flags, NDEF or presence of saved responses.
2. Prove `canManageSetup` is purpose-independent in current authoritative presentation logic; keep tasting-purpose identity projection, sample counts/status/order/title/form/date/upload labels exactly as before for stable valid inputs. Never substitute setup-purpose coffee identity into list projections.
3. Existing setup/deletion/NFC/data action APIs still independently revalidate actor/role/context; list affordance does not grant authority. Actual-source tests cover creator preparation, started/completed/reopened creator, participant, unsupported/historical/unknown profile/pin and missing permission denial. Fresh loads reflect new stored actor/state; cancelled/stale load cannot update current screen. No persistent permission/session result memoization.
4. Compare baseline24f21fd/candidate exact actual Sessions loader with same synthetic fixtures. Row outputs identical; reduced duplicate database/identity/transaction work measured. Saved responses/results unchanged. No phone-speed prediction from Mac timing.
5. Relevant existing Sessions style/count/status/role regression gates plus meaningful actual-source duplicate-read/permission tests and pure form/cache checks pass. Candidate explicit-App iOS JS bundle, independent review, prospective current-main then exact-post release checks required. Production change remains minimal.
6. Deliver only checked main to existing development client at safe saved checkpoint. Owner compares Sessions list loading, checks visible names/counts/status and opens retained BP72.33 before next stage. Session Details delays and Legacy queued recovery remain separate outstanding work. Do not claim all performance solved.

## Handoff / review / release

Pending. Initial record must be committed before source. If presentation reuse cannot preserve the permission/privacy boundary within this one-caller scope, stop that portion and return to PM rather than expanding repository APIs. Author provides changelog intent; PM/Release alone consolidates CHANGELOG. No main/publishing/runtime/phone actions by author/reviewer.

## Author entry

Initial PM scope copied from c175207 before source. Author legacy_form_clean_author; isolated codex/perf-sessions-reads-001 / output/worktrees/perf-sessions-reads-001 from verified clean main24f21fd18fa80b2dd2c70348cf12e6dc003e0fb6. Read per-session role/privacy/lifecycle authority and architecture2.2; no repository/action/API boundary changes allocated. Private list affordance reuse only, subject to independent purpose audit and final review.
