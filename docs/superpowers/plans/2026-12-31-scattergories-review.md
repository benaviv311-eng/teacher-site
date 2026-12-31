# Scattergories review upgrade
Goal: teacher sees every pupil's submitted/blank answer and score per round and can revisit all completed rounds at game end. Expand curated English/Hebrew bank; give category/letter-aware typo suggestions after timer without auto-scoring them.
- Preserve seven categories, 12 letters, timer, 10/5/0 scoring, broadcast privacy, and room restoration. Keep original spelling alongside chosen correction. No student answer broadcast.
- Test complete histories + restore, blanks, duplication after teacher correction, transposition, known aliases and unknowns, expanded bank counts and uniqueness before implementing.
- Add curated entries (all existing words remain; country lists use actual countries only). Core exports `spellSuggestions`, snapshots remain unchanged; finalized rounds stored in `history`, accessed only by host.
- Teacher review exposes suggestions with one-click correction and translation, manually reject/approve unknowns. Result matrix uses actual rows, original and correction, Hebrew, points; final screen has one expandable matrix per prior round.
- Run focused tests and full baseline, validate browser flow before reporting; update cache-busting versions and publish only related files.
