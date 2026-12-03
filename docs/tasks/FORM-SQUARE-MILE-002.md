# FORM-SQUARE-MILE-002 — Match native draft to agreed visual design

- Status: correction integrated through protected PR60; exact postmerge scoped/full-App checks PASS, 3 December2026. Corrected native visual acceptance pending.
- PM: /root. Author: /root/square_mile_preview_author. Independent reviewer: /root/square_mile_preview_review. Release Manager: /root/cva_footer_info_release.
- Baseline: current named main `b466e3eb6c9d0d1b4bd28d654c084e355c3dae1e`; clean/synchronised state to be verified before author branch.
- Evidence: owner screenshot `/Users/andrewstordy/Downloads/Screenshot 2026-12-03 at 20.20.04.png` confirms preview physically opens, but visual acceptance FAIL. Earlier source/UI review did not establish fidelity to the actual approved mockup and cannot substitute for this correction.

## Authority and objective

Follow AGENTS ordered authority, PRODUCT_SPEC form/NFC boundaries, NDEF_PROTOCOL FR-028B, UI_STYLE_GUIDE and FORM-SQUARE-MILE-001 draft-only isolation. Visual authority is the existing owner-developed `/Users/andrewstordy/.codex/visualizations/2026/10/01/01a0f756-62fe-7000-ad2f-08245b4001db/square-mile-form-proposal.html`, not a newly interpreted generic form layout.

Correct only the native development preview's visual fidelity:

- Header sample code `A1`; compact, full-width neutral identity strip `Example coffee` / `Square Mile`, no inset information card or visible explanatory paragraph.
- Indicators first, exact Sweetness/Acidity/Mouthfeel/Aftertaste/Structure/Cooling order; compact rows with −1/0/+1 rounded rectangular choices, minimum44 touch size, neutral thin borders. Remove large circles and per-indicator dividers not present in reference.
- Overall after indicators: compact row with right-aligned value and chevron, picker collapsed initially. Choices only appear on explicit open, close after selection; preserve independent manualOverall and null/zero semantics. Overall top/bottom dividers as reference.
- General comments follows Overall, existing NotesInput and KeywordPillRow; reference typography, spacing and notes height using established tokens/patterns, no font scaling.
- Persistent footer Total score/right value, blue SCAN CUP visual matching reference. Preview must still never call NFC/save/network; any scan affordance remains preview-only through disabled semantics or a harmless local response. Remove extra PREVIEW button suffix and large warning text; draft entry/accessibility can identify the boundary.
- Neutral identity/title, row density, button shape and order must be compared directly to the supplied screenshot and approved HTML, not merely generic style-guide compliance. Preserve user-reachable development entry and production exclusion.

## Scope / ownership

Own only `src/features/forms/square-mile/SquareMilePreviewScreen.js` and minimal co-located preview-only helper if truly necessary. No edits to AppNavigator, existing CVA/Legacy, database, registry/manifest, NDEF enum, scoring, session setup, notes vocabulary or shared UI components. Existing source manual integer choices remain provisional, not production policy. No native replacement, data changes, cloud or TestFlight task.

## Review and validation

Author isolated branch/worktree from verified main; exact source handoff and meaningful picker/state/descriptor/scan-isolation checks plus development bundle. Independent exact-commit review explicitly compare every visual criterion to original HTML; exercise closed/open Overall, selection closes, indicator independence and empty/zero. Native layout screenshot inspection where available; if unavailable report the limitation and do not claim visual acceptance. RM required prospective and post-main checks before Metro phone reload from namedmain. Root owns existing phone/Metro launch and asks owner visual confirmation. No broad refactor or repeated unrelated test expansion.

## Handoff

Pending correction. Existing screenshot proves phone access, not design acceptance. James's production contract questions and full form integration remain separate.

### Author correction handoff

- Exact candidate `db1daf8d7f4643f63f592ba7f8d2560b0ce7a36a`, branch `codex/square-mile-preview-fidelity`, worktree `/private/tmp/cup-square-mile-fidelity`, based on verified clean/synchronised main/origin-main `b466e3eb6c9d0d1b4bd28d654c084e355c3dae1e`.
- Changed only `src/features/forms/square-mile/SquareMilePreviewScreen.js` (51 additions/34 removals). Read original approved HTML and visually inspected owner screenshot directly before correction. No navigation/shared-component/production contract change.
- Header A1; full-width neutral Example coffee/Square Mile strip; six indicators first, typography20/800, rectangular44minimum controls/radius8/border1, no row dividers; Overall after them with value/chevron and initially collapsed5column picker; selection closes and selecting samevalue retains it like the HTML. Generalcomments body18/600 notes minheight130/sharedpillrow. Footer18label/30score, blue56x28 SCAN CUP without suffix; disabled semantic/no callback remains.
- Reference spacing24 (16 at<=360), indicator padding10/choicegap6, Overall top/bottom dividers/padding16 and notesmargin24 preserved using theme tokens. Full-width identity is fixed beneath existing header, content scrolls between it and footer. Typography never scaled.
- Exact-candidate mocked React picker/interaction harness PASS: collapsed initially, explicit open, selection closes, selecting sameOverall retains it, initial blank distinct, all6indicators0 don't alter Overall, deselectindicator returnsnull, comments shared matcher deduplicatesChocolate/Orange, scan disabled/no callback, productionrendernull. Harness `/private/tmp/check-square-mile-fidelity.cjs` (temporary author evidence, not committed tests).
- Exact final development iOS preview-entry bundle PASS654modules/6assets with Node22.13.1 and `expo export:embed --entry-file src/features/forms/square-mile/SquareMilePreviewScreen.js --platform ios --dev true`; output `/private/tmp/square-mile-fidelity.ios.bundle`. Whitespace PASS, clean source worktree after commit.
- Native screenshot/simulator/physical viewport/VoiceOver NOT TESTED by author (no candidate launch/install authorised). Original screenshot was inspected but cannot prove corrected native rendering. Independent exact source/reference review requested; owner native visual acceptance still required after RM/root delivery. No merge/push/install/Metro/native replacement performed.
- Changelog handoff: corrected draft-preview fidelity to approved indicator-first compact design; no production Square Mile form support added. CHANGELOG untouched.

## Release preparation

PM authorizes corrected preview delivery after independent exact **db1daf8d7f4643f63f592ba7f8d2560b0ce7a36a** source/reference fidelity PASS. RM preserves approved task/review snapshots; only one preview screen plus task/review/changelog enter this release. Existing development-only menu and production guards remain; no production form/NFC/persistence/native changes. Required prospective and exact-post scoped interaction/menu/form-route checks plus full-App development bundle precede root-owned phone reload. Native visual acceptance remains untested.

## Prospective validation — 3 December

Fresh main **b466e3eb6c9d0d1b4bd28d654c084e355c3dae1e** unchanged. Isolated preparation5162f7e trial **547bfb65b68f94c774e6520e133c8a87f66ec7ae**, tree **8e1798389d24f7eef1faebad7be7b8d3f23435bb**. Four scoped checks independently exit0 PASS: author fidelity interaction harness relocated only to candidate root (collapsed/open/selection closes/same-value retention/Overall-indicator independence/null-zero/descriptors/disabled scan/production null); actual dev-menu4/prod3/existing route guards;239 form contracts;session-form routing. Whitespace PASS. Full candidate-relative App development bundle via ignored entry importing `../App` PASS888 modules/nine assets, SHA256 **199dd095800b55f9053afb5a495b02aa3e63075142b84280395da1321e626a91**. Existing Node22 runs `output/check-fidelity.cjs`, `output/check-menu.cjs`, both existing scripts, and `TMPDIR="$PWD/output/validation-tmp" <node22> node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/square-mile-app-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev true`. No config workaround or source change after exact fidelity review. Final record-only evidence must leave source/changelog unchanged and final candidate/prospective tree equal before protected PR; physical rendering remains pending.

## Protected merge and exact postmerge — 3 December

Final task head **e1cbce4399959e7481c6662649354e45f37daf84** and final trial **b339c4c7a7ed5a2b465cf9979594ad18d656d1c4** share tree **94d50625eb9c16ee71ba9b8d38dd9facf552b2a6**. Metadata-only final evidence changed no source/changelog from validated547bfb6; preview source remains exact independently approveddb1daf8. [PR60](https://github.com/andrewstordy-gif/cup_app/pull/60) was CLEAN/MERGEABLE at exact head against live main **b466e3eb6c9d0d1b4bd28d654c084e355c3dae1e**. Controlled `gh pr merge 60 --merge --match-head-commit e1cbce4399959e7481c6662649354e45f37daf84` used no admin override/direct main push. Merge at **2026-12-03T20:28:38Z** produced named main **79653537fa6618b1b729e3822ed879190c78c4ab**.

Fetched/checkdetached actual main: tree **94d50625eb9c16ee71ba9b8d38dd9facf552b2a6** equals validated final trial. Distinct postmerge four checks exit0 PASS: fidelity picker/state/independence/null-zero/descriptors/scanner isolation/production null; actual dev/prod menu/existing route guards;239 form contracts;session-form routing. Clean worktree/diff PASS. Full candidate-relative App development iOS bundle repeated exit0,888 modules/nine assets, SHA256 **199dd095800b55f9053afb5a495b02aa3e63075142b84280395da1321e626a91**, identical to prospective. No new dependency/config/native/source workaround.

Root notified checked named main ready for existing-client refresh; RM made no normal-checkout/Metro/phone/install/data changes. Corrected native screenshot/layout/keyboard/VoiceOver and Andrew's design acceptance remain untested, separate from source/reference and mock interaction PASS. Previous physical screenshot FAIL is preserved as the trigger, never retrospectively relabelled. No production Square Mile form, NFC, saving or persistence introduced. Final task-only evidence commit follows these validations.
