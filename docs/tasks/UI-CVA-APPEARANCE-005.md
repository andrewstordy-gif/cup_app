# UI-CVA-APPEARANCE-005 — Clean incomplete CVA form and brief draft acknowledgement

- Status: PM-authorized implementation, initial scope before source, 2 December2026.
- Authority: Owner fresh-scan DG CVA screenshot feedback requesting removal of routine Still needed checklist and Review first unfinished field link; PRODUCT_SPEC6.6/6.8, UI_STYLE_GUIDE and existing context-fenced Save acknowledgement pattern.
- Objective: Keep incomplete/reopened CVA display clean without changing required fields, completion eligibility, true errors or saved data.
- Base: verified clean synchronized main/origin485790e224956a5da9325ba61ee619049a2552ed. Branch codex/ui-cva-appearance-005; isolated output/worktrees/ui-cva-appearance-005.
- Author: legacy_form_clean_author. Required different-agent independent QA/UX/privacy/light boundary review; controlled Release Manager integration.
- Scope: CanonicalCvaScreen.js presentation/sole-purpose missing-field jump plumbing; directly affected actual appearance/UI-save timer checks; narrow guide and task.
- Non-scope: CVA sample cards/cup-count repair/Legacy/NFC/store/pins/scoring/validation/CompleteSession guards/shared/native source, phone database/owner data, Metro/phone/main/changelog/push.
- Risk: Moderate success-message timing/context regression risk; no persistence behavior change.

## Acceptance and decisions

1. Remove routine missing-rating checklist and Review first unfinished field link. Remove their sole-purpose pending jump/layout plumbing, retain initial-scroll targeting and manual context-safe Defects disclosure.
2. Loading/reopening incomplete saved draft does not emit routine draft/checklist copy. Successful durably acknowledged incomplete Save says only Draft saved.; complete Save remains Assessment saved. Both use existing context/generation/epoch fenced three-second success expiry.
3. Preserve draft-versus-complete state, no success before acknowledged persistence, newer-edit sticky warning, pending/error/load/read-only messages and all actual validation/required-field/scoring/store/completion boundaries. No new information/control/helper copy or suppression of genuine errors.
4. Actual initial-incomplete and reopened-draft clean appearance checks plus existing Save/timer probes cover draft/full success expiry, new Save/error/newer edits, A–B–A/deferred update/unmount fences. Pure form contract, diff and explicit candidate-App iOS JS bundle. No obsolete broad DB matrix/native rebuild/device acceptance claim.

## Handoff / review / release

Pending. Changelog intent: remove routine incomplete-form checklist and briefly acknowledge durable CVA draft Saves while preserving completion and failure meaning.
