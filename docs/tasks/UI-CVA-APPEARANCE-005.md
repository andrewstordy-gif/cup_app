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

## Author handoff — 2 December2026

Initial scope **bcc6822** preceded source. Stable exact source/tests **836705be2915982c200834135cc26aa956bfd428** (production1490a80 unchanged; reviewer-requested partial-fixture refinement in836705b), based on clean synchronized main **485790e**. Owner screenshot `Screenshot 2026-12-02 at 11.09.28.png` inspected; circled routine incomplete checklist and review shortcut removed. No owner phone database accessed.

- Incomplete/reopened draft renders no routine checklist or saved-on-load paragraph. Required ratings, null/zero states and manual context-safe Defects disclosure stay intact.
- Removed only render-time inspection/guidance and sole-purpose missing-field jump/pending layout state. Existing initial top/Flavour targeting/layout still operates and its actual Save/UI probe assertions pass. Shared validation/scoring helpers and repository completion gates are unchanged.
- Durably acknowledged current incomplete Save now says `Draft saved.`; complete Save says `Assessment saved.`. Existing generation/mounted/current-context/load-epoch/cancelled timeout mechanism expires either exact expected success after3seconds, rechecking those fences inside the functional update. No timer for newer edits, actual failure or pending warnings; Save/load/update/unmount still invalidate old timers. No change to stored draft/complete status.
- Scope only canonical CVA screen, two directly affected tests, narrow guide/task. No shared/CVA-card/Legacy/data/NFC/store/pin/scoring/native source changed. No new controls/helper text or data mutation.

### Exact-source software checks

All three probes and diff check exit0 at **836705b**; explicit bundle built at identical production1490a80:

```sh
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/cva-appearance-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/cva-response-ui-save-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/form-contract-check.js
git diff 485790e --check
TMPDIR="$PWD/output/validation-tmp" ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/cva-clean-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev false
```

Actual appearance now covers fresh incomplete and reopened durable draft without checklist/review/acknowledgement text, all72 rating choices retained, manually open Defects/notes and A–B–A disclosure reset. Prior source notes/pills/trusted identity/canonical total/shared default tests retained. Actual Save probe retains initial-scroll targets, no pre-acknowledgement success, failure/newer edits/context tests. The timer suite runs every expiry/repeated same-text/pending/error/newer-edit/A–B–A/deferred-functional-update/unmount race for **both** draft and complete successes, asserting correct distinct messages,2999/3000ms expiry and sticky true failures/warnings. Pure form contract239 checks PASS. This is software evidence with explicit native/repository adapters, not physical persistence/device acceptance.

### Definition of done / boundaries

Scoped source/actual probes/contracts/diff author PASS within software limits; independent different-agent QA/UX/privacy/light-boundary review pending, author does not self-approve. No obsolete DB matrices or native rebuild for this presentation/timer-only change. Native rendering/keyboard/VoiceOver, physical NFC and owner acceptance remain unverified pending controlled release. No Metro/phone/main/push/changelog actions. PM/Release Manager retains prospective integrated-main/head-matched PR/separate postmerge/device delivery responsibilities.

Changelog intent for RM: clean incomplete CVA screen and briefly confirm durable draft Saves while preserving completion/validation/error semantics. Author yields clean canonical record after evidence commit.

Independent early review requested a genuinely partial timer fixture rather than full ratings with a mocked incomplete flag. Addressed test-only in836705b: draft branch starts with only Fragrance7, completefalse/resultnull, leaves real Aroma8 selectable for newer-edit races and derives missing-field errors from the real inspect contract. All three gates and diff rerun PASS. Complete branch retains all eight real ratings. No production changes after bundle, verified empty screen diff1490a80→836705b.

Explicit candidate-App JS bundle exit0,777 modules/four assets; ignored entry registers candidate `../App`, log `output/cva-clean-bundle.log`. SHA256 **a28e6d31b7635148c613f7dd7b2d1c3e31aeadb4a1e90d906a94e40eaf2a825f**. Reused per PM instruction because final change is tests only; no native or full build repeated.
