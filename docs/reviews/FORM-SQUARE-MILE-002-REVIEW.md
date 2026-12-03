# FORM-SQUARE-MILE-002 — Independent fidelity correction review

- Reviewer: `/root/square_mile_preview_review`, separate from author.
- Date: 3 December2026.
- Exact candidate: `db1daf8d7f4643f63f592ba7f8d2560b0ce7a36a`.
- Baseline: `b466e3eb6c9d0d1b4bd28d654c084e355c3dae1e`.
- Worktree: `/private/tmp/cup-square-mile-fidelity`, branch `codex/square-mile-preview-fidelity`, clean at review.
- Outcome: **PASS for exact-candidate source fidelity and scoped mocked interaction QA; no unresolved findings. Native visual acceptance remains NOT TESTED.**

## Direct visual-authority comparison

Read the actual approved `square-mile-form-proposal.html` and viewed the owner screenshot `/Users/andrewstordy/Downloads/Screenshot 2026-12-03 at 20.20.04.png`. The earlier preview review failed to establish fidelity to that HTML; generic token compliance did not prove agreement with the design. This review explicitly addresses the observed differences.

| Approved HTML / correction criterion | Exact corrected source |
| --- | --- |
| Centred A1 header, full-width neutral identity Example coffee / Square Mile; no inset warning panel | Header A1; identity outside padded ScrollView, panel background/full width,22/700 title and15/600 secondary; visible draft paragraph removed |
| Six indicators first in source order; compact64px rows, no per-row dividers | Sweetness, Acidity, Mouthfeel, Aftertaste, Structure, Cooling mapped before Overall;44px controls plus10px vertical padding each; no row border |
| Rounded rectangular choices, thin neutral border | min44×44, radius8, border1 quietBorder; selected neutral ink; typography18/600 |
| Overall after six indicators, right value+chevron, initially collapsed; dividers above/below | Separate Overall section after indicator map;30/700 value and shared AppIcon chevron; picker false initially, conditional children;1px top/bottom dividers,16px vertical padding,6px top/24px bottom margin |
| Five-column revealed Overall picker; selecting closes | Width-derived five choices with6px gaps/min44; open toggle, selection sets value and closes; same-value selection retains score exactly as HTML |
| General comments after Overall; notes/pills | Label18/600 inkSoft, shared NotesInput overridden18/600/minHeight130, correct placeholder; shared keyword matcher/KeywordPillRow retained |
| Footer Total score/right value and blue SCAN CUP | Label18/600, value30/700,16px row/button gap, shared56px/radius28 button, exact SCAN CUP text and actionblue; no PREVIEW suffix |

Horizontal content/identity/footer padding24, reduced16 at width≤360, matches reference responsive direction. Initial blank scores/comments are transient form state rather than the HTML's illustrative seeded content; no production field policy is implied.

## Interaction and isolation checks

- Independently reran `/private/tmp/check-square-mile-fidelity.cjs` against exact frozen source: PASS. Checks initial collapsed picker, explicit open, choose8 closes, repeat selection retains8/closes, all six indicator zero choices leave Overall8, indicator deselection null, A1/SCAN CUP labels, shared keyword deduplication, disabled scan/no callback and production null render.
- Independently executed the actual shared `full_page_button` function with disabled=true and the preview's actionblue override using mocked React/native primitives. Flattened returned style order resolves to `#3478f6`: the explicit preview style follows the shared disabled-muted style. Button remains disabled and has no onPress. Thus the blue source is not overridden by shared disabled styling; native pixels remain unverified.
- Exact diff whitespace PASS. Exactly one preview screen changed; existing development entry/AppNavigator, CVA/Legacy, storage, registry/hash/NDEF and scoring contracts untouched.
- Source has no scanner/save/network import or callback; independent manual Overall remains separate from indicators and starts null. Development guard retained.
- Author reports final preview-entry iOS development bundle PASS654modules/6assets at `/private/tmp/square-mile-fidelity.ios.bundle`; reviewer did not rerun bundling. Screen-entry bundling is not full app/phone proof.

## Findings disposition and limits

Pre-freeze comparison found same-value Overall selection cleared the value, unlike the HTML radio picker. Author corrected to unconditional chosen value before frozen candidate; independently checked resolved.

No corrected native screenshot, simulator/phone rendering, scroll/keyboard/VoiceOver, dynamic-type, production bundle removal or physical interaction inspected. The owner screenshot establishes the old failure only. This PASS permits the next integration/device-check gate; it must not be reported as native design acceptance. RM prospective and post-merge validation and Andrew's actual corrected-screen review remain required. No merge, install or device action performed by reviewer.
