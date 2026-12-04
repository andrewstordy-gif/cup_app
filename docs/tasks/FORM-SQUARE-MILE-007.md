# FORM-SQUARE-MILE-007 — Keep TOTAL on one line in custom sample card

- Status: owner screenshot defect, scoped correction authorised by displayed feedback, 4 December2026.
- Baseline released maina95fc39ade13ced67eaa111aee85b3dc04dc3779. PM/root; author/legacy_form_clean_author; independentUX/sourceQA/square_mile_preview_review; RM/cva_footer_info_release.
- Evidence: `/Users/andrewstordy/Downloads/Screenshot 2026-12-04 at 18.01.41.png`; physical customsampleGJ shows TOTAL wrapping TOTA/L with dashed scorebox lower than sixindicatorboxes. SessionstillDRAFT: Saveenabled, Lockdisabled. No assertionassessmentformopen yet.

## Scope / acceptance

Only `src/features/forms/square-mile/CustomSquareMileSampleCard.js` layout and focused existing probe adjustment if meaningful. Existing base TOTALwidth64 is multiplied by responsive scale≈0.58 while caption typography remains unscaled; rendered caption loses room. Preserve caption/fonttokens, no font shrinking. Give total column enough layout width for unscaled/accessible typography, single-line TOTAL and common boxalignment. Existing horizontal scroll handles large font/narrow overflow. Preserve all6indicatorcolumns, Total placeholder/value, tap/disclosure/read context/notes/cardbehavior. No selector/formcontrols/score/save/storage/registry/NFC/sourcepolicy changes, no unrelated style cleanup.

Author isolatedcodexbranch fromcleanmain, smallest diff, meaningful small/narrow/fontscale layout check+existing customcardcheck and bundle; separate independentexact UX/source review. RM prospective/protected/post checks before rootrefresh existingclient. Ownerphysicalrecheck closeslayoutdefect; tests/sourcealone notnativePASS. Existing006physicalNFCwriteverification PASS, samplecodeGJ nowobserved; Save/Lock/formopening/defaults/scoreSave/reopen stillpending. No DBreset/reinstall/TestFlight.

## Author entry

Isolated codex/square-mile-total-column-007 from clean released a95fc39. Author legacy_form_clean_author; scope only card TOTAL column logical width/singleline caption and existing actual card probe. Canonical scope preserved before source. No typography shrink, other score/layout/source behavior or phone/runtime change. Independent exact review and physical recheck remain separate.
