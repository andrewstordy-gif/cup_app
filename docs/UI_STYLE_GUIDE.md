# CUP App UI Style Guide

## Purpose

The CUP app supports professional coffee cupping. The user must concentrate on tasting and recording observations. The interface should help them work confidently without distracting them or influencing flavour perception.

The desired character is:

- Simple
- Clear
- Professional
- Minimal
- Contemporary
- Calm
- Precise

The app should feel like a quiet measuring instrument, not a lifestyle coffee app.

## Reference Screens

Use these existing screens as the primary visual reference:

1. Home
2. Brewing
3. Cupping

The Active Session screen is also close to the desired direction and should be aligned with these reference screens as it evolves.

Some older screens still contain legacy card styles, small square buttons, and additional hard-coded colours. Treat those as migration work, not as new design references.

## Design Principles

### Reduce Visual Influence

- Use neutral surfaces around tasting and scoring controls.
- Do not introduce flavour imagery, coffee-brown palettes, decorative gradients, or expressive illustrations.
- Do not use large areas of sample colour.
- Use animation sparingly. Animation should confirm a meaningful event, such as completing a sample.

### Make The Next Action Obvious

- Keep one dominant action at the bottom of the screen.
- Reserve blue for physical-cup actions, including `SCAN CUP`, NFC writing and verification. Do not use blue for upload, completion, ordinary navigation or status indicators in the agreed session flow.
- Use charcoal for a required commit action: `SAVE`.
- Keep secondary actions visually quieter than primary actions.

### Support Fast, Repeated Use

- Use large touch targets suitable for users handling cups and a phone.
- Keep score controls visually stable when states change.
- Keep the top status area and bottom action area persistent where practical.
- Use scrollable content between fixed header and footer regions.

### Prefer Structure Over Decoration

- Use whitespace and thin dividers before adding cards.
- Use cards only for repeated records, modals, bottom sheets, and genuinely grouped controls.
- Avoid placing cards inside cards.

## Colour System

Use a restrained neutral palette.

| Token | Hex | Purpose |
| --- | --- | --- |
| `background` | `#FFFFFF` | Main screen background |
| `surface` | `#FFFFFF` | Header, footer, modal, and input surfaces |
| `ink` | `#3F4852` | Primary interface text, selected score controls, save actions |
| `inkSoft` | `#667078` | Secondary text and descriptions |
| `muted` | `#B8BEC5` | Disabled controls |
| `subtle` | `#CFD4D8` | Pagination dots and quiet visual markers |
| `panel` | `#EEF0F2` | Drawer headers and subtle grouped areas |
| `input` | `#F4F5F6` | Notes input background |
| `border` | `#D7DADD` | Dividers and quiet control borders |
| `action` | `#3478F6` | Physical-cup scan/write/verification action |
| `danger` | `#DC2626` | Errors and destructive actions only |

The existing Home screen uses `#007AFF` for its scan button. When shared button tokens are consolidated, standardise scan actions on one approved blue. Use `#3478F6` unless a visual review selects the native iOS value instead.

### Sample Colours

Sample colours identify physical cups. They must:

- Appear as small dots or swatches.
- Never become page backgrounds, large banners, or dominant control colours.
- Be accompanied by a textual sample number where possible.

### Flavour Pills

Flavour keyword colours represent recorded data. They may appear in notes previews and session details. Do not use these colours decoratively.

## Typography

Use the platform system font. Keep text compact, readable, and unembellished.

| Role | Suggested size | Weight | Notes |
| --- | --- | --- | --- |
| Screen title | `22` | `700` | Centred in header |
| Section title | `20` | `800` | Scoring rows and drawer titles |
| Primary metric | `44` | `800` | Temperature, timer, or prominent score |
| Secondary metric | `30` | `700` | Score summaries and sample indicators |
| Body | `18` | `600` | Instructions and notes |
| Secondary body | `15` | `600` | Supporting text |
| Caption | `12-14` | `700` | Compact metadata |
| Primary action button | `15` | `700` | Uppercase, `1` letter spacing |

Reusable tokens:

- `text_screen_title`
- `text_section_title`
- `text_primary_metric`
- `text_secondary_metric`
- `text_body`
- `text_secondary_body`

Rules:

- Use letter spacing `0` for most text.
- Restrict uppercase to short action labels and compact metadata labels.
- Avoid oversized headings inside compact panels.
- Do not use decorative fonts.

### Typography Audit Mode

`src/components/ui/TypographyAuditText.js` provides a temporary visual audit. When enabled, text that has not inherited a shared typography token is highlighted yellow. Approved typography tokens clear the highlight.

- Keep the audit enabled while reviewing legacy screens.
- Treat yellow text as a prompt to classify the role or deliberately document an exception.
- Disable `TYPOGRAPHY_AUDIT_ENABLED` after the review is complete.

## Spacing

Use a small spacing scale:

| Token | Value |
| --- | --- |
| `xs` | `6` |
| `sm` | `10` |
| `md` | `16` |
| `lg` | `24` |

Additional layout rules:

- Prefer multiples of the spacing scale.
- Use `24-26` horizontal padding for major page content where space allows.
- Keep fixed footer content visually separated from scrollable content.
- Preserve comfortable vertical separation between scoring rows without making the page feel loose.

## Shape Language

Use three deliberate radius families:

| Element | Radius |
| --- | --- |
| Score circles and sample dots | Fully circular |
| Primary footer buttons | `28` for a `56` height |
| Inputs, sheets, dialogs, repeated records | `8-18` depending on scale |

Avoid arbitrary radius variation. Do not use pill shapes for every container.

## Iconography

Use the shared icon system in `src/components/ui/AppIcon.js` and `src/components/ui/IconButton.js`. Do not add raw text symbols directly inside feature screens.

| Token | Size | Touch target | Purpose |
| --- | --- | --- | --- |
| `icon_navigation` | `24` | `44` | Hamburger menu, back navigation, and drawer toggles |
| `icon_action` | `20` | `44` | Close, edit, and add actions |
| `icon_status` | `22` | `44` | Information and status indicators |
| `icon_compact` | `18` | `32` | Search and chevrons inside compact controls |

Rules:

- Use `IconButton` for tappable icon-only controls.
- Use the named `MenuButton`, `BackButton`, and `CloseButton` wrappers where they apply.
- Use `AppIcon` for non-interactive visual indicators.
- Overdeveloped uses the shared `defect-overdeveloped` semantic name, rendered
  as the bundled neutral `flame-outline` glyph in both forms. Summary pills use
  `icon_compact` (18) and retain the full defect label; this does not change
  observation/scoring meaning or other defect glyphs.
- Summary bean/roast defects use the shared read-only DefectPill: panel fill,
  inkSoft caption 12/600 with line height 16, zero letter spacing and no text
  transform; no outer stroke or separate icon disc. Use vertical 4/horizontal 10
  padding, gap 6 and radius 15 with layout scaling. Letter glyphs 12 and flame 14
  occupy an intrinsic minimum 16-point inline slot; labels and glyph slots grow
  for enlarged text rather than clipping. Retain full labels and saved cup text.
  CVA known option titles may be sentence-cased for display only.
- Icon components are exempt from the yellow typography audit because they are not text content.
- If a vector icon library is adopted later, replace glyph rendering inside `AppIcon` rather than rewriting screens.

## Core Components

### Header

The header is a persistent white surface with a quiet bottom divider.

Standard arrangement:

- Left: back arrow or menu icon.
- Centre: screen title or sample indicator.
- Right: optional contextual metric such as temperature.

Cupping header:

- Centre: small sample-colour dot and sample position such as `2/4`.
- Right: thermometer icon and temperature.
- Keep the header visible while the content scrolls or the keyboard opens.

### Bottom Action

Use the existing fixed bottom action pattern. The approved Session Details footer has the original two-action combinations below; do not replace them with extra links above assessment scores.

| State | Label | Colour |
| --- | --- | --- |
| Ready to scan | `SCAN CUP` | Blue `action` |
| Unsaved edits | `SAVE` | Charcoal `ink` |
| Loading | Short progress label or spinner | Disabled neutral |
| Session tasting in progress | `COMPLETE SESSION` alongside `SCAN CUP` | Neutral charcoal completion; blue scan |
| Session complete, both roles | Original upload control alongside `SCAN CUP` | Neutral grey/charcoal upload; blue scan |

Standard dimensions:

- Height: `56`
- Radius: `28`
- Large horizontal inset
- Label typography: system font, `15`, weight `700`, uppercase, `1` letter spacing

Use this label treatment consistently for prominent footer actions, full-width dialog choices, and other primary app actions.

### Session state, removal and upload indicators

Product behaviour is defined by PRODUCT_SPEC section 6.8, not by visual precedent. Roles are per session. Preserve original Session Details controls and stable assessment Save/Scan, notes/keyboard and nine-score single-row layout. Do not add duplicate completion controls or competing “My tasting complete” statuses. A saved empty draft remains visible under its actual session name; blind mode hides coffee identity, not session names.

- Keep the session-list delete cross available to either role in DRAFT, PENDING, IN PROGRESS and COMPLETE. Do not tie local deletion visibility to setup-edit permission.
- Creator assigned-cup removal requires physical NFC clearing/verification. Participant sample removal is local-only. Both require clear contextual warning; do not visually imply a participant removal rewrites a cup.
- Incomplete completion must show an immediate accessible warning using the existing dialog pattern, identify remaining local samples neutrally and direct the user to finish/save their assessments. Do not rely on a distant inline paragraph or add a new primary completion control. Dismissal is non-mutating.
- Use existing Leave/Stay for unsaved setup/form edits. Leave discards ordinary uncommitted edits, but retains a pending physical NFC operation. Deliberate whole-session deletion also discards its pending NFC verification, without changing cups.
- Whole-session deletion warns before deleting local records/results. If upload is pending, explicitly state that pending upload is cancelled/deleted and will not send; already uploaded results remain. Never imply remote erasure or that an already-sent request can be recalled.
- NFC pending work is clearly unfinished/DRAFT and resumes with existing physical scan affordance labelled **Rescan to verify**, not an automatic rewrite. No fake verification/success animation from the write callback.
- R1-152 exception: the editable unverified direct-addition drawer uses **SCAN & ADD CUP** for an explicitly requested fresh-code same-cup restart; load itself never scans. Check Retry stays read-only and verified recovery stays Save-only.
- At Upload after recompletion, use the agreed **Replace previous results?** confirmation covering queued and already uploaded records, with **Yes, replace / No, keep existing**. Save or completion never gives upload consent.

On Sessions cards use shared non-interactive icons in neutral grey with equivalent accessible status text:

| Icon | Meaning |
| --- | --- |
| Cloud-clock | Explicitly authorised upload pending, including an older snapshot |
| Cloud-check | Durable upload acknowledgement covers the current saved version |
| None | Neither pending upload nor confirmed current-version upload |

Saving changed scores/notes removes cloud-check. An older queued acknowledgement must not restore it or imply newer scores were sent. Revised results regain the check only after their upload is confirmed. Icons are status, not buttons, and do not replace the local tasting-state badge. Preserve quiet neutral styling and avoid introducing arbitrary colours or extra controls.

### Secondary Action

Use a secondary action when an extra screen-level action is useful but should not compete with the primary bottom action.

Reference example: `ADD AROMA` on the Brewing screen.

| Element | Treatment |
| --- | --- |
| Background | White `surface` |
| Border | `1` point `quietBorder` |
| Text | `ink` |
| Label typography | Same as primary action button |
| Height | `56` |
| Radius | `28` |

Use secondary actions sparingly. They should sit near the related primary action and remain visually quieter than blue `SCAN CUP` or charcoal `SAVE`.

#### Quiet physical text action

For DRAFT preparation, `Remove sample` is centered sentence-case text below
`ADD SAMPLE`, not another filled pill. Use `text_secondary_body`, blue `action`
(muted when disabled), no fill/border, a minimum 44-point centered touch target
and subtle pressed opacity. Preserve its physical scan/clear behavior and
accessibility meaning; typography is never responsively scaled.

### Dialogs

Dialogs must always include an explicit close control in the top-right corner.

- Use a quiet `✕` symbol with a generous touch target.
- Closing a dialog dismisses it without triggering its primary action.
- Keep destructive confirmation actions separate from the close control.
- Bottom sheets should provide the same explicit close affordance.

### Score Rows

Each cupping characteristic uses:

- A section title.
- Nine circular score controls labelled `1-9`.

Base dimensions before responsive scaling:

- Circle size: `46 x 46`
- Border radius: `23`
- Border width: `2.3`
- Number text: `text_body`, weight `600`, line height `23`
- Gap below the section title: `xs`

Scale the circle row using the same width-based factor as the Cupping screen so all nine controls fit on one line on small phones, including iPhone 13 mini.

States:

| State | Appearance |
| --- | --- |
| Default | White fill, charcoal outline and text |
| Selected | Charcoal fill, white text |
| Disabled | Muted outline and text |

Requirements:

- A score can be selected, changed, and deselected.
- Only one score may be selected per row.
- Score rows remain editable until the form is saved.
- Saving commits selected scores internally as final values for scoring and session completion.
- Saving a changed score supersedes the previous saved final value for that row.

### Notes

Use one notes field after the score rows on the Cupping screen.

- Background: `input`
- Border: `border`
- Large enough for several lines of tasting notes
- Keyboard-aware scrolling
- iOS keyboard accessory with a clear `Done` action
- Flavour keywords shown as coloured data pills in the unfocused preview

### Pagination Indicator

Use a quiet horizontal page indicator only where the extra affordance is needed:

- Inactive dots: `subtle`
- Active item: wider charcoal capsule
- Keep it secondary to the sample number.
- Do not show it in the Cupping header unless a future usability review shows that the swipe affordance is unclear.

### Cup Selectors

Use a custom circular cup selector when an input represents one physical cup in a sample, such as non-uniform cups or defective cups.

The selector should look like a cup viewed from above rather than a standard rectangular checkbox:

- Outer shape: circular rim.
- Base visible size before responsive scaling: `46 x 46`.
- Base inner rim before responsive scaling: `39 x 39`.
- Default: white fill, charcoal outline.
- Selected: charcoal fill or a clear inner mark.
- Disabled: muted outline and muted fill.
- Use the same width-based scaling factor as the `1-9` score controls so the selectors match visually on small phones.
- Accessibility role: `checkbox`.
- Accessibility label: identify the row and cup number, for example `Non-uniform cups cup 2`.

Use this component for physical cup selection only. Standard boolean defect flags may use a single circular selector, but should not be confused with the `1-9` score controls.

### Defect Selectors

Use a custom circular defect selector when an input represents one negative defect occurrence, such as Mouldy, Phenolic, Potato, or roast defects.

- Use the same base visible size and responsive scaling as the `1-9` score controls.
- Default: white fill, charcoal outline.
- Selected: grey fill with a white cross.
- Disabled: muted outline and muted fill.
- Accessibility role: `checkbox`.
- Accessibility label: identify the defect type, for example `Mouldy defect`.

Use a cross rather than a tick because the selected state records a negative occurrence.

### Canonical CVA tasting — approved compact appearance

The canonical CVA tasting screen uses a trusted-identity-only panel with panel
background, text_screen_title name (800 weight) and quiet secondary process;
the shared identity default for other forms stays unchanged. Hide the panel
entirely when the existing saved identity guard denies disclosure.
Normally visible note inputs are Fragrance / Aroma notes, General tasting notes
and Defect notes, with matching secondary-body labels, compact64-point initial
surfaces growing to native content height without a cap. Preserve native Done
accessory/keyboard behavior and original text/pill sources. The Aroma score and
roast selectors have a divider immediately before their notes. Omit Category
notes controls and the full Result section without deleting retained fields.
Omit the introductory form/mode/cup-count line. Hide the unavailable temperature
indicator only on this canonical CVA view; retain genuine readings, including
zero and negative values, and the shared header default for other callers.
Uniformity stays outside the default-collapsed Defects disclosure. Uniformity,
Bean and Roast headings have no instruction information buttons or replacement
instruction paragraphs; required unassessed/validation guidance remains visible.
Defects uses a white heading, adjacent chevron and right-aligned scored bean
deduction, matching Uniformity. No gray box or bottom border when closed. Omit
its visible summary lines; retain truthful accessible status and never combine
Uniformity into the deduction. Open disclosure preserves selectors/dialogs, notes
and actionable validation. Manual disclosure remains context-safe; the routine missing-fields checklist and review-first shortcut are omitted.
Footer uses plain Total score with the unchanged canonical total and no
score-information button. Exact canonical adaptation/independent-input qualification
remains available through existing Session Details Final score information and
the existing export/history contracts. Show Assessment saved. or Draft saved. briefly after a
current successful Save, then dismiss only that success acknowledgement after
three seconds. Reopening a draft shows no routine saved/checklist message. Validation, failure and newer-edit messages remain; stale
timers must not clear new messages or another sample/context.
No fixture score, new calculation or authority inferred from the prototype.
Typography uses existing unscaled tokens; layout scaling never changes font size.

### Defects Drawer

The defects drawer is collapsed by default and sits above the bottom action.

Collapsed:

- Full-width quiet grey section header
- Centred label: `Defects`
- Chevron indicating open/closed state

Expanded:

- White content surface
- Compact vertical layout
- Circular cup selectors for physical cup counts
- Clear labels and short descriptions

Inputs:

- `Non-uniform cups`: one circular cup selector per physical cup
- `Bean defects`: one circular cup selector per physical cup. Selecting a cup opens a bean defect type dialog.
- Bean defect type dialog options: `Mouldy`, `Phenolic`, `Potato`, `Other`.
- The bean defect dialog is multi-select for the selected cup; a cup may record more than one bean defect.
- `Roast defects`: one circular cup selector per physical cup. Selecting a cup opens a roast defect type dialog.
- Roast defect type dialog options: `Underdeveloped`, `Baked`, `Uneven roast`, `Overdeveloped`.
- The roast defect dialog is multi-select for the selected cup; a cup may record more than one roast defect.
- Selected defect types appear as compact icon pills in the drawer and in the Cupping form.
- Bean defects affect the SCA score through the selected cup count. Roast defects are recorded as observations and do not affect the SCA score.

### Dialogs

Dialogs should feel calm and decisive.

- White surface
- Rounded container
- Short centred title
- Brief explanation
- Large full-width actions
- No accidental action when tapping outside a choice dialog

Sleeping-cup dialog:

- Title: `Cup Sleeping`
- Primary action: `ADD CUP TO SESSION`
- Secondary action: `QUICK CUPPING`
- Use the newer blue/charcoal button language.

### Sessions list — Quiet rows

Use quiet horizontal divider rows rather than outlined floating cards. Actual
session names wrap using text_body18; form/type and
date use text_secondary_body15, with the existing caption12 status badge.
Keep public title/form/type/date/state legible and never substitute coffee
identity. Do not add generated Session N ordinals; an actual session named
Session 1 remains an ordinary public title. Stored public session references
elsewhere are unchanged. Form labels come
only from validated loaded session pins; unsupported pins get no guessed form.
Open content and delete are sibling controls with at least44-point targets;
use neutral pressed opacity, flexible row content and a wrapping date/state
line. Use18×layout-scale vertical open padding, spacing.xs content gaps and the
existing16×scale list inset. Typography is never responsively scaled.
Retain search, original deletion warning/handlers and Add Session. The row's
explicit accessibility label includes public form/type/date/state and truthful
modeled upload status. Omit only the visual routine Not uploaded paragraph;
other meaningful modeled status remains visible. Add no storage caption or
invented queued/acknowledged indication. Shared Header/Footer/Badge stay intact.

For Sessions sample counts, place `N samples` with form/type metadata, using
`1 sample` singular and `0 samples` for a valid empty local copy. Include the
same count in the open action's public accessibility label. Count distinct local
sample membership: creator assigned roster includes unscanned gray samples;
participant activation excludes explicitly inactive retained records, while
historical no-activation local rows remain counted. Do not use own-tasting
activeCount, cup counts, score/completion coverage or announced host totals.
Unknown/malformed projections say `Count unavailable`; never guess zero. Keep
metadata wrapping at enlarged text; add no count badge, query or search field.

### Active Session Rows

Use a restrained, information-dense layout:

- Sample dot and sample number first
- Eight score summary circles
- Defect icons only when present
- Current or final score
- Expand/collapse chevron (`icon_navigation`) in the top-right corner
- Expanded details for coffee, process, and flavour pills

Prefer dividers between rows rather than floating cards.

### Score Summary Boxes

Legacy sample cards use seven exact two-decimal quality marks (`F/A`, `FL`,
`AF`, `AC`, `BD`, `BA`, `OV`) plus the canonical total in a single horizontal
summary row. Numeric strings use shared `text_sample_score` (13-point, 700,
16-point line height), with seven quality values rotated clockwise as complete
strings and the total upright at the same numeric size. Captions remain upright
using `text_caption`. Neither token is responsively scaled. Quality cells have
a 48-point minimum height; the upright total has a 56-point minimum width.
Enlarge these bounds for native text measurements rather than scaling them down.
Rotation does not affect native layout bounds: measure unrotated width/height,
then reserve the rotated height/width footprint explicitly. Capture native
measurement scalars before pooled events are released and invalidate old font/
orientation measurements. Expanded Final score uses the shared CVA-style 30-point secondary metric with
800 weight; the global 44-point primary metric remains available elsewhere.
For scored Legacy cards, use a trailing caption `Adapted · N cup(s)` for valid
non-five physical counts and `5 cups` for five. Derive the count from the
validated saved result, never selected judgments; retain full canonical result
and extended-scale provenance through the Final score information control. If the physical count
is unavailable, keep the canonical label rather than inventing a count.
CVA Session Details sample cards adopt the same numeric pattern for eight
attributes (`FR`, `AR`, `FL`, `AF`, `AC`, `SW`, `MF`, `OV`) through an opt-in
summary. CVA integer ratings display two decimals without changing stored
values or inputs; missing ratings remain a dash and a pending total remains
`P`. Preserve each item's final-fill state and an outlined, upright total.
Other default `ScoreRow` callers retain their existing presentation.
CVA headers retain the existing sample code/edit and permitted remove controls,
with a neutral `Saved` status only for a supported committed final result. Use
the same trailing physical-count caption as Legacy from the sample's validated
1–8 cup count; never infer it from assessment selections. Keep historical,
unsupported or unrecognised result warnings visible in the collapsed card.
Full canonical scoring provenance is available through the information control
beside expanded Final Score, including results available before explicit local
session completion.
For either summary,
retain full attribute names in accessibility labels. At enlarged text sizes,
allow horizontal scrolling rather than clipping or shrinking precision. A
separate 44-point chevron expands saved details; tapping the permitted header
or score region opens the tasting form. Inactive cards show no saved scores or
notes. Keep optional details grouped by their actual saved source, with roast
details above the final score. Both forms use a neutral info glyph beside the
Final score heading with a minimum44-point touch target. The full-width heading
places its label at the leading edge and a 22-point neutral circled info glyph
at the trailing edge; the caption can wrap and the action target stays 44 points.
Use explicit info-circle for this pattern; existing info glyph consumers remain
unchanged. Keep the total and
compact adapted/count qualifier visible; put full canonical scoring explanation
and Legacy extended-scale provenance in the on-demand, scrollable neutral dialog
with top-right close and Done. Keep historical/unsupported/unknown CVA warnings
visible in the ordinary header. Closed dialogs expose no hidden explanation,
and collapse/inactive/sample/result context changes dismiss them immediately.
CVA expanded saved details are shown only for a current successful detail
context. Use quiet loading/unavailable feedback while refreshing or after a
failed read, never old notes or a false empty state. Child read failure can
retry by closing/reopening the card; unavailable parent status requires
reopening the session or its existing refresh route. Header policy/warnings
and note source categories stay unchanged.
Canonical CVA note groups keep spacing.sm between the note surface and their
source-matched pills, matching the Legacy drawer; layout scale applies to this
gap, never to typography.
Expandable cupping drawers mirror the normal visible tasting-form note inputs,
intersected with trusted pinned-form support, even when empty. This standing
rule applies to future drawers as well as both sample cards. Do not create a
section for every manifest field or optional hidden category input, even if it
has saved text. Current canonical CVA summaries show Fragrance/Aroma, General
tasting notes and shared Defect notes; Legacy shows Fragrance/Aroma, General
notes and shared Defect notes. Historical summaries retain their actual sources
and older pins never acquire unsupported fields. Legacy has no roast-note input,
so stored roast_level_note does not add a drawer box; roast defect observations
and pills remain separate. Hidden source values are not deleted or repurposed.
Only a successful current read may show `No notes saved yet.` for empty or
whitespace text; loading and unavailable are distinct. Preserve original saved
text, source attribution and privacy guards. Placeholders generate no pills;
independently recorded source-matched pills remain visible for retained sources.
Shared Defect notes remains neutral after roast observations before Final score.
Legacy note surfaces now match the CVA reference: `text_secondary_body` (15/600,
inkSoft), letter spacing 0, panel background, padding 12 and radius 10×layout scale.
Apply this only to normally visible note summaries, including shared Defect notes;
Legacy common frame now follows CVA radius14/quietBorder,14×scale expanded
section padding, caption letter spacing0.3, identity values16 and expanded
Final score30/800. Collapsed common spacing uses16×scale sides,18×scale top,
10×scale bottom and12×scale group gaps, with22-point chevron and retained
44-point action targets. Keep true form-specific fields and approved note/pill
spacing; this does not claim pixel-identical source structures.
Legacy expanded drawers label identity and process separately. Fragrance /
Aroma and General notes retain their distinct saved sources, neutral note
surfaces and source-local dictionary-coloured descriptor pills. Derive pills
read-only from each note; never move descriptors or rename general notes as
flavour-only. Use existing decorative defect glyphs in neutral labelled pills
with exact physical cup numbers. Keep shared Defect notes separate from bean/
roast attribution, retain canonical Cup assessment values, and explain roast
observations have no score deduction. Do not repurpose shared text or hidden
roast-note data as a visible notes field.

The eight score summary boxes on the Active Session screen indicate whether each cupping attribute has been scored and whether it is final.

- Size: `46 × 46` before scaling
- Border radius: `7` before scaling
- Border width: `2` before scaling

States:

| State | Appearance |
| --- | --- |
| No score | White fill, charcoal outline, `-` label |
| Score entered (not final) | White fill, charcoal outline, score value |
| Score final | Charcoal fill, white text, score value |

Labels above each box use `text_caption` at `12` with `inkSoft` colour. Do not scale font sizes — apply scale to layout dimensions only.

## Interaction States

Every interactive component must define:

- Default
- Pressed
- Selected
- Disabled
- Loading, where relevant
- Error, where relevant

Pressed states should be subtle:

- Slight opacity reduction
- Optional scale to `0.98` for primary buttons
- No dramatic animation

## Accessibility

- Use a minimum touch target of approximately `44 x 44`.
- Provide accessibility labels for icon-only controls.
- Do not use colour alone to convey meaning.
- Maintain strong contrast for text and selected states.
- Ensure the keyboard does not obscure the active notes field.
- Keep text readable at common iPhone viewport sizes.

## Patterns To Avoid

- Decorative gradients
- Coffee-brown or flavour-led page palettes
- Large colourful areas
- Excessive shadows
- Nested cards
- Marketing-style hero composition inside operational screens
- Tiny tap targets
- Multiple equally prominent actions
- New one-off colours or radii without updating this guide
- Raw text symbols where an established app icon component exists

## Implementation Guidance

When adding or modifying a screen:

1. Start with the Home and Cupping screens as references.
2. Reuse shared components where possible.
3. Use theme tokens rather than new hard-coded values.
4. Keep behaviour changes separate from visual refactors where practical.
5. Check the screen on a physical iPhone viewport.
6. Update this guide if a genuinely new reusable pattern is introduced.

## Migration Priorities

The current codebase still contains legacy styles. Align screens gradually:

1. Consolidate palette tokens in `src/theme/colors.js`.
2. Consolidate the blue `SCAN CUP` and charcoal `SAVE` footer button.
3. Standardise headers.
4. Standardise dialogs and bottom sheets.
5. Align session setup and settings screens with the quieter Home/Cupping language.
6. Replace remaining legacy symbols with the shared icon system and adopt a vector icon library when needed.

### Approved clean Legacy tasting appearance

Legacy tasting uses the trusted neutral identity panel and hides unavailable temperature through the existing opt-ins; actual finite readings remain. Keep the seven exact quarter-mark rulers, native selectors, four observation scales and cup checks. Notes use visible secondary-body titles, shared input styling with compact64-point minimum and native measured growth, and source-only flavour pills under Fragrance / Aroma and General tasting notes. No typography scaling.

Its white Defects heading places the chevron next to the title and the canonical bean deduction at the far right. Default closed, with no summary box or instructional information controls; open for actionable defect validation. Expanded selectors preserve typed bean/roast observations, conditional Taint/Fault severity and Defect notes. The footer says Total score without duplicating the result breakdown; canonical qualifications remain in Session Details information/history/export contracts. This narrow owner-approved pattern supersedes the older grey-header drawer guidance only for the approved tasting forms.

Legacy cup checks show their title, numeric assessment and physical cup controls without routine selected-count/fixed-rule/hint paragraphs. Keep those assessment meanings in accessible score labels, including unknown versus assessed zero. The approved Legacy form uses individual cup controls only; do not add Select all actions. Preserve read-only states, unknown-versus-zero score actions and Clean Cup/bean-defect exclusions. Extended-quarter-mark qualification is available in the native exact-score selector and row accessibility, rather than repeated beneath the rulers. Actionable validation and failure messages remain visible.
