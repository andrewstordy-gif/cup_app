# FORM-SQUARE-MILE-005 — Matching score steppers

- Status: implementation authorised by Andrew, 4 December2026.
- PM /root; author /root/square_mile_preview_author; independent UX/source/QA reviewer /root/square_mile_preview_review; RM /root/cva_footer_info_release.
- Baseline named main `3a206949f464abd796ecce8600267917ebf59b30`; author verifies clean current main/origin before isolated `codex/` branch.
- Authority: PRODUCT_SPEC FR-032 notes/scoring usability and existing supported-form boundary; UI_STYLE_GUIDE Home/Cupping tokens, typography not scaled; FORM-SQUARE-MILE-001 draft isolation, 004 keyboard correction preserved. This is development preview only, not approval of a production third form/protocol mapping.

## Approved behavior / acceptance

Owner approved interactive `/Users/andrewstordy/.codex/visualizations/2026/10/01/01a0f756-62fe-7000-ad2f-08245b4001db/square-mile-score-steppers.html` and explicitly requested phone implementation.

1. Each of Sweetness, Acidity, Mouthfeel, Aftertaste, Structure, Cooling has minus button / non-editable displayed number box / plus button, aligned consistently.
2. Six independent indicators start0 and remain bounded−1..+1. Each tap changes by1; prevent out-of-range values and expose disabled state at limits. No deselection radio semantics.
3. Overall uses same control, replacing picker. Startsnull/displaydash. First minus selects7; first plus selects8 (owner's final clarification). Later taps change by1, bounded1..14.
4. Overall is manually set and independent of indicators. Footer Total score mirrors Overall and startsdash. No automatic summation or extra explanatory UI.
5. Preserve controls order, coffee heading, comments/flavour pills, latest whole-box keyboard behavior, disabled preview Scan action and development guards. Retain current entries across focus/blur; app runtime reload may reset transient preview.
6. Touch targets44+, accessible increase/decrease buttons and live numeric values; established neutral theme/layout typography. Narrow screens no overlapping labels/control.

## Scope / process

Only `src/features/forms/square-mile/SquareMilePreviewScreen.js`, a minimal preview-local control/helper if justified, and scoped `scripts/square-mile-steppers-check.js` if useful for behavioral regression. Existing 004 helper/test remain untouched except test invocation. No shared components/theme/navigation/registry/NFC/persistence/backend/website changes. No native install/reset/data deletion. Canonical task/review docs allowed. Stop unexpected shared interface need for PM coordination.

Author isolated worktree, smallest coherent change, scoped behavior/retained-state/dev guard checks and iOS bundle. Independent exact review covers UX/source/QA and verifies actual initial firsttap/bounds/independence semantics. RM prospective protected merge + exact post gates before root refreshes existing8081/client from identifiable main. Phone acceptance not inferred from harness/bundling; owner tests controls after delivery. Keyboard004 physical acceptance remains separately OPEN.

## Handoff

Pending implementation. No production persistence or real Square Mile NFC flow introduced.

### Author handoff — 4 December

- Exact candidate `b7779c429287b1a42b87ba63f0bf0488c0d4053b`; branch `codex/square-mile-score-steppers`; worktree `/private/tmp/cup-square-mile-steppers`. Baseline verified clean/synchronised main/origin-main `3a206949f464abd796ecce8600267917ebf59b30` before isolated authoring.
- Only preview screen and new `scripts/square-mile-steppers-check.js` changed. Preview screen26additions/43removals; reused one inline stepper control, no new shared helper/dependency. Existing004 whole-box helper/test and notes implementation untouched.
- Six indicators initialise0, step by1 and clamp−1..+1. Overall startsnull/dash; firstminus7/firstplus8, then functional±1/clamp1..14. All seven use matching minus/read-only-value/plus44minimum targets, radius8/border1, shaded value box, accessible decrease/increase buttons with disabled state, live numeric Text. No radios, deselection or Overall picker remains. Manual Overall remains independent and footer mirrors it.
- Kept existing indicator order/coffee identity/notes15compact64/keyword pills/whole-box keyboard behaviour/footer/devguard/disabled no-callback Scan. Typography unscaled; row wraps when necessary without compressing44targets.
- Exact persistent stepper fixture PASS: lazy indicator initialisation0; both null Overall buttons enabled; firstminus7 and firstplus8 on fresh instances; rapid functional updates without intermediate render; indicator and Overall lower/upper bounds including forced handler repeats; indicators never change Overall; footer mirrors Overall; comments/pills/Overall survive focus/blur; Scan has no callback and remainsdisabled; production rendernull. `node scripts/square-mile-notes-box-check.js` also PASS; unchanged004 source not reworked.
- Exact development iOS preview-entry bundle PASS662modules/6assets using Node22.13.1 and `expo export:embed --entry-file src/features/forms/square-mile/SquareMilePreviewScreen.js --platform ios --dev true`; output `/private/tmp/square-mile-steppers.ios.bundle`. Whitespace PASS; clean worktree after commit. Independent exact source/UX/QA review requested.
- Author did not merge/push/install/launch/reload client, alter Metro8081, or mutate phone data. No physical stepper/keyboard acceptance inferred from mocked checks or bundling; root owns phone refresh after RM gates. Existing004 physical keyboard closure remains separate.
- Changelog handoff: matching bounded score steppers in Square Mile development draft, with owner-approved Overall first-tap rules. No production third form/NFC/persistence support added. CHANGELOG untouched.


## RM prospective release gates — 4 December

Exact frozen b7779c429287b1a42b87ba63f0bf0488c0d4053b independent UX/source/QA PASS preserved in docs/reviews/FORM-SQUARE-MILE-005-REVIEW.md; PM authorizes protected integration. Fresh origin/main3a206949f464abd796ecce8600267917ebf59b30 unchanged. Isolated prospective07b8b5b458cb37d57d327285fc53de96d0b69706, tree7ab497d5828b3acd9e916f6a6b51e470fa0988d1. Five checks independently PASS: scripts/square-mile-steppers-check.js; unchanged scripts/square-mile-notes-box-check.js; existing actual menu/development route guard probe output/check-menu.cjs; scripts/form-contract-check.js (239); scripts/session-form-routing-check.js. Whitespace PASS.

Full candidate-relative App development iOS bundle PASS889modules/nineassets SHA256025ccea5cbc12653f28b85efa9b79b4728ff6dc0b380c8398fd38be2c09ceb33. Existing Node22 at output/worktrees/ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node runs checks and node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/square-mile-app-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev true with process-local TMPDIR=$PWD/output/validation-tmp. Entry imports Expo registerRootComponent and ../App; artifacts/logs ignored in output/worktrees/square-mile-steppers-prospective/output. No config/source workaround.

Only two approved source/test files and changelog/task/review enter publication; no phone records, NFC payloads or generated artifacts. Final metadata-only release head must preserve validated runtime and equal prospective tree. Native controls/VoiceOver/visual acceptance pending owner;004 physical keyboard defect remains separately OPEN. No RM runtime/device changes.

## Controlled release and exact-post evidence — 4 December

Protected PR65 https://github.com/andrewstordy-gif/cup_app/pull/65 merged exact release head449ef01da8a76972558b4c039d07c74beba6b481 at2026-12-04T14:37:17Z using --merge --match-head-commit (no admin/direct-main bypass). Actual main005cb03af14d14be73929f1a711b0f10ffacf733 tree0d6a8cd330188b6294fb40695231fe0b53ae61fa equals final prospectivef4835e82e47f7e67a4e58e2f26f4a6e36507dcdd. Metadata-only preparation leaves source/tests identical to validated trial. Publication includes only approved preview/script plus canonical records/changelog; no private records or artifacts.

Distinct exact-main postmerge rerun: all five checks PASS, whitespace PASS, clean isolated checkout. Full App development iOS bundle PASS; log reports877modules/nineassets on warm bundler versus889prospective, but emitted SHA256025ccea5cbc12653f28b85efa9b79b4728ff6dc0b380c8398fd38be2c09ceb33 is byte-identical. Post log output/worktrees/square-mile-steppers-prospective/output/postmerge-app-bundle.log. PM notified named main ready for its own normal-checkout/Metro delivery. RM performed no phone/runtime/data action. Owner controls/visual/VoiceOver acceptance pending;004 keyboard physical acceptance separately OPEN. This remains transient development preview, not production third-form or NFC support.
