# UI-DEFECT-ICON-001 — Shared Overdeveloped icon refinement

- **Status:** PM approved for isolated implementation BEFORE source work,30 November2026. Andrew now reports “legacy looks good” after the Stage2 handoff; this accepts his appearance checkpoint and authorises the next already-agreed shared-icon stage. Previous handoff had no independently observed fresh Metro bundle; record that source-load limit rather than inventing proof. A fresh main/phone handoff and icon appearance check follows this stage.
- **Owner feedback:** Screenshot `/Users/andrewstordy/Downloads/Screenshot 2026-11-30 at 12.18.18.png` shows Legacy Overdeveloped · Cup3 with large grey Od badge. Andrew clarified “i mean the icon for the over developed defect.” PM proposed a small flame-outline icon with full defect name retained; Andrew replied “make sure consistent with both forms.” Target is the ICON, not the label, explanation or scoring meaning. Earlier PM suggestion to alter row/explanation is not part of the requested correction.
- **Objective:** Same neutral flame-outline glyph for Overdeveloped in Legacy and CVA wherever that defect is presented, with full accessible/readable Overdeveloped label. Existing bundled Ionicons is available; no dependency or external asset required. Preserve per-cup selections and observation-only/no-score semantics.
- **Authority:** PRODUCT_SPEC §6.6 independent forms and observation meaning; UI_STYLE_GUIDE neutral defect icons/shared tokens, owner-selected CVA style; staged sequence in UI-CARD-CONSISTENCY-002/003. No scoring/protocol/schema change.
- **Current source evidence:** At normalmain044a067, AppIcon resolves defect-overdeveloped from iconography to the literal Od text. DefectsSection maps Overdeveloped to that semantic name, used by the shared selectors; Legacy defect pills use the same name. Current CVA sample-card roast pills are text-only, so changing the shared semantic glyph alone would not add an icon to that summary. Future task scope must account for that consistently, not claim a shared change covers a surface without an icon.
- **Implementation plan boundary, to finalise after dependency:** Reconcile then-current main; assign minimal shared AppIcon semantic route for defect-overdeveloped using existing flame-outline, plus narrowly required CVA summary presentation wiring if needed. Reuse existing icon mapping/neutral size consistently; no large letter badge or arbitrary new colours. Preserve other defect glyphs, data reads, labels, context guards and all scoring. Do not opportunistically repair CVA cache/performance or redesign unrelated pills. Any shared file/interface allocation is PM-coordinated before source work.
- **Prerequisites:** UI-CARD-CONSISTENCY-003 actual empty/filled note-style check first; then name a fresh isolated branch/worktree, record expected files/acceptance/tests and author/different reviewer. No source changes started by this record. Existing interrupted Stage2 work is preserved and resumed, not reset or replaced.
- **Later validation:** Actual shared glyph appearance in both forms/summary surfaces, small-screen/enlarged text and accessible full labels; relevant existing card/control tests and explicit-source iOS bundle. Independent review, prospective current-main protected PR/exactpost gates, then owner check. No native install/backup/data operation or physical NFC claim from this icon task.
- **PM:** /root coordination record on codex/china-testflight. Exact implementation/review/release references pending. Not fullV1/pilot approval.

## Assigned implementation scope and gates

- **Base/branch/worktree:** clean normalmain/origin6b63638592bc4eddb4c18e95f963702257acdbb7; codex/ui-defect-icon-001-shared-overdeveloped; output/worktrees/ui-defect-icon-001. Initial approved planning record copied from PM branch, with this execution scope committed before implementation.
- **Allowed files:** src/components/ui/AppIcon.js ONLY explicit defect-overdeveloped -> existing Ionicons flame-outline route, preserving size/color/style/decorative accessibility; src/features/cupping/components/CoffeeSampleCard.js ONLY render this same semantic icon on selected Overdeveloped roast pill, with minimal existing-token gap. Other CVA pills remain untouched; no broader defect-style alignment. scripts/cva-sample-card-check.js narrowly meaningful selected/unselected icon assertion if needed, no weakening of prior assertions; bounded UI_STYLE_GUIDE and this record. Existing Legacy/picker/ActiveSession routes already use AppIcon semantic name and should pick up the glyph without source edits. Shared iconography dictionary need not be changed; no other glyphs/labels/dependencies/assets. PM coordinates any other file.
- **Roles:** temporary legacy_card_stage1 implementation, different legacy_card_review independent code/QA/UX/read-boundary review, legacy_card_release protected integration. Low visual risk, shared semantic icon affects existing controls so inspect both form callsites.
- **Non-scope:** Note/placeholder changes, defect copy or scoring explanation relocation, existing card fonts/radii/rows/summary layout, cup assignment/selection/state, form responses/scoring, performance, CVA detail cache, new metadata/reads, native build/install/data operations. No broad icon redesign or unrelated refactor.

## Acceptance criteria

1. Every AppIcon consumer of defect-overdeveloped displays the same flame-outline instead of Od; both forms' existing shared selectors, Legacy summary and CVA summary use that semantic icon. Preserve normal role-specific icon sizes and colour/style overrides; matching summaries use existing icon_compact18 token and neutral inkSoft. No large new badge or decorative colour. Other semantic icon output unchanged.
2. CVA adds the icon only beside its already-selected Overdeveloped label, with a small existing spacing token. Never show it for unselected cups or other defects, and never infer cups or score impact. Preserve all existing text and accessibility labels; glyph decorative accessible=false. No new reads or data exposure; source/type visibility rules unchanged.
3. Existing Legacy content/cup labels and shared picker mappings remain unchanged; one semantic route update propagates naturally. New icon is present from bundled Ionicons, no font/dependency download or configuration needed. Do not add an icon-specific persisted field or calculation.
4. Run existing Legacy+CVA card probes plus defect-dialog-reachability probe (direct shared-picker regression), explicit-source iOSJSbundle on exact source. If inherited probe fails, reproduce untouched baseline and coordinate a bounded evidence disposition; do not fix unrelated fixtures or silently count PASS. Meaningful selected/unselected CVA assertion allowed; no implementation-mirroring style tests otherwise needed.
5. Independent actual-source shared glyph and both summary/control wiring review, small-screen/enlarged rendering with actual bundled glyph where feasible; mocks/native limitations explicit. Durable independent PASS, prospective current-main checks before protected head-matched PR and exactpostmerge same scoped probes/bundle.
6. PM sync normalmain and refresh existingMetro46022/current LAN. No reinstall or data action. Owner checks the previously criticised Legacy Overdeveloped icon and corresponding CVA icon; later styling stages await feedback. Existing appearance acceptance does not establish physical NFC, VoiceOver or fullV1 readiness.

## Implementation / review / Definition of Done / release

Implementation complete at source8cdcbc8521129dd3fa45fb5a8f6457e443d25f2d; independent review/integration pending.

### Author handoff

- Task23a811d preceded source. Only the explicit AppIcon Overdeveloped route, two-line CVA selected-roast-pill icon wiring, narrowly meaningful CVA selected/unselected/inactive regression, bounded guide and this task changed. No Legacy/picker/shared dictionary changes.
- AppIcon defect-overdeveloped now renders existing bundled Ionicons flame-outline with unchanged caller size/colour/style overrides and accessible=false decoration. All other icon routes, including existing info and defect glyphs, unchanged. Legacy summary and shared form selectors already use this exact semantic name and naturally receive the same route.
- CVA summary adds the same semantic icon only inside its existing selected Overdeveloped roast pill, using icon_compact18, neutral inkSoft and spacing.xs×scale right gap. Existing full uppercase label, pill styling, source/selection/visibility and other defects unchanged. No large new badge, stored field, scoring calculation, reads or data effects.
- Baseline direct picker probe on task23a811d before runtime edits: `node scripts/defect-dialog-reachability-check.js` PASS. No inherited failure found or unrelated fixture repair performed.
- Changelog-worthy: Overdeveloped uses a neutral outline flame consistently in both forms' existing shared controls and summaries, retaining full labels and observation meaning.

### Validation / limitations

Exact source **8cdcbc8521129dd3fa45fb5a8f6457e443d25f2d**, clean while checked. Runtime Node22.14.0 at ../ui-legacy-002/output/node22/node-v22.14.0-darwin-arm64/bin/node (existing official verified validation tooling). All commands exited0:

- `node scripts/legacy-sample-card-check.js`: PASS existing actual Legacy notes/empty states/defect cups/info/geometry and context regressions, no Legacy test edits.
- `node scripts/cva-sample-card-check.js`: PASS actual selected/unselected Overdeveloped icon/full label and inactive suppression plus all existing header/notes/source spacing/info/default ScoreRow/geometry regressions.
- `node scripts/defect-dialog-reachability-check.js`: PASS shared defect dialog/control choice wiring, also passed unchanged baseline before implementation.
- `git diff --check`: PASS.
- Explicit candidate-source iOS JS bundle: PASS772modules/4assets. Command `node node_modules/expo/node_modules/@expo/cli/build/bin/cli export:embed --entry-file output/defect-icon-entry.js --platform ios --bundle-output output/ui-defect-icon-001-ios/main.jsbundle --assets-dest output/ui-defect-icon-001-ios --dev false`. Ignored validation entry imports registerRootComponent from expo and App from ../App, then registers App, so candidate App/src is bundled rather than main AppEntry behind shared dependencies. SHA256 **85864cbe65ed5b03191b7b95c8ef17048a2410130923b6942489e366abf177ff**. No native/package/config/dependency edits.

 Independent actual bundled-glyph/control/summary narrow/enlarged review pending. No phone/VoiceOver/NFC/pilot acceptance claimed; no Metro/native/device/data operation. Owner checks both forms after PM-controlled release.

### Author Definition of Done

- Task acceptance/meaningful selected-state regression/existing relevant checks/bundle: PASS author software evidence above; independent actual-glyph review and owner appearance remain separate.
- No unrelated refactoring/product changes: PASS; semantic icon route and selected CVA wiring only. Guide updated; data/scoring/protocol contracts N/A, unchanged.
- UI/accessibility: existing compact neutral icon token and full labels, decorative icon; independent actual-source glyph/layout review pending. Native phone/VoiceOver N/A at author software gate, explicitly unverified.
- Security/privacy/reliability/data-loss changes N/A, no read/access/selection/storage/scoring operations. Existing relevant card/control regressions still required; broad SQLite/NFC tests N/A by proportionate task gates.
- Independent findings, prospective current-main and exactpostmerge gates pending reviewer/Release Manager, not waived.
- Clean inspectable history/handoff/changelog: PASS source8cdcbc8 and evidence-only follow-up; changelog note supplied above, Release Manager owns file. Future styling stages await owner feedback.
