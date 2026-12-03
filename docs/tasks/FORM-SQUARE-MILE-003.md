# FORM-SQUARE-MILE-003 — Align shared form styling

- Status: integrated through protected PR61; exact postmerge scoped/full-App checks PASS, 3 December2026. Owner native visual acceptance pending.
- PM: /root; author /root/square_mile_preview_author; independent reviewer /root/square_mile_preview_review; RM /root/cva_footer_info_release.
- Baseline: main `79653537fa6618b1b729e3822ed879190c78c4ab`, verify clean/synchronised before authoring.
- Authority: AGENTS ordered documents, PRODUCT_SPEC/NDEF two-production-form boundary, UI_STYLE_GUIDE, FORM-SQUARE-MILE-001/002 and approved Square Mile controls. Current user explicitly approves matching coffee heading, notes and footer spacing to CVA/Legacy while retaining Square Mile controls, for phone testing.

## Scope

Only `src/features/forms/square-mile/SquareMilePreviewScreen.js` and minimal feature-local helper if required. Reuse existing AssessmentSampleIdentity panel for coffee heading weight/padding/spacing, with fictional Example coffee/Square Mile text retained rather than inventing live context. Match current CVA/Legacy shared notes treatment: secondary-body15/600 labels/input, empty compact64 height with content-driven growth, shared Done accessory, existing focus/keyboard helper where appropriate; hide recorded flavour pills while notes focused and show on blur. Preserve existing keyword matcher semantics and descriptor vocabulary. Footer uses the canonical CVA reference for shared spacing (top spacing.sm, gap spacing.md, responsive26*scale horizontal and spacing.lg*scale bottom) rather than inventing a hybrid of the already differing Legacy/CVA footer implementations. Same Total score18/600 and score30/700, shared blue ScanCup visual remain.

Keep six rectangular −1/0/+1 controls, indicator-first order, collapsed Overall value/chevron/picker selection behaviour, manual Overall independence, null/zero distinction, and current draft-only development guards. No new visible information, source text panels, new fields or instructions. Typography never responsively scaled. Existing user request intentionally supersedes original HTML notes typography/height where matching shared native forms.

## Non-scope / ownership

No shared UI component edits, AppNavigator/menu, CVA/Legacy code, production forms/manifest/NFC enum, sessions/database, real Save/Scan, native install/reset/data changes or TestFlight work. Only local transient preview styling/notes presentation. Avoid unrelated refactor. Root owns existing Metro/client refresh after named main; RM owns protected integration/changelog/evidence. Coordinate any unexpected shared-file need before editing.

## Acceptance / validation

1. Coffee identity panel actually reuses existing shared component and relevant rendered token/padding rules.
2. Notes label/input15/600, blank64 minimum/content expansion, pills hidden during focus/restored on blur; keyboard helper/accessory preserved. State input remains local and unmodified by presentation.
3. Footer follows selected existing canonical reference, with unscaled fonts and usable narrow width.
4. Agreed Square Mile controls/order/picker/Overall independence and development-only/noNFC/no persistence remain unchanged.
5. Author exact candidate scoped checks/bundle; independent source/UI/QA comparison against actual references; protected prospective and post-merge full-App development bundle and relevant regressions before normal checkout refresh. Native physical visual acceptance remains owner confirmation; no simulation-to-device claim.

## Handoff

Pending implementation. Existing two-form differences are documented above so author does not silently standardise unrelated screens. Phone update authorised; no duplicate permission needed for routine gates or reuse of installed client.

### Author handoff — 3 December

- Exact candidate `9fa4dd354f0276a77ec9ad9c67cfa939ad5684f3`; branch `codex/square-mile-shared-styling`; worktree `/private/tmp/cup-square-mile-styling`. Verified clean main/origin-main baseline `79653537fa6618b1b729e3822ed879190c78c4ab` before isolated worktree creation.
- Only `src/features/forms/square-mile/SquareMilePreviewScreen.js` changed (39 additions/15 removals). No shared components, navigation, production contracts, CVA/Legacy or persistence changes. Source worktree clean after commit.
- Reuses actual `AssessmentSampleIdentity` panel with Example coffee/Square Mile and canonical `Math.min(Math.max(width / 616, 0.58), 1.05)` scale. Retains Square Mile indicator/control geometry and order.
- Notes now inherit actual shared15/600 input typography and matching secondary label, blank64 height, content ceil+2 growth. Shared keyboard focus helper called via ScrollView ref and cancellation on blur/unmount; pills hidden during focus, restored on blur without changing comments/matcher. Width/fontScale changes use the existing Legacy generation-ref pattern to ignore stale callbacks even across A→B→A geometry. Blank clear restores64; no text/state persistence introduced.
- Footer uses canonical CVA top10/gap16, horizontal26*scale and bottom24*scale. Label18/600 and score30/700 remain unscaled; blue disabled ScanCup still has no callback.
- Scoped author harness `/private/tmp/check-square-mile-styling.cjs` PASS at exact candidate: shared identity scale, notes64/growth/invalid measurements/blank reset, stale A→B→A callback rejection, focus helper cancellation and pill visibility, comments unchanged by presentation, collapsed picker open/select/close/samevalue, six0/null indicators independent of manualOverall, shared descriptor deduplication, disabled scan/no callback and production null render. Temporary harness is evidence only, not committed tests or native device proof.
- Development iOS preview-entry bundle PASS650modules/6assets, output `/private/tmp/square-mile-styling.ios.bundle`, using Node22.13.1 and `expo export:embed --entry-file src/features/forms/square-mile/SquareMilePreviewScreen.js --platform ios --dev true`. `git diff --check` PASS. Full-App/prospective/post-main validation belongs to RM; author did not rerun unrelated suites.
- Independent exact review requested from assigned reviewer. Native/simulator rendering, VoiceOver and physical visual acceptance NOT TESTED by author; no merge/push/install/Metro/client replacement or TestFlight action performed. Root owns phone reload after reviewed named-main delivery.
- Changelog-worthy handoff: Square Mile draft preview now follows existing identity, notes and selected CVA footer styling; controls and production-form boundary unchanged. CHANGELOG untouched.

## Release preparation

Independent exact source **9fa4dd354f0276a77ec9ad9c67cfa939ad5684f3** review PASS received before integration. RM owns only approved task/review snapshots, changelog and isolated release evidence. Source scope remains the single preview screen; no shared component/menu/production/NFC/data/native changes. Prospective and exact-post scoped state/menu/form checks plus full App development bundle precede root-owned existing-client refresh. Physical appearance remains owner acceptance, not source-review evidence.

## Prospective validation — 3 December

Fresh main **79653537fa6618b1b729e3822ed879190c78c4ab** unchanged. Isolated preparation a896ad4 trial **5b75a8e815d324afd2dd9050a75df71f8640f57c**, tree **aa2425fbeac57dcf81fc7e0e6180dd982806c9ab**. Four scoped checks independently exit0 PASS: author styling harness relocated only to candidate root (shared identity/scale, notes compact/growth/invalid/blank/ABA geometry, focus cancellation/pill visibility, picker/state/descriptors/disabled scanner/production null); actual unchanged development-menu/production omission/route guards;239 form contracts;session-form routing. Whitespace PASS. Full candidate-relative App development iOS bundle PASS888 modules/nine assets, SHA256 **75bb65444afdc913768666106f2db1564ecd667b1342eb228bc84f7b08aa393f**. Existing Node22 runs `output/check-styling.cjs`, `output/check-menu.cjs`, both existing script gates and `TMPDIR="$PWD/output/validation-tmp" <node22> node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/square-mile-app-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev true`; entry imports candidate `../App`. No config/source workaround. Final task-only evidence must leave source/changelog unchanged and final prospective/candidate tree equal before protected PR. Physical appearance/keyboard/VoiceOver remains pending owner evidence.

## Protected merge and exact postmerge — 3 December

Final task head **875451c8d75998a3a409dd4ef736a813a99b5398** and final trial **566a163ea3fcaf406a557a370860d19da1fc3e23** share tree **14a399705b26ea6e5a0dc3e8db5ad1b283de79ac**. Metadata-only final evidence changed no source/changelog from validated5b75a8e; source remains exact reviewed9fa4dd3. [PR61](https://github.com/andrewstordy-gif/cup_app/pull/61) was CLEAN/MERGEABLE at exact head against unchanged main **79653537fa6618b1b729e3822ed879190c78c4ab**. Controlled `gh pr merge 61 --merge --match-head-commit 875451c8d75998a3a409dd4ef736a813a99b5398` used no admin override/direct main push. Merge at **2026-12-03T20:41:42Z** produced named main **eb7c741d61ccc61ee884a4c61adbe1d6170c0bdc**.

Fetched and checked actual named main detached in the isolated prospective checkout; tree **14a399705b26ea6e5a0dc3e8db5ad1b283de79ac** equals validated final trial. Distinct postmerge four scoped checks exit0 PASS: shared identity/notes resize/blank/stale geometry/focus/pills and existing picker/state/isolation; actual development menu/production omission/existing route;239 contracts;session-form routing. Clean worktree/diff PASS. Full candidate-relative App development iOS bundle repeated exit0,888 modules/nine assets, SHA256 **75bb65444afdc913768666106f2db1564ecd667b1342eb228bc84f7b08aa393f**, identical to prospective. No source/config workaround or broader test expansion.

Root notified checked named main is ready for existing-client refresh. RM did not change normal checkout, Metro, phone/install/data. Shared component implementations, production forms/NFC/persistence and CVA/Legacy source remain unchanged. Physical appearance, keyboard/VoiceOver and Andrew's visual acceptance remain separate pending evidence. Final task-only evidence commit follows these validations.
