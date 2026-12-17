# SPEC cell301 — lesson 3.1 "The Fluid Mosaic's Sea" (EXAM-GAP LANE RUN 30, cell-biology ch.3)

You are authoring agent cell301 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/cellbio-ch03-wip/v-cell301.ts` — the verify-first ENGINE + PIN harness, ALL GREEN (prints `ENGINE: N PASS / 0 FAIL`)
2. `docs/research/cellbio-ch03-wip/part-cell301.ts` — the lesson object (`export const lessonCell301: Lesson`), >= 6,000 words (target 7,000+)

Report (final message): file paths, engine score, word count, quiz key, figure counts (body + solution), any catch where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard window ~35 minutes. ENGINE FIRST (v-cell301.ts ALL GREEN before prose). Then part-cell301.ts SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run: `cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell301.ts`

## READ FIRST (in this order)
- `/home/z/my-project/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/docs/research/cellbio-ch03-wip/pin_check_cell301.py` (THE PIN REGISTER — 80/80 GREEN; section (B) is YOURS, sections (A)/(C)/(D)/(E) tell you the neighbours' pins)
- `/home/z/my-project/src/data/library/types.ts`
- `/home/z/my-project/docs/research/cellbio-ch02-wip/part-cell201.ts` + `v-cell201.ts` (the SAME BOOK's exemplars — house voice; copy the palette block VERBATIM renamed c31/f31, helpers prefixed cell3A; note the double-backslashed TeX in TS strings)
- `/home/z/my-project/src/data/library/books/biology/cell-biology/ch-02.ts` (the shipped assembled shape)

## LESSON OBJECT (pinned — verbatim)
- `id: 'cell-the-fluid-mosaics-sea'`, `number: '3.1'`, `title: 'The Fluid Mosaic's Sea'`
- `concepts` (5-8): fluid mosaic model, phospholipid bilayer, amphipathic, integral protein, peripheral protein, membrane fluidity, cholesterol, freeze fracture
- `prerequisites: ['cell-the-plasmid-and-the-endospore']` (the ch.2 tail — WRITTEN)
- `sources: ['gorter-1925-bilayer', 'singer-nicolson-1972', 'frye-edidin-1970', 'ncert-11-cell-unit-of-life', 'campbell-membrane-register']`
- quiz key PINNED: **[0, 1, 3, 1, 4]** (exactly 5 items, >= 4 options each, explain >= 40 chars each)

## CONTENT OUTLINE (pinned — EVERY number below is engine-verified in pin_check_cell301.py; recompute each in your engine)
1. **Opening**: ch.2 walked INSIDE the prokaryote's architecture; ch.3 turns to the wall every cell, prokaryote and eukaryote alike, hangs between itself and the world — the membrane. Singed by the 19th-century overton's salt-and-dye window (lipid-soluble dyes enter fastest — the first hint the boundary is oily), the chapter opens with the evidence chain that ended in the modern model.
2. **The evidence chain** (the lesson's spine, as a table + timeline figure):
   - 1925 Gorter & Grendel: extract the red-cell lipid, spread it as a monolayer — the area came out TWICE the cell surface it had to cover; the only shape that explains a doubling is a bilayer (compute: 72 cm^2 of monolayer over 36 cm^2 of surface = 2.0).
   - ~7.5 nm unit membrane (Robertson's 1950s electron-microscope trilamellar read): the whole membrane 7-10 nm, a ~5 nm lipid core with ~2.5 nm of protein face per side.
   - 1970 Frye & Edidin: fuse a human and a mouse cell; the species' membrane proteins intermix in ~40 minutes at 37 C — and the mixing ARRESTS below ~15 C: the membrane is a FLUID (the 22-degree span is your pinned figure).
   - 1972 Singer & Nicolson, Science 175, pp. 720-731: the fluid mosaic — the synthesis, pinned verbatim.
3. **The amphipath phospholipid and the sea** (definition callout): a hydrophilic head + two hydrophobic tails; water forces the heads out, the tails in — a 5 nm bilayer self-assembles (the energetic reason). Figure F1: the bilayer cross-section drawn TO SCALE (5 nm core, 7-10 nm band, head circles + tail pairs, a 3 nm transmembrane helix crossing).
4. **The mosaic's two protein families** (terms): integral/transmembrane proteins (the alpha-helix crossing ~3 nm needs ~20-25 hydrophobic residues — compute 3/22 per residue); peripheral proteins (the inner face's skeleton, the cytoskeleton's anchor). Membrane protein ~50% by mass (typical plasma membrane). Figure F2: the mosaic panorama — one membrane carrying a channel, a pump, a marker glycoprotein, a peripheral anchor, glycolipid trees, cholesterol wedges.
5. **The fluid part** (insight callout): lipids swap neighbours ~10^7 times/s; lateral diffusion coefficient D ~ 1e-8 cm^2/s = 1e-12 m^2/s (the unit conversion is pinned) — a lipid wanders ~2 um laterally in 1 s (2 sqrt(Dt)); the 2-um bacterium crossed in ~1 s of wandering. FRAP: bleach a spot, watch recovery — the readout of D. Figure F3: the FRAP curve (bleach drop, recovery rise) beside the wandering path.
6. **Cholesterol the moderator** (terms + the fluidity graph): up to ~1:1 molar with phospholipid in plasma membranes; at high temperature it CONSTRAINS the tail wobble (lowers fluidity), at low temperature it blocks crystal packing (raises fluidity) — the temperature buffer. Figure F4: fluidity vs temperature with and without cholesterol (the two curves, the buffer window shaded).
7. **Selective permeability — the sea's law** (warn/exam): the hydrophobic core is a barrier; the ladder O2 (1e-2 cm/s) > H2O (1e-3) > glucose (1e-7) > Cl- (1e-10) — water vs chloride is a 10^7-fold spread (pinned ladder; the LOGIC of ch.3's next lessons: the transport machinery exists BECAUSE the core is a barrier). Freeze fracture: the bilayer cleaves down its hydrophobic midline (the fracture plane = the bilayer midline) — the EM's proof the proteins sit IN the plane.
8. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the Gorter-Grendel doubling — monolayer area / cell surface = 2 -> the bilayer conclusion; (b) the diffusion census — D in cm^2/s to m^2/s, the 2 um/s wander, the bacterium's 1 s crossing; (c) the helix arithmetic — 3 nm / 22 residues = 0.136 nm per residue, the 20-25 residue window.
9. **Exam corner** (tone 'exam'): NEET Unit III (plasma membrane structure — the fluid-mosaic model is a direct NCERT line); IB/A-Level/AP Bio membrane structure; MCAT biological foundations.
10. **Quiz** (5 MCQs, key [0,1,3,1,4]) + **Exercises** (15, L1..L6 = 2/3/3/3/2/2, full Cengage steps-array solutions; >= 3 solutions carry small SVG figures — the monolayer-doubling sketch, the D-conversion ruler, the FRAP curve).

## FIGURE LAW (body >= 4, solution >= 3; every figure referenced by its prose)
Body F1-F4 above; solution figures inside exercise `figures` arrays or example `figures`. Vivid palette (copy the exemplar block verbatim, renamed c31/f31); SVG text PLAIN (no $, minus U+2212, ranges en dash, NO caret — powers as Unicode superscripts like 10⁻⁸); labels match prose terms; structure strokes >= 1.2.

## HYGIENE LAWS (the verifier scans for ALL)
- TeX in TS strings DOUBLE-BACKSLASHED; no lone backslash-letter; no raw dollar outside KaTeX.
- No retired hexes, NO blue/indigo; hard-coded hexes only.
- No `words` field; quiz explain >= 40 chars; solutions are steps arrays with terminal `answer`; derivation titles/step labels PLAIN; result math inside `$...$` short clauses.
- Terms >= 1, derivations >= 1, examples >= 2, formulas >= 1, tables >= 1; callout tones include definition + exam + warn + insight.
