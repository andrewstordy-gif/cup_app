# Changelog

All notable changes to the CUP app are recorded here. Changelog updates are consolidated by the PM/Release process, or by a task explicitly assigned changelog ownership.

## Format

Each entry should include the date, the agent that made the change, and a short description.

---

## [2026-12-04] — Codex PM/Release Manager

- FORM-SQUARE-MILE-008 keeps Custom sample cards visually consistent before
  scanning, with the score grid and disclosure available while inactive cards
  retain unassessed values and cannot read or open a private assessment.

- FORM-SQUARE-MILE-007 keeps Custom sample-card TOTAL on one line and aligned
  with the other score boxes on narrow layouts, without shrinking typography.

- FORM-SQUARE-MILE-006 activates Custom - Square Mile for real Open/Blind sessions,
  with independent indicators, manual integer Overall, General comments and its
  own guarded response/recovery storage. Additive form3 metadata and schema5/user9
  migration retain historical CVA/Legacy pins and source rows. Physical phone/NFC
  acceptance remains pending; no distribution or TestFlight release is implied.

- FORM-SQUARE-MILE-005 gives the development draft matching bounded minus/number/plus
  controls. Indicators start0; Overall starts blank, first minus7/plus8, then1–14.
  Values remain transient and independent; no production form/NFC change.

- FORM-SQUARE-MILE-004 measures the entire draft comments box against the
  keyboard and scroll viewport, with bounded alignment and measured scroll range.
  Original iPhone13mini physical acceptance remains open.

- FORM-SQUARE-MILE-004 follow-up re-aligns focused draft notes when actual
  keyboard/accessory geometry settles, without guessed offsets or shared helper
  changes. Original iPhone13mini physical acceptance remains open.

- FORM-SQUARE-MILE-004 reclaims preview space while editing comments and bounds
  long notes to the available viewport. Idle appearance and transient values are
  retained; actual phone keyboard/caret verification remains required.

## [2026-12-03] — Codex PM/Release Manager

- FORM-SQUARE-MILE-003 reuses the shared coffee identity and compact notes
  styling in the draft preview, including focus-aware pills and canonical CVA
  footer spacing. Square Mile controls and scanner isolation are preserved.

- FORM-SQUARE-MILE-002 aligns the draft preview with the approved compact
  indicator-first design, rectangular choices, collapsed Overall picker and
  blue scan footer; transient state and scanner isolation remain unchanged.

- FORM-SQUARE-MILE-001 adds a development-only transient Square Mile draft
  preview through Style Guide. No production form, saved results or NFC support
  is added; the existing development client can display the reviewed design.

## [2026-12-02] — Codex PM/Release Manager

- PERF-DETAILS-READS-001 waits for the current validated Details load and
  recovery restoration before its initial status read, avoiding a redundant
  request while preserving refresh, cancellation and status/privacy guards.

- PERF-SESSIONS-READS-001 removes the duplicate setup-presentation read from
  each Sessions row, reusing its validated permission flag while preserving
  tasting privacy, row output and authoritative action checks.

- PERF-FORM-CACHE-001 reuses digests of immutable bundled form definitions,
  retaining fresh mapping and identity validation on every lookup. Synthetic
  comparisons preserve saved outputs and all storage/SQL/transaction counts.

- UI-LEGACY-APPEARANCE-005 leaves unassessed Legacy ruler values visually blank,
  preserving selected scores, native pickers, accessibility and validation.

- UI-CVA-APPEARANCE-005 removes the routine incomplete-rating checklist and
  review shortcut. Successful CVA draft Saves now receive a brief acknowledgement;
  required assessments, completion rules and genuine errors are unchanged.

## [2026-12-01] — Codex PM/Release Manager

- UI-LEGACY-APPEARANCE-004 removes Legacy Clean Cup and Sweetness bulk
  selection actions, retaining individual cup controls and assessment semantics.

- UI-LEGACY-APPEARANCE-003 removes remaining routine Legacy tasting hints,
  uses quiet text for Select all and keeps extended-mark explanations in the
  exact-score selector. Accessible assessment meaning and scoring are unchanged.

- UI-LEGACY-APPEARANCE-002 aligns the Legacy tasting form with the approved
  clean appearance: compact labelled notes and flavour pills, trusted coffee
  header and collapsible typed defects. Legacy rulers, cup checks, native
  selectors, saved scores and recovery behavior are preserved.

- UI-CVA-APPEARANCE-004 removes introductory and instruction clutter from the
  canonical CVA tasting screen, uses a plain Total score label and briefly
  acknowledges successful saves. Unavailable temperature is hidden only there;
  measured readings, required assessments, notes, scoring and provenance remain.

- UI-CVA-APPEARANCE-003 removes the information button from the CVA tasting
  footer, retaining its total, adapted label and Scan/Save actions. Full
  scoring information remains on Session Details sample cards.

- UI-CVA-APPEARANCE-002 simplifies the canonical CVA tasting form with a
  distinct coffee header, compact growing notes and a collapsible Defects
  section. Instructions move behind circled information controls; optional
  category inputs and the full Result section are removed from this view.
  Saved scoring rules, hidden note values, identity guards and other forms'
  default styling are preserved. The canonical total and scoring qualification
  remain available.

## [2026-11-30] — Codex PM/Release Manager

- UI-SESSIONS-005 adds a truthful local sample count beside each row's form
  details. Creator counts include the assigned roster; participant counts use
  included local membership. Invalid projections show Count unavailable rather
  than an invented zero. No new queries or selection changes.

- UI-SESSIONS-003 removes generated Session N list aliases from display,
  search, accessibility and delete-name decoration. Real session names,
  including Session 1, and stored public session references remain unchanged.

- UI-SESSIONS-002 presents saved Sessions as Quiet divider rows with wrapping
  names, validated form metadata and separate delete targets. Existing search,
  loading/deletion behavior and truthful upload accessibility remain; routine
  visual Not uploaded text and the screen's debug tag are removed.

- UI-CARD-CONSISTENCY-007 corrects the notes rule: drawers mirror note inputs
  normally visible on the tasting form, retaining supported empty boxes. Optional
  hidden category and unused Legacy roast-note boxes stay out of summaries;
  stored values and retained descriptor observations are unchanged.

- UI-CARD-CONSISTENCY-006 keeps every note field supported by the trusted form
  version visible in expanded sample drawers, with truthful empty/loading/failure
  states and original saved text. Existing recorded descriptor pills stay visible;
  unsupported fields are not invented. The standing rule is documented for future drawers.

- UI-CARD-CONSISTENCY-005 aligns Legacy shared Defect notes with CVA: after
  roast observations and before Final score, preserving the original saved
  string. Dedicated roast notes and all other source fields remain distinct.

- UI-CVA-011 displays existing saved shared Defect notes in current CVA sample
  details, without assigning them solely to bean or roast observations. Empty
  descriptions remain omitted; no new reads, fields or descriptor pills.

- UI-CVA-010 refreshes expanded CVA details for the current saved session/sample
  context and suppresses obsolete notes, pills, defects and score information
  during context changes or failed reads. Loading and unavailable feedback stay
  distinct from empty notes. Empty-box layout and performance work remain separate.

- UI-LEGACY-010 initially expands Legacy sample details when opening a completed
  session, matching CVA. Manual collapse/expand remains in control afterwards;
  inactive cards, data reads and completion permissions are unchanged.

- UI-SESSION-COPY-001 removes passive routine read-only footer paragraphs and
  the successful-load message from shared Session Details. Ownership checking,
  failure guidance, action errors and operation confirmations remain; access
  permissions and saved-data behavior are unchanged.

- UI-CARD-CONSISTENCY-004 aligns Legacy card frame, common spacing, identity
  text and expanded Final score hierarchy to CVA. Legacy's distinct fields,
  canonical values and larger expand target remain. CVA empty-note/context
  handling and remaining control differences are separately scoped follow-ups.

- UI-DEFECT-PILLS-001 gives recorded bean and roast defects on both sample cards
  one shared compact grey pill treatment. Smaller neutral icons and labels
  preserve recorded names and existing cup text. Other card differences and
  CVA saved-detail refresh remain separately staged work.

- UI-DEFECT-ICON-001 replaces Overdeveloped's letter glyph with the shared
  neutral outline flame in both forms and their existing selectors; the CVA
  saved summary gains that same icon beside its selected defect label. Labels,
  cup selections and observation-only scoring meaning are unchanged.

- UI-CARD-CONSISTENCY-003 matches Legacy read-only note surfaces to CVA's
  quieter text and panel treatment. Note content, placeholders and descriptor
  pills retain their existing meaning. This second stage waits for its own
  owner appearance check before further card changes.

- UI-CARD-CONSISTENCY-002 keeps Legacy Fragrance / Aroma and General notes
  summary boxes visible when empty, with distinct loading/unavailable messages.
  Populated notes/pills and existing styling remain unchanged. Later visual
  alignment to CVA waits for the owner's check of this first stage.

- UI-SCORE-INFO-003 places the same small circled information icon at the right
  of each form's Final score heading. Existing scoring explanations, dismissal
  behavior and other icon consumers are unchanged.

- UI-SCORE-INFO-001 moves full Legacy and CVA scoring explanations into a shared
  on-demand information dialog, preserving visible totals, count/adaptation
  qualifiers and historical/unsupported CVA warnings. CVA saved-note descriptor
  pills gain the same gap below their notes as Legacy. No scoring or data change.

## [2026-11-24] — Codex PM/Release Manager

- UI-LEGACY-009 aligns expanded Legacy sample drawers with the approved design:
  source-labelled notes and their recorded descriptor pills, neutral per-cup
  defect icons, canonical cup assessments, and roast observations above Final
  score. Existing headers, calculations and CVA drawers are unchanged. CVA
  drawer work follows a separate Legacy appearance checkpoint.

- UI-LEGACY-002 improves Legacy session sample cards with a precise single-row
  saved-score summary and separate expandable details for source-labelled notes,
  cup assessments, defects and final results. Existing open, removal and inactive
  card behaviour is preserved. CVA cards, scoring, storage and NFC are unchanged.
  This is the first staged card update; flavour pills and defect badges remain
  deferred. No new app build has been distributed.

- UI-LEGACY-003 corrects Legacy score values wrapping onto a second line by
  sizing summary cells from native text measurements. Full exact values remain
  readable; the existing horizontal scroll handles narrow or enlarged layouts.
  No scoring, CVA, data or native binary change. Actual iPhone confirmation
  follows the reviewed JavaScript update through the installed development client.

- UI-LEGACY-004 follows the failed UI-LEGACY-003 phone check: capture native
  measurement scalars before pooled events are released, and size each Legacy
  column for its displayed value/caption instead of reserving the longest value
  everywhere. Native owner acceptance remains pending after software integration.
  No typography, scoring, CVA, storage, NFC or native binary change.

- UI-LEGACY-006 applies the approved Legacy-first compact score design: seven
  complete quality values rotate clockwise, while captions and the total stay
  upright. A new additive 13-point bold numeric token and explicit native-measured
  bounds preserve digits and text scaling. Expanded results and CVA are unchanged;
  the Legacy phone checkpoint precedes any CVA implementation.

- UI-LEGACY-007 shortens the approved centred Legacy score boxes to a 48-point
  minimum, retaining native measured growth when larger glyphs need more room.
  Font, rotation, alignment, widths, CVA and all other behaviour are unchanged.
  The Legacy owner-phone height checkpoint remains before CVA implementation.

- UI-CVA-001 applies the accepted compact rotated summary to CVA Session Details
  cards: eight clockwise quality values with two-decimal display, upright captions
  and total, and measured 48-point cells. Integer CVA inputs/scoring, accepted
  Legacy cards and default ScoreRow consumers are unchanged. Actual CVA phone
  acceptance follows the protected software update through the existing client.

- UI-LEGACY-008 replaces the long Legacy collapsed scoring subtitle with the
  validated physical cup count: `Adapted · N cup(s)` for non-five samples, or
  `5 cups`. Full canonical scoring/extended-scale provenance stays in expanded
  details. No scoring, geometry, CVA, stored data or native change.

- UI-CVA-002 matches the CVA card header to the accepted design with genuine
  local Saved status and a compact physical-cup-count subtitle. Historical or
  unknown warnings remain visible, and full provenance is retained in expanded
  results. Existing controls, score geometry, Legacy and data policy are unchanged.

## Pending integration — 2026-10-27 — Codex PM/Release Manager

- R1-149 prepares the reviewed local session workflow for PR review, **not yet
  merged or released**: both forms, per-session two-character codes, verified
  assignment/recovery, explicit Save/Lock, creator/participant grey-card tasting,
  scoped removal, completion/edit reopening and current-revision Blind display.
- Includes verified Quick Cupping handoff, DRAFT scan/clear/check removal and
  explicit warned cup reassignment with a fresh write scan and separate check.
  Cancelling retains editable details; a write callback alone never adds a sample.
- R1-157 refreshes the draft audit/PR through R1-156: explicit reassignment can
  consent-bind opaque older assignment content without relaxing new output or
  protected Smart records. Explicit unverified restart preserves fields/spent
  codes and freshly checks another chosen cup; actual restart permissions and
  captured-render tests are corrected without unlocking ordinary setup controls.
- Integrated sessions use `cup_sessions_v1.db`, preserving the main profile and
  recognized integrated v1/v2/v3 data through the reviewed transactional v4 upgrade.
  Old main/experiment stores remain untouched and are not imported. This is
  ordinary installation-local SQLite, not encrypted production storage.
- Upload remains disconnected/disabled. No backend, queue, old-tag conversion,
  generic repair or pilot-readiness claim. See
  [the final integration audit](docs/R1_149_FINAL_INTEGRATION_AUDIT.md) for exact
  validation, inherited test failures, device evidence and remaining gates.

## [2026-10-09] — Codex Release Manager

- R1-011 versions the pure SCA Legacy form contract to accept 0.00–10.00 quality marks in 0.25 steps, while distinguishing Cup App's extension from the 2009 protocol's printed 6.00–9.75 table. The active `NDEF4.f=2` mapping now pins an immutable Legacy v2 definition; old v1 responses remain untouched and read-only. This changes no app binary or mobile UI. Versionless `f=2` tags cannot yet establish a safe account-free cold join; R1-010 must integrate and verify the v2 contract before phone testing or Release 1 claims. Merged through protected [PR #19](https://github.com/andrewstordy-gif/cup_app/pull/19) at `80725da170db00497769cabba6c4545994d39620`; exact integrated `main` validation passed. No build was distributed.

## [2026-10-07] — Codex Release Manager

- R1-009 pins the existing SCA CVA Affective form to each newly created prototype Session, removes the per-sample form picker, and visibly blocks unsupported or mismatched form routes instead of opening CVA by default. Older unversioned prototype sessions remain present but read-only. Independent code/QA, architecture/security, and static UX reviews passed; Andrew's iPhone check confirmed a one-cup smart-cup assignment, NDEF4 `f=1`/matching Session reference, app reopen, and scan back to the CVA screen. This does **not** add the SCA Legacy tasting screen, protected production storage, cloud sharing, or complete blind isolation. Merged through protected [PR #16](https://github.com/andrewstordy-gif/cup_app/pull/16) at `42a410507bee732bfb4a8fb2d1af18e485dc348b`; exact integrated `main` validation passed. No new app binary was distributed.

## [2026-10-05] — Codex Release Manager

- R1-005 replaced insecure fallback generation for new local IDs and 14-character NFC/session references with offline-capable cryptographic randomness, and added local collision guards that fail safely instead of overwriting another session. Existing prototype records and tag format were not migrated or changed. Independent and security reviews passed; the rebuilt iPhone offline creation/save/reopen check passed, while exact physical tag read-back and cloud sharing remain unverified. Merged through [PR #12](https://github.com/andrewstordy-gif/cup_app/pull/12) at `fa80421ea9d17fad4d91742e5510370ebce76b15`. No new build was distributed.
- R1-006 aligned the checked-in iOS public version to the existing `0.1.0 (5)` baseline, made Info.plist derive its version/build values from Xcode settings, and added a focused cross-platform version check and build-identification guidance. No app behaviour or build number changed; no build was distributed. Merged through [PR #10](https://github.com/andrewstordy-gif/cup_app/pull/10) at `aacafa9588560aa9b665145fecad6004b1661b6d`.

## [2026-10-01] — Codex

- Added `docs/PRODUCT_SPEC.md` as the top-level product authority and `docs/NDEF_PROTOCOL.md` as the subordinate canonical NFC protocol specification. The protocol now identifies FR-028B as an unresolved Release 1 blocker requiring an approved Product Owner/protocol decision.
- Adopted `docs/AI_DEVELOPMENT_OPERATING_MODEL.md`, including independent review, scoped parallel work, prospective integration validation, protected-`main` rules, and controlled Release Manager merges.
- Updated `AGENTS.md` and `CLAUDE.md` to bootstrap agents into the operating model, and added `docs/tasks/TASK_TEMPLATE.md` for the durable task-record workflow.
- Added `docs/tasks/SETUP-001.md` to record adoption evidence and review outcomes; centralized changelog ownership under the PM/Release process instead of requiring every implementation agent to edit it.

## [2026-07-01] — Claude Code

- `src/navigation/AppNavigator.js`: state-change writes (reset to OFF, switch to BREWING) now send `{}` for text2 and text3 instead of echoing the read values back. text4 (coffee session data) is still sent in full from the tag read. Relies on firmware 0.4.1 sparse-write support — the firmware leaves unchanged records alone when it receives `{}`.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: session-start write for smart cups now sends `{}` for text2 and text3 instead of echoing the read values. text4 is still the new session metadata sent in full.
- `src/features/cup-settings/screens/CupSettingsScreen.js`: settings write switched from `writeNdefMinimal` (write-only) to `readAndWriteNdefMinimal` so text4 is read from the tag and sent back in full, preventing coffee session data being lost. text1 and text2 sent as `{}`.

## [2026-06-25] — Codex

- `src/features/account/screens/AccountScreen.js`: made previous profile-photo cleanup best-effort and restricted it to stored profile photos in the app documents directory, so an iOS file-cleanup failure cannot block selecting a new TestFlight profile picture.
- `app.json`, `ios/cup/Info.plist`, and `ios/cup.xcodeproj/project.pbxproj`: bumped the iOS build number from `4` to `5` for a new TestFlight build containing the profile-photo fix.

## [2026-06-24] — Codex

- `src/navigation/AppNavigator.js` and `src/features/account/screens/AccountScreen.js`: renamed the visible Account entry/header to "Profile" while keeping the existing internal route/screen naming to avoid noisy navigation churn.
- `src/features/account/screens/AccountScreen.js`: replaced the placeholder Account blocks with an editable Profile screen containing a circular profile photo control, Name and Organisation inputs, explicit `SAVE` footer action, saved-profile loading on mount, and graceful permission/error status messages for photo library/camera access. Picked/captured photos are copied into the app document directory before previewing so the stored profile never depends on the original camera-roll URI.
- `src/data/userProfileRepository.js`, `package.json`, and `package-lock.json`: added a small AsyncStorage-backed profile repository for `{ uuid, name, organisation, photoUri }`, generating a stable UUID on first save and preserving it on later saves. Added `@react-native-async-storage/async-storage` and `expo-image-picker` for profile persistence and photo selection/capture.

- `src/data/localDatabase.js`: removed `sample_colour` from new `samples` table creation and added a guarded `user_version = 4` migration that drops the column from existing installs when present. The older compatibility path that re-added the column was removed so migrated databases stay aligned with the new schema.
- `src/data/sessionRepository.js`: removed all `sample_colour`/`sampleColour` persistence and return-shape handling from session saves, sample upserts, NDEF metadata imports, session loads, and active-sample lookups because sample colour is no longer part of the app data model.
- `src/features/cupping/constants/sessionDetails.js`: removed `SAMPLE_COLOUR_OPTIONS`, `normalizeSampleColour`, the `sampleColour` field from `createSample`, and the compact NDEF4 `k` field from metadata building/comparison so new cup writes no longer include sample colour.
- `src/services/nfcServiceMinimal.js` and `src/services/nfcTagClassifier.js`: stopped expanding/writing the NDEF4 `k` sample-colour key and removed `sampleColour`/`k` from the session-metadata classification shape. Existing cups that still contain `k` are harmless; the app simply ignores it going forward.
- `src/navigation/AppNavigator.js`, `src/features/home/screens/HomeScreen.js`, `src/features/cupping/screens/CuppingScreen.js`, and `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: removed the live UI/context plumbing for sample colour, including Home/Cupping props and the add-sample colour-cycling logic. `ActiveSessionScreen.js` was intentionally left untouched because it is an orphaned route per the current app direction.
- `docs/DATABASE_SCHEMA.md`: removed the `sample_colour` row from the documented `samples` table so the schema reference matches the live database model.
- `scripts/virtual-nfc-robustness-check.js`: updated the metadata verification check so legacy sample-colour differences are treated as ignored, matching the new sample-colour-free cup metadata contract.
- `app.json`: linked the app to the new EAS project `@andrewstordy/cup` so production iOS builds can be submitted through the EAS/TestFlight path.
- `README.md`: documented the TestFlight release account guardrail: use Apple ID `andrewstordy@gmail.com`, do not use the cached `andrew@ikawacoffee.com` session, and stop if EAS/App Store Connect routes the release through IKAWA LTD.
- `app.json`, `ios/cup/Info.plist`, and `ios/cup.xcodeproj/project.pbxproj`: bumped the iOS build number from `2` to `3` after App Store Connect rejected a duplicate build-number submission.
- `app.json`, `ios/cup/Info.plist`, and `ios/cup.xcodeproj/project.pbxproj`: bumped the iOS build number from `3` to `4` after confirming App Store Connect already had an older build `3`.

## [2026-06-23] — Claude Code

- `src/navigation/AppNavigator.js`: restyled the "CUP Menu" drawer to match the style guide's documented navigation-row pattern (`FooterLinkRow` in `StyleGuideScreen.js`), per user request. Added pressed-state opacity feedback (previously missing), a top border on the list so dividers appear above the first row too, and replaced the `AppIcon` chevron-right icon with the plain `›` text glyph the style guide itself uses, styled identically (`typography.text_body`, `colors.inkSoft`, `fontSize: 20`). Row layout/labels/actions are unchanged — this is a styling-only pass, no behavior changed. Removed the now-unused `AppIcon` import.
- `src/navigation/AppNavigator.js`: removed the "New Session" item from the `MENU_ITEMS` drawer list, per user request. Removed the now-dead `clearSessionId` handling in the drawer's `onPress` (no remaining item sets it). `CuppingSessionScreen`'s own "new session" entry point (reached via "Cupping Sessions" in the same drawer) is unaffected — this only removes the direct drawer shortcut.
- `src/navigation/AppNavigator.js`: removed the "Style Guide" and "NFC Test" items from the drawer, per user request. Removed the now-dead `nfc-test`-specific hidden-item styling (`hiddenDrawerItem`/`hiddenDrawerItemText` and their conditional application) since it was only ever used for that one item. Left the underlying `StyleGuideScreen`/`NfcServiceTestScreen` route render blocks and imports in place, unreachable now but not deleted — same as other previously-orphaned screens in this app (e.g. `ActiveSessionScreen`), in case they're wanted again later.
- `src/navigation/AppNavigator.js`: added "Account" to the top of the `MENU_ITEMS` drawer list, per user request — `AccountScreen` already existed and had a working route, it just had no entry point anywhere in the app until now.
- `src/navigation/AppNavigator.js` and `src/features/cup-settings/screens/CupSettingsScreen.js`: moved "Reset Cup to OFF" and "Switch Cup to BREWING" from drawer menu actions into the Cup Settings screen, per user request. The drawer no longer has `action`-based items (removed the now-dead `reset-cup-off`/`switch-cup-brewing` branches from the drawer's `onPress`); `handleResetCupToOffFromMenu`/`handleSwitchCupToBrewingFromMenu` themselves are unchanged and now passed into `CupSettingsScreen` as `onResetCupToOff`/`onSwitchCupToBrewing`, rendered as two new buttons under a "Cup Actions" section (muted/secondary styling, matching the style guide's "Add Aroma" convention).
- `src/features/cup-settings/screens/CupSettingsScreen.js`: added a read-only "Cup Status" section at the top of the screen, showing `OFF`/`READY`/`BREWING`/`CUPPING`/`LOW BATTERY` (or `UNKNOWN`) derived from `text1.s`/`state`, per user request. Mirrors `AppNavigator.js`'s existing `getStateLabel` mapping exactly — state `4` ("Low Battery") is a real firmware-reported value, not a battery-percentage threshold the app computes. Shows `"-"` until "Read Settings" is scanned, same pattern as Battery Level/Firmware Version.

## [2026-06-23] — Codex

- `src/services/nfcTagClassifier.js` and `src/navigation/AppNavigator.js`: fixed smart cups reopened without live-scan runtime data being misclassified as NTAG cups and therefore showing all cupping fields. Extracted the shared `looksLikeSmartCupUuid` E0-prefix heuristic from `isSmartCupHardwareTag`, and `buildContextFromSessionSample` now only defaults missing `tagType` to `NFC_TAG_TYPES.NTAG_CUP` for non-smart-looking UUIDs. This preserves the NTAG all-fields fix while letting smart cups reached by quick-start, tap-from-details, or sample-swipe paths fall back to the existing `cupStateNumber` gating.

## [2026-06-22] — Claude Code

- `src/features/cupping/components/CheckSampleScreen.js`: fixed its Header overlapping the status bar/notch. `App.js` wraps the whole app in a single `SafeAreaView`, but React Native's `Modal` (used to present this screen from `CuppingSessionDetailsScreen.js`) renders its content in a separate native presentation layer outside that view hierarchy, so it never inherited the safe-area inset. `AddCoffeeSampleSheet` (also a `Modal`) never hit this since it's bottom-anchored and never reaches the status bar — this is the first top-anchored full-screen modal in the app. Wrapped this screen's own root view in a `SafeAreaView`.
- `src/features/cup-settings/screens/CupSettingsScreen.js`: added a read-only "Battery Level" section, sourced from `text2.battery`/`text2.b` (read but previously discarded by `buildFieldsFromParsed`, which only ever extracted `text3` settings fields). Shows `"-"` until a cup is scanned via "Read Settings", per user request — not part of `settingsPayload`, so it's never written back; `handleWriteSettings`'s existing `text2: {}` write (which already wipes this field today) was deliberately left unchanged, per user request not to touch NDEF write behaviour at this stage.
- `src/services/nfcServiceMinimal.js`: added decoding for `v` (firmware version), a new optional field in NDEF2 (cup status, cup-owned/read-only) added by cup firmware ≥0.3.0 alongside the existing `t`/`m`/`b`/`u` fields. `normalizeText2Payload` now expands it to `firmwareVersion`, falling back gracefully (`undefined`, never throwing) on older firmware that omits it. Deliberately **not** added to `compactText2Payload` (the write-side allowlist) — NDEF2 is cup-owned and republished by the cup itself on its next Stage 1, so the app must never write `v` back.
- `src/features/cup-settings/screens/CupSettingsScreen.js`: surfaced the new firmware version as a read-only "Firmware Version" section, same pattern as "Battery Level" — shows `"-"` until scanned, not part of `settingsPayload`.
- `README.md`: documented the new `NDEF2.v` (firmware version) field alongside the existing `NDEF2` compact-key list, noting it's optional/cup-owned and never written back by the app.

## [2026-06-22] — Codex

- Added a mandatory post-write Check Sample flow for cup sample writes:
  - `src/features/cupping/components/CheckSampleScreen.js`: added a simple full-screen verification screen with the shared `Header` and `ScreenFooter`, showing `SCAN TO CHECK CUP` for pending checks and `RE-WRITE SAMPLE` after a mismatch.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: after adding a sample or saving edited sample metadata to a physical cup, the screen now opens the Check Sample modal instead of treating the write as complete. Verification uses the existing `handleVerifySample` NFC read path, and mismatch recovery reuses the existing `handleRewriteSample` NFC write path before prompting another check.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: `handleVerifySample` now returns true/false while preserving its existing status messages and verification side effects. Quick Cupping navigation is deferred until the first written sample passes Check Sample, so a quick-start cup no longer jumps into scoring before its NDEF data is confirmed.

## [2026-06-21] — Claude Code

- `src/navigation/AppNavigator.js`: fixed scanning a reset-to-OFF NTAG incorrectly showing "This session is already complete" instead of the sleep/choice dialog. The `isNtagCupLike` branch of `scanCupForAssessment` (covering `NTAG_CUP`/`GENERIC_NDEF_TAG`/`EMPTY_TAG` classifications) never checked the cup's own reported `text1.state` at all — it went straight to looking up the physical tag's hardware ID via `findActiveSampleByCupUUID`. Resetting a cup to OFF only blanks its NDEF content; it doesn't delete the database row linking that tag ID to its old sample, so a reset NTAG that was previously used in a now-complete session was still found by ID and treated as belonging to that complete session, regardless of its own state. Added the same `cupState === 0` sleeping check the "regular" (non-NTAG-classified) branch already had, before any database lookup runs.
- `src/navigation/AppNavigator.js`: fixed `CuppingScreen` opening with only Fragrance enabled for NTAG-cup samples reopened via tap/swipe/quick-start (instead of all fields, per user request — NTAGs have no real state machine, so the cup itself "does not know what state it is in"). `CuppingScreen` already has an `isNtagCup` check that opens every field, but it only becomes true when `tagType` is known from a live scan in the current app session (via `sampleRuntimeById`); `buildContextFromSessionSample` — used by every non-live-scan entry point — previously defaulted `tagType` to `null` when that runtime memory wasn't available, falling through to the smart-cup state-gated logic instead. Defaulted it to `NFC_TAG_TYPES.NTAG_CUP` instead, since none of this function's callers represent a live scan anyway and there's no persisted way to know a sample's actual hardware type without one.

- `src/navigation/AppNavigator.js`: fixed the Quick Cupping flow opening `CuppingScreen` with both Fragrance and Aroma enabled, instead of Fragrance only like a genuine fresh scan would. `buildContextFromSessionSample` always hardcoded `cupStateNumber: 3` (CUPPING) since none of its other callers represent a live scan — but the quick-cupping completion moment is effectively equivalent to one, since the cup was just written. Added optional `cupStateNumber`/`cupStatus` overrides to `buildContextFromSessionSample` (defaulting to the existing behaviour for every other caller), and `handleQuickStartSampleReady` now passes `cupStateNumber: 1` / `state: "READY"`, matching what a real fresh scan of that same cup would produce.
- `src/navigation/AppNavigator.js`: unified the "Cup Not in Session" dialog (shown when a plain NTAG cup with no recognised session metadata is scanned) with the sleep-state cup choice dialog, per user request. Its "Use without session" button (which wrote `sessionUUID: "NO-SESSION"` to the cup, the same no-session mode being phased out) is now "Quick cupping", reusing `handleStartQuickCuppingFromSleepDialog` directly — it already resets both dialogs' visibility, so no new handler was needed. Removed the now-unused `handleUseWithoutSessionFromNotInSessionDialog`. Applied the same `variant="cupping-choice"` styling (charcoal "Add cup to session", grey "Quick cupping") for visual consistency between the two dialogs.

- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: hid the "ADD SAMPLE" button and each sample card's pencil edit icon while the session's derived status is "In Progress" (reusing the existing `showInProgressFooter` flag), per user request. Draft, Pending, and Complete states are unaffected — `onEditSample` is passed as `undefined` for In Progress (which `CoffeeSampleCard` already treats as "no pencil icon"), and "ADD SAMPLE" is now also gated on `!showInProgressFooter` alongside its existing `!isSessionComplete` check.
- `src/services/nfcServiceMinimal.js`: fixed `m` (cupping mode) and `f` (cupping form) being silently dropped from every NDEF text4 write. `compactText4Payload` is a separate, lower-level allowlist that actually shapes what gets serialized to the physical tag, distinct from `buildCompactSessionMetadata` (which already built `m`/`f` correctly) — the Codex change that added these two fields updated the latter but missed this one, so the keys never reached the cup despite the JS object correctly containing them. Added the same two fields to `compactText4Payload`'s allowlist. The read-side counterpart (`normalizeText4Payload`) was already non-lossy (it spreads `...payload` first), so no fix was needed there.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js` and `src/features/cupping/components/AddCoffeeSampleSheet.js`: the Add/Edit Sample sheet's "Cupping Mode" field now shows blue placeholder text reading "Select cupping mode" until explicitly chosen, then switches to the real selected label — mirroring the existing "Number of Cups" default-flag pattern, since `cuppingMode` defaults to `"blind"` (a real, always-truthy label), so a simple "label is empty" check never showed a placeholder before.
- `src/components/ui/WarningDialog.js`: added optional `secondaryButtonStyle`/`secondaryButtonTextStyle`/`okButtonStyle`/`okButtonTextStyle` props, so individual `variant="cupping-choice"` dialogs can override the default blue/dark button colours without affecting other dialogs using the same shared component (e.g. the newly-added "session already complete" choice dialog keeps its blue/dark colours unchanged). `src/navigation/AppNavigator.js`: the sleep-state cup choice dialog's buttons now match the style guide's documented examples exactly — "Add cup to session" is charcoal with white text (`colors.ink`, same as the style guide's "Save" button), "Quick cupping" is grey with charcoal text (`colors.muted`/`colors.ink`, same as the style guide's "Add Aroma" button) — per user correction after an initial attempt used grey for both.

## [2026-06-21] — Codex

- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: moved the In Progress `COMPLETE SESSION` action out of the scrollable content and into a new `ScreenFooterDual`, reusing `handleCompleteSession` and its existing incomplete-session `WarningDialog` behaviour unchanged. Draft, Pending, and Complete footer behaviour is unchanged, including the existing Pending clean-state `SCAN CUP` / dirty-state `SAVE` branch.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: the In Progress dual footer has `COMPLETE SESSION` as the primary (top) action and blue `SCAN CUP` as secondary (bottom), per user preference (briefly swapped the other way and back during review). Added a `completeButtonText` style (white) since `ScreenFooterDual`'s secondary/primary defaults assume outline-button text styling, which would otherwise make the dark-filled `COMPLETE SESSION` label invisible. Also removed `completeButton`'s stale `marginBottom: 12` left over from when it was an inline block above other content.
- `src/navigation/AppNavigator.js` and `src/features/home/screens/HomeScreen.js`: added `homeSampleNumber` alongside the existing home sample colour state, set/reset it from the same scan and reset paths, and pass it into Home. While Home is in the Brewing state, the header title now shows the bare sample number (for example `1`) instead of the literal `Brewing`, matching the Cupping screen title pattern; all non-brewing titles remain unchanged.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added a Complete-state-only fixed upload footer, matching `SessionCompleteScreen.js`'s muted full-width icon pill but using a real no-op `Pressable` with `Ionicons` `cloud-upload-outline` and accessibility label "Upload session" until upload/cloud sync exists. Draft, Pending, and In Progress footer branches are unchanged.
- `src/features/cupping/components/CoffeeSampleCard.js` and `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added the prototype-matching `defaultExpanded` prop to `CoffeeSampleCard` and pass `defaultExpanded={isSessionComplete}` from session details, so sample cards start expanded only for Complete sessions and remain collapsed by default elsewhere.
- Fixed three cupping-flow numbering/count issues:
  - `src/features/cupping/screens/CuppingScreen.js`: both `DefectsSection` render paths now pass `cupTotal={defectsCupTotal || 1}`, so defect markers fall back to a standalone one-cup sample count instead of the unrelated session-wide `cupTotal` pager count.
  - `src/features/cupping/components/CoffeeSampleCard.js`: the collapsed card's large sample number and related accessibility labels now prefer a valid positive `sample.sampleNumber`, falling back to `index + 1`, matching the title fallback used by `CuppingScreen`.
  - `src/features/cupping/constants/sessionDetails.js` and `src/data/sessionRepository.js`: widened live cup-number options/coercion from 1-5 to 1-8, changed invalid/missing cup-number defaults from 3 to 5, and widened defect slot mask helper defaults to eight cups. `DefectsSection.js` was checked for hidden five-cup ceilings; its only remaining `cupTotal = 5` is the component prop default explicitly left unchanged.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js` and `src/features/cupping/components/AddCoffeeSampleSheet.js`: made the Add/Edit Sample sheet's Number of Cups field default to a real usable value of `5`. The untouched default displays as blue placeholder-style text, but `5` is still sent to the cup if the user does not open the dropdown; selecting any value clears the default flag and renders the number in normal text colour, including when the explicit choice is also `5`.
- Persisted cupping mode and cupping form through the live session data model and cup metadata:
  - `src/data/localDatabase.js`: added `sessions.cupping_mode TEXT NOT NULL DEFAULT 'blind'` and `samples.cupping_form INTEGER NOT NULL DEFAULT 1` to new database creation plus guarded `PRAGMA table_info` migrations for existing installs.
  - `src/features/cupping/constants/sessionDetails.js`: added shared `CUPPING_FORM_OPTIONS` with the persisted `SCA CVA` option, normalization/label/compact helpers for cupping form, compact cupping mode helpers (`blind`/`open` ⇄ `b`/`o`), and unconditional compact metadata keys `m` (mode) and `f` (form) in `buildCompactSessionMetadata`; `doesMetadataMatchExpected` now compares those keys while accepting expanded field names too.
  - `src/data/sessionRepository.js`: saves and reloads `cuppingMode` on sessions and `cuppingForm` on samples, preserves both through NDEF metadata import/upsert paths, and returns them from active-sample lookups so scanned/imported cups keep the same persisted context.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: loads/saves the real `cuppingMode`, includes it in cup writes and verification metadata, tracks per-sample `sheetCuppingForm`, and writes edited sample form changes back through the existing NFC rewrite flow before updating local state.
  - `src/features/cupping/components/AddCoffeeSampleSheet.js`: replaced the inert hard-coded Form row with a measured modal dropdown backed by `CUPPING_FORM_OPTIONS`, so the currently single `SCA CVA` form is now a real persisted field instead of a visual placeholder.
- Wired live cupping mode into the scoring screen's mock/prototype layout:
  - `src/navigation/AppNavigator.js`: carries `cuppingMode`, `coffeeNameOrigin`, and `process` into `selectedCupContext` from session-detail sample taps, sample swipes, and both NTAG/NDEF scan branches, then passes those props into `CuppingScreen`.
  - `src/features/cupping/screens/CuppingScreen.js`: accepts the new props and, only for `cuppingMode === "open"` in the mock layout, renders the prototype-matching fixed coffee metadata block below the header. Blind mode renders no identity block. The focused-notes scroll offset now uses the prototype's open/blind values (`72 * scale` / `128 * scale`); no extra scroll-target height is added because note measurements are already relative to the ScrollView content, but the defects drawer overlay now includes the measured metadata height so it stays below the open-mode block like the prototype.
- `src/components/ui/NotesInput.js`: fixed disabled notes inputs still flashing the iOS keyboard/accessory area on tap by only attaching `inputAccessoryViewID` when the input is enabled and by setting disabled `TextInput`s to `pointerEvents="none"`. The Done accessory bar and all value/focus/change wiring remain unchanged for enabled inputs.
- Moved cupping mode from a session-level field to a per-sample field, matching cupping form and allowing mixed blind/open samples within one session:
  - `src/data/localDatabase.js`: removed `sessions.cupping_mode` from new schema creation, added `samples.cupping_mode TEXT NOT NULL DEFAULT 'blind'`, and added a `user_version = 3` migration that backfills existing sample rows from their parent session mode before dropping the old session column.
  - `src/data/sessionRepository.js`: removed session-level cupping-mode save/load/upsert SQL, now saves/updates/loads `cuppingMode` on each sample, carries it through cup metadata import/upsert paths, and returns it from active-sample lookups beside the existing per-sample cupping form.
  - `src/navigation/AppNavigator.js`: stopped copying a session mode onto every loaded sample so CuppingScreen contexts now use the stored per-sample mode.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: removed the session header Cupping Mode dropdown, added sheet-level `sheetCuppingMode`, and writes the selected per-sample mode into cup metadata for new samples, edited samples, verification, and NFC rewrites.
  - `src/features/cupping/components/AddCoffeeSampleSheet.js`: added a measured modal Cupping Mode dropdown backed by `CUPPING_MODE_OPTIONS`, placed alongside the persisted Form field so add/edit sample flows can choose blind or open per cup.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js` and `src/features/cupping/components/AddCoffeeSampleSheet.js`: made the Add/Edit Sample sheet's Cupping Mode field follow the same default-selection pattern as Number of Cups. New samples still carry the real default value `blind`, but the untouched field now displays blue placeholder text reading "Select cupping mode" until the user explicitly chooses a mode; edit mode shows the persisted mode as normal text.
- `src/navigation/AppNavigator.js`: when a scanned cup belongs to a completed session, the shared Home/Cupping scan flow now shows a cupping-choice dialog instead of immediately entering the read-only Cupping screen. "Reset Cup to OFF" reuses the existing reset-to-off NFC action, "Stay in Session" continues into the read-only session review using the deferred return route, and dismissing the dialog leaves the user on Home without resetting or navigating.
- Replaced the sleep-dialog "Quick cupping" no-session write with a real single-cup session flow:
  - `src/features/cupping/constants/sessionDetails.js`: added session type key `7` labelled "Quick Cupping".
  - `src/navigation/AppNavigator.js`: the sleep dialog's grey "Quick cupping" action now starts a pending quick-start visit to `CuppingSessionDetailsScreen` instead of writing `sessionUUID: "NO-SESSION"` to the cup. Once the first sample is written, AppNavigator builds the normal CuppingScreen context with `buildContextFromSessionSample`, stores the new session id, and navigates to CuppingScreen with "Cupping Session Details" as the return route.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added `quickStartSessionTypeKey` and `onQuickStartSampleReady` props so the screen can initialize a new Quick Cupping session, open the Add Sample sheet once, use the coffee name as the session name, and hand the first saved sample back to navigation without duplicating NFC write/save logic.
- `src/navigation/AppNavigator.js`: consolidated the sleeping-cup and "Cup Not in Session" choice prompts onto the existing sleep dialog state/ref. Both NTAG and NDEF not-in-session scan paths now show the same "How would you like to use this cup?" cupping-choice dialog as a sleeping cup, and the duplicate not-in-session dialog state/ref/render block was removed while preserving the existing "Add cup to session" and "Quick cupping" handlers and styling.

## [2026-06-20] — Claude Code

- `src/features/cupping/components/CoffeeSampleCard.js`: removed the metadata/verification section from the expanded card (Cup UUID, sample colour dot + "Sample N", the cup-count dots row, and the Complete/Verification badge) and the Check Cup/Rewrite Cup actions row, per user request to match the style-guide prototype's minimal expanded layout. Removed the now-unused `onVerify`/`onRewrite`/`isVerifying`/`isRewriting` props and associated derived variables/styles.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: stopped passing the now-removed props (plus the already-unused `onUpdate`) to `CoffeeSampleCard`. Left `handleVerifySample`/`handleRewriteSample` and their NFC verification/rewrite logic in place, unused — that's real hardware-interfacing functionality, not styling, so it wasn't deleted outright; flagged for the user to confirm before removing fully.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: removed the "Delete Session" button per user request. Removed the now-unused `canDeleteSession` and `deleteButton`/`deleteButtonText` styles. Left `handleConfirmDelete`, `isDeleteDialogVisible`, and the delete confirmation `WarningDialog` in place — that's real session-deletion logic, now unreachable from this screen rather than deleted outright, same as the verify/rewrite cup logic above.

- `src/components/ui/ScreenFooter.js`: added an optional `instructions` prop to `ScreenFooter` (single-action variant), rendering a centered muted status line above the button inside the same bordered/surface footer container — the same pattern just documented in the style guide and already used manually in `CupSettingsScreen.js`.
- `src/features/home/screens/HomeScreen.js`: moved the "Press scan and hold your phone near the base of the cup." instruction text from a standalone block above the footer into the footer itself, via the new `instructions` prop on `ScreenFooter`. Removed the now-unused `scanInstruction` style. Only shown in the non-brewing single-button footer state, matching where the text was shown previously.


- `src/features/style-guide/screens/StyleGuideScreen.js`: added a third "Screen Footers" example, "With instructions", matching the footer pattern already used in `CupSettingsScreen.js` (a centered, muted status/instruction line above the primary button, inside the same bordered/surface footer container) — per user request to document this pattern in the style guide.


- `src/features/home/screens/HomeScreen.js`: removed the coloured sample dot shown next to the brewing timer (`brewingTimerDot`), per user request. The `sampleColour` prop is left in place (still passed in from `AppNavigator.js`) in case other brewing-state UI needs it later, but it's currently unused within this file.

- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: fixed `isSessionComplete` still auto-deriving `true` once every sample's fields were scored (`samples.every(isComplete)`), which bypassed the explicit "COMPLETE SESSION" button added earlier today and caused the details screen's badge to show "Complete" while `CuppingSessionScreen`'s list card (reading the raw DB `sessionStatus`) correctly still showed "In Progress". `isSessionComplete` is now solely `sessionStatus === "complete"`, so completion only happens via the explicit button.

- `CuppingScreen.js`: aligned the live (mock-layout) cupping form's spacing with `CuppingFormPrototypeScreen.js`:
  - Scroll content padding: `paddingHorizontal` changed from a fixed `10` to `26 * scale`, and `paddingTop` from `0` to `spacing.sm`, matching the prototype's `body`/scroll padding (only applied when `usesMockCuppingLayout` is true — the legacy non-mock layout is unaffected).
  - `cuppingFieldBlock` gained `marginBottom: spacing.sm` (previously empty), giving the same breathing room between attribute sections as the prototype's `fieldBlock`.
  - Defects drawer header bars (`mockBottomDrawer`, `designCDefectSection`) changed from `colors.panel` background with both top+bottom `colors.border` borders to `colors.surface` background with only a top `colors.quietBorder` border — so the collapsed drawer now reads as part of the white footer instead of a separate grey bar, matching the prototype's `drawerHeader`. The legacy-layout-only `defectsDrawer`/`defectsDrawerContent` styles were left untouched.
  - Notes input spacing tightened to match the prototype: internal `paddingTop`/`paddingBottom` reduced from `12 * scale` to `8 * scale`, and `marginBottom` simplified from a per-field mix of `spacing.sm`/`spacing.md`/`14 * scale` down to the prototype's `spacing.xs` (when live flavour pills are shown) or `0`.
  - Notes input `minHeight` reduced from `148 * scale` to `114 * scale` to match the prototype's box height, per user confirmation.
- `HomeScreen.js` brewing state (NDEF1 state 2): added a `primaryStyle` prop on `ScreenFooterDual` so "SCAN CUP" could be styled blue, then on user correction swapped the slot assignment — "ADD AROMA" is now the primary (top) button and "SCAN CUP" is the secondary (bottom) button. Added matching `secondaryStyle`/`secondaryTextStyle` props to `ScreenFooterDual` (`src/components/ui/ScreenFooter.js`, defaulting to the existing outline style so `StyleGuideScreen.js`'s "Dual Action Footer" demo is unaffected) so "SCAN CUP" keeps its blue fill (`styles.scanButton`) and white text (`styles.scanButtonText`, new) even while occupying the secondary slot.
- `CuppingScreen.js`: aligned two more pieces of the mock-layout scoring screen with `CuppingFormPrototypeScreen.js`, per user comparison:
  - `CuppingTitleContent` simplified to just show the sample number (e.g. "1") instead of a coloured dot plus "1/1" — matching the prototype's plain `<Text>1</Text>` title. Removed the now-dead `resolveSamplesInSession` helper and the now-unused `cuppingHeaderTitle`/`cuppingHeaderDot` styles.
  - `DefectBadgeRow` (the defect-pill summary shown in `renderScoreSummary`) restyled from a large icon+text capsule (`colors.border`, scaled `borderRadius`/`minHeight`, an icon circle) to the prototype's plain uppercase text pill (`colors.panel` background, `colors.quietBorder` border, fixed `borderRadius: 15`/padding, no icon). This only affects the score-summary defect pills — the separate `DefectsSection` per-cup-slot selection pills were already aligned with the prototype in an earlier change.
- `HomeScreen.js` brewing state: "ADD AROMA" (the primary/top button) is now styled as a secondary/de-emphasized action — `colors.muted` grey background with `colors.ink` text — instead of the default solid dark button, since "SCAN CUP" is the primary action here. Added a matching `primaryTextStyle` prop to `ScreenFooterDual` (`src/components/ui/ScreenFooter.js`, alongside the existing `primaryStyle`) so the button's text colour could be overridden too.

## [2026-06-20] — Codex

- `src/features/cupping/screens/CuppingScreen.js`: aligned the mock-layout notes focus scrolling with `CuppingFormPrototypeScreen.js` while leaving the legacy non-mock path on its previous field-block target, fallback offsets, and two-attempt schedule.
  - Added `noteInputOffsetYRef` and an `onLayout` wrapper around each mock-layout `NotesInput`, so the scroll target uses the notes input's own offset within the cupping field block instead of only the field block's top.
  - Switched the mock-layout target to the prototype's blind-mode `focusedNotesTopOffset` behaviour (`128 * scale`), because the live screen has no open-mode fixed coffee metadata block equivalent; the focused notes box should therefore land with the default blind-mode clearance.
  - Adopted the prototype's four-step keyboard-animation retry schedule (`requestAnimationFrame`, `120ms`, `280ms`, `420ms`) for mock-layout notes scrolling, so the final scroll can recover when `KeyboardAvoidingView` resizing is still in flight.
  - Kept `keyboardVerticalOffset={72}` because the live mock layout renders its own `cuppingHeaderLayer` header chrome above the `KeyboardAvoidingView`, making its offset intentionally taller than the prototype's simpler `56` header. `automaticallyAdjustKeyboardInsets` is now restricted to `usesMockCuppingLayout && Platform.OS === "ios"`, matching the prototype's iOS-only inset behaviour without changing the non-mock layout.
- `src/features/cupping/screens/CuppingScreen.js`: fixed completed samples reopening in the legacy cupping layout by including `isSessionComplete` in the mock-layout gate and rendering `FEEDBACK_FIELDS` for completed samples, so re-scanned completed cups show the prototype-matching score circles and notes boxes with saved values.
  - Kept `enabledFields` itself unchanged, but guarded `isFieldEnabled` so completed non-final-mode samples are read-only; `CuppingScoreRow` receives `disabled={!fieldEnabled}` and `NotesInput` receives `disabled={!noteGroupEnabled}`, so filled completed fields render without becoming editable.
  - Left the mock footer logic unchanged: completed non-final-mode samples still do not show the save/scan footer because `canCaptureFeedback` is false. The defects dock can still render on completed samples without the footer underneath; this may need product review separately if the dock should also be hidden or locked for completed review.
- `src/features/cupping/screens/CuppingScreen.js`: restored the mock-layout footer for completed samples by allowing the existing footer block to render when `isSessionComplete` is true and `isFinalMode` is false.
  - The footer's existing button logic is unchanged: completed read-only samples have no pending edits, so the closed-drawer state falls through to the blue `SCAN CUP` button wired to `onScanPress`; opening the defects drawer still switches that existing block to its `Save`/close-drawer behaviour.
- Added navigation from session details sample cards into the live cupping screen:
  - `src/features/cupping/components/CoffeeSampleCard.js`: the main collapsed card area now opens scoring when a sample has a real `cupUUID`, while the chevron remains the dedicated expand/collapse control. For samples without a written cup UUID, tapping the main collapsed area still expands/collapses locally.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added an `onOpenSample` prop and passes it only for samples with a real cup UUID, including completion state from `sampleStatusById` so completed samples open read-only.
  - `src/navigation/AppNavigator.js`: added a details-screen sample launcher that reuses the existing `buildContextFromSessionSample` context pattern, passes the current details `sessionId`, and opens `CuppingScreen` with `cuppingReturnRoute` set to `Cupping Session Details`.
- Exposed per-field sample score status for session details cards:
  - `src/data/sessionRepository.js`: exported `CUPPING_SCORE_FIELDS` and extended `getSessionSampleFinalStatus` to include `scoresByField` and `hasAnyFeedback` for every sample while preserving the existing `isComplete` and `finalScore` values.
  - `src/features/cupping/components/CoffeeSampleCard.js`: maps `status.scoresByField` through `makeScores` and `CUPPING_SCORE_FIELDS` so collapsed score grids show saved per-attribute scores when present, falling back to `EMPTY_SCORES` for unstarted samples.
- `src/navigation/AppNavigator.js`: updated `scanCupForAssessment` so both NTAG and regular NDEF cup scans with a session now set `selectedSessionId` and return from `CuppingScreen` to `Cupping Session Details` instead of the retired-in-spirit `Pending Session`/`Complete Session` routes; scans without a session still fall back to `Home`.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: changed the metadata status badge to derive its display label from data already loaded on the details screen, while leaving the raw DB-backed `sessionStatus` state untouched. The badge now shows `Complete` when `isSessionComplete` is true, `In Progress` when any sample has `sampleStatusById[sample.id].hasAnyFeedback`, `Pending` when samples exist but no feedback has been recorded, and `Draft` when the session has no samples yet.
- Moved session completion from automatic scoring saves to an explicit details-screen action:
  - `src/features/cupping/screens/CuppingScreen.js`: removed the two `markSessionCompleteIfAllSamplesComplete` calls from `handleSave` and `handleSaveFinalScore`, so saving score data no longer auto-completes the session.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added a prototype-style charcoal `COMPLETE SESSION` footer button that appears only for the derived `In Progress` state, calls `markSessionCompleteIfAllSamplesComplete`, updates the local status to `Complete` on success, and shows a `WarningDialog` if any sample is not fully scored.
- Unified session status badge derivation across the session list and details screen:
  - `src/features/cupping/constants/sessionDetails.js`: exported the shared `getSessionStatusBadgeLabel` helper with the Draft/Pending/In Progress/Complete rules based on explicit completion, actual sample rows, and `hasAnyFeedback`.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: now imports the shared helper instead of defining the badge mapping locally.
  - `src/features/cupping/screens/CuppingSessionScreen.js`: removed its raw-DB-status-only mapper and now loads each session's actual sample rows plus `getSessionSampleFinalStatus` in parallel before rendering the same derived badge label as the details screen.
- Made `sessions.status` a persisted progress source of truth:
  - `src/data/localDatabase.js`: fixed the cold-start migration replay bug by guarding the legacy `pending`/`active` status rename with persisted `PRAGMA user_version`, then added a version-2 backfill that computes `new`, `pending`, or `in_progress` from actual sample rows and feedback rows while preserving `complete`.
  - `src/data/sessionRepository.js`: added exported `recomputeSessionProgressStatus(sessionId)` and the DB-scoped recompute helper, which skips `complete`, maps no samples to `new`, samples without feedback to `pending`, and any feedback to `in_progress`.
  - `src/data/sessionRepository.js`: calls recompute after the write paths that can change sample/feedback progress (`saveSessionWithSamples`, `upsertSessionSampleFromCupMetadata`, `deleteSampleFromSession`, `saveSampleFeedbackBatch`, `clearSampleFeedbackFields`, and `clearSampleFinalFeedbackFields`) and includes `in_progress` in cup/session lookup filters so recomputed sessions remain scannable.
- `src/navigation/AppNavigator.js`: fixed DB/tap-driven sample reopens falling back to the legacy cupping layout by making `buildContextFromSessionSample` always provide `cupStateNumber: 3` and a `CUPPING` status for reopen contexts. Real NFC scans still build their own live cup state directly, while runtime display fields such as tag type and timing remain unchanged.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: aligned the live session details layout more closely with `SessionPrototypeScreen.js` by removing the rendered `Samples in Session` input row while preserving its backing state/metadata fallbacks, moving `SAVE` into a fixed `ScreenFooter`, changing the section label to the prototype `SAMPLES` caption style, and restyling/relabeling the add action as the muted `ADD SAMPLE` button without changing its handler or visibility condition.
- `src/features/style-guide/screens/SessionPrototypeScreen.js`: fixed a rebuild/runtime crash by importing the `EMPTY_SCORES` and `SampleCard` symbols that the prototype screen already referenced when constructing and rendering its static sample list.
- Realigned the expanded coffee sample card and edit flow with the session prototype:
  - `src/features/cupping/components/CoffeeSampleCard.js`: added the prototype-style pencil edit affordance beside the collapsed sample number, keeping the collapsed card tap for scoring and the chevron for expand/collapse. The pencil opens the shared edit drawer and stops propagation so it does not trigger card scoring/open behaviour; it is disabled for completed samples to preserve the existing locked-sample rule.
  - `src/features/cupping/components/CoffeeSampleCard.js`: replaced the expanded inline Coffee Name / Origin `TextInput` and `ProcessSelector` with read-only prototype-style label/value rows, using `getProcessLabel` so saved process keys render as human labels.
  - `src/features/cupping/components/AddCoffeeSampleSheet.js` and `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added an edit mode to the existing add-sample sheet. Edit mode pre-fills the selected sample name/process/cup count, hides the Cup UUID display, swaps the NFC `SCAN & ADD CUP` footer for a `SAVE` action, updates the existing local sample state for name/process, and still relies on the screen-level `SAVE` footer to persist changes, matching the previous inline-edit save model.
  - `src/features/cupping/components/CoffeeSampleCard.js` and `src/features/cupping/components/DefectsSection.js`: lazily load saved feedback comments, flavour observations, and defect rows only when a card expands, then show Fragrance / Aroma Notes, Flavour Notes, Coffee Defects, and Roast Defects using the prototype notes-box and defect-pill styling. Defect option lists are now exported from `DefectsSection.js` for this read-only mapping.
- `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: changed the pencil edit flow so saving edits rewrites the physical cup metadata before updating local sample state. `handleRewriteSample` now accepts field overrides and returns a success/failure signal, letting the edit sheet write the pending Coffee Name / Origin and Process values to NDEF text4 without relying on async React state updates. Failed or cancelled writes leave the edit sheet open and show the existing status/error message for retry; successful writes keep the existing pending-verification status and then close the sheet.
- `src/features/cupping/components/AddCoffeeSampleSheet.js`: changed the edit-mode footer action from charcoal `SAVE` to the blue NFC-facing `WRITE TO CUP` button, reusing the add-mode scan action style and updating the accessibility label to "Write to cup". Add mode and `SCAN & ADD CUP` are unchanged.
- Added pending-session footer dirty tracking:
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added `isSessionDirty` so Pending sessions show the blue `SCAN CUP` footer after a successful screen save, then revert to the existing charcoal `SAVE` footer after a successful add-sample write or edit-sample rewrite changes local sample state. Draft, In Progress, and Complete sessions keep the existing `SAVE` footer behaviour.
  - `src/navigation/AppNavigator.js`: passed `onScanCupForAssessment` into the session details screen, wired to the existing shared `scanCupForAssessment({ statusPrefix: "Scan cup to start assessment..." })` path without changing that scanner or its Home/Cupping callers.

## [2026-06-16] — Claude Code

- Deleted `src/services/nfcService.js` — legacy file (~600 lines) unused since migration to `nfcServiceMinimal.js`. No imports were affected.
- Updated `handleVerifySample` in `CuppingSessionDetailsScreen.js` — verification now checks that NDEF1 `s` field is `1` (ready state) for smart cups. If metadata matches but state is not `1`, verification stays pending with a specific message. NTAG cups are unaffected.
- Updated score summary circles in `ActiveSessionScreen.js` to match cupping screen spec: 46×46, radius 23 (fully circular), border 2.3 — all before scale. Added score summary circle spec to `docs/UI_STYLE_GUIDE.md`.
- Improved clarity of `ActiveSessionScreen.js`: moved expand chevron to top-right of each cup row; added "CUPS" section header between meta and cup list; changed "Score -" to "Score pending"; removed the no-defects "-" dash from the scores line; defect icons now render on their own line only when present.
- Aligned `ActiveSessionScreen.js` with style guide: replaced hard-coded `INK`/`IOS_BLUE` constants and all inline hex values with `colors` tokens; replaced hand-rolled font styles with `typography` tokens; fixed divider colour from `colors.panel` to `colors.quietBorder`; updated drawer body background to `colors.panel`; aligned muted and unavailable text to `colors.subtle`/`colors.muted`.
- Reworked flavour pill display: `NotesInput` is now a plain text input (no inline pill overlay); `KeywordPillRow` gains an `outline` prop (grey border, no fill) for use during tasting; cupping form shows a live grey-outline pill row below each notes box derived from the current text; active session drawer shows plain notes text with a coloured pill row below. Removed `KeywordTokenPreview`, `InlineNotesWithPills`, `buildKeywordLabelOverrides`, and `buildLatestObservationLabelsByKeyword` helpers.
- Added `pruneSampleFlavourObservations` to `sessionRepository.js` and wired it into `CuppingScreen.handleSave`: when the user saves, any stored flavour observations whose keyword no longer appears in the notes text are deleted from the database. This means removing a flavour keyword from the notes and pressing Save will also remove its pill from the active session screen.
- Updated `ActiveSessionScreen.js` expanded drawer: flavour keyword pills now render inline within the notes text, replacing matching words (e.g. "Frogs Strawberry peach" shows "Frogs 🔴33°C|strawberry 🟠33°C|peach"). Observations not matched in the text still appear as a pill row below. Removed the separate pill row and the unused `extractFlavourPills` helper.
- Updated `handleRewriteSample` in `CuppingSessionDetailsScreen.js` — rewrite now uses `readAndWriteNdefMinimal` (single NFC session, one scan) instead of separate `readNdefMinimal` + `writeNdefMinimal` calls (two scans). Also explicitly sets `state: 1` in NDEF1 for smart cups.

## [2026-06-19] — Claude Code

- Added `src/features/style-guide/screens/CuppingFormPrototypeScreen.js` — a static prototype of the live cupping/tasting form (score circles per attribute, grouped notes inputs with live flavour-keyword pills, defects drawer, scan/save footer), built from local state with no DB/repository calls. Linked from `StyleGuideScreen.js` under "Prototypes" as "Cupping Form".
- `CuppingSessionScreen.js`: redesigned session list cards — title/category/date/status now laid out in a top+footer card structure using the shared `SessionStatusBadge` from the style guide instead of a local one-off badge. Added a search input (`query` state) and responsive `scale` factor (matching the pattern used elsewhere in the app) for card padding. Status labels remapped: `pending` → "In Progress", unknown/new → "Draft". Removed the unused `onSearchPress` prop and the `AppIcon` chevron in favour of the new card footer layout.
- `AGENTS.md`: added a "Changelog" section instructing both Claude Code and Codex to record an entry in `CHANGELOG.md` after completing any task.
- `CuppingFormPrototypeScreen.js` iteration:
  - Switched the defects drawer to `DefectsSection`'s `variant="designC"` (per-cup defect-type selection) with full `defectCupSlots` state, and added the live "Score Pending" + defect-pill summary at the bottom of the drawer (mirroring `CuppingScreen.renderScoreSummary`), also now shown at the bottom of the main scoring form via a shared `renderScoreSummary` helper.
  - Defect pills (both in the drawer summary and `DefectsSection`'s per-cup-slot selection) restyled to a plain text pill (panel background, quiet border, no icon) to match the new "Defect Pills" entry added to `StyleGuideScreen.js`. `DefectsSection.js`'s `selectedDefectIconRow`/`selectedDefectIcon` styles updated to match — this also affects the live `CuppingScreen.js` defects drawer since the component is shared.
  - Reduced defects drawer cup count from 10 to 8 to match the max cups selectable in Add Sample.
  - Added a `mode` prop (`"blind"` default or `"open"`) and `coffeeName`/`process` props. In `"open"` mode a fixed coffee-name/process block renders beneath the header (outside the `ScrollView`, with `onLayout`-measured height) and the form scrolls underneath it; the defects drawer overlay's `top` offset accounts for this block's height. `StyleGuideScreen.js` now links to "Cupping — Blind" and "Cupping — Open" instead of a single "Cupping Form" entry.
  - Added `KeyboardAvoidingView` + keyboard-height tracking so the notes boxes aren't covered by the keyboard, plus a `focusNoteGroup` scroll-to-input helper (mirroring `CuppingScreen.js`). The scroll is retried at staggered delays (0/120/280/420ms) since a single attempt could be clamped by the keyboard resize animation still in progress, landing short of the target.
- Added a "Defect Pills" example to the Components section of `StyleGuideScreen.js`, documenting the plain-pill style now used everywhere defect pills appear.
- Added `src/features/style-guide/screens/CupSettingsPrototypeScreen.js` — a static prototype of the Cup Settings screen (Trigger Temp, Max Water Temp, Brew Time, Max Cup Temp, LED Brightness, Read/Write toggle), restyled with design-system tokens (`colors`, `spacing`, `typography`) in place of the live `CupSettingsScreen.js`'s raw hex/font values; local state only, no NFC read/write calls. Linked from `StyleGuideScreen.js` under "Prototypes" as "Cup Settings".
- Restyled `CupSettingsPrototypeScreen.js` to match the layout conventions used by the other prototype screens (`SessionInProgressScreen.js`, `CuppingFormPrototypeScreen.js`, etc.): added the shared `width`-based `scale` factor, a manually-styled `ScrollView` (`paddingHorizontal: 26 * scale`, etc.) instead of the generic `ScreenContainer`, field labels as plain `text_section_title` over bare bordered inputs (no card/panel wrapper), and a bordered surface footer instead of the ad-hoc "bottomActionArea".
- `CupSettingsPrototypeScreen.js` footer simplified to match other prototype footers — removed the status text line, leaving just the Read/Write button. Button now uses `colors.action` (blue), matching the "SCAN CUP" button style elsewhere, since pressing it triggers an NFC scan.
- Codex: updated `src/features/style-guide/screens/CuppingFormPrototypeScreen.js` keyboard handling for the open-mode prototype. The `KeyboardAvoidingView` now uses the same header-only vertical offset as the blind version instead of adding the coffee metadata height (which could create a white obstruction over the focused notes box), the scroll content reserves the larger keyboard + fixed footer clearance used by the live cupping layout, and iOS automatic keyboard insets are enabled so the "Add flavour notes..." input can stay visible above the keyboard.
- Codex: refined `src/features/style-guide/screens/CuppingFormPrototypeScreen.js` focus scrolling for grouped notes inputs. The prototype now measures each notes box directly and scrolls the focused input near the top of the visible content area, rather than targeting the start of the whole score field block, so the open-mode "Add flavour notes..." box moves further above the iOS keyboard/accessory bar.
- Codex: retuned `src/features/style-guide/screens/CuppingFormPrototypeScreen.js` focused notes positioning after device review. Open mode now keeps a moderate top gap for the notes box, while blind/closed mode uses a larger gap so the focused notes section does not rise unnecessarily high when the keyboard opens.
- Codex: migrated the real cup settings screen to the approved prototype presentation while keeping the NFC/container behaviour intact:
  - `src/features/cup-settings/screens/CupSettingsScreen.js`: replaced the old card-like `ScreenContainer` layout, field components, footer, and style object with the scale-based `ScrollView`, quiet input styling, and blue scan-action footer from the prototype. Preserved `handleReadSettings`, `handleWriteSettings`, validation helpers, NFC calls, `fieldErrors`, disabled write-mode gating, `statusMessage`, `isSyncing`, and `WarningDialog`; added red input borders and inline error text back into the new visual style.
  - `src/features/style-guide/screens/StyleGuideScreen.js`: removed the redundant "Cup Settings" prototype import, sub-screen route, and Prototypes link because the real screen now carries that design.
  - `src/features/style-guide/screens/CupSettingsPrototypeScreen.js`: deleted the static local-state prototype so the style guide no longer exposes a duplicate implementation.
- `CupSettingsScreen.js`: renamed the "Max Cup Temp" field label/validation label/accessibility label to "Max Cupping Temp" for clarity. No change to the underlying `maxCupTemp` field key or the NDEF3 `c` payload key.
- Codex: added a confirmed delete-session affordance to the live session list:
  - `src/features/cupping/screens/CuppingSessionScreen.js`: added the style-guide prototype's top-right `AntDesign` close button to each session card, opening a `WarningDialog` confirmation before deleting. Confirmed deletes call `deleteSessionById`, remove the session from local `sessions` state immediately on success, and log/show a "Delete Failed" dialog if the repository call throws.
- Codex: fixed shared two-button warning dialog contrast:
  - `src/components/ui/WarningDialog.js`: changed the default secondary action button from hard-coded `#4b5563` to `colors.muted` and set its label colour to `colors.ink`, making secondary actions visually distinct from the dark primary/OK action while leaving the `cupping-choice` variant unchanged.
- Codex: restyled only the session-details metadata header:
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: added the shared width-based `scale` factor and replaced the bordered metadata card with prototype-style borderless meta rows for UUID, Date, Session Name, Session Type, and Samples in Session. Read-only values now use muted text, editable values sit directly under their labels without boxed inputs, and the session-type trigger matches the same row convention while preserving its existing dropdown state/list behaviour.
- Codex: reordered and finished the session-details metadata header to match the draft prototype grouping:
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: moved editable metadata to the top in the order Session Name, Session Type, and Samples in Session, then grouped Date, Session ID, and the shared `SessionStatusBadge` together as unlabelled muted metadata. `Cupping Mode` was intentionally left out because it requires a database schema change and is tracked as a separate task; no repository or persistence logic changed.
- Codex: added development-only screenshot reference tags to app headers:
  - `src/components/ui/Header.js`: added an optional `debugTag` prop that renders tiny `colors.subtle` native text in the bottom-right of the header only when `__DEV__` is true, with pointer events disabled so layout and touch targets are unchanged.
  - Added screen-specific `debugTag` values to the listed live and style-guide screen headers, including mode-aware tags for `ActiveSessionScreen` and `CuppingFormPrototypeScreen`, so screenshots can be matched back to their source component during development.
- Codex: improved readability of the development-only screenshot reference tags:
  - `src/components/ui/Header.js`: increased the `debugTag` font size and weight and changed its colour from `colors.subtle` to `colors.inkSoft`, making the keys easier to read in screenshots while keeping them dev-only and non-interactive.
- Codex: brought the session-details metadata header to parity with the session prototype:
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: replaced the inline Session Type dropdown with the prototype's measured modal dropdown, added the same modal dropdown for a new UI-only `Cupping Mode` field, and restyled the Session Name, Session Type, Cupping Mode, and Samples in Session rows to match the prototype metadata typography and placeholder treatment. `Cupping Mode` is intentionally local UI state only and is not persisted until a database schema change is added.
- `CuppingSessionDetailsScreen.js`: new sessions now start with `sessionType` unset (`null`) instead of defaulting to `"1"` (Sourcing Decision), so the Session Type field shows the prototype's blue "Select type" placeholder until the user picks one explicitly, instead of silently pre-selecting a type. `handleSave` has no required-field check on `sessionType`, so this doesn't block saving. Existing/loaded sessions are unaffected — they still load their saved type.
- Codex: restyled the Add Coffee Sample drawer to match the session prototype:
  - `src/features/cupping/components/AddCoffeeSampleSheet.js`: replaced boxed inputs, the process selector, cup-count pills, and manual sample-colour picker with prototype-style meta rows, measured modal dropdowns for Process and Number of Cups, an inert `Form` row that always shows `SCA CVA`, and an inert `SCAN LABEL` button for visual parity only.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: removed manual `sheetSampleColour` state, props, and validation. New samples now auto-assign `sampleColour` by cycling through `SAMPLE_COLOUR_OPTIONS`, while duplicate cup overwrites keep the existing sample colour.
- `AddCoffeeSampleSheet.js`: changed the Coffee Name / Origin placeholder from the example value "e.g. Ethiopia Sidamo" to the instructional "Add coffee name", per user feedback that the example text was confusing.
- Codex: restructured the live coffee sample cards to match the session prototype's collapsed score-grid pattern:
  - `src/features/cupping/components/CoffeeSampleCard.js`: added collapsed-by-default cards with the sample number, an `AntDesign` remove affordance, the shared `ScoreRow` using `EMPTY_SCORES`, and a centered expand/collapse chevron. Existing editable Coffee Name/Process fields, Cup UUID/sample metadata, completion/verification badges, final score display, and Check Cup/Rewrite Cup actions now live in token-styled expanded sections with quiet dividers.
  - `src/features/cupping/screens/CuppingSessionDetailsScreen.js`: passed the existing responsive `scale` value into each `CoffeeSampleCard` so the collapsed score grid uses the same layout scaling as the surrounding screen.
- `src/navigation/AppNavigator.js`: tapping a session card in `CuppingSessionScreen` and saving a session from `CuppingSessionDetailsScreen` now both route to "Cupping Session Details" regardless of status (new/pending/complete), instead of `sessionStatusToRoute` sending pending/complete sessions to `ActiveSessionScreen`. `CuppingSessionDetailsScreen` already has an `isSessionComplete` guard hiding the "Add" button for complete sessions, and `isSessionLocked` disables editing once samples exist, so it can stand in for all three states for now. Removed the now-unused `sessionStatusToRoute` helper. Unaffected: the cup-scan-from-Home flow (which still routes directly to "Pending Session"/"Complete Session" → `ActiveSessionScreen` to score a specific scanned sample) and the `ActiveSessionScreen` component itself, which still exists and is reachable from that flow.

## [2026-06-17] — Claude Code

### Flavour pills rework
- `NotesInput.js` simplified to a plain `TextInput` — removed the `KeywordTokenPreview` inline overlay and focused/unfocused switching logic.
- `KeywordPillRow.js` gains an `outline` prop: when true, pills render as a grey border with `colors.ink` text and no fill, for use in the cupping form during tasting to avoid influencing flavour perception.
- `CuppingScreen.js`: live grey-outline pill row now appears below each notes box, derived from current text as the user types. Pills show `temp|keyword` label when the observation has been previously saved. Removed `buildLatestObservationLabelsByKeyword` (unused).
- `ActiveSessionScreen.js` expanded drawer: reverted to plain notes text with a coloured `KeywordPillRow` below (with `temp|keyword` labels from stored observations). Removed `InlineNotesWithPills`, `buildKeywordLabelOverrides`, `KeywordTokenPreview` import, and `tokenizeFlavourKeywords` import.
- `sessionRepository.js`: added `pruneSampleFlavourObservations` — deletes stored observations whose keyword no longer appears in the notes text. Called from `CuppingScreen.handleSave` so removing a keyword from notes and saving removes its pill from the active session.

### Active Session screen improvements
- Expanded drawer redesigned: Coffee/Process on white surface, separated from notes sections by a thin divider; Fragrance/Aroma Notes and Flavour Notes each in a grey input-style box (matching cupping form style) with coloured pills below.
- Defect icons moved to appear after the score summary text (below "Current score X.XX" / "Score pending").
- Screen auto-scrolls to bring the expanded sample row to the top when a drawer is opened.
- `Header` gains a `hideBack` prop — when true the back arrow is hidden while keeping the header layout intact. Used in `ActiveSessionScreen` (hidden when any sample is expanded) and `CuppingScreen` (hidden when defects drawer is open) to prevent accidental back navigation.

### Three session state screens (Pending / Active / Complete)
- Added `active` as a new session status between `pending` and `complete`.
- DB migration: sessions that have any feedback data but are still `pending` are automatically migrated to `active`.
- `resolveActiveSampleFromCupMetadata` now transitions a session from `pending` → `active` the first time one of its cups is scanned.
- `markSessionCompleteIfAllSamplesComplete` now restores sessions to `active` (not `pending`) when a previously complete session is edited.
- New `sessionRepository` exports: `activateSession`, `manuallyMarkSessionComplete`, `getSessionCompletionSummary`, `deleteSampleFromSession`.
- `ActiveSessionScreen` gains a `mode` prop (`pending` / `active` / `complete`) that controls titles, footer actions, and editability:
  - **Pending**: header "Pending Session", footer "EDIT SESSION" → `CuppingSessionDetailsScreen`.
  - **Active**: header "Active Session", footer "SCAN CUP" + "MARK COMPLETE". Tapping "Mark Complete" checks completion; if any sample is missing scores a dialog lists them. If all complete the session is marked complete and the user returns to the session list.
  - **Complete**: header "Session Review", no footer. Read-only.
- Sample delete button (×) shown on each cup row in pending and active modes. Tapping removes the sample and reloads the list.
- `CuppingSessionScreen` now routes session list taps to the appropriate screen based on status (Pending/Active/Complete Session).
- `CuppingScreen` gains an `isSessionComplete` prop; when true all inputs are locked (read-only review).
- Back button from `CuppingScreen` now always returns to Home.

### Active Session — defects summary in expanded drawer
- Added read-only defects summary below the notes sections when a sample row is expanded.
- Cup circles (46×46 scaled, fully circular) show highlighted slots for any non-uniform or defective cups.
- Bean defect pills and roast defect pills appear below the circles, matching the style from the cupping defects drawer (panel background, quiet border, icon + label).
- Summary section is hidden entirely when no defects are recorded.

### Cupping Session screen
- Full style guide alignment: all hardcoded hex colours replaced with `colors` tokens; all hardcoded font sizes replaced with `typography` tokens.
- `FloatingActionButton` replaced with standard fixed-footer `FullPageButton` ("NEW SESSION", charcoal).
- `ScreenContainer` replaced with plain `ScrollView` using `spacing.lg` (24) horizontal padding.
- Session status (Complete/Pending) displayed as plain `text_secondary_body` text on its own line.
- Filter row (session type filter chips) removed — not needed.
- Empty/error state simplified to centred text without a border card.
