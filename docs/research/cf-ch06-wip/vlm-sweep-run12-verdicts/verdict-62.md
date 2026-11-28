# VLM verdict — lesson 6.2 'The Internet: a Network of Networks' (CS RUN 12 sweep)
Auditor: subagent RUN12-VLM-62. Crops: 22 (vlmfig0-10, light + dark).

Method: every crop was audited by vision model (strict defect prompt, light+dark pairs and solo light passes). Suspicious flags were then independently verified with pixel-level analysis (luminance stats, edge-ink clipping scans, glyph-bitmap decoding, light-vs-dark card diffing) and source cross-checks against `ch-06.ts`.

## Per-figure verdicts
- vlmfig0 light: PASS — tier ladder 'network of networks': YOUR DEVICE down through LAN/ISP/NATIONAL NETWORK to THE BACKBONE, request/answer side arrows, TCP/IP banner bar
- vlmfig0 dark: PASS — same ladder on the house cream card over the dark page; caption is muted-foreground gray, legible
- vlmfig1 light: PASS — internet-history timeline 1969–1995 with eight dated beats (ARPANET, flag day, DNS, ERNET, web, public domain, VSNL) and computed gap brackets
- vlmfig1 dark: PASS — identical card rendering, dark caption band, all labels legible
- vlmfig2 light: PASS — IPv4 vs IPv6 address anatomy: four 8-bit octet boxes (192.168.0.178) beside eight 16-bit hex groups, bit-count braces, summary bar
- vlmfig2 dark: PASS — identical rendering; caret notation (`2^32`, `7.9 x 10^28`) is authored ASCII house style, not garbled text or raw LaTeX
- vlmfig3 light: PASS — eight-step DNS resolution ladder between two browser chips, RESOLVER/ROOT/TLD/AUTH server chips on the right
- vlmfig3 dark: PASS — identical card on dark page, steps and chips fully legible
- vlmfig4 light: PASS — DNS resolution-order strip: recursive resolver → root → TLD → authoritative, arrows and port-53 caption bar
- vlmfig4 dark: PASS — identical card over dark background, no contrast loss
- vlmfig5 light: PASS — gap-solve board: seven year-gap subtractions in two columns plus yellow checks bar (arithmetic verified correct; checks text measured x 280–605 well inside the bar at x 168–716 — no clipping)
- vlmfig5 dark: PASS — identical card; the VLM's 'clipped checks line' and 'wrong math' flags were disproven by pixel measurement and source check
- vlmfig6 light: PASS — 'three formats at a glance' table sorting IPv4 / IPv6 / MAC examples with bit counts
- vlmfig6 dark: PASS — identical card, table text legible; caption is standard muted gray (house style)
- vlmfig7 light: PASS — hop-count latency board: 3-, 4- and 6-hop router chains with per-hop millisecond math
- vlmfig7 dark: PASS — identical card on dark page, all chains and labels legible
- vlmfig8 light: PASS — IPv4 vs IPv6 address-space comparison bars (short amber 2^32 bar vs full-width teal 2^128 bar) with honest-scale note
- vlmfig8 dark: PASS — identical rendering, no clipping or collisions
- vlmfig9 light: PASS — 'patience ledger' chip chain: 60 MB → x8 → 480 Mbit → /9,600 → 50,000 s → 13.9 h at 1995 modem speeds
- vlmfig9 dark: PASS — identical card, chips and tariff lines fully legible
- vlmfig10 light: PASS — THEN (HOSTS.TXT, one file) vs NOW (DNS tree, roots A–M / TLDs / authoritative) two-panel comparison with November 1983 banner
- vlmfig10 dark: PASS — identical card; the VLM's 'garbled 1983' flag was disproven by glyph-bitmap inspection (clean, non-overlapping 1-9-8-3)

## Summary
VERDICT: ALL PASS — 0 defects in 22 crops. No text collisions, no edge clipping (zero ink within the card borders in every crop), no black-on-black or invisible strokes, no garbled characters, no raw LaTeX or literal `$` in any of the 81 SVG labels (source-scanned). Figure interiors are pixel-identical between light and dark crops (verified by image diffing), because the book deliberately renders every SVG on a hardcoded cream 'paper' card in both themes ('house SVG law' per the component code); dark mode changes only the page background and the muted-foreground caption band (~3.6:1 gray-on-dark — legible, standard). Three VLM-raised suspicions were investigated and rejected as false positives: fig5's checks line is not clipped (measured well inside its bar) and its arithmetic is correct (1983−1969=14, 14+3+9=26); fig10's '1983' renders as clean glyphs in both themes. The only stylistic observations, explicitly not defects: caret-style ASCII math (`2^32`, `7.9 x 10^28`, `->`) is the book's authored convention inside SVGs, and the cream figure cards remain light in dark mode by design — worth a design-owner confirmation if full dark adaptation was ever intended.
