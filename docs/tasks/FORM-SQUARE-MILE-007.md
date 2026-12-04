# FORM-SQUARE-MILE-007 — Keep TOTAL on one line in custom sample card

- Status: owner screenshot defect, scoped correction authorised by displayed feedback, 4 December2026.
- Baseline released maina95fc39ade13ced67eaa111aee85b3dc04dc3779. PM/root; author/legacy_form_clean_author; independentUX/sourceQA/square_mile_preview_review; RM/cva_footer_info_release.
- Evidence: `/Users/andrewstordy/Downloads/Screenshot 2026-12-04 at 18.01.41.png`; physical customsampleGJ shows TOTAL wrapping TOTA/L with dashed scorebox lower than sixindicatorboxes. SessionstillDRAFT: Saveenabled, Lockdisabled. No assertionassessmentformopen yet.

## Scope / acceptance

Only `src/features/forms/square-mile/CustomSquareMileSampleCard.js` layout and focused existing probe adjustment if meaningful. Existing base TOTALwidth64 is multiplied by responsive scale≈0.58 while caption typography remains unscaled; rendered caption loses room. Preserve caption/fonttokens, no font shrinking. Give total column enough layout width for unscaled/accessible typography, single-line TOTAL and common boxalignment. Existing horizontal scroll handles large font/narrow overflow. Preserve all6indicatorcolumns, Total placeholder/value, tap/disclosure/read context/notes/cardbehavior. No selector/formcontrols/score/save/storage/registry/NFC/sourcepolicy changes, no unrelated style cleanup.

Author isolatedcodexbranch fromcleanmain, smallest diff, meaningful small/narrow/fontscale layout check+existing customcardcheck and bundle; separate independentexact UX/source review. RM prospective/protected/post checks before rootrefresh existingclient. Ownerphysicalrecheck closeslayoutdefect; tests/sourcealone notnativePASS. Existing006physicalNFCwriteverification PASS, samplecodeGJ nowobserved; Save/Lock/formopening/defaults/scoreSave/reopen stillpending. No DBreset/reinstall/TestFlight.

## Author entry

Isolated codex/square-mile-total-column-007 from clean released a95fc39. Author legacy_form_clean_author; scope only card TOTAL column logical width/singleline caption and existing actual card probe. Canonical scope preserved before source. No typography shrink, other score/layout/source behavior or phone/runtime change. Independent exact review and physical recheck remain separate.

## Author handoff

Source/probe **8b23bd1**; isolated codex/square-mile-total-column-007 on releaseda95fc39; initial task2ad0cb8 before code. TOTAL column now uses max(64,64×layoutScale)×max(1,fontScale) logical width, so the narrow0.58 layout never reduces caption space to37points. At larger scales its existing responsive growth is retained. Caption uses one line; no typography token, font size, indicator width, box height, source/read/press/disclosure/notes/score behavior changes. Existing horizontal scrolling handles enlarged text overflow.

PASS `node scripts/custom-square-mile-card-check.js`: existing actual card read/privacy/pills behavior plus rendered7column layout at scales0.58/1/1.05 and fontScale1/2. Verifies minimum unscaled64×fontScale TOTAL space, single-line captions at unchanged12pointtoken, unchanged six indicator widths/allboxheights and horizontal scroll. Native leaves mocked; not a glyph rasterization or physical screenshot acceptance claim. `git diff --check` PASS. No new standalone implementation-mirroring suite or unrelated contract/storage/NFC test edits.

Explicit candidate-relative full App production-iOS JavaScript bundle PASS exit0/784modules/fourassets. Ignored entry output/total-column-entry.js imports ../App and registersExpo. Command `TMPDIR="$PWD/output/validation-tmp" ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/total-column-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev false`; log output/total-column-bundle.log. Bundle SHA256 **f7d1e860dc5a40aabf672947af6d73617e8cfaf3943155c881fe1d321b0a7ac9**. No native build/runtime/device action.

Clean author handoff for independent exact UX/source/QA review. No main/push/Metro/phone/schema/registry/persistence/NFC changes. Root/RM owns prospective/protected/post gates and phone refresh. Owner physical Total-caption/box-alignment recheck remains OPEN; no prior007 device acceptance inferred from tests or bundle. Changelog intent: preserve TOTAL caption/alignment on narrow custom cards without shrinking typography.


## RM prospective release gates

Exact source/probe8b23bd1b92e0ad6fe57691d1c05c217ac9c7459c has independent UX/source/actual-card-probe PASS in FORM-SQUARE-MILE-007-REVIEW.md. Fresh maina95fc39ade13ced67eaa111aee85b3dc04dc3779 unchanged. Isolated trial64a50f32033baa8ddacf666f29d768edc72d4295, tree5597e49ce2ab085fdf0ea709dc3fd459634f4549: scripts/custom-square-mile-card-check.js PASS and whitespace PASS. Full candidate-relative App production iOS bundle PASS784modules/fourassets SHA256f7d1e860dc5a40aabf672947af6d73617e8cfaf3943155c881fe1d321b0a7ac9 equals author. Only bounded card layout/probe changes: no reason to repeat unaffected006 schema/repository/NFC suites.

Existing Node22 runs the card check and Expo export:embed --entry-file output/square-mile-app-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev false with task-local TMPDIR/CI/telemetry-disabled environment. Entry imports Expo registerRootComponent and ../App. Ignored logs/artifacts in output/worktrees/square-mile-total-007-prospective/output. No production config, normal-checkout, phone or Metro change. Metadata-only release preparation also appends PM-relayed006 physical checkpoint without replacing its histories. Physical007 visual recheck remains OPEN.

## Protected release and exact-post validation

PR67 https://github.com/andrewstordy-gif/cup_app/pull/67 merged exact release head8ae8c61afe84c8c044fe8fd70695e883d4837afb at2026-12-04T18:09:24Z using --merge --match-head-commit, no admin/direct-main bypass. Fresh maina95fc39 unchanged before merge. Named main69b255332fa617a2c3c6786f829cdce1cbec58db tree91f2397896fd1507443fe19af5f5b01f85df7679 equals final prospective77329ca697a7c92fe7a5681a1ff1f65b36a3e580. Metadata-only prep preserved validated source/probe.

Distinct exact-main card regression, whitespace/tree equality and clean isolated checkout PASS. Full App production bundle PASS; warm bundler reported754modules/fourassets versus784prospective but emitted SHA256f7d1e860dc5a40aabf672947af6d73617e8cfaf3943155c881fe1d321b0a7ac9 is byte-identical. Post log output/worktrees/square-mile-total-007-prospective/output/postmerge-app-bundle.log. Root notified ready for existing-client refresh; RM did not touch normal checkout/Metro/phone/data. Owner physical Total-caption/box-alignment acceptance remains OPEN; no broad006/native acceptance claim.
