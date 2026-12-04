# FORM-SQUARE-MILE-004 — Independent keyboard review

- Reviewer: `/root/square_mile_preview_review`, independent of author.
- Date: 4 December2026.
- Baseline: `eb7c741d61ccc61ee884a4c61adbe1d6170c0bdc`.
- Exact candidate: `ddda13995db4f066bad73ed5acf945173e8e241a`, branch `codex/square-mile-notes-keyboard`, worktree `/private/tmp/cup-square-mile-keyboard`.
- Outcome: **PASS for scoped source/logic QA; no demonstrated unresolved source findings. Corrected native keyboard/caret visibility remains NOT TESTED and requires the owner phone check.**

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
