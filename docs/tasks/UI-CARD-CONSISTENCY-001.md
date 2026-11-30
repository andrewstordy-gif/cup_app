# UI-CARD-CONSISTENCY-001 — Cross-form card styling and empty-state audit

- **Status:** Read-only audit completed30 November2026. Andrew subsequently chose CVA styling for BOTH cards, supported note boxes visible when empty, and small implementation stages with an owner check after each. This overrides the audit's original Legacy-reference recommendation. Stage1 assigned under UI-CARD-CONSISTENCY-002, Legacy core empty-note boxes only; no simultaneous typography/redesign/CVA-cache work.
- **PM/reviewer:** /root source audit; different instance legacy_card_review independent audit. Neither changed production files or ran app tests for this inspection.
- **Baseline:** clean normalmain dea72c9a12226575f878d7b81f122fcd0411e36e, source read directly. UI-LEGACY-009 drawer remains Legacy-only; CVA whole-drawer alignment/detail-refresh stage is still pending. Shared score info and canonical CVA pill gap already integrated.
- **Authority:** PRODUCT_SPEC §6.6 independent form/source meaning and §6.8 identity/inactive/revision rules; UI_STYLE_GUIDE. Legacy response.notes is potentially mixed General notes; do not rename it Flavour-only based on input placeholder or mockup fiction. No new fields/score interpretation authorised by this audit.
- **Owner screenshot:** `/Users/andrewstordy/Downloads/Screenshot 2026-11-30 at 11.57.41 2.png` shows Legacy Fragrance/Aroma with saved note and apple/vanilla pills, followed by Cup assessment; General notes absent. Heading-right circled i is visible as intended, but no dialog interaction acceptance inferred. Screenshot is local, not committed/hosted. Current code omits empty sections; actual phone database was not inspected to infer note contents.

## Source styling differences

**Progress after owner lunch check,30Nov:** Normalmain is now d43c64e533d16f5e530bd5975ce4528ffd02a26e, clean. Stage1 persistent Legacy note boxes, Stage2 CVA-style Legacy note surfaces, shared circled info and compact grey defect pills are integrated. Andrew reports the pill looks good; this is not whole-card or all-surfaces acceptance. The table below is the historical audit baseline, not a claim these completed differences remain. Current outstanding alignment: outer radius/border; section padding/headings/within-group spacing; identity value16vs18 and expanded final score30vs44; some header/chevron affordance/spacing; canonical CVA empty-group handling and its separately scoped fresh-detail context. Suggested next coherent stage is Legacy frame/section typography to CVA reference, with owner check, followed separately by CVA supported empty-note/context work. Preserve independent form data/labels and existing approved note/pill styling.

| Aspect | Legacy | CVA |
| --- | --- | --- |
| Card radius / border |18 / border#dddddd|14 / quietBorder#d7dadd|
| Section padding |16×scale|14×scale|
| Section caption |12/600, letterspacing1.2|12/600, letterspacing0.3|
| Coffee/process values |18/600|16/600|
| Note text |18/600|15/600|
| Note surface |input#f4f5f6, padding10, radius8|panel#eef0f2, padding12, radius10×scale|
| Note-to-pill gap |10×scale|canonical10×scale; historical8×scale|
| Expanded final score |44/800|30/800|
| Defect pills |15/600, mixedcase, icons/exactcupnumbers|11/600, uppercase, noicons/cupnumbers|
| Note section divisions |Separate sections/dividers per source|Groups share one containing section|
| Empty notes |Optional aroma/general/roast sections omitted|Canonical cvaNoteGroups filters empty; historical two boxes show No notes saved yet.|
| Expand affordance |24glyph, explicit44 minimum|22glyph, hitSlop8, noexplicit44 minimum|

Already shared: rotated numeric typography, two-decimal display, coloured KeywordPillRow, trailing physical-count subtitle, and shared heading-right circled information control. Some header padding/edit-control/state differences remain; preserve permissions and source-specific states while aligning visual treatment.

## Necessary form/source differences

**Defect-description display audit,30 November2026:** Andrew asks whether text entered in “Describe the defect…” is visible on both cards. Read-only audit of clean main `838aec69d63240f5146a1c3f8653cbe7dbb7a99d` confirms Legacy projects saved `response.defect_description` to `presentation.defectNotes` and renders a separate “Defect notes” section only when non-empty. Existing actual-component `legacy-sample-card-check.js` PASS, including exact saved shared-description rendering and non-attribution to bean defects. CVA repository `getSampleDefects` supplies `defectDescription` from canonical and historical records, but CoffeeSampleCard never renders that field: it displays selected bean/roast pills only. This is a CVA presentation omission, not evidence that saved notes were lost. No production changes or device-data inspection performed. Add the existing shared description as neutrally labelled Defect notes in a separately scoped card stage; do not call it roast-only or create a new data field. Legacy absence on Andrew's particular card still requires checking whether that assessment contains a saved non-empty description; the software probe does not establish his device contents. UI-CVA-010 freshness is integrated through PR40; owner freshness check remains pending and supported empty-note work remains separate.

- Legacy seven quality attributes vs CVA eight; do not add/drop/recompute qualities for visual symmetry.
- Legacy Cup assessment values have their independent canonical components; CVA has its own deductions, not that same component table.
- Legacy aroma_qualities and mixed notes differ from canonical CVA's source-specific noteGroups (fragrance_aroma, flavor_aftertaste, acidity, sweetness, mouthfeel, overall, general_affective_notes). Preserve all recorded sources.
- Dedicated Legacy roast_level_note may be displayed when actually saved; canonical CVA has no separate roast-notes field. Do not fabricate a CVA box implying an existing recording source.
- Open-only Legacy and CVA Blind/Open permissions are outside styling scope. No identity exposure to obtain symmetry.

## Proposed implementation order

**Latest owner acceptance,30 November2026:** After PR44/main `aa7b052b9906f83592d9a9cf14c89ae23ed16c95` was served by Metro and reloaded while connected, Andrew confirmed “Yes, that looks right on both cards.” This accepts the corrected UI-CARD-CONSISTENCY-007 notes presentation on CVA and Legacy: only normally visible tasting-form note inputs appear, with their empty boxes retained. The broader all-manifest-fields interpretation in UI006 is superseded. UI-CVA-010 notes freshness was also explicitly accepted earlier (“changes to the notes seems to work”). The source/notes consistency stages below are historical sequence, not remaining work. Next queued UI work is a Sessions-list design proposal before implementation (SPRINT-001); no further drawer source change is authorized by this acceptance alone. Software/owner appearance acceptance does not certify physical NFC, native accessibility or full V1/pilot readiness.

**Owner checkpoint,30 November2026:** After protected PR39/main `cfc6c89a2478114f14c02ce30016f7aa363550a1` and normal-main Metro refresh, Andrew reports completed Legacy cards initially expanding “seems to work”. This accepts the bounded UI-LEGACY-010 expansion behavior on his development app, not all drawer styling or full release/NFC validation. Passive footer cleanup is also integrated (UI-SESSION-COPY-001/PR38). Next remaining card work is separately scoped CVA fresh-detail context and supported empty-note presentation; Sessions-list design follows completion of Session Details as recorded in SPRINT-001.

1. Use CVA as the owner-selected visual reference for note typography/background/padding/radii, section spacing/headings, expanded final-score size and controls. The earlier Legacy-reference recommendation is superseded. Apply in small separately checked stages without changing input/data meaning.
2. Always show each form's supported core note sections, including empty notes with neutral `No notes saved yet.` rather than omitting them. These are read-only summary boxes, not new editable inputs. Empty must remain distinct from loading/error; no invented pills. Do not treat missing defect judgments as assessed none.
3. CVA drawer work explicitly includes its already-recorded detail-context refresh/cancellation dependency: current detailData.loaded prevents same-sample edits from reloading and can retain stale details if component reused. Assign/validate that boundary separately before richer defect/cup projections; do not perform incidental cache/storage fixes in a style-only task.
4. Match defect presentation with existing glyphs/cup sources and source-faithful neutral descriptions; preserve canonical deductions/provenance. Keep roast observations before final score. No new roast-note capture/schema/versioning in presentation work.

Before production work: create or approve a bounded implementation task, isolate branch, assign temporary author and different independent reviewer, record appropriate tests/visual limitations and protected-release gates. This audit does not waive those gates or represent native layout/accessibility verification. Deferred Legacy score-population feedback TF-LEG-006 remains feedback-only; this audit does not authorise that fix.
