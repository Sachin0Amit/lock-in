# VLM re-audit — the five RUN 12 fixes (post-fix crops)

Task RUN12-VLM-REFIX. NOTE ON PROVENANCE: the 10 crop files named in the brief were
stale PRE-fix renders (mtime 15:39–15:40, predating the 17:01 source fix — the fixing
agent applied fix_vlm_cs12.py to the part files + ch-06.ts twin and re-packed
db/custom.db, but never ran its reshoot_vlm_cs12.sh). They were re-shot from the fixed
build (fresh renders 17:08–17:09, dev server + packed DB with fixes confirmed by direct
contentJson inspection); the pre-fix originals are backed up in
/tmp/vlm-cs12/prefix-backup/. Every verdict below is measured on the fresh post-fix
crops, by targeted VLM reads + independent pixel measurement + zoom re-reads.

- 61-fig2 light: FIXED/PASS — all three bold teal "PACKET n: 270 bytes on the wire" labels now sit fully BELOW the payload strip: orange bottom border row 229 vs label ink rows 236–244 (6 px pure-white gap), 0 orange pixels inside the label band (was ~78/box with the border inside ink rows 234–247), envelope bottom border 2 px clear below the ink; VLM + 4x zoom: no line crosses the text.
- 61-fig2 dark: FIXED/PASS — pixel-identical geometry to light (border row 229, label 236–244, 6 px gap, 0 orange px in label rows); zoom re-read clean, no strike-through anywhere.
- 63-fig1 light: FIXED/PASS — URL now renders in monospace and transcribes exactly https://www.example.co.in:443/textbook/ch6.htm?q=glassdoor#sec2; segment-run analysis: 0 inter-segment overlaps (was: www-dot on third w, ? on the m), every glyph a separate run, measured per-char advance equals the recalibrated CH=7.83 exactly.
- 63-fig1 dark: FIXED/PASS — same exact transcription and run geometry identical to light (band rows 77–85, no adjacent-run overlap >1 px); 4x zoom confirms the '.' after www and the '?' after ch6.htm are clean separate glyphs, nothing merged.
- 63-fig2 light: FIXED/PASS — STEP 1 label now reads "STEP 1 - the request, wrapped: ciphertext" (the old "on the wire" tail dropped); rightmost label ink x=593 vs WEB SERVER left border x=628 → 35 px clear whitespace (was: last pixel adjacent to the border), no label touches any box or arrow.
- 63-fig2 dark: FIXED/PASS — identical measurement (label ink to x=593, border x=628, 35 px clearance); STEP 2 label also clear at 17 px; nothing crosses.
- 63-fig4 light: FIXED/PASS — URL transcribes exactly https://portal.school.edu.in:443/homework/task2.htm?subject=science#q3; 0 segment overlaps at the old path|parameters junction (was: ~2.5 characters of task2.htm overprinted into an unreadable cluster), per-char advance matches CH=7.23.
- 63-fig4 dark: FIXED/PASS — same exact transcription, run geometry identical to light; 5x zoom of task2.htm?subject=science shows the 'm' ending cleanly with the '?' separate and subject=science fully legible, no overprint.
- 6R-fig5 light: FIXED/PASS — banner moved down: lowest ladder-box (1 Kbps) bottom border row 214 vs banner top border row 219 → 4–5 rows of pure background between (the only non-background pixels in that band are the crop's own page-margin edges; was flush/overlapping by ~2 px); zoom re-read shows a visible white gap, no border contact.
- 6R-fig5 dark: FIXED/PASS — pixel-identical (box bottom 214, banner top 219, clean white gap); banner text fully inside the banner box, nothing clipped.

## Summary
VERDICT: ALL 5 FIXES VERIFIED | issues remaining: none — all five defects are gone in
both themes (strike-through cleared with 6 px gap; both URL boards monospace with zero
junction overprints and exact CH calibration; STEP 1 label 35 px clear of the WEB SERVER
box; ladder/banner separated by a pure-white gap). Caveats on the record, not defects:
(1) the "re-shot crops" supplied with the brief were actually the stale pre-fix PNGs —
re-shot from the fixed build before verdicting, pre-fix originals preserved; (2) the dark
crops' edge ink is the intended cream-card-on-dark-page margin, byte-identical pre/post;
(3) the 63-fig4 solution-board URL renders smaller (narrower container) but is fully
legible and was confirmed at 5x zoom. Follow-ups for the run ledger: commit the four
fixed files (part-cf61/63/6R.ts + ch-06.ts twin, already mirrored), and fold the
reshoot-before-verdict step into the fix rider so the next re-audit gets true post-fix
crops handed to it.
