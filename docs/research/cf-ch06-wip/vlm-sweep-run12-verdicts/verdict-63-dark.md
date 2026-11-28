# VLM verdict — 6.3 dark (RUN 12)

- vlmfig0: PASS — stack diagram (THE WEB / EMAIL / OTHER SERVICES over the Internet bar over physical media, MDN footer): all labels legible, arrows connect box-to-bar, no clipping or garble.
- vlmfig1: DEFECT — URL-line glyph overprints at segment junctions: the '.' of www.example.co.in is printed on top of the third 'w' (dot invisible, w/e merged, reads "wwwexample"), the '?' overprints the 'm' of ch6.htm, and the '#' overprints the glassdoor|sec2 boundary (confirmed at 10x zoom and by pixel run analysis; root cause: cf63UrlSvg positions segments with a fixed CH=7.6 per-char advance under a proportional sans font, so later segments paint over earlier tails).
- vlmfig2: PASS — two-message dance (plain HTTP panel + 404/stateless panels, then the same dance wrapped in TLS): arrows and labels clean; only nit is the TLS "STEP 1 … ciphertext on the wire" label clearing the browser/server box borders by ~1px — tight but fully readable, no overlap.
- vlmfig3: PASS — cookie round-trip sequence diagram (three beats, cookie-store callout, Netscape 1994 banner): lifelines, arrows and labels all legible; the store box sitting over the dashed lifeline is intentional and readable.
- vlmfig4: DEFECT — path|parameters junction garbled: 'homework/task2.htm' renders ~18px wider than its allotted span (cf63SolUrlBoardSvg uses a fixed CH=7.0 per-char advance under a proportional sans font), so the '?' and 'subject=science' overprint its last ~2.5 characters into an unreadable cluster ("…task2.ht█████bject=science").
- vlmfig5: PASS — five-beat fetch ladder (DNS lookup → TCP → HTTP request → HTTP response → render) with the domain-vs-path typo callout: boxes, arrows and captions clean, nothing clipped.
- vlmfig6: PASS — HTTP-against-HTTPS sorting panel (port/wire/padlock/Wi-Fi/dance rows, yellow TLS definition banner): both columns legible, banner and caption fit.
- vlmfig7: PASS — two-visit ledger (without a cookie vs with the 1994 cookie) plus statelessness banner: all rows legible, no clipping or overlap.
- vlmfig8: PASS — spot-the-fake domain figure (honest my-bank.example.com vs examp1e fake, tell box, yellow checklist): clean; the "examp1e" digit-1 substitution is intentional lesson content, not corruption.

## Summary
VERDICT: 2 DEFECTS — both URL-board figures (vlmfig1, vlmfig4) overprint URL glyphs at colored-segment junctions because the SVG generators lay out the URL with a fixed per-character advance (CH=7.6 / CH=7.0) under a proportional sans-serif font, so each later segment paints over the previous segment's tail (swallowed dot and merged w/e in vlmfig1; a ~3-character garble at task2.htm?subject in vlmfig4); the other seven figures render clean.
