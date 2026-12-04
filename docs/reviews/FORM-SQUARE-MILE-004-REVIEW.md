# FORM-SQUARE-MILE-004 — Independent keyboard review

- Reviewer: `/root/square_mile_preview_review`, independent of author.
- Date: 4 December2026.
- Baseline: `eb7c741d61ccc61ee884a4c61adbe1d6170c0bdc`.
- Exact candidate: `ddda13995db4f066bad73ed5acf945173e8e241a`, branch `codex/square-mile-notes-keyboard`, worktree `/private/tmp/cup-square-mile-keyboard`.
- Outcome: **PASS for scoped source/logic QA; no demonstrated unresolved source findings. Corrected native keyboard/caret visibility remains NOT TESTED and requires the owner phone check.**

## Reopened after physical failure — 4 December13:22

Owner screenshot `/Users/andrewstordy/Downloads/Screenshot 2026-12-04 at 13.22.21.png` on delivered main `c96bf726c24d51e73a391fafd1080431be4e62d8` shows the full empty64px textbox does not clear the Done accessory. Identity/footer now hide as intended and caret is visible, but the field bottom is clipped. **Physical acceptance FAIL; defect remains OPEN.** Earlier source/logic PASS is historical evidence only and does not approve the follow-up or close the defect.

Reviewer directly viewed this screenshot. KeyboardAvoidingView viewport arithmetic and the shared focus helper's16px offset do not establish full-box clearance above the shared InputAccessoryView. Follow-up must validate the real keyboard/accessory top and whole input bounds, not merely caret or mocked viewport fit. Native simulator reproduction/screenshots are authorised where feasible; exact corrected candidate and native evidence pending. No guessed accessory-padding value is approved merely from this screenshot.

Additional source diagnosis: `App.js` places AppNavigator under React Native SafeAreaView. Installed KeyboardAvoidingView `_relativeKeyboardHeight` uses its local onLayout frame.y/height against window-absolute keyboardFrame.screenY, adjusted only by keyboardVerticalOffset (currently0). An ancestor safe-area origin offset can therefore leave the true window-space ScrollView bottom below the intended keyboard boundary. This is a plausible coordinate-space failure, distinct from an accessory-height assumption. Reviewer notified author/PM to measure local frame versus measureInWindow origin, actual keyboard frame and Done top before selecting the fix; not yet a native-confirmed diagnosis.

### Native baseline narrows cause — follow-up review in progress

Independent native QA baseline evidence at `output/square-mile-keyboard-native/baseline-evidence.md` reports iPhone15Pro/iOS26.2/native build5 and named-main c96bf72 in an isolated direct-screen harness retaining actual SafeAreaView. KAV local y59 and measured window y59 match, so the proposed origin wrapper/offset would be algebraically neutral in this measured setup; that hypothesis is not established and no such change is approved. Reviewer read this evidence and viewed `baseline-clean-focus.png`: full empty64px box clears Done by16pt in this clean baseline. It does not reproduce the owner's13mini failure; mini boot images are not acceptance evidence.

QA observed first keyboard frame screenY517/height335 followed by final accessory-bearing screenY473/height379. The existing focus helper removes its keyboard listener after its first alignment; real ScrollView geometry can change again after that first frame. Author's pending follow-up instead captures the focused target and cancels/re-arms existing alignment on actual ScrollView width/height changes, without a guessed44pt constant, origin wrapper or shared-helper edit. Exact candidate/native after evidence still pending; no new PASS claimed here.

### Exact follow-up source/logic review — 4 December

- Candidate: `68ef4bdbe12e16c23da63ed47052d35e8c0b8228`, baseline `c96bf726c24d51e73a391fafd1080431be4e62d8`.
- Worktree: `/private/tmp/cup-square-mile-clearance`, branch `codex/square-mile-keyboard-clearance`; clean at review.
- Frozen screen SHA256: `c593cc1de2d729226f07f2d74871d7089b6906092325fb0ffa2d7582ec420862`.
- **PASS for this bounded source/logic robustness change; no unresolved source findings. Physical bug resolution remains unverified and task004 is not closed. Native after evidence pending.**

Reviewed the exact25-addition/5-removal single-screen diff. It stores only a small native target snapshot rather than retaining the original synthetic event. Focus aligns through the existing helper; actual ScrollView width/height changes and keyboardDidShow cancel the previous helper and re-arm against current geometry/keyboard metrics. Identical geometry does not re-arm. Offset scrolling does not itself change width/height, so this introduces no source-level layout/scroll feedback loop. The effect's initial alignment function reads only stable refs and fixed spacing; it does not capture obsolete viewport state. Blur and keyboardDidHide clear the target before later idle-layout events can realign; unmount removes both keyboard subscriptions and cancels pending helper work.

No new arbitrary padding, timer, accessory height, origin wrapper or shared helper edit is present. Existing bounded editor height, idle design/chrome, notes contents/measurement guards, descriptor semantics, manual Overall/indicator controls, development-only guard and disabled/no-callback scan remain unchanged.

Independently reran the exact-source scoped harness `/private/tmp/check-square-mile-clearance.cjs`: PASS for400→356 viewport changes, same-geometry no-op, width change, keyboardDidShow after layout, repeated show once per event, no realignment after blur/hide, plus prior bounds/restore/comments/Overall/picker/null-zero/development checks. Exact diff whitespace PASS and clean tree confirmed. Author reports final preview-entry development iOS bundle PASS638modules/6assets; reviewer did not rerun bundling.

This is an event-order robustness correction supported by observed two-stage native geometry, not a reproduced before-fail/after-pass fix. iPhone15Pro clean baseline already passed, owner-size simulator has been blocked by an Open prompt, and owner13mini physical failure remains authoritative. No new native or physical PASS inferred from mocked callbacks. Root/RM must preserve this distinction in delivery wording; exact after screenshots/metrics should be appended when native QA supplies them, and Andrew must recheck the original physical sequence before defect closure.

Native empty-field after evidence: reviewer directly inspected the final `candidate-empty.png` bytes (SHA256 prefix `50c405c41b42de09`,1179×2556px), also preserved byte-identically as `review-candidate-empty-50c405c41b42.png` to avoid stale path-preview caching. On the15Pro/iOS26.2 isolated runtime the full empty rounded box and insertion caret are visible above Done, consistent with QA's input bottom457pt versus final keyboard/accessory top473pt,16pt clearance. This is a tested simulator state PASS, not evidence that the original13mini failure was reproduced or solved. Long notes/repeated-focus results were still pending when this addendum was written;13mini simulator not tested due its Open prompt. Reviewer did not operate the simulator.

## Source and physical failure diagnosis

Viewed owner iPhone13mini screenshot `/Users/andrewstordy/Downloads/Screenshot 2026-12-04 at 12.52.03.png` and read actual preview plus shared `focusNotesAboveKeyboard` implementation. The screenshot shows the comments field mostly clipped behind the identity area, while Total score and the Scan button consume the small viewport above the Done accessory/keyboard.

The preview's KeyboardAvoidingView currently encloses fixed header, fixed identity, a growing comments ScrollView and a fixed score/action footer. When keyboard padding reduces the whole layout, fixed chrome consumes much of the remaining height. The shared focus helper measures ScrollView bounds and aligns the focused native handle once after keyboard resize; reuse does not establish that a growing multiline field fits those bounds or that its caret stays visible. Earlier source/hook review was insufficient to establish physical keyboard correctness.

Candidate review will check bounded flex/scroll geometry, usable keyboard viewport, long-input/caret handling, idle footer restoration, focus/blur/dismiss lifecycle and retained comments/Overall/indicators. Any mocked checks remain source/logic evidence only. No corrected native screenshot or physical acceptance available at this stage.

## Exact-candidate source review

Reviewed the frozen one-screen diff against the baseline and actual shared NotesInput/focus helper plus installed React Native ScrollView implementation/TextInput type documentation.

- During comments editing, identity and inactive score/action footer are omitted, reclaiming the phone's reduced keyboard viewport; A1 header remains. They return on blur or keyboardDidHide. Idle styles/components are unchanged.
- ScrollView explicitly has flex1 inside the flex1 KeyboardAvoidingView; automatic keyboard insets are false so the padding-based avoiding view remains the single keyboard-sizing mechanism. Actual ScrollView onLayout height, rather than whole-screen height, supplies the editing limit.
- Focused NotesInput height is the lesser of natural measured content height and viewport minus measured label height,10px gap and24px bottom space, with64px floor. This avoids letting a very tall input consume the whole bounded viewport. Full measured content height is preserved and restored when not editing.
- Shared NotesInput uses multiline native TextInput and does not disable scrolling. Installed React Native TextInput.d.ts documents scrollEnabled=true by default for multiline. Long comments can therefore scroll internally within the bounded editor; actual caret movement is not proven by this source contract.
- Existing shared helper still measures the real ScrollView and scrolls after keyboard resize; no shared component/helper was modified. Its installed ScrollView target calculation aligns the input bottom relative to viewport plus offset. The correction addresses both available space and tall-field geometry rather than relying on helper reuse alone.
- Focus cancels prior helper work, blur/keyboard hide cancel pending work, and effect cleanup removes the keyboard subscription and cancels helper work on unmount. Existing width/font-scale generation guard, compact blank height and invalid measurement rejection remain.
- Comments content, indicator/Overall values and keyword semantics are not modified by focus, viewport sizing or keyboard dismissal. Existing picker/control/order, development guard and disabled no-callback scan remain unchanged. No routes, registry, storage, network or NFC changes.

## Independently executed evidence

- Re-ran `/private/tmp/check-square-mile-keyboard.cjs` against exact candidate: PASS. A simulated180px viewport and20px label cap502px content to126px while focused; identity/footer disappear; A1 and flex1 ScrollView remain; blur restores502px input and idle chrome. Repeat focus followed by keyboardDidHide restores chrome without changing comments or Overall. Empty focused input stays64px.
- Same scoped harness retains prior checks for notes growth, blank reset, stale resize callback rejection, helper cancellation, focus/blur pills, Overall picker, independent six indicators/null-zero, keyword deduplication, disabled scan and production null render.
- Exact baseline-to-candidate diff whitespace PASS. Exactly one preview screen changed,24insertions/8deletions. Author reports clean tree and exact final preview-entry iOS bundle PASS613modules/6assets (`/private/tmp/square-mile-keyboard.ios.bundle`); reviewer did not rerun bundling.

## Physical acceptance boundary

These checks do not simulate UIKit's keyboard/accessory frame, native text selection/caret scroll or layout timing. No corrected native screenshot was available to reviewer, and reviewer performed no phone/runtime/install action. The Done accessory, insertion point and useful text area must be checked on the actual iPhone13mini for empty/long notes, editing near the end and middle, repeated focus/Done and keyboard dismissal. No physical visibility PASS, simulator PASS or “bug fixed on device” claim is made. RM prospective/post-merge gates and the owner phone acceptance remain required before closing the defect.
