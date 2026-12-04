# Cup App Release 1 Architecture and Data Contract

**Status:** Proposed canonical technical contract for Release 1 implementation

**Version:** 1.2

**Date:** 18 October 2026

**Scope:** Domain model, local-first persistence, synchronisation, blind-data isolation, fresh production-schema cutover, and provider reachability

## 1. Authority and purpose

This document is normative for the Release 1 architecture and data boundaries described below. It is subordinate to [`PRODUCT_SPEC.md`](PRODUCT_SPEC.md) and must be read with [`NDEF_PROTOCOL.md`](NDEF_PROTOCOL.md). If these documents disagree, the Product Specification wins; the NDEF protocol controls physical tag encoding within its domain.

The current SQLite schema, source code, tests, [`DATABASE_SCHEMA.md`](DATABASE_SCHEMA.md), and `README.md` are implementation evidence only. They do not override this contract.

This contract deliberately does not select a database, cloud provider, authentication vendor, billing provider, or hosting platform. It defines observable behavior and boundaries that any implementation must satisfy.

Normative words **MUST**, **MUST NOT**, **SHOULD**, and **MAY** have their usual requirements meaning.

## 2. Release boundary and unresolved policy

Release 1 is a local-first NFC-tag product. It MUST work without Smart Cup telemetry, a brew timer, sensory note timing, sensor services, or AI-generated descriptors. Future fields for those capabilities may be additive, but Release 1 code MUST NOT fabricate sensor or timing data.

The following remain parameters or unresolved decisions, not values chosen by this contract:

- account-free participant access expiry after session completion;
- service-side participant access/reopening duration (not a restriction on the approved installation-local edit/reopen flow);
- host session-reopen grace period;
- retention and deletion periods;
- paid-plan, trial, and pilot-entitlement details;
- PDF delivery method and stable export schema;
- supported launch tags and tag write-protection policy;
- exact configurable fields for subsequent-release Quick QC and Purchasing/selection;
- descriptor-vocabulary policy.

Unresolved duration values do not permit an indefinite or missing production policy. Before pilot/production use, an authorised policy configuration MUST supply finite participant-grant expiry, retention, deletion-processing, backup-expiry, audit-retention, and revocation-propagation values. If a required value is absent, invalid, infinite, or outside an approved safety bound, the affected grant issuance, new session/data creation, or deletion workflow fails closed. This contract does not choose the values.

### 2.1 Approved Release 1 form mappings

FR-028B is resolved for three Release 1 forms: `NDEF4.f=1` means SCA CVA, `NDEF4.f=2` means SCA Legacy — Specialty Coffee Association Arabica Cupping Form (2004–2023), and the additive `NDEF4.f=3` means `Custom - Square Mile` (PRODUCT_SPEC section 6.6A). These are the only assigned Release 1 values. Generic Quick QC and Purchasing/selection remain subsequent-release concepts with no assigned or reserved values. Implementations MUST reject an unknown or locally unsupported `f` visibly and MUST NOT guess, alias another form, or invent a production value for a future form.

The f=3 immutable identity is `custom_square_mile_cupapp` / `1.0.0` / `7517750f232fd3bb2f9501d7716dd1398f7eb18c517308174262e2bc59b567ff` under profile `ndef4-r1`. Definition/activation plan: [FORM-SQUARE-MILE-006](proposals/FORM-SQUARE-MILE-006-CONTRACT.md). Its six default-zero indicators and optional comments do not calculate Overall or mark an untouched response started; null Overall is incomplete. Final result is manual integer Overall1–14, represented as exact fraction Overall/1 and an integer display string, never quarter-point CVA units or Legacy components. `adapted=false` means cup count does not alter this custom score; it does not assert SCA conformance. Descriptor annotations remain derived from authoritative comments and have no score effect.

Open/Blind identity policy, independently trusted session/form pins, local participant ownership, durable draft/explicit-save/completion distinctions, revisions and consented immutable sharing apply unchanged to this sample-level form. Opening/default materialisation is non-mutating for tasting started/dirty/completed state. Missing/corrupt saved indicators are rejected, never repaired to zero at read time. No default-zero response can satisfy completion without a valid saved Overall. New storage/projections must be form-aware and must not send f=3 through a CVA/Legacy fallback; live sharing/export adapters must reject unsupported identities rather than misclassify them. This amendment does not implement the missing live sharing service or authorize automatic uploads.

For this mapping, Release 1 SCA CVA is the Affective Assessment only. CVA Descriptive, Physical, and Extrinsic assessments are not additional Release 1 forms. The SCA Legacy form has its own versioned field and scoring meaning; its marked quality scales, cup-by-cup checks, and defect deductions must not be represented by the CVA Affective input contract.

### 2.2 Approved installation-local ownership and screen-state stage

The Product Owner-approved local-profile stage precedes authenticated commercial/service ownership. A cryptographically random persistent non-user-editable local profile ID is initialized independently of Profile form completion. Display fields do not change it. New local sessions record immutable creator provenance inside the data-writing boundary. Setup mutations derive the current actor from stored identity and require an ownership match; NFC data, route flags, supplied IDs and editable organisation labels are not grants. A profile can create one session and participate in another. Foreign/unknown ownership, damaged identity and old records fail closed for setup; no migration automatically claims them. Installation-local ownership is not authenticated identity, tamper/cloning protection, an organisation membership, entitlement or service credential. Later account linking requires explicit verified migration. Existing production encryption, grants, tenant isolation, provider and pilot gates remain mandatory.

The canonical mobile screen/state policy is PRODUCT_SPEC section 6.8. Implementations MUST keep these concepts separate:

- durable **has-ever-started** history, which prevents blind preparation visibility returning through stale status or score clearing;
- durable **has-ever-completed** history, which permanently locks creator setup under this approved flow;
- current saved tasting revision plus active local sample membership/coverage;
- explicit completion/reveal of that exact current revision/coverage;
- temporary creator setup DRAFT with the progress state to restore after verified Save;
- independent immutable consented upload snapshots, transport states and acknowledgements.

The installed-app DRAFT/PENDING/IN PROGRESS/COMPLETE labels MUST NOT overwrite or be inferred as service host-global lifecycle transitions. Opening/typing alone does not change committed progress. Explicitly saving changed scores/notes, or participant additions/removals, invalidates current completion/reveal and current-version upload success atomically. Reading a completed form or discarding unsaved edits leaves committed completion intact. Creator additions/removals before first completion remain permitted after tasting starts, with metadata locks and physical consistency; after first completion, tasting may reopen but setup stays locked.

Participant membership is a local roster of scanned samples, not an inferred host roster. Preserve assigned sample positions. Local removal deletes that participant's sample/results only and cannot write a tag or change another copy. Last-sample removal preserves visible IN PROGRESS and forbids empty completion. The reviewed prototype's one response stream per sample is not private multi-taster storage; its explicit attribution compatibility action cannot silently claim historical/foreign data or bypass historical read-only evidence. Preserve old values, form definitions, provenance and scoring meaning; no reset or silent completion/reveal/recalculation migration.

## 3. Architectural boundaries and ownership

Release 1 has four logical boundaries. They may be deployed together or separately, but MUST communicate through explicit contracts.

| Boundary | Responsibilities | Data authority |
| --- | --- | --- |
| Installed mobile app | Host setup, offline session package, cup resolution, participant identity, local capture, completion, consent, durable outbox | Authoritative working copy for unshared participant results and offline host changes |
| NFC adapter | Read, classify, encode, write, and verify canonical NDEF; expose no product-policy defaults | Physical tag payload only; never response data |
| Ingestion/service boundary | Validate session-scoped access, accept idempotent share snapshots, isolate tenants and blind data, return durable acknowledgements | Authoritative accepted copy of explicitly shared results |
| Host portal | Display only accepted shared results, aggregates, history, search, exclusion state, and exports | Read model derived from accepted service-side records |

Provider SDK objects MUST NOT cross the domain boundary. Domain services depend on the provider-neutral ports in section 12.

### 3.1 Ownership rules

- An unshared participant response belongs to the participant's local app. The host service and portal MUST NOT infer, enumerate, or represent that private response.
- Pressing **Share results** creates consent for one immutable share snapshot. It does not grant continuous synchronisation of later edits.
- Each later share of changed results requires a new explicit participant action and a new share operation.
- A service acknowledgement makes the accepted snapshot authoritative for portal reporting. The local source remains available for recovery and audit until retention policy permits deletion.
- Exclusion from aggregates never deletes the accepted raw response.
- An NFC tag owns only the protocol payload. It MUST NOT contain participant identity, response data, notes, scores, defects, or share state.

## 4. Identifiers and clocks

### 4.1 Domain identifiers

Except for the protocol-constrained session reference, every new domain identifier MUST be generated locally as a cryptographically random 128-bit identifier and serialized as a lowercase UUID. Generation MUST work offline. A collision MUST fail closed and generate a new identifier; it MUST NOT overwrite an existing record.

The following identifiers are immutable:

- `organisation_id`
- `user_id`
- `participant_id`
- `session_id`
- `sample_id`
- `cup_id`
- `cup_assignment_id`
- `response_id`
- `event_id`
- `share_operation_id`
- `share_attempt_id`
- `audit_event_id`

`public_session_ref` is distinct from `session_id`. It is the NDEF/session-join reference and MUST obey the current NDEF protocol: 14 lowercase alphanumeric characters for newly generated sessions. It MUST be generated with a cryptographically secure random source. `Math.random` or a timestamp is not acceptable. `NO-SESSION` is a protocol sentinel and MUST NOT be used as a domain `session_id`.

Before lookup or storage, a `public_session_ref` is normalized by trimming surrounding ASCII whitespace and converting ASCII letters to lowercase, then validated against exactly `[a-z0-9]{14}`. Internal whitespace, non-ASCII lookalikes, and every other length or character are rejected. `NO-SESSION` is recognized case-insensitively before normal validation and is never stored as a Session reference. The service MUST enforce global uniqueness on the normalized value because join artifacts do not require an organisation identifier. Local stores MUST enforce one normalized reference to one local Session or explicit reconciliation alias. Generation retries on a local or service collision; an imported reference that identifies two authoritative Sessions is quarantined and neither Session is guessed.

Physical NFC identifiers are normalized identifiers, not credentials. The NFC adapter MUST expose identifier source and raw value rather than a provider-formatted display string:

- a hardware tag UID is canonicalized from its bytes as `tag-uid:` followed by uninterrupted lowercase hexadecimal with two digits per byte;
- when hardware bytes are unavailable and the canonical protocol supplies a Smart Cup identifier in NDEF2 `u`, it is canonicalized as `smart-cup:` followed by the trimmed lowercase ASCII protocol value; an RFC 4122 UUID value also has braces removed and hyphens restored to canonical `8-4-4-4-12` form, while another protocol value must match `[a-z0-9][a-z0-9._:-]{0,127}` or be rejected;
- separators, case, and surrounding whitespace in provider tag-UID strings are removed only while decoding to bytes; an odd-length, non-hexadecimal, empty, or otherwise ambiguous UID is rejected rather than repaired;
- a value from one identifier source MUST NOT be compared as if it came from the other source.

When both a hardware UID and NDEF2 `u` are available, the hardware UID is the Cup lookup key and the protocol value is a separately unique alias to the same Cup. Conflicting aliases return `unknown`; the resolver MUST NOT switch identity sources opportunistically. The canonical pair `(identifier_kind, nfc_identifier)` is unique within an Organisation's Cup registry and within every offline Session package. The service MUST also quarantine simultaneous active ownership by different Organisations rather than silently linking tenants. A resolver encountering multiple Cup or Assignment rows for one canonical identifier returns `unknown` with a duplicate-identity error; it MUST NOT select by recency. The system MUST NOT use a raw or canonical NFC identifier as an authentication secret.

### 4.2 Idempotency identifiers

- Each tasting mutation has one `event_id`, generated before the durable local transaction.
- Each explicit press of **Share results** has one `share_operation_id`, generated before enqueue.
- Network retries for the same consented snapshot reuse that `share_operation_id`.
- Each transport attempt has a distinct `share_attempt_id` and references its `share_operation_id`.
- Server-side uniqueness MUST include tenant/session scope and `share_operation_id`. Event ingestion MUST also enforce uniqueness by `event_id` within the response/session scope.
- Receiving the same identifier and same canonical payload is a successful duplicate. Receiving the same identifier with different content is a conflict and MUST be quarantined rather than overwritten.

### 4.3 Time and ordering

All records carry `created_at` and, where mutable, `updated_at` in UTC ISO-8601 form. Device timestamps are evidence, not trusted global ordering. Each locally authored response stream MUST also carry a monotonically increasing `local_revision`. Synchronisation ordering uses revisions and identifiers, not wall-clock last-write-wins.

## 5. Canonical Release 1 entities

Fields listed as policy parameters may be null in design/import state until the Product Owner approves a value. Unknown data MUST remain unknown rather than receiving a misleading default. Section 2's mandatory finite safety policies are nevertheless preconditions for the affected production operation; null never authorises a non-expiring grant, indefinite retention, or an unbounded deletion/revocation delay.

Session, Sample, Cup, and Cup Assignment records that can originate from a cold NFC join are discriminated unions:

- `authority_state = authoritative` uses the full canonical shape and all authoritative ownership/actor fields described below;
- `authority_state = provisional` uses the explicit restricted shapes in section 5.12; unavailable authority fields are SQL/JSON `null` or absent exactly as that shape specifies, never placeholder UUIDs, sentinel Organisations, copied participant IDs, or inferred host identities.

Only authoritative entities may enter host/service-authoritative queries, tenant-scoped portal projections, exports, aggregate reporting, or assignment-readiness decisions. Participant-local projections may follow provisional references solely under the restricted access contract in section 10.1.

### 5.1 Organisation

Required fields:

- `organisation_id`, `name`, `timezone`, `default_units`
- `retention_policy_ref` (nullable only in design/import state pending policy; production Session creation is blocked until it resolves to an approved finite policy)
- `created_at`, `updated_at`

The organisation is the tenant boundary for host-managed sessions, accepted shared results, exports, and audit events. Every service-side query MUST be constrained by `organisation_id` derived from authorised context, not a client-supplied filter alone.

### 5.2 Host/User

Required fields:

- `user_id`, `display_name`, `authentication_subject`
- organisation memberships with `organisation_id` and role
- cached entitlement assertion with issuer, issued time, expiry/grace parameters, and last verification time

Authentication identity and membership are separate. Entitlement failure MUST NOT interrupt an active offline session or hide existing records. The commercial values remain outside this contract.

### 5.3 Account-Free Participant

Required fields:

- `participant_id`, `session_id`, `display_name`
- `local_device_scope_id`
- `access_grant_ref` (null only for `provisional_local`; otherwise references the authoritative grant in section 10.3)
- `privacy_notice_version`, `privacy_accepted_at`
- `completion_state`, `completed_at`
- `identity_projection_state`: `hidden` or `revealed_after_completion`, and `identity_revealed_at` when revealed
- `participant_revision`, a monotonically increasing session-local aggregate revision
- `access_expires_at` (null only for `provisional_local`; every authoritative grant supplies a finite policy-derived value)
- `created_at`, `updated_at`

A participant aggregate belongs to exactly one session; a persistent local profile may have different roles in other sessions. Access grants remain session-scoped. In a blind local tasting, explicit completion atomically validates current saved results and local membership coverage, records completion/reveal evidence and sets `revealed_after_completion`. That projection is revision-specific, not monotonic: saved actual score/note edits or participant sample additions/removals atomically reopen and set it back to `hidden`. Durable started/ever-completed history remains. These transactions work offline and create no share consent or network work. Already-seen information cannot be made secret again by re-hiding.

### 5.4 Session

Required fields:

- `authority_state = authoritative`
- `session_id`, `public_session_ref`, non-null `organisation_id`, non-null `host_user_id`
- `name`, `session_type`
- `form_key`, `form_version`
- `identity_mode`: `blind` or `open`
- `status`: `draft`, `prepared`, `live`, `completed`, `reopened`, or `archived`
- `started_at`, `completed_at`, `reopened_at`, `archived_at` as applicable
- `reopen_until` (nullable pending policy)
- `contract_version`, `created_at`, `updated_at`

`form_key`, `form_version`, and `identity_mode` are session-level values. They MUST NOT vary by sample or participant. Once written to assigned cups, session name/type/form and coffee name/process are locked; changing assigned data requires physical removal/reassignment under PRODUCT_SPEC section 6.8. Independently, once any Response exists, its pinned form key/version/definition hash and scoring meaning remain immutable, including manual/no-tag capture; physical removal is not permission to reinterpret old responses. A participant never selects or alters setup.

Permitted lifecycle transitions are:

```text
draft -> prepared -> live -> completed -> reopened -> completed -> archived
  |         |         |          |                         |
  +---------+---------+----------+-------------------------+-> archived
```

This is the **service host-global lifecycle**, not the mobile local-tasting state machine in section 2.2. Host-global complete/reopen/archive commands remain authorised/audited and follow the approved service grace/access policy. Mobile Complete Session completes only that taster's current saved local revision/coverage; saved tasting changes reopen locally without closing/reopening other phones or fabricating a service Audit Event. No participant result automatically closes the service session.

### 5.5 Sample

Required fields:

- `authority_state = authoritative`
- `sample_id`, `session_id`, `position`
- at least one of `display_name` or `sample_code`
- `blind_code`
- optional Release 1 metadata: `external_reference`, `supplier`, `origin`, `process`, `lot`, `roast_reference`, `sample_stage`, `notes`
- `created_at`, `updated_at`

A Sample is the coffee being evaluated. It is not a cup and MUST NOT store a physical NFC identifier. `blind_code` is the neutral participant-facing identity before completion. Protected metadata remains in host-authorised storage and may also be retained encrypted in participant-local storage when read from NDEF4, but participant-facing projections MUST withhold it until that participant completes.

### 5.6 Cup

Required fields:

- `authority_state = authoritative`
- `cup_id`, non-null `organisation_id`
- `nfc_identifier`, `device_type`, `capabilities`
- optional `internal_label`, `model`, `hardware_version`, `firmware_version`
- `status`, `tag_write_status`, `last_written_at`, `last_verified_at`
- `created_at`, `updated_at`

A Cup is reusable across sessions. `nfc_identifier` is immutable unless an audited replacement operation explicitly creates or links a replacement cup. Release 1 requires an `ntag` capability without sensor assumptions. Smart Cup capabilities are additive Release 2 data.

### 5.7 Cup Assignment

Required fields:

- `authority_state = authoritative`
- `cup_assignment_id`, `session_id`, `sample_id`, `cup_id`
- non-null `assigned_by_user_id`, `assigned_at`
- `lifecycle_state`, `replaces_assignment_id`, `ended_at`
- `tag_payload_version`, `intended_payload_hash`, `tag_write_status`, `tag_verified_at`
- last write/verification error and recovery timestamps where applicable

One Sample may have many Cup Assignments. A Cup MUST have at most one `active` assignment in a session. The implementation MUST enforce a uniqueness invariant equivalent to `(session_id, cup_id) WHERE lifecycle_state = 'active'` and MUST reject duplicates with a corrective error.

Database state and a physical NFC write cannot share one transaction. Reassignment therefore uses the following durable state machine:

```text
staged -> writing -> written_unverified -> verified_pending_activation -> active
   |         |              |                         |
   +---------+--------------+-------------------------+-> failed
   +---------------------------------------------------> cancelled

active -> superseded                    failed-after-write -> rollback_pending
```

1. **Stage:** In one local transaction, create a `staged` candidate with the complete intended NDEF-allowlisted payload, its canonical hash, physical identity and prior assignment evidence. A currently assigned cup must undergo explicit physical removal and verification before a new assignment write; `replaces_assignment_id` is lineage, not permission to overwrite. Do not end a last verified database assignment merely because a replacement is staged; verified removal ends it. A newly registered cup with no prior assignment remains unassigned.
2. **Write intent:** Persist `writing` before beginning the external NFC operation. Retries reuse the same candidate and payload hash.
3. **Write:** After the adapter reports a completed write, persist `written_unverified`. This state is not success; the previously durable intent must remain recoverable if this persistence step fails.
4. **Read-back verify:** Require a separate physical rescan of the same tag; compare its complete canonical payload and physical identifier with the staged intent. An exact match records verification evidence and moves to `verified_pending_activation`. A mismatch/unreadable tag stays visibly unfinished; it never activates or silently rewrites.
5. **Activate/Save:** In an idempotent explicit session Save transaction, end/supersede the previous active assignment, activate the verified candidate, persist verification and restore PENDING/IN PROGRESS according to durable started history. Until verified and saved, creator setup stays DRAFT. Final Save failure retains the previously durable intent; retry does not duplicate samples or unnecessarily rewrite the cup. Staging failure MUST prevent external writing.

Resolver behavior is deterministic at every state:

- a scan matching the last verified `active` assignment resolves `assigned`, even while a different candidate is `staged`, `writing`, or `written_unverified`;
- a local scan matching only a non-active candidate returns `unassigned` with an assignment-in-progress or recovery reason and MUST NOT open tasting;
- with no previous active assignment, every pre-activation state resolves `unassigned`;
- a payload matching neither the active nor the candidate intent returns `unknown` and creates recovery evidence;
- `failed`, `cancelled`, `rollback_pending`, and `superseded` records never resolve as active;
- a cold participant device without the host's assignment journal may bootstrap provisionally from one structurally valid NDEF payload under section 10.1, but later reconciliation MUST confirm or conflict that provisional mapping.

On Leave/restart, unfinished operations remain DRAFT and resume at **Rescan to verify**, never an automatic rewrite. A matching candidate records verification; explicit Save activates idempotently. A previous/other payload mismatch remains unfinished and requires an explicit corrective path; it cannot be guessed successful or silently overwritten. A persisted verified operation can retry final Save; a later contradictory physical read is tag drift and blocks readiness.

Cancellation before physical writing has no tag effect. Deliberate **whole local-session deletion** is a distinct exception: discard its pending verification and local intent without any tag write, and prevent stale callbacks/recovery from resurrecting it. Ordinary Leave/crash instead preserves intent. Physical cup removal/reassignment while retaining the session requires explicit NFC clearing then separate verification before reassignment. A physical undo of a write, if offered, cannot claim restoration until the prior payload is physically restored and verified. This contract does not invent unassignment bytes or automatically roll back tags. Exact unassignment representation and `i`/`z`/`y` consistency across affected cups must pass a separately reviewed protocol/conformance gate before dynamic setup ships.

### 5.8 Response

Required fields:

- `response_id`, `session_id`, `sample_id`, `cup_assignment_id`, `participant_id`
- immutable `form_key`, `form_version`
- `completion_state`: `draft` or `complete`
- `current_revision`, `last_shared_revision`
- `excluded_from_aggregate`, `exclusion_reason`, `excluded_by_user_id`, `excluded_at`
- `created_at`, `updated_at`, `completed_at`

A Response belongs to exactly one participant, Sample, and Cup Assignment context. There is at most one active logical response for that tuple. Exclusion is a host-side reporting decision after sharing; it preserves the raw accepted response and creates an Audit Event.

### 5.9 Tasting Event

Required fields:

- `event_id`, `response_id`, `session_id`, `participant_id`
- `local_revision`, `event_type`, `form_field_key`
- value payload appropriate to the versioned form
- raw editable note text where applicable
- `input_source`: `typed` or `voice` where applicable
- deterministic descriptor text/category/colour and correction state where applicable
- `created_at`, `supersedes_event_id` (nullable)

Events are append-only facts. Editing appends a new event that supersedes or revises prior state; it does not reuse an identifier. A local response projection MAY be updated transactionally for efficient rendering.

Release 1 event timestamps are persistence/audit metadata only and MUST NOT be presented as sensory elapsed time. Temperature, brew-start time, sensor provenance, and AI-identified descriptors are Release 2 additions.

### 5.10 Share Operation and Outbox Item

A Share Operation is the durable record of one explicit consent action. Required fields:

- `share_operation_id`, `session_id`, `participant_id`
- immutable `participant_snapshot_revision`, `response_revision_vector`, `schema_version`, `canonicalization_version`, `hash_algorithm`, and `snapshot_hash`
- `consent_recorded_at`, `privacy_notice_version`
- state: `queued`, `sharing`, `shared`, or `failed`
- `queued_at`, `last_attempt_at`, `acknowledged_at`
- `attempt_count`, `last_error_code`, `retry_after`

Every transaction changing committed Response/Event data, participant local sample membership or completion increments `participant_revision` exactly once. The outbox is an immutable aggregate cut at `participant_snapshot_revision`: it captures the active local sample roster, its owned Responses and completion coverage, plus the sorted `response_revision_vector` of `{response_id, current_revision}` entries. Each event is bounded by the named revision. Later-created Responses/events or removed memberships cannot be silently folded into an old consent. A separately reviewed snapshot membership/removal contract must define how a newer active roster supersedes reporting coverage while retaining accepted raw/audit evidence; omission must not be guessed to authorise remote raw-data deletion.

Snapshot creation MUST occur in one local database transaction that:

1. obtains a write lock or equivalent serializable boundary for the participant/session aggregate;
2. reads and freezes the current `participant_revision`;
3. captures active local sample membership, its owned Responses and exact revision/coverage vector;
4. materializes and canonicalizes the envelope defined in section 8.1;
5. computes the canonical hash;
6. records consent, the immutable Share Operation, and the queued outbox bytes; and
7. commits before showing `queued`.

A concurrent edit either commits before this transaction and appears in the vector, or commits afterward with a higher `participant_revision` and is excluded. Torn cross-Response snapshots are forbidden.

A Share Attempt records transport evidence:

- `share_attempt_id`, `share_operation_id`, `started_at`, `finished_at`
- outcome, retry classification, and service acknowledgement reference

Attempts may be pruned under an approved retention policy after the parent operation is durably acknowledged; the Share Operation and consent evidence remain.

### 5.11 Audit Event

Required fields:

- `audit_event_id`, `organisation_id`, `session_id`
- actor type and actor identifier
- action, target type, target identifier
- before/after metadata with protected fields minimized
- `created_at`

Audit events are append-only. Release 1 MUST audit cup reassignment, Session identity-mode changes, result exclusion/inclusion, session complete/reopen/archive, and other host identity-affecting changes. Participant completion and its local reveal are persisted atomically in the participant aggregate; they are not a host-global reveal and do not create a network Audit Event or share operation. Audit payloads MUST obey the same blind and tenant-isolation rules as normal data.

### 5.12 Provisional cold-bootstrap entity shapes

These shapes exist only in participant-local storage after section 10.1 bootstrap. They are not incomplete authoritative rows.

**Provisional Session**

- `authority_state = provisional`
- local `session_id`, normalized `public_session_ref`
- `organisation_id = null`, `host_user_id = null`
- participant-safe `name`, `session_type`, `identity_mode`, registry-pinned `form_key`, `form_version`, and form-definition hash derived from validated NDEF/registry evidence
- `provisional_status`: `local_joined`, `conflicted`, or `reconciliation_blocked`; authoritative lifecycle `status = null`
- `provenance`: `source = ndef_cold_bootstrap`, canonical NDEF evidence hash, parser/profile version, physical-read time, and originating app/build version
- `created_at`, `updated_at`

**Provisional Sample**

- `authority_state = provisional`
- local `sample_id`, provisional `session_id`, validated protocol position, neutral blind label, and any real NDEF name/origin/process fields retained as encrypted protected presentation data
- protected host-only metadata absent; fields not present in NDEF are `null`, never inferred
- the same evidence hash/provenance reference as the bootstrap transaction
- `created_at`, `updated_at`

**Provisional Cup**

- `authority_state = provisional`
- local `cup_id`, `organisation_id = null`
- canonical identifier kind/value, observed `device_type`, and only capabilities proven by the read/classifier
- internal label, model, hardware version, firmware version, authoritative cup status, and host tag-history fields `null` unless directly present in canonical participant-safe protocol evidence
- the bootstrap evidence hash/provenance reference, `created_at`, `updated_at`

**Provisional Cup Assignment observation**

- `authority_state = provisional`
- local `cup_assignment_id` and provisional `session_id`, `sample_id`, `cup_id`
- `assigned_by_user_id = null`, `assigned_at = null`; these MUST NOT be replaced by the participant or physical-read time
- `observed_at`, canonical observed payload hash, protocol/profile version
- `lifecycle_state = provisional_observed`; no `active`/verified/readiness claim
- bootstrap evidence hash/provenance reference, `created_at`, `updated_at`

A participant Response may reference a `provisional_observed` assignment locally. That relationship means “this tag payload was observed for this provisional sample,” not “an authorised host assignment was verified.” Host/service code MUST use a typed authoritative-only repository/view whose schema excludes provisional rows, rather than relying on callers to remember a filter.

Reconciliation is monotonic and provenance-preserving:

1. validate the authoritative package and scoped grant before creating any authoritative ownership/actor value;
2. insert or match separate full authoritative Session, Sample, Cup, and Cup Assignment records with non-null service-validated Organisation, Host, and assigner references;
3. create one-to-one typed alias rows from provisional IDs to authoritative IDs, including evidence/package versions and reconciliation time;
4. mark provisional records `reconciled` in reconciliation metadata without rewriting their original evidence fields or changing `authority_state`;
5. route participant Responses/Events through the validated aliases for service ingestion while preserving their IDs/revisions; and
6. perform the alias creation, grant replacement, and local projection switch atomically and idempotently.

An implementation MAY let the service explicitly adopt a client-generated domain UUID, but only when the authoritative response names that same UUID and supplies every required ownership/actor field. This is still recorded as validated adoption with provenance; local code never self-promotes a provisional record. A mismatch, missing authority field, alias collision, or changed immutable evidence leaves the provisional graph isolated and blocked as section 10.2 specifies.

## 6. Participant result and sharing state

The participant-visible result state is derived from response completion and the latest explicit Share Operation:

```text
private/local -> complete -> queued -> sharing -> shared
                            \           \
                             -> failed <-
```

- `private/local`: local draft data exists and is not complete.
- `complete`: the participant has completed locally; no share operation exists for the current revision.
- `queued`: explicit consent was recorded and the immutable snapshot is waiting for connectivity or retry time.
- `sharing`: a transport attempt for that snapshot is active.
- `shared`: the service durably acknowledged that exact operation and snapshot.
- `failed`: the last attempt failed; the immutable snapshot and consent remain queued for participant-visible retry handling.

No session completion, host action, connectivity change, background task, or timer may create initial share consent. Background processing MAY retry an already consented queued/failed operation. A participant MUST see the state and have a safe retry path.

If a participant saves actual edits after sharing, accepted/queued immutable snapshots remain unchanged and the local tasting returns IN PROGRESS with blind details hidden. Existing authorised queued bytes remain eligible to send; do not pause/cancel solely because of edits. New results require completion again and explicit Upload/Share results. At that press, confirmation must cover queued **or previously uploaded** records. Yes creates a new operation/snapshot/revision, safely superseding older unstarted queue work without mutating its bytes/ID; No leaves prior work/results unchanged. In-flight older operations can still arrive, so acceptance must enforce revision order.

The grey cloud-clock represents pending authorised work, including an older snapshot. The grey cloud-check requires durable acknowledgement of the **current saved revision and active local membership coverage**. Saving edits invalidates it; an old queued acknowledgement cannot restore it, re-complete/reveal the tasting or recreate removed local samples. Both indicators are status-only with accessible text. Upload is available only for completed current results; an older queued operation's eligibility is independent of this button availability.

## 7. Local persistence and acknowledgement

### 7.1 Transaction boundary

For every acknowledged participant mutation, the local store MUST atomically persist:

1. the immutable Tasting Event with its pre-generated `event_id` and `local_revision`;
2. the updated Response projection and revision;
3. any dependent deterministic descriptor projection; and
4. exactly one increment of the owning participant's session-local `participant_revision`; and
5. a local commit marker sufficient to detect an incomplete transaction after restart.

The UI MUST acknowledge success only after the durable transaction commits. Updating React state, memory, an asynchronous request queue, or an NFC payload is not acknowledgement.

Share consent follows the same rule: the immutable snapshot, hash, Share Operation, and queued outbox item commit atomically before `queued` is shown.

### 7.2 Recovery

On startup and resume, the app MUST:

- open and migrate the local store before accepting edits;
- roll back or recover incomplete transactions according to the store's atomicity guarantees;
- rebuild projections from immutable events or verify their revision/commit marker;
- retain queued, sharing, and failed Share Operations;
- convert an interrupted `sharing` transport state to retryable `queued` or `failed` without creating a new operation;
- never discard acknowledged observations because connectivity is absent.

Local persistence MUST survive app restart, device sleep, and the complete offline session. Storage errors MUST be shown before the app reports an observation saved.

## 8. Synchronisation and ingestion

### 8.1 Share envelope

An ingestion request MUST contain:

- integer contract/schema version and `canonicalization_version`;
- immutable local `session_id` and normalized `public_session_ref` in the snapshot;
- authoritative `organisation_id`/`session_id` alias binding and participant session-scoped access proof in the transport authorisation wrapper after reconciliation;
- `share_operation_id`, `participant_snapshot_revision`, sorted `response_revision_vector`, `hash_algorithm`, and `snapshot_hash`;
- participant display data permitted by the privacy notice;
- every participant Response in the Session at the aggregate cut and its immutable events through the corresponding vector revision;
- client-created times and app/build version for diagnostics.

The envelope MUST NOT include unrelated sessions, unshared later revisions, device secrets, credentials, tenant-only data, analytics data, raw NDEF bytes/evidence, or participant-local NDEF4 `n`/`p` as coffee metadata. Participant completion/reveal does not itself create or enqueue this envelope. For accepted shares, the service MUST resolve coffee metadata only from the authoritative Sample reached through the validated Session/Sample aliases in the separately authenticated transport wrapper. It MUST NOT accept participant-local NDEF values as authoritative coffee metadata, use them to create/overwrite a Sample, or expose them through portal/reporting projections.

When canonical NDEF evidence is needed for provisional reconciliation, collision investigation, or security handling, it travels only through the separately authorised SessionAccess/reconciliation or security channel defined in section 10—not inside the consented result snapshot. That channel validates tenant/Session/Cup/Assignment bindings, schema/profile and payload hash before use, quarantines conflicts, exposes no participant result content, and retains only the minimum evidence for the finite approved security/reconciliation period.

### 8.1.1 Canonical bytes and hash

Release 1 canonicalization version `cup-share-jcs-v1` uses RFC 8785 JSON Canonicalization Scheme (JCS), UTF-8 without a byte-order mark, and SHA-256. The stored/transmitted `snapshot_hash` is 64 lowercase hexadecimal characters.

Before JCS serialization, the Cup App profile requires:

- domain UUIDs in canonical lowercase hyphenated form;
- `public_session_ref`, NFC identifiers, enums, and timestamps normalized by their defining contracts;
- every timestamp normalized by the exact timestamp profile below before JCS serialization;
- no `undefined`, non-finite number, negative zero, duplicate object key, or unpaired Unicode surrogate;
- absent optional fields omitted, while an explicit JSON `null` appears only where the schema assigns it meaning;
- `response_revision_vector` and Responses sorted by `response_id` code-point order;
- each Response's events sorted by numeric `local_revision`, then `event_id` code-point order;
- set-like arrays sorted by the schema-defined identifier; user-authored ordered values retain their semantic order.

#### Timestamp profile `cup-time-ms-v1`

Every timestamp field in a hashed snapshot MUST first parse the case-sensitive input grammar:

```text
YYYY-MM-DDTHH:mm:ss[.fraction](Z|+HH:MM|-HH:MM)
```

The rules are:

- year is `0001` through `9999`; month/day must be a real proleptic-Gregorian date;
- hour is `00`-`23`, minute and second are `00`-`59`; leap seconds and `24:00:00` are rejected;
- `fraction`, when present, has one to three decimal digits and denotes decimal fractions of a second; more digits are rejected rather than rounded;
- an offset is mandatory and is either uppercase `Z` or a numeric offset from `-13:59` through `+13:59`, plus `-14:00` and `+14:00`; at `14` the minutes must be `00`;
- `-00:00` is rejected because it denotes an unknown local offset; `+00:00` is accepted as UTC;
- spaces, lowercase `t`/`z`, timezone names, omitted seconds, commas, and surrounding whitespace are rejected;
- parsing/conversion uses integer calendar arithmetic, not locale rules or floating-point epoch seconds; an offset conversion outside years `0001`-`9999` is rejected.

After validating, convert the instant to UTC, right-pad an absent/short fraction to exactly three millisecond digits, and serialize exactly `YYYY-MM-DDTHH:mm:ss.SSSZ` (24 ASCII characters). No fractional trimming is permitted. Thus semantically equal accepted inputs always produce identical strings before JCS.

Required timestamp vectors:

| Accepted input | Canonical output |
| --- | --- |
| `2026-10-02T10:00:00Z` | `2026-10-02T10:00:00.000Z` |
| `2026-10-02T10:00:00.0Z` | `2026-10-02T10:00:00.000Z` |
| `2026-10-02T10:00:00.000+00:00` | `2026-10-02T10:00:00.000Z` |
| `2026-10-02T12:30:45.12+02:30` | `2026-10-02T10:00:45.120Z` |
| `2026-01-01T00:15:00-01:00` | `2026-01-01T01:15:00.000Z` |

Required rejection vectors include `2026-10-02 10:00:00Z`, `2026-10-02T10:00:00z`, `2026-10-02T10:00Z`, `2026-10-02T10:00:60Z`, `2026-10-02T10:00:00.0000Z`, `2026-10-02T10:00:00-00:00`, and `2026-02-29T10:00:00Z`.

The hash input is the complete immutable share snapshot excluding only `snapshot_hash`, transport-attempt metadata, the authoritative alias/access wrapper, access-proof bytes/signatures, and service acknowledgement fields. It includes the locally stable `session_id`, normalized `public_session_ref`, `schema_version`, `canonicalization_version`, `hash_algorithm`, `share_operation_id`, aggregate/vector boundaries, and all shared content. The exact canonical UTF-8 bytes are stored with the outbox item so retries do not reserialize mutable projections. After a cold join, reconciliation binds the immutable local identifiers to authoritative identifiers in the excluded transport wrapper; it does not rewrite the consented bytes.

The service MUST validate schema/types, reconstruct the hash-input object from received fields, apply the same profile and JCS implementation independently, recompute SHA-256, and compare the digest before idempotency or ingestion decisions. It MUST NOT trust the client-provided hash or hash raw transport bytes whose excluded authentication wrapper may vary. An unsupported canonicalization version is a permanent validation failure, not a fallback to implementation-native JSON serialization.

Cross-implementation canonicalization/hash fixture (intentionally a minimal object rather than a complete valid share envelope; the line between the fences has no trailing newline in the hashed bytes):

```json
{"canonicalization_version":"cup-share-jcs-v1","consent_recorded_at":"2026-10-02T10:00:00.000Z","hash_algorithm":"sha-256","participant_id":"00000000-0000-4000-8000-000000000001","participant_snapshot_revision":7,"response_revision_vector":[{"response_id":"00000000-0000-4000-8000-000000000010","revision":3},{"response_id":"00000000-0000-4000-8000-000000000011","revision":2}],"schema_version":1,"session_id":"00000000-0000-4000-8000-000000000002","share_operation_id":"00000000-0000-4000-8000-000000000020"}
```

Expected SHA-256: `95faf8ed77cc827f4840a918d9e410ac859c5cb26d1a4ccdf42788b1582d3187`.

### 8.2 Service acceptance transaction

The service MUST atomically:

1. authenticate/validate the session-scoped grant and tenant/session relationship;
2. validate schema and form versions;
3. enforce completion-aware blind projection and NDEF-exception field rules;
4. independently canonicalize and recompute the snapshot hash, then compare the idempotency identifier and digest;
5. insert previously unseen responses/events and preserve raw records;
6. update portal read models only from accepted shared data;
7. record the service acknowledgement.

Only after this durable transaction commits may the service return success. The app marks `shared` only from that durable acknowledgement.

### 8.3 Retry and deduplication

- Transient network, timeout, and retryable service failures keep the same Share Operation and snapshot.
- Backoff is implementation-defined, bounded, and reset by a participant-requested retry.
- A duplicate request with the same operation ID and hash returns the original success acknowledgement.
- A duplicate event ID with identical canonical content is ignored as already accepted.
- A repeated operation or event ID with different content is a security/data-integrity conflict and MUST NOT overwrite either version.
- Permanent validation or authorisation errors become `failed` with a participant-readable recovery path; they are not retried indefinitely.

### 8.4 Conflict handling

The system MUST NOT use timestamp-only last-write-wins for responses, session identity, cup assignment, or participant completion/reveal state.

- Immutable shared snapshots never mutate in place.
- A new explicitly shared revision is stored as a later revision linked to the earlier accepted snapshot. The service atomically advances the latest accepted projection only for a newer revision in the verified tenant/session/participant/response-stream lineage; late older arrivals cannot overwrite newer results. Preserve raw snapshots/events and divergent-revision conflicts. Detailed stream membership/removal and cross-device ordering contracts require design/review; do not infer a global clock or cross-profile last-write-wins rule.
- Divergent response revisions from the same base are both preserved and flagged for authorised resolution.
- Concurrent Cup Assignments that violate uniqueness are rejected or quarantined; the app never guesses which sample is correct.
- Session form/version conflicts block ingestion because response meaning cannot be inferred safely.
- Blind/open Session-mode conflicts choose the more restrictive participant projection until an authorised, audited host decision resolves the mode. Current-revision completion/re-hiding still follows section 2.2; no package conflict or reconciliation may bypass it.

## 9. Blind-data classification and projections

### 9.1 Data classes

- **Protected sample identity in Cup App presentation:** display name when identifying, origin, supplier, process, lot, roast reference, external reference, notes, and any value that can reveal the coffee. NDEF4's documented `n` name/origin and `p` process are an explicit raw-tag threat-model exception, not permission to display them early in Cup App.
- **Neutral participant identity:** `blind_code`, sample position, form metadata, and Cup Assignment reference. The actual saved session name remains visible and searchable under PRODUCT_SPEC section 6.8; blind protection applies to coffee identity, not replacing session names with neutral labels.
- **Participant result data:** participant display name, responses, notes, descriptors, completion, consent, and share status.
- **Operational data:** non-secret identifiers, schema versions, state flags, error codes, and timestamps.

Classification is conservative: when a field may reveal sample identity, treat it as protected.

### 9.2 Projection rules

| Projection | Before this participant completes | After this participant completes |
| --- | --- | --- |
| Creator local setup / service host view | Local creator preparation identity only before durable tasting start; service host-authorised reporting remains separate | Local setup stays locked after first completion; service host-authorised reporting remains separate |
| Local taster UI/accessibility tree (creator or participant) | Neutral blind identity; creator preparation exception only as above | Local metadata visible only while current saved revision/coverage is explicitly complete; saved edits/membership changes re-hide |
| Participant encrypted offline cache/package | May retain protected `n`/`p` values read from NDEF4, but participant-facing selectors expose only the neutral blind projection | The same local values become eligible for the revealed participant projection; no download is required |
| Participant network response | No protected coffee metadata; server/API filtering remains mandatory | Still no protected coffee metadata in Release 1; local reveal does not depend on a service response |
| Share envelope/outbox | No item exists without a separate **Share results** action | Completion/reveal still creates no item; a later explicit share follows sections 5.10 and 8 and need not duplicate coffee metadata already identified by Sample aliases |
| NFC NDEF4 | Real coffee name/origin `n` and process `p` may remain with `m=b`; raw inspection is outside the Release 1 threat model | Tag bytes are unchanged; completion requires no rewrite |
| QR/link/manual join package | Neutral identity only | Still neutral in Release 1; no reveal QR or refresh is required |
| Logs, crash reports, analytics | No protected identity, free-text notes, credentials, or raw tag secrets | Same restriction after reveal |
| Portal | Host-authorised identity plus explicitly shared results | Same; participant completion/reveal does not imply that results were shared |

Blind protection MUST be enforced by the participant-facing projection boundary. In blind mode before completion, selectors/serializers for UI, page titles, URLs, notifications, screen-reader labels, cached previews, production diagnostics, participant API responses, and API error details MUST omit protected coffee metadata even when encrypted local storage contains `n`/`p` from NDEF4. General UI components MUST receive the neutral projection rather than broad Sample or raw-NDEF objects. Service/API projection filtering remains mandatory and cannot be replaced with visual hiding.

Reveal is the local consequence of explicit completion of current saved revision and local sample coverage. One durable transaction validates required saved scores and records completion/reveal evidence. Saving actual score/note edits or participant additions/removals atomically reopens/re-hides; unsaved/discarded edits do not. Neither transition depends on host-global state, service refresh, a reveal QR, tag write or upload. Historical completion evidence is preserved independently from the current projection; no automatic ownership/reveal inference is authorised. Re-hiding cannot undo human knowledge. Service closure/grant changes cannot supply a reveal or override local revision checks.

Deliberate inspection of raw tag contents using a third-party NFC reader is outside the Release 1 threat model. This narrow exception does not weaken protection for participant results, notes, credentials, access grants, tenant data, device secrets, service responses, logs, analytics, or any field not expressly allowed by `NDEF_PROTOCOL.md`.

### 9.3 Encryption and key management

All Cup App data other than the deliberately participant-readable canonical NDEF payload is sensitive by default. Encryption is mandatory, not a provider option.

**In transit**

- Every mobile/service, portal/service, service-to-service, export download/upload, backup transfer, key-management, and administrative connection MUST use an authenticated encrypted transport with certificate/peer validation and downgrade/plaintext disabled.
- Authentication, access grants, join capabilities, result snapshots, exports, keys, and credentials MUST never be sent over plaintext or an unauthenticated encrypted channel. Redirects, retries, diagnostics, and health endpoints MUST NOT create an exception.
- The NDEF radio/tag payload is not confidential under the current protocol. Its allowlist may include the real NDEF4 `n` name/origin and `p` process in blind mode under section 9.2, but MUST contain no result, note, participant data, credential, access grant, tenant secret, device secret, or other protected metadata outside the canonical NDEF contract.

**At rest**

- The installed app MUST encrypt its local database, offline packages, private notes/results, canonical outbox bytes, conflict/quarantine evidence, cached participant projections, locally generated exports, and migration/rollback copies.
- The service MUST encrypt primary databases, object/blob storage, portal/search read models, queues, quarantine/dead-letter stores, generated exports, operational snapshots, replicas, and backups.
- Host/participant credentials, access grants, refresh material, capability proofs, and private keys require the strongest applicable credential/key protection and MUST NOT be stored in general preferences, plaintext files, logs, analytics, crash reports, or unencrypted backups.

**Keys and separation**

- Mobile data-encryption keys are generated with a cryptographically secure source, are non-exportable where the platform supports it, and are wrapped/protected by platform secure key storage. Credential/grant material uses a separate secure-storage namespace/key from bulk local data.
- Service data-encryption keys are envelope-wrapped by a provider-neutral key-management boundary. Production, test, and development keys are separate. Primary data, credentials/grants, exports, and backups use separate key purposes; compromise or revocation of one purpose MUST NOT expose every surface.
- Key identifiers/versions accompany encrypted records without exposing key material. Key material never enters source control, task records, client payloads, analytics, or routine logs.
- Rotation is supported without plaintext bulk exposure: new writes use the current key version, reads can unwrap approved older versions during migration, and re-encryption progress is durable/idempotent. Revoked/compromised keys stop new use immediately and follow an authorised recovery or crypto-erasure procedure.
- Backup keys are separated from live-data keys. Deleting live data alone MUST NOT make an undeclared backup copy readable indefinitely.

**Fail-closed behavior and evidence**

- Before accepting sensitive local capture, the app MUST successfully provision/open its protected key and encrypted store. If secure storage, key unwrap, authenticated decryption, or integrity verification fails, it MUST not fall back to plaintext, overwrite ciphertext, display stale decrypted caches, or report a save/share success.
- Services similarly fail the affected operation closed on key, certificate, or integrity failure; ciphertext and recovery evidence are preserved without logging plaintext. Availability degradation is explicit and tenant isolation remains enforced.
- Recovery, rotation, revocation, restore, and crypto-erasure actions are authorised and minimally audited. Implementations MUST test that database files, application backups, exported service objects, and captured transport do not expose representative sensitive fixtures without the appropriate keys.

### 9.4 Retention, display-name removal, deletion, and anonymisation

#### Mobile local-copy deletion (distinct from service erasure)

Either role may use the session-list delete cross in every local state. Confirm deletion of local session/samples/scores/notes; discard pending NFC verification with no tag write and cancel/delete queued local uploads. Warn explicitly when an upload is pending and that already uploaded results remain. Local sample deletion by a participant affects only their scanned roster/results. These commands do not need creator setup permission and do not mutate physical cups, other copies or accepted service results. Deletion and worker dispatch must be coordinated durably; stale callbacks/acknowledgements/recovery cannot resurrect local records or resume cancelled retries. An already-dispatched request may already have been accepted and cannot be falsely promised recalled; resolve that race without silently issuing service erasure. Storage/retention mechanisms must honour authorised local deletion without retaining deleted payloads under a new recovery journal.

#### Authorised tenant/service erasure

An approved policy supplies finite durations and any authorised hold rules. Missing policy never means “retain forever” or “delete immediately”; production creation/issuance fails closed as section 2 states.

Two tenant-scoped operations are required:

- `anonymize_participant_display_name` removes the participant's display name from shared/service/host-controlled data while preserving response content and exclusion/audit semantics required by the Product Specification;
- `delete_session` deletes or irreversibly anonymises the Session and its tenant-controlled Samples, Cups only where session-owned, Assignments, participants, accepted responses/events, share operations, read models, exports, and derived data according to policy.

Each operation has an immutable random `deletion_operation_id`, target tenant/session/participant scope, authorised actor, policy version, requested time, and state `requested -> authorised -> propagating -> completed`, with explicit `partially_blocked` and `failed` outcomes. The same operation ID and scope are idempotent; reuse with different scope is rejected. Authorisation derives tenant and target scope server-side and requires a current host/admin permission appropriate to the action.

Propagation MUST cover:

- primary service records, accepted raw records, portal/search/aggregate read models, caches, queues, quarantine/dead-letter stores, service-managed exports and download links, replicas, and migration/rollback stores;
- host-controlled mobile/offline packages on next authenticated synchronization;
- participant outbox items and shared-result local copies when the device next validates the tombstone; a deleted Session's service tombstone rejects late queued/replayed shares so data cannot resurrect;
- participant-private, never-shared local results only where local user action or an applicable disclosed local-retention policy authorises removal. A host deletion cannot be falsely reported as erasing an offline private device the service has never controlled;
- derived analytics only if they contain targetable personal/session data; analytics should already exclude notes and protected identity.

Service-managed exports are revoked and deleted. An export already downloaded outside Cup App control cannot be remotely erased; the deletion result records this limitation without retaining the file contents. New exports and restored read models MUST consult tombstones.

Immutable backups use a deletion manifest/tombstone and expire or become cryptographically unreadable within the finite configured backup policy. A restore MUST apply deletion manifests before the restored system serves queries. Quarantine data is not exempt: it is deleted/anonymised on the same target scope unless a specifically authorised hold applies; holds are scoped, finite, reviewable, and never inferred.

Audit evidence is minimised rather than silently destroyed: after anonymisation/deletion it retains only the tenant, operation ID, opaque/non-reversible target tombstone, action, policy/legal basis code where applicable, timestamps, and outcome. It MUST NOT retain display names, free-text notes, protected sample identity, grants, or deleted payload snapshots. Audit retention itself is a finite policy input.

Completion requires durable per-surface evidence or an explicit `partially_blocked` result naming the uncontrolled/offline surface. A compact tombstone containing no deleted content remains for the configured anti-replay period, then follows policy. Retrying propagation or restoring a backup is unable to resurrect deleted/anonymised data.

## 10. Offline session package

The app MUST persist a versioned offline package before a prepared session can claim offline readiness. The package is the union of data obtained through authorised host setup and participant join paths; NFC alone need not carry every field.

Minimum content:

- package/contract version and creation/update time;
- an authoritative `session_id` or a persisted provisional Session plus mapping from normalized `public_session_ref`;
- neutral session name, session status, form key/version, and identity mode;
- authoritative session-scoped participant access material or the restricted provisional-local access state defined below;
- privacy notice version;
- known ordered Samples using participant-facing fields (`sample_id`, `blind_code` or open display label, position), plus encrypted protected `n`/`p` metadata for a blind Sample when it was read from NDEF4; the package MAY grow as additional NFC cups are scanned, MUST keep protected values out of pre-completion projections, and MUST NOT imply that an NFC-only join already contains unscanned samples;
- active Cup Assignment resolution data for NFC, QR, and manual codes;
- form definition and validation rules needed for local capture;
- local participant identity and existing Response/Event state;
- explicit package freshness/version and integrity evidence;
- outbox and retry metadata for already consented shares.

The package MUST support session creation by a prepared host, NFC/QR/manual joining from available prepared data, cup resolution, form rendering, capture, editing, completion, and local review without a network request.

Resolution outcomes are exactly `assigned`, `unassigned`, `unknown`, or `unsupported`. An absent or ambiguous mapping MUST NOT fall back to the most recent sample. Manual selection records that manual identity resolution was used.

### 10.1 Cold/offline NFC bootstrap

A first-use device in airplane mode has no service-issued domain IDs or access token. A successful read of one structurally valid, supported canonical NDEF payload may bootstrap local tasting without pretending that tag data is service-authoritative.

The bootstrap transaction MUST:

1. normalize and validate `public_session_ref` and the physical NFC identifier under section 4;
2. classify the supported NDEF profile and resolve `f` through an immutable form compatibility registry bundled with the installed app;
3. reject `NO-SESSION`, an unsupported/ambiguous form mapping, malformed sample position, invalid mode, duplicate canonical identifier, or conflicting prior payload;
4. find or create one persisted provisional Session using the exact section 5.12 shape, keyed by normalized `public_session_ref`, with Organisation/Host authority explicitly unavailable;
5. find or create the section 5.12 provisional Sample, Cup, and Cup Assignment observation keyed within that Session by protocol position `z`, canonical NFC identifier, and parsed payload intent, with Organisation/assigner authority explicitly unavailable;
6. create or reuse a cryptographically random local participant ID and a `provisional_local` session access record;
7. persist the participant package, encrypted raw canonical NDEF evidence, any protected NDEF4 `n`/`p` presentation metadata, parser/profile version, and provisional-to-authoritative mapping rows; and
8. only then open the scanned cup's Response.

Provisional domain IDs are normal cryptographically random UUIDs generated once and persisted. They are not derived from public tag data and are marked `authority_state = provisional`. `organisation_id`, `host_user_id`, and `assigned_by_user_id` remain null/absent according to section 5.12; the app MUST NOT generate stand-ins. Repeating the same scan returns the same provisional Session, Sample, Cup Assignment observation, participant continuity, and Response; it does not duplicate them. A different payload for the same normalized reference/position/identifier is retained as conflict evidence and returns `unknown` until reconciled.

The current NDEF payload has a form key but no independent form-version field. Therefore each supported NDEF protocol profile and `f` value MUST map to exactly one immutable bundled triple `(form_key, form_version, form-definition hash)`. For Release 1, the registry contains one active triple each for `f=1` (SCA CVA), `f=2` (SCA Legacy — Specialty Coffee Association Arabica Cupping Form (2004–2023)), and `f=3` (`Custom - Square Mile`, section 2.1). That registry entry is the provisional Session's form contract. Independently trusted historical local pins retain their original meaning; no historical f=1/f=2 result is remapped. If an app has an ambiguous mapping for the same unversioned profile/value, cold bootstrap is `unsupported`; it MUST NOT select the newest version. Adding an on-tag version or future form value still requires a separately approved NDEF protocol change. The current f=3 addition does not add on-tag version fields.

`provisional_local` is evidence of physical possession for local use of exactly one `public_session_ref`. It permits offline capture and local completion only. In a blind Session, its participant-facing projection remains neutral until that participant completes, even though encrypted storage may retain real `n`/`p` values from the tag. It is not a service bearer token, does not identify an Organisation, cannot read host data or another Session, and cannot by itself upload results. The app may queue an explicitly consented share while still provisional, but transport waits until the access and identity reconciliation below succeeds.

### 10.2 Online reconciliation

When connectivity returns, the app presents the normalized `public_session_ref`, canonical NDEF evidence, provisional participant continuity, and any separate QR/link capability it holds to the provider-neutral SessionAccess boundary. The service validates the reference/capability, session status, tenant, canonical form/version, mode, sample position, Cup, and active Assignment, then returns an authoritative package plus a service-valid session-scoped grant. This exchange does not upload results, alter local completion/reveal state, or imply share consent.

Reconciliation MUST be one idempotent local transaction keyed by normalized `public_session_ref` and authoritative identifiers:

- create full authoritative entities from service-validated data where not already present, then durable typed aliases from each provisional Session/Sample/Cup/Assignment ID to its authoritative ID; never fill authority fields from local guesses;
- retain the locally generated participant, Response, Event, and Share Operation IDs unless an exact collision is detected;
- rewrite or resolve foreign keys through the alias map without changing event content, local revisions, participant aggregate revisions, or consent snapshots;
- merge only records whose public reference, normalized NFC identity, sample position, form key/version, and identity mode agree;
- record the service package/version, validated Organisation/Host/assigner provenance, and replace `provisional_local` with the service-valid session-scoped grant;
- preserve durable start/ever-completed history and recompute current identity projection from the local saved revision/coverage and explicit completion; a later package cannot reveal an incomplete/reopened tasting or restore removed local sample membership;
- leave queued share snapshot bytes byte-for-byte immutable and place authoritative alias bindings only in the separately validated transport wrapper excluded from the snapshot hash.

Repeating the same authoritative package produces no additional rows or revisions. Provisional rows remain provenance evidence and are excluded by construction from authoritative repositories/views before and after reconciliation. A domain-ID collision with different content, missing validated Organisation/Host/assigner authority, mismatched form/version or mode, unknown/revoked session, conflicting Sample/Assignment, or duplicate authoritative mapping is quarantined. Local observations remain readable and are never discarded; sharing stays visibly failed/blocked until an authorised resolution or a new join artifact establishes scope. The app MUST NOT silently attach local results to a merely similar service record.

### 10.3 Authoritative participant access grant

The `provisional_local` record is not a grant. A service-valid participant grant is issued only after the service validates permitted join capability/evidence, resolves tenant and Session from server-owned data, confirms the Session access state, binds local participant continuity, and records the accepted privacy-notice version. A join capability is itself a cryptographically random opaque value backed by an integrity-protected service record, or a signed/authenticated artifact; it is purpose/audience-bound to participant joining, resolves to exactly one authoritative tenant and Session, has a finite policy-derived expiry and revocation/replay state, and never accepts client claims as authority. NDEF possession alone remains insufficient.

Each grant has or resolves server-side to these immutable claims:

- random `grant_id`, grant format/version, issuer, and signing/encryption/key version or opaque-record version;
- authoritative `organisation_id` and `session_id` derived by the service, never accepted as scope merely because the client supplied them;
- `access_subject_id` bound to one account-free participant/session continuity and its registered `local_device_scope_id` where applicable;
- explicit audience identifying the participant-safe API/service;
- least-privilege scopes selected from `participant_session_read` and `own_results_share`; no identity-reveal, host, billing, membership, other-participant, or cross-session scope;
- `issued_at`, optional future `not_before`, mandatory finite `expires_at`, policy version, and current status/revocation version.

The actual lifetime is a Product Owner policy value, but issuance MUST reject a missing, null, non-finite, already expired, or non-positive configured lifetime. No sentinel date means “never.” The service caps expiry at the configured Session/participant-access boundary and does not let a refresh silently exceed policy.

The grant is either cryptographically signed/authenticated so alteration is detectable, or is a cryptographically random opaque bearer whose complete claims/status live in an integrity-protected service record. Client-readable claims are untrusted until verified. Raw grants and refresh/capability material are stored only in platform secure credential storage, excluded from ordinary device backups where supported, and never placed in NDEF, URLs, analytics, crash reports, clipboard, or logs. Bulk app-data encryption alone is not sufficient credential storage.

Every service read, share, reconciliation continuation, and deletion-related participant request MUST validate:

1. cryptographic/opaque integrity, issuer, format/key version, audience, and finite `not_before`/`expires_at`;
2. current grant/subject/session revocation status and the configured revocation-propagation bound;
3. exact authoritative tenant, Session, access subject, device continuity where bound, and requested scope;
4. current Session state and the policy matrix for join, participant-safe read, share-after-completion/closure, and archive/delete behavior; and
5. request-specific bindings, including the immutable Share Operation ID/hash for result ingestion.

Validation derives query tenant/session scope from the verified grant and server records. A client path/body identifier can only narrow that scope and a mismatch fails closed. Expired, revoked, wrong-audience, wrong-session, wrong-tenant, wrong-subject, or insufficient-scope use returns no protected data and no distinguishable resource-existence detail.

Grant revocation is supported by grant, participant, and service Session. Service deletion revokes immediately; closure/archive follows a mandatory configured access-state matrix with finite share grace where allowed. An unset matrix/duration denies the affected service operation. Mobile local-copy deletion is not service revocation/erasure. Service responses stay blind-safe and do not supply reveal. Local projection follows current revision/coverage completion independently of grant claims; saved local changes re-hide under section 2.2. Neither re-hiding nor revocation can erase already-seen human knowledge, and applicable deletion/cache limitations remain explicit.

Refresh/replacement requires either a still-valid grant with refresh permission represented server-side or renewed proof from a permitted join artifact/capability. It repeats current Session, subject, audience, scope, revocation, and policy checks; issues a new `grant_id`; and revokes/replaces the old grant under a finite configured overlap bound. An expired or revoked grant alone cannot refresh itself. Reconciliation swaps `provisional_local` for the new protected grant atomically with authoritative aliases; failure leaves only local private access.

Public-session-reference/capability issuance endpoints MUST resist replay and enumeration with high-entropy references, bounded attempts and rate limits across appropriate reference/device/network dimensions, generic non-enumerating errors, and security monitoring that does not log the raw reference, capability, grant, participant name, or protected sample identity. Repeated issuance of the same authorised participant continuity is idempotent or rotates under the replacement rule; it MUST NOT create unlimited identities/grants through retry. Error timing and response shape SHOULD be uniform enough not to reveal whether a guessed Session exists.

## 11. NFC boundary

All physical encoding follows `NDEF_PROTOCOL.md`.

- Standard NTAG stickers contain one Well-Known Text record with NDEF4 JSON.
- Smart Cups use the four-record protocol, but Smart Cup behavior is not required for Release 1 completion.
- NDEF contains session/sample resolution metadata only, never tasting or participant data.
- In blind sessions NDEF4 may retain the real coffee name/origin in `n` and processing method in `p`; `m=b` makes Cup App use the neutral pre-completion participant projection. Deliberate third-party raw inspection is outside the Release 1 threat model.
- Participant completion reveal changes durable local presentation state only. It never requires a tag rewrite and never adds completion, consent, share, result, credential, or tenant data to NDEF.
- Assignment is not successful until the intended full payload is written and verified.
- An interrupted or mismatched write produces a visible failed/unverified state.
- A later assignment replaces the earlier session/sample payload only after verification.
- Unknown, unsupported, or ambiguous form mappings block production writes and cold bootstrap rather than guessing or silently mapping to SCA CVA.

NFC scan evidence may identify a Cup and Assignment, but possession of a raw hardware identifier alone is not authorisation. Session access is limited to the account-free capability intended by the Product Specification.

## 12. Provider-neutral ports

Interfaces may use different names in code, but MUST preserve these semantics.

### 12.1 LocalStore

```text
transact(mutations) -> committed revision
loadOfflinePackage(public_session_ref) -> package | not_found
appendTastingEvent(event, expected_response_revision) -> response projection
completeParticipantAndReveal(participant_id, expected_participant_revision) -> committed local projection
loadParticipantProjection(participant_id) -> neutral | revealed_after_completion
createShareOperation(participant_id, expected_participant_revision, consent) -> queued immutable snapshot
claimQueuedShare(now) -> operation | none
recordShareAttempt(operation_id, attempt)
acknowledgeShare(operation_id, snapshot_hash, service_ack)
recoverInterruptedWork()
```

`appendTastingEvent` and `createShareOperation` are atomic and durable. Explicit Save is the committed event boundary; recovery draft persistence is distinct and cannot advance completion or consent. Saved changes invalidate current completion/reveal/acknowledgement eligibility in the same transaction while preserving started/ever-completed history and older authorised queues. Completion and snapshot operations validate active local membership as well as response revisions. Local deletion cancels queued dispatch/retry and invalidates outstanding callback contexts. Detailed schema/API signatures require the implementation-plan contract gate; these port sketches do not authorise guessed migrations. Revision mismatch returns a conflict, never silent overwrite.

### 12.2 SessionAccess

```text
prepareHostSession(host_context, session)
joinWithLinkOrQr(join_artifact, display_name, privacy_acceptance)
bootstrapProvisionalNfcJoin(ndef_metadata, physical_identifier, display_name, privacy_acceptance)
reconcileProvisionalJoin(public_session_ref, evidence, capability) -> authoritative aliases + scoped grant
issueParticipantGrant(validated_join_evidence, access_subject, privacy_acceptance) -> scoped grant
validateGrant(grant, audience, required_scope, authoritative_context) -> verified context | denied
refreshOrReplaceGrant(grant_or_renewed_join_proof) -> replacement grant | denied
revokeGrant(authoritative_scope, reason)
```

The interface supports offline-prepared artifacts. Grant expiry and every closure/archive grace are mandatory finite policy inputs rather than hard-coded durations. Issuance and use fail closed when any required policy, binding, integrity check, or current revocation state is unavailable.

### 12.3 CupResolver and NfcAdapter

```text
classify(read_result) -> tag classification
resolve(identifier, metadata, offline_package) -> assigned | unassigned | unknown | unsupported
stageAssignment(cup_id, sample_id, complete_payload) -> staged intent
advanceAssignmentWrite(intent_id) -> durable lifecycle state
recoverAssignmentIntent(intent_id, fresh_read) -> durable lifecycle state
encodeAssignment(assignment, ndef_allowlisted_sample, protocol_version) -> records
writeAndVerify(records) -> verified result | explicit failure
```

The domain passes only canonical NDEF-allowlisted data to encoding. That may include real `n`/`p` metadata in blind mode, but the adapter MUST NOT fetch results, participant data, credentials, tenant-only fields, or other protected metadata, and MUST NOT invent enum mappings.

### 12.4 ShareTransport and Ingestion

```text
sendShare(operation_id, immutable_envelope) -> durable acknowledgement | retryable error | permanent error
ingestShare(authorised_context, immutable_envelope) -> original/new durable acknowledgement
```

Transport uses the authenticated encrypted channel from section 9.3. Provider timeouts never imply failure or success; retrying the same operation obtains the original result.

### 12.5 Projection and Audit

```text
projectForHost(authorised_context, aggregate)
projectForParticipant(session_access, participant_completion_state)
projectForNfc(session, ndef_allowlisted_sample)
recordAudit(actor, action, target, minimized_before_after)
```

Projection functions use allowlists. Serializing a broad entity and deleting fields afterward is not conformant for blind or tenant-isolated data.

### 12.6 Protection and Erasure

```text
openProtectedLocalStore(platform_key_reference) -> encrypted store | unavailable
encryptAtRest(key_purpose, plaintext) -> versioned authenticated ciphertext
rotateKey(key_purpose, from_version, to_version) -> durable progress
revokeKey(key_purpose, key_version, reason)
requestParticipantAnonymisation(authorised_context, participant_id, policy_version) -> operation
requestSessionDeletion(authorised_context, session_id, policy_version) -> operation
propagateDeletion(deletion_operation_id) -> per-surface progress
applyDeletionManifestOnRestore(restore_id, manifest_version) -> verified result | blocked
```

Protection operations fail closed and never return plaintext or success after an integrity/key failure. Erasure operations derive tenant and target scope from verified authority, are idempotent by operation ID plus immutable scope, expose partial/uncontrolled outcomes, and cannot mark completion until every controlled surface has durable evidence.

### 12.7 Mainland-China reachability boundary

Every mandatory Release 1 online path MUST be reliably accessible from mainland China without a mandatory Google-hosted service or transitive Google-hosted dependency. The assessed path set includes:

- host authentication, entitlement checks required for new-session creation, and account recovery;
- participant session access and authoritative reconciliation;
- explicit result sharing and acknowledgement;
- host portal sign-in, shared-result/history/search views, and administration required for the Release 1 workflow; and
- CSV and printable/PDF export generation and download.

Provider selection MUST inventory direct and transitive runtime dependencies for those paths, including DNS, certificate and key endpoints, identity and challenge services, API gateways, databases and object storage, CDNs, fonts, email links, analytics, crash reporting, monitoring, and download delivery. A dependency that is optional in the product design MUST fail without blocking, corrupting, or falsely acknowledging a mandatory user path. Offline creation, prepared participation, NFC resolution, capture, completion/local reveal, and review remain independent of this online reachability boundary.

Acceptance evidence MUST record repeated end-to-end tests over real mainland-China networks on supported devices, including test date, broad region and network class, DNS/TLS outcome, latency/reliability observations, each required path above, failures/retries, and the dependency versions/endpoints exercised. A VPN, proxy, simulated location, provider assertion, or testing only from outside mainland China is not sufficient evidence. No fixed provider or numerical service-level threshold is selected by this contract; the approved release task must define measurable pilot thresholds without weakening the Product Specification.

This boundary is provider-neutral. It does not require physical hosting in mainland China, make a legal/regulatory-compliance claim, or authorise a provider choice. Hosting jurisdiction, licensing, data residency, and legal review remain separately governed decisions.

## 13. Fresh Release 1 schema and forward-migration contract

### Installation-local integration extension (R1-137)

Before the later encrypted production boundary below, the approved isolated
candidate initializes `cup_sessions_v1.db` using the reviewed installation-local
schema. This is ordinary Expo SQLite, not satisfaction of production encryption,
service authorization, tenancy, upload or migration requirements. It never opens,
imports, repairs, resets or aliases either historical session database. The main
`cup_app:user_profile` is retained unchanged when valid; missing identity uses
the existing secure initialization and invalid identity fails closed. Experiment
profile identity and old ownership are never imported.

The current complete bundled non-internal schema fingerprint, user_version 8,
integrated marker version 4 and foundation marker version 1 are required. Only
the exact reviewed integrated v1 (marker1/user_version5), v2
(marker2/user_version6) or v3 (marker3/user_version7) schema may upgrade to v4, in one exclusive transaction
preserving business and recovery rows. An older binary rejects the newer store;
there is no downgrade/reset or prototype import. A truly empty store initializes
atomically with its integrated marker written last; partial, unknown or weakened
existing schemas fail closed without repair. See `DATABASE_SCHEMA.md` and
`src/data/integratedSessionSchema.js` for the exact manifests and recognized
upgrade paths, not a generic forward-migration mechanism.

For this enrolled local policy, sample identity is the session reference plus
immutable two-character code, never the ordinal/count hint. Proven participant
and creator local tasting removal clears only that actor's target results and
retains its known card grey, superseding older participant-delete descriptions
in section 2.2 only for this policy. Active membership, durable removal generation,
actor/incarnation and saved-response coverage bind completion/reveal and stale
operation rejection. DRAFT physical removal is a separate purpose-bound verified
clear; it retires the assignment/code and does not reclaim issued codes. No
completion/removal transition grants setup authority or upload permission.

The R1-138 explicit Quick exception consumes the sole sample's durable verified
addition proof, bound to current creator/issuer incarnation/issued operation and
roster generation. Existing setup Lock and sole activation commit together;
neither a route flag nor write success grants assessment access. First transition
requires blank never-started setup; replay requires the original existing active
target and unchanged tasting-removal epoch, never restoring removed results or
activation. Actor/UI-current checks apply before commit and acknowledgement.
No schema, NFC payload, upload, response/history event or global DRAFT-read
permission changes. Normal sessions keep explicit Lock and scan activation.

The pre-release `cup_user_test.db` and related prototype stores are disposable implementation evidence, not a production predecessor schema. Release 1 MUST initialize a distinct, fresh encrypted database and MUST NOT open, import, transform, alias, or expose prototype records through an importer or user-facing migration flow. This contract does not authorise deletion or mutation of any existing prototype data; preservation or archival outside the Release 1 product is a separately scoped operational choice.

### 13.1 First production schema initialization

1. Use a distinct production database identity/path or namespace so an installed prototype store cannot be mistaken for the Release 1 store.
2. Provision the platform-secured key and prove authenticated encryption before creating or accepting sensitive production data. Failure is closed; no plaintext fallback is permitted.
3. Create the complete first production schema, constraints, form registry, schema-version metadata, and deletion-manifest boundary atomically or with restart-safe initialization.
4. Validate foreign keys, uniqueness/normalization rules, required finite policy configuration, form-definition hashes, and encryption before marking initialization complete.
5. A failed or interrupted initialization is retried idempotently or replaced only as an empty uncommitted production store. It MUST NOT expose a partially initialized store.
6. Prototype data remains outside the Release 1 read/write path. The application presents no import, upgrade, mapping-ledger, rollback-database, or legacy-resolution UI.

### 13.2 Forward migrations from the first production schema

Every production schema version from the first Release 1 schema onward MUST support controlled forward evolution:

- record the source and target schema versions and exact migration identity;
- use a transaction or restartable, checkpointed, idempotent batches;
- preserve all production records and stable identifiers unless an authorised deletion/anonymisation operation applies;
- validate row counts, content hashes where defined, foreign keys, normalized identifier uniqueness, form registry integrity, deletion manifests, and projection rebuilds before read cutover;
- keep a recoverable encrypted pre-migration backup or transactional rollback path under finite backup policy, without creating plaintext temporary artifacts;
- prevent concurrent old/new writers from interpreting partially migrated state;
- fail with the prior production schema/data recoverable and no partial read cutover; and
- require a separate reviewed task before any destructive schema removal, compatibility break, or rollback-window expiry.

Forward migrations never synthesize participant grants, access subjects, capability proofs, consent, share operations, or authority. New required fields use an approved deterministic derivation or an explicit unresolved/quarantined state; they are never guessed from similar content.

### 13.3 Security, deletion, and recovery

- Production backups, checkpoints, rollback artifacts, quarantine, and temporary migration copies MUST be encrypted before containing sensitive data, use purpose-separated keys where applicable, and follow finite expiry/deletion policy.
- Production cutover and new writes are blocked if protected storage or required finite participant-access, retention, deletion-processing, backup-expiry, audit-retention, or revocation-propagation policy is absent or invalid.
- Every restore applies the latest deletion manifest before any record or projection becomes readable. Replaying a migration, backup, outbox item, or read-model build cannot resurrect deleted or anonymised data.
- Migration/quarantine data remains tenant-isolated and participates in deletion/anonymisation propagation. Ambiguity does not extend retention or bypass a deletion request.
- Recovery evidence records the exact schema version, backup/checkpoint identity, key version, validation result, and cutover state without logging protected content or credentials.

## 14. Current prototype conflicts and disposition

This table records the earlier baseline audit, not a fresh audit of the reviewed 18 October phone stack. Some gaps have since been addressed in unmerged work. Reconcile each row against the exact selected source commits through the [implementation plan](SESSION_SCREEN_STATE_IMPLEMENTATION_PLAN.md) before assigning implementation; neither this historical evidence nor a phone check establishes production conformance. The approved installation-local stage in section 2.2 preserves existing test data and does not authorize a reset through the later fresh-production-schema boundary.

| Evidence | Conflict | Classification | Required follow-up |
| --- | --- | --- | --- |
| `samples` represents a cup-like row and stores `cup_uuid` | Product requires Sample separate from reusable Cup and Cup Assignment | Foundational implementation gap | Implement the separate entities in the fresh production schema; do not import prototype rows |
| `cupping_form` and `cupping_mode` are stored per sample | Both are session-level product contracts | Prototype implementation defect | Implement them at Session level in the fresh production schema |
| No Organisation, User, Participant, Response, Share Operation, or Audit Event tables | Required ownership, consent, tenant, and traceability boundaries are absent | Foundational implementation gap | Add in sequenced tasks |
| Prototype entry IDs may fall back to timestamp plus `Math.random` | Not a reliable collision-resistant offline identity contract | Implementation defect | Use cryptographically random UUID generation and fail closed |
| Session NDEF reference generator may fall back to `Math.random` | Session reference must be unguessable or verifiable | Security defect | Require secure randomness; no insecure fallback |
| Feedback/defect saves persist rows but do not implement a unified response revision/event acknowledgement contract | Cannot yet prove all acknowledged observations or conflict handling | Reliability implementation gap | Introduce transactional event plus projection boundary in the fresh production schema |
| Flavour and feedback rows include temperature/time snapshots | Release 1 must not present note time as sensory data; validated sensor provenance is Release 2 | Out of Release 1 behavior | Do not reproduce this prototype behavior in the production schema |
| Current database has no durable outbox, consent snapshot, or idempotency key | FR-064 is not implemented | Implementation gap | Implement explicit consented Share Operation/outbox later |
| Current data has no participant-completion projection boundary, server-side blind response projection, or tenant boundary | Broad UI objects or API responses could expose coffee metadata early even though raw NDEF4 is an approved exception | Security implementation gap | Enforce completion-aware allowlisted app projections and service authorisation/filtering |
| Current local database does not evidence encrypted storage or platform-secured keys | Sensitive offline data may be readable outside the application boundary | Security implementation gap | Initialize and verify the section 9.3 fresh protected production store before production capture |
| Current prototype has no service-issued participant grant, revocation state, or finite access-policy enforcement | NFC/session references could be mistaken for authorisation | Security implementation gap | Implement section 10.3 issuance/verification before service participant access |
| Current prototype has no idempotent deletion/anonymisation operation or cross-surface tombstone propagation | Retained projections, outbox data, exports, or restores could resurrect deleted data | Privacy implementation gap | Implement section 9.4 lifecycle and restore manifests before production retention claims |
| Current README contains obsolete NDEF4 sample colour `k` | Canonical NDEF protocol removed the field | Documentation defect | Reconcile README in R1-003; runtime references remain a later implementation defect |
| Current implementation recognizes only NDEF form value `1` | Release 1 also requires approved `f=2` for SCA Legacy 2004–2023 | Implementation gap; FR-028B policy resolved | Implement the immutable two-entry registry and visibly reject all unsupported values |
| Reopen duration, participant expiry, retention, tag protection, export schema, and PDF delivery are unspecified | Values materially constrain product policy | Unresolved product decisions | Keep configurable/null and escalate through PM |

## 15. Testable invariants

Subsequent implementation tasks MUST provide automated evidence for applicable invariants.

### 15.1 Domain and production-schema lifecycle

1. New domain IDs are valid cryptographically generated UUIDs and remain stable across restart and retry.
2. `public_session_ref` is distinct from the domain ID, protocol-valid, and securely generated.
3. A session has exactly one immutable form/version after the first Response and one identity mode.
4. A Sample can have many assignments; a Cup cannot have two active assignments in one session.
5. A Response references exactly one participant, Sample, assignment, and form version.
6. First production launch creates a distinct encrypted schema and never opens, imports, mutates, or deletes a prototype store.
7. Re-running fresh-store initialization or a production forward migration produces no duplicates and no additional semantic changes.
8. A failed production forward migration leaves the prior production database recoverable and no partial read cutover active.
9. `public_session_ref` normalization accepts case/surrounding ASCII whitespace only as specified, rejects every malformed/sentinel value, and enforces one global authoritative Session; generated collisions retry without overwrite.
10. Equivalent provider renderings of the same tag UID produce the same `tag-uid:<hex>` value; malformed identifiers and cross-kind lookalikes are rejected.
11. Production session/tag identifier collisions are rejected without overwrite; neither scan nor join resolves an ambiguous or quarantined identifier.

### 15.2 Offline durability

12. Killing and restarting after an acknowledged edit restores the event and current projection.
13. Failure before transaction commit does not acknowledge or expose a partially saved edit.
14. Session creation, prepared join, scan resolution, capture, editing, completion, and local review work with network disabled.
15. On a fresh device in airplane mode, one valid supported NFC read atomically creates a provisional Session/Sample/Cup Assignment/participant/Response with the registry-pinned form version and opens only that cup.
16. Repeating the same cold scan before and after restart reuses every provisional mapping and creates no duplicate entity or Response.
17. Reconciliation of a matching authoritative package is idempotent, preserves all local event/response/share IDs and revisions, and enables the scoped service grant without uploading results.
18. Reconciliation mismatch, revoked/unknown session, identifier collision, or ambiguous form version preserves local observations, exposes a blocked/conflict state, and never guesses an authoritative mapping.
19. Unknown, unassigned, unsupported, and ambiguous scans never open a guessed sample.
20. Interrupted `sharing` state recovers without a new consent operation or duplicate snapshot.

### 15.3 Assignment write and recovery

21. Before activation, the last verified assignment remains active and a candidate-only payload never opens tasting on the host device.
22. Crash/restart tests at each boundary—before/after staging, persisting `writing`, physical write completion, persisting `written_unverified`, read-back, persisting verification, and activation commit—produce only the documented state and never report premature success.
23. Recovery resumes a separate physical rescan. A candidate match verifies exactly once but does not activate until explicit session Save; a prior/other payload remains unfinished, retains only previously verified applicable evidence and cannot silently trigger rewrite or readiness.
24. Retrying a staged or interrupted write reuses the candidate ID and intended payload hash and cannot create two active assignments.
25. Stage failure never writes. Leave/restart preserves intent and resumes separate rescan verification, not rewrite. Whole local-session deletion instead discards pending verification without tag changes; physical removal/reassignment remains a distinct verified NFC workflow.
26. Initial assignment with no last verified payload resolves `unassigned` through every pre-activation/failure state.

### 15.4 Sharing and conflict

27. No outbox item exists before explicit **Share results** consent.
28. Consent, all-Response aggregate cut, revision vector, exact canonical bytes/hash, Share Operation, and queued state commit atomically.
29. A concurrent edit to any Response is wholly before or after the snapshot transaction; the captured participant revision/vector and event sets never form a torn cut.
30. All retries reuse the Share Operation ID, exact stored canonical bytes, and snapshot hash.
31. Independent mobile and service implementations serialize the section 8.1.1 fixture to exactly the displayed bytes and SHA-256 digest; property vectors cover object-key order, response/event sorting, Unicode, timestamps, null/omitted fields, number formatting, and invalid values.
32. The service rejects a client hash that differs from its independently canonicalized/recomputed digest and rejects unsupported canonicalization versions.
33. Replaying the same operation/event returns the original acknowledgement and creates no duplicate result/event.
34. Identifier reuse with different content is rejected and preserved as a conflict.
35. Edits after sharing are not uploaded until another explicit share action.
36. Excluding a result changes aggregates but retains raw data and creates an Audit Event.

### 15.5 Blindness, privacy, and tenancy

37. Before this participant explicitly completes a blind Session, protected coffee metadata is absent from participant-facing UI/accessibility output, page titles, URLs, notifications, cached previews, ordinary diagnostics, analytics, and participant network responses. Encrypted local storage may retain real NDEF4 `n`/`p`, but only the neutral projection reaches those surfaces.
38. Blind NDEF4 may contain real coffee name/origin `n` and process `p` with `m=b`, but contains no result, note, participant data, completion/reveal state, share state, credential, access grant, tenant secret, or device secret. A third-party reader can inspect the allowed raw metadata and is outside the Release 1 threat model.
39. Explicit current-revision/coverage completion and reveal commit atomically offline and survive restart. Saved actual score/note edits and participant membership changes reopen/re-hide; unsaved/discarded edits do not. Ever-started/ever-completed history prevents preparation/setup bypass. No transition creates upload consent, network work or a tag rewrite.
40. A provisional-local record cannot call service APIs; a reconciled session-scoped participant grant cannot read or share another session.
41. Cross-organisation identifiers supplied by a client cannot escape server-side tenant scoping.
42. Free-text notes and protected sample identity never appear as analytics properties.

### 15.6 Protocol boundary

43. Notes, scores, participant data, and share state never enter NDEF.
44. Failed/interrupted writes remain visibly unverified and never report assignment success.
45. A production write or cold bootstrap for a form without one approved, unambiguous NDEF-to-form-version mapping is blocked.
46. Physical NFC behavior is verified only with recorded device, OS, tag, firmware where relevant, and scenario evidence.

### 15.7 Provisional authority and timestamp canonicalization

47. A cold bootstrap persists the exact provisional shapes from section 5.12: Organisation, Host, and assigner references are null/absent as specified, provenance is present, and no fabricated authority identifier exists.
48. Authoritative repositories, host/portal queries, aggregate/export paths, and readiness checks return no provisional entity; only a validated, atomic, idempotent alias/promotion transaction makes an authoritative graph available.
49. Independent implementations produce every accepted `cup-time-ms-v1` output and reject every invalid vector in section 8.1.1 exactly as specified; equivalent UTC/offset/fraction inputs normalize to the same 24-byte ASCII timestamp.
50. Independent mobile and service implementations hash the revised timestamp-bearing fixture to `95faf8ed77cc827f4840a918d9e410ac859c5cb26d1a4ccdf42788b1582d3187`; changing only an accepted equivalent input representation before normalization does not change the canonical bytes or digest.

### 15.8 Security, grants, erasure, and production migration

51. Representative mobile database, offline-package, private-response, outbox, quarantine, export, and production migration/rollback files reveal no sensitive fixture without the correct protected key; credentials/grants cannot be recovered from the bulk store, general preferences, logs, analytics, crash reports, clipboard, or ordinary backup.
52. Representative service primary data, object/read-model data, queues, quarantine, exports, replicas, and backups are encrypted at rest, and captured mobile/service, portal/service, service-to-service, export, backup, key-management, and administrative traffic reveals no plaintext sensitive fixture.
53. An invalid certificate/peer, attempted plaintext or downgraded transport, unavailable secure store/key, failed unwrap, altered ciphertext, or failed integrity check denies the operation without plaintext fallback, stale decrypted display, ciphertext overwrite, or false save/share success.
54. Key-purpose and environment separation prevents a credential/export/backup key from decrypting primary data; rotation is restartable and idempotent, new writes use the current version, and a revoked key cannot protect new writes.
55. Production grant issuance rejects an absent policy, null/infinite/non-positive lifetime, already-expired result, or expiry beyond the configured Session/access boundary; every issued grant has a finite `expires_at` and policy version.
56. Tampering or using a wrong issuer, key/version, audience, tenant, Session, access subject, bound device, scope, time window, or request-specific Share Operation/hash is denied without protected data or resource-existence detail.
57. Expired or revoked grants and grants for a closed, archived, or deleted Session follow the mandatory access-state matrix on every service participant read, share, grant refresh/replacement, reconciliation continuation, and deletion-related participant request; an unset matrix/duration denies that service operation. The local offline `completeParticipantAndReveal` transaction is not a service operation and is never governed or blocked by grant/access-state validation.
58. Refresh/replacement repeats current validation, produces a new random grant ID, and revokes/replaces the old grant within the finite overlap bound; an expired or revoked grant alone cannot refresh or extend itself.
59. Local reveal is current-revision/coverage scoped. Saved changes re-hide, not service grant/host-global lifecycle claims. Participant service responses remain blind-safe, and tests distinguish visual re-hiding from erasure of already-seen knowledge. Current-version upload success cannot be restored by a stale acknowledgement.
60. Replayed authorised issuance is idempotent or rotates under the replacement rule; bounded/rate-limited guessing receives generic non-enumerating responses, and raw references, capabilities, grants, names, or protected identities never enter security logs.
61. Participant display-name anonymisation removes the name from all controlled primary, raw, projection, cache, queue, quarantine, export, replica, production-migration, and applicable synchronized local surfaces while preserving response semantics and only the minimized audit/tombstone fields from section 9.4.
62. Session deletion propagates to every controlled surface, revokes grants/download links, and creates a compact tombstone that rejects a late queued/replayed share and prevents read-model, production-migration, or backup restore from resurrecting content.
63. An unreachable participant device, externally downloaded export, or other uncontrolled surface yields an explicit `partially_blocked` limitation rather than false completion; later authenticated synchronization applies the applicable tombstone without claiming authority over never-shared private local results.
64. A restore applies current deletion manifests before serving any query; quarantined data and backups expire or become cryptographically unreadable under finite policy and cannot bypass an authorised deletion through replay.
65. Retrying one deletion operation with the same immutable scope is idempotent; reuse with altered tenant/target scope is rejected, and completion evidence/audit contains no deleted payload, display name, note, protected identity, or grant.
66. A production forward migration cannot cut over while protected storage or any mandatory finite policy is unavailable, does not synthesize grants/consent/authority, and leaves no newly created plaintext backup, checkpoint, quarantine, rollback, or temporary artifact.

### 15.9 Mainland-China accessibility

67. Repeated real-network checks from mainland China complete host authentication/account recovery, session access/reconciliation, explicit sharing, portal use, and export generation/download on supported devices, with dates, broad regions/network classes, endpoints, latency/reliability observations, retries, and outcomes recorded.
68. The direct and transitive runtime dependency inventory for every mandatory path contains no mandatory Google-hosted endpoint, SDK call, font, identity/challenge service, CDN, storage/download route, analytics, crash-reporting, monitoring, DNS, or certificate dependency.
69. Blocking or making unavailable each optional analytics, crash-reporting, monitoring, or font dependency leaves every mandatory user path functional and never produces false authentication, reconciliation, sharing, portal, or export success.
70. Mainland-China evidence distinguishes actual network testing from VPN, proxy, simulation, or provider claims and makes no inference of physical mainland hosting or legal/regulatory compliance.

## 16. Dependency map for subsequent tasks

```text
secure identifiers + fresh encrypted schema/forward-migration foundation
        |
        +--> organisation/host/session domain
        |        +--> offline host session preparation
        |
        +--> sample/cup/assignment split
        |        +--> NFC registration/write/verify
        |        +--> NFC/QR/manual offline resolution
        |
        +--> participant/response/event store
                 +--> form implementations and autosave
                 +--> completion and local review
                 +--> explicit consent + durable outbox
                          +--> idempotent ingestion
                                   +--> portal projections
                                   +--> exclusion/audit
                                   +--> CSV/PDF/history

blind-safe projection and tenant/session authorisation span every branch
mainland-China reachability and dependency review span every online branch
the immutable assigned-form registry and reviewed activation gates control NFC writes/bootstrap
```

Recommended sequencing:

1. Secure identifier primitives and fresh encrypted production schema with forward-migration/recovery foundations.
2. Session-level form/mode, Sample/Cup/Assignment separation, and first-schema validation.
3. Participant, Response, append-only Tasting Event, and transactional acknowledgement.
4. Versioned offline package plus NFC/QR/manual deterministic resolution.
5. Completion-aware blind participant projections and session/tenant authorisation, reviewed for security/privacy.
6. Explicit Share Operation/outbox and idempotent ingestion.
7. Portal read models, exclusions/audit, history, and exports, followed by end-to-end mainland-China dependency/reachability validation.

Form-specific implementation can proceed only with approved immutable definitions. Sections 2.1 and 10.1 assign `f=1` SCA CVA, `f=2` SCA Legacy 2004–2023 and the additive `f=3` Custom - Square Mile contract. An implementation must keep f=3 locally unsupported for reading, bootstrap, dispatch, selection and writes until the complete FORM-SQUARE-MILE-006 activation gates pass; the exact candidate/released registry status is recorded in that task rather than inferred from contract allocation. Contract allocation alone must not activate an unfinished route or store. After that reviewed activation, production coverage includes the exact f=3 pin as well; every other/locally unsupported value still fails visibly. Historical section14 audit observations describe earlier implementation gaps, not a competing form-allocation authority.

## 17. Incremental UI consumption

This contract does not redesign UI. Existing Home and Cupping screens can adopt it incrementally:

- Home reads a Session projection and explicit Cup resolution state instead of inferring product state from prototype rows.
- Cupping reads one session-level form/version and identity mode, a participant-safe Sample projection, and a Response projection.
- Existing save controls call the transactional event boundary and show saved only after durable acknowledgement.
- The original session-level Complete Session / Scan Cup footer is retained. Completion atomically reveals current local revision/coverage; saved edits/membership changes reopen/re-hide. No extra completion action appears above scores. COMPLETE retains Scan Cup and the original neutral-grey Upload control; explicit Upload / Share results alone creates consent/outbox.
- Status elements map to `private/local`, `complete`, `queued`, `sharing`, `shared`, and `failed` without changing visual styling in this task.
- Active Session and future portal views consume only authorised projections; host aggregates contain only explicitly shared results.
- Scan flows consume the four explicit resolution outcomes and retain the current manual fallback route.

Any visual or navigation change requires its own scoped task and UI-guidance review.

## 18. Conformance evidence required

An implementation claiming conformance MUST identify the exact commit and provide:

- fresh encrypted first-schema initialization and production forward-migration tests, including restart, rollback/recovery, deletion-manifest application, and content reconciliation, plus evidence that prototype stores are neither imported nor deleted;
- transaction/crash-recovery tests for acknowledged observations and outbox creation;
- offline end-to-end tests for the prepared host and participant flows;
- idempotency, replay, divergent-content, and conflict tests;
- completion-aware blind projection and tenant/session authorisation tests at UI/accessibility/cache/diagnostic and serialization/API boundaries, including the explicit raw-NDEF exception;
- NDEF serializer/parser conformance tests and real-device evidence where physical behavior is claimed;
- real mainland-China network evidence for every section 12.7 path and its complete direct/transitive dependency inventory; VPN/proxy/simulation-only results are identified as insufficient;
- review by an independent architecture reviewer and security/privacy reviewer;
- explicit limitations for unresolved policy parameters, provider selection, mainland hosting, and legal/compliance conclusions.

Passing a JavaScript bundle, simulation, or mocked NFC payload alone does not prove local durability, native NFC behavior, offline readiness, blind isolation, or pilot readiness.
