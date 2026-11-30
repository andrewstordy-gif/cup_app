# UI-SESSIONS-004 — Sample-count design proposal

- **Status:** Design only; owner requests a proposal, 30 November2026. Implementation not authorized by this record.
- **Authority:** PRODUCT_SPEC §6.8 independent local session membership and truthful UI; approved Quiet rows and UI-SESSIONS-003 ordinal removal; existing UI style guide.
- **Objective:** Add a quiet `N samples` count to each existing Quiet rows list item, with correct singular/zero wording and accessible text. Compare placement with form/type versus alongside date/state, without restoring generated ordinal or storage captions.
- **Scope:** PM-owned thread visualization and this design record only. No app source, repository/data API, phone, Metro, release or persistent cupping-data changes.
- **Count meaning proposed:** Number of distinct samples currently included in this device's saved session copy, never physical cup count, inferred host roster, number completed or NDEF announced total. Participant devices may have fewer samples than a creator. Exact membership projection must be audited before implementation; no speculative count from unavailable cloud or private device reads.
- **Examples:** Mock counts4/6/1 are illustrative, not inspected values from Andrew's phone. Zero draft uses0samples; one uses1sample. Existing search/open/local delete behavior retained in the mockup.
- **PM/design author:** /root (design-only, non-production). Owner chooses placement before a separately scoped implementation and independent review/protected integration. Runtime base162fd3f3558e3ed6a5e95f2c9fe98cec4221833a remains unchanged.
- **Acceptance:** Two focused Quiet rows placement variants; no new large badge or icon; original date/state/name/form/type/delete/search/Add visible, count text wraps on small widths and enlarged text. Design evidence and owner choice follow.

## Handoff

Pending mockup and local responsive/interaction checks. No native/VoiceOver/NFC or full product acceptance implied. Production review/release gates N/A to the design artifact, remain mandatory for later implementation.
