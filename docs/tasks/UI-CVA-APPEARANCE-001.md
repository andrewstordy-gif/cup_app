# UI-CVA-APPEARANCE-001 — Current tasting-form display baseline

- Status: PM-approved display-only prototype in progress, 1 December 2026.
- Owner request: Reconstruct current CVA tasting screen from three supplied 1 December screenshots before proposing changes.
- Authority: PRODUCT_SPEC §6.6/6.8; UI_STYLE_GUIDE; operating-model scope discipline. Current screen is conformance/reference evidence, not new product policy.
- Author: PM, design/coordination only. No production implementation assigned.
- Scope: Thread-owned standalone visualization; current sample 68, Orange / Washed (Wet), three cups, visible saved score 78.25, existing layout/copy/category link/result section. Source read CanonicalCvaScreen and its form row order.
- Non-scope: App code, scoring, privacy, NFC, persistence, Metro, releases, redesign or specification change.
- Acceptance: Inspectable complete display baseline, faithful supplied visible selections/copy; explicitly identify portions not shown rather than claim unseen saved data. No real app data reads or writes. Existing red annotation is feedback markup, not product UI.
- Validation/review: Syntax/markup and source/screenshot comparison. Native/device/scoring/NFC/release gates N/A: prototype only. Owner appearance review pending; no production approval implied.
- Artifact: /Users/andrewstordy/.codex/visualizations/2026/10/01/01a0f756-62fe-7000-ad2f-08245b4001db/cva-current-tasting-baseline.html

## Display handoff

Prototype created outside app source. Shows complete source-derived eight-row order and supplied selected Fragrance8/Aroma6; remaining six selections were not supplied and are intentionally unselected display placeholders, not claims about saved values. General-note text uses the earlier owner-supplied same Orange example, because current screenshots show only its ending; exact current full text is unverified. Lower roast-section heading/hint reconstructed from source; its heading was outside the supplied crops. Supplied total78.25 is a fixed reference, not recomputed from incomplete values. Category/breakdown/scan are display-only; no local simulated saving or NFC.

PASS fragment/local-only structure and Node JavaScript syntax checks. Visual pixel/native parity not asserted; owner baseline review pending. No app source, main, native binary, Metro or device data changed. No alternative redesign introduced. PM design handoff only; production/release gates N/A for this artifact.

## Four approved simplifications — 1 December 2026

Owner approved removal of optional Category notes (and extra fields), removal of the entire Result section while retaining footer total/adapted label, shorter uniformity/bean/roast instructions, and shorter empty note boxes growing with entered text. Defects remain expanded: collapsing them is unapproved. No production implementation requested yet.

Updated proposal: thread artifact `cva-simple-tasting-proposal.html`; original baseline preserved. Same partial screenshot fixture limitations and fixed78.25 apply. Notes are editable locally to demonstrate content growth, minimum64px rather than136px; optional host Tweak empty-notes preview. Small circled information disclosure retains Other/roast observation-only clarification from the agreed copy discussion. No scoring or real data mutation. PASS approved-change presence/absence, fragment/local-only checks and Node syntax. Browser/native visual interaction is not asserted as verified. Owner design review pending. App source/build unchanged.

## Open-cupping coffee identity header proposal

Owner clarified this view is Open Cupping and requested stronger separation of Orange / Washed (Wet) from scoring. New thread artifact `cva-open-coffee-header.html` retains all four approved simplifications; uses guide panel grey #EEF0F2 behind full-width coffee identity, extra vertical padding, prominent coffee title and smaller/lighter process. Intro corrected to Open Cupping for this design fixture. Existing source privacy/reveal rules are unchanged; showing this Open fixture does not authorize blind identity visibility. Earlier baseline Blind intro is retained only as screenshot reference. Header24px is a proposed visual hierarchy subject to owner review, not a changed shared app typography token. PASS JavaScript syntax and targeted header/retained-change checks; native rendering not certified. App unchanged; design approval pending.

Owner approved hiding Uniformity instruction behind established circled i. Updated Open-header prototype:44px information button next to Uniformity heading toggles initially hidden “Select non-uniform cups.” with aria-expanded/controls; deduction and cup selectors stay visible. No defects-collapse change approved or implemented. PASS syntax/disclosure-markup checks; prototype only, app unchanged.

Owner requested identical instruction disclosures for Bean defects and Roast defects. Prototype now uses matching heading-adjacent circled i/44px buttons across all three sections, each independently toggling its initially hidden instructions. Other observation-only clarification is in Bean help; roast observation-only clarification in Roast help, replacing the duplicate standalone defect-info control. Selectors, deduction, notes and expanded sections retained. PASS three linked initial-hidden disclosure checks and JavaScript syntax. Prototype only; app unchanged.

Owner clarified/approved a visible “Defect notes” label above the shared description box beneath Roast defects, using the exact existing General tasting notes note-label class. Added to prototype only; no new note field or roast-only attribution. Verified single target replacement.

Owner also requested matching title above top fragrance/aroma notes. Added “Fragrance / Aroma notes” using the same note-label class as General tasting notes and Defect notes. Prototype-only single target update; syntax PASS. Existing bottom Defect notes label retained.

Owner requested horizontal divider directly beneath Aroma score input, matching Overall. Added1px #D7DADD line with12px lower spacing after Aroma row and before Fragrance/Aroma notes, matching existing score-section bottom treatment. Prototype only; syntax PASS. App unchanged.

Owner requested equivalent horizontal line under Roast defects. Added same score-input-divider below roast cup selectors and above Defect notes label. Prototype only; single-target replacement verified, no app changes.

## Expandable Defects alternative — owner-requested mockup

Separate artifact `cva-expandable-defects.html` preserves latest open-header prototype. Uniformity remains outside; native accessible details/summary initially closed wraps Bean defects, Roast defects, retained dividers/information buttons and shared Defect notes. Summary uses fixture truth: Bean1cup, RoastNone, Notesrecorded; existing bean selection is counted once and shared note presence not hidden. Prototype represents an assessed fixture only, not permission to map unknown/unassessed to None in production. No data clearing/recalculation when toggling; existing notes resize on reopening. PASS syntax/markup order/initial-closed checks. Owner design approval pending; no app code or policy change. Prior expanded design remains available.

Owner requested showing entered defect deduction on collapsed summary. Updated expandable artifact heading: Defects at left, fixture −6.67 at right before chevron; neutral bean/roast/notes summary below. Expanded Bean defects still shows same −6.67; Uniformity −3.33 remains outside, footer fixed78.25 unchanged. This is one deduction shown at two disclosure levels, never double-counted; roast has no score impact. Accessible summary deduction label included. Single-target replacement verified; prototype only, app unchanged.

Owner approved chevron beside Defects title, deduction aligned right matching Uniformity. Moved chevron into heading-label group; removed summary horizontal inset so same parent content edge controls both deduction positions. Updated open-state chevron rotation selector. One chevron verified; prototype only, app unchanged.

Owner reports deduction overlapping grey summary treatment and requests removing grey box. Changed only Defects summary background to white, retaining title/chevron, right deduction and thin structural dividers. Coffee-identity grey header retained. Prototype only; targeted replacement verified, native visual alignment not asserted.

Owner approved removing the line under collapsed Defects only. Moved drawer bottom-border rule to [open]; expanded section retains structural divider, collapsed summary has none. Prototype only; targeted CSS change verified. App unchanged.

Owner requested open-drawer view. Created separate `cva-defects-open-view.html` from latest expandable proposal with details initially open; identical layout/copy/inputs otherwise, independently scoped root. Collapsed-default version preserved. Display-only, no app change.

## Implementation and restart recovery — 1 December 2026

Approved design implemented in UI-CVA-APPEARANCE-002, final tested source6fe95a6/runtimee3a9cca. Independent recovery reviewer PASS a5046aa completed missing normal320closed/390open actual-source views after restart; five scoped software gates and bundle PASS, protected prospective and distinct exact-post gates PASS. PR48 merged to main b58b8e13d640df938687d69683468934a1b477d3. Final release evidence424f047 pushed on implementation branch. Canonical implementation record in normalmain documents source semantics, inherited DB-fixture limitations, shared defaults, native/owner limits. PM synchronized clean normalmain to exactmerge; Metro restarted8081 (no native reinstallation). A single devicectl launch timed out establishing phone connectivity; no fresh phone bundle or owner appearance acceptance inferred. Simulator screenshot preparation UI-SCREENSHOTS-001 remains separate/incomplete. Recovery inventory and reconciliation preserved ignored output/recovery-2026-12-01-restart; no resets/fetch/cleanup of preserved project state during audit.

## Owner simplification interview — 1 December 2026

Andrew requests a simple, clean CVA form and says agents have added too much extra information. Agree visible content with him one question at a time before further implementation; do not introduce extra explanatory copy/control or infer approval for redesign.

Approved interview decisions so far (not yet implemented by this interview):
- Remove the introductory line “SCA CVA — Affective Assessment · Open Cupping · 3 cups”. Preserve form pin/mode/physical count internally and existing privacy rules.
- Keep “Total score” beside the footer number. Earlier request is for this plain label; any specification presentation wording alignment is separate from unchanged calculation/history.
- Remove the collapsed Defects summary lines, including “Bean · 1 cup · Roast · None recorded” and “Notes recorded”. Keep Defects heading, disclosure arrow and numeric deduction. This is not permission to remove required validation or imply an unassessed field is assessed.

Footer-information removal UI-CVA-APPEARANCE-003 is a separately authorised implementation/release; interview decisions above must not be folded into it. Remaining questions/approved final scope pending.

Further confirmed interview decisions:
- Remove circled instruction information buttons inside Defects (Bean and Roast) and beside Uniformity outside the drawer. Do not replace them with unrequested persistent explanatory copy. Existing total-footer information removal is separate UI003; these interview changes are still pending implementation.
- “Assessment saved.” should appear briefly after successful Save and then disappear. Do not hide failure/validation messages or weaken truthful durable-save acknowledgement. Exact timeout is an ordinary PM implementation detail; no timing has been promised.

Outstanding question about source-less temperature presentation follows; no further production changes initiated by this interview.

Interview now also confirms: hide absent temperature indicator (ordinary NFC/no reading) while retaining genuine available Smart Cup temperature; keep coloured flavour pills beneath notes. Do not drop valid numeric zero readings by truthiness or change tag/scoring behavior. New mockup `cva-clean-review.html` reflects approved intro/summary/instruction-i/plain-total/absent-temperature removal while retaining notes, pills, rating controls, disclosure and deductions; normally absent save success text represents its agreed eventual brief confirmation. Original partial screenshot fixture/78.25 limitations remain. Node syntax/targeted content checks PASS; no app interview changes implemented yet. Owner review of combined cleanup pending; no native/simulator acceptance inferred. Any change to currently normative adapted-label presentation must update the narrowly affected CVA specification wording with the approved owner decision, preserving calculation, canonical metadata and result-card/export qualification; Legacy is outside this scope.

## Approved interview cleanup implemented — 1 December 2026

Owner approved combined cva-clean-review mockup and explicitly requested implementation. Canonical task UI-CVA-APPEARANCE-004 implemented all six decisions (intro/summary/instruction-i removal, plain Total score, transient3s successful-save acknowledgement, unavailable-temperature opt-in), preserving notes/pills/ratings/validation/scoring and shared defaults. Narrow owner-approved CVA footer presentation exception is recorded in PRODUCT_SPEC; underlying qualification/history/result-card info and Legacy unchanged. Independent PASS e9951ff, three exact-source checks plus narrow/standard open/closed layouts and bundle passed. Protected PR50 integrated main fc73af4ebf48440bd11157d2af253183fc12254d after prospective gates; distinct exact-post gates PASS, final release evidence82217192e5d1e19f9659fb4e3c9ea68e80ee1c67 pushed. PM synchronized clean normalmain to exactmerge. Metro8081 remains running, but explicit reload reported No apps connected; owner must open Cup before phone appearance/3s confirmation can be accepted. No native reinstall or phone-data operation.

**Owner appearance acceptance, 1 December 2026:** Following delivery of UI-CVA-APPEARANCE-004/main fc73af4ebf48440bd11157d2af253183fc12254d, Andrew reports “that is much better, i'm happy with the CVA form now.” Record the current CVA form appearance as owner-approved. This is visual/UX acceptance of the agreed cleanup, not separate evidence of every timer race, physical NFC, offline durability, TestFlight distribution or full V1 readiness. Retain this approved simple design as the reference; further visible explanatory copy, controls or redesign must be explicitly scoped with the Product Owner.
