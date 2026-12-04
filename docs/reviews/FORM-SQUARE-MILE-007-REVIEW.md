# FORM-SQUARE-MILE-007 — independent layout review

- Exact source/probe `8b23bd1b92e0ad6fe57691d1c05c217ac9c7459c`, baseline releaseda95fc39. Worktree `output/worktrees/square-mile-total-column-007`, clean; later8a41e37 handoff changes no source/scripts.
- Reviewer `/root/square_mile_preview_review`, independent of author `/root/legacy_form_clean_author`; 4 December2026.
- Verdict **PASS for bounded source/UX/software layout review**. Owner physical screenshot recheck remains required to close the visual defect.

Read canonical007 scope and inspected owner screenshot18.01.41: TOTAL wrapped TOTA/L and its dashed box dropped below the other six. At scale0.58 the previous64×scale gave37.12 logical points despite unscaled12pt caption. Exact correction gives TOTAL at least64 logical points, scaled upward with accessibility fontScale, and keeps every caption single-line without font shrinking or font-size changes. At scales above1 width may still increase normally. All other six column widths, common seven score-box heights, horizontal scrolling, values/placeholders, accessibility labels and score/notes/source behavior remain unchanged. No scoring/storage/NFC/authority edits or shared UI changes.

Independently executed `custom-square-mile-card-check.js`: PASS. Actual card render/effect fixture checks scale0.58/1/1.05 × fontScale1/2: total minimum64×fontScale, all captions single-line/unscaled12pt, all seven boxes equal existing height, other six widths unchanged and horizontal overflow retained. Existing empty General comments, recorded pills, preparation/inactive no private reader and stale-sample withholding checks also pass. Exact source whitespace PASS; clean worktree/source-identical handoff verified.

This fixture verifies logical layout props, not native glyph rasterization or physical visual acceptance. Author full-App production bundle784modules/4assets SHA256`f7d1e860dc5a40aabf672947af6d73617e8cfaf3943155c881fe1d321b0a7ac9` is separate build evidence, not independently rerun here. RM prospective/merged validation and owner phone recheck remain separate; no broad006 regression, new NFC test or device acceptance claimed.
