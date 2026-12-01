# UI-LEGACY-APPEARANCE-004 — Remove Legacy select-all actions

- Status: Integrated via protected PR53; exact postmerge software checks PASS, 1 December2026. Owner phone acceptance pending.
- Authority: Owner explicitly requests removing Select all eligible cups and Select all cups from Legacy Clean Cup/Sweetness, retaining individual cup selectors. PRODUCT_SPEC6.6/6.8 and UI_STYLE_GUIDE apply; no scoring-policy change.
- Base: verified clean synchronized main/origin d898b8c385e1d84aae17688775b9248cbc91f304. Branch codex/ui-legacy-appearance-004; isolated output/worktrees/ui-legacy-appearance-004.
- Author: legacy_form_clean_author. Different-agent independent QA/UX/light privacy/boundary review; protected Release Manager integration required.
- Scope: LegacyCuppingScreen.js remove bulk UI/unused props/wires/styles/imports/calculations, directly affected appearance/select-all/UI checks, brief correction of now-obsolete guide pattern and this record.
- Non-scope: reusable legacyCupSelection helper deletion, scoring/individual cup-selection/unknown-versus-zero/clean-bean exclusion/read-only/save changes; CVA/shared source/spec policy/native/main/changelog/push/Metro/phone actions.
- Risk: Low, reversible presentation removal.

## Acceptance

1. No Legacy Select all eligible cups or Select all cups actions remain. Individual Uniformity/Clean Cup/Sweetness selectors remain with numeric assessment, null/zero behavior, read-only constraints and existing handlers unchanged.
2. Clean/bean exclusions, actionable validation and exact-score behavior unchanged. Keep reusable pure bulk helper and its useful regression checks even though Legacy no longer renders bulk actions.
3. Update actual appearance and directly affected wiring assertions to verify absent bulk UI plus manual selectors/clean exclusions. Proportionate actual appearance/UI/select-all/contracts checks and explicit candidate-App iOS bundle/diff pass against exact source.
4. No device/NFC/native or owner acceptance claim from software checks. Independent review and controlled integration pending; author does not self-approve.

## Handoff / review / release

Pending. Changelog intent: Legacy cup checks retain individual cup controls with the two unwanted bulk actions removed.

## Author handoff — 1 December2026

Initial canonical scope **665fd86** preceded source. Exact source/tests **e147a66bb88c5d224f358054b6db82a97cd117a0**, based on clean synchronized main **d898b8c**. Only Legacy tasting bulk UI/unused private wiring/styles/import/calculations removed, with directly affected probe expectations and guide correction. Reusable legacyCupSelection.js, individual selectors/onChange/null-zero/read-only, clean-bean validation, source notes/pills/queue/scoring/storage untouched. No shared/CVA/native source changed.

Four proportionate gates and diff check exit0 against exact source:

```sh
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-appearance-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-ui-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/legacy-select-all-check.js
../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node scripts/form-contract-check.js
git diff d898b8c --check
TMPDIR="$PWD/output/validation-tmp" ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/legacy-clean-entry.js --platform ios --bundle-output output/ios/main.jsbundle --assets-dest output/ios --dev false
```

Actual appearance probe verifies absent bulk visible/accessibility actions, manual selectors retaining values/handler/read-only, unknown/zero/fixed-onecup behavior, clean cups unavailable in typed bean selection and specific real-contract `scored_defect.affected_cups:marked_clean` rejection. Existing source-note/disclosure/error/ABA behavior stays covered. Reusable pure selection-helper checks retained; source assertion now rejects bulk UI/private wires. Pure form contract239 checks PASS. No unaffected broad/native/database matrices rerun for this tiny removal.

Definition of done: scoped implementation/targeted software checks/diff PASS; independent different-agent review, protected prospective integration/exact-head PR/postmerge checks and user device acceptance pending. Native/physical NFC/keyboard/VoiceOver not tested or claimed. No upload/device/Metro/main/changelog/push actions. Changelog intent for RM: remove Legacy Clean Cup/Sweetness bulk actions while retaining individual cup controls and all assessment semantics. Author yields clean canonical record to reviewer after evidence commit; no self-approval.

Explicit candidate-App iOS JS bundle exit0,777 modules/four assets. Ignored entry imports candidate `../App`, registers through Expo; log `output/legacy-clean-bundle.log`. SHA256: **22f1811c0bfc6cffa5beb26fd6f6a187cd33f87eccc21898a61f66deb57d62eb**. This confirms JS bundling, not native rebuild or physical acceptance.


## Independent review — 1 December 2026

- Reviewer `cva_footer_info_review`, different from author; QA/UX and lightweight privacy/boundary review. **PASS for this scoped removal**, exact source/tests **e147a66bb88c5d224f358054b6db82a97cd117a0**, clean author handoff **ede95b1**. No blocking findings.
- Independently reran the four author-listed Node22 gates: actual Legacy appearance, Legacy UI, reusable helper/absent-bulk/manual-selector wiring, and pure form contract239 checks, plus `git diff d898b8c --check`: all PASS.
- Full diff inspected: both bulk controls, unused props/styles/import and bulk-only calculations removed. Existing individual Uniformity/Clean Cup/Sweetness selected values, onChange forwarding, fixed/read-only constraints and unknown-versus-assessed-zero handlers remain unchanged. Actual probe exercises manual Clean Cup/Sweetness callbacks and disabled state, null/zero/fixed states, disabled bean slots and real-contract clean/scored-bean overlap error. Reusable helper and its pure regressions remain; no unrelated source deletion.
- No replacement text/control, shared/CVA source, score/modal, notes, save queue, store/schema/protocol, logging/network/permission or identity exposure changes. Source shows unchanged clean/bean exclusion and actual conflict feedback. UI guide narrowly records owner decision. Existing native control and typography/layout conventions retained.
- Proportionate scope: unaffected queue/keyboard/dialog/header checks and the known inherited obsolete vertical DB fixture were not rerun for this control-removal-only diff. Four focused passing gates, unchanged-source review and prior independent regression evidence suffice for this scope; this does not convert the inherited fixture failure into PASS. No new screenshot/native/physical NFC or owner acceptance claim. Author candidate-App bundle evidence is recorded above; protected Release Manager integration/postmerge and Andrew's phone acceptance remain pending.
- Review changed only this task record. Worktree and canonical record ownership yielded to PM/Release Manager after review commit.

## Release preparation

RM confirms durable different-agent PASS **3dc91ad** for exact source **e147a66**, author handoff **ede95b1**, and baseline main **d898b8c385e1d84aae17688775b9248cbc91f304**. PM authorizes proportionate four-gate prospective integration, explicit App bundle, head-matched protected PR and exact postmerge validation. Changelog consolidated by RM; no production edits.

## Prospective integration — 1 December2026

RM trial-merged release preparation **d6aadf2** against freshly fetched unchanged main **d898b8c385e1d84aae17688775b9248cbc91f304** in isolated `output/worktrees/ui-legacy-appearance-004-prospective`. Trial merge **34996c748c56435d9d914c028d09710e68faf858**, tree **22febceaba63065ec0b9fd13fb3853334c42c8f1**. All four exact author-listed gates independently PASS exit0, including actual appearance/manual-selector semantics and239 contract assertions; diff check PASS. Explicit candidate-relative App entry and the exact bundle command above PASS777 modules/four assets, SHA256 **22f1811c0bfc6cffa5beb26fd6f6a187cd33f87eccc21898a61f66deb57d62eb**. No source changes after independent review. Final prospective-evidence commit is metadata only; verify its integrated runtime/probes/guide/changelog remain identical before head-matched PR merge. Postmerge validation and physical owner acceptance remain distinct/pending. Existing unaffected checks N/A reasoning and inherited fixture NOTPASS disposition retained above.

## Protected integration and exact postmerge — 1 December2026

Final task PR head **124745552b5a4dde49ed102a26e1f567a1201e9f** was verified CLEAN/MERGEABLE against live unchanged main **d898b8c**. Metadata-only final trial **c503082eac9e886547611735380c0e7f92a9f128** had no runtime/probe/guide/changelog delta from validated34996c7 and matched candidate tree **e82ade870506adae6602fbd40236fcbf21dd0838**. Controlled `gh pr merge53 --merge --match-head-commit124745552b5a4dde49ed102a26e1f567a1201e9f` used the actual separated arguments and no admin override/direct-main push. [PR53](https://github.com/andrewstordy-gif/cup_app/pull/53) merged at2026-12-01T16:45:52Z to **485790e224956a5da9325ba61ee619049a2552ed**.

Fetched exact merged main and checked it detached in the isolated prospective checkout: tree **e82ade870506adae6602fbd40236fcbf21dd0838** equals final prospective. Reran all four exact commands above as distinct postmerge gates: appearance/UI/select-all-helper-and-absent-wiring/contracts239 all exit0 PASS. Explicit candidate-relative App bundle command again exit0 PASS777 modules/four assets; SHA256 **22f1811c0bfc6cffa5beb26fd6f6a187cd33f87eccc21898a61f66deb57d62eb** matches author/prospective. Clean worktree and diff check PASS. PM notified for normal checkout sync/Metro delivery; RM did not touch them. Native/physical NFC and owner device acceptance remain unverified; scoped software integration does not assert pilot readiness. Unaffected checks N/A rationale and inherited fixture NOTPASS remain as above. Final record-only evidence commit follows these validated source checks.
