# UI-LEGACY-APPEARANCE-001 — Legacy tasting form mockup

- Status: Owner approved expanded design, 1 December 2026; implementation assigned separately as UI-LEGACY-APPEARANCE-002.
- Objective: Show a complete Legacy tasting-form proposal using approved CVA visual simplicity as a reference while retaining distinct Legacy inputs.
- Authority: PRODUCT_SPEC §6.6 Legacy quality scales/cup checks/independent form semantics; UI_STYLE_GUIDE; current LegacyCuppingScreen input order as descriptive reference.
- Author: PM, design coordination only. No production implementation assigned.
- Scope: This record and thread-scoped legacy-clean-form-proposal.html. Seven quarter-point quality rulers with exact-choice panel, Dry/Break intensity, aroma qualities notes, Acidity intensity, Body level, Uniformity/Clean Cup/Sweetness, flavour notes, bean severity/roast observations and shared defect notes. Five-cup illustrative sample, all quality marks8.00, all qualifying checks, no defects; total86.00.
- Presentation proposal: Quiet coffee identity header, matching notes titles/surfaces, coloured descriptor pills, expandable defects and simple footer. Omit extra inline form/provenance paragraphs and unavailable temperature in the proposal; these Legacy presentation changes are NOT yet authorised for production. No new input type or scoring policy. Existing Legacy non-five-cup/extended-scale qualification requirements remain authoritative until explicitly approved otherwise.
- Non-scope: App source, pin/calculation/storage/NFC/permissions, CVA changes, native or device operations, release, PDF/Drive updates. No invented brand-new workflow or full simulator screenshot claim.
- Acceptance: Complete inspectable proposal; ruler opens exact quarter-point choices, quality selection updates its preview total. Cup/defect fixtures are display-only, not a substitute for actual validation. Preserve all source-derived normally visible Legacy inputs, no extra helper copy without owner approval. Original app remains unchanged.
- Review/validation: Markup/JS syntax and local interaction checks; owner design review pending. Native/accessibility/NFC/full workflow/release gates N/A to display-only artifact, not waived for implementation.

## Mockup handoff

## Owner approval and implementation assignment

Andrew approved the expanded `legacy-defects-open.html` proposal with “Ok, i like it. Implement this design please.” Implementation is bounded by UI-LEGACY-APPEARANCE-002, initially committed at `f34bf6d` on `codex/ui-legacy-appearance-002`, based on main `fc73af4`. Production acceptance remains separate from design approval. Preserve Legacy scales, cup checks, deductions, persistence, privacy and existing native exact-score selector. The approved clean tasting footer extends the CVA presentation exception to Legacy through a narrowly reviewed PRODUCT_SPEC §6.6 update; qualification in existing result information/export/history remains intact. Independent QA/UX/privacy-boundary review and controlled release gates are assigned to separate agents. No new native build or TestFlight upload is implied.

## Original proposal validation

Complete proposal created with all seven rulers, four source-derived observation scales, three cup-wise scoring sections, source-specific notes and an expandable Defects section. Selected quality scores8.00 and three perfect cup components total86.00 for five cups. Clicking a ruler opens exact0.25 choices (ordinary6.00–10.00 with explicit lower-range reveal); selection updates its mark, tick and illustrative total. Intensity choices update their local observation display only, not score. Cup and defect selections remain static display fixtures: no full validation or fake saving is represented, severity is absent in the no-bean-defect example as in the app. All changes are proposal-only; production Legacy still has its existing presentation. Syntax and seven-ruler/four-observation markup checks PASS. Intensity choice layout stays inside its own column at narrow widths. Native rendering/accessibility/workflow acceptance unverified; owner review pending.
