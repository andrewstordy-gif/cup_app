# FORM-SQUARE-MILE-004 — Keep notes visible above keyboard

- Status: owner-reported phone defect; scoped fix and phone delivery authorised, 4 December2026.
- PM /root; author /root/square_mile_preview_author; independent reviewer /root/square_mile_preview_review; RM /root/cva_footer_info_release.
- Baseline: reviewed main `eb7c741d61ccc61ee884a4c61adbe1d6170c0bdc`, verify clean/synchronised before author branch.
- Physical evidence: `/Users/andrewstordy/Downloads/Screenshot 2026-12-04 at 12.52.03.png`, iPhone13mini. User typing in Square Mile comments: field clipped behind identity/header area, footer score/button consume visible space above keyboard. User explicitly requires textbox visible above keyboard.

## Authority / objective

AGENTS ordered authority, UI_STYLE_GUIDE keyboard-aware Notes/Done and fixed header/footer patterns, PRODUCT_SPEC notes interaction and existing two-form boundary; FORM-SQUARE-MILE-001/002/003 draft-only isolation. Restore usable native comments editing at iPhone13mini width/keyboard height, preserving existing visual design when not editing and transient content/state. Website compact-card task is separate and continues in parallel.

## Scope / ownership

Only `src/features/forms/square-mile/SquareMilePreviewScreen.js` and minimal preview-local helper if required. Diagnose actual KeyboardAvoidingView hierarchy, ScrollView flex/bounds/insets and focus helper interaction against CVA/Legacy reference before choosing fix. Prefer existing patterns, no shared helper/component changes without PM coordination. Do not alter scoring controls/order/notes text/pill semantics, production forms/registries/NFC/storage, native install/signing or app data. No visual clutter or additional instructions. Footer/header arrangement while keyboard present may change as necessary to keep edited field usable; restore established idle layout on Done/blur.

## Acceptance and validation

- Focusing comments keeps insertion point and useful text area visible above keyboard and Done accessory, unobscured by header/identity/footer.
- Empty and multiline growing notes remain editable; repeated focus/blur and keyboard dismissal restore usable layout, no jumping back or obscured text.
- Manual Overall/indicators/comments retained through focus/blur; no source data/persistence change.
- Existing compact idle design and no real Scan/Save/development guards remain.
- Author scoped meaningful layout/focus checks and development bundle; independent exact source/QA review against cause/reference; native screenshot evidence where available, otherwise explicitly not verified until owner phone check.
- RM prospective/protected/post gates before Metro reload from namedmain. Root owns existing Metro/client, no reset/reinstall. Ask owner physical confirmation after delivery; do not claim mocked layout proves keyboard visibility.

## Handoff

Pending diagnosis/fix. Screenshot supersedes earlier assumption that generic focus-helper reuse established phone keyboard correctness.

### Author handoff — 4 December

- Exact candidate `ddda13995db4f066bad73ed5acf945173e8e241a`; branch `codex/square-mile-notes-keyboard`; worktree `/private/tmp/cup-square-mile-keyboard`, from verified clean/synchronised main/origin-main `eb7c741d61ccc61ee884a4c61adbe1d6170c0bdc`.
- Diagnosis: whole-screen KeyboardAvoidingView contains fixed Header, identity and score/Scan footer. With the iPhone13mini keyboard/accessory present, the remaining ScrollView is too short; the helper can scroll but cannot reclaim the occupied space. A growing input taller than the remaining viewport can also scroll its text top behind fixed chrome. Owner screenshot inspected directly; existing CVA/Legacy hierarchy/helper compared, no assumption of phone correctness from source similarity.
- Scope: only `SquareMilePreviewScreen.js` (24 additions/8 removals). Explicit flex1 ScrollView, keyboard auto-insets disabled to avoid a second inset adjustment. During comments focus, temporarily hide identity strip and inactive preview footer, retain A1/back header. Focused input height capped to measured ScrollView viewport minus measured label, existing10gap and24bottom space, minimum64. Full measured content height retained for idle display. Existing shared multiline NotesInput internally scrolls the caret (local installed React Native TextInput.d.ts documents scrollEnabled defaulttrue for multiline); no shared component/helper edit.
- Blur restores exact idle identity/footer/content height. keyboardDidHide also exits editing presentation when dismissal occurs without a blur callback; subscription and focus-helper cancellation cleaned up on unmount. Existing comments/Overall/indicators, keyword matcher, focus-helper semantics, picker and development guards unchanged. No real Scan/Save.
- Exact candidate temporary harness `/private/tmp/check-square-mile-keyboard.cjs` PASS: focus hides chrome/retains A1 and explicit flex viewport; multiline502height caps126 in180viewport with20label, then restores502onblur; repeatedfocus/keyboard-hide restores chrome; empty64 retained; comments and Overall preserved. Earlier scoped resize generation/pill-focus/descriptor/independent indicators/picker/dev/noNFC checks pass. These mocked state/layout checks do NOT establish actual iOS caret visibility.
- Development iOS preview-entry bundle PASS613modules/6assets with Node22.13.1, `expo export:embed --entry-file src/features/forms/square-mile/SquareMilePreviewScreen.js --platform ios --dev true`; output `/private/tmp/square-mile-keyboard.ios.bundle`. Whitespace PASS, clean worktree. Independent exact review requested.
- Native screenshot/simulator/physical caret/keyboard acceptance NOT TESTED by author; no install, reset, Metro reload, main merge or push. Root owns actual runtime and owner must confirm empty/multiline/repeated Done behaviour on phone after RM reviewed integration. Changelog handoff: development draft comments editing reclaims space and bounds long-text viewport; idle design/production forms unchanged. CHANGELOG untouched.

## Release preparation

Independent exact **ddda13995db4f066bad73ed5acf945173e8e241a** scoped source/logic QA PASS received before integration. This authorizes candidate delivery for physical testing, not defect closure. RM preserves approved task/review snapshots and owns changelog/release evidence only; source remains one preview screen, with no shared component/native/production/NFC/data change. Prospective and exact-post scoped keyboard/state/menu/form checks plus full App development bundle precede root-owned existing-client refresh. Native keyboard/Done/caret behavior remains NOT TESTED.
