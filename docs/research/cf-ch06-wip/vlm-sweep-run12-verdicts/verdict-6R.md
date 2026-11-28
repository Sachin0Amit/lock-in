# VLM verdict — lesson 6.R 'Unit 6 Completion Review' (CS RUN 12 sweep)
Auditor: subagent RUN12-VLM-6R. Crops: 16 (vlmfig0-7, light + dark).
## Per-figure verdicts
- vlmfig0 light: PASS — Unit map: three lesson columns (6.1 Network Idea, 6.2 The Internet, 6.3 Browsing the Web) with summary boxes flowing via arrows into the 6.R review bar; labels clear, nothing clipped.
- vlmfig0 dark: PASS — same unit map on the dark page; cream figure card, legible text, no black-on-black, no clipping.
- vlmfig1 light: PASS — 'Classify-12' board: twelve clue cards sorted into four family columns (SPAN, TOPOLOGY, PROTOCOL-SPEAKER, WEB-WORD) with answers and counts; no collisions.
- vlmfig1 dark: PASS — same classify board, four color-coded family columns readable, counts and caption intact.
- vlmfig2 light: PASS — Internet/Web milestone timeline 1969→1995 with gap labels (14 yrs, 3 yrs, 2/2/2), whole-span bracket and ERNET→VSNL bracket; coherent geometry.
- vlmfig2 dark: PASS — same timeline; caption verified at 2× zoom: three lines complete (ends '…November's DNS.'), no descenders cut, good contrast on the dark caption strip.
- vlmfig3 light: PASS — network span census strip PAN→LAN→MAN→WAN with typical reaches and caption (Internet = largest WAN); all text legible.
- vlmfig3 dark: PASS — same census strip; 'continents joined' in the WAN box is slightly lower-contrast teal-on-mint but still clearly legible (verified at 2× zoom).
- vlmfig4 light: PASS — four topology panels (star, bus, ring, mesh) each with node diagram, link formula and n=10 link count; no collisions or clipping.
- vlmfig4 dark: PASS — same topology comparison chart, formulas and counts readable in dark rendering.
- vlmfig5 light: DEFECT: orange 'byte-law' banner (1 MBps = 8 Mbps) sits flush on / overlaps by ~2-5 px the bottom edge of the lowest '1 Kbps = 2^10 bps' ladder box (verified at 6× zoom + pixel scan). Minor/cosmetic only — no text is clipped or touching the banner, everything remains legible.
- vlmfig5 dark: DEFECT: same flush contact/slight overlap of the banner top border with the 1 Kbps box bottom edge as the light version (pixel-identical geometry). Minor — text unaffected.
- vlmfig6 light: PASS — DNS lookup sequence: browser → recursive resolver → root → TLD → authoritative, steps 1-4 forward, steps 5-8 return arrow, port-53/13-roots note; no issues.
- vlmfig6 dark: PASS — same DNS chain; caption verified at 2× zoom: light-gray-on-dark text with good contrast (≈5.6:1), both lines fully visible, not 'barely readable'.
- vlmfig7 light: PASS — 'The 1995 Patience Calculation' chain: 60 MB ×8 = 480 Mbit ÷ 9,600 bps = 50,000 s = 13.9 h, with 1995 tariff note; all boxes and arrows legible.
- vlmfig7 dark: PASS — same computation chain; caption last line verified complete ('13.9 h, with the 1995 tariff noted.') with a small (~3 px) but non-clipping bottom margin.
## Summary
VERDICT: 2 DEFECTS — both minor, same root cause: in vlmfig5 (units ladder, light and dark) the orange byte-law banner's top border rests directly on / overlaps the bottom edge of the lowest '1 Kbps' ladder box by a couple of pixels. No text is clipped, cut, or made unreadable by it; severity is low (cosmetic shape-to-shape contact). Note for the sweep: the dark-theme crops of figs 2/3/5/6/7 initially looked like 'light panels breaking the dark theme', but pixel analysis shows all 8 dark figures share the identical cream-card-on-dark-page design (same corner/background colors, 71-81% light content in every dark crop, including the ones that render cleanly), so this is the book's intended dark-mode figure styling, not a defect; likewise the fig2/fig6/fig7 caption 'clipping/contrast' suspicions were disproved at 2× zoom. No garbled text, no raw LaTeX, no black-on-black, and no broken geometry were found anywhere in the 16 crops. Recommended next action: nudge the fig5 banner down (or the ladder up) by ~6-8 px in the 6.R SVG to restore a visible gap between the 1 Kbps box and the byte-law banner.
