import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 7 "The Solid State"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 24, 2026-12-19 — the 05:35 IST
 * fire; the eleven seats banked harness-green by RUN 23's open bank
 * (2026-12-18, the 23:35 IST fire), assembled byte-pass-through this run,
 * every helper family disjoint per the chapter contract; pin_check_fphys7.py
 * 106/106 green BEFORE any prose existed).
 *
 * The eleven seats: 7.1 'The Unit Cell Grammar' (7,423 words; the share census
 * corner 1/8 / edge 1/4 / face 1/2 / body 1, sc 1 / bcc 2 / fcc 4 atoms per
 * cell, the NN-distance factors sqrt(3)/2 = 0.866 and 1/sqrt(2) = 0.7071, the
 * CN census 6/8/12); 7.2 'The Cubic Arithmetic' (7,142 words; the packing
 * efficiencies pi/6 = 52.4%, pi*sqrt(3)/8 = 68.0%, pi/(3*sqrt2) = 74.05%, the
 * r/a relations 0.5 / 0.4330 / 0.3536, the alpha-Po 9.16 / Ca 1.53 / Ag 10.5
 * density registers and the Ni sc-hypothesis refutation 2.23 vs 8.90);
 * 7.3 'The Defect Census' (6,781 words; Schottky density DROPS, Frenkel
 * unchanged, AgBr shows both, the SrCl2-doped NaCl vacancy walk 1e-5 mole
 * fraction -> 6.02e18 per mol -> 2.23e17 per cm3); 7.4 'The Doping Preview'
 * (6,607 words; Si 5.0e22 cm-3, donor/acceptor groups 15/13, n-type/p-type,
 * Eg(Si) 1.1 eV vs Eg(Ge) 0.67 eV); 7.5 'Ionic Radii, Radius Ratio and
 * Nearest Neighbours' (6,280 words; the hole-ratio geometry 0.1547 / 0.2247 /
 * 0.4142 / 0.7320, the windows, NaCl 6:6 / CsCl 8:8 / ZnS 4:4, the
 * isoelectronic ladder N3- 171 -> Al3+ 50); 7.6 'The Crystal Systems and
 * Close Packing' (7,939 words; the seven systems + 14 Bravais = 3+2+4+2+1+1+1,
 * hcp 6 atoms/cell, PE 74.05%, c/a 1.633, ABC vs ABAB); 7.7 'F centres'
 * (8,061 words; the anion-vacancy colour centres, NaCl yellow / KCl violet,
 * the metal-excess and metal-deficiency censuses); 7.8 'Calculation of the
 * Density of a Metal' (6,331 words; d = zM/(a³·NA) priced on NaCl 2.165,
 * Nb 92.5, Al 27.2, Au 195.9, the 1.00-g unit-cell census 2.58e21);
 * 7.9 'Nanoscience and the Nanostructured Solids' (6,624 words; the SA/V
 * walk 6 -> 6e7 per cm, the surface-atom fractions 48.8 / 5.88 / 0.598%);
 * 7.10 'Ionic Solids, Ionic Radii and the Born-Haber Cycle' (7,805 words;
 * the NaCl Born-Haber closing -411.2 + 107.3 + 495.8 + 121.35 - 348.6 ->
 * 787.2 kJ mol-1, the 10-electron series, Madelung 1.7476, MgO 3795);
 * 7.11 'Polymorphism and Allotropy' (7,453 words; allotropy as elemental
 * polymorphism, the carbon/tin/iron censuses, quartz 1.897, 912/1394).
 *
 * Rasters: 11 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict pass at native resolution — 11/11 vision-clean
 * per the RUN 23 sweep; no text or math inside any raster, labels live in
 * the SVG/HTML/KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts elsewhere), the
 * TeX-escape law (doubled backslashes), amendment-16 numbering legibility
 * (labels >= 9.5 units, badges >= 10.5 dark-ink-on-light-disc), no-leak law
 * (the folded pool lines never named), the honesty law (every number pinned
 * or trivially derivable — pin_check_fphys7.py 106/106; quiz keys probed
 * free against the LIVE 985-key bank before seating).
 */

// Seat 7.1 · 'The Unit Cell Grammar' · helper family 7A (f7A / g7A / fphys7A / *7a)
// — names disjoint from every sibling seat's helpers (7.2 owns *7b … 7.11 owns *7k;
//   ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7A = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7A = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7a = (x: number, y: number, s: string, size = 13, color = f7A.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7a = (x1: number, y1: number, x2: number, y2: number, color = f7A.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7a = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7a = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7a = (x1: number, y1: number, x2: number, y2: number, color = f7A.ink, w = 1.8, dash = ''): string =>
  l7a(x1, y1, x2, y2, color, w, dash) + c7a(x2, y2, 3.5, color)
const d7a = (cx: number, cy: number, fill = f7A.orange, r = 4.5): string => c7a(cx, cy, r, fill)

/* Figure 1 geometry — the three cubic cells drawn to one scheme: each panel is a
 * cube wireframe (front square solid ink, back square teal, short connectors) with
 * the eight corner dots in green, plus the panel's extra position: a large amber
 * body dot for bcc, four orange face dots for fcc. Share badges (r = 13 discs,
 * amber/teal/orange rings, dark ink) sit clear of every dot; verdict lines and the
 * metals registers run under each cube; the share census closes in a teal box. */

/* Figure 2 geometry — the census ledger: a four-column table (position · cells
 * sharing it · share per cell · cubic-cell sites) with a mini-icon square per row
 * marking where the particle sits, separators between the four rows, and a teal
 * verdict box carrying the three sums sc = 1, bcc = 2, fcc = 4. */

/* Figure 3 geometry — the NN-distance triangle read: two cube panels; in each, the
 * relevant diagonal runs dashed orange (body diagonal for bcc, face diagonal for
 * fcc) and the solid amber arrow marks the half-diagonal touch line with the label
 * 0.866a / 0.7071a placed clear of the diagonal; a teal box banks all three cells'
 * nearest-neighbour distances. */

/* Figure 4 geometry — the lattice-versus-basis rehearsal: left panel, a 5 × 4 grid
 * of green points with one primitive square highlighted in amber and a 1/4 badge at
 * its corner; right panel, the same grid carrying a two-atom motif (pale disc plus
 * orange satellite) at every point; a teal box states lattice + basis = structure. */

/* Solution figure S1 geometry — the bcc atom-count walk: two ledger boxes (corner
 * share line, body share line) feeding a teal verdict box at z = 2. */

/* Solution figure S2 geometry — the coordination-number walk: three layer rows
 * (sc 4+1+1, bcc 4+4, fcc 6+3+3) feeding a teal verdict box at 6 · 8 · 12. */


// Seat 7.2 · 'The Cubic Arithmetic' · helper family 7B (f7B / g7B / fphys7B / *7b)
// — names disjoint from every sibling seat's helpers (7.1 owns *7a … 7.11 owns *7k;
//   ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7B = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7B = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7b = (x: number, y: number, s: string, size = 13, color = f7B.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const t7bw = (x: number, y: number, s: string, size = 13, color = f7B.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g7B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7b = (x1: number, y1: number, x2: number, y2: number, color = f7B.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7b = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7b = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7b = (x1: number, y1: number, x2: number, y2: number, color = f7B.ink, w = 1.8, dash = ''): string =>
  l7b(x1, y1, x2, y2, color, w, dash) + c7b(x2, y2, 3.5, color)
const d7b = (cx: number, cy: number, fill = f7B.orange, r = 4.5): string => c7b(cx, cy, r, fill)

/* Figure 1 geometry — the efficiency ladder as three vertical bars on one baseline:
 * bar heights scale 74.05% to 230 px (sc 162.5, bcc 211.1, fcc 230), mid-green /
 * teal / amber fills, value labels ('52.36% ≈ 52.4' and kin) seated above each bar
 * clear of the grid, census sub-labels under the baseline, gridlines at 25 / 50 / 75
 * with left-edge tick text, and a teal verdict line under the panel. */

/* Figure 2 geometry — the radius relations as three panels: a simple-cubic face
 * square with the edge highlighted and halved; a bcc cube wireframe with the body
 * diagonal dashed and its corner-to-centre half solid; an fcc face square with the
 * face diagonal dashed and its corner-to-face-centre half solid. Each panel carries
 * a pill chip whose width is computed from its label (r = a/2 = 0.500a, r = √3a/4 =
 * 0.4330a, r = a/(2√2) = 0.3536a) and a one-line verdict; a teal box banks the row. */

/* Figure 3 geometry — the alpha-polonium density walk as a five-row ledger (edge in
 * pm, pm-to-cm conversion, cubed volume, one-atom mass over N_A, the quotient) with
 * a vertical amber arrow down the left margin and a teal verdict box adding r = a/2
 * = 168 pm read off the same edge. */

/* Figure 4 geometry — the void-fraction map: three horizontal bars of equal length,
 * the filled fraction in solid green with its label inside-left and the empty
 * remainder in the pale panel fill with its label at the right end — 47.6 / 32.0 /
 * 26.0 percent — closed by a teal verdict line on the hole census ahead. */


// Seat 7.3 · 'The Defect Census' · helper family C (f7C / g7C / fphys7C / *7c)
// — names disjoint from every sibling seat's helpers (A owns fphys7A/t7a…,
//   B owns fphys7B/t7b…, D–K own the rest), per the chapter contract.

const f7C = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7C = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7c = (x: number, y: number, s: string, size = 13, color = f7C.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7c = (x1: number, y1: number, x2: number, y2: number, color = f7C.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7c = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7c = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7c = (x1: number, y1: number, x2: number, y2: number, color = f7C.ink, w = 1.8, dash = ''): string =>
  l7c(x1, y1, x2, y2, color, w, dash) + c7c(x2, y2, 3.5, color)
const d7c = (cx: number, cy: number, fill = f7C.orange): string => c7c(cx, cy, 4.5, fill)

/* Figure 1 geometry — the Schottky pair anatomy: a 4 x 6 ionic patch (teal
 * anions r14, amber cations r9) with ONE cation vacancy and ONE anion vacancy
 * ringed red and labelled clear of every disc; the ledger panel on the right
 * carries the four rows (mass / volume / neutrality / stoichiometry) and the
 * density verdict sits in the bottom bar. */

/* Figure 2 geometry — the Frenkel anatomy: the same patch with one cation
 * vacancy and the small cation redrawn at the interstitial gap (190, 240),
 * an orange move-arrow between them, a three-item legend under the patch,
 * the ledger panel (density unchanged verdict), and the bottom bar. */

/* Figure 3 geometry — the SrCl2 charge-balance ledger: four numbered badge
 * rows (disc r12, number 12.5 dark on paper, amber ring), a five-chip site
 * strip (Na+ / Na+ / Sr2+ / vacant / Na+, pill widths from label lengths),
 * then the dose-to-census result box and the count-equals-dopant footnote. */

/* Figure 4 geometry — the defect decision tree: root question box, two
 * branch boxes (stoichiometric / non-stoichiometric), two leaf boxes each
 * with a labelled chip (Schottky / Frenkel / metal excess / metal
 * deficiency) and three census lines, closing on the AgBr both-defect bar. */

/* Solution figure S1 geometry — the vacancy census walk: two step boxes
 * (fraction, then count-per-mol) chained down to the molar-volume and
 * per-cm3 division, verdict bar at 2.23×10¹⁷ per cm³, footnote on the
 * one-ion-one-vacancy law. */

/* Solution figure S2 geometry — the density-drop walk: pair-census box,
 * Schottky-count box (2.2×10⁷), the law box (relative drop = fraction),
 * and the conductance verdict bar. */


// Seat 7.4 · 'The Doping Preview' · helper family 7D (f7D / g7D / fphys7D / *7d)
// — names disjoint from every sibling seat's helpers (7.1 owns *7a … 7.11 owns *7k;
//   ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7D = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7D = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7d = (x: number, y: number, s: string, size = 13, color = f7D.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7d = (x1: number, y1: number, x2: number, y2: number, color = f7D.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7d = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7d = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7d = (x1: number, y1: number, x2: number, y2: number, color = f7D.ink, w = 1.8, dash = ''): string =>
  l7d(x1, y1, x2, y2, color, w, dash) + c7d(x2, y2, 3.5, color)
const d7d = (cx: number, cy: number, fill = f7D.orange, r = 4.5): string => c7d(cx, cy, r, fill)

/* Figure 1 geometry — the band-gap ladder drawn as two horizontal bars to one
 * scale (Ge 0.67 eV short, Si 1.1 eV long) with value pills at each bar's end,
 * a teal verdict box banking both registers, and beneath it a two-band mini
 * diagram (conduction band over the valence bond sea) with the gap arrow and
 * the two dopant-level notes set clear of every box. */

/* Figure 2 geometry — the n-type anatomy: left panel, a 2-D silicon net with a
 * central amber P disc, four Si neighbours on satisfied bonds (bond dots mark
 * the shared pairs), the fifth electron in a loose ring and its hop arrow into
 * an open conduction circle; right panel, the energy view — conduction band box,
 * dashed donor level just beneath it, electron on the level, valence band box;
 * teal verdict box closes at n-type. */

/* Figure 3 geometry — the p-type anatomy, the mirror: left panel, central orange
 * B disc with three satisfied bonds and the fourth drawn dashed to an empty seat
 * (the hole ring seated on the shortfall, a hop arrow from a neighbour bond);
 * right panel, acceptor level just over the valence band, the hop arrow up, the
 * hole riding the bond sea; teal verdict box closes at p-type. */

/* Figure 4 geometry — the doping census as a four-step vertical chain: weigh the
 * host (2.33 g), count it (5.0×10²²), apply the recipe (× 10⁻⁶), read the donors
 * (5.0×10¹⁶), each step a labelled box with a note line, down-arrows between,
 * and a teal verdict box restating one-per-million. */

/* Solution figure S1 geometry — the silicon atom-count walk: three ledger boxes
 * (weigh 2.33 g, convert 0.0829 mol, multiply 5.0×10²²) feeding a teal verdict box. */

/* Solution figure S2 geometry — the donor-concentration walk: three ledger boxes
 * (host census 5.0×10²², recipe × 10⁻⁶, donors 5.0×10¹⁶) feeding a teal verdict box. */


// Seat 7.5 · 'Ionic Radii, Radius Ratio and Nearest Neighbours' · helper family E
// (f7E / g7E / fphys7E / t7e l7e b7e c7e a7e d7e) — names disjoint from every
// sibling seat's helpers, per the chapter contract (ch.6 used fpA..fpG/pa..pg).

const f7E = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7E = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7E = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7e = (x: number, y: number, s: string, size = 12.5, color = f7E.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7E}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7e = (x1: number, y1: number, x2: number, y2: number, color = f7E.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7e = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7e = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7e = (x1: number, y1: number, x2: number, y2: number, color = f7E.ink, w = 1.8, dash = ''): string =>
  l7e(x1, y1, x2, y2, color, w, dash) + c7e(x2, y2, 3.5, color)
const d7e = (cx: number, cy: number, fill = f7E.orange): string => c7e(cx, cy, 4.5, fill)
// seat-E extras: circled badges (dark ink on a light disc, ring carries the colour)
// and label chips with the pill width computed from the label — amendment-16 legibility.
const e7eBadge = (cx: number, cy: number, label: string, ring = f7E.teal): string =>
  c7e(cx, cy, 12, f7E.white, ring, 2.5) + t7e(cx, cy + 4.5, label, 12.5, f7E.ink, 'middle', '700')
const e7eChip = (x: number, y: number, label: string, fill = f7E.panel, stroke = f7E.teal, ink = f7E.ink): string => {
  const w = Math.round(label.length * 6.4 + 18)
  return b7e(x, y, w, 20, fill, stroke, 10) + t7e(x + w / 2, y + 14, label, 10, ink, 'middle', '700')
}

/* Figure 1 geometry — the hole-ratio ladder: a vertical ratio axis with four
 * rungs seated by badge (CN 3, 4, 6, 8), each carrying its hole name and its
 * exact floor (2/√3 − 1 = 0.1547, √(3/2) − 1 = 0.2247, √2 − 1 = 0.4142,
 * √3 − 1 = 0.7320), and the three coordination windows sitting as chips in the
 * gaps between rungs; one verdict box closes the ladder. */

/* Figure 2 geometry — the three census reads as three side-by-side panels:
 * NaCl (3×3 anion grid with 4 small cations in the inner gaps, chip 95÷181 =
 * 0.525), CsCl (4 corner anions + body-centre cation with dashed 8-touch
 * spokes, chip 169÷181 = 0.934), ZnS (a tetrahedron of 4 anions + centre
 * cation, chip 74÷184 = 0.402); each panel ends in its coordination verdict,
 * one shared verdict box under all three. */

/* Figure 3 geometry — the void census map: one left box (N close-packed
 * anions) feeding two arrows to N octahedral (one per anion) and 2N
 * tetrahedral (two per anion) boxes, a chip row of occupancy registers
 * (NaCl all octa, ZnS half tetra, Li₂O all tetra), and the per-fcc-cell
 * count (4 octa + 8 tetra) as the closing note. */

/* Figure 4 geometry — the isoelectronic shrink walk: six radius bars
 * (171, 140, 136, 95, 65, 50 pm) over one baseline for N³⁻ O²⁻ F⁻ Na⁺ Mg²⁺
 * Al³⁺, each bar topped by its Z badge (7, 8, 9, 11, 12, 13) and value,
 * one rising-Z arrow underneath sealing the monotone 171 → 50 read. */

/* Solution figure S1 geometry — the anion-floor walk: given box → floor
 * equation box → verdict box (100 ÷ 0.4142 = 241.4 pm), one trust note under. */

/* Solution figure S2 geometry — the window-classification walk: three ledger
 * rows (ratio chip → window chip → verdict box) for 0.39, 0.55, 0.86, one
 * honesty note about edge-hugging candidates underneath. */


// Seat 7.6 · 'The Crystal Systems and Close Packing: fcc, bcc and hcp' · helper family 7F
// (f7F / g7F / fphys7F / *7f) — names disjoint from every sibling seat's helpers
// (7.1 owns *7a … 7.11 owns *7k; ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7F = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7F = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7f = (x: number, y: number, s: string, size = 13, color = f7F.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const t7fw = (x: number, y: number, s: string, size = 13, color = f7F.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g7F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7f = (x1: number, y1: number, x2: number, y2: number, color = f7F.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7f = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7f = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7f = (x1: number, y1: number, x2: number, y2: number, color = f7F.ink, w = 1.8, dash = ''): string =>
  l7f(x1, y1, x2, y2, color, w, dash) + c7f(x2, y2, 3.5, color)
const d7f = (cx: number, cy: number, fill = f7F.orange, r = 4.5): string => c7f(cx, cy, r, fill)
const pgF = (pts: string, fill = 'none', stroke = f7F.ink, sw = 1.8, dash = ''): string =>
  `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/* Figure 1 geometry — the seven-systems table-map: seven rows, each carrying a small
 * cell glyph (box, tall box, wide box, leaning box, hexagon, skewed rhomb, fully skewed
 * box), the system name, its axis relations, its angle constraints and its Bravais
 * contribution; a teal verdict box closes the census at seven systems, fourteen lattices. */

/* Figure 2 geometry — the 14-Bravais grid: seven columns (one per system), each with a
 * count badge and stacked letter chips for the centring choices that survive as distinct
 * lattices; separators between columns; a teal verdict box banks 3+2+4+2+1+1+1 = 14. */

/* Figure 3 geometry — the stacking verdict: two panels of four drawn layers of spheres;
 * left runs A·B·A·B (green/amber alternation), right runs A·B·C·A (green/amber/teal then
 * green); captions name the sequence, and a shared teal box banks CN twelve + 74.05%. */

/* Figure 4 geometry — the hcp hexagonal prism: dashed top hexagon, solid bottom hexagon,
 * six vertical edges, twelve corner atoms (green, 1/6 badge), two face-centre atoms
 * (orange, 1/2 badge), three mid-layer body atoms (amber, 1 badge); c and a labelled;
 * a right-hand ledger column sums 12 × 1/6 + 2 × 1/2 + 3 to six and banks c/a 1.633. */

/* Solution figure S1 geometry — the fourteen-lattice walk: seven count discs with system
 * labels and centring letters underneath, then a teal verdict box at 3+2+4+2+1+1+1 = 14. */

/* Solution figure S2 geometry — the hcp packing walk: two ledger boxes (spheres 25.13 r³,
 * cell 33.94 r³) feeding a 74.05% efficiency bar and a teal verdict box. */


// Seat 7.7 · 'F centres' · helper family G (f7G / g7G / fphys7G / *7g)
// — names disjoint from every sibling seat's helpers (A–F, H–K own their own
//   families; ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7G = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7G = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7G = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7g = (x: number, y: number, s: string, size = 13, color = f7G.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7G}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const t7gw = (x: number, y: number, s: string, size = 13, color = f7G.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g7G}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7g = (x1: number, y1: number, x2: number, y2: number, color = f7G.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7g = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7g = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7g = (x1: number, y1: number, x2: number, y2: number, color = f7G.ink, w = 1.8, dash = ''): string =>
  l7g(x1, y1, x2, y2, color, w, dash) + c7g(x2, y2, 3.5, color)
const d7g = (cx: number, cy: number, fill = f7G.orange): string => c7g(cx, cy, 4.5, fill)

/* Figure 1 geometry — the F-centre anatomy: a 5x4 checker of Na⁺ (amber) and
 * Cl⁻ (teal) discs with one chloride site left empty (dashed ring) and a red
 * trapped electron inside it; a census panel on the right books the vacancy
 * +1 against the electron −1; a colour arrow runs to a yellow chip. */

/* Figure 2 geometry — the colour census strip: two equal panels (NaCl in
 * sodium vapour, KCl in potassium vapour), each a mini lattice icon over a
 * treatment arrow and a colour chip — the yellow chip filled with the house
 * yellow, the violet chip outlined (the house palette carries no violet) with
 * the label naming the hue. */

/* Figure 3 geometry — the ZnO heating walk: three badged stations (cold white
 * stoichiometric ZnO → hot Zn-excess lattice with interstitial Zn²⁺ and two
 * trapped electrons → yellow chip), O₂ escaping over the first arrow, and a
 * dashed return loop underneath marking the re-oxidation on cooling. */

/* Figure 4 geometry — the non-stoichiometric mirror: metal-excess panel (two
 * routes: F-centre anion vacancy; ZnO interstitial) against metal-deficiency
 * panel (FeO cation vacancies, Fe²⁺/Fe³⁺ mixed valence), a centre chip naming
 * the family, verdict rows under each panel. */

/* Solution figure S1 geometry — the paramagnetism read: the vacancy icon with
 * a spin-arrow electron feeding a magnetic census box (paired vs unpaired,
 * 2.23×10¹⁵ spins per cm³, the ESR probe line). */

/* Solution figure S2 geometry — the colour-absorption walk: white light pill
 * → beam into a lattice icon with an F centre → mini level diagram (ground
 * and excited levels inside the gap, the visible photon arrow) → transmitted
 * yellow chip. */


// Seat 7.8 · 'Calculation of the Density of a Metal by Using Unit Cell Dimensions'
// · helper family H (f7H / g7H / fphys7H / *7h) — names disjoint from every
//   sibling seat's helpers (A–G own f7A..f7G, I–K own f7I..f7K), per the chapter
//   contract. Pin engine: scripts/pin_check_fphys7.py section 7.8 (E1–E8).

const f7H = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7H = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7H = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7h = (x: number, y: number, s: string, size = 13, color = f7H.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7H}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7h = (x1: number, y1: number, x2: number, y2: number, color = f7H.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7h = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7h = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7h = (x1: number, y1: number, x2: number, y2: number, color = f7H.ink, w = 1.8, dash = ''): string =>
  l7h(x1, y1, x2, y2, color, w, dash) + c7h(x2, y2, 3.5, color)
const d7h = (cx: number, cy: number, fill = f7H.orange): string => c7h(cx, cy, 4.5, fill)

/* Figure 1 geometry — the master-formula anatomy: three input cards on the left
 * (z counted, M from the periodic table, a in picometres, each with a numbered
 * disc badge), the fraction d = z × M over a³ × NA in the centre with its
 * verdict line, the pm→cm unit ladder worked once on the right (564 pm →
 * 5.64×10⁻⁸ cm → a³ = 1.794×10⁻²² cm³), and three rearrangement pills along
 * the foot (M, a, z in reverse). Labels never cross card borders. */

/* Figure 2 geometry — the NaCl walk as four numbered stations in a 2×2 grid
 * (edge→cm, cube→volume, z·M÷NA→mass, mass÷volume→density), arrows along the
 * station order, a verdict band carrying d = 2.165 g cm⁻³ with the measured
 * band note, and an OpenStax-metals footer strip. */

/* Figure 3 geometry — the reverse-M walk as three horizontal bars on one scale
 * (1.85 px per g mol⁻¹): Nb 92.5 teal (171 px), Al 27.2 mid (50 px), Au 195.9
 * amber (362 px), each bar labelled at its end with its honest-rounding note
 * beneath, and a bottom band seating the three verdicts. */

/* Figure 4 geometry — the census of 1.00 g NaCl as a four-station funnel
 * (weigh → ÷58.44 → ×6.022×10²³ → ÷4) down the left, a drawn rock-salt cube
 * panel on the right explaining the ÷4, and a verdict band with the two census
 * numbers 1.03×10²² and 2.58×10²¹. */

/* Solution figure S1 geometry — the Ca edge back-computation walk: input strip,
 * the a³ = zM ÷ (d × NA) division box (160.312 ÷ 9.214×10²³ → 1.740×10⁻²² cm³),
 * the cube-root verdict chip at 558.6 pm, and the register-agreement band. */

/* Solution figure S2 geometry — the Ag edge back-computation walk: input strip,
 * the division box (431.472 ÷ 6.323×10²⁴ → 6.823×10⁻²³ cm³), the cube-root
 * verdict chip at 409.5 pm, and the register/radius cross-check band. */


// Seat 7.9 · 'Nanoscience and the Nanostructured Solids' · helper family 7I (f7I / g7I / fphys7I / *7i)
// — names disjoint from every sibling seat's helpers (7.1 owns *7a … 7.8 owns *7h, 7.10 owns *7j,
//   7.11 owns *7k; ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7I = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7I = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7I = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7i = (x: number, y: number, s: string, size = 13, color = f7I.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7I}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7i = (x1: number, y1: number, x2: number, y2: number, color = f7I.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7i = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7i = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7i = (x1: number, y1: number, x2: number, y2: number, color = f7I.ink, w = 1.8, dash = ''): string =>
  l7i(x1, y1, x2, y2, color, w, dash) + c7i(x2, y2, 3.5, color)
const d7i = (cx: number, cy: number, fill = f7I.orange, r = 4.5): string => c7i(cx, cy, r, fill)

/* Figure 1 geometry — the scale ladder: one horizontal log axis from 0.1 nm to 10 μm with
 * four rung dots (atom 0.1 nm, protein ~5 nm, virus ~100 nm, cell ~10 μm), a cream band
 * shading the nano regime below 100 nm, minor ticks at 1 nm and 10 nm, and a teal verdict
 * box banking the ruler conversions (1 nm = 10⁻⁹ m = 10 Å; atom diameter 0.1–0.2 nm). */

/* Figure 2 geometry — the SA/V collapse: four horizontal log-scaled bars for the 1 cm,
 * 1 mm, 1 μm and 1 nm cube rungs (6 · 60 · 6×10⁴ · 6×10⁷ per cm), value labels seated at
 * each bar's right end, an amber span arrow carrying the ×10⁷ gain, and a teal verdict
 * box restating the law: divide the edge by ten, multiply the ratio by ten. */

/* Figure 3 geometry — the surface-fraction curve: a log-n axis from 10 to 1000 atoms to
 * an edge against the surface-atom fraction, gridlines each ten per cent, the three census
 * rungs drawn as circled badges (48.8% · 5.88% · 0.598%) joined by a dashed orange glide,
 * and a one-line verdict counting the atoms under each badge. */

/* Figure 4 geometry — the gold-sol colour panel: a yellow slab for bulk gold, a ruby-red
 * vial for the nano sol, an amber arrow between them carrying 'atoms unchanged, scale
 * changed', a cream note box for the deep-purple intermediate vial of the photograph, and
 * a teal verdict box framing the plasmon honestly and qualitatively. */

/* Solution figure S1 geometry — the SA/V walk: two ledger boxes (the 1 cm cube at 6 per
 * cm; the 1 nm cube converted to 10⁻⁷ cm, area 6×10⁻¹⁴ cm², volume 10⁻²¹ cm³) feeding a
 * teal verdict box at 6×10⁷ per cm, ten million times the macroscopic rung. */

/* Solution figure S2 geometry — the n = 10 surface-fraction walk: three ledger boxes
 * (total 10³ = 1000; core (n−2)³ = 8³ = 512; surface 1000 − 512 = 488) feeding a teal
 * verdict box at 488/1000 = 48.8%, the benchmark of the nano census. */


// Seat 7.10 · 'Ionic Solids, Ionic Radii and the Born-Haber Cycle' · helper family 7J
// (f7J / g7J / fphys7J / *7j) — names disjoint from every sibling seat's helpers
// (7.1 owns *7a … 7.9 owns *7i, 7.11 owns *7k; ch.6 used fpA–fpG / pa–pg / fphysA–G),
// per the chapter contract.

const f7J = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7J = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7J = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7j = (x: number, y: number, s: string, size = 13, color = f7J.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7J}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const t7jw = (x: number, y: number, s: string, size = 13, color = f7J.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g7J}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7j = (x1: number, y1: number, x2: number, y2: number, color = f7J.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7j = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7j = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7j = (x1: number, y1: number, x2: number, y2: number, color = f7J.ink, w = 1.8, dash = ''): string =>
  l7j(x1, y1, x2, y2, color, w, dash) + c7j(x2, y2, 3.5, color)
const d7j = (cx: number, cy: number, fill = f7J.orange, r = 4.5): string => c7j(cx, cy, r, fill)

/* Figure 1 geometry — the Born-Haber cycle drawn as five numbered stairs: a left
 * rail of four state boxes climbing by three endothermic arrows (sublimation,
 * half-dissociation, ionisation, each with an amber badge disc and its signed
 * census value), a teal arrow across to the gaseous-ion ledge for the electron
 * gain, and one thick orange closing arrow down to the solid, labelled with the
 * U(form) value; the green measured formation arrow runs along the floor, and a
 * teal verdict box banks both sign conventions and the register's rounding note. */

/* Figure 2 geometry — the ionic-radius swap on one scale: two panels, each with
 * two circles drawn in proportion (Na 186 pm mid-green against Na+ 95 pm pale
 * amber; Cl ~99 pm pale teal against Cl- 181 pm amber panel), an arrow between
 * the pair, signed pm labels under each disc, and a teal verdict box reading the
 * 0.525 ratio into lesson 7.5's octahedral window. */

/* Figure 3 geometry — the isoelectronic ladder: six bars at one scale for the
 * 10-electron species (cations in warm inks, anions in teals/green), heights in
 * proportion to 50/65/95/136/140/171, value labels above each bar, species and
 * nuclear-charge lines below, a dashed fall arrow along the top, and a teal
 * verdict box reciting the monotone census. */

/* Figure 4 geometry — the lattice-enthalpy scale: two bars on one baseline
 * (NaCl 787.2 mid-green, MgO ~3795 tall orange with white value labels), an
 * amber multiplier arrow between their tops, per-salt separation lines beneath,
 * and a teal verdict box attributing the jump to the charge product with the
 * geometry factor held near-constant. */

/* Solution figure S1 geometry — the closing walk ledger: four white boxes, one
 * per measured census stair with sign and bookkeeping note, feeding a teal
 * verdict box that quotes U(form) = −787.2 and the break-up enthalpy +787.2. */

/* Solution figure S2 geometry — the Madelung preview panel: the Coulomb scaling
 * line, the geometry factor A = 1.7476, one box per salt's charges and separa-
 * tion, and a teal verdict box comparing the crude ratio ~5.4 with the observed
 * ~4.8. */


// Seat 7.11 · 'Polymorphism and Allotropy' · helper family 7K (f7K / g7K / fphys7K / *7k)
// — names disjoint from every sibling seat's helpers (7.1 owns *7a … 7.10 owns *7j;
//   ch.6 used fpA–fpG / pa–pg / fphysA–G), per the chapter contract.

const f7K = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g7K = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys7K = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t7k = (x: number, y: number, s: string, size = 13, color = f7K.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g7K}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l7k = (x1: number, y1: number, x2: number, y2: number, color = f7K.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b7k = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c7k = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a7k = (x1: number, y1: number, x2: number, y2: number, color = f7K.ink, w = 1.8, dash = ''): string =>
  l7k(x1, y1, x2, y2, color, w, dash) + c7k(x2, y2, 3.5, color)
const d7k = (cx: number, cy: number, fill = f7K.orange, r = 4.5): string => c7k(cx, cy, r, fill)

/* Figure 1 geometry — the allotrope mirror: left panel, graphite drawn as four flat
 * sheet rows of carbon dots connected along the row, with slide arrows between sheets
 * and the two property notes (sheets slide, electrons delocalised); right panel, the
 * sp³ network read — one orange central atom bonded to four green neighbours in the
 * tetrahedral cross, second-shell faint dots beyond; a teal verdict box banks the
 * stability ledger (graphite 0, diamond +1.897 kJ mol⁻¹) under both panels. */

/* Figure 2 geometry — the iron ladder: a vertical temperature axis on the left with
 * the two pinned boundary ticks (912 °C and 1394 °C, dashed guides), three stacked
 * bands to its right (δ bcc above 1394, γ fcc between 912–1394, α bcc below 912),
 * a notes card on the right carrying the coordination counts and the steel connection,
 * and a teal verdict strip reciting the whole ladder along the bottom. */

/* Figure 3 geometry — the sulfur transition walk: an amber banner naming the transition
 * temperature 95.6 °C; two side-by-side panels, each drawing two S₈ rings as circle
 * outlines with eight seat dots (left rings regular, right rings tilted 22.5°), each
 * panel labelled with its crystal class and crystal habit; a teal verdict box carries
 * the both-rings point and the honest measured-temperature line. */

/* Figure 4 geometry — the polymorph census map: four substance cards — CaCO₃ with three
 * polymorph chips (calcite, aragonite, vaterite) and the compound verdict, ZnS with two
 * chips (sphalerite cubic, wurtzite hexagonal) and the 4:4 cross-reference, tin with two
 * allotrope chips at 13.2 °C, carbon with four allotrope chips; a teal verdict box
 * states the one law: elements give allotropy, compounds give polymorphism. */

/* Solution figure S1 geometry — the diamond stability walk: three ledger boxes (the
 * graphite reference line at 0, the diamond entry at +1.897 kJ mol⁻¹, the persistence
 * verdict) joined by a red descent arrow, with a footer reciting the walk's order. */

/* Solution figure S2 geometry — the classification walk: a top question box (one
 * composition?), two branch boxes (single element → allotropy with the element census;
 * compound → polymorphism proper with CaCO₃ and ZnS), numbered badges on each box, and
 * a teal verdict box stating the shared law and the full polymorph census. */

export const lessonFphys701: Lesson = {
  id: 'pchem-unit-cell-grammar',
  number: '7.1',
  title: 'The Unit Cell Grammar',
  concepts: ['crystal lattice and basis (motif)', 'the unit cell: primitive versus centred', 'the contribution census: corner 1/8, edge 1/4, face 1/2, body 1', 'atoms per unit cell: sc 1, bcc 2, fcc 4', 'nearest-neighbour distance factors: a, 0.866a, 0.7071a', 'coordination numbers: six, eight, twelve', 'lattice translation and long-range order', 'the census as the gateway to density and packing arithmetic'],
  objectives: [
    'Define the crystal grammar — lattice, basis and crystal structure — and separate the geometry of the repeating points from the chemistry of what sits on them, using translation as the test of true periodicity.',
    'Run the contribution census: price every position class (corner 1/8, edge 1/4, face 1/2, body 1) by counting the cells that meet there, and count the sc, bcc and fcc cells as 1, 2 and 4 atoms per cell.',
    'Derive the nearest-neighbour distance factors from Pythagoras — a for simple cubic, 0.866a for bcc along the body diagonal, 0.7071a for fcc along the face diagonal — and use them to price touch lines from cell edges.',
    'Count coordination numbers layer by layer — six for sc, eight for bcc, twelve for fcc and close packing — and connect the counts to packing efficiency and to property trends across the metals.',
    'Distinguish primitive from centred cells in two and three dimensions, and defend why the census must land on whole atoms — the integer check that audits every count before it is quoted.',
  ],
  prerequisites: ['pchem-catalysis-registers', 'pchem-enthalpy-ledger'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'The Lattice and the Basis' },
    { kind: 'para', text: 'Solids divide into two great families, and the difference is audible in the kitchen. Drop a glass and it shatters along flat, obedient planes; stretch a plastic film and it tears anywhere at all. The glass is crystalline: its particles sit at regularly repeating positions, and the regularity is why it breaks along clean faces. The plastic is amorphous: its order fades after a few particle diameters, and there are no planes left to obey. This chapter is about the crystals — the metals, the salts, the minerals — and its first task is the one every later task stands on: to state the rules by which a crystal repeats itself. Think of the salt crystal in the photograph below, held upright in laboratory tweezers: it grew naturally as a near-perfect cube, and its flat faces and square edges are not an accident of carving but the outward signature of an inward discipline. A crystal is a three-dimensional pattern built from one small unit repeated by pure translation, the way a sentence can be built from one word repeated by a rule. The grammar of that repetition has three parts of speech. The LATTICE is the abstract skeleton: an infinite array of points in space, each point surrounded identically, with no matter attached — pure geometry. The BASIS, older books say the motif, is the chemistry: the atom or group of atoms seated at every lattice point. The CRYSTAL STRUCTURE is the compound of the two: lattice plus basis, points plus occupants, geometry plus matter. For the salt in the photograph the basis is one sodium ion and one chloride ion — Na⁺ and Cl⁻ — and the lattice underneath is face-centred cubic, a claim this lesson will earn by counting rather than assert by name.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-1-lattice.webp', alt: 'A single cube-shaped halite salt crystal held delicately by steel laboratory tweezers against a dark laboratory bench, its sharp crystal faces catching cool light', caption: 'halite grows as a perfect cube because its lattice repeats one two-ion motif in every direction — the grammar of this lesson made visible at the scale of the hand.' },
    { kind: 'para', text: 'The lattice-basis split is the most useful abstraction in solid-state chemistry because it separates two questions that are easy to tangle: WHERE does the pattern repeat, and WHAT repeats there? The lattice answers the first question with geometry alone — identical points, identical surroundings, repeat distances measured in the abstract. The basis answers the second with chemistry: copper carries a single copper atom at every point of its lattice, rock salt carries an Na⁺Cl⁻ ion pair at every point of the very same face-centred lattice, and diamond carries a two-carbon motif at every point of a lattice shaped like the salt one. Same skeleton, different occupants, utterly different materials — a metal that conducts, a ceramic that shatters, a covalent crystal that scratches glass. The deepest property of the lattice is TRANSLATION: pick up the entire crystal, slide it by one repeat distance along any lattice direction, and the moved crystal lands exactly on itself, every atom where a neighbour used to be, every bond reproduced. No finite molecule can do this; only a periodic array can, and real crystals are periodic enough that the idealisation bites. The photograph makes the abstraction visible: the flat faces of the halite cube are lattice planes exposed at the surface, and the crystal cleaves along those planes because they are the directions in which the grammar is strongest. Hold the cube and you are holding a translation, repeated so many times that the repeats are visible at the scale of your hand.' },
    { kind: 'para', text: 'The UNIT CELL is the smallest box of lattice that still reproduces the whole crystal when stacked by translation alone — the repeating brick of the structure. The choice is not unique: a wallpaper pattern can be tiled by squares, by parallelograms or by hexagons, and a crystal the same way. Convention picks the cell whose corners carry lattice points and whose edges run along the shortest repeat distances, because such a cell makes the arithmetic easiest. A cell that contains exactly one lattice point’s worth of occupancy is called PRIMITIVE; a cell that carries extra points inside or on its faces is called CENTRED, and it tiles the same crystal less economically but often displays its symmetry more clearly. The distinction is bookkeeping, not physics: the crystal does not change when you change the cell — only the accounting does. In two dimensions the grammar is easiest to see, so the next section rehearses it there before the third dimension doubles the shares. In three dimensions the cell becomes a parallelepiped fixed by three edge lengths a, b and c and the angles between them; the cubic family — all edges equal, every angle ninety degrees — is the family this chapter works in: simple cubic with points only at corners, body-centred with one extra point at the centre of the cube, face-centred with extra points at the centre of each of the six faces. Seven crystal systems and fourteen distinct lattices exist in all; a later lesson in this chapter walks that census, and this one builds the counting tools it will assume.' },
    { kind: 'callout', tone: 'insight', title: 'One grammar, every solid', text: 'The lattice-basis split is what makes the coming census universal. The counting rules of the next sections depend only on WHERE a particle sits — corner, edge, face or interior — never on WHAT the particle is: atom, ion or molecule all price out by the same shares. Copper, rock salt and diamond ride different bases on near-identical lattices, and one share arithmetic counts all three. That is why this lesson speaks of particles rather than atoms wherever the census runs: the grammar is the shared property of all crystalline order, and the chemistry of each material re-enters only through the basis. Learn the shares once and you have learned the counting for the metals, the salts and the molecular crystals alike — the census is the one instrument the whole solid-state chapter passes around.' },
    { kind: 'heading', text: 'The Unit Cell in Two Dimensions' },
    { kind: 'para', text: 'Count in two dimensions first, where every share can be drawn. Lay out the square lattice: points spaced equally along two perpendicular directions, like orchard trees seen from above. The obvious unit cell is the square joining four neighbouring points. How many lattice points does that square own? It has four corners, but none of them is exclusively its own: at each corner, exactly four equal squares meet, and the corner point sits on the boundary of all four. Fair division gives each square one-quarter of each corner point — the share census in miniature — so the square cell contains 4 × (1/4) = 1 lattice point. One point per cell is precisely what primitive means, and if the basis is a single atom, the cell carries a single atom. Notice what the census really counts: not the dots drawn inside the box, but the box’s legal share of every dot it touches. A careless glance at the square sees four dots and answers four; the census sees four shares of one-quarter each and answers one. That glance-versus-ledger gap is the single most examined idea in the whole unit-cell business, and the three-dimensional census of the next section is nothing but this paragraph with one more axis and three new position classes. Practise the two-dimensional walk until it is reflex — the cube will then feel familiar on first meeting.' },
    { kind: 'para', text: 'The two panels in the figure below separate the two halves of the grammar. On the left, the lattice alone: bare points on the square grid, with one primitive cell highlighted in amber. Its four corners carry the 1/4 shares just derived, and the verdict line beneath the grid reads the census aloud: 4 × (1/4) = 1 lattice point per cell — a primitive cell on a primitive lattice. On the right, the same grid dressed with a basis: at every lattice point sits an identical motif, drawn as a pale disc with a small satellite atom, and the motif is the same at every point without exception. Neither panel is the crystal by itself. Points without occupants are geometry; occupants without point discipline are just a heap. The crystal structure is the two panels overlaid — lattice plus basis — and the unit cell of the combined object is the square cell carrying its motif. One more choice deserves a word: the same square lattice could also be tiled by a double-width rectangle holding two points, or by a 2 × 2 square holding four. Those larger cells are legal — they tile the pattern perfectly — but they are non-primitive, carrying more than one point each. Density arithmetic wants atoms per smallest volume, so this chapter quotes primitive counts wherever it can; the centred cubic cells arriving next are the one deliberate exception, kept because their symmetry reads clearly.' },
    { kind: 'figure', caption: 'lattice versus basis in the two-dimensional rehearsal: left, the abstract point lattice with one primitive square highlighted — 4 corner points × 1/4 = 1 lattice point per cell; right, the same lattice carrying an identical two-atom motif at every point, turning scaffolding into structure.', svg: fphys7A(680, 390, 'Lattice versus basis: a square point lattice with one primitive cell highlighted, and the same lattice carrying an identical two atom motif at every point', [
      t7a(340, 24, 'lattice versus basis — the 2-D square rehearsal', 15, f7A.ink, 'middle', '700'),
      b7a(28, 44, 312, 252, f7A.white, f7A.sep, 6),
      t7a(184, 66, 'the lattice: abstract points', 13, f7A.tealInk, 'middle', '700'),
      d7a(70, 100, f7A.mid), d7a(130, 100, f7A.mid), d7a(190, 100, f7A.mid), d7a(250, 100, f7A.mid), d7a(310, 100, f7A.mid),
      d7a(70, 150, f7A.mid), d7a(130, 150, f7A.mid), d7a(190, 150, f7A.mid), d7a(250, 150, f7A.mid), d7a(310, 150, f7A.mid),
      d7a(70, 200, f7A.mid), d7a(130, 200, f7A.mid), d7a(190, 200, f7A.mid), d7a(250, 200, f7A.mid), d7a(310, 200, f7A.mid),
      d7a(70, 250, f7A.mid), d7a(130, 250, f7A.mid), d7a(190, 250, f7A.mid), d7a(250, 250, f7A.mid), d7a(310, 250, f7A.mid),
      l7a(130, 148, 192, 148, f7A.amber, 2.5), l7a(192, 148, 192, 202, f7A.amber, 2.5), l7a(192, 202, 128, 202, f7A.amber, 2.5), l7a(128, 202, 128, 148, f7A.amber, 2.5),
      c7a(218, 222, 13, f7A.panel, f7A.amber, 2), t7a(218, 226.5, '1/4', 12.5, f7A.ink, 'middle', '700'),
      l7a(206, 214, 194, 204, f7A.amber, 1.2),
      t7a(184, 276, '4 corners × 1/4 = 1 lattice point per cell', 12.5, f7A.ink, 'middle', '700'),
      t7a(184, 291, 'one point per cell — primitive', 11.5, f7A.tealInk, 'middle'),
      b7a(340, 44, 312, 252, f7A.white, f7A.sep, 6),
      t7a(496, 66, 'the basis: motif at every point', 13, f7A.orange, 'middle', '700'),
      t7a(496, 86, 'an identical motif seated at every lattice point', 11.5, f7A.ink, 'middle'),
      c7a(390, 108, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(398, 100, 3, f7A.orange),
      c7a(450, 108, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(458, 100, 3, f7A.orange),
      c7a(510, 108, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(518, 100, 3, f7A.orange),
      c7a(570, 108, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(578, 100, 3, f7A.orange),
      c7a(630, 108, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(638, 100, 3, f7A.orange),
      c7a(390, 158, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(398, 150, 3, f7A.orange),
      c7a(450, 158, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(458, 150, 3, f7A.orange),
      c7a(510, 158, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(518, 150, 3, f7A.orange),
      c7a(570, 158, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(578, 150, 3, f7A.orange),
      c7a(630, 158, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(638, 150, 3, f7A.orange),
      c7a(390, 208, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(398, 200, 3, f7A.orange),
      c7a(450, 208, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(458, 200, 3, f7A.orange),
      c7a(510, 208, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(518, 200, 3, f7A.orange),
      c7a(570, 208, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(578, 200, 3, f7A.orange),
      c7a(630, 208, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(638, 200, 3, f7A.orange),
      c7a(390, 258, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(398, 250, 3, f7A.orange),
      c7a(450, 258, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(458, 250, 3, f7A.orange),
      c7a(510, 258, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(518, 250, 3, f7A.orange),
      c7a(570, 258, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(578, 250, 3, f7A.orange),
      c7a(630, 258, 6.5, f7A.faint, f7A.tealInk, 1.5), c7a(638, 250, 3, f7A.orange),
      t7a(496, 276, 'lattice + basis = the crystal structure', 12.5, f7A.ink, 'middle', '700'),
      t7a(496, 291, 'the motif rides every point, unvaried', 11.5, f7A.tealInk, 'middle'),
      b7a(40, 306, 600, 52, f7A.panel, f7A.teal, 6),
      t7a(340, 326, 'lattice = WHERE the repeat stations sit · basis = WHAT sits at each station · unit cell = the repeating box', 12.5, f7A.ink, 'middle', '700'),
      t7a(340, 346, 'a primitive cell carries exactly one lattice point of occupancy — 4 × (1/4) = 1 on the square grid', 12, f7A.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Now lift the census into three dimensions. The unit cell is a parallelepiped fixed by three edges — a, b and c — and the angles between them; when all three edges are equal and every angle is ninety degrees the cell is cubic, and the cubic family splits into three members named by where their extra lattice points sit. SIMPLE CUBIC (sc) carries points at the eight corners and nowhere else. BODY-CENTRED CUBIC (bcc) adds one point at the very centre of the cube, a full repeat inside the box. FACE-CENTRED CUBIC (fcc) adds points at the centre of each of the six square faces. Each addition changes the share arithmetic, because each new position is shared differently: a point in the interior belongs to one cell alone; a point on a face is straddled by the two cells that meet at that face; a point on an edge is claimed by the four cells that stack around the edge; a corner is claimed by eight. Those four shares — 1, 1/2, 1/4 and 1/8 — are the entire content of the contribution census, and every atom count in solid-state chemistry is a multiplication of sites by shares followed by a sum. Before running it on the three cubic cells, one habit carries over from the two-dimensional rehearsal unchanged: count shares, not dots. The figures of the next section draw the cubes, but the ledger does the talking.' },
    { kind: 'heading', text: 'The Contribution Census' },
    { kind: 'para', text: 'Start at the corner, the busiest position. A cube corner is the meeting point of eight cells: four cells sit around it in its own layer and four more in the layer above, exactly as four squares met at each corner of the two-dimensional rehearsal. A corner particle therefore keeps just one-eighth of itself — 1/8 — inside any single cell, and the other seven-eighths belong to the seven neighbouring cells. The anatomy figure below draws the three cubic cells side by side with their dots and badges: every panel carries the eight corner atoms with their 1/8 badges, and the differences between the panels are the extra positions each cell adds. For the simple cubic cell the corners are the whole story: 8 corners × 1/8 = 1 atom per cell. That single product line is the sc census, and it closes with a curiosity from the OpenStax register: only one metal — alpha-polonium — is known to crystallise in the simple cubic pattern, which makes the sc cell a textbook workhorse but a laboratory rarity. One caution keeps the picture honest: no atom is literally sliced into eighths. The atom sits whole at the corner; the eighths are an accounting convention that divides the atom’s territory among the eight cells that share it. The census counts territory, not tissue.' },
    { kind: 'figure', caption: 'the three cubic cells drawn to one scheme with their share badges seated on the atoms: simple cubic 8 × 1/8 = 1 atom per cell (only alpha-polonium among metals), body-centred 8 × 1/8 + 1 = 2 (K, Ba, Cr, Mo, W, Fe), face-centred 8 × 1/8 + 6 × 1/2 = 4 (Ag, Al, Ca, Cu, Ni, Pb, Pt).', svg: fphys7A(680, 420, 'The three cubic unit cells with share badges: simple cubic one atom per cell, body-centred two, face-centred four', [
      t7a(340, 24, 'the three cubic cells — the contribution census built in', 15, f7A.ink, 'middle', '700'),
      b7a(28, 48, 204, 250, f7A.white, f7A.sep, 6),
      t7a(130, 72, 'simple cubic (sc)', 13.5, f7A.tealInk, 'middle', '700'),
      l7a(85, 110, 175, 110, f7A.ink, 2), l7a(175, 110, 175, 200, f7A.ink, 2), l7a(175, 200, 85, 200, f7A.ink, 2), l7a(85, 200, 85, 110, f7A.ink, 2),
      l7a(101, 98, 191, 98, f7A.teal, 1.4), l7a(191, 98, 191, 188, f7A.teal, 1.4), l7a(191, 188, 101, 188, f7A.teal, 1.4), l7a(101, 188, 101, 98, f7A.teal, 1.4),
      l7a(85, 110, 101, 98, f7A.teal, 1.4), l7a(175, 110, 191, 98, f7A.teal, 1.4), l7a(175, 200, 191, 188, f7A.teal, 1.4), l7a(85, 200, 101, 188, f7A.teal, 1.4),
      c7a(85, 110, 5, f7A.mid, f7A.ink, 1.2), c7a(175, 110, 5, f7A.mid, f7A.ink, 1.2), c7a(175, 200, 5, f7A.mid, f7A.ink, 1.2), c7a(85, 200, 5, f7A.mid, f7A.ink, 1.2),
      c7a(101, 98, 5, f7A.mid, f7A.ink, 1.2), c7a(191, 98, 5, f7A.mid, f7A.ink, 1.2), c7a(191, 188, 5, f7A.mid, f7A.ink, 1.2), c7a(101, 188, 5, f7A.mid, f7A.ink, 1.2),
      c7a(210, 196, 13, f7A.panel, f7A.tealInk, 2), t7a(210, 200.5, '1/8', 12.5, f7A.ink, 'middle', '700'),
      l7a(198, 194, 180, 199, f7A.tealInk, 1.2),
      t7a(130, 232, 'corners: 8 × 1/8 = 1', 12.5, f7A.ink, 'middle', '700'),
      t7a(130, 252, '1 atom per cell', 12, f7A.tealInk, 'middle', '700'),
      t7a(130, 276, 'only Po (alpha-Po)', 11.5, f7A.amber, 'middle'),
      b7a(238, 48, 204, 250, f7A.white, f7A.sep, 6),
      t7a(340, 72, 'body-centred (bcc)', 13.5, f7A.amber, 'middle', '700'),
      l7a(295, 110, 385, 110, f7A.ink, 2), l7a(385, 110, 385, 200, f7A.ink, 2), l7a(385, 200, 295, 200, f7A.ink, 2), l7a(295, 200, 295, 110, f7A.ink, 2),
      l7a(311, 98, 401, 98, f7A.teal, 1.4), l7a(401, 98, 401, 188, f7A.teal, 1.4), l7a(401, 188, 311, 188, f7A.teal, 1.4), l7a(311, 188, 311, 98, f7A.teal, 1.4),
      l7a(295, 110, 311, 98, f7A.teal, 1.4), l7a(385, 110, 401, 98, f7A.teal, 1.4), l7a(385, 200, 401, 188, f7A.teal, 1.4), l7a(295, 200, 311, 188, f7A.teal, 1.4),
      c7a(295, 110, 5, f7A.mid, f7A.ink, 1.2), c7a(385, 110, 5, f7A.mid, f7A.ink, 1.2), c7a(385, 200, 5, f7A.mid, f7A.ink, 1.2), c7a(295, 200, 5, f7A.mid, f7A.ink, 1.2),
      c7a(311, 98, 5, f7A.mid, f7A.ink, 1.2), c7a(401, 98, 5, f7A.mid, f7A.ink, 1.2), c7a(401, 188, 5, f7A.mid, f7A.ink, 1.2), c7a(311, 188, 5, f7A.mid, f7A.ink, 1.2),
      c7a(348, 149, 7, f7A.amber, f7A.orange, 1.5),
      c7a(416, 152, 13, f7A.panel, f7A.amber, 2), t7a(416, 156.5, '1', 12.5, f7A.ink, 'middle', '700'),
      l7a(404, 151, 358, 150, f7A.amber, 1.2),
      t7a(340, 232, 'corners 8 × 1/8 = 1 · body +1', 12.5, f7A.ink, 'middle', '700'),
      t7a(340, 252, '2 atoms per cell', 12, f7A.amber, 'middle', '700'),
      t7a(340, 276, 'K · Ba · Cr · Mo · W · Fe', 11.5, f7A.amber, 'middle'),
      b7a(448, 48, 204, 250, f7A.white, f7A.sep, 6),
      t7a(550, 72, 'face-centred (fcc)', 13.5, f7A.orange, 'middle', '700'),
      l7a(505, 110, 595, 110, f7A.ink, 2), l7a(595, 110, 595, 200, f7A.ink, 2), l7a(595, 200, 505, 200, f7A.ink, 2), l7a(505, 200, 505, 110, f7A.ink, 2),
      l7a(521, 98, 611, 98, f7A.teal, 1.4), l7a(611, 98, 611, 188, f7A.teal, 1.4), l7a(611, 188, 521, 188, f7A.teal, 1.4), l7a(521, 188, 521, 98, f7A.teal, 1.4),
      l7a(505, 110, 521, 98, f7A.teal, 1.4), l7a(595, 110, 611, 98, f7A.teal, 1.4), l7a(595, 200, 611, 188, f7A.teal, 1.4), l7a(505, 200, 521, 188, f7A.teal, 1.4),
      c7a(505, 110, 5, f7A.mid, f7A.ink, 1.2), c7a(595, 110, 5, f7A.mid, f7A.ink, 1.2), c7a(595, 200, 5, f7A.mid, f7A.ink, 1.2), c7a(505, 200, 5, f7A.mid, f7A.ink, 1.2),
      c7a(521, 98, 5, f7A.mid, f7A.ink, 1.2), c7a(611, 98, 5, f7A.mid, f7A.ink, 1.2), c7a(611, 188, 5, f7A.mid, f7A.ink, 1.2), c7a(521, 188, 5, f7A.mid, f7A.ink, 1.2),
      c7a(550, 155, 5, f7A.orange, f7A.ink, 1), c7a(566, 143, 5, f7A.orange, f7A.ink, 1), c7a(558, 104, 5, f7A.orange, f7A.ink, 1), c7a(603, 149, 5, f7A.orange, f7A.ink, 1),
      c7a(627, 158, 13, f7A.panel, f7A.orange, 2), t7a(627, 162.5, '1/2', 12.5, f7A.ink, 'middle', '700'),
      l7a(614, 157, 562, 155, f7A.orange, 1.2),
      t7a(550, 232, '8 × 1/8 + 6 × 1/2 = 1 + 3', 12.5, f7A.ink, 'middle', '700'),
      t7a(550, 252, '4 atoms per cell', 12, f7A.orange, 'middle', '700'),
      t7a(550, 276, 'Ag · Al · Ca · Cu · Ni · Pb · Pt', 11.5, f7A.amber, 'middle'),
      b7a(40, 312, 600, 46, f7A.panel, f7A.teal, 6),
      t7a(340, 332, 'the contribution census — corner 1/8 · edge 1/4 · face 1/2 · body 1', 13, f7A.ink, 'middle', '700'),
      t7a(340, 350, 'multiply each site count by its share, then sum: every translation copy of the cell owns the same whole atoms', 12, f7A.tealInk, 'middle'),
      t7a(340, 380, 'the atoms are never sliced — the shares divide the territory a cell legally claims around each boundary atom', 12, f7A.ink, 'middle'),
      t7a(340, 398, 'z = 1 (sc) · z = 2 (bcc) · z = 4 (fcc) — the three counts the whole chapter computes with', 12, f7A.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'With corners priced at 1/8, the remaining positions fall in line by the same fair-division logic, and the census map in the figure below lays all four position classes out as a ledger. A FACE-CENTRE particle is straddled by exactly two cells — the one on each side of the face — so each cell owns 1/2 of it. An EDGE-CENTRE particle, sitting on the line where four cells stack, keeps 1/4 in any one of them. A BODY-CENTRE particle is surrounded by lattice on every side and belongs wholly to its own cell: share 1, the only unshared position in the cubic census. Now run the two decorated cells. The face-centred cell carries eight corner sites at 1/8 and six face sites at 1/2: 8 × (1/8) + 6 × (1/2) = 1 + 3 = 4 atoms per cell. The body-centred cell carries the same eight corner shares plus one whole body particle: 8 × (1/8) + 1 = 1 + 1 = 2 atoms per cell. Three cubic cells, three integers — one, two, four — and the integers are not a coincidence but a check: because every cell in a crystal is an exact translation copy of every other, the shares must sum to whole particles. A fractional total would mean a position was mis-classified, and the census is precise enough that this never happens when the shares are read honestly.' },
    { kind: 'figure', caption: 'the contribution census as a ledger: every position class with the cells sharing it, the fraction each cell legally owns, and the sites the cubic cells offer — closed by the three sums sc = 1, bcc = 2, fcc = 4.', svg: fphys7A(680, 360, 'The contribution census ledger: corner, edge, face and body positions with sharing cells, shares and site counts', [
      t7a(340, 24, 'the contribution census — every position, its share, its sites', 15, f7A.ink, 'middle', '700'),
      b7a(40, 44, 600, 210, f7A.white, f7A.sep, 4),
      b7a(41, 45, 598, 28, f7A.panel2, f7A.sep, 0),
      t7a(115, 64, 'position', 12.5, f7A.ink, 'middle', '700'),
      t7a(283, 64, 'cells sharing it', 12.5, f7A.ink, 'middle', '700'),
      t7a(429, 64, 'share per cell', 12.5, f7A.ink, 'middle', '700'),
      t7a(565, 64, 'cubic-cell sites', 12.5, f7A.ink, 'middle', '700'),
      l7a(198, 74, 198, 252, f7A.sep, 1), l7a(378, 74, 378, 252, f7A.sep, 1), l7a(498, 74, 498, 252, f7A.sep, 1),
      l7a(40, 122, 640, 122, f7A.sep, 1.2), l7a(40, 166, 640, 166, f7A.sep, 1.2), l7a(40, 210, 640, 210, f7A.sep, 1.2),
      b7a(52, 87, 26, 26, f7A.white, f7A.ink, 2), c7a(52, 87, 3.5, f7A.mid), c7a(78, 87, 3.5, f7A.mid), c7a(52, 113, 3.5, f7A.mid), c7a(78, 113, 3.5, f7A.mid),
      t7a(92, 104, 'corner', 12.5, f7A.ink, 'start', '700'), t7a(283, 104, '8 cells meet there', 12, f7A.ink, 'middle'), t7a(429, 104, '1/8', 13.5, f7A.tealInk, 'middle', '700'), t7a(565, 104, '8 sites in every cube', 12, f7A.ink, 'middle'),
      b7a(52, 131, 26, 26, f7A.white, f7A.ink, 2), c7a(52, 131, 2.5, f7A.mid), c7a(78, 131, 2.5, f7A.mid), c7a(52, 157, 2.5, f7A.mid), c7a(78, 157, 2.5, f7A.mid), c7a(65, 131, 3.5, f7A.orange),
      t7a(92, 148, 'edge centre', 12.5, f7A.ink, 'start', '700'), t7a(283, 148, '4 cells stack along it', 12, f7A.ink, 'middle'), t7a(429, 148, '1/4', 13.5, f7A.tealInk, 'middle', '700'), t7a(565, 148, '12 edges possible', 12, f7A.ink, 'middle'),
      b7a(52, 175, 26, 26, f7A.white, f7A.ink, 2), c7a(52, 175, 2.5, f7A.mid), c7a(78, 175, 2.5, f7A.mid), c7a(52, 201, 2.5, f7A.mid), c7a(78, 201, 2.5, f7A.mid), c7a(65, 188, 3.5, f7A.orange),
      t7a(92, 192, 'face centre', 12.5, f7A.ink, 'start', '700'), t7a(283, 192, '2 cells straddle it', 12, f7A.ink, 'middle'), t7a(429, 192, '1/2', 13.5, f7A.tealInk, 'middle', '700'), t7a(565, 192, '6 faces in fcc', 12, f7A.ink, 'middle'),
      b7a(52, 219, 26, 26, f7A.white, f7A.ink, 2), c7a(52, 219, 2.5, f7A.mid), c7a(78, 219, 2.5, f7A.mid), c7a(52, 245, 2.5, f7A.mid), c7a(78, 245, 2.5, f7A.mid), c7a(65, 232, 3.5, f7A.amber),
      t7a(92, 236, 'body centre', 12.5, f7A.ink, 'start', '700'), t7a(283, 236, '1 cell — fully inside', 12, f7A.ink, 'middle'), t7a(429, 236, '1 (whole)', 13.5, f7A.tealInk, 'middle', '700'), t7a(565, 236, '1 site in bcc', 12, f7A.ink, 'middle'),
      b7a(40, 268, 600, 52, f7A.panel, f7A.teal, 6),
      t7a(340, 290, 'sc: 8 × 1/8 = 1 · bcc: 8 × 1/8 + 1 = 2 · fcc: 8 × 1/8 + 6 × 1/2 = 4', 13, f7A.ink, 'middle', '700'),
      t7a(340, 310, 'one multiplication per position class, one sum per cell — and the total must be a whole number', 12, f7A.tealInk, 'middle'),
      t7a(340, 342, 'shares are territory bookkeeping — the atoms stay whole; only the claims divide', 12, f7A.ink, 'middle'),
    ]) },
    { kind: 'table', caption: 'the contribution census banked: shares by position, sites per cell, the atoms-per-cell total z, the nearest-neighbour distance and the coordination number — the five columns every later lesson in this chapter quotes', head: ['cell', 'corner sites', 'face sites', 'body sites', 'atoms per cell (z)', 'nearest-neighbour distance', 'coordination number'], rows: [
      ['simple cubic (sc)', '8 × 1/8', '—', '—', '1', 'a (the edge itself)', 'six'],
      ['body-centred cubic (bcc)', '8 × 1/8', '—', '1 × 1', '2', '0.866a (half the body diagonal)', 'eight'],
      ['face-centred cubic (fcc)', '8 × 1/8', '6 × 1/2', '—', '4', '0.7071a (half the face diagonal)', 'twelve'],
    ] },
    { kind: 'para', text: 'What the census buys is worth the care. The atoms-per-cell count — the number the books call z — is the first quantity entered in every quantitative solid-state calculation: the density formula of a later lesson divides the mass of z atoms by the volume of the cell, and every density walk in this chapter opens by quoting z from the census. The census also prices the smallest checks: sc holds 1 atom, bcc 2, fcc 4 — and any proposed count that lands on 14, the number of drawn positions in an fcc cell, has counted sites instead of shares. Beyond the cubic family the same ledger runs unchanged: a later lesson will count the hexagonal close-packed cell by combining corner, face and interior shares into its total, and the ionic lessons will sprinkle edge-centre sites through their generalised cells, each priced at 1/4 by the same four-cell argument. Even defect arithmetic leans on the grammar: when a later lesson removes an ion pair from a cell to model a vacancy, it is editing the census of this lesson — deleting a counted share and tracking the density that follows. Learn the census here and the whole chapter reads as bookkeeping variations on one theme: positions, shares, products, sums.' },
    { kind: 'heading', text: 'The Three Cubic Cells in Full' },
    { kind: 'para', text: 'The body-centred cube deserves a slow read, because its geometry hides a surprise: the corner atoms do NOT touch each other. In the simple cubic cell, neighbouring corners touch along the edge; in the bcc cell the edge is too long for contact, and the atom each corner actually touches is the one at the body centre, along the diagonal running through the cube’s interior. The cell therefore contains two interlocking touch networks — corners to centre, centre to corners — and the coordination count follows: each atom touches four atoms in the layer above it and four in the layer below, eight in all, a count the coordination section will confirm by layers. The OpenStax register lists the bcc metals — potassium, barium, chromium, molybdenum, tungsten, and iron at room temperature — a family that packs noticeably more efficiently than simple cubic while still falling short of closest packing. The census line for bcc is the shortest in the business: eight corner shares of 1/8 make one atom, the body centre adds another whole atom, and the cell holds exactly 2. Note what the body position does NOT do: it does not share. An atom in the cube’s interior is fully inside one cell — no boundary runs through it — which is why its share is 1 and why bcc arrives at 2 rather than 1. The centre atom is the census’s only freeholder among the cubic positions, and the anatomy figure flagged it with its own badge.' },
    { kind: 'para', text: 'The face-centred cube is the champion of the cubic family and the structure behind half the metals on the periodic table. Its cell carries atoms at the eight corners and at the centres of all six faces — fourteen drawn positions, four actual atoms once the shares are settled: 8 × (1/8) from the corners and 6 × (1/2) from the faces. The touch geometry changes again: corner atoms touch the face-centre atoms along the face diagonals, and the face diagonal is the fcc cell’s densest direction. When the basis is a single atom, the face-centred lattice is also called cubic closest packing — one of the two ways identical spheres can fill space most tightly; the stacking sequence that earns the name belongs to a later lesson, as does the hexagonal rival. The OpenStax metals census for the fcc family is long: silver, aluminium, calcium, copper, nickel, lead, platinum. The count z = 4 is the number those metals’ density and radius calculations will lean on: when a later lesson takes calcium with a measured cell edge and needs the mass inside one cell, it enters the census total — four calcium atoms — as the first line of the walk. The fcc cell is also the lattice under the salt crystal of this lesson’s photograph: the chloride ions seat themselves on a face-centred cubic lattice with the sodium ions seated in the gaps between, a two-ion basis riding the same skeleton the copper atom rides alone.' },
    { kind: 'derivation', title: 'From edge to touch line: the nearest-neighbour distance factors', statement: 'In each cubic cell the atoms touch along one specific line — the edge for sc, the body diagonal for bcc, the face diagonal for fcc. Two runs of Pythagoras turn the edge length a into all three nearest-neighbour distances, and the two famous factors of the chapter fall out of the second triangle.', steps: [
      { label: 'Square the face diagonal', explanation: 'The face diagonal cuts across two perpendicular edges of a square face, so one right triangle prices it.', formula: 'd_{\\text{face}} = \\sqrt{a^{2} + a^{2}} = a\\sqrt{2} \\approx 1.414\\,a' },
      { label: 'Raise the body diagonal', explanation: 'The body diagonal runs corner to opposite corner through the cube interior; it is the hypotenuse of a right triangle whose legs are one edge and one face diagonal.', formula: 'd_{\\text{body}} = \\sqrt{a^{2} + a^{2} + a^{2}} = a\\sqrt{3} \\approx 1.732\\,a' },
      { label: 'Seat the sc touch line', explanation: 'Adjacent corners touch along the edge itself, so the nearest-neighbour distance is the full edge — which is two atomic radii.', formula: 'd_{\\text{NN}}(\\text{sc}) = a = 2r' },
      { label: 'Seat the bcc touch line', explanation: 'The corner atom touches the body-centre atom along the first half of the body diagonal — corner to centre, not corner to corner.', formula: 'd_{\\text{NN}}(\\text{bcc}) = \\frac{a\\sqrt{3}}{2} \\approx 0.866\\,a' },
      { label: 'Seat the fcc touch line', explanation: 'The corner atom touches a face-centre atom along the first half of the face diagonal — the same halving, on the smaller triangle.', formula: 'd_{\\text{NN}}(\\text{fcc}) = \\frac{a\\sqrt{2}}{2} = \\frac{a}{\\sqrt{2}} \\approx 0.7071\\,a' },
    ], result: 'd_NN: sc = a · bcc = 0.866a · fcc = 0.7071a — two triangles, three factors, and every touch line equals two radii, so each cell hides its own radius relation; the next lesson prices all three from these factors.' },
    { kind: 'para', text: 'The derivation’s two factors deserve to be read off a drawing as well as computed, and the figure below sets the two triangles side by side. In the bcc panel the body diagonal runs dashed from a front-bottom corner to the opposite back-top corner, and the solid amber arrow marks the half that matters: corner to centre, the touch line, 0.866a. Notice the consequence: the nearest neighbours in bcc are NOT along the edge — the edge distance a is about fifteen percent longer than the touch line, which is exactly why corner-corner contact fails and corner-centre contact succeeds. In the fcc panel the face diagonal of the front face runs dashed at √2 × a, and the solid arrow marks its half: corner to face centre, 0.7071a — here the touch line is SHORTER than the edge, so the fcc cell is densest along its face diagonals, and four atomic radii span the full diagonal. The two factors — 0.866 and 0.7071 — are among the most quoted decimals in solid-state chemistry: the radius relations of the next lesson, the packing-efficiency arithmetic and the density walks all borrow them by name. Memorise the triangles, not the decimals: √3 over two, and one over √2, regenerate themselves from a ten-second sketch of a cube. The worked example below runs the whole route — census, diagonal, halving — on one cell.' },
    { kind: 'figure', caption: 'the nearest-neighbour distance read off the cubic frame: bcc touches along half the body diagonal (NN = 0.866a, longer than the edge), fcc along half the face diagonal (NN = 0.7071a, shorter than the edge), and sc along the edge itself (NN = a) — two Pythagoras runs, three factors.', svg: fphys7A(680, 400, 'Nearest neighbour distances: bcc half body diagonal 0.866a and fcc half face diagonal 0.7071a with sc edge a', [
      t7a(340, 24, 'nearest-neighbour distances — Pythagoras on the cubic frame', 15, f7A.ink, 'middle', '700'),
      b7a(28, 44, 312, 264, f7A.white, f7A.sep, 6),
      t7a(184, 68, 'bcc — touch along the body diagonal', 13, f7A.amber, 'middle', '700'),
      l7a(64, 104, 184, 104, f7A.ink, 2), l7a(184, 104, 184, 222, f7A.ink, 2), l7a(184, 222, 64, 222, f7A.ink, 2), l7a(64, 222, 64, 104, f7A.ink, 2),
      l7a(80, 92, 200, 92, f7A.teal, 1.4), l7a(200, 92, 200, 210, f7A.teal, 1.4), l7a(200, 210, 80, 210, f7A.teal, 1.4), l7a(80, 210, 80, 92, f7A.teal, 1.4),
      l7a(64, 104, 80, 92, f7A.teal, 1.4), l7a(184, 104, 200, 92, f7A.teal, 1.4), l7a(184, 222, 200, 210, f7A.teal, 1.4), l7a(64, 222, 80, 210, f7A.teal, 1.4),
      l7a(64, 222, 200, 92, f7A.orange, 2, '6 5'),
      c7a(64, 104, 4.5, f7A.mid, f7A.ink, 1.2), c7a(184, 104, 4.5, f7A.mid, f7A.ink, 1.2), c7a(184, 222, 4.5, f7A.mid, f7A.ink, 1.2), c7a(64, 222, 4.5, f7A.mid, f7A.ink, 1.2),
      c7a(80, 92, 4.5, f7A.mid, f7A.ink, 1.2), c7a(200, 92, 4.5, f7A.mid, f7A.ink, 1.2), c7a(200, 210, 4.5, f7A.mid, f7A.ink, 1.2), c7a(80, 210, 4.5, f7A.mid, f7A.ink, 1.2),
      a7a(64, 222, 134, 168, f7A.amber, 3),
      c7a(138, 164, 7, f7A.amber, f7A.orange, 1.5),
      t7a(240, 150, 'NN = 0.866 a', 13, f7A.amber, 'start', '700'),
      t7a(240, 170, 'corner to body centre,', 11.5, f7A.ink, 'start'),
      t7a(240, 188, 'half the body diagonal', 11.5, f7A.ink, 'start'),
      t7a(184, 262, 'body diagonal = a√3 ≈ 1.732 a', 11.5, f7A.orange, 'middle'),
      t7a(184, 288, 'corners touch the centre; edges never touch', 11.5, f7A.ink, 'middle'),
      b7a(340, 44, 312, 264, f7A.white, f7A.sep, 6),
      t7a(496, 68, 'fcc — touch along the face diagonal', 13, f7A.orange, 'middle', '700'),
      l7a(382, 104, 502, 104, f7A.ink, 2), l7a(502, 104, 502, 222, f7A.ink, 2), l7a(502, 222, 382, 222, f7A.ink, 2), l7a(382, 222, 382, 104, f7A.ink, 2),
      l7a(398, 92, 518, 92, f7A.teal, 1.4), l7a(518, 92, 518, 210, f7A.teal, 1.4), l7a(518, 210, 398, 210, f7A.teal, 1.4), l7a(398, 210, 398, 92, f7A.teal, 1.4),
      l7a(382, 104, 398, 92, f7A.teal, 1.4), l7a(502, 104, 518, 92, f7A.teal, 1.4), l7a(502, 222, 518, 210, f7A.teal, 1.4), l7a(382, 222, 398, 210, f7A.teal, 1.4),
      l7a(382, 222, 502, 104, f7A.orange, 2, '6 5'),
      c7a(382, 104, 4.5, f7A.mid, f7A.ink, 1.2), c7a(502, 104, 4.5, f7A.mid, f7A.ink, 1.2), c7a(502, 222, 4.5, f7A.mid, f7A.ink, 1.2), c7a(382, 222, 4.5, f7A.mid, f7A.ink, 1.2),
      c7a(398, 92, 4.5, f7A.mid, f7A.ink, 1.2), c7a(518, 92, 4.5, f7A.mid, f7A.ink, 1.2), c7a(518, 210, 4.5, f7A.mid, f7A.ink, 1.2), c7a(398, 210, 4.5, f7A.mid, f7A.ink, 1.2),
      a7a(382, 222, 438, 174, f7A.amber, 3),
      c7a(442, 170, 5, f7A.orange, f7A.ink, 1), c7a(458, 158, 5, f7A.orange, f7A.ink, 1), c7a(450, 104, 5, f7A.orange, f7A.ink, 1), c7a(510, 164, 5, f7A.orange, f7A.ink, 1),
      t7a(500, 150, 'NN = 0.7071 a', 13, f7A.amber, 'start', '700'),
      t7a(500, 170, 'corner to face centre,', 11.5, f7A.ink, 'start'),
      t7a(500, 188, 'half the face diagonal', 11.5, f7A.ink, 'start'),
      t7a(496, 262, 'face diagonal = a√2 ≈ 1.414 a', 11.5, f7A.orange, 'middle'),
      t7a(496, 288, 'corner touches face centre: four radii span the diagonal', 11.5, f7A.ink, 'middle'),
      b7a(40, 322, 600, 48, f7A.panel, f7A.teal, 6),
      t7a(340, 342, 'sc: NN = a (edge = two radii) · bcc: NN = 0.866 a · fcc: NN = 0.7071 a', 13, f7A.ink, 'middle', '700'),
      t7a(340, 360, 'the two factors — 0.866 and 0.7071 — are quoted by name in every radius and density walk ahead', 12, f7A.tealInk, 'middle'),
    ]) },
    { kind: 'example', title: 'The census and the touch line, worked together — a bcc walk', steps: [
      'Set the cell: a body-centred cubic metal with edge a = 320 pm. Count first, distance second — always. Corners contribute 8 × 1/8 = 1 atom; the body centre adds 1 whole atom; total z = 2 atoms per cell.',
      'Identify the touch line: in bcc the atoms do NOT touch along the edge; each corner touches the body-centre atom along the body diagonal, whose length is √3 × 320 = 554.3 pm.',
      'Halve the diagonal: the touch line runs corner to centre — exactly half the body diagonal — so NN = 554.3 ÷ 2 = 277.1 pm, or in one step, NN = 0.866 × 320 = 277 pm.',
      'Cross-check the factor: 0.866 × 320 = 277.1 — the same number by two routes, the diagonal route and the factor route, which is the whole point of carrying the factor.',
      'Read the payoff: the census total z = 2 is the number the density formula will take as its multiplier, and the touch line 277 pm is twice the atomic radius — the two numbers every bcc walk in this chapter will borrow.',
    ], answer: 'z = 2 atoms per cell; nearest-neighbour distance = 0.866 × 320 pm = 277 pm (body-diagonal route: 554.3 ÷ 2)' },
    { kind: 'callout', tone: 'warn', title: 'Four census slips that cost marks', text: 'Slip one: counting sites instead of shares — an fcc cell displays fourteen atom positions but owns four atoms, and an answer of 14 is the giveaway. Slip two: using the edge a as the bcc nearest-neighbour distance — the touch line is the body diagonal’s half, 0.866a; the edge is about fifteen percent longer and no contact runs along it. Slip three: halving the wrong diagonal — bcc halves the BODY diagonal (√3a/2 = 0.866a), fcc halves the FACE diagonal (√2a/2 = 0.7071a); swapping the two swaps the metals’ geometry and poisons every later calculation. Slip four: sharing the body atom — the body centre belongs wholly to its cell (share 1); only corners, edges and faces straddle boundaries. In each slip the arithmetic is easy; the crime is mis-classifying a position before multiplying. Name the position class, quote its share from the census, then multiply — that order catches all four errors on sight.' },
    { kind: 'heading', text: 'Coordination Numbers: the Neighbour Count' },
    { kind: 'para', text: 'One more census completes the grammar: the count of contacts. The coordination number of a particle in a crystal is the number of other particles it touches — neighbours in direct contact, not merely nearby. The definition belongs to OpenStax’s metals census, and the three cubic cells give it three clean readings. In the simple cubic cell, an atom touches four neighbours in its own layer — north, south, east and west along the square grid — plus one directly above and one directly below: a coordination number of six. The six touch lines run along the six cell edges that meet at the atom, mutually perpendicular, which is why the sc cell’s contact geometry is the most spacious and the least efficient of the three. The count and the census agree, as they must: the sc cell holds one atom per cell, and that atom’s six contacts are the six neighbours its own cell arranges for it. The discipline of the count is the same as the discipline of the shares: count contacts, not near misses. Two atoms a small gap apart are not coordinated; only touching counts, and in the sc cell the touching happens only along the edges. Alpha-polonium, the lone simple-cubic metal, carries this six-coordination into the laboratory — a fact metallurgists cite whenever they explain why polonium’s structures are peculiar even by radioactive-metal standards.' },
    { kind: 'para', text: 'The body-centred cell counts eight, and the reading follows its touch geometry directly. Each atom in a bcc array touches four atoms in the layer above it and four in the layer below it — the eight body-diagonal directions — and touches none along its own layer’s edges, because the edges are too long for contact. Eight is the coordination number of the bcc metals: tungsten, iron, chromium and their isomorphous family carry it into their mechanical behaviour. The face-centred cell counts twelve, the ceiling for identical spheres. In the closest-packed arrangement an atom touches six in its own layer, three in the layer above and three in the layer below — twelve contacts, all equal — and both close-packed structures, cubic and hexagonal, reach the same twelve by the same layer argument. The ladder six, eight, twelve is monotone with packing tightness: the more efficiently the spheres stack, the more neighbours each can touch, and no arrangement of equal spheres beats twelve. When the ionic lessons later quote structure types as 6:6 for rock salt or 8:8 for caesium chloride, they are reading this same ladder off two-species crystals — each ion’s coordination matched against the other’s — and the grammar of this lesson is the alphabet those ratios are written in.' },
    { kind: 'para', text: 'Why does the neighbour count matter outside the counting exercise? Because coordination number is the hinge between structure and property. Metals in dense, high-coordination arrays — the twelve-coordination close-packed families — bend and draw into wires well, because many equal-strength contacts let planes of atoms slide without breaking the whole network; a six-coordinated structure, with fewer and more isolated contacts, resists such sliding and tends toward brittleness. The coordination census also decides interstitial chemistry: the gaps between twelve-coordinated spheres are the tetrahedral and octahedral holes the radius-ratio lesson will price, and how many holes exist per atom is a countable consequence of the census this lesson built. And the count disciplines the vocabulary of the whole chapter: when a later lesson says an ion is six-coordinated, or a vacancy distorts eight neighbours, the words carry the exact meaning fixed here — touching particles, counted per particle. Positions gave the shares, shares gave the atoms per cell, and the touch lines give the neighbours: three readings of one grammar, each checked against the others. The structure is now fully described in the small — what sits where, how much of it a cell owns, and whom it touches — and every remaining lesson in this chapter is arithmetic built on that description.' },
    { kind: 'callout', tone: 'historical', title: 'From Haüy’s stacks to the Braggs’ photographs', text: 'The unit-cell idea predates the instruments that could test it. In 1784 the French mineralogist René Just Haüy proposed that crystals grow as stacks of tiny identical building blocks — his “integrant molecules” — after noticing that calcite fragments always split into the same rhomboid shape however fine the crushing. The grammar was guessed from the outward shapes a century before it could be seen from within. The seeing arrived in 1912–1914: Max von Laue’s diffraction photographs showed that X-rays scatter off a periodic lattice, and William Henry Bragg and William Lawrence Bragg then solved the first crystal structures — rock salt among them — locating the lattice points and measuring the cell edges directly from the patterns. The word itself is older still: lattice descends from the Old French lattis, the latticework of a window — the grid metaphor made literal. When this lesson counts shares, it is auditing the very bookkeeping the Braggs’ photographs first made visible.' },
    { kind: 'heading', text: 'The Grammar Sealed' },
    { kind: 'para', text: 'Seal the grammar by reciting it as one compact card. The position shares: a corner atom is one-eighth of every cell that meets there — 1/8; an edge-centre atom one-quarter — 1/4; a face-centre atom one-half — 1/2; a body-centre atom wholly its own — 1. The cubic counts, each a sum of sites times shares: simple cubic 8 × (1/8) = 1 atom per cell; body-centred 8 × (1/8) + 1 = 2; face-centred 8 × (1/8) + 6 × (1/2) = 4. The touch lines: along the edge for sc — nearest neighbour a; along the half body diagonal for bcc — 0.866a; along the half face diagonal for fcc — 0.7071a. The neighbour counts: coordination number six for sc, eight for bcc, twelve for fcc and its close-packed kin. Four position shares, three cell counts, three distance factors, three coordination numbers — that is the entire lesson, and every later page of this chapter quotes some piece of it. The card is short because the underlying idea is short: cells tile space, boundaries are shared, and fair division of shared territory turns a drawing of dots into an inventory of atoms.' },
    { kind: 'para', text: 'The grammar’s value shows in what the rest of the chapter does with it. The next lesson prices packing efficiency — the fraction of the cell’s volume the spheres actually fill — and every one of its three answers hangs on this lesson’s outputs: the count z comes from the census, and the sphere radius comes from the touch geometry of the last section. The density lesson goes further and makes the census a formula: the mass of one cell is z atoms’ worth of molar mass divided by the Avogadro number, the volume is the cube of the measured edge, and the quotient is the density — so every worked density in that lesson opens by quoting a z from this one. The defect lesson edits the census: a vacancy is a deleted share, an interstitial an unauthorised insertion, and the density consequences follow from the edited count. The polymorphism lesson compares grammars: two structures of the same composition differ precisely in their unit cells — the same words arranged by different rules. The ionic and radius-ratio lessons seat ions on lattices and price the holes the packing leaves, and the close-packing lesson counts a hexagonal cell with these same shares. One grammar, chapter-wide circulation — which is why this lesson insists on the census being derived, not memorised.' },
    { kind: 'para', text: 'Return, finally, to the crystal in the tweezers. Its flat faces meet at right angles because the lattice beneath repeats along three perpendicular directions, and the visible cube is that repetition multiplied to visibility — some twenty million unit cells to the centimetre, each an exact translation copy of its neighbours. When the crystal cleaves, it parts along lattice planes; when it grows, it builds faces that mirror the cell’s symmetry; nothing about the macroscopic cube is an accident. That is the payoff of learning the grammar: the grammar is not a chapter of definitions but a translation table between the hand and the atomic world. Read a crystal the way this lesson taught you to read a cell — identify the lattice, name the basis, count by shares, price the touch lines, tally the neighbours — and the structure becomes a sentence you can parse. The exercises that follow run the census on cells this lesson drew and on cells it only hinted at, and the quiz checks the reflexes the examinations will assume: shares before sites, diagonals before distances, counts before claims. Learn these moves to reflex and the rest of the solid state — densities, defects, doping, close packing — arrives as arithmetic on a grammar you already own.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the grammar', text: 'The census is examined in three standard costumes. Costume one: count the cell — “how many atoms per unit cell?” — where the marks live in the share lines (8 × 1/8, 6 × 1/2) before the sum; a bare integer with no shares shown forfeits the method marks in most marking schemes. Costume two: price the touch line — “find the nearest-neighbour distance given a” — where the marks live in naming the diagonal BEFORE halving; writing 0.866a or 0.7071a without naming the body or face diagonal reads as recall, not reasoning. Costume three: rank or match coordination numbers — six, eight, twelve — often disguised by asking which structure could show a given count. The safe habit is always the same: classify the position, quote the share, multiply, sum — and draw the triangle before halving any diagonal. Ten seconds of drawing buys the method marks and catches the wrong-diagonal slip in the same stroke.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A crystal atom sits at a CORNER of its cubic unit cell. What fraction of that atom belongs to any one cell, and why?',
        options: ['one-eighth (1/8) — eight cells meet at a cube corner, and the atom’s territory divides evenly among them', 'one-quarter (1/4) — four cells meet at a corner, as in the two-dimensional square grid', 'one-half (1/2) — the atom sits on a boundary between two neighbouring cells', 'one — a corner atom belongs wholly to the cell it is drawn inside'],
        answer: 0,
        explain: 'A cube corner is the meeting point of eight cells — four in its own layer and four in the layer above — so fair division gives each cell 1/8 of the corner atom (option A). Option B prices an edge-centre position, option C a face-centre position, and option D a body-centre one; the contribution census assigns each position class its own share, and the corner share is the smallest.' },
      { q: 'Counting shares, how many atoms does ONE face-centred cubic unit cell contain?',
        options: ['four — 8 corners × 1/8 plus 6 faces × 1/2, giving 1 + 3 = 4', 'two — 8 corners × 1/8 plus one whole atom at the centre', 'one — 8 corners × 1/8 with no other positions occupied', 'fourteen — one for each drawn atom position in the cell'],
        answer: 0,
        explain: 'The fcc census multiplies sites by shares: corners 8 × (1/8) = 1, faces 6 × (1/2) = 3, total 4 (option A). Option B is the bcc census, option C the simple-cubic one, and option D commits the classic slip of counting drawn positions instead of shares — the cell displays fourteen dots but legally owns four atoms, which is the integer the density arithmetic will use.' },
      { q: 'A body-centred cubic crystal has cell edge a. Along which line do its atoms touch, and what is the nearest-neighbour distance?',
        options: ['along the body diagonal, corner to centre — NN = (√3/2)a = 0.866a', 'along the cell edge, corner to corner — NN = a', 'along the face diagonal, corner to face centre — NN = a/√2 = 0.7071a', 'along the full body diagonal, corner to opposite corner — NN = √3 × a'],
        answer: 0,
        explain: 'In bcc the corner atoms are too far apart to touch along the edge; each corner touches the body-centre atom along the body diagonal, and the touch line is half that diagonal: 0.866a (option A). Option B is the simple-cubic touch line, option C the fcc touch line, and option D forgets to halve the diagonal — the contact runs corner to centre, not corner to corner.' },
      { q: 'An atom in a face-centred cubic (cubic closest-packed) crystal touches how many nearest neighbours — its coordination number?',
        options: ['six — four in its layer plus one above and one below', 'eight — four in the layer above and four in the layer below', 'four — the corners of the tetrahedron around it', 'twelve — six in its own layer, three above, three below'],
        answer: 3,
        explain: 'The closest-packed count is twelve: six contacts within the atom’s own layer plus three in the layer above and three below (option D). Option A is the simple-cubic count, option B the bcc count, and option C describes the geometry of a tetrahedral hole — a gap between spheres, not a contact census of the packing itself. Twelve is the ceiling for identical spheres.' },
      { q: 'In the two-dimensional square lattice, one primitive square cell contains how many lattice points?',
        options: ['four — one for each corner of the square', 'one — 4 corners × 1/4 each, the fair-division census', 'two — the cell is centred, carrying an extra interior point', 'none — lattice points lie between cells, never inside them'],
        answer: 1,
        explain: 'Each corner of the primitive square is shared by four cells, so the cell owns 4 × (1/4) = 1 lattice point (option B). Option A counts drawn dots instead of shares; option C describes a non-primitive centred choice, not the primitive square; option D is backwards — corner points sit ON cell boundaries, which is exactly why they are shared and why the census exists.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Count the atoms belonging to one simple cubic unit cell whose atoms occupy only its eight corners, and name the only metal known to crystallise in this simple pattern.',
          solution: ['Classify the positions: the cell offers eight corner sites and no other occupied positions.', 'Price the share: each corner is the meeting point of eight cells, so each cell owns 1/8 of its corner atom.', 'Multiply and sum: 8 corners × 1/8 = 1 — the cell contains one atom in total.', 'Check the integer rule: a primitive cell of a one-atom basis must hold exactly one atom, and 1 is that integer — the census passes its own audit.', 'Name the register: alpha-polonium is the one metal that crystallises simple cubic, per the OpenStax metals census.'],
          answer: '8 corners × 1/8 = 1 atom per cell; alpha-polonium is the classic simple-cubic metal' },
        { q: 'Count the atoms belonging to one body-centred cubic unit cell, showing the share arithmetic for the corners and the body centre explicitly.',
          solution: ['Classify the positions: eight corner sites plus one body-centre site — the atom at the geometric centre of the cube.', 'Corner shares: each corner atom is split among the eight cells meeting there, so the cell owns 8 × (1/8) = 1 atom from the corners.', 'Body share: the centre atom lies wholly inside the cell, sharing with nobody — it contributes its full 1.', 'Sum: 1 (corners) + 1 (body) = 2 atoms per cell — z = 2 for the bcc census.', 'Cross-check by symmetry: every bcc cell is a translation copy of its neighbours, so the count must be an integer; 2 is, and the census closes.'],
          answer: '8 × (1/8) + 1 = 2 atoms per cell — z = 2',
          figures: [{ caption: 'the atom-count walk for the body-centred cell: 8 corner sites × 1/8 = 1, plus the body site × 1 = 1, summing to z = 2 — the count the density arithmetic will borrow.', svg: fphys7A(640, 300, 'Atom count walk for the body centred cubic cell: eight corners times one eighth plus one body atom equals two', [
            t7a(320, 24, 'the atom-count walk — body-centred cubic', 15, f7A.ink, 'middle', '700'),
            b7a(40, 48, 560, 64, f7A.white, f7A.sep),
            t7a(320, 72, 'corners: 8 corner sites × 1/8 share = 1 atom', 13, f7A.ink, 'middle', '700'),
            t7a(320, 94, 'eight cells meet at a cube corner — the territory divides eight ways', 11.5, f7A.tealInk, 'middle'),
            b7a(40, 124, 560, 64, f7A.white, f7A.sep),
            t7a(320, 148, 'body centre: 1 site × 1 share = 1 whole atom', 13, f7A.ink, 'middle', '700'),
            t7a(320, 170, 'the centre atom lies wholly inside its own cell — no boundary runs through it', 11.5, f7A.tealInk, 'middle'),
            b7a(40, 200, 560, 56, f7A.panel, f7A.teal, 6),
            t7a(320, 224, 'bcc: 8 × 1/8 + 1 = 2 atoms per cell', 14, f7A.ink, 'middle', '700'),
            t7a(320, 246, 'z = 2 — the multiplier the density formula will take from this census', 12, f7A.tealInk, 'middle'),
            t7a(320, 284, 'sc z = 1 · bcc z = 2 · fcc z = 4 — one census, three counts', 12, f7A.ink, 'middle'),
          ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'A body-centred cubic metal has a unit-cell edge of 300 pm. Compute the nearest-neighbour distance (the touch line between neighbouring atoms), and state the direction along which the touch occurs.',
          solution: ['Identify the touch geometry: in bcc the corner atoms do not touch along the edge; each corner touches the body-centre atom along the body diagonal of the cube.', 'Run Pythagoras on the body diagonal: d = √(a² + a² + a²) = a√3 = √3 × 300 = 519.6 pm.', 'Halve the diagonal: the touch line runs corner to centre — exactly half the body diagonal — so NN = 519.6 ÷ 2 = 259.8 pm.', 'Confirm with the pinned factor: NN = 0.866 × 300 = 259.8 pm — the same verdict to four figures, diagonal route and factor route agreeing.', 'Contrast the false friend: the edge itself (300 pm) is about fifteen percent longer than the touch line — corner-corner contact does NOT occur in bcc.'],
          answer: 'NN = 0.866 × 300 pm = 259.8 pm ≈ 260 pm, along the body diagonal (corner to body centre)' },
        { q: 'A face-centred cubic metal has a unit-cell edge of 400 pm. Compute the nearest-neighbour distance, name the line the atoms touch along, and count how many atomic radii span the full face diagonal.',
          solution: ['Identify the touch geometry: in fcc each corner atom touches a face-centre atom along a face diagonal of the cube.', 'Run Pythagoras on the face diagonal: d = √(a² + a²) = a√2 = √2 × 400 = 565.7 pm.', 'Halve the diagonal: NN = 565.7 ÷ 2 = 282.8 pm, equivalently 0.7071 × 400 = 282.8 pm.', 'Count the radii: the touch line is two radii, so the full face diagonal spans four radii — 4r = a√2 — the relation the radius arithmetic of later lessons exploits.', 'Sanity-check against bcc: 0.7071a is shorter than the edge a, whereas the bcc touch line 0.866a is longer — fcc packs its contacts inside the edge, bcc outside it.'],
          answer: 'NN = 0.7071 × 400 pm = 282.8 pm ≈ 283 pm along the face diagonal; the full diagonal spans 4 radii (4r = a√2)' },
      ] },
      { level: 'L5', questions: [
        { q: 'A compound crystallises in a cubic cell carrying atoms at the eight corners, at the centres of all twelve edges, and one atom at the body centre. Count the atoms per cell, and state how much of the body-centre atom belongs to the cell.',
          solution: ['Price the corners: 8 corner sites × 1/8 share = 1 atom.', 'Price the edges: each edge-centre atom is straddled by the four cells that stack around that edge, so 12 edge sites × 1/4 share = 3 atoms.', 'Price the body: the centre atom is wholly interior — share 1 — so it contributes exactly 1 atom, all of it belonging to this cell alone.', 'Sum the census: 1 + 3 + 1 = 5 atoms per cell.', 'Audit the arithmetic: every share (1/8, 1/4, 1) came from counting the cells that meet at the position — corners 8, edges 4, interior 1 — so the integer total 5 passes the census check.'],
          answer: '8 × (1/8) + 12 × (1/4) + 1 × 1 = 1 + 3 + 1 = 5 atoms per cell; the body-centre atom belongs wholly to the cell (share 1)' },
        { q: 'Walk the coordination-number census for the three cubic cells: show, layer by layer, why an atom in a simple cubic array touches six neighbours, one in a body-centred array touches eight, and one in a face-centred (closest-packed) array touches twelve.',
          solution: ['Simple cubic: an atom touches four neighbours in its own layer — along the four perpendicular edge directions — plus one directly above and one directly below: 4 + 1 + 1 = six.', 'Body-centred cubic: the edge is too long for contact, so contacts run along body diagonals; each atom touches four atoms in the layer above and four in the layer below: 4 + 4 = eight.', 'Face-centred cubic (closest packing): the atom touches six in its own layer, three in the layer above and three in the layer below: 6 + 3 + 3 = twelve — the ceiling for identical spheres.', 'Rank the ladder: six, eight, twelve — the coordination number rises with packing tightness, and no equal-sphere arrangement exceeds twelve contacts.', 'Connect to the census: the same touch lines that set the coordination numbers set the nearest-neighbour distances — edge a, 0.866a, 0.7071a — so the distance factors and the neighbour counts are one geometry read two ways.'],
          answer: 'CN(simple cubic) = six; CN(bcc) = eight; CN(fcc/ccp) = twelve — counted layer by layer: 4 + 1 + 1, 4 + 4, 6 + 3 + 3',
          figures: [{ caption: 'the coordination-number census walk: sc counts 4 + 1 + 1 = six contacts, bcc 4 + 4 = eight, fcc 6 + 3 + 3 = twelve — contacts counted layer by layer, never sites per cell.', svg: fphys7A(640, 330, 'Coordination number census walk: simple cubic six contacts, bcc eight, fcc twelve', [
            t7a(320, 24, 'the coordination-number census walk', 15, f7A.ink, 'middle', '700'),
            b7a(40, 48, 560, 52, f7A.white, f7A.sep),
            t7a(320, 70, 'sc: 4 neighbours in its own layer + 1 above + 1 below = six', 12.5, f7A.ink, 'middle', '700'),
            t7a(320, 90, 'the touch lines are the cell edges — the loosest cubic packing', 11.5, f7A.tealInk, 'middle'),
            b7a(40, 108, 560, 52, f7A.white, f7A.sep),
            t7a(320, 130, 'bcc: 4 atoms in the layer above + 4 in the layer below = eight', 12.5, f7A.ink, 'middle', '700'),
            t7a(320, 150, 'no contacts in its own layer — the edge is too long for touching', 11.5, f7A.tealInk, 'middle'),
            b7a(40, 168, 560, 52, f7A.white, f7A.sep),
            t7a(320, 190, 'fcc: 6 in its own layer + 3 above + 3 below = twelve', 12.5, f7A.ink, 'middle', '700'),
            t7a(320, 210, 'the ceiling for identical spheres — closest packing, cubic or hexagonal', 11.5, f7A.tealInk, 'middle'),
            b7a(40, 232, 560, 56, f7A.panel, f7A.teal, 6),
            t7a(320, 256, 'CN: sc six · bcc eight · fcc twelve — count contacts, not sites', 13.5, f7A.ink, 'middle', '700'),
            t7a(320, 278, 'the ladder climbs with packing tightness: six, eight, twelve', 12, f7A.tealInk, 'middle'),
            t7a(320, 312, 'the ionic lessons ahead read the same ladder as 6:6, 8:8 and 4:4 structure types', 12, f7A.ink, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys701.ts P02 reads the ch.6-style seat-letter export name.

export const lessonFphys702: Lesson = {
  id: 'pchem-cubic-arithmetic',
  number: '7.2',
  title: 'The Cubic Arithmetic',
  concepts: ['packing efficiency: the filled fraction of the cell', 'PE(simple cubic) = π/6 = 52.36% ≈ 52.4 with 47.6% void', 'PE(bcc) = π√3/8 = 68.02% ≈ 68.0 with 32.0% void', 'PE(fcc / ccp) = π/(3√2) = 74.05% ≈ 74.0 with 26.0% void', 'radius relations: r = a/2 = 0.500a, r = √3a/4 = 0.4330a, r = a/(2√2) = 0.3536a', 'densities from the arithmetic: α-Po 9.16 g cm⁻³, Ca 1.53 g cm⁻³, Ag 10.5 g cm⁻³', 'the simple-cubic hypothesis falsified: nickel 2.23 against measured 8.90'],
  objectives: [
    'Compute the packing efficiency of each cubic cell from its census and its touch line — π/6 = 52.36% ≈ 52.4 for simple cubic, π√3/8 = 68.02% ≈ 68.0 for bcc, and π/(3√2) = 74.05% ≈ 74.0 for fcc — and quote the matching void fractions 47.6, 32.0 and 26.0 percent.',
    'Derive and use the three radius relations r = a/2 = 0.500a, r = √3a/4 = 0.4330a and r = a/(2√2) = 0.3536a, converting a measured edge into an atomic radius and back.',
    'Run the density walk end to end — census z, pm-to-cm conversion, cell volume a³, cell mass zM ÷ N_A, the quotient — reproducing the register values for α-polonium (9.16 g cm⁻³), calcium (1.53 g cm⁻³) and silver (10.5 g cm⁻³).',
    'Falsify a structure hypothesis with the same arithmetic: nickel proposed as simple cubic predicts 2.23 g cm⁻³ against a measured 8.90 g cm⁻³, and the factor of four is the fcc census speaking.',
    'Read the efficiency ladder 52.4 → 68.0 → 74.0 as physics, not trivia: coordination, void space and the close-packed ceiling that the ionic lessons of this chapter will price sphere by sphere.',
  ],
  prerequisites: ['pchem-unit-cell-grammar', 'pchem-catalysis-registers'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'Packing Efficiency: the Filled Fraction of the Cell' },
    { kind: 'para', text: 'The previous lesson built the grammar: cells, shares, the census that prices corner, edge, face and body positions into whole atoms per cell. This lesson puts numbers where the grammar was qualitative and asks the question a grocer asks every morning: how much of the box do the oranges actually fill? The answer is called the PACKING EFFICIENCY — the fraction of a unit cell’s volume that the spherical particles themselves occupy — and it is the single most quoted number in the solid-state chapter. Every structure in this book competes on it: metals choose their lattices by it, ionic crystals size their holes by its complement, and the whole hierarchy from loose to dense packing that runs through this chapter is measured on this one scale. The definition is deceptively simple. Take one unit cell; add up the volumes of the spheres that belong to it by the census — z spheres in all; divide by the cell’s own volume. Three numbers enter the arithmetic: the count z from the contribution census, the radius r from the touch-line geometry of the previous lesson, and the cell edge a that links them. Nothing else is needed, and everything else in the quantitative chapter — densities, hole sizes, radius ratios — is billed against the result.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-2-oranges.webp', alt: 'A wooden crate packed with identical oranges arranged in neat offset layers, each orange settled into the hollow between two oranges of the layer beneath, viewed from above', caption: 'grocers discovered packing efficiency long before crystallographers did: identical oranges dumped into a crate settle into offset layers, each fruit resting in the hollow between two fruits of the layer beneath — the closest-packed arrangement that books roughly three-quarters of the space, and the physical model for the 74.0 percent ceiling this lesson derives from the face-centred cubic cell.' },
    { kind: 'para', text: 'The crate in the image above is the lesson’s physical anchor, and it deserves a slow look. Poured at random, the oranges would settle into whichever local hollows they find first — and what they find, overwhelmingly, is the offset arrangement: each layer sits in the gaps of the layer below, fruit above hollow, hollow above fruit. Stack them instead in neat squared columns, one orange directly above another, and the crate visibly loosens — more air, more bruising, fewer fruit per box. The grocer’s two stacks are the lesson’s two extremes: the squared stack is the geometry of the simple cubic cell, the offset stack is the geometry of closest packing, and the difference between them is not a detail of fruit handling but a four-to-one ratio in leftover air that this lesson will compute exactly — 47.6 percent void against 26.0 percent void. Spheres are not oranges, but the arithmetic does not care: identical spheres in a gravitational field or in a chemical bond find the same economies, which is why the metals census of the previous lesson kept pointing at twelve neighbours and why the numbers in this lesson keep landing near the crate’s three-quarters.' },
    { kind: 'para', text: 'Set the definition down formally before computing anything. The packing efficiency (also called the packing fraction or the volume occupied) is PE = (z × the volume of one sphere) ÷ (the volume of the unit cell), where z is the number of spheres the census assigns to the cell and the sphere volume is the familiar four-thirds π r cubed. Its complement — one hundred percent minus the packing efficiency — is the VOID FRACTION, the share of the cell left empty, and the two numbers always move together: quote one and you have quoted both. The efficiency is a pure number, a ratio of two volumes, so the units of the edge cancel — but only if the same edge generates both volumes, which is exactly where the touch-line relations of the previous lesson enter. Each cubic cell touches along its own line (the edge for simple cubic, the body diagonal for bcc, the face diagonal for fcc), and each touch line converts the edge a into the radius r. Substitute that relation into the sphere volume, divide by a cubed, and every cell-specific detail falls away, leaving a closed-form constant: a multiple of π, the same for every simple-cubic crystal regardless of element. Three cells, three constants — the rest of this lesson computes them and then cashes them for densities.' },
    { kind: 'callout', tone: 'insight', title: 'One ratio, three constants, no exceptions', text: 'Notice what the packing arithmetic does NOT depend on: the element, the atomic mass, the temperature, the electronic structure. Once the cell is cubic and the particles are identical spheres touching along the touch line, the efficiency is pure geometry — π/6 for simple cubic, π√3/8 for bcc, π/(3√2) for fcc — identical for polonium, iron and copper alike. That is why the register can bank one ladder of constants for the whole periodic table, and why a measured density that disagrees with the geometry is information about the STRUCTURE, never about the arithmetic. The same divorce of geometry from chemistry returns later: the radius-ratio census sizes ionic holes with exactly these cubic constants.' },
    { kind: 'heading', text: 'The Three Packing Efficiencies' },
    { kind: 'para', text: 'Begin with the loosest rung. The simple cubic cell carries one sphere per cell (the census: 8 corners × 1/8 = 1) and touches along its edge, so a = 2r and r = a/2 = 0.500a. The sphere volume is (4/3)π(a/2)³ = (4/3)π a³/8 = πa³/6. The cell volume is a³. The quotient is π/6 = 0.5236 — a packing efficiency of 52.36 percent, quoted everywhere as ≈ 52.4 — and the void fraction, the complement, is 47.64 ≈ 47.6 percent. Read that number physically: in a simple-cubic crystal nearly half the volume is empty space. No metal chooses this arrangement if it can avoid it — the previous lesson noted that α-polonium is the lone metallic exception — and the reason is now a number: almost half the cell is air, the coordination count is a meagre six, and every atom hangs by contacts along the cell edges only. The efficiency and the coordination number tell the same story twice, which is a habit worth forming early: in this chapter every structural fact has a second witness in the arithmetic.' },
    { kind: 'para', text: 'The body-centred rung climbs by contact, not by census alone. The bcc cell carries two spheres per cell (8 corners × 1/8 = 1, plus the body centre × 1) and touches along the body diagonal: the corner-to-centre line spans two radii, and the full diagonal measures √3 a, so (√3/2) a = 2r and r = √3a/4 = 0.4330a. Two spheres of that radius fill 2 × (4/3)π(√3a/4)³ = 2 × (4/3)π × 3√3 a³/64 = π√3 a³/8. Divide by a³: the efficiency is π√3/8 = 0.6802 — 68.02 percent, quoted as ≈ 68.0 — and the void fraction falls to 32.0 percent. Two structural changes did all the work: the count rose from one sphere to two, and the touch line moved from the edge to the diagonal, which let the same edge shelter spheres of radius 0.4330a instead of 0.500a — smaller relative spheres, but more of them, and the empty share dropped by more than fifteen percentage points. The eight-contact coordination number of the previous lesson and this 68.0 belong to the same physics: the body-centre atom bought four neighbours above and four below at the price of leaving its own layer’s edges slack.' },
    { kind: 'figure', caption: 'the three packing efficiencies as one ladder: simple cubic π/6 = 52.36% ≈ 52.4, body-centred π√3/8 = 68.02% ≈ 68.0, face-centred π/(3√2) = 74.05% ≈ 74.0 — bar heights on one scale, with the census and radius relation printed under each rung and the void fraction waiting as the complement of each bar.', svg: fphys7B(680, 396, 'Packing efficiency ladder: three vertical bars for simple cubic at 52.36 percent, body centred at 68.02 percent and face centred at 74.05 percent, with census labels beneath each bar and a verdict line', [
      t7b(340, 26, 'the three packing efficiencies — the cubic ladder', 15, f7B.ink, 'middle', '700'),
      t7b(340, 46, 'filled fraction of the cell volume, from the census and the touch line', 11.5, f7B.tealInk, 'middle'),
      l7b(80, 252.3, 640, 252.3, f7B.sep, 1, '4 4'), t7b(72, 256, '25', 10.5, f7B.tealInk, 'end'),
      l7b(80, 174.5, 640, 174.5, f7B.sep, 1, '4 4'), t7b(72, 178.5, '50', 10.5, f7B.tealInk, 'end'),
      l7b(80, 96.8, 640, 96.8, f7B.sep, 1, '4 4'), t7b(72, 100.8, '75', 10.5, f7B.tealInk, 'end'),
      l7b(80, 330, 640, 330, f7B.ink, 2.2),
      b7b(145, 167.5, 90, 162.5, f7B.mid, f7B.ink, 3),
      t7b(190, 155, '52.36% ≈ 52.4', 12.5, f7B.ink, 'middle', '700'),
      b7b(315, 118.9, 90, 211.1, f7B.teal, f7B.tealInk, 3),
      t7b(360, 107, '68.02% ≈ 68.0', 12.5, f7B.tealInk, 'middle', '700'),
      b7b(485, 100, 90, 230, f7B.amber, f7B.orange, 3),
      t7b(530, 88, '74.05% ≈ 74.0', 12.5, f7B.orange, 'middle', '700'),
      t7b(190, 352, 'simple cubic', 12.5, f7B.ink, 'middle', '700'),
      t7b(360, 352, 'body-centred', 12.5, f7B.ink, 'middle', '700'),
      t7b(530, 352, 'face-centred (ccp)', 12.5, f7B.ink, 'middle', '700'),
      t7b(190, 370, 'z = 1 · r = a/2 = 0.500a', 11, f7B.tealInk, 'middle'),
      t7b(360, 370, 'z = 2 · r = 0.4330a', 11, f7B.tealInk, 'middle'),
      t7b(530, 370, 'z = 4 · r = 0.3536a', 11, f7B.tealInk, 'middle'),
      t7b(340, 388, 'the ladder climbs 52.4 → 68.0 → 74.0 — and 74.0 is the ceiling for identical spheres', 12, f7B.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The bars in the figure above are the lesson’s headline, and the third bar has not yet been earned — the face-centred efficiency needs a derivation of its own, which this lesson performs in full below. But read the two earned bars against each other first, because the comparison is the physics. The climb from 52.4 to 68.0 cost one interior atom and a change of touch line; the further climb to 74.0 costs six face sites and a still smaller relative radius, 0.3536a — and yet the cell ends up fuller, not emptier, because four spheres in the same edge-length cube simply overpower the shrinkage. That inversion (smaller spheres, fuller cell) is the single most counter-intuitive result in the chapter, and it is worth memorising as a slogan: close packing is bought with MORE spheres of SMALLER relative size, never with bigger spheres. The ladder also fixes an order of preference that metals obey in reality: given the choice, atoms fall into the densest arrangement available, which is why the metals census of the previous lesson listed simple cubic as a rarity of one element and closest packing as the arrangement of roughly two-thirds of all metals.' },
    { kind: 'callout', tone: 'warn', title: 'Efficiency slips that cost marks', text: 'Slip one: quoting the VOID fraction as the efficiency — 47.6, 32.0 and 26.0 are the empty shares; the efficiencies are their complements 52.4, 68.0 and 74.0, and the examiner reads a quoted 47.6 percent packing efficiency as a definition not learnt. Slip two: rounding before the quotient — compute π/6 = 0.5236 then convert to 52.36 ≈ 52.4; rounding the sphere volume early lands on 52.5 or 51.9 and loses the method mark. Slip three: carrying the wrong radius relation across cells — using 0.500a for bcc or 0.4330a for fcc poisons every downstream number, because the radius relation is the only cell-specific input. Slip four: quoting 74.0 for the hexagonal close-packed arrangement as if it were a DIFFERENT number — hcp shares the closest-packed ceiling 74.05 with fcc, as a later lesson verifies sphere for sphere; the two structures differ in stacking sequence, not in density.' },
    { kind: 'heading', text: 'The Radius Relations' },
    { kind: 'para', text: 'Everything in the packing arithmetic flows through one set of three ratios, so bank them cleanly before any density walk. The relations come straight from the touch lines of the previous lesson, one Pythagoras run each. Simple cubic touches along the edge: a = 2r, so r = a/2 = 0.500a. Body-centred cubic touches along the body diagonal, which measures √3 a for a cube; the contact runs over its first half, corner to centre, so (√3/2)a = 2r and r = √3a/4 = 0.4330a (a four-decimal witness: 0.4330). Face-centred cubic touches along the face diagonal, which measures √2 a; the contact runs corner to face centre over its half, so (√2/2)a = 2r, giving r = a/√2 ÷ 2 = a/(2√2) = 0.3536a (and 0.3536 is the four-decimal form to carry). Two habits make these ratios usable rather than decorative: quote them to four decimals (0.4330, 0.3536) because density walks amplify small errors through the cube, and always re-derive rather than recall — each is one square-root identity away from its touch line, and the re-derivation is the check that the right cell is being priced.' },
    { kind: 'figure', caption: 'the three radius relations read off their touch lines: simple cubic r = a/2 = 0.500a along the edge, body-centred r = √3a/4 = 0.4330a along half the body diagonal, face-centred r = a/(2√2) = 0.3536a along half the face diagonal — one Pythagoras run per cell, four decimals each, the only cell-specific inputs the packing arithmetic needs.', svg: fphys7B(680, 430, 'Radius relations in three panels: simple cubic edge halved, body centred cube with body diagonal half marked, face centred face diagonal half marked, each with a pill label for the radius relation', [
      t7b(340, 26, 'the radius relations — r from a, one touch line per cell', 15, f7B.ink, 'middle', '700'),
      b7b(28, 56, 204, 264, f7B.white, f7B.sep, 6),
      t7b(130, 80, 'simple cubic', 13, f7B.mid, 'middle', '700'),
      l7b(80, 130, 180, 130, f7B.ink, 2), l7b(180, 130, 180, 230, f7B.ink, 2), l7b(180, 230, 80, 230, f7B.ink, 2), l7b(80, 230, 80, 130, f7B.ink, 2),
      l7b(80, 130, 180, 130, f7B.amber, 4.5),
      d7b(80, 130, f7B.mid), d7b(180, 130, f7B.mid), d7b(180, 230, f7B.mid), d7b(80, 230, f7B.mid),
      d7b(130, 130, f7B.orange),
      l7b(80, 258, 180, 258, f7B.orange, 1.2), l7b(80, 252, 80, 264, f7B.orange, 1.2), l7b(130, 252, 130, 264, f7B.orange, 1.2), l7b(180, 252, 180, 264, f7B.orange, 1.2),
      t7b(130, 282, 'edge = 2r — corners touch along it', 11, f7B.ink, 'middle'),
      b7b(56, 292, 148, 20, f7B.panel, f7B.amber, 9),
      t7b(130, 306, 'r = a/2 = 0.500a', 11, f7B.ink, 'middle', '700'),
      b7b(238, 56, 204, 264, f7B.white, f7B.sep, 6),
      t7b(340, 80, 'body-centred', 13, f7B.tealInk, 'middle', '700'),
      l7b(288, 130, 368, 130, f7B.ink, 2), l7b(368, 130, 368, 210, f7B.ink, 2), l7b(368, 210, 288, 210, f7B.ink, 2), l7b(288, 210, 288, 130, f7B.ink, 2),
      l7b(300, 118, 380, 118, f7B.teal, 1.4), l7b(380, 118, 380, 198, f7B.teal, 1.4), l7b(380, 198, 300, 198, f7B.teal, 1.4), l7b(300, 198, 300, 118, f7B.teal, 1.4),
      l7b(288, 130, 300, 118, f7B.teal, 1.4), l7b(368, 130, 380, 118, f7B.teal, 1.4), l7b(368, 210, 380, 198, f7B.teal, 1.4), l7b(288, 210, 300, 198, f7B.teal, 1.4),
      l7b(288, 210, 380, 118, f7B.amber, 1.8, '5 4'),
      l7b(288, 210, 334, 164, f7B.orange, 4),
      c7b(334, 164, 6, f7B.tealInk),
      d7b(288, 210, f7B.mid), d7b(380, 118, f7B.mid), d7b(380, 198, f7B.mid), d7b(300, 198, f7B.mid), d7b(300, 118, f7B.mid), d7b(368, 130, f7B.mid), d7b(368, 210, f7B.mid), d7b(288, 130, f7B.mid),
      t7b(340, 238, 'body diagonal √3a — touch on its half', 11, f7B.ink, 'middle'),
      t7b(340, 256, '(√3/2)a = 2r', 11, f7B.ink, 'middle'),
      b7b(264, 292, 152, 20, f7B.panel, f7B.teal, 9),
      t7b(340, 306, 'r = √3a/4 = 0.4330a', 11, f7B.ink, 'middle', '700'),
      b7b(448, 56, 204, 264, f7B.white, f7B.sep, 6),
      t7b(550, 80, 'face-centred', 13, f7B.amber, 'middle', '700'),
      l7b(498, 130, 598, 130, f7B.ink, 2), l7b(598, 130, 598, 230, f7B.ink, 2), l7b(598, 230, 498, 230, f7B.ink, 2), l7b(498, 230, 498, 130, f7B.ink, 2),
      l7b(498, 130, 598, 230, f7B.amber, 1.8, '5 4'),
      l7b(498, 130, 548, 180, f7B.orange, 4),
      d7b(548, 180, f7B.mid, 6),
      d7b(498, 130, f7B.mid), d7b(598, 130, f7B.mid), d7b(598, 230, f7B.mid), d7b(498, 230, f7B.mid),
      t7b(550, 252, 'face diagonal √2a — touch on its half', 11, f7B.ink, 'middle'),
      t7b(550, 270, '(√2/2)a = 2r', 11, f7B.ink, 'middle'),
      b7b(470, 292, 160, 20, f7B.panel, f7B.orange, 9),
      t7b(550, 306, 'r = a/(2√2) = 0.3536a', 11, f7B.ink, 'middle', '700'),
      b7b(90, 340, 500, 56, f7B.panel, f7B.teal, 6),
      t7b(340, 364, 'smaller relative spheres, fuller cell: 0.500a → 0.4330a → 0.3536a', 12.5, f7B.ink, 'middle', '700'),
      t7b(340, 384, 'the shrink is paid for by the census: 1 → 2 → 4 spheres per cell', 11.5, f7B.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The figure above puts the three relations on one drawing, and its third panel explains the inversion that the efficiency ladder set up. In the face-centred cell the touch line has moved to the SHORTEST available diagonal — the face diagonal, shorter than the body diagonal — so the radius the edge can afford shrinks to 0.3536a, the smallest of the three. Small relative spheres would seem to mean less filled volume, yet the face-centred cell is the fullest of all: the same cube now carries four spheres (eight corner shares plus six half-face shares) instead of two, and four spheres at 0.3536a outweigh two at 0.4330a and one at 0.500a by a margin the derivation below prices exactly. The panels also show why the relations cannot be swapped: each touch line is drawn on its own cell, and mixing them — pricing an fcc cell with the body diagonal, or a bcc cell with the edge — is the commonest source of wrong efficiencies in examination scripts. One cell, one touch line, one ratio: the discipline is three lines long and saves every downstream number.' },
    { kind: 'para', text: 'Before the derivation, cash the relations once in their easiest direction — edge to radius — because the same three moves return with interest in the density walks. Given a measured edge, the radius is one division away: a simple-cubic edge of 336 pm means r = 336 ÷ 2 = 168 pm; a face-centred edge of 558.8 pm means r = 558.8 ÷ 2.8284 = 197.6 pm; a face-centred edge of 409 pm means r = 409 ÷ 2.8284 = 144.6 pm. The reverse direction is just as useful and slightly subtler: given a tabulated radius, multiply to recover the edge (r × 2 for simple cubic, r × 2√2 for face-centred), which is how a predicted cell edge is checked against a diffraction measurement. Notice what the middle relation, 0.4330a, implies about body-centred metals: their nearest neighbours lie FARTHER apart than their own cell edges are long — the touch line 0.866a of the previous lesson exceeds the edge a — so bcc crystals look loose in photographs precisely because their contact network runs diagonally through the cell while the edge carries no contact at all. Every one of these readings is the radius relation speaking.' },
    { kind: 'heading', text: 'The fcc Packing Efficiency, Derived' },
    { kind: 'derivation', title: 'Packing efficiency of the face-centred cubic cell, step by step', statement: 'The face-centred cubic cell is the closest-packed rung of the cubic ladder, and its efficiency is the number every later lesson quotes as the ceiling. The derivation runs the full template — census, touch line, cube, sum, quotient — and ends on a closed-form constant: π divided by three root two. The simple-cubic and body-centred efficiencies (π/6 and π√3/8) are the same template with a one-sphere and a two-sphere census, already computed above; this derivation earns the third bar honestly, one auditable step at a time.', steps: [
      { label: 'Census the cell', explanation: 'Eight corner atoms at 1/8 each and six face atoms at 1/2 each — the contribution census of the previous lesson, applied and summed.', formula: 'z = 8 \\times \\tfrac{1}{8} + 6 \\times \\tfrac{1}{2} = 1 + 3 = 4' },
      { label: 'Seat the touch line', explanation: 'In fcc the corner atom touches the face-centre atom along the face diagonal, which measures √2 a; the contact spans two radii over the diagonal’s first half, corner to face centre.', formula: 'a\\sqrt{2} = 4r \\quad\\Rightarrow\\quad r = \\frac{a}{2\\sqrt{2}} = 0.3536\\,a' },
      { label: 'Cube the radius relation', explanation: 'The sphere volume needs r cubed, so cube the relation first — the denominator doubles the root’s power and the algebra must be exact, not rounded.', formula: 'r^{3} = \\left(\\frac{a}{2\\sqrt{2}}\\right)^{3} = \\frac{a^{3}}{8 \\times 2\\sqrt{2}} = \\frac{a^{3}}{16\\sqrt{2}}' },
      { label: 'Sum the sphere volumes', explanation: 'Four spheres, each four-thirds π times the cubed radius — the count from step one multiplies the volume from step three, and the product simplifies to a single fraction of a cubed.', formula: '4 \\times \\frac{4}{3}\\pi r^{3} = \\frac{16\\pi}{3} \\times \\frac{a^{3}}{16\\sqrt{2}} = \\frac{\\pi\\,a^{3}}{3\\sqrt{2}}' },
      { label: 'Divide by the cell volume', explanation: 'The cell is a cube of edge a, so its volume is a cubed; the quotient cancels a cubed entirely, leaving the closed-form constant — no edge, no element, pure geometry.', formula: '\\text{PE} = \\frac{\\pi a^{3} / (3\\sqrt{2})}{a^{3}} = \\frac{\\pi}{3\\sqrt{2}} = 0.7405' },
      { label: 'Convert to a percentage', explanation: 'Multiply by one hundred and quote both the exact figure and the register rounding — and take the complement to bank the void fraction in the same breath.', formula: '\\text{PE} = 0.7405 \\times 100\\% = 74.05\\% \\approx 74.0\\% \\quad (\\text{void} = 26.0\\%)' },
    ], result: 'PE(fcc) = π/(3√2) = 74.05% ≈ 74.0, void 26.0 — the closest-packed ceiling of the cubic ladder, earned from the census z = 4 and the face-diagonal touch line alone; the same template with z = 1, r = a/2 gives π/6 = 52.4 and with z = 2, r = √3a/4 gives π√3/8 = 68.0.' },
    { kind: 'para', text: 'The derivation is worth memorising as a PROCEDURE rather than a result, because the procedure is reused verbatim twice more in this lesson’s exercises and once more in the density section. Its five moves — census, touch line, cube the relation, sum the sphere volumes, divide by a cubed — contain exactly one place where a cell-specific decision is made (the touch line in step two) and one place where census discipline enters (step one); everything else is bookkeeping that no cell can alter. That is also why the result deserves its rounding discipline: the exact quotient π/(3√2) evaluates to 0.74048, which converts to 74.048 percent and is quoted in every register as 74.05 ≈ 74.0 — and the void fraction 25.95 is quoted as 26.0. Quote the four-significant form when the argument needs precision and the rounded form when the argument needs memory; never quote 74 for bcc or 68 for fcc, since the two constants differ by six full percentage points and no rounding survives that confusion.' },
    { kind: 'para', text: 'With the ceiling earned, the three void fractions can be read as a family rather than as three loose numbers. Simple cubic leaves 47.6 percent of its cell empty — nearly half; body-centred leaves 32.0; face-centred leaves 26.0. The gaps between the rungs (15.6 points from sc to bcc, 6.0 from bcc to fcc) say something structural: the first climb is cheap, bought with one interior atom and a diagonal touch line, while the second climb is expensive, bought only by rebuilding the whole cell around face sites — which is why some metals compromise on bcc (iron among them at the right temperatures) rather than pay the full close-packed price. The void fraction is also, literally, where the rest of this chapter lives: those empty percentages are not dead space but the HOLES in which smaller ions can sit, and the ionic lessons ahead will size those holes — tetrahedral and octahedral — directly from the geometry this lesson has priced. The figure below banks the three complements on one map so the family reads at a glance.' },
    { kind: 'figure', caption: 'the void-fraction map — the empty share of each cubic cell: simple cubic 47.6 percent void, body-centred 32.0 percent void, face-centred 26.0 percent void; the filled segment of each bar carries the packing efficiency of this lesson and the pale remainder is the hole space the ionic lessons ahead will price.', svg: fphys7B(680, 310, 'Void fraction map: three horizontal bars showing filled fractions 52.4, 68.0 and 74.0 percent in green with void remainders 47.6, 32.0 and 26.0 percent in pale panel fill, with a verdict line on the hole census', [
      t7b(340, 26, 'the void-fraction map — the empty share of each cell', 15, f7B.ink, 'middle', '700'),
      t7b(96, 78, 'simple cubic', 12.5, f7B.ink, 'end', '700'),
      b7b(110, 62, 220, 30, f7B.mid, f7B.ink, 3),
      b7b(330, 62, 200, 30, f7B.panel2, f7B.sep, 3),
      t7bw(220, 81, 'filled 52.4%', 11.5, f7B.white, 'middle', '700'),
      t7b(430, 81, 'void 47.6%', 11.5, f7B.ink, 'middle', '700'),
      t7b(96, 138, 'body-centred', 12.5, f7B.ink, 'end', '700'),
      b7b(110, 122, 285, 30, f7B.teal, f7B.tealInk, 3),
      b7b(395, 122, 135, 30, f7B.panel2, f7B.sep, 3),
      t7bw(252, 141, 'filled 68.0%', 11.5, f7B.white, 'middle', '700'),
      t7b(462, 141, 'void 32.0%', 11.5, f7B.ink, 'middle', '700'),
      t7b(96, 198, 'face-centred', 12.5, f7B.ink, 'end', '700'),
      b7b(110, 182, 311, 30, f7B.amber, f7B.orange, 3),
      b7b(421, 182, 109, 30, f7B.panel2, f7B.sep, 3),
      t7bw(265, 201, 'filled 74.0%', 11.5, f7B.white, 'middle', '700'),
      t7b(475, 201, 'void 26.0%', 11.5, f7B.ink, 'middle', '700'),
      l7b(110, 228, 530, 228, f7B.ink, 1.6),
      t7b(110, 246, '0%', 10.5, f7B.tealInk, 'middle'), t7b(320, 246, '50%', 10.5, f7B.tealInk, 'middle'), t7b(530, 246, '100%', 10.5, f7B.tealInk, 'middle'),
      b7b(90, 258, 560, 40, f7B.panel, f7B.teal, 6),
      t7b(370, 278, 'the pale remainders are not waste: they are the holes the ionic lessons price (7.5)', 12, f7B.ink, 'middle', '700'),
      t7b(370, 292, '26.0 percent of the closest-packed cell is the hole system tetrahedral + octahedral', 11, f7B.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The map above turns the three complements into one visual habit: every bar is a whole cell, the solid segment is where the spheres are, and the pale remainder is where everything else in this chapter happens. Fix the largest remainder first — the simple-cubic 47.6 — because it explains, better than any prose, why the structure is a periodic-table rarity: a lattice that wastes nearly half its volume can hold only a lattice whose bonding tolerates slack, and α-polonium’s is the only metallic answer on record. The body-centred 32.0 is the working compromise of the transition metals. The face-centred 26.0 is the state of the art among cubic cells, and its remainder is exactly the hole inventory — one octahedral plus two tetrahedral holes per sphere, as the void census of the radius-ratio lesson will count — that lets a rock-salt crystal pack two different ion sizes into one lattice without either ion touching its own kind. When the ionic lessons quote hole sizes as fractions of the sphere radius, the fractions come from the geometry of THIS figure’s pale remainders; nothing in the chain is new, only re-directed.' },
    { kind: 'heading', text: 'Densities from the Arithmetic' },
    { kind: 'para', text: 'The efficiency ladder becomes laboratory physics the moment a molar mass steps into the census. The master formula reads d = z M ÷ (a³ N_A): the cell holds z atoms (the census), each atom weighs M ÷ N_A grams (molar mass over Avogadro’s number), and the cell measures a³ in cubic centimetres — so the quotient is a density in grams per cubic centimetre, with the edge converted from picometres to centimetres (divide by 10¹⁰) BEFORE cubing. Every number in that formula has already been built in this chapter: z comes from the contribution census, a comes from the diffraction measurement or from the radius relation run in reverse, and the packing efficiencies of this lesson are the cross-check that the cell is what it claims to be. The table below banks the whole cubic family on one page — cell, census count, radius relation, efficiency and void fraction — because every density walk of this and the next lesson opens by quoting two of its columns.' },
    { kind: 'table', caption: 'the cubic families banked: for each cell the census count z, the radius relation that converts edge to radius, the packing efficiency derived in this lesson, and the void fraction — the five columns every density walk and every hole calculation in this chapter quotes', head: ['cell', 'atoms per cell (z)', 'radius relation', 'packing efficiency', 'void fraction'], rows: [
      ['simple cubic (sc)', '1', 'r = a/2 = 0.500a', 'π/6 = 52.36% ≈ 52.4%', '47.6%'],
      ['body-centred cubic (bcc)', '2', 'r = √3a/4 = 0.4330a', 'π√3/8 = 68.02% ≈ 68.0%', '32.0%'],
      ['face-centred cubic (fcc / ccp)', '4', 'r = a/(2√2) = 0.3536a', 'π/(3√2) = 74.05% ≈ 74.0%', '26.0%'],
    ] },
    { kind: 'para', text: 'Now run the walk that made the register. Alpha-polonium is the one simple-cubic metal, measured with edge a = 336 pm, molar mass M = 209 g mol⁻¹, and the census says z = 1. Convert the edge first: a = 336 × 10⁻¹⁰ cm = 3.36 × 10⁻⁸ cm. Cube it: the cell volume is (3.36 × 10⁻⁸)³ = 3.79 × 10⁻²³ cm³. Weigh the cell: one atom of molar mass 209 over Avogadro’s number gives m = 209 ÷ 6.022 × 10²³ = 3.47 × 10⁻²² g. Divide: d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³ — the register value, and the density that certifies the cell: a simple-cubic proposal that produced 9.16 for polonium would be confirmed on the spot. The same edge also prices the radius through this lesson’s relation: r = a/2 = 336 ÷ 2 = 168 pm. Two numbers from one measurement, and both are engine-pinned: 9.16 and 168. The figure below walks the ledger row by row, and the pattern of those rows — convert, cube, weigh, divide — is identical for every cell that follows.' },
    { kind: 'figure', caption: 'the alpha-polonium density walk as a ledger: edge 336 pm converted to 3.36 × 10⁻⁸ cm, cell volume 3.79 × 10⁻²³ cm³, one-atom mass 3.47 × 10⁻²² g, and the quotient 9.16 g cm⁻³ — with the radius r = a/2 = 168 pm banked from the same edge in the verdict box.', svg: fphys7B(680, 344, 'Alpha polonium density walk: five ledger rows from edge 336 picometres to density 9.16 grams per cubic centimetre, with an arrow down the left margin and a verdict box adding radius 168 picometres', [
      t7b(340, 26, 'the α-Po density walk — one edge, two register numbers', 15, f7B.ink, 'middle', '700'),
      b7b(150, 48, 500, 44, f7B.white, f7B.sep),
      t7b(400, 68, 'edge: a = 336 pm — the measured simple-cubic cell', 13, f7B.ink, 'middle', '700'),
      t7b(400, 85, 'z = 1 (census: 8 corners × 1/8)', 11, f7B.tealInk, 'middle'),
      a7b(120, 92, 120, 132, f7B.amber, 2.5),
      b7b(150, 96, 500, 44, f7B.white, f7B.sep),
      t7b(400, 116, 'convert: a = 3.36 × 10⁻⁸ cm (1 pm = 10⁻¹⁰ cm)', 13, f7B.ink, 'middle', '700'),
      t7b(400, 133, 'convert BEFORE cubing — the pm-to-cm bookkeeping', 11, f7B.tealInk, 'middle'),
      a7b(120, 140, 120, 180, f7B.amber, 2.5),
      b7b(150, 144, 500, 44, f7B.white, f7B.sep),
      t7b(400, 164, 'volume: V = a³ = (3.36 × 10⁻⁸)³ = 3.79 × 10⁻²³ cm³', 13, f7B.ink, 'middle', '700'),
      t7b(400, 181, 'three factors of 3.36 and three of 10⁻⁸', 11, f7B.tealInk, 'middle'),
      a7b(120, 188, 120, 228, f7B.amber, 2.5),
      b7b(150, 192, 500, 44, f7B.white, f7B.sep),
      t7b(400, 212, 'mass: m = 1 × 209 ÷ 6.022 × 10²³ = 3.47 × 10⁻²² g', 13, f7B.ink, 'middle', '700'),
      t7b(400, 229, 'z = 1 sphere per cell × M ÷ N_A', 11, f7B.tealInk, 'middle'),
      a7b(120, 236, 120, 276, f7B.amber, 2.5),
      b7b(150, 240, 500, 44, f7B.panel, f7B.orange, 6),
      t7b(400, 260, 'density: d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³', 13.5, f7B.ink, 'middle', '700'),
      t7b(400, 277, 'mass over volume — the register value, certified', 11, f7B.tealInk, 'middle'),
      b7b(150, 296, 500, 40, f7B.panel, f7B.teal, 6),
      t7b(400, 316, 'radius from the same edge: r = a/2 = 336 ÷ 2 = 168 pm', 12.5, f7B.ink, 'middle', '700'),
      t7b(400, 330, 'the touch line is the edge itself — the sc relation', 11, f7B.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The ledger in the figure above generalises by changing exactly one input per metal: the census z and the radius relation travel together with the cell type, while the convert-cube-weigh-divide spine never moves. Calcium changes the cell, not the spine: calcium packs face-centred cubic with measured edge a = 558.8 pm and molar mass 40.078, the census gives z = 4, and the walk returns d = 4 × 40.078 ÷ (6.022 × 10²³ × (5.588 × 10⁻⁸)³) = 1.53 g cm⁻³ with radius r = a/(2√2) = 197.6 pm — both register. Silver changes only the arithmetic’s inputs again: face-centred with edge 409 pm, the same z = 4 census, radius r = 409 ÷ 2.8284 = 144.6 pm and density 10.5 g cm⁻³. Three metals, three edges, one template — and the template is now trusted enough to run in the only direction harder than forward: given a measured density and an element, PROPOSE the cell, compute, and keep only the proposal that survives. The example below runs silver end to end as the worked template; the exercises then turn the template on a hypothesis that deserves to die.' },
    { kind: 'example', title: 'One edge, two register numbers — silver, worked end to end', steps: [
      'Set the cell: silver packs face-centred cubic with measured edge a = 409 pm. Quote the census first: z = 8 × (1/8) + 6 × (1/2) = 4 atoms per cell.',
      'Convert the edge before cubing: a = 409 pm = 4.09 × 10⁻⁸ cm, so the cell volume is V = a³ = (4.09 × 10⁻⁸)³ = 6.84 × 10⁻²³ cm³.',
      'Price the radius from the touch line: fcc touches along half the face diagonal, so r = a/(2√2) = 409 ÷ 2.8284 = 144.6 pm — the first register number.',
      'Weigh the cell: m = z × M ÷ N_A = 4 × 107.868 ÷ 6.022 × 10²³ = 7.17 × 10⁻²² g of silver per cell.',
      'Divide mass by volume: d = 7.17 × 10⁻²² ÷ 6.84 × 10⁻²³ = 10.5 g cm⁻³ — the second register number, and the density that certifies the fcc proposal.',
      'Cross-check with the efficiency: an fcc cell must fill 74.0 percent of its volume; the measured density landing on 10.5 with z = 4 and r = 144.6 pm is that efficiency wearing units.',
    ], answer: 'r = 409 ÷ (2√2) = 144.6 pm; d = 4 × 107.868 ÷ (6.022 × 10²³ × (4.09 × 10⁻⁸)³) = 10.5 g cm⁻³ — both register values from one edge and one census.' },
    { kind: 'callout', tone: 'historical', title: 'Kepler’s crates and the price of a conjecture', text: 'The question “how tightly can identical spheres pack?” is old enough to have a patron saint: in 1611 Johannes Kepler asserted that the offset, closest-packed arrangement fills about three-quarters of space and that nothing does better — his crate-of-cannonballs claim, made four centuries before the crystallography that made it physical. The assertion resisted proof for 398 years (the computer-assisted proof landed in 2014 and remains debated in form), but chemistry never waited for it: face-centred cubic and its hexagonal twin were measured at 74.05 percent by X-ray diffraction, and the grocers’ crates in the lesson’s opening image had run the experiment empirically for centuries. Barlow’s 1883 stacking diagrams — drawn for salts, not metals — are the direct ancestors of this lesson’s derivation. What Kepler guessed, the cubic arithmetic prices.' },
    { kind: 'heading', text: 'The Arithmetic Sealed' },
    { kind: 'para', text: 'Seal the lesson with its hardest use — the falsification of a structure hypothesis, which is where the arithmetic stops describing and starts deciding. Nickel presents the case: measured edge a = 352.4 pm, molar mass 58.7, measured density 8.90 g cm⁻³. A student proposes simple cubic, z = 1. Run the template honestly: a = 3.524 × 10⁻⁸ cm, cell volume (3.524 × 10⁻⁸)³ = 4.38 × 10⁻²³ cm³, cell mass 58.7 ÷ 6.022 × 10²³ = 9.75 × 10⁻²³ g, predicted density 2.23 g cm⁻³. The measured 8.90 is almost exactly FOUR times the prediction — and the factor of four is not noise, it is a census: four atoms per cell is the face-centred count, and 4 × 2.23 = 8.90 closes the books. The sc hypothesis is ruled out, nickel is certified as cubic closest-packed (the OpenStax metals census agrees, listing Ni among the CCP metals), and the density formula has done what density formulas do best: one measured number, two rival censuses, only one survivor.' },
    { kind: 'para', text: 'Recite the whole lesson as one card before moving on. The efficiencies: simple cubic π/6 = 52.36 ≈ 52.4 percent, body-centred π√3/8 = 68.02 ≈ 68.0 percent, face-centred π/(3√2) = 74.05 ≈ 74.0 percent — the ceiling for identical spheres, shared with hexagonal close packing. The void fractions, their complements: 47.6, 32.0 and 26.0 percent. The radius relations that feed every walk: r = a/2 = 0.500a, r = √3a/4 = 0.4330a, r = a/(2√2) = 0.3536a. The density template: convert the edge pm → cm, cube, weigh z atoms, divide — producing 9.16 for α-polonium (r = 168 pm), 1.53 for calcium (r = 197.6 pm), 10.5 for silver (r = 144.6 pm), and the 2.23-against-8.90 falsification for nickel. Where the chapter goes next is already visible in this card: the 26.0 percent remainder of the closest-packed cell is the hole inventory the radius-ratio lesson prices (tetrahedral and octahedral holes, radius-ratio windows, the 6:6 and 8:8 structures), and the density template returns as its own lesson with reverse runs — molar masses and edges back-computed from measured densities. Nothing later contradicts this lesson; everything later quotes it.' },
    { kind: 'para', text: 'Roll-call the numbers one final time, because they are the lesson’s witnesses and every later lesson subpoenas them by name. The efficiencies: 52.4 for simple cubic, 68.0 for body-centred, 74.0 for face-centred — with their void complements 47.6, 32.0 and 26.0. The radius factors at four decimals: 0.4330 along the body diagonal, 0.3536 along the face diagonal, with 0.500 as the edge’s own share. The density registers and the radii they carried: α-polonium 9.16 with r = 168 pm, calcium 1.53 with r = 197.6 pm, silver 10.5 with r = 144.6 pm. And the falsification that proved the template can judge as well as compute: nickel predicted at 2.23 if simple cubic, measured at 8.90, verdict fcc. Say them aloud once and the coming lessons will feel like reunions — the hole census greets the 26.0, the radius-ratio windows greet the 0.3536, and the density lesson greets the whole walk it inherits.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the cubic arithmetic', text: 'Four standard costumes. Costume one: derive an efficiency — the marks sit in the five derivation moves (census, touch line, cube, sum, quotient); an answer of 74.0 without the face-diagonal step is a memorised figure and scores half. Costume two: the density walk — α-Po to 9.16, Ca to 1.53, Ag to 10.5 — where the method mark lives in the pm-to-cm conversion BEFORE cubing; failing to convert costs the whole walk, not just a slip. Costume three: the hypothesis test — the nickel pattern (predict 2.23, measure 8.90, conclude z = 4) generalises to any element and any proposed z; the examiner wants the ratio measured ÷ predicted compared against candidate census ratios 1, 2, 4. Costume four: the radius relation — given an edge, produce the radius to four decimals (0.4330a, 0.3536a carry precision marks). In every costume the engine truth is fixed: 52.4, 68.0, 74.0; 47.6, 32.0, 26.0; 9.16, 1.53, 10.5 — quote the register and show the template.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Identical spheres pack in a simple cubic cell: atoms touch along the edge, r = a/2, z = 1. What fraction of the cell’s volume do the spheres fill?',
        options: ['π/6 = 52.36% ≈ 52.4% — one sphere of radius a/2 inside a cube of edge a', 'π√3/8 = 68.02% ≈ 68.0% — the body-centred rung of the ladder', 'π/(3√2) = 74.05% ≈ 74.0% — the closest-packed ceiling', '47.6% — the share of the cell the spheres leave empty'],
        answer: 0,
        explain: 'One sphere of radius a/2 fills (4/3)π(a/2)³ = πa³/6 of the cell a³, so the efficiency is π/6 = 52.36% ≈ 52.4 (option A). Option B is the bcc efficiency with a two-sphere census, option C the fcc ceiling derived in this lesson, and option D quotes the VOID fraction — the complement 47.6% — mistaking the empty share for the filled share.' },
      { q: 'In a body-centred cubic cell the atoms touch along the body diagonal. Which radius relation follows from that touch line?',
        options: ['r = √3a/4 = 0.4330a — the contact runs over half the body diagonal, and that half spans two radii', 'r = a/2 = 0.500a — the edge is the touch line, as in simple cubic', 'r = a/(2√2) = 0.3536a — the face diagonal carries the contact, as in fcc', 'r = √3a/2 = 0.866a — the full body diagonal equals one atomic diameter'],
        answer: 0,
        explain: 'The body diagonal of a cube measures √3a, and the bcc touch line runs corner to centre over its first half: (√3/2)a = 2r, so r = √3a/4 = 0.4330a (option A). Option B is the simple-cubic edge relation, option C the face-centred face-diagonal relation, and option D halves the wrong way — the full diagonal spans four radii, not one diameter.' },
      { q: 'The step-by-step derivation of the face-centred cubic packing efficiency ends on which closed-form value?',
        options: ['π/6 — the quotient left when one sphere of radius a/2 is divided by a³', 'π/(3√2) = 74.05% ≈ 74.0% — four spheres of radius a/(2√2) over a³', 'π√3/8 — the quotient for two spheres of radius √3a/4 over a³', 'π/4 — a plausible-looking ratio that no cubic census produces'],
        answer: 1,
        explain: 'The fcc walk gives z = 4 spheres of radius a/(2√2); their total volume is 4 × (4/3)π × a³/(16√2) = πa³/(3√2), and dividing by a³ leaves π/(3√2) = 0.7405 → 74.05% ≈ 74.0 (option B). Option A is the simple-cubic constant, option C the body-centred one, and option D belongs to no cell in this chapter — a distractor built from the right symbols in the wrong census.' },
      { q: 'Alpha-polonium crystallises simple cubic with edge a = 336 pm, M = 209, z = 1. Its register density is:',
        options: ['9.16 g cm⁻³ — one atom’s mass over the cubed edge, converted pm → cm before cubing', '2.23 g cm⁻³ — the sc-hypothesis prediction for nickel, a different metal entirely', '1.53 g cm⁻³ — the calcium walk with a face-centred census z = 4', '10.5 g cm⁻³ — the silver walk with edge 409 pm'],
        answer: 0,
        explain: 'Convert a = 336 pm = 3.36 × 10⁻⁸ cm; V = a³ = 3.79 × 10⁻²³ cm³; the cell carries one atom of mass 209 ÷ 6.022 × 10²³ = 3.47 × 10⁻²² g; d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³ (option A). The other three options are the register numbers of other walks in this lesson — 2.23 (nickel if simple cubic), 1.53 (calcium fcc) and 10.5 (silver fcc) — quoted to tempt cells and elements into the wrong ledger.' },
      { q: 'Nickel: measured edge a = 352.4 pm, measured density 8.90 g cm⁻³. A student proposes z = 1 (simple cubic). What does the arithmetic conclude?',
        options: ['the hypothesis is confirmed — 2.23 g cm⁻³ is close enough to 8.90 to accept', 'the edge should be remeasured before any structural conclusion is drawn', 'ruled out — z = 1 predicts 2.23 g cm⁻³, four times too light, while z = 4 (fcc) predicts 8.90 and matches', 'the density formula does not apply to transition metals like nickel'],
        answer: 2,
        explain: 'The simple-cubic census predicts d = 58.7 ÷ (6.022 × 10²³ × (3.524 × 10⁻⁸)³) = 2.23 g cm⁻³ — a quarter of the measured 8.90 — so the hypothesis fails by exactly the fcc census factor; with z = 4 the same edge and mass return 8.90 and the books close (option C). Option A ignores a fourfold discrepancy, option B evades the test the template was built to run, and option D is simply false — the density formula is the metals walk of this very lesson.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Walk the packing efficiency of the simple cubic cell from its census to its percentage: show every step from z = 1 and r = a/2 to the closed-form value, and state the void fraction.',
          solution: [
            'Census the cell: a simple cubic cell carries atoms only at its eight corners, and eight cells meet at each corner, so z = 8 × (1/8) = 1 sphere per cell.',
            'Seat the touch line: neighbouring corners touch along the cell edge, so the edge spans two radii — a = 2r, giving r = a/2 = 0.500a.',
            'Volume of the sphere: V = (4/3)πr³ = (4/3)π(a/2)³ = (4/3)π × a³/8 = πa³/6.',
            'Divide by the cell volume: PE = (πa³/6) ÷ a³ = π/6 = 0.5236, which converts to 52.36% and is quoted in the register as ≈ 52.4%.',
            'Take the complement for the void fraction: 100 − 52.36 = 47.64 ≈ 47.6% of the cell is empty space — nearly half, which is why simple cubic is the periodic table’s rarest metallic arrangement.',
          ],
          answer: 'PE(sc) = π/6 = 52.36% ≈ 52.4%; void fraction 47.6%.' },
        { q: 'Show from first principles that the body-centred cubic cell packs π√3/8 = 68.02% ≈ 68.0: begin at the census z = 2, seat the touch line on the body diagonal, and finish with the void fraction.',
          solution: [
            'Census the cell: corners contribute 8 × (1/8) = 1 atom and the body centre contributes 1 whole atom, so z = 2 spheres per cell.',
            'Seat the touch line: the body diagonal of a cube measures √3a by Pythagoras, the contact runs corner-to-centre over its first half, so (√3/2)a = 2r and r = √3a/4 = 0.4330a.',
            'Cube the relation: r³ = (√3a/4)³ = 3√3 a³/64 — cube the numerator’s √3 to 3√3 and the denominator’s 4 to 64.',
            'Sum the sphere volumes: 2 × (4/3)π × 3√3a³/64 = (8π/3) × 3√3a³/64 = π√3a³/8.',
            'Divide by a³ and convert: PE = π√3/8 = 0.6802 → 68.02%, quoted as ≈ 68.0%; the void fraction is the complement 100 − 68.02 = 31.98 ≈ 32.0%.',
            'Read the climb: one interior atom and a diagonal touch line lifted the efficiency from 52.4 to 68.0 and cut the empty share by more than fifteen points.',
          ],
          answer: 'PE(bcc) = π√3/8 = 68.02% ≈ 68.0%; void fraction 32.0%.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Alpha-polonium is the one simple-cubic metal: edge a = 336 pm, molar mass M = 209 g mol⁻¹, z = 1. Compute its density and its atomic radius, quoting the pm-to-cm conversion explicitly and checking both answers against the register (9.16 g cm⁻³, 168 pm).',
          solution: [
            'Convert the edge before cubing: a = 336 pm = 336 × 10⁻¹⁰ cm = 3.36 × 10⁻⁸ cm — the conversion is division by 10¹⁰, and it must precede the cube or the units collapse.',
            'Cube for the cell volume: V = a³ = (3.36 × 10⁻⁸)³ = 37.93 × 10⁻²⁴ = 3.79 × 10⁻²³ cm³.',
            'Weigh the cell: the census gives z = 1, so m = 1 × 209 ÷ 6.022 × 10²³ mol⁻¹ = 3.47 × 10⁻²² g per cell.',
            'Divide mass by volume: d = 3.47 × 10⁻²² ÷ 3.79 × 10⁻²³ = 9.16 g cm⁻³ — the register density, confirming the simple-cubic proposal for α-polonium.',
            'Price the radius from the same edge: the sc touch line is the edge itself, so r = a/2 = 336 ÷ 2 = 168 pm — the register radius.',
            'Both numbers certify one measurement: 9.16 g cm⁻³ and 168 pm are the edge and census wearing units, which is the whole point of the template.',
          ],
          answer: 'd = 9.16 g cm⁻³; r = a/2 = 168 pm — both register.' },
        { q: 'Calcium packs face-centred cubic with measured edge a = 558.8 pm and molar mass M = 40.078 g mol⁻¹. Compute the density and the atomic radius, verify each against the register (1.53 g cm⁻³, 197.6 pm), and name the census step that separates this walk from the polonium one.',
          solution: [
            'Census the cell: the fcc cell carries corners 8 × (1/8) = 1 plus faces 6 × (1/2) = 3, so z = 4 atoms per cell — the census step that differs from polonium’s z = 1.',
            'Convert and cube: a = 558.8 pm = 5.588 × 10⁻⁸ cm, so V = a³ = (5.588 × 10⁻⁸)³ = 1.746 × 10⁻²² cm³.',
            'Weigh the cell: m = z × M ÷ N_A = 4 × 40.078 ÷ 6.022 × 10²³ = 160.312 ÷ 6.022 × 10²³ = 2.663 × 10⁻²² g.',
            'Divide mass by volume: d = 2.663 × 10⁻²² ÷ 1.746 × 10⁻²² = 1.53 g cm⁻³ — the register density on the first pass.',
            'Price the radius from the fcc touch line: the contact runs half the face diagonal, so r = a/(2√2) = 558.8 ÷ 2.8284 = 197.6 pm — the register radius.',
            'The walk is drawn in the figure attached to this solution: convert, cube, weigh with z = 4, divide, then read the radius off the face-diagonal relation — the same spine as polonium with a heavier census.',
          ],
          answer: 'd = 1.53 g cm⁻³; r = a/(2√2) = 197.6 pm — both register; the census z = 4 is the step the polonium walk never took.',
          figures: [{ caption: 'the calcium density walk as a ledger: census z = 4 from the fcc shares, edge 558.8 pm converted to 5.588 × 10⁻⁸ cm, cell volume 1.746 × 10⁻²² cm³, cell mass 2.663 × 10⁻²² g, and the quotient 1.53 g cm⁻³ — with the radius r = a/(2√2) = 197.6 pm banked in the verdict box.', svg: fphys7B(640, 344, 'Calcium density walk ledger: census four atoms per cell, edge 558.8 picometres converted to centimetres, cell volume, cell mass, density 1.53 grams per cubic centimetre, and radius 197.6 picometres', [
            t7b(320, 24, 'the Ca density walk — the fcc census carries it', 15, f7B.ink, 'middle', '700'),
            b7b(130, 46, 480, 44, f7B.white, f7B.sep),
            t7b(370, 66, 'census: 8 × (1/8) + 6 × (1/2) = z = 4 atoms per cell', 13, f7B.ink, 'middle', '700'),
            t7b(370, 83, 'the fcc share arithmetic — one line, one count', 11, f7B.tealInk, 'middle'),
            a7b(100, 90, 100, 126, f7B.amber, 2.5),
            b7b(130, 130, 480, 44, f7B.white, f7B.sep),
            t7b(370, 150, 'convert + cube: a = 5.588 × 10⁻⁸ cm → V = 1.746 × 10⁻²² cm³', 13, f7B.ink, 'middle', '700'),
            t7b(370, 167, '558.8 pm ÷ 10¹⁰, then cubed — convert BEFORE cubing', 11, f7B.tealInk, 'middle'),
            a7b(100, 174, 100, 210, f7B.amber, 2.5),
            b7b(130, 214, 480, 44, f7B.white, f7B.sep),
            t7b(370, 234, 'mass: m = 4 × 40.078 ÷ 6.022 × 10²³ = 2.663 × 10⁻²² g', 13, f7B.ink, 'middle', '700'),
            t7b(370, 251, 'z = 4 spheres × M ÷ N_A', 11, f7B.tealInk, 'middle'),
            a7b(100, 258, 100, 294, f7B.amber, 2.5),
            b7b(130, 298, 480, 44, f7B.panel, f7B.orange, 6),
            t7b(370, 318, 'density: d = 2.663 × 10⁻²² ÷ 1.746 × 10⁻²² = 1.53 g cm⁻³', 13.5, f7B.ink, 'middle', '700'),
            t7b(370, 335, 'register confirmed — and r = a/(2√2) = 197.6 pm from the same edge', 11, f7B.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Nickel has measured edge a = 352.4 pm, molar mass M = 58.7 g mol⁻¹ and measured density 8.90 g cm⁻³. Test the hypothesis that nickel is simple cubic (z = 1): compute the predicted density, compare it with the measurement, and state which census the factor between them supports — drawing the falsification walk.',
          solution: [
            'Convert and cube under the hypothesis: a = 352.4 pm = 3.524 × 10⁻⁸ cm, so V = a³ = (3.524 × 10⁻⁸)³ = 4.38 × 10⁻²³ cm³.',
            'Predict the density if z = 1: m = 1 × 58.7 ÷ 6.022 × 10²³ = 9.75 × 10⁻²³ g, so d(sc) = 9.75 × 10⁻²³ ÷ 4.38 × 10⁻²³ = 2.23 g cm⁻³.',
            'Compare prediction with measurement: 8.90 ÷ 2.23 = 4.0 — the measured crystal is exactly four times heavier per cell than the hypothesis allows, far beyond any rounding or experimental slack.',
            'Interpret the factor: a factor of four is not noise, it is a census — four atoms per cell is the face-centred count, and 4 × 2.23 = 8.90 g cm⁻³ reproduces the measurement exactly.',
            'Verdict: the simple-cubic hypothesis is ruled out; nickel packs cubic closest-packed (fcc, z = 4), in agreement with the OpenStax metals census that lists Ni among the CCP metals.',
            'The falsification walk — predicted 2.23 against measured 8.90, closed by the factor four — is drawn in the figure attached to this solution.',
          ],
          answer: 'sc predicts 2.23 g cm⁻³; measured 8.90 = 4.0 × prediction — simple cubic ruled out, fcc (z = 4) supported.',
          figures: [{ caption: 'the nickel falsification walk: the simple-cubic hypothesis bar at 2.23 g cm⁻³ against the measured bar at 8.90 g cm⁻³, the factor of four marked between them, and the verdict that 4 × 2.23 = 8.90 closes the books on the fcc census (z = 4).', svg: fphys7B(640, 340, 'Nickel falsification walk: horizontal bar for the simple cubic hypothesis at 2.23 grams per cubic centimetre against the measured bar at 8.90, factor four badge, verdict box for the fcc census', [
            t7b(320, 26, 'the Ni falsification walk — hypothesis vs measurement', 15, f7B.ink, 'middle', '700'),
            t7b(180, 78, 'if sc (z = 1)', 12.5, f7B.ink, 'end', '700'),
            b7b(196, 60, 105, 30, f7B.orange, f7B.red, 3),
            t7b(312, 79, '2.23 g cm⁻³ predicted', 12, f7B.red, 'middle', '700'),
            t7b(180, 148, 'measured', 12.5, f7B.ink, 'end', '700'),
            b7b(196, 130, 420, 30, f7B.teal, f7B.tealInk, 3),
            t7bw(406, 149, '8.90 g cm⁻³ measured', 12, f7B.white, 'middle', '700'),
            c7b(500, 105, 17, f7B.panel, f7B.amber, 2.5),
            t7b(500, 110.5, '×4', 11.5, f7B.ink, 'middle', '700'),
            t7b(320, 186, '8.90 ÷ 2.23 = 4.0 — the gap is exactly one census wide', 12.5, f7B.ink, 'middle', '700'),
            b7b(60, 204, 520, 44, f7B.white, f7B.sep),
            t7b(320, 224, 'the factor points at the census: z = 4 is the fcc count', 13, f7B.ink, 'middle', '700'),
            t7b(320, 241, '4 × 2.23 = 8.90 g cm⁻³ — the same edge, the heavier census', 11.5, f7B.tealInk, 'middle'),
            b7b(60, 260, 520, 56, f7B.panel, f7B.teal, 6),
            t7b(320, 282, 'verdict: simple cubic ruled out — nickel packs cubic closest-packed (fcc)', 13, f7B.ink, 'middle', '700'),
            t7b(320, 302, 'one measured density, two rival censuses, one survivor — the template deciding', 11.5, f7B.tealInk, 'middle'),
            t7b(320, 332, 'witnesses banked: 2.23 predicted · 8.90 measured · factor 4 · z = 4', 11.5, f7B.ink, 'middle'),
          ]) }] },
        { q: 'A proposed structure claims calcium is simple cubic (z = 1) with the measured edge a = 558.8 pm. Compute the density that hypothesis predicts, compare it with the measured 1.53 g cm⁻³, and name the census that survives — then state the packing efficiency each proposal implies.',
          solution: [
            'Convert and cube under the hypothesis: a = 558.8 pm = 5.588 × 10⁻⁸ cm, so V = a³ = (5.588 × 10⁻⁸)³ = 1.746 × 10⁻²² cm³.',
            'Predict the mass if z = 1: m = 1 × 40.078 ÷ 6.022 × 10²³ = 6.655 × 10⁻²³ g per cell.',
            'Predict the density: d(sc) = 6.655 × 10⁻²³ ÷ 1.746 × 10⁻²² = 0.381 g cm⁻³ — implausibly light for a metal that sinks in water and bites like calcium does.',
            'Compare with measurement: 1.53 ÷ 0.381 = 4.0 — once again the discrepancy is exactly the fcc census factor, and 4 × 0.381 = 1.53 g cm⁻³ closes the books.',
            'Attach the efficiencies: the rejected hypothesis implies the simple-cubic packing of 52.4 percent; the surviving census implies the face-centred packing of 74.0 percent with radius r = a/(2√2) = 197.6 pm — density and efficiency telling one story.',
            'Verdict: calcium packs face-centred cubic (z = 4); the hypothesis dies by the same arithmetic that killed it for nickel, which is the template working as designed.',
          ],
          answer: 'sc predicts 0.381 g cm⁻³; measured 1.53 = 4.0 × prediction — calcium is fcc (z = 4, PE 74.0%, r = 197.6 pm).' },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys702.ts P02 reads the ch.6-style seat-letter export name.

export const lessonFphys703: Lesson = {
  id: 'pchem-defect-census',
  number: '7.3',
  title: 'The Defect Census',
  concepts: ['point defects and their four families', 'the Schottky paired vacancy', 'the Frenkel dislocation defect', 'density signatures of defects', 'impurity defects and the charge-balance ledger', 'the doping-vacancy arithmetic', 'metal excess and metal deficiency', 'the vacancy-fraction density law'],
  objectives: [
    'Classify point defects into the four families — stoichiometric (Schottky, Frenkel), impurity and non-stoichiometric — using the one-question test: does the defect disturb the cation-to-anion ratio written in the formula?',
    'Define the Schottky defect as a paired cation-plus-anion vacancy, explain why the pair is forced by electroneutrality, and read its density signature: mass leaves, volume does not, so the density drops by the vacancy fraction.',
    'Define the Frenkel defect as a cation vacancy plus a cation interstitial, justify it from the small-cation and big-coordination-gap conditions, and use its density signature — unchanged — to separate it from Schottky on sight, including the AgBr both-defect case.',
    'Run the doping ledger end to end: convert a mol % dose to a mole fraction, charge-balance the substitution (one Sr²⁺ or Cd²⁺ writes one cation vacancy), and land the census — 6.02×10¹⁸ vacancies per mol and 2.23×10¹⁷ per cm³ at the 10⁻³ mol % register dose.',
    'Quote and apply the density law — relative density drop = vacancy fraction — to price thermal Schottky populations (about 2.2×10⁷ pairs per cm³ in room-temperature NaCl) and to explain why doping, not heating, is the practical vacancy knob.',
  ],
  prerequisites: ['pchem-cubic-arithmetic', 'pchem-unit-cell-grammar'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'The Census of Imperfection' },
    { kind: 'para', text: 'The prerequisite lessons assembled a crystal the way a grammarian assembles a sentence: the unit-cell grammar gave the share arithmetic of corner, face and body, and the cubic arithmetic priced the packing efficiencies and turned an edge length into a density. Every one of those computations assumed an IDEAL crystal — a perfectly periodic three-dimensional array in which every site is occupied, every ion sits exactly where the lattice predicts, and the atom census matches the formula to the last decimal. Real crystals have never kept that promise. At any temperature above absolute zero, thermal motion dislodges ions from their sites; crystallisation from a melt traps the odd wrong-sized guest; charge balance forces a compensating gap wherever a substitute ion arrives. The imperfections are not impurities smeared over a surface: they are POINT defects — irregularities in the arrangement of ions around a single lattice point, a few angstroms wide, invisible to every balance and yet decisive for everything the crystal does. This lesson takes the census of those point defects, and the census has four families: the stoichiometric defects (Schottky and Frenkel) that leave the formula untouched, the impurity defects that write foreign ions into the lattice, and the non-stoichiometric defects that let the cation-to-anion ratio itself drift.' },
    { kind: 'para', text: 'The cleanest way to hold the whole census in one head is a brick wall. A wall built of identical bricks is the ideal lattice: every slot filled, every course level, the pattern repeating to the horizon. Now pull one brick out and set it aside. The wall carries a vacancy — a hole where mass used to be — and the wall is measurably lighter while remaining exactly the same size, so its density has fallen, by precisely the fraction of bricks removed. Squeeze an extra brick into the mortar gap between two courses instead, and the wall gains mass at constant volume: density rises, the interstitial story. Now for the ionic twist that gives this lesson its shape. A brick wall can lose bricks one at a time, but an ionic lattice cannot stay neutral that way — remove a lone Na⁺ and the crystal carries net charge, which no macroscopic crystal tolerates for an instant. The ionic wall loses its bricks in PAIRS, one cation and one anion together, and that paired vacancy is the Schottky defect. And when a small brick is lifted out of its slot and packed into the hollow between four neighbours — mass merely moved, weight unchanged — the lattice has performed a Frenkel defect. The raster below is that wall: one brick missing, one brick out of line.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-3-bricks.webp', alt: 'A close-up of a neat red brick wall with exactly one brick missing leaving a dark gap and one brick tilted slightly out of line, sharp mortar lines under overcast daylight', caption: 'the defect metaphor made solid: one missing brick is a vacancy — the wall loses mass at constant size — and one brick packed out of line is an interstitial; ionic crystals play both games under strict neutrality.' },
    { kind: 'para', text: 'Point defects sort into families by one question: does the defect disturb the stoichiometry — the ratio of cations to anions written in the formula? The FIRST family answers no. The stoichiometric defects come in two species, and both leave the composition exactly 1:1: the Schottky defect, where equal numbers of cations and anions vacate their sites together, and the Frenkel defect, where a small cation dislocates from its site into an interstitial gap, leaving a vacancy behind. The SECOND family answers no for a different reason: impurity defects, where foreign ions substitute into the lattice during crystallisation from a melt — Sr²⁺ for Na⁺ in a sodium chloride melt, say — and charge balance forces a vacancy for every substitution, the ledger this lesson prices in full. The THIRD family answers yes: the non-stoichiometric defects, in which the crystal genuinely departs from its formula — metal-excess crystals such as zinc oxide heated yellow, and metal-deficiency crystals such as iron(II) oxide, where the iron runs short. The lesson walks them in that order: the two stoichiometric species compared side by side, then the doping ledger with its arithmetic, then the drift family and the density law that binds the whole census together.' },
    { kind: 'callout', tone: 'insight', title: 'A defect is not dirt — the census is the crystal’s working parts', text: 'It is tempting to file every defect under “flaws”, but the census is the most functional chapter of solid-state chemistry. Vacancies are the hopping lanes that let ions migrate — without them an ionic crystal could hardly conduct, diffuse or sinter. Doping manufactures vacancies to order: a pinch of SrCl₂ writes 6.02×10¹⁸ cation vacancies into every mole of NaCl, turning a near-insulator into a measurable conductor. The metal-excess defects paint crystals — yellow heated ZnO, and the F-centred alkali halides a later lesson walks — and the photographic industry was built on the double defect citizenship of AgBr. A perfect crystal would be a dead crystal; the defects are its moving parts.' },
    { kind: 'heading', text: 'Schottky Defects: The Paired Vacancy' },
    { kind: 'para', text: 'The Schottky defect is the ionic lattice’s paired vacancy, and its definition is a neutrality theorem in miniature. In a Schottky event, one cation leaves its lattice site and one anion leaves its lattice site — in EQUAL numbers, always. The equality is not a coincidence; it is bookkeeping. Each missing cation removes one unit of positive charge and each missing anion one unit of negative charge, so only a paired departure leaves the macroscopic crystal neutral — and neutrality is non-negotiable, because a crystal carrying net charge would repel itself apart. The stoichiometry survives the event untouched, since equal numbers of the two ions leave a 1:1 lattice still 1:1; that is why Schottky sits in the stoichiometric family despite changing what the balance reads. The density consequence follows in the same breath: the departed ions took their mass with them — mass GONE — while the lattice sites they vacated do not shrink the crystal by one whit, so the volume stays and the density DROPS, by exactly the fraction of ion pairs that stand vacant. The figure below draws the anatomy: one empty cation site, one empty anion site, mass out, volume unchanged, density falling — the four facts every Schottky answer must carry.' },
    { kind: 'figure', caption: 'the Schottky pair anatomy: one vacant Na⁺ site and one vacant Cl⁻ site ringed in a 2-D ionic patch — equal departures keep neutrality and stoichiometry while the ledger empties and the density drops.', svg: fphys7C(680, 380, 'Schottky defect anatomy: an ionic lattice patch with one cation vacancy and one anion vacancy ringed red, a ledger panel, and a verdict bar reading density drops', [
      t7c(340, 24, 'the Schottky pair — equal vacancies, density drops', 15, f7C.ink, 'middle', '700'),
      t7c(340, 44, 'one Na⁺ site and one Cl⁻ site empty together — neutrality kept, mass gone', 12, f7C.tealInk, 'middle', '700'),
      b7c(52, 62, 396, 240, f7C.white, f7C.sep),
      Array.from({ length: 24 }, (_, k): string => { const i = k % 6; const j = Math.floor(k / 6); const x = 96 + 61.6 * i; const y = 104 + 54 * j; return (i + j) % 2 === 0 ? c7c(x, y, 14, f7C.teal, f7C.tealInk, 1) : c7c(x, y, 9, f7C.amber, f7C.orange, 1) }).join(''),
      c7c(219, 158, 9, f7C.paper, f7C.red, 2.2),
      c7c(281, 212, 14, f7C.paper, f7C.red, 2.2),
      t7c(219, 136, 'Na⁺ vacant', 10.5, f7C.red, 'middle', '700'),
      t7c(281, 244, 'Cl⁻ vacant', 10.5, f7C.red, 'middle', '700'),
      b7c(472, 62, 172, 240, f7C.panel, f7C.teal),
      t7c(558, 86, 'the ledger', 12.5, f7C.tealInk, 'middle', '700'),
      t7c(480, 110, 'mass ledger:', 11.5, f7C.ink, 'start', '700'),
      t7c(480, 128, '1 Na⁺ + 1 Cl⁻ out', 11.5, f7C.ink, 'start'),
      t7c(480, 150, 'volume ledger:', 11.5, f7C.ink, 'start', '700'),
      t7c(480, 168, 'sites empty,', 11.5, f7C.ink, 'start'),
      t7c(480, 186, 'crystal size same', 11.5, f7C.ink, 'start'),
      t7c(480, 208, 'neutrality:', 11.5, f7C.tealInk, 'start', '700'),
      t7c(480, 226, 'equal ± departures', 11.5, f7C.tealInk, 'start'),
      t7c(480, 248, 'stoichiometry:', 11.5, f7C.ink, 'start', '700'),
      t7c(480, 266, 'still 1 : 1', 11.5, f7C.ink, 'start'),
      t7c(480, 288, 'verdict: density drops', 11.5, f7C.red, 'start', '700'),
      b7c(52, 318, 592, 34, f7C.panel, f7C.teal),
      t7c(348, 340, 'Schottky event: mass leaves, volume does not — the density drops by the vacancy fraction', 12.5, f7C.ink, 'middle', '700'),
      t7c(348, 372, 'the pair leaves together or not at all — neutrality forbids a lone vacancy', 11.5, f7C.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Which crystals pay this paired-vacancy price most readily? The register names two conditions and four canonical compounds. Condition one: the cation and anion sizes must be SIMILAR — when neither ion is dramatically smaller than its partner, the paired vacancy costs the lattice less strain than any alternative arrangement. Condition two: the coordination number must be HIGH — six, as in the NaCl lattice, or eight, as in the CsCl lattice — because densely coordinated lattices have neighbours enough to redistribute the strain a vacancy pair creates, the way a dense fabric tolerates one unpicked stitch. The compounds that satisfy both are the school register’s Schottky list: NaCl, KCl, CsCl and AgBr. Note the quiet surprise in that list. AgBr, whose cation is small enough for the Frenkel move AND whose size gap is moderate enough for the Schottky pair, belongs to both columns — the one crystal in the standard census that carries both stoichiometric defects at once, and the standing exception every comparison question sets as its trap. KCl and CsCl, by contrast, are clean Schottky crystals: ion pairs nearly matched in size, lattices at coordination six and eight, vacancies paired and nothing else.' },
    { kind: 'para', text: 'How many vacancies does a real Schottky crystal actually carry? The register’s number for room-temperature NaCl is a fraction of one pair in about 10¹⁵ ion pairs — the worked example below converts that fraction into a count. The fraction is tiny, but its consequences are not, because vacancies are the only highways an ion has. An ion sitting in a filled lattice cannot move; an ion beside a vacancy can hop into it, passing the vacancy back to its old site. Every Schottky pair is therefore a two-way hopping lane — one lane for the cations, one for the anions — and ionic conduction, diffusion and sintering all ride on it. This is why the electrical conductance of NaCl, KCl and their neighbours rises with temperature: heat manufactures more vacancy pairs, the lanes multiply, the ions move faster. And it is why the doping ledger later in this lesson matters so much: if vacancies are hopping lanes, then a dopant that writes vacancies on demand is a dopant that tunes conductance to order. The Schottky defect, far from being damage, is the crystal’s transport infrastructure.' },
    { kind: 'callout', tone: 'warn', title: 'Four slips the census punishes', text: 'Slip one: “a Schottky defect lowers density, so vacancies must shrink the crystal.” No — the volume is unchanged; only the mass leaves, which is exactly why the density falls by the vacancy fraction. Slip two: “the crystal stays neutral because the vacancies are charged.” Vacancies carry no charge; neutrality survives because the departures are EQUAL and paired, one cation out for one anion out. Slip three: calling every vacancy a Schottky defect — in a molecular crystal a mere vacancy defect appears, and in ZnS the vacancy arrives with an interstitial, making the pair Frenkel. Slip four: listing AgBr as Schottky-only or Frenkel-only. AgBr carries BOTH; any answer that quotes the conditions correctly but then forces AgBr into a single column has misread the census.' },
    { kind: 'heading', text: 'Frenkel Defects: The Dislocated Cation' },
    { kind: 'para', text: 'The Frenkel defect is the second stoichiometric species, and its anatomy is a move rather than a departure. A small cation lifts out of its lattice site and packs itself into an interstitial site — the hollow between the surrounding ions — leaving its old site vacant behind it. The defect is therefore a pair with a different face: one cation vacancy plus one cation interstitial, created together, always in equal numbers. The school register’s older name for it is the dislocation defect, and the name says it honestly: nothing has left the crystal, something has only been dislocated within it. The bookkeeping follows in three lines. Neutrality: the vacancy and the interstitial both belong to the same ion, so charge is balanced trivially — no pairing across the two sublattices is needed. Stoichiometry: the composition is untouched, one cation still present for every anion — Frenkel is stoichiometric like its partner. Density: the ion still sits inside the crystal, mass intact and volume intact — the density is UNCHANGED, and that signature is the single fastest way to tell a Frenkel crystal from a Schottky one on an examination paper. The figure below draws the move: the small cation seated in the gap, its empty site behind it.' },
    { kind: 'figure', caption: 'the Frenkel anatomy: the small cation lifts out of its site and parks in the interstitial gap between four anions — vacancy and interstitial in one internal event, mass and volume unmoved.', svg: fphys7C(680, 400, 'Frenkel defect anatomy: an ionic patch with a cation vacancy, an orange arrow to the same cation parked in an interstitial gap, a legend, a ledger panel and a density-unchanged verdict', [
      t7c(340, 24, 'the Frenkel defect — the cation dislocates, the density is unchanged', 15, f7C.ink, 'middle', '700'),
      t7c(340, 44, 'a small cation lifts out of its site and packs into the gap between four anions', 12, f7C.tealInk, 'middle', '700'),
      b7c(52, 62, 396, 240, f7C.white, f7C.sep),
      Array.from({ length: 24 }, (_, k): string => { const i = k % 6; const j = Math.floor(k / 6); const x = 96 + 61.6 * i; const y = 104 + 54 * j; return (i + j) % 2 === 0 ? c7c(x, y, 14, f7C.teal, f7C.tealInk, 1) : c7c(x, y, 9, f7C.amber, f7C.orange, 1) }).join(''),
      c7c(158, 212, 9, f7C.paper, f7C.red, 2.2),
      c7c(190, 240, 9, f7C.amber, f7C.orange, 1.4),
      a7c(162, 217, 187, 237, f7C.orange, 2.2),
      t7c(158, 190, 'vacancy', 10, f7C.red, 'middle', '700'),
      t7c(190, 262, 'the gap', 10, f7C.orange, 'middle', '700'),
      d7c(76, 312, f7C.amber),
      t7c(86, 316, 'small cation', 10.5, f7C.ink, 'start'),
      c7c(196, 312, 5, f7C.paper, f7C.red, 2),
      t7c(206, 316, 'vacancy (its site)', 10.5, f7C.ink, 'start'),
      d7c(336, 312, f7C.orange),
      t7c(346, 316, 'cation in the gap = the interstitial', 10.5, f7C.ink, 'start'),
      b7c(472, 62, 172, 240, f7C.panel, f7C.teal),
      t7c(558, 86, 'the ledger', 12.5, f7C.tealInk, 'middle', '700'),
      t7c(480, 110, 'mass ledger:', 11.5, f7C.ink, 'start', '700'),
      t7c(480, 128, 'ion only moves', 11.5, f7C.ink, 'start'),
      t7c(480, 150, 'volume ledger:', 11.5, f7C.ink, 'start', '700'),
      t7c(480, 168, 'unchanged', 11.5, f7C.ink, 'start'),
      t7c(480, 190, 'anion lattice:', 11.5, f7C.tealInk, 'start', '700'),
      t7c(480, 208, 'never dislocates', 11.5, f7C.tealInk, 'start'),
      t7c(480, 230, 'condition:', 11.5, f7C.ink, 'start', '700'),
      t7c(480, 248, 'small cation,', 11.5, f7C.ink, 'start'),
      t7c(480, 266, 'big size gap', 11.5, f7C.ink, 'start'),
      t7c(480, 288, 'verdict: density unchanged', 11.5, f7C.tealInk, 'start', '700'),
      b7c(52, 334, 592, 40, f7C.panel, f7C.teal),
      t7c(348, 352, 'Frenkel event: the ion only MOVES — no mass leaves, no volume changes', 12.5, f7C.ink, 'middle', '700'),
      t7c(348, 368, 'the anion lattice never stirs — the big ion cannot fit through any gap', 11.5, f7C.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Which crystals dislocate instead of emptying? The register again names two conditions and four compounds. Condition one: a LARGE size difference between the ions — the cation must be small enough to slip through the gaps that the big anions leave between them. Condition two: a LOW coordination number — the cation’s own site and the nearest interstitial hollow must be close enough in comfort that the move costs little. The compounds: ZnS, where the tiny Zn²⁺ sits in the four-coordinate tetrahedral holes of a big S²⁻ lattice; AgCl, AgBr and AgI, where the small Ag⁺ dislocates readily through the halide sublattice. The coordination read is the deeper reason: a cation in a 6-coordinate site that can find a 4-coordinate gap nearby pays a small price to move — the bigger the coordination gap between its site and the nearest hollow, the more affordable the dislocation. And the AgBr entry deserves a second look: the Ag⁺ is small enough for Frenkel while the Ag⁺-to-Br⁻ size difference stays moderate enough for Schottky — so AgBr runs BOTH defects simultaneously, the only crystal on either list that does. The table below sets the two species side by side; its property rows are the examination scaffolding.' },
    { kind: 'table', caption: 'the Schottky–Frenkel comparison — the two stoichiometric defects side by side; AgBr appears in both columns and is the census’s standing exception', head: ['property', 'Schottky defect', 'Frenkel defect'], rows: [
      ['what happens', 'equal numbers of cations and anions leave their lattice sites', 'a small cation leaves its site and lodges in an interstitial gap'],
      ['the defect pair', 'cation vacancy + anion vacancy', 'cation vacancy + cation interstitial'],
      ['effect on density', 'drops — mass leaves the crystal, volume unchanged', 'unchanged — no ion leaves the crystal'],
      ['when it is favoured', 'cation and anion sizes similar · high coordination number', 'large size difference between ions · low coordination number'],
      ['shown by', 'NaCl, KCl, CsCl, AgBr', 'ZnS, AgCl, AgBr, AgI'],
      ['the shared entry', 'AgBr shows Schottky as well', 'AgBr shows Frenkel as well — both in one crystal'],
    ] },
    { kind: 'para', text: 'Reading the table is a two-question protocol, and the protocol is the fastest marks in the chapter. Question one: what do the SIZES say? A small cation facing a big anion — Zn²⁺ against S²⁻, Ag⁺ against I⁻ — points to Frenkel; ions of comparable size — the pairs of NaCl, KCl, CsCl — point to Schottky. Question two: what does the DENSITY witness? A crystal whose measured density falls below its perfect-lattice value is losing mass — Schottky vacancies; a crystal whose density matches the perfect value while vacancies are known to exist is only rearranging — Frenkel. The two questions usually agree, and when they agree the answer is safe. The examination adds a third move: the counting question, which leaves classification entirely and runs the doping ledger — mol % to mole fraction, fraction to vacancies per mole, vacancies per mole to vacancies per cm³. That arithmetic is the derivation below, and it is engine-pinned: 10⁻³ mol % of SrCl₂ in NaCl writes 6.02×10¹⁸ cation vacancies into every mole and 2.23×10¹⁷ into every cubic centimetre. Learn the table for the names, the protocol for the reasoning, and the ledger for the numbers.' },
    { kind: 'callout', tone: 'exam', title: 'How the comparison is examined', text: 'The Schottky–Frenkel table is a marks machine, and the questions cycle through it in a fixed loop. Name-the-defect: given a compound and its ionic sizes, pick the defect — ZnS hands you a small cation and a big gap, so Frenkel; KCl hands you similar sizes, so Schottky. Density-verdict: a density that drops names Schottky; a density that holds names Frenkel. Count-the-vacancies: the SrCl₂ ledger of the derivation, mol % to per-cm³, is the standard computational question — quote 6.02×10¹⁸ per mol and 2.23×10¹⁷ per cm³ and the marks follow. And the standing trap: AgBr, whose answer is “both” — quote the two conditions and refuse the false either/or.' },
    { kind: 'heading', text: 'Impurity Defects: The Doping Ledger' },
    { kind: 'para', text: 'Impurity defects enter by crystallisation, not by chance: when a doped melt solidifies, the lattice incorporates foreign ions as ordinary citizens — and the charge ledger immediately writes vacancies. The canonical register is NaCl grown from a melt carrying a little SrCl₂. The Sr²⁺ ion is roughly the right size for a Na⁺ site, so it takes one; but it arrives with charge +2, the worth of two Na⁺ ions. Neutrality now forces the second move: one more Na⁺ site must stand empty, so that the +2 of the seated Sr²⁺ balances against the missing +1 of the vacated site on that patch of lattice. One dopant ion, one cation vacancy — the vacancy count EQUALS the dopant count, exactly, at every dose. The two Cl⁻ ions that arrived with each Sr²⁺ cause no such disturbance: they simply join the anion sublattice, where anion sites are plentiful and identical. The anion sublattice stays perfect throughout; the entire disturbance lives on the cation side, as cation vacancies. The same ledger runs for CdCl₂ — one cation vacancy per Cd²⁺ — and the figure below draws the site strip: one Sr²⁺ seated, one seat vacated, neutrality preserved.' },
    { kind: 'para', text: 'The doping ledger becomes arithmetic the moment a dose is quoted, and the register’s favourite dose is 10⁻³ mol % of SrCl₂ in NaCl — one thousandth of one percent, a pinch of strontium salt within a sodium salt. The first conversion is pure bookkeeping: mol % counts moles per hundred moles, so 10⁻³ mol % is the mole fraction 10⁻⁵ — one SrCl₂ formula unit for every hundred thousand units of crystal. Each of those Sr²⁺ ions writes one cation vacancy into the lattice, so the vacancy census per mole of crystal is the mole fraction multiplied by Avogadro’s constant: 10⁻⁵ × 6.02×10²³ = 6.02×10¹⁸ cation vacancies in every mole of the doped crystal. To spread that count over a volume — the register asks for vacancies per cubic centimetre — the mole needs its volume: the molar volume is M ÷ d = 58.44 ÷ 2.165 = 26.99 cm³ per mol, the same density 2.165 the cubic arithmetic priced from the 564 pm unit cell. Divide the count by the volume and the per-cm³ census lands: 6.02×10¹⁸ ÷ 26.99 = 2.23×10¹⁷ cation vacancies per cm³. The derivation below runs the four moves formally; the exercise set drills the same ledger at other doses.' },
    { kind: 'figure', caption: 'the SrCl₂ charge-balance ledger: one dopant ion buys one cation vacancy, drawn row by row — dissociation, the +2 charge, the second vacated site, and the dose-to-census result at 6.02×10¹⁸ per mol.', svg: fphys7C(680, 420, 'SrCl2 doping ledger with four numbered badge rows, a site strip of Na plus, Sr two plus and a vacant chip, and the result box landing on 6.02 times ten to the eighteenth vacancies per mol', [
      t7c(340, 24, 'the SrCl₂ charge-balance ledger — why one dopant ion buys one vacancy', 15, f7C.ink, 'middle', '700'),
      t7c(340, 44, 'doping NaCl with a divalent cation writes cation vacancies to order', 12, f7C.tealInk, 'middle', '700'),
      c7c(66, 88, 12, f7C.paper, f7C.amber, 2),
      t7c(66, 92, '1', 12.5, f7C.ink, 'middle', '700'),
      t7c(92, 92, 'SrCl₂ dissociates on entering the NaCl lattice: one Sr²⁺ and two Cl⁻ arrive.', 12.5, f7C.ink, 'start'),
      c7c(66, 136, 12, f7C.paper, f7C.amber, 2),
      t7c(66, 140, '2', 12.5, f7C.ink, 'middle', '700'),
      t7c(92, 140, 'the charge ledger: Sr²⁺ carries charge +2 — exactly the worth of two Na⁺ ions.', 12.5, f7C.ink, 'start'),
      c7c(66, 184, 12, f7C.paper, f7C.amber, 2),
      t7c(66, 188, '3', 12.5, f7C.ink, 'middle', '700'),
      t7c(92, 188, 'one Sr²⁺ seats itself on one Na⁺ site; the second Na⁺ site must stand vacant.', 12.5, f7C.ink, 'start'),
      c7c(66, 232, 12, f7C.paper, f7C.amber, 2),
      t7c(66, 236, '4', 12.5, f7C.ink, 'middle', '700'),
      t7c(92, 236, 'the two Cl⁻ join ordinary anion sites; net: ONE cation vacancy per Sr²⁺ — neutral.', 12.5, f7C.ink, 'start'),
      b7c(92, 268, 38, 24, f7C.panel2, f7C.amber, 4),
      t7c(111, 284, 'Na⁺', 10.5, f7C.ink, 'middle', '700'),
      b7c(140, 268, 38, 24, f7C.panel2, f7C.amber, 4),
      t7c(159, 284, 'Na⁺', 10.5, f7C.ink, 'middle', '700'),
      b7c(188, 268, 44, 24, f7C.sep, f7C.orange, 4),
      t7c(210, 284, 'Sr²⁺', 10.5, f7C.ink, 'middle', '700'),
      b7c(242, 268, 58, 24, f7C.white, f7C.red, 4),
      t7c(271, 284, 'vacant', 10.5, f7C.red, 'middle', '700'),
      b7c(310, 268, 38, 24, f7C.panel2, f7C.amber, 4),
      t7c(329, 284, 'Na⁺', 10.5, f7C.ink, 'middle', '700'),
      t7c(358, 284, 'one seat taken, one seat empty — neutrality kept', 11.5, f7C.ink, 'start'),
      b7c(52, 312, 592, 52, f7C.panel, f7C.teal),
      t7c(348, 334, 'dose 10⁻³ mol % → mole fraction 10⁻⁵ → vacancies = 10⁻⁵ × 6.02×10²³ = 6.02×10¹⁸ per mol', 12, f7C.ink, 'middle', '700'),
      t7c(348, 354, 'per cm³: 6.02×10¹⁸ ÷ 26.99 = 2.23×10¹⁷ — and CdCl₂ reads the same ledger', 12, f7C.tealInk, 'middle'),
      t7c(348, 390, 'the vacancy count equals the dopant count — charge balance sets the exchange rate', 12, f7C.ink, 'middle'),
    ]) },
    { kind: 'derivation', title: 'The doping-vacancy arithmetic: from one pinch of SrCl₂ to 2.23×10¹⁷ vacancies per cm³', statement: 'The register question runs: NaCl is doped with 10⁻³ mol % of SrCl₂ — how many cation vacancies does one cubic centimetre of the crystal carry? The walk has four moves: convert the dose to a mole fraction, run the charge ledger to count vacancies per mole, price the volume of one mole from the density, and divide. Every constant is engine truth: Avogadro’s number 6.02×10²³, M(NaCl) = 58.44 g per mol, d(NaCl) = 2.165 g per cm³.', steps: [
      { label: 'Convert the dose to a mole fraction', explanation: 'A dose quoted in mol % is a fraction over one hundred: 10⁻³ mol % means 10⁻³ moles of SrCl₂ per 100 moles of crystal, so the honest mole fraction asks for one division by 100.', formula: 'x_{\\text{SrCl}_2} = \\frac{10^{-3}}{100} = 10^{-5}' },
      { label: 'Run the charge ledger', explanation: 'Each Sr²⁺ carries charge +2 — the worth of two Na⁺. One Sr²⁺ occupies one Na⁺ site and the second Na⁺ site must vacate to keep the lattice neutral: one dopant ion, one cation vacancy. Multiply the fraction by Avogadro’s number.', formula: 'N_{\\text{vac}} = x_{\\text{SrCl}_2}\\,N_A = 10^{-5} \\times 6.02 \\times 10^{23} = 6.02 \\times 10^{18}\\ \\text{per mol}' },
      { label: 'Price the volume of one mole', explanation: 'Vacancies per cm³ need a volume to divide by; the molar volume comes from the mass and density of NaCl, both register numbers.', formula: 'V_m = \\frac{M}{d} = \\frac{58.44}{2.165} = 26.99\\ \\text{cm}^{3}\\ \\text{per mol}' },
      { label: 'Divide the count by the volume', explanation: 'Spread the 6.02×10¹⁸ vacancies of one mole across its 26.99 cm³ and the per-cm³ census lands.', formula: '\\frac{N_{\\text{vac}}}{V_m} = \\frac{6.02 \\times 10^{18}}{26.99} = 2.23 \\times 10^{17}\\ \\text{per cm}^{3}' },
      { label: 'Name the law inside the walk', explanation: 'Nothing in the walk used the strontium identity beyond the ledger: the vacancy count always equals the dopant count for a divalent guest in a univalent host. CdCl₂ at the same dose writes the same 6.02×10¹⁸; a dose ten times larger writes ten times the vacancies.', formula: 'N_{\\text{vac}} = x_{\\text{dopant}} \\cdot N_A \\quad (\\text{one vacancy per } \\mathrm{M}^{2+}\\ \\text{guest})' },
    ], result: '10⁻³ mol % SrCl₂ in NaCl = mole fraction 10⁻⁵ → 6.02×10¹⁸ cation vacancies per mol → 6.02×10¹⁸ ÷ 26.99 = 2.23×10¹⁷ cation vacancies per cm³ — a vacancy census manufactured to order by the dopant.' },
    { kind: 'para', text: 'Why engineer vacancies at all? Because the vacancy is the ionic crystal’s only transport lane, and transport runs from battery electrodes to the sintering of ceramics. A pristine NaCl crystal is close to an electrical insulator: with roughly one vacancy pair per 10¹⁵ ion pairs, the hopping lanes are vanishingly few. Dope it with 10⁻³ mol % of SrCl₂ and the cation-vacancy population jumps ten billionfold — 2.23×10¹⁷ lanes per cm³ — and the crystal conducts measurably better, the conduction rising with the dose. The effect generalises into one of solid-state chemistry’s working principles: the dopant writes the defect, and the defect writes the property. The ledger also runs in reverse as a diagnostic: measured conductance or diffusion rates print back the vacancy census, and the vacancy census prints back the dose. Solid electrolytes — the conducting solids inside gas sensors and batteries — are crystals engineered exactly this way, their vacancy populations raised deliberately by aliovalent doping: the substitution of an ion of DIFFERENT charge, which is what every vacancy-writing dopant is. The Sr²⁺-for-Na⁺ swap and its Cd²⁺ twin are the smallest examples; the principle scales all the way to materials engineering.' },
    { kind: 'callout', tone: 'historical', title: 'Frenkel 1926, Schottky 1930 — the census gets its names', text: 'The defect census was born in the physics institutes of the 1920s. Yakov Frenkel, working in Leningrad, proposed in 1926 that a perfect lattice is self-dislocating: a small ion can always hop into an interstitial hollow, leaving a vacancy–interstitial pair behind — the Frenkel defect. Walter Schottky, in the German school that went on to found solid-state electronics, worked out the paired-vacancy defect that carries his name and, with Wagner, connected vacancies to ion conduction and mass transport. The colour centres of the alkali halides — the F centres, from the German Farbenzentre — joined the census in the 1930s and carry the electron story to a later lesson. Every doped crystal, every solid-state battery and every photographic emulsion since has run on their bookkeeping.' },
    { kind: 'heading', text: 'Non-Stoichiometric Defects and the Density Law' },
    { kind: 'para', text: 'The non-stoichiometric family breaks the formula on purpose, and its favourite exhibit is zinc oxide heated. Cold ZnO is white and stoichiometric — one Zn²⁺ for one O²⁻. Heat it to around 1100 K and it loses a little oxygen reversibly, turning yellow; cool it and the yellow fades as the oxygen returns. The census of what happened is precise: the lost oxygen leaves anions missing, so the remaining crystal carries a slight excess of zinc — Zn₁₊ₓO, the subscript recording the drift. The excess Zn²⁺ ions cannot occupy anion sites; they slip into INTERSTITIAL sites in the gaps of the lattice, and the electrons stripped from the departing oxygen lodge as trapped electrons in neighbouring interstitial positions. The trapped electron is the colour agent: it absorbs in the visible and paints the crystal yellow — the same job the F centre does in the alkali halides, whose vacancy-route cousin a later lesson walks in full. Note what the defect does to the family question: the composition has genuinely drifted above 1:1, so this is non-stoichiometric, metal excess — not Schottky, not Frenkel, though it borrows the interstitial vocabulary of the Frenkel anatomy.' },
    { kind: 'para', text: 'The mirror-image family is metal deficiency, and its canonical exhibit is iron(II) oxide. Ideal FeO wants one Fe²⁺ for one O²⁻, but the laboratory formula reads more like Fe₀.₉₅O: the crystal runs a little short of iron. The charge ledger explains it: some of the iron sites are occupied by Fe³⁺ ions instead of Fe²⁺, each carrying one extra unit of positive charge, and the lattice balances every such upgrade by giving up cation sites — three Fe²⁺ sites are surrendered for every two Fe³⁺ that take their places, because two Fe³⁺ carry exactly the charge of three Fe²⁺, and the third site stands vacant. The anion sublattice stays perfect throughout; the deficiency lives entirely on the cation side, as cation vacancies patched by higher-valence cations. The composition drifts below 1:1 — the honest formula writes itself as Fe₀.₉₅O at the measured limit — and the crystal remains neutral, stoichiometric in charge if not in count. This metal-deficiency census and the metal-excess census of the previous paragraph are the two poles of non-stoichiometry; the F-centre lesson prices their colour consequences in full. Here they stand as the family’s two members: surplus metal, deficient metal, and a formula with a variable where an integer used to be.' },
    { kind: 'para', text: 'The law that binds the census to the balance is almost embarrassingly simple, and it is worth stating in one line: the RELATIVE density drop equals the vacancy fraction. If a fraction of the ion pairs of a crystal stands vacant — Schottky pairs, each one a missing cation and a missing anion — then exactly that fraction of the mass is gone while the volume is untouched, and the density falls by that fraction of itself. One vacancy pair in a million pairs drops the density by one part per million; one pair in 10¹⁵ drops it by one part in 10¹⁵. The law runs equally well as a measuring instrument: weigh the crystal, compare with the perfect-lattice density computed from the unit-cell arithmetic of the previous lessons, and the shortfall prints the vacancy fraction directly. The register’s room-temperature numbers make the law bite: NaCl at density 2.165 g per cm³ and molar mass 58.44 carries 2.23×10²² ion pairs per cm³, and a Schottky fraction of one pair in 10¹⁵ stocks every cubic centimetre with 2.23×10²² × 10⁻¹⁵ ≈ 2.2×10⁷ vacancy pairs — billions of defects in a grain of salt, yet a relative density deficit of only 10⁻¹⁵, far below anything a balance has ever resolved. The worked example runs the walk end to end.' },
    { kind: 'example', title: 'Pricing the thermal Schottky census of room-temperature NaCl', steps: [
      'Verify the ion-pair census from the register: ion pairs per cm³ = d × 6.02×10²³ ÷ M = 2.165 × 6.02×10²³ ÷ 58.44 = 2.23×10²² ion pairs in every cubic centimetre of NaCl — the count the density and the formula deliver.',
      'Apply the Schottky fraction: room-temperature NaCl holds about one Schottky pair per 10¹⁵ ion pairs, so pairs per cm³ = 2.23×10²² × 10⁻¹⁵ = 2.23×10⁷ ≈ 2.2×10⁷ Schottky pairs per cm³.',
      'Read the density consequence with the law — relative density drop = vacancy fraction: the density falls by 10⁻¹⁵ of itself, an absolute drop of 2.165 × 10⁻¹⁵ ≈ 2.2×10⁻¹⁵ g per cm³, invisible to any balance ever built.',
      'Set the example against the doping ledger: thermal vacancies number 2.2×10⁷ per cm³, while the 10⁻³ mol % SrCl₂ dose of the derivation wrote 2.23×10¹⁷ cation vacancies into the same cm³ — doping manufactures ten billion times more vacancies than room-temperature heat does.',
      'Draw the engineering moral: if vacancies are wanted — for conduction, diffusion or solid-electrolyte work — chemistry, not temperature, is the knob; a pinch of dopant outweighs a furnace of thermal motion.',
    ], answer: 'about 2.2×10⁷ Schottky pairs per cm³; relative density drop 10⁻¹⁵ (about 2.2×10⁻¹⁵ g per cm³) — unseen by the balance, felt by every ion that hops' },
    { kind: 'para', text: 'The example also sets the scale of the whole census, and the scale is the surprise. Room-temperature thermal motion — the Schottky fraction of one in 10¹⁵ — scatters a mere 2.2×10⁷ vacancy pairs through every cubic centimetre. The doping ledger of the derivation, at a dose of 10⁻³ mol % SrCl₂, writes 2.23×10¹⁷ cation vacancies into the same cubic centimetre: ten billion times more, manufactured deliberately, at the price of a pinch of dopant in the melt. That ratio is why every practical vacancy census — conductance tuning, solid electrolytes, the migration chemistry of electrodes — is done by doping, not by heating. With both factories priced, the whole lesson folds into one decision map, drawn in the figure below: ask whether the stoichiometry is disturbed; if not, ask which stoichiometric defect the sizes and coordination numbers license — Schottky when the ions are similar and the lattice dense, Frenkel when the cation is small and the gap is big; if yes, ask whether the drift is metal excess or metal deficiency. Run any examination question through the tree and it lands in the right box — including the AgBr case, which exits through both stoichiometric doors at once.' },
    { kind: 'figure', caption: 'the defect decision tree: one root question about stoichiometry, two stoichiometric leaves (Schottky, Frenkel) with their conditions and compounds, two non-stoichiometric leaves (metal excess, metal deficiency), and the AgBr both-doors bar.', svg: fphys7C(680, 430, 'Defect decision tree: a root question box, stoichiometric and non-stoichiometric branches, four labelled leaf boxes with conditions and compounds, and a bottom bar on AgBr carrying both defects', [
      t7c(340, 24, 'the defect decision tree — read the crystal, name the defect', 15, f7C.ink, 'middle', '700'),
      b7c(210, 52, 260, 44, f7C.panel, f7C.ink),
      t7c(340, 70, 'a point defect appears —', 12.5, f7C.ink, 'middle', '700'),
      t7c(340, 88, 'is the stoichiometry disturbed?', 11.5, f7C.ink, 'middle'),
      a7c(300, 96, 180, 126, f7C.mid, 2),
      a7c(380, 96, 500, 126, f7C.mid, 2),
      b7c(40, 130, 280, 38, f7C.white, f7C.teal),
      t7c(180, 148, 'No — STOICHIOMETRIC defect', 12.5, f7C.tealInk, 'middle', '700'),
      t7c(180, 162, 'composition stays 1 : 1', 10.5, f7C.ink, 'middle'),
      b7c(360, 130, 280, 38, f7C.white, f7C.orange),
      t7c(500, 148, 'Yes — NON-STOICHIOMETRIC drift', 12.5, f7C.orange, 'middle', '700'),
      t7c(500, 162, 'cation : anion ratio moves', 10.5, f7C.ink, 'middle'),
      a7c(180, 168, 180, 198, f7C.mid, 2),
      a7c(180, 280, 180, 292, f7C.mid, 2),
      a7c(500, 168, 500, 198, f7C.mid, 2),
      a7c(500, 280, 500, 292, f7C.mid, 2),
      b7c(40, 202, 280, 78, f7C.white, f7C.sep),
      b7c(52, 210, 71, 18, f7C.panel2, f7C.amber, 9),
      t7c(87, 223, 'Schottky', 10, f7C.ink, 'middle', '700'),
      t7c(52, 244, 'equal cation + anion vacancies', 11, f7C.ink, 'start'),
      t7c(52, 260, 'sizes similar · CN high', 11, f7C.ink, 'start'),
      t7c(52, 276, 'NaCl · KCl · CsCl · AgBr — density drops', 11, f7C.red, 'start'),
      b7c(40, 296, 280, 78, f7C.white, f7C.sep),
      b7c(52, 304, 64, 18, f7C.panel2, f7C.amber, 9),
      t7c(84, 317, 'Frenkel', 10, f7C.ink, 'middle', '700'),
      t7c(52, 338, 'small cation → interstitial site', 11, f7C.ink, 'start'),
      t7c(52, 354, 'big size gap · CN low', 11, f7C.ink, 'start'),
      t7c(52, 370, 'ZnS · AgCl · AgBr · AgI — density unchanged', 11, f7C.tealInk, 'start'),
      b7c(360, 202, 280, 78, f7C.white, f7C.sep),
      b7c(372, 210, 97, 18, f7C.panel2, f7C.orange, 9),
      t7c(420, 223, 'metal excess', 10, f7C.ink, 'middle', '700'),
      t7c(372, 244, 'ZnO heated yellow: O₂ out,', 11, f7C.ink, 'start'),
      t7c(372, 260, 'excess Zn²⁺ into interstitials', 11, f7C.ink, 'start'),
      t7c(372, 276, '+ electrons trapped nearby', 11, f7C.orange, 'start'),
      b7c(360, 296, 280, 78, f7C.white, f7C.sep),
      b7c(372, 304, 124, 18, f7C.panel2, f7C.orange, 9),
      t7c(434, 317, 'metal deficiency', 10, f7C.ink, 'middle', '700'),
      t7c(372, 338, 'FeO: some Fe²⁺ sites vacant,', 11, f7C.ink, 'start'),
      t7c(372, 354, 'charge patched by Fe³⁺ pairs', 11, f7C.ink, 'start'),
      t7c(372, 370, 'the F-centre census follows in 7.7', 11, f7C.tealInk, 'start'),
      b7c(40, 384, 600, 36, f7C.panel, f7C.teal),
      t7c(340, 400, 'AgBr carries BOTH — Schottky and Frenkel in one crystal;', 12, f7C.ink, 'middle', '700'),
      t7c(340, 415, 'the density signature separates them: drops → Schottky share · unchanged → Frenkel share', 11.5, f7C.ink, 'middle'),
    ]) },
    { kind: 'heading', text: 'The Census Sealed' },
    { kind: 'para', text: 'Seal the census with three habits that turn it into an instrument. Habit one: name defects by their density signature before anything else — a density that drops announces Schottky or an ordinary vacancy defect; a density that holds announces Frenkel; a composition that has drifted announces the non-stoichiometric family. Habit two: run the charge ledger on every dopant — a divalent guest in a univalent host writes one cation vacancy per dopant ion, the two Cl⁻ of SrCl₂ or CdCl₂ simply join anion sites, and the vacancy count equals the dopant count at every dose. Habit three: keep the two forms of every count visible — the FRACTION (10⁻⁵ mole fraction, one vacancy pair in 10¹⁵) and the COUNT (6.02×10¹⁸ per mol, 2.23×10¹⁷ per cm³, 2.2×10⁷ thermal pairs per cm³) are the same fact in two costumes, and examination questions deliberately switch costumes between the setup and the ask. A student who converts between the two in one line owns the computational half of this lesson; a student who can also read the sizes and the coordination numbers owns the conceptual half.' },
    { kind: 'para', text: 'The census also hangs its hooks backward and forward through the chapter. Backward: the density computations of the cubic arithmetic assumed every site filled — and this lesson says what that assumption costs: a real measured density sits BELOW the perfect-lattice value by exactly the vacancy fraction, so the 2.165 g per cm³ of NaCl already carries its 2.2×10⁷ thermal Schottky pairs inside the number. Forward: the doping preview next lesson moves the ledger from vacancies to electrons — substituting atoms that donate or accept charge carriers instead of vacancies — and the F-centre lesson after that puts an electron into the anion vacancy this lesson left open, painting NaCl yellow and KCl violet. The radius-ratio lesson supplies the deeper grammar beneath the size conditions quoted here: why a small cation hides in a tetrahedral hole, and why the coordination-number gap makes Frenkel dislocation affordable while a cramped octahedral site forbids it. One census, three continuations — and every one of them starts from the paired vacancy, the dislocated cation, and the dopant’s ledger drawn in this lesson.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A Schottky defect in an ionic crystal consists of —',
        options: ['one cation vacancy and one anion vacancy, created together in equal numbers', 'a cation vacancy with the same cation lodged in an interstitial site', 'an extra cation squeezed into an interstitial site, raising the density', 'an electron trapped in an anion vacancy of the lattice'],
        answer: 0,
        explain: 'Schottky is the paired vacancy: equal numbers of cations and anions leave their lattice sites together, keeping the crystal neutral and stoichiometric while the density drops (option A). Option B is the Frenkel anatomy — a vacancy plus an interstitial of the SAME ion; option C is the density-raising interstitial defect; option D is the F centre, the anion-vacancy-plus-electron census that a later lesson walks separately.' },
      { q: 'Which defect leaves the density of the crystal strictly unchanged?',
        options: ['Frenkel — the ion only moves from its lattice site into an interstitial site', 'Schottky — equal numbers of cation and anion vacancies', 'the vacancy defect of a molecular crystal', 'the metal-excess defect that removes anions from their sites'],
        answer: 0,
        explain: 'In a Frenkel event no ion leaves the crystal — one small cation relocates from its site to a nearby interstitial gap — so mass and volume are both exactly unchanged, and so is the density (option A). Schottky and the molecular vacancy defect both remove mass while the volume stays, so the density drops; the anion-removal metal-excess route changes the mass too, and hands the freed electron to the F-centre story of a later lesson.' },
      { q: 'NaCl is doped with SrCl₂ at 1.0×10⁻³ mol %. The number of cation vacancies manufactured per mole of the doped crystal is —',
        options: ['6.02×10²³ — the full mole of sites', '6.02×10²⁰ — the dose taken at face value', '6.02×10¹⁸ — the dose as a fraction, times Avogadro', '2.23×10¹⁷ — the per-cm³ figure instead'],
        answer: 2,
        explain: 'The chain: 1.0×10⁻³ mol % is the mole fraction 1.0×10⁻⁵, and each Sr²⁺ manufactures one cation vacancy, so vacancies per mol = 1.0×10⁻⁵ × 6.02×10²³ = 6.02×10¹⁸ (option C). Option A forgets the dose entirely; option B skips the per-hundred conversion, a hundredfold slip; option D quotes the per-cm³ census (6.02×10¹⁸ ÷ 26.99) — the right number with the wrong denominator.' },
      { q: 'In the defect census, AgBr is the famous curiosity because —',
        options: ['it shows Schottky defects only', 'it shows Frenkel defects only', 'it shows neither — AgBr is the textbook perfect lattice', 'it shows BOTH Schottky and Frenkel defects in the same crystal'],
        answer: 3,
        explain: 'AgBr holds dual citizenship: the Ag⁺ ion is small enough to dislocate into interstitial gaps (Frenkel), yet the Ag⁺-to-Br⁻ size difference stays moderate enough for the paired-vacancy route (Schottky), so both populations share the one crystal (option D). Options A and B each tell half the story; option C is wrong in principle, since every real crystal carries defects. The two shares are separated by their density signatures: the Schottky share drops the density, the Frenkel share leaves it unchanged.' },
      { q: 'Room-temperature NaCl carries 2.23×10²² ion pairs per cm³ with a Schottky fraction near one pair in 10¹⁵. The number of Schottky pairs per cm³ is about —',
        options: ['2.23×10³⁷ — the exponents added', '2.23×10²² — the fraction ignored', '2.23×10¹⁵ — the fraction read as a count', '2.2×10⁷ — the census multiplied by the fraction'],
        answer: 3,
        explain: 'Multiply the pair census by the vacancy fraction: 2.23×10²² × 10⁻¹⁵ = 2.23×10⁷ ≈ 2.2×10⁷ Schottky pairs per cm³ (option D). Option A adds the exponents as if multiplying; option B ignores the fraction altogether; option C confuses the fraction with the count it produces. Tiny as 10⁻¹⁵ sounds, 2.2×10⁷ vacancy pairs per cm³ is a working population — which is why the balance sees nothing while the vacancy-hopping conductance meter sees plenty.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A crystal of KCl displays Schottky defects: in one small region, 500 K⁺ sites and 500 Cl⁻ sites stand empty. (a) Why must the two counts be equal? (b) What happens to the density of the crystal? (c) Does the composition stay stoichiometric?',
          solution: ['Reason the neutrality first: each missing K⁺ removes one unit of positive charge and each missing Cl⁻ one unit of negative — only equal numbers keep the lattice electrically neutral, which is why the Schottky defect is a PAIRED vacancy by definition.', 'Read the density: 500 K⁺ and 500 Cl⁻ have genuinely left the crystal, so mass is gone; the sites they vacated do not shrink the lattice, so the volume is unchanged — the density drops by the fraction of pairs removed.', 'Check the composition: equal numbers of K⁺ and Cl⁻ removed leaves the K : Cl ratio at 1 : 1 — the crystal remains stoichiometric, which is exactly why Schottky sits in the stoichiometric family.', 'Cross-check with the register: KCl is a classic Schottky crystal — similar ion sizes and a high coordination number — the two conditions the comparison table lists for the paired vacancy.'],
          answer: 'equal vacancies preserve neutrality; the density drops (mass leaves, volume does not); the composition stays stoichiometric at 1 : 1' },
        { q: 'ZnS shows Frenkel defects. Explain (a) why it is the Zn²⁺ that dislocates and not the S²⁻, (b) what the defect consists of, and (c) why the density is unchanged.',
          solution: ['Read the sizes: Zn²⁺ is the small ion and S²⁻ the large one — a small ion can slip through the gap between the big anions, while the big S²⁻ cannot fit through any gap at all.', 'Read the coordination: ZnS is a 4 : 4 lattice, so the cation’s site and the nearby interstitial hollow are close in comfort — the second Frenkel condition from the comparison table.', 'Name the anatomy: the Zn²⁺ leaves its lattice site (a cation vacancy) and lodges in an interstitial site (a cation interstitial) — vacancy plus interstitial, one event, both carrying the same ion.', 'Settle the density: the ion has only MOVED — it is still inside the crystal, so mass and volume are both unchanged and the density is unchanged.'],
          answer: 'small Zn²⁺ slips into the interstitial gap of the big S²⁻ lattice; the defect is a cation vacancy plus a cation interstitial; the density is unchanged' },
      ] },
      { level: 'L3', questions: [
        { q: 'Molten NaCl doped with 1.0×10⁻³ mol % of SrCl₂ is crystallised. Compute (a) the mole fraction of SrCl₂, (b) the number of cation vacancies per mole of NaCl, and (c) the number of cation vacancies per cm³ of the crystal (molar volume of NaCl = 26.99 cm³ per mol).',
          solution: ['Convert the census: 1.0×10⁻³ mol % means 1.0×10⁻³ per hundred, so the mole fraction of SrCl₂ is 1.0×10⁻³ ÷ 100 = 1.0×10⁻⁵.', 'Run the charge ledger: each Sr²⁺ replaces two Na⁺ worth of charge — occupying one site and leaving one vacant — so one dopant ion manufactures exactly one cation vacancy.', 'Count per mole: vacancies per mol of NaCl = 1.0×10⁻⁵ × 6.02×10²³ = 6.02×10¹⁸ cation vacancies per mol.', 'Recall the volume: molar volume = 26.99 cm³ per mol (given; it is M ÷ d = 58.44 ÷ 2.165).', 'Divide: vacancies per cm³ = 6.02×10¹⁸ ÷ 26.99 = 2.23×10¹⁷ cation vacancies per cm³.'],
          answer: 'mole fraction 1.0×10⁻⁵; 6.02×10¹⁸ vacancies per mol; 2.23×10¹⁷ vacancies per cm³',
          figures: [{ caption: 'the vacancy census walk: 10⁻³ mol % to the fraction 10⁻⁵, the ledger to 6.02×10¹⁸ per mol, the molar volume 26.99, and the landing at 2.23×10¹⁷ per cm³.', svg: fphys7C(640, 330, 'Vacancy census walk: dose to mole fraction, ledger to 6.02 times ten to the eighteenth per mol, molar volume 26.99, landing at 2.23 times ten to the seventeenth per cm3', [
            t7c(320, 24, 'the vacancy census walk — from mol % to vacancies per cm³', 15, f7C.ink, 'middle', '700'),
            b7c(50, 52, 540, 64, f7C.white, f7C.sep),
            t7c(320, 76, 'step 1 · mole fraction = 10⁻³ mol % ÷ 100 = 10⁻⁵', 12.5, f7C.ink, 'middle', '700'),
            t7c(320, 100, 'step 2 · vacancies per mol = 10⁻⁵ × 6.02×10²³ = 6.02×10¹⁸', 12.5, f7C.tealInk, 'middle', '700'),
            a7c(320, 118, 320, 134, f7C.mid, 2),
            b7c(50, 138, 540, 64, f7C.white, f7C.sep),
            t7c(320, 160, 'step 3 · molar volume = M ÷ d = 58.44 ÷ 2.165 = 26.99 cm³ per mol', 12.5, f7C.ink, 'middle', '700'),
            t7c(320, 184, 'step 4 · vacancies per cm³ = 6.02×10¹⁸ ÷ 26.99 = 2.23×10¹⁷', 12.5, f7C.tealInk, 'middle', '700'),
            b7c(50, 224, 540, 44, f7C.panel, f7C.teal),
            t7c(320, 244, 'every cm³ of the doped crystal carries 2.23×10¹⁷ empty cation sites', 12.5, f7C.ink, 'middle', '700'),
            t7c(320, 262, '— vacancies manufactured to order, not left to thermal chance', 11.5, f7C.tealInk, 'middle'),
            t7c(320, 300, 'one Sr²⁺ in, one vacancy written: the count of vacancies is the count of dopant ions', 12, f7C.ink, 'middle'),
          ]) }] },
        { q: 'The same ledger runs for CdCl₂. NaCl is doped with 2.0×10⁻³ mol % of CdCl₂. How many cation vacancies does one mole of the doped crystal carry, and how many per cm³ (molar volume 26.99 cm³ per mol)? Also state why the anion sublattice is untouched.',
          solution: ['Convert the census: 2.0×10⁻³ mol % = 2.0×10⁻³ ÷ 100 = 2.0×10⁻⁵ mole fraction of CdCl₂.', 'Run the ledger: one Cd²⁺ occupies one Na⁺ site and the second Na⁺ site vacates to balance the +2 charge — one dopant ion, one cation vacancy.', 'Count per mole: 2.0×10⁻⁵ × 6.02×10²³ = 1.20×10¹⁹ cation vacancies per mol of NaCl.', 'Divide by the volume: 1.20×10¹⁹ ÷ 26.99 = 4.46×10¹⁷ cation vacancies per cm³.', 'Explain the anion side: the two Cl⁻ that arrive with each Cd²⁺ simply join ordinary anion sites — the anion sublattice needs no repair, so no anion vacancy ever appears.'],
          answer: '1.20×10¹⁹ cation vacancies per mol = 4.46×10¹⁷ per cm³; the arriving Cl⁻ fill anion sites, so no anion vacancies are created' },
      ] },
      { level: 'L5', questions: [
        { q: 'Room-temperature NaCl carries a Schottky defect fraction of about one pair in 10¹⁵ ion pairs. Taking the ion-pair census as 2.23×10²² pairs per cm³ (from d = 2.165 g per cm³ and M = 58.44), compute (a) the number of Schottky pairs per cm³, (b) the relative density drop, and (c) the absolute density drop in g per cm³.',
          solution: ['Verify the census: pairs per cm³ = d × 6.02×10²³ ÷ M = 2.165 × 6.02×10²³ ÷ 58.44 = 2.23×10²² ion pairs per cm³ — the given number, recomputed from the register.', 'Count the Schottky pairs: one pair vacant in 10¹⁵ gives 2.23×10²² × 10⁻¹⁵ = 2.23×10⁷ ≈ 2.2×10⁷ Schottky pairs per cm³.', 'Apply the density law: relative density drop = vacancy fraction = 10⁻¹⁵ of the density itself.', 'Price the absolute drop: 2.165 × 10⁻¹⁵ ≈ 2.2×10⁻¹⁵ g per cm³ — far below any balance, which is why the defect went unseen for so long.', 'Read the punchline: at 2.2×10⁷ pairs per cm³ the vacancies are still countless in absolute terms — conduction and diffusion feel them even though the balance cannot.'],
          answer: 'about 2.2×10⁷ Schottky pairs per cm³; relative drop 10⁻¹⁵; absolute drop about 2.2×10⁻¹⁵ g per cm³',
          figures: [{ caption: 'the density-drop walk: the pair census 2.23×10²² per cm³, the 10⁻¹⁵ fraction to 2.2×10⁷ pairs, and the relative drop equal to the fraction.', svg: fphys7C(640, 330, 'Density drop walk: pair census 2.23 times ten to the twenty-second per cm3, Schottky count 2.2 times ten to the seventh, law box with relative drop equal to the fraction', [
            t7c(320, 24, 'the density-drop walk — the vacancy fraction is the whole answer', 15, f7C.ink, 'middle', '700'),
            b7c(50, 52, 540, 58, f7C.white, f7C.sep),
            t7c(320, 76, 'step 1 · pairs per cm³ = 2.165 × 6.02×10²³ ÷ 58.44 = 2.23×10²²', 12.5, f7C.ink, 'middle', '700'),
            t7c(320, 98, 'the ion-pair census of room-temperature NaCl', 11.5, f7C.ink, 'middle'),
            a7c(320, 112, 320, 126, f7C.mid, 2),
            b7c(50, 130, 540, 58, f7C.white, f7C.sep),
            t7c(320, 154, 'step 2 · Schottky pairs = 2.23×10²² × 10⁻¹⁵ = 2.2×10⁷ per cm³', 12.5, f7C.ink, 'middle', '700'),
            t7c(320, 176, 'one vacant pair for every 10¹⁵ pairs — the fraction IS the count', 11.5, f7C.tealInk, 'middle'),
            a7c(320, 190, 320, 204, f7C.mid, 2),
            b7c(50, 208, 540, 58, f7C.white, f7C.sep),
            t7c(320, 232, 'step 3 · law: relative density drop = vacancy fraction = 10⁻¹⁵', 12.5, f7C.ink, 'middle', '700'),
            t7c(320, 254, 'absolute drop = 2.165 × 10⁻¹⁵ ≈ 2.2×10⁻¹⁵ g per cm³', 12.5, f7C.tealInk, 'middle', '700'),
            b7c(50, 282, 540, 36, f7C.panel, f7C.teal),
            t7c(320, 304, 'the balance sees nothing at 10⁻¹⁵ — the census is read by conductance', 12.5, f7C.ink, 'middle', '700'),
          ]) }] },
        { q: 'AgBr is the census curiosity: it shows BOTH Schottky and Frenkel defects. Explain why both are possible in the same crystal, predict the density effect of each, and state which defect the photographic process leans on and why.',
          solution: ['Run the size read: the Ag⁺ ion is small enough to slip into interstitial gaps — the Frenkel condition — while the Ag⁺-to-Br⁻ size difference stays moderate, not extreme, so the equal-vacancy pairing is also affordable — the Schottky condition.', 'Let both run: some Ag⁺ leave their sites for interstitials (Frenkel events), while equal numbers of Ag⁺ and Br⁻ vacate together (Schottky events) — the two populations coexist in one crystal.', 'Predict the densities: the Schottky share drops the density, because that mass genuinely leaves the crystal; the Frenkel share leaves the density unchanged, because those ions only change address — so the measured density fall is the Schottky fraction alone, which is how the two shares are separated experimentally.', 'Name the photographic mechanism: the Frenkel share is the working machinery — the interstitial Ag⁺ population gives silver ions mobility inside the crystal, and light-driven aggregation of mobile silver at exposed sites records the latent image.', 'Close the census: without defect mobility AgBr would photograph nothing — the defect population is not damage but the operating parts of the crystal.'],
          answer: 'Ag⁺ is small enough for interstitials while the size gap stays moderate for pairing; Schottky drops the density, Frenkel leaves it unchanged; photography leans on the Frenkel mobility of Ag⁺' },
      ] },
    ] },
  ],
}

export const lessonFphys704: Lesson = {
  id: 'pchem-doping-preview',
  number: '7.4',
  title: 'The Doping Preview',
  concepts: [
    'the silicon atom census: 5.0×10²² atoms per cm³ from d = 2.33 g/cm³ and M = 28.09 g/mol',
    'doping as the designed substitutional defect: the 10⁻⁶ recipe yields 5.0×10¹⁶ dopant atoms per cm³',
    'donor dopants (group 15: P, As) — one spare electron, n-type, electron majority',
    'acceptor dopants (group 13: B, Al, Ga) — one bond short, p-type, hole majority',
    'the hole as a mobile bond vacancy that behaves as a positive carrier',
    'band gaps: Eg(Si) ≈ 1.1 eV and Eg(Ge) ≈ 0.67 eV, banked cross-shelf',
    'compound semiconductors: 13-15 pairs (GaAs, InP) and 12-16 pairs (ZnS, CdS)',
    'intrinsic equality of carriers and the p-n junction named as the doorway',
  ],
  objectives: [
    'Run the silicon atom census: convert the density register (2.33 g per cm³) and the molar mass (28.09 g per mol) into 5.0×10²² atoms per cubic centimetre, and scale that census by a doping recipe to a dopant count.',
    'Classify dopants by their valence ledger: group-15 phosphorus and arsenic as donors that build n-type crystals with electron majorities, group-13 boron, aluminium and gallium as acceptors that build p-type crystals with hole majorities.',
    'Explain the hole as a mobile bond vacancy — how it forms at an acceptor seat, how a neighbouring bond electron hops into it, and why it behaves as a positive carrier without being a proton.',
    'Quote the canonical band gaps — silicon ≈ 1.1 eV and germanium ≈ 0.67 eV, honestly cross-referenced to the physics shelf — and read their consequences for thermal carrier populations and leakage.',
    'Place doping in the wider materials census: 13-15 compound semiconductors (GaAs, InP), 12-16 compound semiconductors (ZnS, CdS), intrinsic versus extrinsic behaviour, and the p-n junction named and deferred.',
  ],
  prerequisites: ['pchem-defect-census', 'pchem-cubic-arithmetic'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'The Impurity With a Job Description' },
    { kind: 'para', text: 'Pure materials are the pride of the analyst and the disappointment of the device engineer. A chemically perfect silicon crystal — every lattice seat occupied, every bond satisfied, nothing extra anywhere — conducts electricity only barely, and worse, its conductivity cannot be steered: warm it and more carriers appear, cool it and they drain away, but no lever exists to fix the population where a circuit wants it. The remedy is the most deliberate dirt in all of science: a controlled trace of a chosen foreign element, stirred into the melt at roughly one atom per million and frozen into the growing crystal as substitutional atoms seated on ordinary lattice sites. The practice is called DOPING, the added atoms are DOPANTS, and the entire microelectronics age stands on the arithmetic of their census. This lesson is a preview in the strict sense. It builds the counting — how many host atoms a cubic centimetre of silicon holds, how many dopant atoms a given recipe delivers, and what each dopant family leaves behind in the lattice — and it names the device consequence without opening it: the junctions, diodes and transistors belong to the physics book, while the numbers that make them possible belong here, in chemistry.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-4-wafer.webp', alt: 'A white-gloved hand holding a shiny circular silicon wafer tilted to catch rainbow light reflections in a bright cleanroom with soft cool lighting', caption: 'a gloved hand holds a finished silicon wafer to the cleanroom light — the crystal whose atom census this lesson runs, doped on purpose at parts per million.' },
    { kind: 'para', text: 'The photograph above shows the object all this arithmetic serves: a circular silicon wafer, sawn from a single grown crystal and held in a white-gloved hand under cleanroom light. Even the glove is part of the chemistry — sodium swept from a bare fingerprint is itself a dopant, and one stray atom in the wrong seat can shift a circuit’s behaviour. The previous lesson counted defects that arrive uninvited: Schottky pairs that lower a density, Frenkel pairs that leave it unchanged, cation vacancies priced at 2.23×10¹⁷ per cubic centimetre in the strontium-doped walk. This lesson counts defects that arrive on purpose. A dopant is a substitutional point defect in exactly the defect census’s vocabulary — a foreign atom seated where a host atom would have sat — but chosen so that its valence-electron ledger carries either one electron more or one electron fewer than the host it replaces. That single electron of difference is the entire mechanism, and the two directions of the difference split the practice into two families: donors, which bring an electron to spare, and acceptors, which bring a seat left empty. Every result in this lesson is one of those two families multiplied by the host census below.' },
    { kind: 'callout', tone: 'definition', title: 'The doping vocabulary, defined', text: 'DOPANT: a foreign element added deliberately to a crystal in controlled trace amounts, seated substitutionally on regular lattice sites. DONOR: a dopant carrying one more valence electron than the host it replaces — group-15 phosphorus or arsenic seated in group-14 silicon — which donates its spare electron to the conduction band. ACCEPTOR: a dopant carrying one valence electron fewer than the host — group-13 boron, aluminium or gallium in silicon — whose short bond accepts an electron from a neighbour and leaves a hole. MAJORITY CARRIER: the mobile charge the dopant family supplies in the greater number — electrons in n-type material, holes in p-type. INTRINSIC: the undoped state, where thermal energy alone generates carriers in equal electron–hole pairs; a doped crystal is called extrinsic. These five terms are the lesson’s whole dictionary, and the census below gives each one its number.' },
    { kind: 'heading', text: 'The Silicon Atom Census' },
    { kind: 'para', text: 'Count the host first, because the dopant census is a fraction of it — the host register is the number everything else scales. Silicon’s density is 2.33 grams per cubic centimetre and its molar mass is 28.09 grams per mole, and both figures are engine registers this chapter banks. The crystal itself has the diamond grammar met back in the unit-cell lesson: a face-centred skeleton carrying a two-atom basis, each atom bonded to four neighbours in a tetrahedral net that runs unbroken through the boule. Nothing in that grammar changes when a dopant arrives — the substitutional guest simply takes one seat in the net — which is precisely why the counting can proceed per cubic centimetre without ever drawing a cell. One cubic centimetre is the natural sample: big enough to carry astronomical counts, small enough to sit on a laboratory bench, and the unit every device specification quotes. The derivation below runs the full walk in three moves — weigh the cube, convert to moles, multiply out — and lands on the single most quoted number in applied solid-state chemistry: the silicon host census of five point zero times ten to the twenty-second atoms per cubic centimetre.' },
    { kind: 'derivation', title: 'The silicon atom census and the donor arithmetic', statement: 'Two multiplications turn a density measurement into a carrier census: the host crystal is weighed and counted per cubic centimetre, then the doping recipe — a fraction of the host — is applied to that count. Both results are registers the whole semiconductor chapter quotes.', steps: [
      { label: 'Weigh the centimetre cube', explanation: 'Silicon’s density register reads 2.33 grams per cubic centimetre, so one cubic centimetre of crystal carries its density in grams — the mass the census counts from.', formula: 'm = d \\times V = 2.33 \\times 1.00 = 2.33\\ \\text{g}' },
      { label: 'Convert grams to moles', explanation: 'The molar mass of silicon is 28.09 grams per mole, so the centimetre cube holds the density divided by the molar mass — a fraction of a mole.', formula: 'n = \\frac{2.33}{28.09} = 0.0829\\ \\text{mol}' },
      { label: 'Multiply by the Avogadro number', explanation: 'Each mole carries 6.02×10²³ atoms, so moles times the Avogadro number is the atom count — the host census per cubic centimetre.', formula: 'N_{\\text{Si}} = 0.0829 \\times 6.02 \\times 10^{23} \\approx 5.0 \\times 10^{22}\\ \\text{atoms per cm}^{3}' },
      { label: 'Apply the doping fraction', explanation: 'The recipe dopes at 10⁻⁶ — one foreign atom per million host atoms — so the dopant census is the host census scaled by that fraction.', formula: 'N_{\\text{dopant}} = 5.0 \\times 10^{22} \\times 10^{-6} = 5.0 \\times 10^{16}\\ \\text{dopant atoms per cm}^{3}' },
      { label: 'Read the census two ways', explanation: 'The same result reads as a per-atom ratio — one dopant per million silicon atoms — and as a per-volume density — 5.0×10¹⁶ dopant atoms in every cubic centimetre; both readings travel forward.', formula: '\\frac{N_{\\text{dopant}}}{N_{\\text{Si}}} = 10^{-6} \\quad\\Rightarrow\\quad \\text{one dopant per } 10^{6} \\text{ host atoms}' },
    ], result: '5.0×10²² silicon atoms per cm³, and 5.0×10¹⁶ dopant atoms per cm³ at the 10⁻⁶ recipe — the host register and the carrier register of the whole lesson.' },
    { kind: 'para', text: 'Read the two results aloud, because both names matter. The first is the HOST REGISTER: 5.0×10²² silicon atoms in every cubic centimetre — twenty-two orders of magnitude beyond anything a balance weighs directly, earned in three honest moves from density and molar mass. The second is the DOPANT REGISTER: the standard recipe dopes at 10⁻⁶, one foreign atom per million host atoms, and 10⁻⁶ of the host census is 5.0×10¹⁶ dopant atoms per cubic centimetre. Notice what kind of number that is. By the standards of analytical chemistry, one part in a million is an exquisitely dilute trace — a whiff, a contaminant to be scrubbed from reagents. By the standards of the crystal, it is a crowd: five hundred thousand billion foreign atoms in a cube the size of a sugar lump, every one seated in the net and every one able to act. The census map below stacks the whole walk in four steps, from the density register through the atom census to the doped carrier count, and it is the figure to memorise: the entire semiconductor industry is bookkeeping at this ratio.' },
    { kind: 'figure', caption: 'the doping census as a four-step map: weigh the host (2.33 g per cm³), count it (5.0×10²² atoms), apply the recipe (× 10⁻⁶, one dopant per million), read the donors (5.0×10¹⁶ per cm³).', svg: fphys7D(680, 400, 'The doping census map: four stacked steps from the density register through the atom census and the recipe fraction to the donor count', [
      t7d(340, 24, 'the doping census — from a recipe fraction to a carrier count', 15, f7D.ink, 'middle', '700'),
      b7d(40, 48, 600, 52, f7D.white, f7D.sep, 6),
      t7d(340, 68, '1 — weigh the host: one cubic centimetre of silicon carries 2.33 g', 13, f7D.ink, 'middle', '700'),
      t7d(340, 88, 'd = 2.33 g per cm³ · M = 28.09 g per mol — the two registers', 11.5, f7D.tealInk, 'middle'),
      a7d(340, 102, 340, 112, f7D.ink, 2),
      b7d(40, 114, 600, 52, f7D.white, f7D.sep, 6),
      t7d(340, 134, '2 — count the host: 2.33 ÷ 28.09 × 6.02×10²³ = 5.0×10²² atoms', 13, f7D.ink, 'middle', '700'),
      t7d(340, 154, 'the atom census — every host site in the centimetre cube', 11.5, f7D.tealInk, 'middle'),
      a7d(340, 168, 340, 178, f7D.ink, 2),
      b7d(40, 180, 600, 52, f7D.white, f7D.sep, 6),
      t7d(340, 200, '3 — apply the recipe: × 10⁻⁶ — one dopant atom per million host atoms', 13, f7D.ink, 'middle', '700'),
      t7d(340, 220, 'the doping fraction — parts-per-million engineering', 11.5, f7D.tealInk, 'middle'),
      a7d(340, 234, 340, 244, f7D.ink, 2),
      b7d(40, 246, 600, 52, f7D.panel, f7D.amber, 6),
      t7d(340, 266, '4 — read the donors: 5.0×10¹⁶ donor atoms per cubic centimetre', 13, f7D.ink, 'middle', '700'),
      t7d(340, 286, 'phosphorus or arsenic in silicon — each donor hands over one electron', 11.5, f7D.tealInk, 'middle'),
      b7d(40, 312, 600, 46, f7D.panel, f7D.teal, 6),
      t7d(340, 331, 'one dopant per million host atoms: 10⁻⁶ × 5.0×10²² = 5.0×10¹⁶ per cm³', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 349, 'the share-multiplication the defect census ran — now delivered on purpose', 12, f7D.tealInk, 'middle'),
    ]) },
    { kind: 'heading', text: 'Donors: Group 15 Inside Group 14' },
    { kind: 'para', text: 'Now give the dopant its face. Phosphorus sits two places to the right of silicon in the periodic table — group 15 against group 14 — and its atoms carry five valence electrons against silicon’s four. Seat a phosphorus atom in the silicon net and it does what the lattice demands: it makes four bonds to four silicon neighbours, satisfying the tetrahedral grammar exactly as a silicon atom would. But the fifth electron has no bond to join. It remains bound to the phosphorus atom only loosely, orbiting in a wide, shallow halo that the thermal vibration of a room-temperature lattice can shake free — a fee the band-gap arithmetic prices far below the 1.1 eV of tearing a true bond electron away. The freed electron joins the conduction sea and roams the crystal; the phosphorus atom stays seated, now carrying one fixed positive charge relative to the lattice around it. Arsenic, also group 15, plays the same role with the same ledger. The anatomy figure below draws the whole arrangement — the seated dopant, the four satisfied bonds, the spare electron and its hop into the conduction band.' },
    { kind: 'figure', caption: 'the n-type anatomy: a phosphorus atom (five valence electrons) seated in the silicon net — four bonds made, the fifth electron donated to the conduction band from a donor level just beneath it.', svg: fphys7D(680, 410, 'N-type donor anatomy: a phosphorus atom in the silicon net with four bonds and a donated fifth electron, beside a band diagram showing the donor level just under the conduction band', [
      t7d(340, 24, 'the n-type anatomy — one phosphorus atom seated in the silicon net', 15, f7D.ink, 'middle', '700'),
      b7d(28, 44, 330, 280, f7D.white, f7D.sep, 6),
      t7d(193, 66, 'the lattice around the dopant', 13, f7D.tealInk, 'middle', '700'),
      l7d(185, 95, 185, 78, f7D.mid, 1.5), l7d(105, 175, 72, 175, f7D.mid, 1.5), l7d(265, 175, 300, 175, f7D.mid, 1.5), l7d(185, 255, 185, 276, f7D.mid, 1.5),
      l7d(185, 159, 185, 111, f7D.ink, 2), l7d(169, 175, 121, 175, f7D.ink, 2), l7d(201, 175, 249, 175, f7D.ink, 2), l7d(185, 191, 185, 239, f7D.ink, 2),
      c7d(185, 95, 12, f7D.mid, f7D.ink, 1.2), t7d(185, 99, 'Si', 11.5, f7D.ink, 'middle', '700'),
      c7d(105, 175, 12, f7D.mid, f7D.ink, 1.2), t7d(105, 179, 'Si', 11.5, f7D.ink, 'middle', '700'),
      c7d(265, 175, 12, f7D.mid, f7D.ink, 1.2), t7d(265, 179, 'Si', 11.5, f7D.ink, 'middle', '700'),
      c7d(185, 255, 12, f7D.mid, f7D.ink, 1.2), t7d(185, 259, 'Si', 11.5, f7D.ink, 'middle', '700'),
      d7d(185, 135, f7D.teal, 4), d7d(145, 175, f7D.teal, 4), d7d(225, 175, f7D.teal, 4), d7d(185, 215, f7D.teal, 4),
      c7d(185, 175, 16, f7D.amber, f7D.orange, 1.5), t7d(185, 180, 'P', 14, f7D.ink, 'middle', '700'),
      c7d(232, 132, 9, 'none', f7D.amber, 1.5), d7d(232, 132, f7D.teal, 4.5),
      a7d(238, 121, 292, 91, f7D.tealInk, 2),
      c7d(300, 84, 13, 'none', f7D.teal, 1.5), d7d(300, 84, f7D.teal, 5),
      t7d(240, 154, 'the fifth electron', 11.5, f7D.ink, 'middle'),
      t7d(306, 114, 'free to roam', 11.5, f7D.tealInk, 'middle'),
      t7d(193, 300, 'four bonds made — one electron left over', 12.5, f7D.ink, 'middle', '700'),
      t7d(193, 316, 'the spare one is bound loosely and donates itself', 11.5, f7D.tealInk, 'middle'),
      b7d(378, 44, 274, 280, f7D.white, f7D.sep, 6),
      t7d(515, 66, 'where the donated electron lands', 13, f7D.orange, 'middle', '700'),
      b7d(398, 84, 234, 26, f7D.white, f7D.teal, 3),
      t7d(515, 101, 'conduction band', 11.5, f7D.tealInk, 'middle', '700'),
      l7d(398, 122, 632, 122, f7D.amber, 2, '6 4'),
      d7d(430, 122, f7D.teal, 5), c7d(430, 122, 9, 'none', f7D.amber, 1.5),
      a7d(444, 118, 452, 108, f7D.tealInk, 2),
      t7d(515, 140, 'donor level — just under the conduction band', 11.5, f7D.amber, 'middle'),
      t7d(515, 168, 'the gap (Eg ≈ 1.1 eV in silicon)', 11.5, f7D.ink, 'middle'),
      b7d(398, 190, 234, 26, f7D.faint, f7D.tealInk, 3),
      t7d(515, 207, 'valence band — the bond sea', 11.5, f7D.ink, 'middle', '700'),
      t7d(515, 250, 'the donor ion stays fixed in its seat;', 11.5, f7D.ink, 'middle'),
      t7d(515, 268, 'only the donated electron roams', 11.5, f7D.tealInk, 'middle'),
      b7d(40, 338, 600, 54, f7D.panel, f7D.teal, 6),
      t7d(340, 358, 'P: five valence electrons — four make bonds, the fifth donates itself', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 378, 'a negative mobile carrier in a neutral lattice — the crystal reads n-type', 12, f7D.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure’s two panels in order. The left panel is the lattice view: four bonds made, one electron left over, drawn with the loose ring that marks it as the crystal’s most easily freed electron. The right panel is the energy view: the conduction band rides above the valence band — the bond sea — and the spare electron sits at a DONOR LEVEL just beneath the conduction band’s lower edge, a stair so short that room-temperature thermal energy supplies it routinely. A dopant that donates is a DONOR, the crystal it builds is called N-TYPE, and the mobile majority it supplies is the electron — the negative carrier that names the type. Keep the charge ledger honest, as the defect census taught: the donated electron is negative, the seated phosphorus ion is one charge positive, and the crystal as a whole stays exactly neutral — what doping changes is not the total charge but the MOBILITY of it, freeing one electron’s worth of charge to roam while pinning its balancing positive partner in place. The defect census already met an accidental cousin of this carrier in heated zinc oxide, where metal excess left trapped electrons; doping builds the same mobile negative charge deliberately, at a recipe-set density.' },
    { kind: 'heading', text: 'Acceptors: Group 13 Inside Group 14' },
    { kind: 'para', text: 'Take the other direction along the periodic table. Boron sits one place to the left of silicon — group 13 against group 14 — and its atoms carry three valence electrons against silicon’s four. Seat a boron atom in the silicon net and the lattice’s demand meets a shortfall: three bonds form and satisfy themselves, but the fourth neighbouring silicon reaches across and finds no electron waiting. The fourth bond is left one seat short — a vacancy in the bond sea, a missing electron with a shape. That vacancy is the HOLE, and it is not a dead placeholder but the most mobile object in the crystal: a neighbouring bond electron, nudged by thermal energy, can hop into the empty seat, satisfying the boron’s bond and leaving its own former bond one seat short in turn. The emptiness has moved. Aluminium and gallium, also group 13, run the same ledger. The anatomy figure below draws the arrangement — the seated boron, three satisfied bonds, the fourth falling short, and the hop that sets the vacancy wandering.' },
    { kind: 'figure', caption: 'the p-type anatomy: a boron atom (three valence electrons) seated in the silicon net — three bonds made, the fourth one electron short, leaving a mobile hole that rides the bond sea.', svg: fphys7D(680, 410, 'P-type acceptor anatomy: a boron atom in the silicon net with three bonds and one short bond holding a mobile hole, beside a band diagram showing the acceptor level just over the valence band', [
      t7d(340, 24, 'the p-type anatomy — one boron atom seated in the silicon net', 15, f7D.ink, 'middle', '700'),
      b7d(28, 44, 330, 280, f7D.white, f7D.sep, 6),
      t7d(193, 66, 'the lattice around the dopant', 13, f7D.tealInk, 'middle', '700'),
      l7d(185, 95, 185, 78, f7D.mid, 1.5), l7d(105, 175, 72, 175, f7D.mid, 1.5), l7d(265, 175, 300, 175, f7D.mid, 1.5),
      l7d(185, 159, 185, 111, f7D.ink, 2), l7d(169, 175, 121, 175, f7D.ink, 2), l7d(201, 175, 249, 175, f7D.ink, 2),
      l7d(185, 191, 185, 239, f7D.red, 2, '5 4'),
      c7d(185, 255, 12, 'none', f7D.red, 2), t7d(185, 259, '?', 11.5, f7D.red, 'middle', '700'),
      d7d(185, 135, f7D.teal, 4), d7d(145, 175, f7D.teal, 4), d7d(225, 175, f7D.teal, 4),
      c7d(185, 215, 7, 'none', f7D.red, 2),
      t7d(212, 219, 'the hole', 11.5, f7D.red, 'start'),
      a7d(150, 182, 174, 209, f7D.orange, 2),
      t7d(178, 232, 'a bond electron hops in', 11.5, f7D.orange, 'end'),
      c7d(185, 175, 16, f7D.orange, f7D.red, 1.5), t7d(185, 180, 'B', 14, f7D.ink, 'middle', '700'),
      t7d(193, 300, 'three bonds made — the fourth falls one short', 12.5, f7D.ink, 'middle', '700'),
      t7d(193, 316, 'the empty seat wanders — a mobile positive hole', 11.5, f7D.tealInk, 'middle'),
      b7d(378, 44, 274, 280, f7D.white, f7D.sep, 6),
      t7d(515, 66, 'where the hole sits', 13, f7D.orange, 'middle', '700'),
      b7d(398, 84, 234, 26, f7D.white, f7D.teal, 3),
      t7d(515, 101, 'conduction band', 11.5, f7D.tealInk, 'middle', '700'),
      t7d(515, 134, 'the gap (Eg ≈ 1.1 eV in silicon)', 11.5, f7D.ink, 'middle'),
      t7d(515, 156, 'acceptor level — just over the bond sea', 11.5, f7D.amber, 'middle'),
      l7d(398, 168, 632, 168, f7D.amber, 2, '6 4'),
      a7d(430, 186, 430, 176, f7D.orange, 2),
      t7d(445, 181, 'a bond electron hops up', 11.5, f7D.ink, 'start'),
      b7d(398, 190, 234, 26, f7D.faint, f7D.tealInk, 3),
      c7d(430, 203, 7, 'none', f7D.red, 2),
      t7d(445, 207, 'a hole rides the bond sea', 11.5, f7D.red, 'start'),
      t7d(515, 250, 'the acceptor ion stays fixed in its seat;', 11.5, f7D.ink, 'middle'),
      t7d(515, 268, 'the hole does the travelling', 11.5, f7D.tealInk, 'middle'),
      b7d(40, 338, 600, 54, f7D.panel, f7D.teal, 6),
      t7d(340, 358, 'B: three valence electrons — one bond short, always grabbing', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 378, 'a positive mobile carrier in a neutral lattice — the crystal reads p-type', 12, f7D.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure’s two panels against the donor’s. The left panel shows the lattice view: three bonds made, the fourth drawn dashed and falling one electron short, the hole ring seated on the shortfall and ready to wander. The right panel shows the energy view: an ACCEPTOR LEVEL sits just above the valence band — the bond sea — so close that a bond electron hops up to it at room temperature without ceremony, satisfying the boron and leaving the hole below in the sea. A dopant that accepts is an ACCEPTOR, the crystal it builds is called P-TYPE, and the mobile majority it supplies is the hole — the positive carrier that names the type. One discipline holds the picture honest: the hole is a MISSING BOND ELECTRON, a mobile vacancy that behaves in every census as a particle of positive charge, but it is not a proton and carries none of the proton’s mass or independence. The boron atom, having accepted an electron, sits fixed with one negative charge relative to the lattice; the roaming hole is its balancing positive shadow. Charge neutrality survives exactly as it did on the donor side — only the sign of the mobile population has flipped.' },
    { kind: 'callout', tone: 'warn', title: 'Four doping slips that cost marks', text: 'Slip one: swapping the labels — n-type means negative MOBILE carriers, electrons, supplied by DONORS; p-type means positive mobile carriers, holes, supplied by ACCEPTORS; classify the dopant’s group first and the type follows. Slip two: calling the hole a proton — a hole is a missing bond electron, a mobile vacancy in the bond sea; it behaves as a positive carrier in every census but carries none of a proton’s mass and sits nowhere. Slip three: mixing the two readings of the census — 10⁻⁶ is a per-atom recipe, 5.0×10¹⁶ per cm³ is its per-volume consequence; an answer that quotes one in the units of the other has dropped a factor of the host register. Slip four: forgetting neutrality — the donated electron and the fixed donor ion balance, the accepted electron and the fixed acceptor ion balance; a doped crystal is not charged, only rearranged in which charges roam. In each slip the arithmetic is easy and the mislabelled concept is the crime: name the group, name the carrier, then quote the register.' },
    { kind: 'para', text: 'Set the two families side by side and the symmetry of the census is the lesson’s spine. Both dopants are substitutional point defects in the defect-census vocabulary; both are seated on ordinary lattice sites; both leave the crystal’s total charge exactly balanced. What differs is the valence ledger alone: one electron of surplus makes a donor and frees a negative carrier; one electron of deficit makes an acceptor and frees a positive vacancy. The two behaviours are the same defect grammar read in mirror image, which is why one table can bank them both. In a doped crystal the engineered carrier dominates and is named the MAJORITY carrier; the thermal pairs of the pure crystal still form, but they are outnumbered and are named MINORITY carriers. The table below banks the whole classification — donor against acceptor against the undoped intrinsic case, with the example elements, the valence ledgers, the lattice consequences and the type names — and it is the most examination-dense artefact of this lesson: nearly every question the topic generates is one of its cells asked in prose.' },
    { kind: 'table', caption: 'the doping census banked: the two dopant families against the pure host — example elements, valence ledgers, lattice consequences, majority carriers and the type names each earns', head: ['doping family', 'example dopants (group)', 'valence electrons vs silicon’s four', 'what the impurity leaves in the lattice', 'majority carrier', 'type name'], rows: [
      ['donor', 'P, As (group 15)', 'five — one spare', 'a loosely held electron donated to the conduction band', 'electron', 'n-type'],
      ['acceptor', 'B, Al, Ga (group 13)', 'three — one short', 'an empty bond seat — a mobile hole in the bond sea', 'hole', 'p-type'],
      ['none — intrinsic', 'pure Si, Ge', 'four — perfectly matched', 'thermal electron–hole pairs in equal numbers', 'neither — balanced', 'intrinsic'],
    ] },
    { kind: 'heading', text: 'Gaps, Compounds and the Physics Doorway' },
    { kind: 'para', text: 'The census needs one energy scale to be complete: the price of freeing a bond electron with no dopant helping. That price is the BAND GAP — the energy interval between the valence band, the sea of satisfied bonds, and the conduction band, the empty roaming states above it. The canonical registers read Eg ≈ 1.1 eV for silicon and Eg ≈ 0.67 eV for germanium, and this book quotes them exactly as the physics shelf banks them: the two books share the numbers because the measurements are the same crystal’s, and honesty favours one register over two. The gap explains both the purity problem and the dopant trick in one stroke. Tearing a true bond electron free costs on the order of an electron volt — too expensive for room-temperature thermal energy to sustain more than a sparse pair population, which is why intrinsic silicon conducts so poorly. The donor’s spare electron, bound in its shallow halo, sits a stair’s width beneath the conduction band and frees itself for a tiny fraction of the gap price; the acceptor’s empty seat sits a stair’s width above the bond sea and fills itself as cheaply. The ladder figure below draws both gaps and the levels that live inside them.' },
    { kind: 'figure', caption: 'the band-gap ladder: germanium frees its bond electron for about 0.67 eV, silicon for about 1.1 eV — with the bands drawn beneath and the donor and acceptor levels that live inside the gap.', svg: fphys7D(680, 400, 'Band gap ladder: germanium at 0.67 eV and silicon at 1.1 eV drawn as bars to one scale, with a band diagram showing the gap and where dopant levels sit', [
      t7d(340, 24, 'the band-gap ladder — the price of freeing a bond electron', 15, f7D.ink, 'middle', '700'),
      t7d(178, 82, 'Ge — germanium', 12.5, f7D.ink, 'end', '700'),
      b7d(190, 67, 147, 22, f7D.faint, f7D.tealInk, 4),
      b7d(349, 61, 80, 28, f7D.panel, f7D.amber, 14),
      t7d(389, 80, '0.67 eV', 12.5, f7D.ink, 'middle', '700'),
      t7d(178, 130, 'Si — silicon', 12.5, f7D.ink, 'end', '700'),
      b7d(190, 115, 242, 22, f7D.mid, f7D.tealInk, 4),
      b7d(444, 109, 74, 28, f7D.panel, f7D.amber, 14),
      t7d(481, 128, '1.1 eV', 12.5, f7D.ink, 'middle', '700'),
      t7d(190, 158, 'bars drawn to one scale — Si costs about 1.6 × Ge', 11.5, f7D.tealInk, 'start'),
      b7d(40, 178, 600, 56, f7D.panel, f7D.teal, 6),
      t7d(340, 198, 'Eg(Si) ≈ 1.1 eV · Eg(Ge) ≈ 0.67 eV — the same gaps on both shelves', 12.5, f7D.ink, 'middle', '700'),
      t7d(340, 220, 'the gap prices the freed bond electron — lower price, more thermal carriers', 12, f7D.tealInk, 'middle'),
      b7d(60, 252, 220, 26, f7D.white, f7D.teal, 3),
      t7d(170, 270, 'conduction band', 11.5, f7D.tealInk, 'middle', '700'),
      a7d(170, 318, 170, 284, f7D.amber, 2.5),
      b7d(60, 322, 220, 26, f7D.faint, f7D.tealInk, 3),
      t7d(170, 340, 'valence band — the bond sea', 11.5, f7D.ink, 'middle', '700'),
      t7d(295, 296, 'the gap: freeing a bond electron costs Eg', 11.5, f7D.ink, 'start'),
      t7d(295, 330, 'dopant levels sit inside the gap:', 11.5, f7D.amber, 'start'),
      t7d(295, 348, 'donor hugs the top band, acceptor the low band', 11.5, f7D.amber, 'start'),
      t7d(340, 382, 'germanium frees electrons more easily · silicon holds them tighter and leaks less', 11.5, f7D.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ladder comparatively, because the comparison is the engineering. Germanium’s 0.67 eV gap is the cheaper price, so room-temperature thermal energy sustains a noticeably larger intrinsic carrier population in germanium than in silicon — more conductivity when wanted, but also more leakage when not, and devices built on germanium shed current they were told to hold. Silicon’s 1.1 eV gap charges more for thermal freedom, holds its spontaneous carrier population down, and lets the dopant recipe — not the weather of the lattice — set the electrical census almost alone. That balance, together with silicon’s chemistry, is why the wafer in this lesson’s photograph is silicon and not germanium: the oxide skin silicon forms protects its surface during processing, and the wider gap holds the leakage floor while the dopants supply the carriers. Neither gap is a number for arithmetic the way the census registers are — both are quoted approximations, banked on the physics shelf and cross-referenced honestly — but their ORDERING is the load-bearing fact: the wider the gap, the more completely the dopants own the carrier census.' },
    { kind: 'para', text: 'Silicon does not exhaust the semiconductor census, and the periodic table offers a second route: build the crystal from two elements instead of one. Pair a group-13 element with a group-15 element — gallium arsenide, indium phosphide — and the valence electrons average to four per atom, reproducing the tetrahedral four-bond grammar of silicon as a binary crystal; these are the 13-15 COMPOUND SEMICONDUCTORS. Pair a group-12 element with a group-16 element — zinc sulfide, cadmium sulfide — and the averaging works again: two plus six, shared across two atoms, lands on four; these are the 12-16 COMPOUND SEMICONDUCTORS, met already in the defect census where zinc sulfide featured among the Frenkel crystals. The compound route trades the perfect single-element lattice for tunable properties — the gaps, the light-emitting behaviour and the carrier mobilities of the 13-15 family in particular let engineers match a material to a task — and the same doping census runs on them: a group-14 atom seated where a group-13 atom belongs plays donor, a group-14 atom seated where a group-15 atom belongs plays acceptor, and the census arithmetic transfers unchanged.' },
    { kind: 'callout', tone: 'insight', title: 'Why one atom in a million moves the needle', text: 'The leverage of parts per million is the quiet marvel of the topic. A doping fraction of 10⁻⁶ is, by any analytical standard, vanishingly small: it would barely register in a spectroscopy report, it shifts the crystal’s density by a few parts in a million — invisible beside the vacancy-driven drops the defect census measured — and it changes the colour, the hardness and the lattice spacing of silicon by amounts no hand can feel. Yet the same fraction rewrites the ELECTRICAL census by orders of magnitude, because the intrinsic carrier population it competes against is itself sparse: the 1.1 eV gap keeps the spontaneous pairs scarce, so even a crowd of 5.0×10¹⁶ engineered carriers per cubic centimetre dominates the counts completely. This is why doping, and not alloying or heating or straining, is the lever the industry chose: it is the one impurity whose effect is grossly out of proportion to its dose, and the disproportion is exactly what the gap arithmetic explains.' },
    { kind: 'para', text: 'Now assemble the carrier census in full, because the pieces make one clean ledger. In the PURE crystal — the intrinsic case — the only carriers are the thermal pairs: every electron torn from a bond leaves a hole behind it, so electrons and holes exist in strictly EQUAL numbers, and the population is set by the gap and the temperature and by nothing else. Doping breaks the symmetry deliberately. In n-type material the donor census floods the electron side, electrons become the majority and holes the minority; in p-type material the acceptor census floods the hole side, holes become the majority and electrons the minority. Both carrier kinds exist in every doped crystal — the thermal pairs never stop forming — but the dopant register sets which kind rules the counts, by margins the parts-per-million arithmetic of the census map guarantees. The naming discipline is exact and examiners police it: intrinsic means equal carriers and no dopant; extrinsic means doped; n and p name the SIGN of the majority carrier, not the sign of the dopant atom, which stays fixed and opposite in each case. Four words — intrinsic, extrinsic, n-type, p-type — sort every conducting crystal this chapter meets.' },
    { kind: 'para', text: 'One arrangement remains to be named, and this lesson only names it. Take one crystal and dope its left half from the donor family and its right half from the acceptor family: the interior boundary where the two populations meet is the P-N JUNCTION. At that boundary the electron-majority region and the hole-majority region exchange carriers across the join until a charged, carrier-empty wall settles between them, and the wall has one-way electrical character — current passes one way and balks the other. That single object is the doorway through which the whole electronic age walks: the diode is a junction; the light-emitting diode is a junction chosen for its gap; the transistor, the solar cell and the laser of every optical network are junctions arranged and layered. The full story — band bending, depletion regions, the current-voltage curve — is physics, and this book defers it to the physics shelf honestly, exactly as it deferred the gap registers. What chemistry contributed is the census the doorway stands on: the host register, the two dopant families, and the arithmetic that sets each side’s population. Name the doorway here; walk through it when the physics book opens.' },
    { kind: 'callout', tone: 'historical', title: 'From cat’s whiskers to zone refining', text: 'The doping story begins in failure. The crystal detectors of early radio — the cat’s-whisker rectifiers — worked or failed by uncontrolled impurities nobody could name; a batch of galena that rectified yesterday might refuse today. The Second World War’s radar programme forced the purification of germanium to unheard standards, and in December 1947 Bardeen, Brattain and Shockley, working at Bell Laboratories on purified, deliberately contaminated germanium, demonstrated the transistor — the first device built out of the dopant census rather than despite it. Silicon took the baton through the 1950s as zone refining — sweeping a molten zone along a rod to sweep the impurities with it — pushed purity toward parts per billion, and pulled single crystals turned the doped melt into the boule that wafers like this lesson’s are sawn from. Even the word is borrowed: DOPING takes its sense from horse-racing, where a doping agent is a controlled additive administered to change performance — an accurate metaphor, right down to the scandal of the uncontrolled dose.' },
    { kind: 'heading', text: 'The Doping Preview Sealed' },
    { kind: 'para', text: 'Seal the census as one compact card. The host register: silicon at 2.33 grams per cubic centimetre and 28.09 grams per mole carries 5.0×10²² atoms per cubic centimetre — three moves, weigh, convert, multiply. The dopant register: the 10⁻⁶ recipe delivers 5.0×10¹⁶ dopant atoms per cubic centimetre, one per million host atoms, per-atom ratio and per-volume density in one reading. The two families: group-15 phosphorus and arsenic are donors — five valence electrons, four bonds, one spare donated — building n-type crystals with electron majorities; group-13 boron, aluminium and gallium are acceptors — three valence electrons, three bonds, one seat short — building p-type crystals with hole majorities. The hole: a mobile bond vacancy that behaves as a positive carrier without being a proton. The gaps: silicon ≈ 1.1 eV and germanium ≈ 0.67 eV, banked cross-shelf. The compounds: 13-15 pairs like gallium arsenide and indium phosphide, 12-16 pairs like zinc sulfide and cadmium sulfide, valence averaging to four. And the doorway: the p-n junction, named and deferred. That is the entire lesson, and the worked example below runs its two registers end to end.' },
    { kind: 'example', title: 'The donor ledger for one cubic centimetre of doped silicon', steps: [
      'Set the host register: pure silicon weighs 2.33 g per cm³ and its molar mass is 28.09 g per mol, so one cubic centimetre carries 5.0×10²² silicon atoms — the census derived above.',
      'Set the recipe: the crystal is doped at 10⁻⁶ — one phosphorus atom per million silicon atoms, stirred into the melt before the boule is grown.',
      'Multiply the registers: donors = 5.0×10²² × 10⁻⁶ = 5.0×10¹⁶ phosphorus atoms per cubic centimetre — a count no balance could weigh directly and no microscope could see one by one.',
      'Cross-read the ratio: the same recipe says one dopant per 10⁶ host atoms; the per-volume figure and the per-atom figure are one census read two ways, and a slip in either betrays the other.',
      'Interpret the carrier side: each phosphorus atom can donate one electron, so full donation supplies up to 5.0×10¹⁶ mobile electrons per cm³ — while the phosphorus ions stay fixed in their lattice seats and the crystal remains electrically neutral overall.',
    ], answer: '5.0×10²² host atoms per cm³; 5.0×10¹⁶ donor atoms per cm³ at the 10⁻⁶ recipe — one dopant per million silicon atoms' },
    { kind: 'para', text: 'The example deserves one paragraph of debrief, because its numbers behave differently from every other pair in the chapter. The two registers — 5.0×10²² and 5.0×10¹⁶ — differ by a factor of exactly one million, and that factor is not a rounding accident but the recipe itself: the doping fraction IS the ratio, chosen in the melt and frozen into the crystal. Compare the defect census’s strontium-doped sodium chloride walk, where a 10⁻⁵ mole fraction produced 6.02×10¹⁸ cation vacancies per mole and 2.23×10¹⁷ per cubic centimetre: the same arithmetic shape — a fraction of a host census scaled to a defect count — run on a different crystal with a different host register. That is the deeper point of this lesson: doping is the defect census with intent, and the arithmetic transfers between crystals with nothing but the host numbers changed. The physics book takes the registers from here and bends them into band diagrams and junction equations; the chemistry contribution is finished the moment the two registers are banked and the two families are named. Everything downstream — diodes, transistors, lasers — is a consequence of the ratio between these two numbers.' },
    { kind: 'para', text: 'Return, finally, to the wafer in the glove. The polished disc began as a purified melt doped to recipe, grown into a single crystal boule, sawn into wafers and polished to a mirror; the rainbow sheen catching the cleanroom light is the crystal’s optical perfection, and the glove is the recognition that the dopant census is delicate enough to disturb. Every later step of device making — patterning, layering, junction formation — is the census of this lesson executed again at finer scales: donor regions here, acceptor regions there, each population set by the same multiplication of the host register. The photograph, in other words, is not decoration but the lesson’s destination: a crystal whose every important electrical property was decided by two numbers and two families — 5.0×10²² host atoms and 5.0×10¹⁶ dopant atoms per cubic centimetre, donors and acceptors, one million to one. Hold the census the way the hand holds the wafer — deliberately, cleanly, with the fingerprints counted — and the physics book’s junctions arrive as consequences rather than mysteries.' },
    { kind: 'para', text: 'The exercises that follow run the census on the numbers this lesson banked: the host walk from density to atoms, the donor walk from recipe to carriers, the classification of dopants by periodic-table family, and the reading of gaps against behaviour. The quiz checks the reflexes the examinations will assume — the sign of the majority carrier read off the dopant’s group, the hole defined as a vacancy and not a proton, intrinsic equality stated without hesitation, and the compound families placed by their group pairs. Carry forward two registers, 5.0×10²² and 5.0×10¹⁶; two families, donor and acceptor; two gaps, 1.1 and 0.67 electron-volts; and one doorway, the p-n junction, waiting on the physics shelf. The solid state has now been counted three ways — cells in the grammar lesson, defects in the census lesson, carriers in this one — and the counting has turned description into design: the next time a crystal conducts exactly as intended, it will be because someone ran this arithmetic first.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'One cubic centimetre of pure silicon contains how many silicon atoms, and by which route?',
        options: ['5.0×10²² — 2.33 g ÷ 28.09 g per mol, times the Avogadro number 6.02×10²³', '6.02×10²³ — a cubic centimetre of silicon is one mole by definition', '2.33×10²² — the density figure read directly as an atom count', '5.0×10¹⁶ — the census with the 10⁻⁶ doping fraction already applied'],
        answer: 0,
        explain: 'The census runs weigh, convert, multiply: 2.33 g in the cube, 28.09 g per mol giving 0.0829 mol, times 6.02×10²³ per mol lands on 5.0×10²² atoms per cm³ (option A). Option B would need 28.09 g in the cube — that is the molar mass, not the density. Option C reads the density register as an atom count with no molar bridge in between. Option D quotes the doped donor register, not the undoped host census.' },
      { q: 'Silicon is doped at one phosphorus atom per million silicon atoms. What donor population does the recipe deliver?',
        options: ['5.0×10¹⁶ donor atoms per cm³ — the host census 5.0×10²² scaled by 10⁻⁶', '5.0×10²² donor atoms per cm³ — doping replaces every host atom counted', '5.0×10¹⁹ donor atoms per cm³ — one dopant per thousand host atoms', '5.0×10¹³ donor atoms per cm³ — one dopant per billion host atoms'],
        answer: 0,
        explain: 'The dopant census is a fraction of the host census: 10⁻⁶ of 5.0×10²² is 5.0×10¹⁶ donor atoms per cm³ (option A). Option B confuses the dopant register with the host register — the recipe replaces one site in a million, not all of them. Options C and D misread the recipe as one-in-a-thousand and one-in-a-billion; the ratio of donors to hosts must read one to a million in either the per-atom or the per-volume reading.' },
      { q: 'A silicon crystal is doped with boron, a group-13 element. The crystal becomes — and its majority carrier is —',
        options: ['n-type, with electrons in the majority', 'n-type, with holes in the majority', 'intrinsic, with the carrier populations unchanged', 'p-type, with holes in the majority'],
        answer: 3,
        explain: 'Boron carries three valence electrons against silicon’s four: it seats substitutionally, makes three bonds, and leaves the fourth one electron short — an acceptor whose mobile vacancy is a hole (option D). Holes are the positive majority carrier, so the type is p-type. Option A names the donor behaviour of group-15 elements; option B pairs a positive carrier with the wrong type name; option C describes the undoped intrinsic crystal, which doping by definition leaves.' },
      { q: 'Which statement describes an intrinsic (undoped) semiconductor crystal?',
        options: ['its electrons outnumber its holes by the doping fraction', 'it carries equal concentrations of electrons and holes — every thermal-freed electron leaves one hole behind', 'it carries no mobile carriers at any temperature', 'its carrier population is fixed by the dopant recipe, not by temperature'],
        answer: 1,
        explain: 'Intrinsic means undoped: the only carriers are thermal electron–hole pairs, generated one-for-one, so the two populations are exactly equal (option B). Option A imports a doping fraction into a crystal that has none. Option C forgets that thermal energy always sustains some pair population — the gap sets how sparse, not whether. Option D describes the extrinsic case; the intrinsic census is set by the gap and the temperature alone.' },
      { q: 'Gallium arsenide (GaAs) and cadmium sulfide (CdS) are best classified as',
        options: ['compound semiconductors — GaAs from groups 13 and 15, CdS from groups 12 and 16', 'doped elemental semiconductors — each is silicon carrying a trace impurity', 'metals, since both conduct freely without any doping', 'ionic salts, held together by electrostatic attraction as NaCl is'],
        answer: 0,
        explain: 'Pairing a group-13 element with a group-15 element (GaAs) or a group-12 with a group-16 (CdS) averages four valence electrons per atom and rebuilds the tetrahedral semiconductor grammar as a binary crystal (option A). Option B is impossible — neither compound contains silicon at all. Option C misreads a gapped semiconductor as a metal; the gap is the defining feature. Option D mistakes the covalent tetrahedral net for an ionic lattice of the rock-salt type.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Walk the silicon host census: from the density register (2.33 g per cm³) and the molar mass (28.09 g per mol), compute the number of silicon atoms in one cubic centimetre of pure crystal, quoting each intermediate.',
          solution: ['Weigh the sample: one cubic centimetre of silicon carries its density in mass — 1 cm³ × 2.33 g per cm³ = 2.33 g.', 'Convert mass to moles: divide by the molar mass — 2.33 g ÷ 28.09 g per mol = 0.0829 mol of silicon.', 'Multiply by the Avogadro number: 0.0829 mol × 6.02×10²³ atoms per mol = 5.0×10²² atoms.', 'Check the magnitude: the register sits near the defect census’s sodium-chloride ion-pair count of 2.23×10²² per cm³ — same order, denser crystal, plausible.', 'State the register: 5.0×10²² silicon atoms per cubic centimetre — the host census every doping fraction scales.'],
          answer: '5.0×10²² silicon atoms per cm³ (2.33 g ÷ 28.09 g per mol × 6.02×10²³)',
          figures: [{ caption: 'the silicon atom-count walk: mass 2.33 g, moles 0.0829, atoms 5.0×10²² per cm³ — three moves from the density register to the host census.', svg: fphys7D(640, 300, 'Silicon atom count walk: weigh 2.33 grams, convert to 0.0829 moles, multiply out to 5.0 times 10 to the 22 atoms per cubic centimetre', [
            t7d(320, 24, 'the silicon census walk — density to atoms per cubic centimetre', 15, f7D.ink, 'middle', '700'),
            b7d(40, 48, 560, 56, f7D.white, f7D.sep),
            t7d(320, 68, 'weigh the cube: 1 cm³ × 2.33 g/cm³ = 2.33 g', 13, f7D.ink, 'middle', '700'),
            t7d(320, 88, 'the density register weighs the centimetre cube', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 112, 560, 56, f7D.white, f7D.sep),
            t7d(320, 132, 'convert to moles: 2.33 g ÷ 28.09 g/mol = 0.0829 mol', 13, f7D.ink, 'middle', '700'),
            t7d(320, 152, 'the molar mass turns grams into moles', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 176, 560, 56, f7D.white, f7D.sep),
            t7d(320, 196, 'multiply out: 0.0829 mol × 6.02×10²³ = 5.0×10²² atoms', 13, f7D.ink, 'middle', '700'),
            t7d(320, 216, 'the Avogadro number finishes the census', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 240, 560, 40, f7D.panel, f7D.teal, 6),
            t7d(320, 264, '5.0×10²² silicon atoms per cubic centimetre — the host register', 13.5, f7D.ink, 'middle', '700'),
          ]) }] },
        { q: 'Germanium’s band gap reads ≈ 0.67 eV and silicon’s ≈ 1.1 eV. State which element frees a bond electron more cheaply and what that means for the intrinsic carrier populations at room temperature.',
          solution: ['Read the registers: freeing a bond electron in germanium costs about 0.67 eV; in silicon about 1.1 eV — the gap is the price of tearing an electron off its bond.', 'Compare the prices: germanium’s gap is the lower — roughly 0.67 against 1.1 — so thermal energy buys more freed electrons per unit of lattice vibration there.', 'Draw the population consequence: the intrinsic pair population grows steeply as the gap falls, so germanium sustains the larger spontaneous carrier census at room temperature.', 'Draw the device consequence: the same cheapness becomes leakage in a junction — carriers the doping recipe did not order still form, and germanium holds less of a floor against them.', 'State the verdict: germanium frees the bond electron more cheaply; silicon’s wider gap keeps its intrinsic population sparser and lets the dopant census rule the counts.'],
          answer: 'germanium — the 0.67 eV gap frees bond electrons more cheaply than silicon’s 1.1 eV, so germanium carries the larger intrinsic pair population' },
      ] },
      { level: 'L3', questions: [
        { q: 'A silicon melt is doped with phosphorus at one donor atom per 10⁶ silicon atoms. Compute the donor concentration per cubic centimetre, name the majority carrier, and classify the crystal.',
          solution: ['Set the host register: 5.0×10²² silicon atoms per cm³, from the density-molar-mass census of the derivation.', 'Apply the recipe: the fraction is 10⁻⁶, so donors = 5.0×10²² × 10⁻⁶ = 5.0×10¹⁶ phosphorus atoms per cm³.', 'Classify the dopant: phosphorus is group 15 — five valence electrons, four bonds, one spare — a donor.', 'Name the carrier and the type: the donated spare electrons roam as the majority; the crystal is n-type with electron majorities.', 'Cross-check the ratio: 5.0×10¹⁶ against 5.0×10²² is exactly one in a million — the recipe read back from the registers.'],
          answer: '5.0×10¹⁶ donor atoms per cm³; electrons are the majority carriers; the crystal is n-type',
          figures: [{ caption: 'the donor-concentration walk: the host census 5.0×10²² scaled by the 10⁻⁶ recipe lands on 5.0×10¹⁶ donor atoms per cm³.', svg: fphys7D(640, 300, 'Donor concentration walk: host census 5.0 times 10 to the 22, recipe factor 10 to the minus 6, donors 5.0 times 10 to the 16 per cubic centimetre', [
            t7d(320, 24, 'the donor walk — census × recipe', 15, f7D.ink, 'middle', '700'),
            b7d(40, 48, 560, 56, f7D.white, f7D.sep),
            t7d(320, 68, 'host census: 5.0×10²² silicon atoms per cm³', 13, f7D.ink, 'middle', '700'),
            t7d(320, 88, 'from d = 2.33 g/cm³ and M = 28.09 g/mol — the previous walk', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 112, 560, 56, f7D.white, f7D.sep),
            t7d(320, 132, 'recipe: × 10⁻⁶ — one phosphorus atom per million host atoms', 13, f7D.ink, 'middle', '700'),
            t7d(320, 152, 'the doping fraction, set in the melt', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 176, 560, 56, f7D.white, f7D.sep),
            t7d(320, 196, 'donors: 5.0×10²² × 10⁻⁶ = 5.0×10¹⁶ per cm³', 13, f7D.ink, 'middle', '700'),
            t7d(320, 216, 'one multiplication, one carrier register', 11.5, f7D.tealInk, 'middle'),
            b7d(40, 240, 560, 40, f7D.panel, f7D.teal, 6),
            t7d(320, 264, '5.0×10¹⁶ donor atoms per cm³ — each able to free one electron', 13.5, f7D.ink, 'middle', '700'),
          ]) }] },
        { q: 'A silicon crystal is doped with gallium. Classify the dopant, name the majority carrier, and explain — in the defect census’s vocabulary — why the crystal stays electrically neutral while its mobile population turns positive.',
          solution: ['Classify by group: gallium is group 13 — three valence electrons against silicon’s four — an acceptor, seated substitutionally like every dopant of this lesson.', 'Build the defect: three bonds satisfy themselves; the fourth falls one electron short, a substitutional point defect carrying a built-in vacancy — the hole.', 'Name the majority: the hole wanders the bond sea as a positive mobile vacancy, so holes are the majority carriers and the crystal is p-type.', 'Balance the charges: the gallium site, having accepted a bond electron, carries one fixed negative charge relative to the lattice; the roaming holes are its balancing positive population — the total charge stays zero.', 'Contrast with the donor side: phosphorus fixed a positive ion and roamed a negative electron; gallium fixes a negative ion and roams a positive vacancy — one mirror image, two neutral crystals.'],
          answer: 'gallium is an acceptor; holes are the majority carriers; the crystal is p-type and neutral — the fixed negative acceptor ion balances the roaming positive hole' },
      ] },
      { level: 'L5', questions: [
        { q: 'A doped silicon crystal carries 5.0×10¹⁶ donor atoms per cubic centimetre. Express the doping as a fraction of host sites and as one dopant per N host atoms, and state the maximum mobile-electron population the donors can supply per cubic centimetre, with the assumption named.',
          solution: ['Set the host register: 5.0×10²² silicon atoms per cm³ — the density-molar-mass census.', 'Form the fraction: 5.0×10¹⁶ ÷ 5.0×10²² = 10⁻⁶ — the doping fraction of host sites, one part in a million.', 'Invert for the ratio: one dopant per 10⁶ host atoms — the per-atom reading of the same register.', 'Bound the carrier supply: each donor carries one spare electron, so complete donation supplies up to 5.0×10¹⁶ mobile electrons per cm³ — the assumption is full ionisation, every spare electron freed.', 'Place the assumption: room-temperature thermal energy easily covers the donor stair, so full ionisation is the standard reading; the intrinsic thermal pairs still exist but are outnumbered — the donors supply the majority census.'],
          answer: 'fraction 10⁻⁶ of host sites; one dopant per 10⁶ host atoms; up to 5.0×10¹⁶ electrons per cm³ at full ionisation' },
        { q: 'Classify each entry and predict its electrical behaviour: arsenic seated in silicon; gallium seated in silicon; gallium arsenide as a compound; cadmium sulfide as a compound. Then name the junction formed by joining an n-type region to a p-type region, and state which book carries that story forward.',
          solution: ['Arsenic in silicon: group 15 against group 14 — five valence electrons, one spare — a donor; the crystal runs n-type with electron majorities.', 'Gallium in silicon: group 13 against group 14 — three valence electrons, one bond short — an acceptor; the crystal runs p-type with hole majorities.', 'Gallium arsenide: a 13-15 compound semiconductor — group 13 plus group 15 averages four valence electrons per atom, the tetrahedral grammar rebuilt as a binary crystal.', 'Cadmium sulfide: a 12-16 compound semiconductor — group 12 plus group 16 averages four again; the same grammar on a second pairing, met in the defect census as a Frenkel crystal.', 'The junction: joining an electron-majority region to a hole-majority region builds the p-n junction — the doorway to diodes and transistors, whose band-bending story the physics book carries.'],
          answer: 'As in Si: donor, n-type; Ga in Si: acceptor, p-type; GaAs: 13-15 compound semiconductor; CdS: 12-16 compound semiconductor; the join is the p-n junction, deferred to the physics book' },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys704.ts P02 reads the ch.6-style seat-letter export name.

export const lessonFphys705: Lesson = {
  id: 'pchem-radius-ratio-census',
  number: '7.5',
  title: 'Ionic Radii, Radius Ratio and Nearest Neighbours',
  concepts: ['octahedral and tetrahedral holes', 'the radius ratio and its windows', 'coordination numbers 4, 6 and 8', 'the NaCl, CsCl and ZnS registers', 'the void census N octahedral + 2N tetrahedral', 'the isoelectronic radius series', 'unit-cell stoichiometry of ionic crystals'],
  objectives: [
    'Count the holes a close-packed anion array owes — N octahedral and 2N tetrahedral per N anions — and convert hole occupancy into formulas (ZnS, Al₂O₃, Li₂Se, TiO₂, CaF₂) the way the OpenStax worked examples walk.',
    'Reproduce the four limiting ratios from touching-sphere geometry — triangular 0.1547, tetrahedral 0.2247, octahedral 0.4142, cubic 0.7320 — and seat the CN 4, CN 6 and CN 8 windows between them.',
    'Run the census on the three canonical registers: Na⁺/Cl⁻ = 0.525 → NaCl 6:6, Cs⁺/Cl⁻ = 0.934 → CsCl 8:8, Zn²⁺/S²⁻ = 0.402 → ZnS 4:4, every ratio quoted to three decimals from the school radii.',
    'Explain where ionic radii come from, how the isoelectronic series N³⁻ 171 pm → Al³⁺ 50 pm demonstrates the charge-driven shrink, and why a radius table depends on the coordination number it was measured at.',
    'Apply the school read — cation radius ÷ window floor — including the classic register where a 100 pm cation in a rock-salt solid demands an anion of at least 241.4 pm, and state honestly where the rule bends.',
  ],
  prerequisites: ['pchem-doping-preview', 'pchem-defect-census'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'Why Size Runs the Crystal' },
    { kind: 'para', text: 'The prerequisite lessons catalogued what happens when a lattice is imperfect — the Schottky and Frenkel vacancies of the defect census, the donor and acceptor seats of the doping preview — but in both of them the lattice itself was taken as given. This lesson asks the deeper question: what fixes the lattice in the first place? Why does sodium chloride pack one way, caesium chloride another, and zinc sulphide a third, when all three are simple 1:1 ionic solids? The answer is size. The last three lessons of the packing thread treated a crystal as spheres of ONE size — identical atoms sharing corners, edges and faces. Ionic crystals are different on exactly this point: they consist of two kinds of spheres of markedly different sizes, the bulky anions and the compact cations, and the whole architecture follows from how the small spheres fit among the large ones. OpenStax states the two governing factors plainly: stable ionic structures result when ions of one charge are surrounded by as many oppositely charged ions as possible and when cations and anions are in contact — and which arrangement achieves both is decided by the relative sizes of the ions and by the cation-to-anion count the formula demands.' },
    { kind: 'para', text: 'The photograph below is the whole lesson in one frame. Large marbles packed in a single layer leave curved gaps between them, and the small steel ball bearings dropped onto the tray seat themselves into exactly those gaps — they cannot rest anywhere else, and they rattle if they are too small for the seat. The marbles play the anions: the big, heavily charged spheres that touch one another and carry the framework. The ball bearings play the cations: small, dense, and homeless except inside the gaps. A real crystal builds the same picture in three dimensions, and it adds one question the tray cannot ask: which gap does a given ball-bearing fit? There are gaps of several sizes on offer, each demanding a minimum ball size, and each offering a fixed number of neighbours in return. That trade — a size criterion paid for with a coordination number — is the radius ratio rule, and this lesson prices it, window by window, from pure touching-sphere geometry.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-5-marbles.webp', alt: 'Large glossy blue marbles packed tightly in a single layer on a dark tray with several small shiny steel ball bearings resting in the curved gaps between the marbles under studio macro lighting', caption: 'the macroscopic twin of the ionic census: marbles close-pack like anions and the ball bearings seat themselves in the curved gaps — which gap a ball can occupy is a pure size question, and that is the radius ratio rule.' },
    { kind: 'heading', text: 'Holes in the Close-Packed Array' },
    { kind: 'para', text: 'Build the picture in the standard way: the anions, being larger, are the packers, and the cations live in the holes — the interstices — the packing leaves behind. When one close-packed layer of spheres rests on another, two distinct kinds of gap survive, and OpenStax names both. The smaller hole sits under three spheres of one layer and over one sphere of the next: the four anions surrounding it mark the corners of a tetrahedron, so it is a tetrahedral hole, and a cation seated inside touches four anions. The larger hole sits at the centre of six anions, three in each layer, arranged at the corners of an octahedron: an octahedral hole, and its cation touches six anions. The two holes differ in size because they differ in crowd — four neighbours squeeze a seat more tightly than six spread wider — and every ionic crystal built on close packing is a bookkeeping exercise in which of these seats the cations take, and how many of them they take.' },
    { kind: 'para', text: 'There is a third seat, and it appears when the cation is too large even for the octahedral hole. If no cation fits among close-packed anions, the anions may abandon close packing altogether and adopt a more open simple cubic array; the gaps in that looser framework are cubic holes, each surrounded by eight anions at the corners of a cube. In a simple cubic array of anions there is one cubic hole per anion, and in caesium chloride every one of those holes is occupied; in the fluorite description of calcium fluoride, half of them are. The ladder is therefore complete: tetrahedral seats for the smallest cations, octahedral seats for middleweights, cubic seats for heavyweights — with the anion framework itself re-arranging from closest-packed to simple cubic to make room at the top of the ladder. Which rung a given ion pair lands on is the business of the radius ratio, two sections ahead.' },
    { kind: 'para', text: 'Before any ratio is computed, the census of holes must be counted, because stoichiometry comes from that count. Per N close-packed anions the array owes N octahedral holes and 2N tetrahedral holes — one octahedral gap per anion, two tetrahedral gaps per anion. The figure below draws the census as a map: one box of anions, two boxes of holes, and a chip row of the standard occupancy registers — rock salt fills every octahedral hole, zinc blende fills half the tetrahedral holes, the anti-fluorite family fills all the tetrahedral holes. The same census in unit-cell clothing: an fcc cell of anions holds 4 anions (8 corners at 1/8 each plus 6 faces at 1/2 each), hence 4 octahedral holes — 1 at the body centre and 12 quarter-shares on the edges — and 8 tetrahedral holes, one inside each of the 8 small cubes the cell divides into. N and 2N, or 4 and 8 per cell: one count, two clothing sizes.' },
    { kind: 'figure', caption: 'the void census map: N close-packed anions carry N octahedral holes (one per anion, 3+3 coordination) and 2N tetrahedral holes (two per anion, 3+1 coordination), with the occupancy registers — NaCl fills all N octahedral, ZnS fills N of the 2N tetrahedral, Li₂O fills all 2N tetrahedral — and the per-cell read of 4 octahedral plus 8 tetrahedral for a 4-anion fcc cell.', svg: fphys7E(680, 340, 'Void census map showing N close-packed anions producing N octahedral and two N tetrahedral holes with occupancy register chips', [
      t7e(340, 24, 'the void census — how many holes does close packing owe?', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'count once, use everywhere: N anions carry N octahedral + 2N tetrahedral holes', 12, f7E.tealInk, 'middle', '700'),
      b7e(36, 72, 204, 116, f7E.white, f7E.sep),
      t7e(138, 100, 'N close-packed anions', 12.5, f7E.ink, 'middle', '700'),
      c7e(100, 136, 17, f7E.faint, f7E.tealInk, 1.5),
      c7e(138, 136, 17, f7E.faint, f7E.tealInk, 1.5),
      c7e(176, 136, 17, f7E.faint, f7E.tealInk, 1.5),
      t7e(138, 172, 'N of them, touching', 10.5, f7E.ink, 'middle'),
      a7e(244, 112, 296, 112, f7E.mid, 2),
      a7e(244, 150, 296, 214, f7E.mid, 2),
      b7e(300, 80, 344, 68, f7E.panel2, f7E.amber),
      t7e(472, 106, 'N octahedral holes — one per anion', 12.5, f7E.ink, 'middle', '700'),
      t7e(472, 128, 'three anions above the gap + three below', 11, f7E.ink, 'middle'),
      b7e(300, 180, 344, 68, f7E.panel, f7E.sep),
      t7e(472, 206, '2N tetrahedral holes — two per anion', 12.5, f7E.ink, 'middle', '700'),
      t7e(472, 228, 'three anions in one layer + one in the next', 11, f7E.ink, 'middle'),
      e7eChip(36, 264, 'NaCl: all N octa filled', f7E.panel, f7E.teal),
      e7eChip(216, 264, 'ZnS: N of the 2N tetra filled', f7E.panel2, f7E.amber),
      e7eChip(436, 264, 'Li₂O: all 2N tetra filled', f7E.panel, f7E.teal),
      t7e(340, 308, 'per fcc cell of 4 anions: 4 octahedral + 8 tetrahedral holes — the census the density walk reuses', 12, f7E.tealInk, 'middle', '700'),
      t7e(340, 330, 'hole occupancy is what turns packing arithmetic into chemical formulas', 12, f7E.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Occupancy converts directly into chemical formulas, and the OpenStax worked examples run the conversion twice. Zinc sulphide: the array carries 2N tetrahedral holes per N sulphide ions, zinc ions occupy one-half of them, so the cation count is N — one Zn per S, the formula ZnS, with 4 zinc and 4 sulphide ions in the unit cell. Aluminium oxide — sapphire: aluminium ions occupy two-thirds of the octahedral holes in a close-packed array of oxide ions; per N oxide ions that is 2N/3 cations, a ratio of 2 Al to 3 O, and the formula is Al₂O₃. The check-your-learning twins run the same walk in reverse: lithium ions in ALL the tetrahedral holes of a selenide array give 2N cations per N anions — Li₂Se — and titanium in half the octahedral holes of an oxide array gives TiO₂. The ceilings are worth memorising alongside: cations in tetrahedral holes cap at a 2:1 cation-to-anion ratio, cations in octahedral holes cap at 1:1 — because the hole census itself sets the maximum.' },
    { kind: 'callout', tone: 'insight', title: 'The void census is a treaty between geometry and stoichiometry', text: 'One counting rule — N octahedral and 2N tetrahedral holes per N close-packed anions — quietly powers half of solid-state chemistry. It explains why ZnS is ZnS (half the tetrahedral holes filled), why Al₂O₃ is Al₂O₃ (two-thirds of the octahedral holes filled), why Li₂O and Na₂O are possible at all (all 2N tetrahedral holes filled — the 2:1 ceiling), and why a compound cannot ask for more cations than holes: the geometry physically runs out of seats. The same census returns in the density lesson as the z = 4 of the rock-salt unit cell, and again in the close-packing lesson where hcp and ccp arrays — different stacking, identical hole statistics — offer the same seats. Learn the count once and it keeps paying: the holes are not a detail of packing, they are the bookkeeping system the ionic crystal uses to state its own formula.' },
    { kind: 'heading', text: 'The Radius Ratio Windows' },
    { kind: 'para', text: 'Which hole does a cation choose? Geometry answers with a limiting size for each seat. A cation just fits a hole when it touches every surrounding anion simultaneously — that is the packed, stable arrangement both conditions of the opening demand. Shrink the cation below that critical size and contact is lost: it rattles in a seat it no longer fills, and the crystal carries unnecessary empty space around it. Grow the cation beyond it and the cation pushes its neighbours apart: the anion framework distorts, and when the pushing exceeds a threshold the whole structure re-organises into the next, roomier geometry. So each hole type owns a floor — the limiting radius ratio where the cation exactly touches all its neighbours — and the four floors, computed from touching-sphere geometry alone, are the load-bearing numbers of this lesson: triangular 0.1547 for three planar anions, tetrahedral 0.2247 (that is √(3/2) − 1), octahedral 0.4142 (√2 − 1), and cubic 0.7320 (√3 − 1). The figure below seats the ladder.' },
    { kind: 'derivation', title: 'Deriving the octahedral floor from the touching-sphere geometry', statement: 'The octahedral ratio √2 − 1 = 0.4142 is not a memorised constant — it falls out of one square of touching circles. Four anions of radius R sit at the corners of a square, each touching its two neighbours, and the cation seats itself at the centre, touching all four. Two lines of arithmetic recover the floor.', steps: [
      { label: 'Set the square of anions', explanation: 'Four anions in a plane, each touching its two neighbours: the side of their square is one anion diameter.', formula: '\\text{square side} \\quad s = 2R' },
      { label: 'Carry the square diagonal', explanation: 'The centre cation will touch two OPPOSITE anions along the diagonal — so the diagonal must be computed first.', formula: 'd = s\\sqrt{2} = 2\\sqrt{2}\\,R' },
      { label: 'Impose contact across the diagonal', explanation: 'The cation of radius r touches both opposite anions: the diagonal equals two contact distances, cation radius plus anion radius, end to end.', formula: '2(r + R) = 2\\sqrt{2}\\,R' },
      { label: 'Solve for the cation radius', explanation: 'Divide by two and isolate r — the cation radius the seat demands at exact contact.', formula: 'r + R = \\sqrt{2}\\,R \\quad\\Longrightarrow\\quad r = (\\sqrt{2} - 1)\\,R' },
      { label: 'Seat the floor', explanation: 'Divide by the anion radius and evaluate: the octahedral floor is 0.4142 to four decimals — the number the CN 6 window is built on.', formula: '\\frac{r}{R} = \\sqrt{2} - 1 = 0.4142' },
    ], result: 'the octahedral limiting ratio r⁺/r⁻ = √2 − 1 = 0.4142 — a cation larger than 0.4142 × the anion radius fits the six-coordinated seat; the same construction with the body diagonal gives the cubic floor √3 − 1 = 0.7320, and the tetrahedron centre-to-vertex distance gives √(3/2) − 1 = 0.2247.' },
    { kind: 'para', text: 'Read the ladder in the figure from the bottom rung upward, and the windows assemble themselves. Below 0.1547 no seat at all — even three planar anions cannot be touched, and such cations sit in distorted, heavily coordinated positions no simple rule describes. From 0.1547 the triangular seat opens, a planar curiosity that ionic solids almost never adopt. From 0.2247 the tetrahedral seat opens and with it the CN 4 window, which runs up to the next floor: 0.225 to 0.414. From 0.4142 the octahedral seat opens and the CN 6 window runs to the cubic floor: 0.414 to 0.732. Above 0.732 the cubic seat takes over — CN 8, in the simple-cubic anion framework the last section described. Note the elegant handover at each boundary: the upper edge of one window IS the lower floor of the next geometry, because the ratio that makes the cation exactly fill an octahedral hole is the same ratio at which a cubic seating becomes possible. At an exact boundary either geometry satisfies contact — the census is genuinely ambiguous there, and real crystals resolve it by finer energetics the ratio rule does not price.' },
    { kind: 'figure', caption: 'the hole-ratio ladder: the four limiting ratios seated by coordination number — triangular 0.1547 (CN 3), tetrahedral √(3/2) − 1 = 0.2247 (CN 4), octahedral √2 − 1 = 0.4142 (CN 6), cubic √3 − 1 = 0.7320 (CN 8) — with the CN 4, CN 6 and CN 8 windows seated as chips between the rungs.', svg: fphys7E(680, 430, 'Hole ratio ladder with four limiting ratios seated by coordination number and the CN four six and eight windows between rungs', [
      t7e(340, 24, 'the hole-ratio ladder — the limiting r⁺/r⁻ census', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'each hole is a floor — smaller cations rattle, larger ones push the anions apart', 12, f7E.tealInk, 'middle', '700'),
      t7e(30, 62, 'limiting r⁺/r⁻', 11.5, f7E.ink, 'start', '700'),
      a7e(110, 372, 110, 66, f7E.ink, 1.8),
      l7e(110, 336, 140, 336, f7E.ink, 2),
      e7eBadge(154, 336, '3', f7E.mid),
      t7e(188, 332, 'triangular hole · 2/√3 − 1 = 0.1547', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 350, 'CN 3 — three planar anions; rare in ionic solids', 11.5, f7E.amber, 'start'),
      l7e(110, 272, 140, 272, f7E.ink, 2),
      e7eBadge(154, 272, '4', f7E.amber),
      t7e(188, 268, 'tetrahedral hole · √(3/2) − 1 = 0.2247', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 286, 'CN 4 — the ZnS register opens here (window 0.225–0.414)', 11.5, f7E.amber, 'start'),
      l7e(110, 196, 140, 196, f7E.ink, 2),
      e7eBadge(154, 196, '6', f7E.teal),
      t7e(188, 192, 'octahedral hole · √2 − 1 = 0.4142', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 210, 'CN 6 — the NaCl floor (window 0.414–0.732)', 11.5, f7E.amber, 'start'),
      l7e(110, 116, 140, 116, f7E.ink, 2),
      e7eBadge(154, 116, '8', f7E.orange),
      t7e(188, 112, 'cubic hole · √3 − 1 = 0.7320', 12.5, f7E.ink, 'start', '700'),
      t7e(188, 130, 'CN 8 — the CsCl floor (window above 0.732)', 11.5, f7E.amber, 'start'),
      e7eChip(530, 306, 'CN 3 · below 0.225', f7E.panel, f7E.mid),
      e7eChip(530, 230, 'CN 4 · 0.225–0.414', f7E.panel2, f7E.amber),
      e7eChip(530, 154, 'CN 6 · 0.414–0.732', f7E.panel, f7E.teal),
      e7eChip(530, 80, 'CN 8 · above 0.732', f7E.panel2, f7E.orange),
      b7e(40, 388, 600, 34, f7E.panel, f7E.teal, 6),
      t7e(340, 410, 'the ratio picks the window — the window picks the CN — the CN names the structure', 12.5, f7E.ink, 'middle', '700'),
    ]) },
    { kind: 'table', caption: 'the radius-ratio windows at a glance — the four floors from touching-sphere geometry, the coordination window each opens, and the three school registers seated in them', head: ['hole', 'CN', 'limiting ratio r⁺/r⁻', 'window for that CN', 'school register seated'], rows: [
      ['triangular', '3', '2/√3 − 1 = 0.1547', 'below 0.225 (planar)', 'almost never adopted'],
      ['tetrahedral', '4', '√(3/2) − 1 = 0.2247', '0.225–0.414', 'ZnS: 74/184 = 0.402 → 4:4'],
      ['octahedral', '6', '√2 − 1 = 0.4142', '0.414–0.732', 'NaCl: 95/181 = 0.525 → 6:6'],
      ['cubic', '8', '√3 − 1 = 0.7320', 'above 0.732', 'CsCl: 169/181 = 0.934 → 8:8'],
    ] },
    { kind: 'para', text: 'Using the table is a three-line discipline, and the discipline matters as much as the numbers. Line one: compute the ratio as cation radius over anion radius — numerator and denominator are never interchangeable, and reversing them once turns every verdict upside down. Line two: quote the ratio to three decimals and seat it in the window, using ONE consistent radius register — mixing radii from different tables, or radii measured at different coordination numbers, quietly corrupts the ratio before any window sees it. Line three: read the coordination number, then name the structure the CN corresponds to. What the rule is NOT: a law. It is a first filter derived from a sphere model — real ions are not hard balls, bonds carry covalent character, and lattice enthalpy weighs in. The filter is astonishingly good on its own turf: the three classic registers all land cleanly, and the borderline failures are themselves informative, a point the caution below returns to.' },
    { kind: 'callout', tone: 'warn', title: 'Three ways the window rule gets abused', text: 'Abuse one: treating the window edges as sharp fences. A ratio of 0.410 is inside the CN 4 window by only 0.004 — far smaller than the uncertainty in the radii themselves, so quoting “CN 4, definitely” is false confidence; the honest form is “CN 4 by the census, near the octahedral edge.” Abuse two: mixing radius registers. Every ratio must be computed from one table, at one coordination convention; splicing a cation from one register with an anion from another can move a ratio across an entire window. Abuse three: flipping the fraction. The ratio is ALWAYS cation over anion — the small number over the large — and a ratio above 1 is an immediate alarm that the fraction was inverted, not that the crystal is exotic. Examiners set all three traps; the census walks of this lesson model the clean form.' },
    { kind: 'heading', text: 'The Census Reads: NaCl, CsCl and ZnS' },
    { kind: 'para', text: 'Now run the machine on the three canonical registers, all quoted from the school solid-state register in picometres. Rock salt first: r(Na⁺) = 95, r(Cl⁻) = 181. The ratio is 95 ÷ 181 = 0.525 — comfortably inside the octahedral window 0.414 to 0.732 — so each sodium ion coordinates six chloride ions and, by charge balance, each chloride six sodium ions: a 6:6 structure. The architecture is exactly the hole-census bookkeeping of the last section: chloride ions in a face-centred cubic close-packed array, sodium ions filling EVERY octahedral hole — the body-centre seat and the twelve edge quarter-seats — giving 4 Na⁺ and 4 Cl⁻ per unit cell, 4 formula units, neighbours touching along the cell edges. The figure below seats all three registers side by side; note how the anion sizes barely differ (181, 181, 184 pm) while the structures diverge completely — the cation size alone is re-seating the crystal.' },
    { kind: 'figure', caption: 'the three census reads side by side: NaCl at ratio 0.525 (chloride fcc array, every octahedral hole filled, 6:6, four formula units per cell), CsCl at 0.934 (chloride simple cubic array, caesium at the body centre, 8:8, one formula unit per cell) and ZnS at 0.402 (sulphide fcc array, zinc in half the tetrahedral holes, 4:4, four formula units per cell).', svg: fphys7E(680, 410, 'Three structure panels for NaCl CsCl and ZnS with ratio chips and coordination verdicts', [
      t7e(340, 24, 'the three census reads — NaCl, CsCl, ZnS', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'anion sizes nearly equal (181, 181, 184 pm) — the cation size alone re-seats the structure', 12, f7E.tealInk, 'middle', '700'),
      b7e(28, 62, 200, 260, f7E.white, f7E.sep),
      t7e(128, 86, 'NaCl — rock salt', 12.5, f7E.tealInk, 'middle', '700'),
      e7eChip(74, 96, '95 ÷ 181 = 0.525', f7E.panel, f7E.teal),
      c7e(74, 158, 14, f7E.faint, f7E.tealInk, 1.5), c7e(118, 158, 14, f7E.faint, f7E.tealInk, 1.5), c7e(162, 158, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(74, 200, 14, f7E.faint, f7E.tealInk, 1.5), c7e(118, 200, 14, f7E.faint, f7E.tealInk, 1.5), c7e(162, 200, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(74, 242, 14, f7E.faint, f7E.tealInk, 1.5), c7e(118, 242, 14, f7E.faint, f7E.tealInk, 1.5), c7e(162, 242, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(96, 179, 7, f7E.orange), c7e(140, 179, 7, f7E.orange), c7e(96, 221, 7, f7E.orange), c7e(140, 221, 7, f7E.orange),
      t7e(128, 276, 'Cl⁻ fcc array — every octahedral', 10.5, f7E.ink, 'middle'),
      t7e(128, 292, 'hole filled — 6:6, 4 + 4 per cell', 10.5, f7E.ink, 'middle'),
      t7e(128, 308, 'neighbours touch along cell edges', 10.5, f7E.tealInk, 'middle'),
      b7e(240, 62, 200, 260, f7E.white, f7E.sep),
      t7e(340, 86, 'CsCl — caesium chloride', 12.5, f7E.tealInk, 'middle', '700'),
      e7eChip(286, 96, '169 ÷ 181 = 0.934', f7E.panel2, f7E.orange),
      c7e(298, 172, 14, f7E.faint, f7E.tealInk, 1.5), c7e(382, 172, 14, f7E.faint, f7E.tealInk, 1.5),
      c7e(298, 232, 14, f7E.faint, f7E.tealInk, 1.5), c7e(382, 232, 14, f7E.faint, f7E.tealInk, 1.5),
      l7e(340, 202, 298, 172, f7E.amber, 1.4, '4 3'), l7e(340, 202, 382, 172, f7E.amber, 1.4, '4 3'),
      l7e(340, 202, 298, 232, f7E.amber, 1.4, '4 3'), l7e(340, 202, 382, 232, f7E.amber, 1.4, '4 3'),
      c7e(340, 202, 8, f7E.orange),
      t7e(340, 276, 'Cl⁻ simple cubic array — Cs⁺ at', 10.5, f7E.ink, 'middle'),
      t7e(340, 292, 'the body centre — 8:8, 1 + 1 per cell', 10.5, f7E.ink, 'middle'),
      t7e(340, 308, '8 corner touches (4 shown in plane)', 10.5, f7E.tealInk, 'middle'),
      b7e(452, 62, 200, 260, f7E.white, f7E.sep),
      t7e(552, 86, 'ZnS — zinc blende', 12.5, f7E.tealInk, 'middle', '700'),
      e7eChip(498, 96, '74 ÷ 184 = 0.402', f7E.panel, f7E.amber),
      l7e(552, 206, 552, 156, f7E.amber, 1.4, '4 3'), l7e(552, 206, 512, 210, f7E.amber, 1.4, '4 3'),
      l7e(552, 206, 592, 210, f7E.amber, 1.4, '4 3'), l7e(552, 206, 552, 248, f7E.amber, 1.4, '4 3'),
      c7e(552, 156, 13, f7E.faint, f7E.tealInk, 1.5), c7e(512, 210, 13, f7E.faint, f7E.tealInk, 1.5),
      c7e(592, 210, 13, f7E.faint, f7E.tealInk, 1.5), c7e(552, 248, 13, f7E.faint, f7E.tealInk, 1.5),
      c7e(552, 206, 7, f7E.orange),
      t7e(552, 276, 'S²⁻ fcc array — Zn²⁺ in half the', 10.5, f7E.ink, 'middle'),
      t7e(552, 292, 'tetra holes — 4:4, 4 + 4 per cell', 10.5, f7E.ink, 'middle'),
      t7e(552, 308, 'alternating tetrahedral seats only', 10.5, f7E.tealInk, 'middle'),
      b7e(28, 336, 624, 56, f7E.panel, f7E.teal, 6),
      t7e(340, 358, '0.525 → octahedral · 0.934 → cubic · 0.402 → tetrahedral — one rule, three structures', 12.5, f7E.ink, 'middle', '700'),
      t7e(340, 380, 'and three cell censuses: 4, 1 and 4 formula units — the z the density walk reuses', 12, f7E.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Caesium chloride second: r(Cs⁺) = 169 against the same r(Cl⁻) = 181. The ratio is 169 ÷ 181 = 0.934 — well beyond the cubic floor 0.732 — so the crystal promotes the anion array itself: the chlorides abandon close packing and adopt a simple cubic framework, whose cubic holes are large enough to seat the bulky caesium. Every cubic hole is occupied, the caesium sits at the body centre of the cube touching all eight corner chlorides, and the coordination is 8:8. One caution the examinations love: this is NOT a body-centred cubic lattice in the crystallographic sense — the species at the centre is different from the species at the corners, so there is no lattice point at the centre; the description “bcc” belongs to metals, where every sphere is identical. The cell census likewise shrinks: 8 corner chlorides at 1/8 each plus 1 caesium at the body centre give 1 + 1 = 1 formula unit per cell — the z = 1 that the density walk for CsCl-type crystals uses.' },
    { kind: 'para', text: 'Zinc blende third, and the register tightens. r(Zn²⁺) = 74 against r(S²⁻) = 184 gives 74 ÷ 184 = 0.402 — inside the tetrahedral window 0.225 to 0.414, though close to its upper edge. The verdict: coordination number 4, the zinc ions seated in tetrahedral holes of a close-packed sulphide array. OpenStax renders the same census in words: the zinc ion radius is only about 40 percent of the sulphide radius, so the small ions locate in ALTERNATING tetrahedral holes — one half of the 2N seats filled, every sulphide still touching four zincs. The cell census matches: 4 sulphide ions on the fcc lattice points and 4 zinc ions in their tetrahedral seats, 4 + 4 = 4 formula units per cell. Note what the near-edge position predicts and the mineral record confirms: zinc sulphide is polymorphic — the cubic zinc blende and the hexagonal wurtzite differ only in how the layers stack, and BOTH seat the zinc in tetrahedral holes, because the ratio that picks CN 4 picks the hole type while leaving the stacking a free choice.' },
    { kind: 'para', text: 'Set the three registers side by side and the deeper pattern shows. The anion is nearly the same in all three — chloride 181, chloride 181, sulphide 184 — so the structural variety is bought entirely with the cation: 95 promotes nothing and fills octahedral holes in a close-packed array; 169 overflows the octahedral seat and forces the anions into the looser simple cubic framework to open cubic holes; 74 slips into the tetrahedral seats and leaves half of them empty. The coordination census 6:6, 8:8, 4:4 follows mechanically, and so does the cell stoichiometry — 4, 1 and 4 formula units per cell respectively — which is precisely the z that the density lesson multiplies into d = zM/(a³NA). One rule, three structures, three cell censuses: the radius ratio is the single lever, and the hole census of the first section is the machinery it moves.' },
    { kind: 'heading', text: 'Ionic Radii Themselves' },
    { kind: 'para', text: 'Every ratio above began with two radii, and the radii deserve their own audit, because they are assignments rather than measurements. What X-ray diffraction measures is the CONTACT distance — the internuclear separation between touching ions, 276 pm for the Na–Cl pair of the school register. Splitting that distance between the two spheres is a convention, and different conventions split it differently: the school register seats Na⁺ at 95 pm, while the OpenStax worked example quotes 102 pm against the same 181 pm chloride. Both partitions serve the census, because the windows are generous: 95 ÷ 181 = 0.525 and 102 ÷ 181 = 0.564 both sit squarely in the octahedral window, and both read 6:6. The robust quantity is the ratio inside a window; the fragile quantity is any single radius. A second caveat travels with every table: radii are measured at a stated coordination number, and an ion measured in a CN 6 environment reads larger than the same ion in a CN 4 environment — so the honest ratio uses radii measured at the coordination the prediction is testing, or at least admits the drift.' },
    { kind: 'para', text: 'The cleanest demonstration of what ionic radius responds to is the isoelectronic series — six species carrying the SAME ten electrons: N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺. The register runs 171, 140, 136, 95, 65, 50 pm, and the figure below walks it: a monotone shrink as the nuclear charge climbs from +7 to +13. Same electron cloud, ever stronger nuclear pull — the ten electrons are drawn closer with every added proton, and no change in charge sign interrupts the fall. The series also splits cleanly into its two camps: the three anions (171, 140, 136) are all swollen beyond any neutral atom of their size, extra electrons repelling each other on an unchanged nuclear charge, while the three cations (95, 65, 50) are shrunken well below their neutral parents, the electron surplus gone and the pull uprated. The Born-Haber lesson ahead reuses exactly this physics when it walks neutral sodium 186 pm down to Na⁺ 95 and neutral chlorine up to Cl⁻ 181 in the lattice-enthalpy ledger.' },
    { kind: 'figure', caption: 'the isoelectronic shrink walk: six ten-electron species on one baseline — N³⁻ 171, O²⁻ 140, F⁻ 136, Na⁺ 95, Mg²⁺ 65, Al³⁺ 50 pm — each bar carrying its nuclear-charge badge from Z = 7 to Z = 13, the monotone 171 → 50 fall sealed by the rising-Z arrow underneath.', svg: fphys7E(680, 352, 'Isoelectronic shrink walk with six radius bars for N3 minus O2 minus F minus Na plus Mg2 plus Al3 plus falling from 171 to 50 picometres', [
      t7e(340, 24, 'the isoelectronic shrink walk — ten electrons, six radii', 15, f7E.ink, 'middle', '700'),
      t7e(340, 44, 'N³⁻ → O²⁻ → F⁻ → Na⁺ → Mg²⁺ → Al³⁺ : same electron census, rising nuclear charge', 12, f7E.tealInk, 'middle', '700'),
      a7e(60, 272, 60, 72, f7E.ink, 1.8),
      t7e(30, 62, 'radius (pm)', 11.5, f7E.ink, 'start', '700'),
      b7e(92, 101, 56, 171, f7E.teal, f7E.tealInk, 3),
      e7eBadge(120, 67, '7', f7E.mid),
      t7e(120, 93, '171', 12, f7E.ink, 'middle', '700'),
      t7e(120, 292, 'N³⁻', 12.5, f7E.ink, 'middle', '700'),
      b7e(182, 132, 56, 140, f7E.mid, f7E.tealInk, 3),
      e7eBadge(210, 98, '8', f7E.mid),
      t7e(210, 124, '140', 12, f7E.ink, 'middle', '700'),
      t7e(210, 292, 'O²⁻', 12.5, f7E.ink, 'middle', '700'),
      b7e(272, 136, 56, 136, f7E.faint, f7E.tealInk, 3),
      e7eBadge(300, 102, '9', f7E.mid),
      t7e(300, 128, '136', 12, f7E.ink, 'middle', '700'),
      t7e(300, 292, 'F⁻', 12.5, f7E.ink, 'middle', '700'),
      b7e(362, 177, 56, 95, f7E.amber, f7E.ink, 3),
      e7eBadge(390, 143, '11', f7E.amber),
      t7e(390, 169, '95', 12, f7E.ink, 'middle', '700'),
      t7e(390, 292, 'Na⁺', 12.5, f7E.ink, 'middle', '700'),
      b7e(452, 207, 56, 65, f7E.orange, f7E.ink, 3),
      e7eBadge(480, 173, '12', f7E.orange),
      t7e(480, 199, '65', 12, f7E.ink, 'middle', '700'),
      t7e(480, 292, 'Mg²⁺', 12.5, f7E.ink, 'middle', '700'),
      b7e(542, 222, 56, 50, f7E.red, f7E.ink, 3),
      e7eBadge(570, 188, '13', f7E.red),
      t7e(570, 214, '50', 12, f7E.ink, 'middle', '700'),
      t7e(570, 292, 'Al³⁺', 12.5, f7E.ink, 'middle', '700'),
      l7e(120, 272, 120, 278, f7E.ink, 1.6), l7e(210, 272, 210, 278, f7E.ink, 1.6), l7e(300, 272, 300, 278, f7E.ink, 1.6),
      l7e(390, 272, 390, 278, f7E.ink, 1.6), l7e(480, 272, 480, 278, f7E.ink, 1.6), l7e(570, 272, 570, 278, f7E.ink, 1.6),
      l7e(60, 272, 640, 272, f7E.ink, 2),
      a7e(96, 318, 614, 318, f7E.mid, 2),
      t7e(340, 338, 'nuclear charge Z rises 7 → 13 — ten electrons pulled ever closer: 171 → 50 pm, monotone down', 12.5, f7E.tealInk, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'historical', title: 'Goldschmidt’s tables and Pauling’s first rule — the 1920s settle the sizes', text: 'The radius-ratio census was assembled in one crowded decade. Victor Goldschmidt published his ionic radii tables in 1926 — the first systematic register, built by partitioning measured contact distances among the ions of each crystal — and it is his partitioning spirit that every modern table, including the school register this lesson quotes, inherits. Linus Pauling then supplied the theory: his 1928–1929 papers on the principles determining ionic crystal structures stated as the FIRST of his five rules that a coordination polyhedron of anions forms about each cation, the cation–anion distance set by the sum of the radii and the coordination number set by the radius ratio — the rule this lesson derives, window by window, from touching spheres. The windows themselves were tabulated soon after and have survived a century of diffraction data essentially intact, which is a rare compliment for a spherical-cow model.' },
    { kind: 'para', text: 'The practical fruit of all this is the school read — the backwards use of the window floor. Given the cation and the structure it must adopt, the window floor sets the smallest anion that can still be touched: divide the cation radius by the floor ratio. The worked example below runs the classic register: a rock-salt-structure AB solid with a 100 pm cation demands an anion of at least 100 ÷ 0.4142 = 241.4 pm. The same read runs forwards: given the anion, the largest cation a window admits is floor × anion radius — 0.4142 × 184 = 76.2 pm for any octahedral seat among sulphides, which is exactly the margin the zinc blende register just cleared by 2.2 pm. Keep the direction straight — division when hunting the anion floor, multiplication when capping the cation — and the windows become a two-way sizing tool rather than a memorised list.' },
    { kind: 'example', title: 'The school read — a 100 pm cation demands a 241.4 pm anion', steps: [
      'State the register: a solid AB crystallizes in the NaCl (rock-salt) structure, and the school register gives the cation radius as 100 pm.',
      'Name the floor: the rock-salt structure seats the cation in octahedral holes, and the octahedral floor from the touching-sphere geometry is √2 − 1 = 0.4142.',
      'Set the contact condition: for the cation to touch all six anions, r⁺ ≥ 0.4142 × r⁻ — rearranged for the smallest admissible anion, r⁻ = r⁺ ÷ 0.4142.',
      'Substitute the census: r⁻ = 100 ÷ 0.4142 = 241.4 pm — the anion floor for a 100 pm cation in six-coordination.',
      'Read the verdict both ways: any anion smaller than 241.4 pm leaves the cation rattling and demotes the census toward tetrahedral seats; any larger anion still touches, with the ratio sinking deeper into the octahedral window.',
    ], answer: 'anion floor = 100 ÷ 0.4142 = 241.4 pm — the smallest anion that still touches a 100 pm cation in the rock-salt (6:6) structure' },
    { kind: 'heading', text: 'The Census Sealed' },
    { kind: 'para', text: 'Seal the census as one working loop, run it on any ion pair the examination offers. Radii in: two numbers, one register, picometres. Ratio out: cation over anion, three decimals. Window: 0.225–0.414 for CN 4, 0.414–0.732 for CN 6, above 0.732 for CN 8, with the floors 0.2247, 0.4142 and 0.7320 quotable from √(3/2) − 1, √2 − 1 and √3 − 1. Coordination: the window names it for the cation, charge balance mirrors it for the anion. Structure: 6:6 is rock salt, 8:8 is caesium chloride, 4:4 is zinc blende. And the cell census closes the loop: 4 formula units for the two close-packed arrays, 1 for the simple-cubic one — the z of every density calculation these structures will ever feed. The three registers are the anchors to memorise: 0.525, 0.934, 0.402 — sodium, caesium, zinc — each already seated in the figure of the census reads.' },
    { kind: 'para', text: 'And seal the honesty with it, because the rule’s edge cases are where the real chemistry lives. The zinc register’s 0.402 hugs the octahedral boundary, and zinc sulphide repays the ambiguity with polymorphism — two stackings, both tetrahedral — while magnesium oxide, with a similar ratio, holds the octahedral seat without wobble. Compounds with substantial covalent character can defy the windows outright, because shared electrons change the effective sizes the rule assumes; the rule is a first filter over a spherical model, not a theorem about the quantum ground state. The filters this chapter has built now connect into one chain: the unit-cell grammar counts the shares, the cubic arithmetic prices the packing, the defect census and doping preview populate the imperfections, and THIS lesson fixes why the perfect parent lattices are shaped as they are. Ahead, the close-packing lesson returns to the anion arrays to compare hcp with ccp stacking — the same holes either way — and the Born-Haber lesson converts the radii into lattice enthalpies, where the 787.2 of rock salt against the 3795 of magnesium oxide shows the same size-and-charge census pricing bonds instead of seats.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-day recipe for any radius-ratio census', text: 'The marks live in the sequence, so run it the same way every time. One: write both radii with units — bare numbers forfeit the units mark. Two: compute the ratio cation ÷ anion to three decimals and SHOW the division. Three: name the window with its bounds — “0.525 lies in 0.414–0.732, the octahedral window.” Four: state the coordination number for BOTH ions (6:6, not just “six”). Five: name the structure — rock salt, caesium chloride, zinc blende — and, when asked, the cell census (4 + 4 = 4, or 1 + 1 = 1 formula units). Six: if the question flips the read (anion floor, cation ceiling), divide by or multiply by the floor ratio explicitly — 100 ÷ 0.4142 = 241.4 pm — and quote the floor itself as √2 − 1. Every step is one mark in the classic papers; candidates who jump from radii to “NaCl structure” collect the two endpoint marks and donate the method marks in between.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A cation just fits an octahedral hole in a close-packed anion array. Its limiting radius ratio equals —',
        options: ['√2 − 1 = 0.4142 — four anions touch along the square diagonal and two cap the gap', '√(3/2) − 1 = 0.2247 — the tetrahedral floor', '√3 − 1 = 0.7320 — the cubic floor', '2/√3 − 1 = 0.1547 — the triangular floor'],
        answer: 0,
        explain: 'The octahedral seat is priced by four anions in a plane touching along the square diagonal, which measures 2√2 R; the cation at the centre touches two opposite anions across it, so 2(r + R) = 2√2 R and r/R = √2 − 1 = 0.4142 (option A). Options B, C and D are the real floors of the WRONG seats — tetrahedral 0.2247, cubic 0.7320, triangular 0.1547 — and the derivation block walks option A line by line from the square geometry.' },
      { q: 'The school register gives r(Na⁺) = 95 pm and r(Cl⁻) = 181 pm. The radius ratio and the coordination it decrees are —',
        options: ['0.525 → tetrahedral, CN 4', '0.525 → octahedral, CN 6 — the rock-salt 6:6 register', '0.934 → cubic, CN 8', '0.402 → tetrahedral, CN 4'],
        answer: 1,
        explain: '95 ÷ 181 = 0.525, which sits between 0.4142 and 0.732 — the octahedral window — so each Na⁺ touches six Cl⁻ and each Cl⁻ six Na⁺: the rock-salt 6:6 structure (option B). Option C quotes the caesium register (169 ÷ 181 = 0.934, cubic, 8:8); option D quotes the zinc blende register (74 ÷ 184 = 0.402); option A seats a correct ratio in the wrong window — the classic fraction-or-window mix-up the warn callout lists.' },
      { q: 'A close-packed array contains N anions. The void census it carries is —',
        options: ['N octahedral holes and 2N tetrahedral holes', 'N octahedral holes and N tetrahedral holes', '2N octahedral holes and N tetrahedral holes', 'no holes — close packing leaves none'],
        answer: 0,
        explain: 'Per close-packed anion the array owes one octahedral hole (three anions above the gap, three below) and two tetrahedral holes (three-plus-one, on both stagger positions) — option A. Per fcc unit cell of 4 anions that is 4 octahedral plus 8 tetrahedral, the census the hole-occupancy formulas ride on: all octa filled gives 1:1 (NaCl), half the tetra gives 1:1 (ZnS), all tetra gives 2:1 (Li₂O). Option D fails on arithmetic — even the tightest sphere packing leaves 26 percent of the volume void.' },
      { q: 'Zn²⁺ (74 pm) against S²⁻ (184 pm): the radius ratio predicts —',
        options: ['0.934 → cubic hole → CsCl-type 8:8', '0.402 → tetrahedral window → ZnS-type 4:4, with Zn²⁺ in half the tetrahedral holes', '0.525 → octahedral hole → NaCl-type 6:6', '0.1547 → triangular hole → planar three-coordination'],
        answer: 1,
        explain: '74 ÷ 184 = 0.402, inside the tetrahedral window 0.225–0.414, so zinc blende seats Zn²⁺ in alternating (half) tetrahedral holes of the S²⁻ fcc array — 4 + 4 = 4 formula units per cell (option B). Option A is the caesium ratio against chloride; option C is the sodium ratio; option D quotes the triangular floor, a planar geometry ionic solids essentially never adopt. Note the honest coda: 0.402 sits near the octahedral edge, and zinc sulphide’s two polymorphs agree on CN 4 while differing only in stacking.' },
      { q: 'The isoelectronic ten-electron series N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺, Al³⁺ shows radii 171, 140, 136, 95, 65, 50 pm. What does the census establish?',
        options: ['the radius grows as the charge grows, positive or negative alike', 'all six ions have identical radii because their electron count is identical', 'the radius oscillates unpredictably across the series', 'the radius falls monotonically as the nuclear charge rises — more protons pull the same ten electrons closer'],
        answer: 3,
        explain: 'All six species carry the same ten-electron census, but the nuclear charge climbs from +7 to +13, and the radius falls steadily 171 → 50 pm with no reversal — option D. Option B mistakes equal electrons for equal radii; option A inverts the trend for the cation half of the series; option C invents an oscillation the monotone register refutes. The series is the cleanest proof that ionic radius is nuclear-charge-governed rather than electron-count-governed, and the Born-Haber lesson reuses the same shrink and swell (Na 186 → 95, Cl → 181) in the lattice-enthalpy ledger.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the radius ratio for rock salt from r(Na⁺) = 95 pm and r(Cl⁻) = 181 pm, and predict the coordination number of both ions and the name of the structure.',
          solution: ['Split the census: divide the cation radius by the anion radius — 95 ÷ 181 = 0.525 (0.5249 to four decimals).', 'Seat the ratio: 0.525 lies between 0.4142 and 0.732 — squarely inside the octahedral window.', 'Read the coordination: the window decrees CN 6 for the cation, and charge balance mirrors it for the anion — a 6:6 structure.', 'Name the register: the rock-salt (NaCl) structure — Cl⁻ in a close-packed fcc array, Na⁺ filling every octahedral hole.', 'Cross-check the cell: 4 Cl⁻ (8 × 1/8 + 6 × 1/2) plus 4 Na⁺ (1 centre + 12 × 1/4 edges) = 4 formula units, the 1:1 stoichiometry the formula demands.'],
          answer: '0.525 → octahedral window → CN 6:6 — the rock-salt (NaCl) structure, 4 formula units per cell' },
        { q: 'A close-packed array contains 1.20×10²³ oxide ions. How many octahedral and tetrahedral voids does it carry? If Al³⁺ ions occupy two-thirds of the octahedral voids (the sapphire census), how many aluminium ions are present and what formula follows?',
          solution: ['Count the holes: N anions carry N octahedral + 2N tetrahedral — 1.20×10²³ octahedral and 2.40×10²³ tetrahedral voids.', 'Seat the occupancy: two-thirds of the octahedral holes filled gives 2/3 × 1.20×10²³ = 8.0×10²² Al³⁺ ions.', 'Form the ratio: Al : O = 8.0×10²² : 1.20×10²³ = 2 : 3 — cations to anions.', 'Name the formula: Al₂O₃ — the sapphire census, exactly the OpenStax worked example walked in this lesson.', 'Close the charge ledger: 2 × (+3) = +6 against 3 × (−2) = −6 — electrostatically balanced, as a real formula must be.'],
          answer: '1.20×10²³ octahedral + 2.40×10²³ tetrahedral voids; 8.0×10²² Al³⁺ → the formula Al₂O₃' },
      ] },
      { level: 'L3', questions: [
        { q: 'The zinc blende register seats Zn²⁺ at 74 pm and S²⁻ at 184 pm. Compute the radius ratio, verify it lands in the tetrahedral window, and compute the smallest Zn²⁺ radius that would push the pair into the octahedral window.',
          solution: ['Compute the ratio: 74 ÷ 184 = 0.402 (0.4022 to four decimals).', 'Seat it: 0.402 lies between 0.225 and 0.414 — inside the tetrahedral window, close to its upper edge.', 'Read the register: CN 4 — Zn²⁺ occupies alternating tetrahedral holes of the S²⁻ fcc array, half of the 2N seats, giving ZnS with 4 + 4 ions per cell.', 'Find the promotion radius: the octahedral floor is 0.4142, so r = 0.4142 × 184 = 76.2 pm — the Zn²⁺ radius at which an octahedral seating becomes possible.', 'State the margin: only 2.2 pm of headroom — a register revision of a few picometres could flip a borderline census, which is why the windows are guides with error bars, not fences.'],
          answer: '0.402 → tetrahedral window → CN 4 (ZnS 4:4); the octahedral promotion radius is 0.4142 × 184 = 76.2 pm' },
        { q: 'Lithium selenide can be described as a closest-packed array of selenide ions with lithium ions in ALL of the tetrahedral holes. Using the void census, derive the formula of lithium selenide and count the ions per fcc unit cell.',
          solution: ['Count the holes: per N Se²⁻ anions the close-packed array carries 2N tetrahedral holes.', 'Seat the occupancy: all 2N holes filled by Li⁺ gives 2N cations against N anions — a 2:1 census.', 'Write the formula: Li₂Se.', 'Count per cell: an fcc cell holds 4 anions (8 × 1/8 corners + 6 × 1/2 faces) and therefore 8 tetrahedral holes — all filled by 8 Li⁺.', 'Verify the cell stoichiometry: 8 Li⁺ : 4 Se²⁻ = 2 : 1 per cell, and the charge ledger closes at 8 × (+1) = 8 against 4 × (−2) = 8.'],
          answer: 'Li₂Se; 8 Li⁺ and 4 Se²⁻ per fcc unit cell — all 8 tetrahedral holes filled' },
      ] },
      { level: 'L5', questions: [
        { q: 'A solid AB crystallizes in the NaCl (rock-salt) structure, and its cation has radius 100 pm. Using the octahedral floor ratio, compute the minimum anion radius that still allows contact in an octahedral hole, and state what happens if the real anion is smaller than your answer.',
          solution: ['State the floor: in the octahedral geometry the limiting ratio is √2 − 1 = 0.4142 — the cation at exact contact with all six surrounding anions.', 'Set the condition: contact requires r⁺ ≥ 0.4142 × r⁻; rearranged for the smallest admissible anion, r⁻ = r⁺ ÷ 0.4142.', 'Substitute the census: r⁻ = 100 ÷ 0.4142 = 241.4 pm — the anion floor for a 100 pm cation in six-coordination.', 'Interpret the inequality: an anion smaller than 241.4 pm cannot be touched in the octahedral seat, and the census demotes the pair toward tetrahedral (CN 4) seating instead.', 'Name the school read: cation ÷ window floor — 100 ÷ 0.4142 = 241.4 pm, the register quoted in every solid-state classroom, always with the floor itself quoted as √2 − 1.'],
          answer: 'anion floor = 100 ÷ 0.4142 = 241.4 pm; a smaller anion demotes the structure toward tetrahedral (CN 4) coordination',
          figures: [{ caption: 'the anion-floor walk: the octahedral floor 0.4142 divides the 100 pm cation radius into the 241.4 pm anion floor — the school read, one division long.', svg: fphys7E(640, 330, 'Anion floor computation walk from a 100 picometre cation through the octahedral floor to 241.4 picometres', [
            t7e(320, 24, 'the anion-floor walk — cation 100 pm in the octahedral window', 15, f7E.ink, 'middle', '700'),
            b7e(40, 52, 560, 62, f7E.white, f7E.sep),
            t7e(320, 76, 'given: a rock-salt-structure AB solid, r⁺ = 100 pm, anion radius unknown', 12.5, f7E.ink, 'middle'),
            t7e(320, 98, 'the octahedral floor: contact requires r⁺/r⁻ ≥ 0.4142 (√2 − 1)', 12.5, f7E.tealInk, 'middle'),
            a7e(320, 118, 320, 136, f7E.mid, 2),
            b7e(40, 140, 560, 56, f7E.white, f7E.sep),
            t7e(320, 162, 'floor condition: r⁺ = 0.4142 × r⁻  →  r⁻ = r⁺ ÷ 0.4142', 12.5, f7E.ink, 'middle'),
            t7e(320, 184, 'substitute the census: r⁻ = 100 ÷ 0.4142', 12.5, f7E.ink, 'middle'),
            a7e(320, 200, 320, 218, f7E.mid, 2),
            b7e(40, 222, 560, 62, f7E.panel, f7E.teal),
            t7e(320, 246, 'r⁻ = 241.4 pm — the smallest anion that still touches', 13.5, f7E.ink, 'middle', '700'),
            t7e(320, 268, 'smaller anions leave the cation rattling; larger ones sink deeper into the window', 11.5, f7E.tealInk, 'middle'),
            t7e(320, 308, 'the school read: divide the cation radius by the window floor — never round the floor itself', 12, f7E.ink, 'middle'),
          ]) }] },
        { q: 'Three AB solids are screened for structure. Candidate P shows a radius ratio of 0.39; candidate Q shows 0.55; candidate R shows 0.86. Classify each candidate by window, coordination number and structure name, and identify which candidate sits closest to a window edge — the one most likely to defy the classification.',
          solution: ['Classify P: 0.39 lies between 0.225 and 0.414 — the tetrahedral window — CN 4, a zinc-blende (ZnS-type) 4:4 structure.', 'Classify Q: 0.55 lies between 0.414 and 0.732 — the octahedral window — CN 6, a rock-salt (NaCl-type) 6:6 structure.', 'Classify R: 0.86 exceeds 0.732 — the cubic window — CN 8, a caesium-chloride (CsCl-type) 8:8 structure in the simple-cubic anion array.', 'Locate the edge risk: P sits at 0.39, only 0.024 below the 0.414 boundary; Q (0.55) is mid-window and R (0.86) is well clear — P carries the thinnest margin.', 'Flag the honest caveat: the near-edge candidate P is the likeliest to defy the census — real crystals add covalent character and lattice-enthalpy terms the sphere model ignores, and borderline registers (ZnS itself at 0.402) are exactly where exceptions live.'],
          answer: 'P: CN 4, ZnS-type 4:4; Q: CN 6, NaCl-type 6:6; R: CN 8, CsCl-type 8:8; P is nearest the 0.414 edge and most likely to defy the rule',
          figures: [{ caption: 'the window-classification walk: three screened ratios (0.39, 0.55, 0.86) seat in the tetrahedral, octahedral and cubic windows — CN 4, 6 and 8 verdicts, with the edge-hugging candidate flagged.', svg: fphys7E(680, 330, 'Window classification walk with three ratio rows seating tetrahedral octahedral and cubic verdicts', [
            t7e(340, 24, 'the window-classification walk — three ratios, three verdicts', 15, f7E.ink, 'middle', '700'),
            e7eChip(40, 64, 'ratio = 0.39', f7E.panel, f7E.teal),
            a7e(146, 74, 186, 74, f7E.mid, 2),
            e7eChip(190, 64, 'tetrahedral · 0.225–0.414', f7E.panel2, f7E.amber),
            a7e(378, 74, 418, 74, f7E.mid, 2),
            b7e(422, 54, 216, 40, f7E.panel, f7E.teal, 8),
            t7e(530, 70, 'CN 4 — ZnS-type 4:4', 12, f7E.ink, 'middle', '700'),
            t7e(530, 86, 'cation in tetrahedral holes', 10, f7E.tealInk, 'middle'),
            e7eChip(40, 138, 'ratio = 0.55', f7E.panel, f7E.teal),
            a7e(146, 148, 186, 148, f7E.mid, 2),
            e7eChip(190, 138, 'octahedral · 0.414–0.732', f7E.panel2, f7E.amber),
            a7e(372, 148, 412, 148, f7E.mid, 2),
            b7e(422, 128, 216, 40, f7E.panel, f7E.teal, 8),
            t7e(530, 144, 'CN 6 — NaCl-type 6:6', 12, f7E.ink, 'middle', '700'),
            t7e(530, 160, 'cation in octahedral holes', 10, f7E.tealInk, 'middle'),
            e7eChip(40, 212, 'ratio = 0.86', f7E.panel, f7E.teal),
            a7e(146, 222, 186, 222, f7E.mid, 2),
            e7eChip(190, 212, 'cubic · above 0.732', f7E.panel2, f7E.orange),
            a7e(340, 222, 380, 222, f7E.mid, 2),
            b7e(422, 202, 216, 40, f7E.panel, f7E.teal, 8),
            t7e(530, 218, 'CN 8 — CsCl-type 8:8', 12, f7E.ink, 'middle', '700'),
            t7e(530, 234, 'cation in cubic holes', 10, f7E.tealInk, 'middle'),
            t7e(340, 296, 'classify from the ratio alone — window first, structure name second', 12.5, f7E.tealInk, 'middle', '700'),
            t7e(340, 316, 'the candidate nearest a window edge carries the widest error bar — flag it', 12, f7E.ink, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

// v-fphys705.ts P02 reads the export under the ch-06-style short name; keep both
// so the seat harness and the chapter contract (lessonFphys7E) both resolve.

export const lessonFphys706: Lesson = {
  id: 'pchem-crystal-systems-close-packing',
  number: '7.6',
  title: 'The Crystal Systems and Close Packing: fcc, bcc and hcp',
  concepts: ['the seven crystal systems: axis and angle constraints from cubic to triclinic', 'the fourteen Bravais lattices: 3+2+4+2+1+1+1 with centring letters P, I, C, F, R', 'close-packed layers and the A, B, C seat vocabulary', 'hcp ABAB versus ccp ABC stacking — both coordination number twelve', 'the hcp hexagonal-prism census: 12 × 1/6 + 2 × 1/2 + 3 = 6 atoms per cell', 'ideal c/a = 1.633 and packing efficiency 74.05% for hcp and ccp alike', 'the void census: 2N tetrahedral + N octahedral holes per N close-packed atoms', 'the metal families: CCP Ag/Al/Ca/Cu/Ni/Pb/Pt, HCP Cd/Co/Li/Mg/Na/Zn, about two-thirds close-packed'],
  objectives: [
    'Classify any crystalline solid into one of the seven crystal systems by reading off its axis-length relations and interaxial angles, and recite the Bravais census 3+2+4+2+1+1+1 = 14 together with the centring letters each system allows.',
    'Describe the close-packed plane and its A, B and C stacking positions, and distinguish hcp (ABAB) from ccp (ABC) while showing that both reach coordination number twelve and 74.05% packing efficiency.',
    'Run the hcp hexagonal-prism census — 12 corner atoms × 1/6, 2 face centres × 1/2, 3 body atoms — to the integer total of six atoms per cell, and defend the whole-number check.',
    'Derive the ideal c/a ratio of 1.633 from the tetrahedral nesting geometry and use it to convert between the hexagonal cell edge a and the repeat height c.',
    'Quote the OpenStax metal families — CCP: silver, aluminium, calcium, copper, nickel, lead, platinum; HCP: cadmium, cobalt, lithium, magnesium, sodium, zinc — and the void census of 2N tetrahedral plus N octahedral holes per N atoms that hands the ionic lessons their seating chart.',
  ],
  prerequisites: ['pchem-radius-ratio-census', 'pchem-cubic-arithmetic'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'The Seven Crystal Systems' },
    { kind: 'para', text: 'Every crystal ever grown answers to a short questionnaire, and this lesson runs it. Two lessons ago the chapter worked inside one room of the crystal house — the cubic family, with its three cells and its share census; the last lesson priced the holes between spheres of different sizes. Now the door opens on the whole building. The question every crystal must answer is geometric, not chemical: how long are your three axes relative to one another, and at what angles do they meet? Those six facts — three edge lengths a, b and c, and the three interaxial angles — form the fingerprint of a crystal cell, and when chemists sorted every known crystal by that fingerprint, the patterns collapsed into exactly seven groups, the SEVEN CRYSTAL SYSTEMS. The amethyst geode in the photograph below shows the census at hand scale: its cavity is lined with hexagonal prism crystals standing shoulder to shoulder, each a six-sided column crowned by a sloping termination. Quartz grew those prisms because its underlying lattice repeats along three axes of which two are equal and meet at one hundred and twenty degrees — the hexagonal system’s signature, stamped on every crystal in the lining. No measurement of chemistry was needed to see it: the prism shape IS the questionnaire’s answer, written in stone. This lesson walks the seven systems one by one, counts the distinct lattices they contribute — fourteen in all — and then turns to the tightest way matter can fill space: the close-packed stackings called hcp and ccp, whose cell arithmetic this lesson computes and whose metal families the OpenStax register banks.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-6-amethyst.webp', alt: 'an amethyst geode lined with hexagonal prism crystals catching the light, the purple prisms standing shoulder to shoulder like a close-packed array', caption: 'an amethyst geode lined with hexagonal prism crystals: quartz repeats along hexagonal axes, so every crystal in the lining grows as a six-sided prism — the seven-system census made visible at the scale of the hand.' },
    { kind: 'para', text: 'Fix the vocabulary before the census. A unit cell is a parallelepiped — a six-faced box whose opposite faces are parallel — and it is fully specified by three edge vectors. The book names the edge lengths a, b and c, and the angles between them α, β and γ, with a strict convention that must be memorised because the census hangs on it: α is the angle between edges b and c, β is the angle between edges a and c, and γ is the angle between edges a and b. Each angle faces the edge not in its name — α sits opposite a, β opposite b, γ opposite c — a detail examiners exploit and slips are made of. With the six numbers a, b, c, α, β, γ in hand, any cell whatever can be described, from a perfect cube to the most lopsided sliver. The seven systems arise by asking which of the six numbers are FORCED equal and which are forced to particular angles by the crystal’s symmetry. A cubic crystal’s symmetry forces a = b = c and all three angles to ninety degrees: four constraints. A triclinic crystal’s symmetry forces nothing: all three lengths differ and all three angles differ, from ninety and from each other. Between those poles lie the other five systems, each holding some subset of constraints. The constraints are not observations — they are symmetry demands, true for every sample of the substance at every temperature below its transition points, which is why the census sorts substances, not specimens.' },
    { kind: 'para', text: 'Now walk the seven rows of the census, with the table-map in the figure below as the field guide. CUBIC is the most constrained: a = b = c and α = β = γ = 90° — the system of the last two lessons, home of the sc, bcc and fcc cells and of iron among many metals. TETRAGONAL relaxes one edge: a = b but c stretches free, all angles still ninety degrees — the system of the tin-rich β-Sn and of the classic white-tin cell. ORTHORHOMBIC relaxes all three lengths — a ≠ b ≠ c — while keeping every angle pinned at ninety: a brick-shaped box of unequal sides. MONOCLINIC bends one angle: all three lengths differ, α and γ hold at ninety degrees, but β leans away — a box pushed over in exactly one direction, which is why the system is called monoclinic: one slope. HEXAGONAL keeps a = b, lets c differ, pins α and β at ninety degrees and fixes γ at one hundred and twenty — the system of the amethyst prisms in the photograph and of the hexagonal cell this lesson will count atom by atom. RHOMBOHEDRAL (older books say trigonal) keeps all three lengths equal but lets every angle lean to the same non-right value: a cube squashed or stretched along its body diagonal, like a calcite rhomb. TRICLINIC constrains nothing: three unequal edges meeting at three unequal, non-special angles — the fully general parallelepiped, and the least symmetric system on the shelf.' },
    { kind: 'figure', caption: 'the seven crystal systems as an axis-and-angle table-map: each row carries a cell sketch, the system name, its edge-length relations, its interaxial-angle constraints and the Bravais lattices it contributes — from cubic, the most constrained row, to triclinic, which constrains nothing.', svg: fphys7F(680, 505, 'The seven crystal systems table map: rows for cubic, tetragonal, orthorhombic, monoclinic, hexagonal, rhombohedral and triclinic with axes, angles and Bravais counts', [
      t7f(340, 24, 'the seven crystal systems — one table-map, every crystal', 15, f7F.ink, 'middle', '700'),
      b7f(28, 40, 624, 384, f7F.white, f7F.sep, 4),
      b7f(29, 48, 622, 26, f7F.panel2, f7F.sep, 0),
      t7f(112, 65, 'system', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 65, 'axes (edge lengths)', 12.5, f7F.ink, 'start', '700'),
      t7f(452, 65, 'interaxial angles', 12.5, f7F.ink, 'start', '700'),
      t7f(617, 65, 'Bravais', 12, f7F.ink, 'middle', '700'),
      l7f(292, 48, 292, 416, f7F.sep, 1), l7f(446, 48, 446, 416, f7F.sep, 1), l7f(582, 48, 582, 416, f7F.sep, 1),
      // row 1 — cubic
      pgF('56,91 88,91 88,117 56,117', f7F.white, f7F.ink, 1.8),
      pgF('62,86 94,86 94,112 62,112', 'none', f7F.teal, 1.2, '4 3'),
      l7f(56,91,62,86, f7F.teal, 1.2), l7f(88,91,94,86, f7F.teal, 1.2), l7f(88,117,94,112, f7F.teal, 1.2), l7f(56,117,62,112, f7F.teal, 1.2),
      t7f(112, 108, 'cubic', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 108, 'a = b = c', 12, f7F.tealInk, 'start', '700'),
      t7f(452, 108, 'α = β = γ = 90°', 11.5, f7F.ink, 'start'),
      t7f(617, 104, '3', 13, f7F.ink, 'middle', '700'), t7f(617, 119, 'P, I, F', 10.5, f7F.tealInk, 'middle'),
      l7f(29, 126, 651, 126, f7F.sep, 1.2),
      // row 2 — tetragonal
      pgF('61,86 81,86 81,118 61,118', f7F.white, f7F.ink, 1.8),
      pgF('67,81 87,81 87,113 67,113', 'none', f7F.teal, 1.2, '4 3'),
      l7f(61,86,67,81, f7F.teal, 1.2), l7f(81,86,87,81, f7F.teal, 1.2), l7f(81,118,87,113, f7F.teal, 1.2), l7f(61,118,67,113, f7F.teal, 1.2),
      t7f(112, 156, 'tetragonal', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 156, 'a = b ≠ c', 12, f7F.tealInk, 'start', '700'),
      t7f(452, 156, 'α = β = γ = 90°', 11.5, f7F.ink, 'start'),
      t7f(617, 152, '2', 13, f7F.ink, 'middle', '700'), t7f(617, 167, 'P, I', 10.5, f7F.tealInk, 'middle'),
      l7f(29, 174, 651, 174, f7F.sep, 1.2),
      // row 3 — orthorhombic
      pgF('53,96 89,96 89,112 53,112', f7F.white, f7F.ink, 1.8),
      pgF('59,91 95,91 95,107 59,107', 'none', f7F.teal, 1.2, '4 3'),
      l7f(53,96,59,91, f7F.teal, 1.2), l7f(89,96,95,91, f7F.teal, 1.2), l7f(89,112,95,107, f7F.teal, 1.2), l7f(53,112,59,107, f7F.teal, 1.2),
      t7f(112, 204, 'orthorhombic', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 204, 'a ≠ b ≠ c', 12, f7F.tealInk, 'start', '700'),
      t7f(452, 204, 'α = β = γ = 90°', 11.5, f7F.ink, 'start'),
      t7f(617, 200, '4', 13, f7F.ink, 'middle', '700'), t7f(617, 215, 'P, C, I, F', 10.5, f7F.tealInk, 'middle'),
      l7f(29, 222, 651, 222, f7F.sep, 1.2),
      // row 4 — monoclinic
      pgF('56,95 88,90 88,116 56,121', f7F.white, f7F.ink, 1.8),
      pgF('62,84 94,79 94,105 62,110', 'none', f7F.teal, 1.2, '4 3'),
      l7f(56,95,62,84, f7F.teal, 1.2), l7f(88,90,94,79, f7F.teal, 1.2), l7f(88,116,94,105, f7F.teal, 1.2), l7f(56,121,62,110, f7F.teal, 1.2),
      t7f(112, 252, 'monoclinic', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 252, 'a ≠ b ≠ c', 12, f7F.tealInk, 'start', '700'),
      t7f(452, 252, 'α = γ = 90°, β ≠ 90°', 11.5, f7F.ink, 'start'),
      t7f(617, 248, '2', 13, f7F.ink, 'middle', '700'), t7f(617, 263, 'P, C', 10.5, f7F.tealInk, 'middle'),
      l7f(29, 270, 651, 270, f7F.sep, 1.2),
      // row 5 — hexagonal
      pgF('55,296 63,289 79,289 87,296 79,303 63,303', f7F.white, f7F.ink, 1.8),
      pgF('61,291 69,284 85,284 93,291 85,298 69,298', 'none', f7F.teal, 1.2, '4 3'),
      t7f(112, 300, 'hexagonal', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 300, 'a = b ≠ c', 12, f7F.tealInk, 'start', '700'),
      t7f(452, 300, 'α = β = 90°, γ = 120°', 11.5, f7F.ink, 'start'),
      t7f(617, 296, '1', 13, f7F.ink, 'middle', '700'), t7f(617, 311, 'P', 10.5, f7F.tealInk, 'middle'),
      l7f(29, 318, 651, 318, f7F.sep, 1.2),
      // row 6 — rhombohedral
      pgF('56,332 84,328 90,344 62,348', f7F.white, f7F.ink, 1.8),
      pgF('62,327 90,323 96,339 68,343', 'none', f7F.teal, 1.2, '4 3'),
      t7f(112, 348, 'rhombohedral', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 348, 'a = b = c', 12, f7F.tealInk, 'start', '700'),
      t7f(452, 348, 'α = β = γ ≠ 90°', 11.5, f7F.ink, 'start'),
      t7f(617, 344, '1', 13, f7F.ink, 'middle', '700'), t7f(617, 359, 'R', 10.5, f7F.tealInk, 'middle'),
      l7f(29, 366, 651, 366, f7F.sep, 1.2),
      // row 7 — triclinic
      pgF('54,379 88,375 84,401 50,405', f7F.white, f7F.ink, 1.8),
      pgF('60,374 94,370 90,396 56,400', 'none', f7F.teal, 1.2, '4 3'),
      t7f(112, 396, 'triclinic', 12.5, f7F.ink, 'start', '700'),
      t7f(300, 396, 'a ≠ b ≠ c', 12, f7F.tealInk, 'start', '700'),
      t7f(452, 396, 'α ≠ β ≠ γ — none fixed', 11.5, f7F.ink, 'start'),
      t7f(617, 392, '1', 13, f7F.ink, 'middle', '700'), t7f(617, 407, 'P', 10.5, f7F.tealInk, 'middle'),
      b7f(28, 432, 624, 56, f7F.panel, f7F.teal, 6),
      t7f(340, 454, 'seven systems, fourteen lattices — every crystalline solid belongs to exactly one row', 12.5, f7F.ink, 'middle', '700'),
      t7f(340, 476, 'the axes fix the lengths, the angles fix the slant, and the Bravais column counts the distinct lattices each row contributes', 11.5, f7F.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure’s rows as a ladder of constraint and the design of the census becomes plain. At the top sits cubic, with four equality demands and three right-angle demands: its symmetry is so rich that the cell hides nothing. Descending the table, constraints drop away one by one — tetragonal surrenders the third equality, orthorhombic surrenders the other two, monoclinic surrenders β, hexagonal trades a leaning angle for its famous one hundred and twenty degrees in the base plane, rhombohedral keeps equal edges but releases every angle at once, and triclinic surrenders everything, keeping only the bare fact that the three edges meet pairwise at some angle. The point of the ladder is diagnostic power. Measure a crystal’s cell — by X-ray diffraction, the method the historical callout of the grammar lesson recalled — and whatever the chemistry, the six measured numbers drop the substance into exactly one row. Calcite rhombs land in rhombohedral; the amethyst prisms of this lesson’s photograph land in hexagonal; gypsum, with its one lean, lands in monoclinic. The census is a sorting machine that runs on geometry alone, before any question about atoms is asked, and every structure this chapter has counted so far — sc, bcc, fcc, and the ionic cells of the radius-ratio lesson — lives in the topmost row, the cubic system where all the shares were first priced.' },
    { kind: 'table', caption: 'the seven crystal systems banked: axis constraints, angle constraints and the Bravais lattices each system contributes — 3+2+4+2+1+1+1 = 14 in all, the census this lesson audits twice', head: ['crystal system', 'axes (edge lengths)', 'interaxial angles', 'Bravais lattices'], rows: [
      ['cubic', 'a = b = c', 'α = β = γ = 90°', '3 (P, I, F)'],
      ['tetragonal', 'a = b ≠ c', 'α = β = γ = 90°', '2 (P, I)'],
      ['orthorhombic', 'a ≠ b ≠ c', 'α = β = γ = 90°', '4 (P, C, I, F)'],
      ['monoclinic', 'a ≠ b ≠ c', 'α = γ = 90°, β ≠ 90°', '2 (P, C)'],
      ['hexagonal', 'a = b ≠ c', 'α = β = 90°, γ = 120°', '1 (P)'],
      ['rhombohedral', 'a = b = c', 'α = β = γ ≠ 90°', '1 (R)'],
      ['triclinic', 'a ≠ b ≠ c', 'α ≠ β ≠ γ, none fixed', '1 (P)'],
    ] },
    { kind: 'para', text: 'Two rows of the table deserve a second look because they are the standard confusion. First, hexagonal versus rhombohedral: both keep two relations among the edge lengths, but they lean differently — the hexagonal cell stands upright with one base angle opened to one hundred and twenty degrees, while the rhombohedral cell keeps all edges equal yet leans every angle equally off ninety. A calcite rhomb, for all its equal edges, is not a hexagonal crystal; the amethyst prism, for all its sloping tip, is not rhombohedral. Second, the systems are seven but the LATTICES are not: a system is a set of shape constraints, while a lattice is a distinct arrangement of repeat points, and one system can host several. The cubic system hosts three — primitive, body-centred and face-centred, the cells the grammar lesson named P, I and F. The last column of the table banks this: three for cubic, two for tetragonal, four for orthorhombic, two for monoclinic, one each for hexagonal, rhombohedral and triclinic. The next section walks that column and shows why the sum is fourteen rather than the naive twenty-eight, but the habit to build here is simpler: never say ‘the cubic lattice’ when you mean the cubic SYSTEM, and never count seven when the question asks fourteen. The system constrains the shape; the lattice seats the points; the two censuses answer different questions.' },
    { kind: 'callout', tone: 'insight', title: 'One questionnaire, every solid', text: 'The seven-system census is the solid-state chapter’s Periodic Table moment: an open-ended zoo of crystals — metals, salts, minerals, molecular solids, the amethyst in the photograph and the silicon wafer of the doping lesson — collapses to seven geometric rows before a single atom is named. The power is that the questionnaire is cheap. Diffraction yields a, b, c, α, β and γ in one experiment, and the six numbers slot the substance into a row whose symmetry then predicts what diffraction features must reappear, which faces the crystal may show, and which physical properties can differ along different directions. When the polymorphism lesson compares two structures of the same composition, the first question it asks is which rows of this table they occupy; when the ionic lessons seat ions in cells, the seating is drawn inside one row or another. Learn the rows once and every later structure has a pigeonhole waiting for it.' },
    { kind: 'heading', text: 'The Fourteen Bravais Lattices' },
    { kind: 'para', text: 'A system constrains the SHAPE of a cell; a lattice is a distinct arrangement of repeat POINTS that tiles all space by translation, and the second census of this lesson counts those arrangements. The counting hinges on the centring letters. A PRIMITIVE lattice, marked P, carries points only at the corners of its cell — the cell owns exactly one point by the share census, 8 × (1/8) = 1. The centred lattices add points inside the cell: I (from the German innenzentriert) places one at the body centre, worth a full share; C places one at the centres of one pair of opposite faces; F places one on every face, six in all, each worth one-half; and R marks the special rhombohedral centring, the one system-specific extra in the whole census. At first sight each of the seven systems might accept each of the four centring choices, promising 7 × 4 = 28 lattices. The real total is fourteen — 3+2+4+2+1+1+1 — and the grid in the figure below shows, system by system, which letters survive. Cubic keeps P, I and F; tetragonal keeps P and I; orthorhombic keeps all four, P, C, I and F; monoclinic keeps P and C; and the hexagonal, rhombohedral and triclinic systems keep exactly one each: P, R and P.' },
    { kind: 'figure', caption: 'the 14-Bravais census grid: each crystal system’s column lists the centring choices that survive as distinct lattices — P primitive, I body-centred, C side-centred, F face-centred, R rhombohedral — with count badges summing to 3+2+4+2+1+1+1 = 14.', svg: fphys7F(680, 430, 'The fourteen Bravais lattices grid: seven columns of centring letter chips with counts 3 2 4 2 1 1 1 summing to fourteen', [
      t7f(340, 24, 'the fourteen Bravais lattices — which centring survives where', 15, f7F.ink, 'middle', '700'),
      b7f(28, 40, 624, 270, f7F.white, f7F.sep, 4),
      t7f(72, 62, 'cubic', 12, f7F.ink, 'middle', '700'),
      t7f(160, 62, 'tetragonal', 12, f7F.ink, 'middle', '700'),
      t7f(248, 62, 'orthorhombic', 12, f7F.ink, 'middle', '700'),
      t7f(336, 62, 'monoclinic', 12, f7F.ink, 'middle', '700'),
      t7f(424, 62, 'hexagonal', 12, f7F.ink, 'middle', '700'),
      t7f(512, 62, 'rhombohedral', 12, f7F.ink, 'middle', '700'),
      t7f(604, 62, 'triclinic', 12, f7F.ink, 'middle', '700'),
      l7f(116, 48, 116, 302, f7F.sep, 1), l7f(204, 48, 204, 302, f7F.sep, 1), l7f(292, 48, 292, 302, f7F.sep, 1), l7f(380, 48, 380, 302, f7F.sep, 1), l7f(468, 48, 468, 302, f7F.sep, 1), l7f(556, 48, 556, 302, f7F.sep, 1),
      c7f(72, 92, 11, f7F.panel, f7F.orange, 2), t7f(72, 96.5, '3', 12.5, f7F.ink, 'middle', '700'),
      c7f(160, 92, 11, f7F.panel, f7F.orange, 2), t7f(160, 96.5, '2', 12.5, f7F.ink, 'middle', '700'),
      c7f(248, 92, 11, f7F.panel, f7F.orange, 2), t7f(248, 96.5, '4', 12.5, f7F.ink, 'middle', '700'),
      c7f(336, 92, 11, f7F.panel, f7F.orange, 2), t7f(336, 96.5, '2', 12.5, f7F.ink, 'middle', '700'),
      c7f(424, 92, 11, f7F.panel, f7F.orange, 2), t7f(424, 96.5, '1', 12.5, f7F.ink, 'middle', '700'),
      c7f(512, 92, 11, f7F.panel, f7F.orange, 2), t7f(512, 96.5, '1', 12.5, f7F.ink, 'middle', '700'),
      c7f(604, 92, 11, f7F.panel, f7F.orange, 2), t7f(604, 96.5, '1', 12.5, f7F.ink, 'middle', '700'),
      b7f(52, 108, 40, 24, f7F.white, f7F.teal, 5), t7f(72, 124, 'P', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(52, 138, 40, 24, f7F.white, f7F.teal, 5), t7f(72, 154, 'I', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(52, 168, 40, 24, f7F.white, f7F.teal, 5), t7f(72, 184, 'F', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(140, 108, 40, 24, f7F.white, f7F.teal, 5), t7f(160, 124, 'P', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(140, 138, 40, 24, f7F.white, f7F.teal, 5), t7f(160, 154, 'I', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(228, 108, 40, 24, f7F.white, f7F.teal, 5), t7f(248, 124, 'P', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(228, 138, 40, 24, f7F.white, f7F.teal, 5), t7f(248, 154, 'C', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(228, 168, 40, 24, f7F.white, f7F.teal, 5), t7f(248, 184, 'I', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(228, 198, 40, 24, f7F.white, f7F.teal, 5), t7f(248, 214, 'F', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(316, 108, 40, 24, f7F.white, f7F.teal, 5), t7f(336, 124, 'P', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(316, 138, 40, 24, f7F.white, f7F.teal, 5), t7f(336, 154, 'C', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(404, 108, 40, 24, f7F.white, f7F.teal, 5), t7f(424, 124, 'P', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(492, 108, 40, 24, f7F.white, f7F.teal, 5), t7f(512, 124, 'R', 12.5, f7F.tealInk, 'middle', '700'),
      b7f(584, 108, 40, 24, f7F.white, f7F.teal, 5), t7f(604, 124, 'P', 12.5, f7F.tealInk, 'middle', '700'),
      t7f(340, 326, 'P primitive · I body-centred · C side-centred · F face-centred · R the rhombohedral centring', 12, f7F.ink, 'middle', '700'),
      b7f(28, 344, 624, 64, f7F.panel, f7F.teal, 6),
      t7f(340, 368, '3+2+4+2+1+1+1 = 14 distinct Bravais lattices', 13.5, f7F.ink, 'middle', '700'),
      t7f(340, 392, 'not 7 × 4 = 28: impossible or duplicate centring choices are pruned, system by system', 12, f7F.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Run the arithmetic the grid banks. Cubic contributes three: P, I and F — the sc, bcc and fcc cells, whose share censuses (1, 2 and 4 atoms for a one-atom basis) the grammar lesson priced. Tetragonal contributes two: P and I. Orthorhombic, the least particular of the right-angled systems, contributes all four: P, C, I and F. Monoclinic contributes two: P and C. Then the singles: hexagonal one (P), rhombohedral one (R), triclinic one (P). Add the column badges aloud, because the sum is a witness number the whole chapter quotes: 3+2+4+2+1+1+1 = 14 — fourteen distinct ways to arrange repeat points in space, no more. The French crystallographer Auguste Bravais arrived at this count in 1848 by pure geometry, decades before X-rays could test it, and every crystal ever diffracted since has landed on one of his fourteen. Note what the count is NOT: it is not seven (one per system) and not twenty-eight (four centring choices each), and it is not a chemical fact about Earth’s elements — it is a theorem about translation itself, as true for a crystal grown on another planet as for the salt on the table. The census’s final number, fourteen, sits in the same league as the chapter’s other audited integers: one, two and four atoms per cubic cell, and the six atoms per hexagonal cell this lesson will reach at its close.' },
    { kind: 'para', text: 'Why do fourteen of the twenty-eight imagined combinations die? Two causes, both worth naming because they teach what a lattice IS. Some combinations are geometrically impossible: a centred choice would break the symmetry that defines the system — the standard example being the cubic system’s refusal of a side-centred C lattice, whose extra points would pull one pair of faces out of the equality the cubic name promises. Others are not impossible but redundant: the extra points can be absorbed into a SMALLER primitive cell of the same system, so the centred description is not a new lattice at all but an old one wearing a bigger box — a body-centred choice in the monoclinic system, for instance, re-describes as side-centred with a different (smaller) cell choice, so only one of the two makes the list. The pruning is exactly the same logic the share census used on drawn dots: what counts is the lattice — the full translation set — never the particular box drawn around it. A centred cell is a convenience that displays symmetry clearly and makes the atom arithmetic of the density lesson easy, while the primitive cell is the minimal statement. Both describe the same crystal, and the fourteen-lattice count is the count of genuinely different translation sets, after duplicates and impossibilities are struck. Fourteen survives every audit; that is why it is quoted to this day.' },
    { kind: 'callout', tone: 'warn', title: 'Four census slips that cost marks', text: 'Slip one: seven versus fourteen — the SYSTEMS are seven, the LATTICES are fourteen; a question that asks for the Bravais count wants 3+2+4+2+1+1+1 = 14, never the bare seven. Slip two: swapping the monoclinic angles — α and γ hold at ninety degrees and β leans; writing β = 90° with α leaning poisons the row assignment and every property read off it. Slip three: giving hexagonal γ = 90° — the base angle of the hexagonal system is one hundred and twenty degrees, the whole reason hexagonal prisms like the amethyst lining of this lesson’s photograph exist; a right angle there describes an orthorhombic row. Slip four: forgetting R — the rhombohedral system carries the one letter that is not P, I, C or F, and a 3+2+4+2+1+1+1 sum that quietly writes ‘P’ in its place produces thirteen lattices and one wrong answer. The safe habit is the same as in every census: name the row, quote its constraints from the table, then count the letters the row legally accepts.' },
    { kind: 'heading', text: 'Close Packing: the A, B and C Layers' },
    { kind: 'para', text: 'With the systems and lattices banked, the lesson turns to its second half: the tightest way identical spheres can fill space, and the two structures that realize it. Work in two dimensions first. Pour identical marbles onto a tray and let them settle: each marble settles into the dimple between two neighbours, and the layer that forms — the CLOSE-PACKED LAYER — is a hexagonal array in which every sphere touches six others. Call this first layer’s seat positions A. A second layer cannot sit directly on top of the first-layer spheres and still pack tightly; it settles into the dimples, and the dimples come in two interleaved families. Spheres of the second layer occupy one family — call it B — leaving the other family of dimples empty. Now the fork: where can the THIRD layer go? It has the same two choices the second had, but the situation has changed, because one family of third-layer dimples now sits directly above first-layer spheres and the other family sits above empty space. If the third layer lands on the first — seats A again — the stack alternates A, B, A, B forever. If it takes the other family — a brand-new seat, C — the stack cycles A, B, C before repeating. The two panels in the figure below draw both forks, layer by layer, from the same first two layers.' },
    { kind: 'figure', caption: 'the stacking verdict: identical close-packed layers can be stacked ABAB (hcp — the third layer lands directly over the first) or ABCABC (ccp — the third layer takes a new seat over neither), both reaching coordination number twelve and both packing at 74.05%.', svg: fphys7F(680, 410, 'ABAB versus ABC stacking: two panels of four drawn close-packed layers each, hcp alternating two seats and ccp cycling three seats', [
      t7f(340, 24, 'ABAB versus ABC — one close-packed layer, two stackings', 15, f7F.ink, 'middle', '700'),
      b7f(28, 44, 304, 276, f7F.white, f7F.sep, 6),
      t7f(180, 66, 'hcp — hexagonal closest packing', 13, f7F.amber, 'middle', '700'),
      t7f(36, 114, 'A', 12.5, f7F.green, 'middle', '700'),
      c7f(64, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(94, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(124, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(154, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(184, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(214, 110, 15, f7F.mid, f7F.ink, 1.2),
      t7f(36, 154, 'B', 12.5, f7F.amber, 'middle', '700'),
      c7f(79, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(109, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(139, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(169, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(199, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(229, 150, 15, f7F.amber, f7F.ink, 1.2),
      t7f(36, 194, 'A', 12.5, f7F.green, 'middle', '700'),
      c7f(64, 190, 15, f7F.mid, f7F.ink, 1.2), c7f(94, 190, 15, f7F.mid, f7F.ink, 1.2), c7f(124, 190, 15, f7F.mid, f7F.ink, 1.2), c7f(154, 190, 15, f7F.mid, f7F.ink, 1.2), c7f(184, 190, 15, f7F.mid, f7F.ink, 1.2), c7f(214, 190, 15, f7F.mid, f7F.ink, 1.2),
      t7f(36, 234, 'B', 12.5, f7F.amber, 'middle', '700'),
      c7f(79, 230, 15, f7F.amber, f7F.ink, 1.2), c7f(109, 230, 15, f7F.amber, f7F.ink, 1.2), c7f(139, 230, 15, f7F.amber, f7F.ink, 1.2), c7f(169, 230, 15, f7F.amber, f7F.ink, 1.2), c7f(199, 230, 15, f7F.amber, f7F.ink, 1.2), c7f(229, 230, 15, f7F.amber, f7F.ink, 1.2),
      t7f(180, 262, 'the third layer repeats the first — ABAB…', 11.5, f7F.ink, 'middle'),
      t7f(180, 282, 'two seats alternate for ever', 11.5, f7F.tealInk, 'middle'),
      t7f(180, 302, 'CN twelve — 6 in-layer + 3 above + 3 below', 11.5, f7F.tealInk, 'middle'),
      b7f(348, 44, 304, 276, f7F.white, f7F.sep, 6),
      t7f(500, 66, 'ccp — cubic closest packing', 13, f7F.orange, 'middle', '700'),
      t7f(356, 114, 'A', 12.5, f7F.green, 'middle', '700'),
      c7f(384, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(414, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(444, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(474, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(504, 110, 15, f7F.mid, f7F.ink, 1.2), c7f(534, 110, 15, f7F.mid, f7F.ink, 1.2),
      t7f(356, 154, 'B', 12.5, f7F.amber, 'middle', '700'),
      c7f(399, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(429, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(459, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(489, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(519, 150, 15, f7F.amber, f7F.ink, 1.2), c7f(549, 150, 15, f7F.amber, f7F.ink, 1.2),
      t7f(356, 194, 'C', 12.5, f7F.tealInk, 'middle', '700'),
      c7f(384, 190, 15, f7F.teal, f7F.ink, 1.2), c7f(414, 190, 15, f7F.teal, f7F.ink, 1.2), c7f(444, 190, 15, f7F.teal, f7F.ink, 1.2), c7f(474, 190, 15, f7F.teal, f7F.ink, 1.2), c7f(504, 190, 15, f7F.teal, f7F.ink, 1.2), c7f(534, 190, 15, f7F.teal, f7F.ink, 1.2),
      t7f(356, 234, 'A', 12.5, f7F.green, 'middle', '700'),
      c7f(384, 230, 15, f7F.mid, f7F.ink, 1.2), c7f(414, 230, 15, f7F.mid, f7F.ink, 1.2), c7f(444, 230, 15, f7F.mid, f7F.ink, 1.2), c7f(474, 230, 15, f7F.mid, f7F.ink, 1.2), c7f(504, 230, 15, f7F.mid, f7F.ink, 1.2), c7f(534, 230, 15, f7F.mid, f7F.ink, 1.2),
      t7f(500, 262, 'the third layer takes a new seat — ABC…', 11.5, f7F.ink, 'middle'),
      t7f(500, 282, 'three seats cycle before the repeat', 11.5, f7F.tealInk, 'middle'),
      t7f(500, 302, 'CN twelve too — same contacts, different order', 11.5, f7F.tealInk, 'middle'),
      b7f(28, 332, 624, 58, f7F.panel, f7F.teal, 6),
      t7f(340, 352, 'both are closest packing — PE = 74.05% for hcp and ccp alike', 12.5, f7F.ink, 'middle', '700'),
      t7f(340, 374, 'the only difference: the third layer takes seat A (hcp) or a new seat C (ccp)', 12, f7F.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fork produces the two structures this lesson’s title names, and their relationship is subtler than rivals usually are. The ABAB stack — each pair of layers repeating every second layer — is HEXAGONAL CLOSE PACKING, hcp: its natural repeat cell is the hexagonal prism of the hexagonal system, and the amethyst photograph’s prisms are the macroscopic echo of that cell’s base. The ABC stack — three distinct seats before the cycle repeats — is CUBIC CLOSE PACKING, ccp: the discovery of the cubic-arithmetic lesson is that this hexagonally layered stack secretly builds a FACE-CENTRED CUBIC cell standing at an angle to the layers, which is why a structure stacked in hexagonal planes answers the questionnaire in the cubic row. Both stackings are equally tight — the same close-packed plane, the same contacts — so both reach the coordination number of TWELVE: every atom touches six neighbours in its own layer, three in the layer above and three in the layer below. Twelve is the ceiling for identical spheres; no arrangement of equal spheres can beat it, and the two close-packed structures are the only two ways to reach it with a periodic stacking. The differences between them are real but strictly geometric — different repeat distance along the stack, different unit cell, different symmetry row — not differences in density or in neighbour count. Keep that hierarchy straight: hcp and ccp are twins in packing and strangers in cell grammar.' },
    { kind: 'para', text: 'Between the layers lie the holes, and the hole census is the bridge back to the ionic half of the chapter. In any close-packed stack — hcp or ccp alike — every N atoms in the close-packed layers create exactly 2N tetrahedral voids and N octahedral voids. The count is forced by the layer geometry: each atom of one layer nestles over a triangular dimple of the layer below, and dimples come in up-pointing and down-pointing families, three atoms ringing each little tetrahedral gap; between the two layers, gaps ringed by six atoms (three above, three below) build the octahedral holes. Per atom, then: two tetrahedral seats and one octahedral seat — the census the radius-ratio lesson quoted when it assigned ionic seats by size. Recall its windows: a cation between 0.225 and 0.414 times the anion radius fits a tetrahedral hole; between 0.414 and 0.732, an octahedral hole. Now the census explains WHY those windows pair with the structures seen there: zinc blende seats Zn²⁺ in half the tetrahedral holes of a sulfide close-packing; rock salt seats Na⁺ in all the octahedral holes of a chloride close-packing; and the vacancy stoichiometries of those structures — one seat used of two, all seats used of one — are read straight off the 2N + N census. The voids are the same in hcp and ccp because the voids live between PAIRS of adjacent layers, and adjacent layers touch identically in both stackings; only third-neighbour layers know the difference.' },
    { kind: 'callout', tone: 'historical', title: 'Kepler’s stack and Bravais’s fourteen', text: 'The close-packed arithmetic is older than chemistry. In 1611 Johannes Kepler wrote a little booklet on snowflakes and claimed, almost in passing, that the tightest packing of equal spheres is the face-centred cubic stack — the claim modern mathematics calls the Kepler conjecture, which resisted proof until Thomas Hales’ computer-assisted proof of 1998. The layer language of A, B and C seats came later, from the crystallographers who systematised diffraction, and Auguste Bravais’ 1848 count of the fourteen lattices belongs to the same century of geometry-first progress: none of it could be seen directly until the Braggs’ photographs of 1912–1914, yet all of it was waiting to be confirmed. Even the word ‘crystal’ carries the history — Greek krystallos, the ice-clear quartz the ancients mined in the Alps, which is to say this lesson’s amethyst cousin. When this lesson counts six atoms in a hexagonal prism, it is auditing a ledger first drafted by astronomers and mathematicians, then verified by physicists, and finally explained by chemistry.' },
    { kind: 'heading', text: 'The Hexagonal Cell Census' },
    { kind: 'para', text: 'The hcp structure deserves its own cell arithmetic, because its natural cell — the hexagonal prism of the hexagonal system — prices shares at rates the cubic cells never used. The prism is drawn in the figure below: a hexagonal top face and hexagonal bottom face, six rectangular side faces, and atoms seated at three kinds of position. Twelve CORNER atoms: six ringing the top hexagon and six ringing the bottom. TWO FACE-CENTRE atoms: one at the centre of the top hexagonal face, one at the centre of the bottom. THREE BODY atoms: the middle B layer’s trio, sitting wholly inside the prism at mid-height, seated in the dimples of the A layers above and below. Three position classes, three different sharing rules. Each corner atom of a hexagonal prism is met by SIX equal prisms — three crowd around the vertical edge in the same layer, exactly as the one-hundred-and-twenty-degree base angle demands, and the prism stacks two deep along c — so the corner share is 1/6, a share the cubic census (with its eight-celled corners) never saw. Each face-centre atom straddles two prisms, the familiar half share of every face site. The body atoms share nothing: they are the only whole tenants, the freeholders, worth 1 apiece. The census then runs: 12 × (1/6) + 2 × (1/2) + 3 = 2 + 1 + 3 = 6 atoms per hexagonal prism cell — an integer, as the translation argument demands, and the number every hcp density and parameter calculation will carry.' },
    { kind: 'figure', caption: 'the hcp hexagonal-prism census: 12 corner atoms × 1/6 plus 2 hexagonal-face-centre atoms × 1/2 plus 3 whole body atoms = 6 atoms per cell, with the ideal repeat ratio c/a = 1.633 and the packing efficiency 74.05% banked in the ledger column.', svg: fphys7F(680, 440, 'The hcp hexagonal prism census: twelve corner atoms, two face centre atoms and three body atoms inside a hexagonal prism, summing to six atoms per cell', [
      t7f(340, 24, 'the hcp hexagonal prism — twelve corners, two face centres, three body atoms', 15, f7F.ink, 'middle', '700'),
      pgF('165,49.4 235,49.4 270,110 235,170.6 165,170.6 130,110', 'none', f7F.teal, 1.6, '5 4'),
      pgF('165,229.4 235,229.4 270,290 235,349.4 165,349.4 130,290', f7F.paper, f7F.ink, 1.8),
      l7f(165, 49.4, 165, 229.4, f7F.teal, 1.2), l7f(235, 49.4, 235, 229.4, f7F.teal, 1.2), l7f(270, 110, 270, 290, f7F.teal, 1.2), l7f(235, 170.6, 235, 349.4, f7F.teal, 1.2), l7f(165, 170.6, 165, 349.4, f7F.teal, 1.2), l7f(130, 110, 130, 290, f7F.teal, 1.2),
      c7f(165, 49.4, 5.5, f7F.mid, f7F.ink, 1.2), c7f(235, 49.4, 5.5, f7F.mid, f7F.ink, 1.2), c7f(270, 110, 5.5, f7F.mid, f7F.ink, 1.2), c7f(235, 170.6, 5.5, f7F.mid, f7F.ink, 1.2), c7f(165, 170.6, 5.5, f7F.mid, f7F.ink, 1.2), c7f(130, 110, 5.5, f7F.mid, f7F.ink, 1.2),
      c7f(165, 229.4, 5.5, f7F.mid, f7F.ink, 1.2), c7f(235, 229.4, 5.5, f7F.mid, f7F.ink, 1.2), c7f(270, 290, 5.5, f7F.mid, f7F.ink, 1.2), c7f(235, 349.4, 5.5, f7F.mid, f7F.ink, 1.2), c7f(165, 349.4, 5.5, f7F.mid, f7F.ink, 1.2), c7f(130, 290, 5.5, f7F.mid, f7F.ink, 1.2),
      c7f(200, 110, 6.5, f7F.orange, f7F.ink, 1.2), c7f(200, 290, 6.5, f7F.orange, f7F.ink, 1.2),
      c7f(166, 214, 7, f7F.amber, f7F.ink, 1.2), c7f(234, 214, 7, f7F.amber, f7F.ink, 1.2), c7f(200, 186, 7, f7F.amber, f7F.ink, 1.2),
      c7f(308, 58, 13, f7F.panel, f7F.teal, 2), t7f(308, 62.5, '1/6', 12.5, f7F.ink, 'middle', '700'),
      l7f(296, 66, 272, 106, f7F.tealInk, 1.2),
      c7f(318, 294, 13, f7F.panel, f7F.orange, 2), t7f(318, 298.5, '1/2', 12.5, f7F.ink, 'middle', '700'),
      l7f(305, 294, 207, 290, f7F.orange, 1.2),
      c7f(330, 200, 13, f7F.panel, f7F.amber, 2), t7f(330, 204.5, '1', 12.5, f7F.ink, 'middle', '700'),
      l7f(317, 202, 241, 210, f7F.amber, 1.2),
      a7f(105, 110, 105, 290, f7F.amber, 2),
      t7f(93, 204, 'c', 13, f7F.amber, 'middle', '700'),
      t7f(105, 310, 'c = 1.633a (ideal)', 11.5, f7F.amber, 'middle'),
      t7f(200, 368, 'a = 2r (atoms touch in the base)', 11.5, f7F.ink, 'middle'),
      b7f(360, 64, 292, 60, f7F.white, f7F.sep, 6),
      t7f(506, 86, '12 corner atoms × 1/6 = 2', 13, f7F.ink, 'middle', '700'),
      t7f(506, 108, 'six prisms meet at every prism corner', 11.5, f7F.tealInk, 'middle'),
      b7f(360, 132, 292, 60, f7F.white, f7F.sep, 6),
      t7f(506, 154, '2 face centres × 1/2 = 1', 13, f7F.ink, 'middle', '700'),
      t7f(506, 176, 'each hexagonal-face atom straddles two prisms', 11.5, f7F.tealInk, 'middle'),
      b7f(360, 200, 292, 60, f7F.white, f7F.sep, 6),
      t7f(506, 222, '3 body atoms × 1 = 3', 13, f7F.ink, 'middle', '700'),
      t7f(506, 244, 'the middle-layer trio lies wholly inside', 11.5, f7F.tealInk, 'middle'),
      b7f(360, 272, 292, 74, f7F.panel, f7F.teal, 6),
      t7f(506, 294, '12 × (1/6) + 2 × (1/2) + 3', 13, f7F.ink, 'middle', '700'),
      t7f(506, 314, '= 6 atoms per hcp cell', 13, f7F.ink, 'middle', '700'),
      t7f(506, 336, 'ideal c/a = 1.633 · PE = 74.05%', 11.5, f7F.tealInk, 'middle'),
      b7f(360, 354, 292, 52, f7F.white, f7F.sep, 6),
      t7f(506, 372, 'the ccp rival counts its fcc cube instead:', 11.5, f7F.ink, 'middle'),
      t7f(506, 390, '8 × (1/8) + 6 × (1/2) = 4 atoms per cell', 11.5, f7F.ink, 'middle'),
    ]) },
    { kind: 'derivation', title: 'The hcp atom census — from six shares to one whole cell', statement: 'The hexagonal prism of the hcp structure seats atoms at three kinds of position, and each kind prices its own share: corners met by six prisms, hexagonal-face centres straddled by two, and body atoms owned outright. Three products and one sum deliver the atoms-per-cell count, and a final geometric step fixes the ideal repeat ratio c/a.', steps: [
      { label: 'Count the corners', explanation: 'The prism shows twelve corner atoms — six on the top hexagonal face and six on the bottom. Around each corner, six equal prisms meet: three crowd the vertical edge in the same layer (the 120° base angle seats exactly three hexagons there), and the prism stacks two deep along c. The share is therefore one-sixth — smaller than the cubic corner’s one-eighth? No: larger, because fewer prisms meet.', formula: 'N_{\\text{corner}} = 12 \\times \\frac{1}{6} = 2' },
      { label: 'Count the face centres', explanation: 'The two hexagonal faces each carry an atom at their centre. Each straddles exactly two prisms, so the share is one-half — the same face-centre share the fcc cube priced in the cubic-arithmetic lesson.', formula: 'N_{\\text{face}} = 2 \\times \\frac{1}{2} = 1' },
      { label: 'Count the body', explanation: 'The middle B layer seats three atoms wholly inside the prism, seated over dimples of the A layers above and below. No boundary passes through them; each contributes its entire self.', formula: 'N_{\\text{body}} = 3 \\times 1 = 3' },
      { label: 'Sum the census', explanation: 'Add the three lines. The total must be a whole number, because every prism in the crystal is an exact translation copy of its neighbours and fractional atoms would break the tiling; six is that integer, and the census closes.', formula: 'z_{\\text{hcp}} = 2 + 1 + 3 = 6' },
      { label: 'Fix the ideal height', explanation: 'With atoms touching, the in-plane edge is a = 2r, and each B atom sits over the centre of an A-layer triangle at the height of a regular tetrahedron of edge 2r. Two such tetrahedral gaps stack between A and A, giving the ideal repeat ratio — the 1.633 the figure banks and the efficiency walk below uses.', formula: '\\frac{c}{a} = \\sqrt{\\frac{8}{3}} = 2\\sqrt{\\frac{2}{3}} \\approx 1.633' },
    ], result: 'z = 6 atoms per hcp cell · ideal c/a = 1.633 · packing efficiency 74.05% — the closest-packing ceiling, reached by the ABAB route as ccp reaches it by ABC.' },
    { kind: 'para', text: 'The derivation’s two headline numbers reward a slow read. The count z = 6 is what the density formula of the metal-density lesson will take as its multiplier for an hcp metal, exactly as it took 4 for the fcc metals and 2 for the bcc ones; the census is the same instrument, tuned to a cell whose corners are met by six prisms instead of eight cubes. The ratio 1.633 is the ideal c/a — the repeat height an hcp stack of perfect rigid spheres must adopt — and real metals cluster around it: magnesium sits near 1.624, a whisker compressed from ideal, while zinc and cadmium compress harder, growing shorter along c than the ideal spheres would allow and revealing that real metal bonding is directional where the sphere model is not. The deviation is diagnostic, not disturbing: the sphere census predicts the integer atom count exactly, but only approximates the dimensions, and the direction of the approximation tells the chemist which bonds stiffen. One more number rides the derivation: because hcp stacks the same close-packed planes as ccp with the same touch distances, its packing efficiency is the same 74.05% the cubic-arithmetic lesson banked for fcc — the ceiling for identical spheres, now reached twice, by two different stacking sequences. The worked example below walks that efficiency end to end, sphere volume against prism volume, and lands on the shared 74.05%.' },
    { kind: 'example', title: 'The hcp walk, end to end — count, height, efficiency', steps: [
      'Set the cell: an ideal hexagonal close-packed metal, spheres of radius r. In the close-packed plane atoms touch along the base edges, so the in-plane cell edge is a = 2r — the same touch rule the fcc face diagonal obeyed, transplanted to the hexagonal base.',
      'Count the atoms: corners 12 × (1/6) = 2, face centres 2 × (1/2) = 1, body atoms 3 × 1 = 3, so z = 6 atoms per hexagonal prism cell — the census from the derivation, now a working number.',
      'Fix the height: the ideal ratio gives c = 1.633 × a = 1.633 × 2r = 3.266r — the repeat distance from one A layer to the next A layer.',
      'Volume the prism: the hexagonal base is three 60° rhombi, area (3√3/2)a²; multiply by the height c: (3√3/2) × (2r)² × 3.266r = (3√3/2) × 4r² × 3.266r ≈ 33.94r³.',
      'Fill it with spheres: six spheres occupy 6 × (4/3)πr³ = 8πr³ ≈ 25.13r³, so the packing efficiency is 25.13 ÷ 33.94 = 74.05% — the closest-packing ceiling, identical to ccp because both structures stack the same tightest plane.',
    ], answer: 'z = 6 atoms per cell; ideal c = 1.633a = 3.266r; packing efficiency = 25.13r³ ÷ 33.94r³ = 74.05% — hcp matches ccp sphere for sphere' },
    { kind: 'heading', text: 'The Metal Families and Their Voids' },
    { kind: 'para', text: 'Who actually builds these structures? The OpenStax metals census answers with two families and a remainder, and the register is worth quoting exactly. About two-thirds of all metals crystallise in closest-packed arrays with coordination number twelve — the ceiling this lesson derived — splitting between the CCP metals silver, aluminium, calcium, copper, nickel, lead and platinum, and the HCP metals cadmium, cobalt, lithium, magnesium, sodium and zinc. The remainder — iron at room temperature, chromium, tungsten, the alkali family’s heavier members — take the body-centred cubic cell, whose coordination number eight and 68.0% efficiency the cubic-arithmetic lesson priced; bcc misses the ceiling because its (111) planes are not close-packed layers, a fact that shows up in its slightly lower density per sphere. The census carries chemistry with it: copper wires and silver spoons ride the fcc cell’s twelve contacts, which is why those metals draw and hammer so well — many equal contacts let atomic planes slide without breaking the network — while zinc and magnesium, hcp metals, cleave and crack more readily because their basal planes slide alone. The same census explains the metals’ density ladder: calcium at 1.53 and aluminium at 2.70 ride four atoms per fcc cube; magnesium at 1.74 rides six atoms per hexagonal prism. Every one of those numbers is a z from a census this chapter built, divided by a cell volume this lesson measured.' },
    { kind: 'para', text: 'The voids complete the picture, and they hand the chapter its next act. Per N atoms of any close-packed metal — hcp or ccp — the structure offers 2N tetrahedral holes and N octahedral holes; the metal’s own atoms decline to occupy them, but ionic melts and compounds seat smaller ions there by the radius-ratio windows: the tetrahedral window between 0.225 and 0.414, the octahedral window between 0.414 and 0.732. Rock salt’s chloride ions close-pack with every octahedral hole filled by sodium; fluorite’s calcium ions seat fluorides in all the tetrahedral holes of a primitive-looking array; zinc blende fills half the tetrahedral holes of a sulfide packing. The metal families and the ionic structures are one subject read at two occupancies, and the bridge between them is this lesson’s 2N + N census. Note also what the families hint at but do not fix: some metals switch structure with temperature — iron shifts bcc to fcc and back across its phase ladder — a behaviour the polymorphism lesson will classify as allotropy, and which already shows that the census rows are addresses a substance can move between, not life sentences. The systems, the lattices, the stackings and the voids: four censuses, one chapter, and every later lesson quotes at least one of them by name.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the close-packing census', text: 'Three standard costumes, three standard traps. Costume one: count the hcp cell — the marks live in the share lines 12 × (1/6), 2 × (1/2) and 3 before the sum to 6; a bare six with no shares shown forfeits the method marks, and an answer of twelve or seventeen means sites were counted instead of shares. Costume two: hcp versus ccp — the examiner wants the layer sequences ABAB and ABC written, the shared coordination number twelve quoted, and the claim that both pack at 74.05%; answering that one is denser than the other is the classic trap, because the sphere arithmetic says they tie. Costume three: the c/a ratio — quote 1.633 as √(8/3) and be ready to convert either way between a and c, showing the idealisation is geometric, not empirical. In every costume the safe opening move is the same: draw the layer, name the seats A, B and C, and let the census do the counting.' },
    { kind: 'heading', text: 'The Census Sealed' },
    { kind: 'para', text: 'Seal the lesson by reciting its four censuses as one card. The SYSTEMS: seven rows, cubic (a = b = c, all 90°) through triclinic (nothing forced), fixed by three edge lengths and three interaxial angles with the naming convention that α faces a, β faces b, γ faces c. The LATTICES: fourteen distinct arrangements of repeat points, summed aloud as 3+2+4+2+1+1+1 — cubic P, I, F; tetragonal P, I; orthorhombic P, C, I, F; monoclinic P, C; hexagonal P; rhombohedral R; triclinic P — after the impossible and the redundant centring choices are pruned. The STACKINGS: one close-packed plane, two sequences — ABAB for hcp, ABC for ccp — both coordination number twelve, both 74.05% packed, together claimed by about two-thirds of the metals. The CELL: the hcp hexagonal prism, twelve corners at 1/6, two face centres at 1/2, three body atoms whole, totalling six atoms per cell, with the ideal ratio c/a = 1.633 and the void census 2N tetrahedral + N octahedral per N atoms. Four censuses, one card — and every number on it was derived, not memorised: shares from geometry, sums audited to integers, the ceiling reached twice.' },
    { kind: 'para', text: 'The rest of the chapter runs on this card. The very next lesson opens the colour of crystals — the F centre — by asking what happens when a vacancy leaves an electron trapped where an anion should sit, a vacancy being a deleted line in a census this lesson refined. The density lesson after it makes the census a formula, d = zM ÷ (a³Nᴀ), and every worked density there opens by quoting a z: four for the fcc cube, six for the hcp prism, two for the bcc cube — all three counts priced in this chapter’s censuses. The nanoscience lesson scales the close-packed surface up to particles small enough that surface atoms outnumber interior ones; the Born–Haber lesson seats ions in the voids this lesson counted; and the polymorphism lesson closes the chapter by watching substances change rows — iron’s bcc-to-fcc shift, sulfur’s rhombic-to-monoclinic waltz — which is to say, by watching a substance file new answers to the six-number questionnaire this lesson taught you to read. Even the amethyst photograph returns at the chapter’s end: quartz is polymorphous too, and its hexagonal prisms are one row of a census the final lesson compares against cubic ice and fcc carbon. One questionnaire, fourteen lattices, two stackings — the solid state is a bookkeeping exercise with matter for ink.' },
    { kind: 'para', text: 'Return, finally, to the geode. Its lining is a mineralogical accident — hot silica-rich water depositing quartz crystal by crystal on a hollow stone — but the accident obeys every census this lesson ran. Each prism is a hexagonal-system crystal answering the questionnaire with a = b ≠ c, α = β = 90°, γ = 120°; the prism’s six-sided cross-section is the base hexagon of the very cell whose census this lesson computed, twelve corners and all; and the shoulder-to-shoulder crowd of prisms in the photograph is close packing at the scale of fingers, the same urge that packs copper atoms at 74.05% efficiency. What is invisible at the atomic scale — the A, B and C seats, the one-sixth corner shares, the integer six — is carved visible at the hand scale. That is the deepest payoff of the census habit: the geometry is not a formalism draped over crystals but the reason crystals look the way they do, from geode linings to metal grains to the snowflakes Kepler mistook for stacked spheres. The exercises that follow audit all four censuses on cells this lesson drew, and the quiz checks the reflexes the examinations will assume: systems before lattices, shares before sites, layers before stackings, integers before answers.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'How many CRYSTAL SYSTEMS does the axis-and-angle questionnaire recognise, and which answer lists them correctly?',
        options: ['seven — cubic, tetragonal, orthorhombic, monoclinic, hexagonal, rhombohedral and triclinic, each defined by its axis-length relations and interaxial angles', 'fourteen — one system per Bravais lattice, since a lattice choice fixes the shape constraints', 'three — only cubic, hexagonal and triclinic carry genuinely distinct symmetry', 'six — monoclinic and rhombohedral being the same system counted under two names'],
        answer: 0,
        explain: 'The six measured quantities a, b, c, α, β, γ collapse into exactly seven constraint patterns, from cubic (everything forced) to triclinic (nothing forced) — option A. Option B confuses systems with the fourteen Bravais lattices; option C drops four real systems; option D erases the genuine difference between one leaning angle (monoclinic) and three equal leaning angles (rhombohedral).' },
      { q: 'Counting only the centring choices that survive as DISTINCT lattices, how many Bravais lattices do the seven systems contribute in total?',
        options: ['seven — one primitive lattice per system, centring being mere bookkeeping', 'fourteen — 3+2+4+2+1+1+1: cubic P·I·F, tetragonal P·I, orthorhombic P·C·I·F, monoclinic P·C, hexagonal P, rhombohedral R, triclinic P', 'twenty-eight — every system accepts all four centring types P, I, C and F', 'twenty-one — three centring choices per system, pruned of the impossible ones'],
        answer: 1,
        explain: 'The surviving combinations sum as 3+2+4+2+1+1+1 = 14 (option B): impossible centrings break their system’s symmetry, and redundant ones re-describe as smaller cells of the same system. Option A undercounts by ignoring the centred lattices; option C forgets that pruning removes exactly half the naive 7 × 4; option D prunes too little, keeping combinations that duplicate existing lattices.' },
      { q: 'The hcp hexagonal-prism cell carries atoms at its twelve corners, at its two hexagonal-face centres and three atoms in its body. How many atoms BELONG to one cell?',
        options: ['twelve — one whole atom for each drawn corner site', 'six — 12 × (1/6) + 2 × (1/2) + 3 = 2 + 1 + 3', 'seventeen — every drawn atom counts fully, shares being only an approximation', 'four — the same census as the fcc cube, position for position'],
        answer: 1,
        explain: 'Each prism corner is met by six prisms (three around the vertical edge, two layers deep), each face-centre atom straddles two prisms, and the three body atoms are wholly inside: 2 + 1 + 3 = 6 (option B). Option A counts sites instead of shares; option C breaks the translation rule that every cell owns the same whole atoms; option D prices the fcc cube, whose corners meet eight cubes, not six prisms.' },
      { q: 'Which statement about hcp and ccp is TRUE?',
        options: ['hcp packs less efficiently than ccp, which is why ccp metals outnumber hcp metals', 'hcp reaches coordination number eight while ccp reaches twelve', 'both reach coordination number twelve and 74.05% packing efficiency — they differ only in the layer sequence, ABAB… for hcp versus ABCABC… for ccp', 'hcp and ccp are two names for the same structure, the layer sequence being identical'],
        answer: 2,
        explain: 'Both stack the same close-packed plane, so both give 6 + 3 + 3 = twelve contacts and both hit the 74.05% ceiling; the sole difference is the third-layer seat, A again (ABAB) or the new seat C (ABC) — option C. Option A invents a density gap that the sphere arithmetic rules out; option B quotes the bcc count of eight; option D ignores the genuine structural difference that gives the two stackings different unit cells and symmetry.' },
      { q: 'For an IDEAL hcp crystal, what is the ratio of the repeat height c to the in-plane cell edge a?',
        options: ['1.633 — √(8/3), fixed by the tetrahedral nesting of the B layer between the A layers', '1.414 — √2, the face-diagonal factor borrowed from the fcc cube', '0.866 — half the body diagonal, as in the bcc cube', '2.000 — the height is always exactly two cell edges, by definition'],
        answer: 0,
        explain: 'Each B atom sits over an A-layer triangle at the height of a regular tetrahedron of edge 2r, and two such gaps span the A-to-A repeat: c/a = √(8/3) ≈ 1.633 (option A). Option B is the fcc face-diagonal factor 0.7071’s reciprocal family, not a height ratio; option C is the bcc nearest-neighbour factor; option D confuses the geometric ideal with an arbitrary definition — real metals such as zinc and cadmium deviate measurably from 1.633.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the seven crystal systems in order of decreasing constraint, and give the axis relation and angle signature of the cubic system and of the hexagonal system.',
          solution: ['Order the rows by how much the symmetry forces: cubic is most constrained, then tetragonal, orthorhombic, monoclinic, hexagonal, rhombohedral, and finally triclinic, which forces nothing.', 'Cubic: symmetry demands all edges equal and all angles square — a = b = c with α = β = γ = 90°; it is the system of the sc, bcc and fcc cells.', 'Hexagonal: two edges stay equal and the base opens wide — a = b ≠ c with α = β = 90° and γ = 120°; it is the system of the amethyst prisms and the hcp cell.', 'Check the naming convention while writing: α faces edge a (between b and c), β faces b, γ faces c — the hexagonal 120° sits in the base plane, on γ.', 'Cross-check against the table-map: every row on the figure matches one of these signatures, and no crystal can match two — the questionnaire sorts, never double-books.'],
          answer: 'cubic, tetragonal, orthorhombic, monoclinic, hexagonal, rhombohedral, triclinic; cubic: a = b = c, α = β = γ = 90°; hexagonal: a = b ≠ c, α = β = 90°, γ = 120°' },
        { q: 'Show that the seven crystal systems contribute exactly fourteen Bravais lattices, writing each system’s contribution and the total, and name the two reasons other centring choices drop out.',
          solution: ['Walk the rows with the centring letters: cubic keeps P, I and F — three lattices, the sc, bcc and fcc cells the grammar lesson priced.', 'Continue down the table: tetragonal keeps P and I (2); orthorhombic, the least particular right-angled system, keeps all four — P, C, I and F (4).', 'Monoclinic keeps P and C (2); then the singles: hexagonal P (1), rhombohedral R (1), triclinic P (1).', 'Sum the column: 3+2+4+2+1+1+1 = 14 distinct Bravais lattices — the count Bravais reached by pure geometry in 1848.', 'Name the pruning rules for the dropped combinations: some centred choices are impossible because they would break the system’s defining symmetry (no cubic C), and others are redundant because their extra points re-describe as a smaller primitive cell of the same system (monoclinic I folds into monoclinic C).'],
          answer: 'cubic 3 + tetragonal 2 + orthorhombic 4 + monoclinic 2 + hexagonal 1 + rhombohedral 1 + triclinic 1 = 3+2+4+2+1+1+1 = 14; dropped choices are either symmetry-breaking (impossible) or duplicate smaller cells (redundant)',
          figures: [{ caption: 'the fourteen-lattice walk: seven count discs, one per crystal system, carrying 3, 2, 4, 2, 1, 1 and 1 centring choices, summing aloud to 3+2+4+2+1+1+1 = 14 distinct Bravais lattices.', svg: fphys7F(640, 300, 'The fourteen lattice walk: seven columns with count discs 3 2 4 2 1 1 1 and centring letters, summing to fourteen', [
            t7f(320, 24, 'the fourteen-lattice walk — each system pays its lattices', 15, f7F.ink, 'middle', '700'),
            l7f(100, 50, 100, 140, f7F.sep, 1), l7f(188, 50, 188, 140, f7F.sep, 1), l7f(276, 50, 276, 140, f7F.sep, 1), l7f(364, 50, 364, 140, f7F.sep, 1), l7f(452, 50, 452, 140, f7F.sep, 1), l7f(540, 50, 540, 140, f7F.sep, 1),
            c7f(56, 70, 14, f7F.panel, f7F.orange, 2), t7f(56, 74.5, '3', 13, f7F.ink, 'middle', '700'),
            c7f(144, 70, 14, f7F.panel, f7F.orange, 2), t7f(144, 74.5, '2', 13, f7F.ink, 'middle', '700'),
            c7f(232, 70, 14, f7F.panel, f7F.orange, 2), t7f(232, 74.5, '4', 13, f7F.ink, 'middle', '700'),
            c7f(320, 70, 14, f7F.panel, f7F.orange, 2), t7f(320, 74.5, '2', 13, f7F.ink, 'middle', '700'),
            c7f(408, 70, 14, f7F.panel, f7F.orange, 2), t7f(408, 74.5, '1', 13, f7F.ink, 'middle', '700'),
            c7f(496, 70, 14, f7F.panel, f7F.orange, 2), t7f(496, 74.5, '1', 13, f7F.ink, 'middle', '700'),
            c7f(584, 70, 14, f7F.panel, f7F.orange, 2), t7f(584, 74.5, '1', 13, f7F.ink, 'middle', '700'),
            t7f(56, 104, 'cubic', 10.5, f7F.ink, 'middle', '700'),
            t7f(144, 104, 'tetragonal', 10.5, f7F.ink, 'middle', '700'),
            t7f(232, 104, 'orthorhombic', 10.5, f7F.ink, 'middle', '700'),
            t7f(320, 104, 'monoclinic', 10.5, f7F.ink, 'middle', '700'),
            t7f(408, 104, 'hexagonal', 10.5, f7F.ink, 'middle', '700'),
            t7f(496, 104, 'rhombohedral', 10.5, f7F.ink, 'middle', '700'),
            t7f(584, 104, 'triclinic', 10.5, f7F.ink, 'middle', '700'),
            t7f(56, 124, 'P, I, F', 10.5, f7F.tealInk, 'middle'),
            t7f(144, 124, 'P, I', 10.5, f7F.tealInk, 'middle'),
            t7f(232, 124, 'P, C, I, F', 10.5, f7F.tealInk, 'middle'),
            t7f(320, 124, 'P, C', 10.5, f7F.tealInk, 'middle'),
            t7f(408, 124, 'P', 10.5, f7F.tealInk, 'middle'),
            t7f(496, 124, 'R', 10.5, f7F.tealInk, 'middle'),
            t7f(584, 124, 'P', 10.5, f7F.tealInk, 'middle'),
            b7f(28, 156, 584, 76, f7F.panel, f7F.teal, 6),
            t7f(320, 182, '3+2+4+2+1+1+1 = 14 — the Bravais census, audited column by column', 13.5, f7F.ink, 'middle', '700'),
            t7f(320, 206, 'seven systems contribute their distinct centring choices; no combination is left over', 12, f7F.tealInk, 'middle'),
            t7f(320, 250, '3 cubic · 2 tetragonal · 4 orthorhombic · 2 monoclinic', 12, f7F.ink, 'middle'),
            t7f(320, 272, '1 hexagonal · 1 rhombohedral · 1 triclinic — fourteen in all', 12, f7F.ink, 'middle'),
          ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Run the full share census of the hcp hexagonal-prism cell — corners, hexagonal-face centres and body atoms — and confirm that the whole-number check passes.',
          solution: ['Classify the positions: the prism offers twelve corner sites (six on the top hexagonal face, six on the bottom), two hexagonal-face-centre sites, and three body sites in the middle B layer.', 'Price the corners: each prism corner is met by six equal prisms — three crowd the vertical edge because the base angle seats hexagons at 120°, and the stack runs two deep — so each cell owns 12 × (1/6) = 2 atoms from the corners.', 'Price the face centres: each hexagonal-face atom straddles exactly two prisms, so 2 × (1/2) = 1 atom — the same share the fcc cube taught for face sites.', 'Price the body: the three middle-layer atoms lie wholly inside, sharing with nobody — 3 × 1 = 3.', 'Sum and audit: 2 + 1 + 3 = 6 atoms per cell, an integer as the translation argument demands — the census passes its own whole-number check, and z = 6 is the multiplier the density formula will take for every hcp metal.'],
          answer: '12 × (1/6) + 2 × (1/2) + 3 = 2 + 1 + 3 = 6 atoms per hcp cell — an integer, so the census closes' },
        { q: 'An ideal hcp metal has in-plane cell edge a = 320 pm. Compute the repeat height c, the nearest-neighbour distance and the coordination number, naming the geometry that fixes each.',
          solution: ['Fix the touch geometry first: in the close-packed plane the atoms touch along the base edges, so the nearest-neighbour distance is the edge itself, NN = a = 320 pm — hcp has no bcc-style diagonal touch line.', 'Apply the ideal ratio: for perfectly nested rigid spheres c/a = √(8/3) = 1.633, fixed by the B layer sitting over A-layer triangles at regular-tetrahedron height.', 'Multiply: c = 1.633 × 320 = 522.6 pm — the repeat distance from one A layer to the next A layer two seats later.', 'Count the neighbours: six contacts in the atom’s own layer, three in the layer above, three in the layer below — 6 + 3 + 3 = twelve, the ceiling for identical spheres, shared with ccp.', 'Cross-check the picture: the ideal ratio is a geometric demand, not an empirical one — real hcp metals deviate (magnesium near 1.624, zinc and cadmium compressed further), but the in-plane distance and the twelve-count survive the deviation.'],
          answer: 'c = 1.633 × 320 pm = 522.6 pm; NN = a = 320 pm; coordination number twelve (6 in-layer + 3 above + 3 below)' },
      ] },
      { level: 'L5', questions: [
        { q: 'Per N atoms in ANY close-packed array — hcp or ccp — count the tetrahedral and octahedral voids, and use the census to explain why rock salt fills all its octahedral holes while zinc blende fills only half its tetrahedral holes.',
          solution: ['Count the dimples between two adjacent close-packed layers: each atom of one layer caps a triangular dimple of the layer below, and the two dimple families are up-pointing and down-pointing triangles — two seats per atom, 2N tetrahedral voids.', 'Count the six-ringed gaps: between the layers, gaps ringed by three atoms above and three below build N octahedral voids — one per atom, the second half of the 2N + N census.', 'Note the invariance: the voids live between PAIRS of adjacent layers, and adjacent layers touch identically in ABAB and ABC stacks — so both stackings offer the same 2N + N census, which is why one void table serves hcp and ccp alike.', 'Apply the radius-ratio windows: a cation from 0.225 to 0.414 times the anion radius fits a tetrahedral hole (Zn²⁺/S²⁻ = 0.402), and from 0.414 to 0.732 an octahedral hole (Na⁺/Cl⁻ = 0.525).', 'Read the stoichiometries off the census: rock salt seats Na⁺ in ALL N octahedral holes of the close-packed chloride array — 1:1, the NaCl formula; zinc blende seats Zn²⁺ in HALF the 2N tetrahedral holes — one ion per two seats, again 1:1. The formulas are the void census, occupied to different depths.'],
          answer: '2N tetrahedral + N octahedral voids per N close-packed atoms, identical for hcp and ccp; rock salt fills all N octahedral holes (6:6), zinc blende fills N of the 2N tetrahedral holes (4:4)' },
        { q: 'Prove from cell geometry that the packing efficiency of ideal hcp equals 74.05% — the same value the cubic-arithmetic lesson banked for fcc/ccp — and state why the two structures must tie.',
          solution: ['Set the variables: sphere radius r, in-plane edge a = 2r (atoms touch along the base edges), ideal height c = 1.633a = 3.266r from the tetrahedral nesting ratio √(8/3).', 'Volume the spheres: the census gives 6 atoms per hexagonal prism, so the occupied volume is 6 × (4/3)πr³ = 8πr³ ≈ 25.13r³.', 'Volume the cell: the hexagonal base is three 60° rhombi of total area (3√3/2)a², so V = (3√3/2) × (2r)² × 3.266r = (3√3/2) × 4r² × 3.266r ≈ 33.94r³.', 'Divide: PE = 25.13 ÷ 33.94 = 0.7405, i.e. 74.05% — matching the fcc value π ÷ (3√2), which the cubic-arithmetic lesson computed as 4 spheres in a cube of edge 2√2 r.', 'Explain the tie: both structures are stackings of the SAME close-packed plane with the SAME interlayer touch distance, so per atom the occupied volume and the offered volume are identical — the layer sequence (ABAB versus ABC) changes third-neighbour geometry only, and packing efficiency, counting only first contacts, cannot tell the twins apart.'],
          answer: 'PE(hcp) = 8πr³ ÷ 33.94r³ = 74.05% — identical to ccp’s π/(3√2), because both stack the same tightest plane with the same contacts',
          figures: [{ caption: 'the hcp packing walk: six spheres fill 8πr³ ≈ 25.13r³, the ideal prism offers ≈ 33.94r³, and the ratio banks as PE = 74.05% — the shared closest-packing ceiling of hcp and ccp.', svg: fphys7F(640, 330, 'The hcp packing walk: sphere volume 25.13 r cubed over cell volume 33.94 r cubed giving packing efficiency 74.05 percent', [
            t7f(320, 24, 'the hcp packing walk — six spheres against one prism', 15, f7F.ink, 'middle', '700'),
            b7f(28, 48, 584, 60, f7F.white, f7F.sep),
            t7f(320, 74, 'spheres: 6 × (4/3)πr³ = 8πr³ ≈ 25.13 r³', 13, f7F.ink, 'middle', '700'),
            t7f(320, 96, 'six whole atoms ride the census: 12 × (1/6) + 2 × (1/2) + 3', 11.5, f7F.tealInk, 'middle'),
            b7f(28, 120, 584, 60, f7F.white, f7F.sep),
            t7f(320, 146, 'cell: (3√3/2)a² × c with a = 2r, c = 1.633a → ≈ 33.94 r³', 13, f7F.ink, 'middle', '700'),
            t7f(320, 168, 'three 60° rhombi per hexagonal base, times the ideal height', 11.5, f7F.tealInk, 'middle'),
            t7f(320, 208, 'PE = 25.13 ÷ 33.94 = 74.05%', 12.5, f7F.ink, 'middle', '700'),
            `<rect x="30" y="220" width="432" height="30" rx="4" fill="${f7F.teal}"/>`,
            `<rect x="30" y="220" width="580" height="30" rx="4" fill="none" stroke="${f7F.ink}" stroke-width="2"/>`,
            t7fw(246, 241, '74.05%', 12.5, f7F.white, 'middle', '700'),
            t7f(612, 241, '100%', 11.5, f7F.ink, 'end'),
            b7f(28, 272, 584, 44, f7F.panel, f7F.teal, 6),
            t7f(320, 300, 'PE(hcp) = 74.05% — identical to ccp: same tightest plane, same ceiling', 12.5, f7F.ink, 'middle', '700'),
          ]) }] },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys706.ts P02 reads the ch.6-style seat-letter export name.

export const lessonFphys707: Lesson = {
  id: 'pchem-f-centres',
  number: '7.7',
  title: 'F centres',
  concepts: ['the F centre (Farbenzentre)', 'metal-excess non-stoichiometry', 'anion vacancies holding trapped electrons', 'the colour census of the alkali halides', 'trapped-electron energy levels and visible absorption', 'paramagnetism of the unpaired trapped spin', 'photoconductivity of F-centred crystals', 'the ZnO interstitial route', 'metal deficiency and the FeO mixed-valence census'],
  objectives: [
    'Define an F centre as an anion vacancy holding one trapped electron, tell the story of the name — the German Farbenzentre, colour centre — and keep it firmly separate from fluorite the mineral, from Schottky pairs and from Frenkel pairs.',
    'Walk the sodium-vapour experiment station by station — deposit, ionise, pair, vacate, trap — and audit the charge-balance books at every station, closing on the result that one extra metal atom buys exactly one anion vacancy and one trapped electron.',
    'Read the colour census with the engine truth: NaCl heated in sodium vapour turns yellow and KCl heated in potassium vapour turns violet, and explain qualitatively why — the trapped electron occupies discrete levels inside the band gap and absorbs a visible slice of white light, the lattice tuning where that slice sits.',
    'Name the three probes that interrogate one trapped electron — the colour, the paramagnetism of the unpaired spin, and the photoconductivity when light frees the electron — and connect each to what it measures.',
    'Sort the non-stoichiometric branches cleanly: metal excess by anion vacancies (the F-centre route), metal excess by interstitials (the heated ZnO route), and metal deficiency by cation vacancies with mixed valence (the FeO census) — and run the FeO charge-balance bookkeeping end to end.',
  ],
  prerequisites: ['pchem-crystal-systems-close-packing', 'pchem-defect-census'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'The Crystal That Drank Vapour' },
    { kind: 'para', text: 'The prerequisite lesson took the census of the invisible: Schottky pairs that cost density, Frenkel pairs that keep it, doped vacancies that a trace of strontium chloride bought in a sodium chloride lattice — every one of them counted by weighing, by arithmetic, by inference, because not one of them changes what the eye reports. A crystal carrying a million Schottky pairs is still, to any casual glance, a flawless transparent cube of salt. This lesson opens the fold on the first defect the census can SEE. Take a clean crystal of sodium chloride — colourless, because every ion is a closed shell and no visible photon has anything to lift — and heat it not in air but in an atmosphere of its own metal, sodium vapour. The crystal drinks the vapour. A slow chemical transaction at the surface writes new salt into the growing face, the interior quietly loses a counting of its chloride ions, and the crystal comes out of the furnace wearing a colour it never had: a warm, unmistakable yellow. Nothing was painted; no foreign pigment entered; the lattice itself changed its books, and the colour is the receipt. The defect that earns the hue is the F centre, and it is the door through which non-stoichiometry — crystals whose compositions have honestly drifted off the 1:1 register — enters this chapter.' },
    { kind: 'para', text: 'Walk the transaction station by station, because every station is auditable. First, sodium atoms from the vapour deposit on the crystal surface — neutral metal, sitting on neutral salt, the books still balanced. Second, each deposited atom ionises: it sheds one electron and becomes Na⁺, the ion the lattice knows how to accommodate. Third, a chloride ion diffuses out from the interior to meet that surface sodium: Na⁺ meets Cl⁻, the pair is ordinary salt, and a fresh layer of NaCl is written onto the crystal face — the crystal has literally grown by eating its own interior chloride. Fourth, the bookkeeping bites: every chloride that emigrated left behind an empty anion site, an anion vacancy, and the lattice census is now one chloride short. Fifth, the shed electron — thrown into the crystal at station two — settles into that vacancy, caged in the electrostatic well dug by the ring of Na⁺ neighbours that surround the empty site. The vacancy holding one trapped electron is the F centre — the name from the German Farbenzentre, colour centre, because that is what the defect does: it colours the crystal. The anatomy figure below draws the unit — the checker of amber sodiums and teal chlorides, the dashed empty ring, the red electron sitting where an anion should be — and the arrow that runs from the trap to the colour.' },
    { kind: 'figure', caption: 'the F-centre anatomy: a checker of Na⁺ and Cl⁻ with one chloride site left empty (dashed ring) and one electron trapped inside it; the census panel books the vacancy at +1 against the electron at −1, the unit closes at zero, and the colour arrow runs from the trap to the yellow the eye sees.', svg: fphys7G(680, 400, 'F centre anatomy with a sodium chloride checker, one empty chloride ring holding a trapped electron, a charge census panel and a yellow colour chip', [
      t7g(340, 24, 'the F-centre anatomy — one anion vacancy, one trapped electron, one colour', 15, f7G.ink, 'middle', '700'),
      c7g(64, 56, 8, f7G.amber), t7g(80, 61, 'Na⁺ (amber) — the cation ring', 12, f7G.ink, 'start'),
      c7g(64, 78, 8, f7G.teal), t7g(80, 83, 'Cl⁻ (teal) — the anion that departs', 12, f7G.ink, 'start'),
      c7g(108, 128, 18, f7G.amber), t7gw(108, 133, 'Na', 11, f7G.white),
      c7g(164, 128, 18, f7G.teal), t7gw(164, 133, 'Cl', 11, f7G.white),
      c7g(220, 128, 18, f7G.amber), t7gw(220, 133, 'Na', 11, f7G.white),
      c7g(276, 128, 18, f7G.teal), t7gw(276, 133, 'Cl', 11, f7G.white),
      c7g(108, 184, 18, f7G.teal), t7gw(108, 189, 'Cl', 11, f7G.white),
      c7g(164, 184, 18, f7G.amber), t7gw(164, 189, 'Na', 11, f7G.white),
      c7g(220, 184, 17, 'none', f7G.tealInk, 2.4),
      l7g(220, 172, 220, 196, f7G.tealInk, 2, '5 4'),
      l7g(208, 184, 232, 184, f7G.tealInk, 2, '5 4'),
      c7g(220, 184, 9, f7G.red),
      t7gw(220, 188, '−', 10.5, f7G.white),
      c7g(276, 184, 18, f7G.amber), t7gw(276, 189, 'Na', 11, f7G.white),
      c7g(108, 240, 18, f7G.amber), t7gw(108, 245, 'Na', 11, f7G.white),
      c7g(164, 240, 18, f7G.teal), t7gw(164, 245, 'Cl', 11, f7G.white),
      c7g(220, 240, 18, f7G.amber), t7gw(220, 245, 'Na', 11, f7G.white),
      c7g(276, 240, 18, f7G.teal), t7gw(276, 245, 'Cl', 11, f7G.white),
      t7g(192, 286, 'the Na⁺ ring digs the well — discrete levels inside it', 11.5, f7G.amber, 'middle'),
      a7g(300, 184, 356, 184, f7G.orange, 2.4),
      b7g(368, 88, 272, 160, f7G.paper, f7G.teal, 8),
      t7g(504, 112, 'what the lattice census reads', 13, f7G.tealInk, 'middle', '700'),
      t7g(388, 140, 'anion site empty: vacancy reads +1', 12, f7G.ink, 'start'),
      t7g(388, 164, 'the trapped electron reads −1', 12, f7G.ink, 'start'),
      t7g(388, 188, 'vacancy + electron = the F centre: 0', 12.5, f7G.ink, 'start', '700'),
      t7g(388, 212, 'one extra Na taken in per F centre', 12, f7G.amber, 'start', '700'),
      t7g(388, 234, 'the crystal as a whole: still neutral', 12, f7G.ink, 'start'),
      a7g(300, 300, 356, 300, f7G.orange, 2.4),
      b7g(368, 282, 272, 38, f7G.sep, f7G.amber, 19),
      t7g(504, 307, 'NaCl with F centres → yellow', 12.5, f7G.ink, 'middle', '700'),
      t7g(340, 356, 'trap = vacancy, tenant = electron, receipt = colour — no Schottky partner, no impurity', 12, f7G.ink, 'middle'),
      t7g(340, 378, 'one extra metal atom in → one anion vacancy + one trapped electron', 12, f7G.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the anatomy against the defect census of seat 7.3 and the separations write themselves. The F centre is NOT a Schottky pair: there is no partner cation vacancy, no matched pair of missing ions — only one anion site is empty, and it is not empty at all but occupied by an electron. It is NOT a Frenkel defect: nothing moved to an interstitial site; the chloride left the crystal entirely and its site was re-tenanted rather than abandoned. And it is NOT an impurity: no foreign atom entered the lattice — the sodium that paid for the defect stayed at the surface as ordinary salt, so the coloured crystal is chemically still sodium chloride, merely no longer exactly 1:1 in its interior books. What it IS is a vacancy-electron unit that is electrically neutral as a whole: the empty anion site reads +1 against the lattice census, the trapped electron reads −1, and the two cancel — which is precisely why the crystal can absorb extra metal without any charge imbalance building up. The photograph below shows the mineral fluorite in its violet glory — a halide crystal family that also hosts colour centres — and the resemblance is the teaching point: crystals that carry trapped-electron defects look like that, and the next sections ask what the lattice did to earn the hue. The derivation later in this lesson walks the five stations through a formal charge audit, and the result is worth announcing now: one extra sodium atom in, one anion vacancy holding one trapped electron out — the books close exactly, every time.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-7-fluorite.webp', alt: 'A violet fluorite crystal cluster resting on dark wet stone under a soft beam of light, translucent purple crystals glowing from within against a dark moody laboratory background', caption: 'the mineral muse: a fluorite cluster glowing violet from within — halide crystals that carry colour centres announce themselves to the eye exactly like this, and this lesson counts the lattice bookkeeping that earns the hue.' },
    { kind: 'para', text: 'How much vapour does a colour take? Far less than any chemical balance could weigh, and the seat 7.3 census prices the answer. That lesson pinned sodium chloride at 2.23×10²² ion pairs per cubic centimetre. Suppose the vapour treatment deposits one extra sodium atom for every million ion pairs — a contamination level of one part per million that no weighing would notice and no titration would catch. The metal-excess route then writes 2.23×10¹⁶ anion vacancies per cubic centimetre, each holding its trapped electron, each a complete F centre. One vacancy for every million ion pairs — one in every two million ion sites — and yet the crystal is visibly, unmistakably yellow, because the trapped electron is an astonishingly efficient absorber: its levels sit precisely in the visible window, and 10¹⁶ absorbers per cubic centimetre swallow a measurable slice of white light on a single pass. The census habit this lesson plants is therefore a spectroscopist’s habit: the eye and the spectrometer are defect detectors of terrifying sensitivity, reading populations of traps that ordinary analytical chemistry walks straight past. The worked census below runs the full arithmetic once, and the exercises will run it again at other dilutions until the division is reflex.' },
    { kind: 'example', title: 'Pricing the tint — the F-centre census walk (one extra Na per 10⁶ ion pairs)', steps: [
      'Take the seat 7.3 density census as the base register: sodium chloride carries 2.23×10²² ion pairs per cubic centimetre of crystal.',
      'Split the treatment ratio: one extra sodium atom deposited per 10⁶ ion pairs gives 2.23×10²² ÷ 10⁶ = 2.23×10¹⁶ deposited atoms per cubic centimetre.',
      'Apply the metal-excess route: every deposited atom ends as one anion vacancy holding one trapped electron, so vacancies = trapped electrons = deposited atoms = 2.23×10¹⁶ per cubic centimetre.',
      'Name the units: each vacancy-with-electron unit is one F centre, so the crystal carries 2.23×10¹⁶ F centres per cubic centimetre — one per million ion pairs, one per two million ion sites.',
      'Audit the charge books: each vacancy reads +1 and each trapped electron −1, every F centre closes at zero, and the surface NaCl written during the treatment is neutral — the crystal stays electrically neutral throughout, with no net charge to leak away.',
      'State the verdict as a sensitivity claim: 10¹⁶ efficient visible-light absorbers per cubic centimetre tint the crystal yellow at one part per million — the eye outruns the analytical balance by many orders of magnitude.',
    ], answer: '2.23×10¹⁶ F centres per cm³ (one per 10⁶ ion pairs), each a neutral vacancy-plus-electron unit — the crystal is visibly yellow and electrically neutral' },
    { kind: 'callout', tone: 'warn', title: 'F is for Farbe, not for fluorite', text: 'The F in F centre honours the German word Farbe — colour — via Farbenzentre, colour centre; it does NOT honour fluorite the mineral, however photogenic the violet cluster in this lesson’s photograph may be. The name was stamped on the defect in the German crystal-physics literature of the 1920s and 1930s, when the alkali halides — sodium chloride, potassium chloride and their cousins — were the crystals under the microscope, and the defects under study were named for what they did: they coloured the crystals. Two exam traps live in this etymology. Trap one: writing “fluorite centre”, which is a mineralogical non-sequitur — fluorite (calcium fluoride) can host its own colour centres, but the F is the colour, not the mineral. Trap two: calling the F centre an impurity defect — no foreign atom is present anywhere in the story; the tenant is one of the crystal’s own electrons, housed in one of the crystal’s own vacancies.' },
    { kind: 'heading', text: 'The Physics of the Trapped Electron' },
    { kind: 'para', text: 'Why does a vacancy with an electron in it have energy levels at all, and why are they in the visible? The qualitative read needs no mathematics, only the electrostatics the anatomy figure already drew. In the sodium chloride lattice every Cl⁻ site is surrounded by six Na⁺ neighbours in an octahedral ring; when the chloride departs, those six positive ions lose their compensating neighbour and their combined field pulls inward on the empty site. The vacancy is therefore an electrostatic well — a cage dug by positive charge — and an electron dropped into it is bound: it cannot wander the crystal freely, it must sit in the cage. Quantum mechanics then does what it always does to a bound particle: it quantises the occupancy. The trapped electron cannot sit at any arbitrary energy; it occupies a ground state with discrete excited states above it, a hydrogen-like ladder of levels, compressed by the cage’s size into a narrow band of energies. The honest cross-reference belongs here: this lesson reads the ladder qualitatively — that the levels exist, that they are discrete, that they sit inside the host crystal’s band gap between the valence and conduction bands. The quantitative treatment — the particle-in-a-box sizing of the well, the computed transition energies, the band-theory machinery underneath — lives on the physics shelf, and this lesson leans on it openly rather than pretending to derive it.' },
    { kind: 'para', text: 'The colour follows in three moves. Move one: white light arrives carrying the full visible spread of photon energies. Move two: photons whose energy matches the spacing between the trapped electron’s ground level and one of its excited levels are swallowed — the electron jumps up, the photon is gone, and that slice of the spectrum is subtracted from the beam. The absorption is strong and sharp because the levels are discrete and the trap density is large. Move three: the light that emerges, and that the eye receives, is the remainder — the complementary colour of the absorbed slice. For sodium chloride the F-centre absorption swallows light at the blue-violet end of the visible window, and what survives is yellow — hence the crystal heated in sodium vapour turns yellow. For potassium chloride the same defect is housed in a different lattice: the ion spacing is larger, the cage is built to different dimensions, the well is tuned differently, and the absorption band sits elsewhere in the visible — the crystal heated in potassium vapour turns violet. Same defect, different lattice, different colour. The census rule this enforces is worth stating as law: colour is a property of the trap IN its lattice, never of the trap alone — so the correct sentences are “NaCl with F centres is yellow” and “KCl with F centres is violet”, and the incorrect sentence “F centres are yellow” fails the census precisely as “the rate is 5” would fail a kinetics census without its units.' },
    { kind: 'para', text: 'The trapped electron betrays itself to two further instruments, and the three probes together make the F centre the best-interrogated defect in solid-state chemistry. Probe two: magnetism. The trapped electron is UNPAIRED — its spin has no partner to cancel against, because the vacancy holds exactly one electron and the surrounding closed-shell ions contribute nothing uncompensated. Unpaired spin means an uncompensated magnetic moment, and a crystal carrying 10¹⁶ such moments per cubic centimetre is paramagnetic: it is weakly drawn into a magnetic field, and an electron-spin-resonance spectrometer counts the spins directly. The perfect crystal, every ion a closed shell, every spin paired, was diamagnetic — so the magnetic behaviour flips from diamagnetic to paramagnetic the moment the vapour treatment succeeds, and the flip is a yes/no test for the trap. Probe three: photoconductivity. A photon absorbed by the F centre lifts the electron to an excited level; a sufficiently energetic photon, or a little thermal help, can free it altogether toward the conduction band — and a freed electron conducts. Shine the right light on an F-centred crystal and its electrical conductivity jumps; cut the light and the electron falls back into its cage. Colour, magnetism, conduction — one defect, three independent readings, all from one electron in one empty box.' },
    { kind: 'callout', tone: 'insight', title: 'One defect, three probes — the census habit at full strength', text: 'The F centre earned its place in the defect census by answering for itself three times over. The colour is a SPECTROSCOPIC probe: the absorption band’s position reports the energy spacing of the trap’s levels, which reports the lattice that dug the well — which is why NaCl and KCl, carrying identical traps, still wear different colours. The paramagnetism is a MAGNETIC probe: it counts unpaired spins and thereby certifies one electron per vacancy, no more. The photoconductivity is an ELECTRICAL probe: it shows the electron can be promoted out of the trap and returned, which is why the colour can be bleached and restored at will. Any proposed defect that answers only one probe is a hypothesis; the F centre answers all three, and the habit of demanding multiple independent probes for one structural claim is the transferable skill this lesson carries into every later census.' },
    { kind: 'heading', text: 'The Colour Census' },
    { kind: 'para', text: 'The two classic registers belong side by side in one table, because the comparison is the physics. The treatment design is identical in both rows — heat the alkali halide crystal in an atmosphere of its OWN metal’s vapour, so that only the crystal’s own cation can deposit — and the readout is the colour the treated crystal wears. What differs between the rows is only the lattice that houses the trap: sodium chloride’s smaller, tighter cell versus potassium chloride’s larger, softer one. The table is the colour census of the F centres, and both of its colour entries are engine truth — quoted here exactly as the register pins them, sodium chloride yellow and potassium chloride violet, the pair every examination paper in this subject quotes.' },
    { kind: 'table', caption: 'the colour census — two alkali halides, one treatment design, two engine-pinned colours: heat the crystal in an atmosphere of its own metal’s vapour and read the hue the trapped electrons earn', head: ['crystal', 'vapour atmosphere (the heating treatment)', 'colour taken by the crystal', 'what the trap holds'], rows: [
      ['NaCl (sodium chloride)', 'sodium vapour — Na atoms deposit on the crystal surface', 'yellow', 'one trapped electron in each anion (Cl⁻) vacancy — F centres'],
      ['KCl (potassium chloride)', 'potassium vapour — K atoms deposit on the crystal surface', 'violet', 'one trapped electron in each anion (Cl⁻) vacancy — F centres'],
    ] },
    { kind: 'para', text: 'Read the table as an experiment, not a list. Both rows prove that the treatment — the metal’s own vapour, the heat, the time — is the standard recipe, and both rows show the recipe working: colour appears, the crystal has taken metal in excess, the non-stoichiometric books have opened. But the colours disagree, and the disagreement is the deepest line in the lesson: the trap is the same defect in both crystals, one electron in one anion vacancy, so the colour cannot belong to the defect alone. It belongs to the defect AND the lattice — the sodium cage rings the electron at one set of dimensions, the potassium cage at another, the discrete levels space themselves accordingly, the absorbed slice of visible light moves, and the complementary colour seen by the eye moves with it. The colour census strip below draws the two panels side by side so the pairing is visible at a glance: identical arrows, identical trap anatomy, different chips. Learn the strip and the table together, because the examination tests them as a pair — give the treatment, ask for the colour, or give the colour and ask which crystal and which vapour — and the student who has memorised “F centres are coloured” without the census rows cannot answer either direction.' },
    { kind: 'figure', caption: 'the colour census strip: the same trap drawn twice — NaCl heated in sodium vapour against KCl heated in potassium vapour; the yellow chip is filled with the house yellow, the violet chip is outlined because the house palette carries no violet, and the label names the hue the eye actually sees.', svg: fphys7G(680, 360, 'Colour census strip with two panels showing sodium chloride turning yellow and potassium chloride turning violet under the same vapour treatment', [
      t7g(340, 24, 'the colour census — one treatment design, two lattices, two colours', 15, f7G.ink, 'middle', '700'),
      b7g(40, 56, 296, 224, f7G.white, f7G.sep),
      b7g(344, 56, 296, 224, f7G.white, f7G.sep),
      t7g(188, 82, 'NaCl heated in sodium vapour', 13, f7G.tealInk, 'middle', '700'),
      t7g(496, 82, 'KCl heated in potassium vapour', 13, f7G.tealInk, 'middle', '700'),
      c7g(128, 124, 13, f7G.amber), c7g(154, 124, 13, f7G.teal), c7g(180, 124, 13, f7G.amber),
      c7g(128, 150, 13, f7G.teal), c7g(154, 150, 12, 'none', f7G.tealInk, 2), c7g(180, 150, 13, f7G.teal),
      c7g(128, 176, 13, f7G.amber), c7g(154, 176, 13, f7G.teal), c7g(180, 176, 13, f7G.amber),
      c7g(154, 150, 5.5, f7G.red),
      t7g(248, 148, 'anion vacancy', 11.5, f7G.tealInk, 'start'),
      t7g(248, 166, 'holds one e⁻', 11.5, f7G.tealInk, 'start'),
      c7g(432, 124, 13, f7G.amber), c7g(458, 124, 13, f7G.teal), c7g(484, 124, 13, f7G.amber),
      c7g(432, 150, 13, f7G.teal), c7g(458, 150, 12, 'none', f7G.tealInk, 2), c7g(484, 150, 13, f7G.teal),
      c7g(432, 176, 13, f7G.amber), c7g(458, 176, 13, f7G.teal), c7g(484, 176, 13, f7G.amber),
      c7g(458, 150, 5.5, f7G.red),
      t7g(552, 148, 'anion vacancy', 11.5, f7G.tealInk, 'start'),
      t7g(552, 166, 'holds one e⁻', 11.5, f7G.tealInk, 'start'),
      t7g(188, 212, 'the same F centre, a smaller cage', 11.5, f7G.ink, 'middle'),
      t7g(496, 212, 'the same F centre, a larger cage', 11.5, f7G.ink, 'middle'),
      b7g(128, 232, 120, 32, f7G.sep, f7G.amber, 16),
      t7g(188, 253, 'yellow', 12.5, f7G.ink, 'middle', '700'),
      b7g(436, 232, 120, 32, f7G.paper, f7G.tealInk, 16),
      t7g(496, 253, 'violet', 12.5, f7G.ink, 'middle', '700'),
      l7g(436, 248, 428, 248, f7G.tealInk, 1.6, '4 3'),
      l7g(556, 248, 564, 248, f7G.tealInk, 1.6, '4 3'),
      t7g(340, 306, 'same trap, different well — the absorbed slice moves and the colour moves with it', 12, f7G.ink, 'middle'),
      t7g(340, 328, 'engine census: NaCl with F centres = yellow · KCl with F centres = violet — never swap them', 12.5, f7G.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Where did this census come from? From a laboratory that made crystal growth itself an industry. In the 1920s and 1930s the physics institute at Göttingen under Robert Pohl grew alkali-halide crystals of unprecedented purity, treated them exactly as this lesson’s table describes — heating them in the vapours of their own metals, dosing them with light, chilling them — and read off their colours with the spectroscopy of the day. The treated crystals were reproducibly, quantitatively coloured: the same treatment gave the same absorption band at the same position, run after run, crystal after crystal. That reproducibility is what converted a parlour trick — a yellowing salt crystal — into a measured property of a named defect, and the Göttingen school’s name for the defect, the Farbenzentre, is the F centre this lesson carries. The deeper legacy is methodological: Pohl’s group established that a crystal’s optical response is a census of its imperfections, so that measuring absorption, conductivity and magnetic response became ways of COUNTING defects — the exact habit this chapter’s defect lessons have been building since seat 7.3. The colour centres went on to become the first point defects understood spectroscopically from ground state to excited state, and the discipline they founded — defect spectroscopy — is still how every later defect in this chapter would be audited.' },
    { kind: 'callout', tone: 'historical', title: 'Göttingen, 1920s–1930s — the Farbenzentre gets its name', text: 'Robert Wichard Pohl’s laboratory at Göttingen turned the coloured alkali halides into a quantitative science: crystals grown and purified to order, coloured reproducibly by vapour treatment and irradiation, their absorption bands mapped and named. It was this school’s vocabulary — Farbenzentre, colour centre — that stamped the letter F on the anion-vacancy-plus-electron defect, and the F-band language still names the absorption in the modern literature. Two heirs of the same programme deserve one line each: the systematic study of trapped electrons in insulators that Pohl’s census began is the direct ancestor of today’s defect spectroscopy, and the demonstration that a solid’s colour could be engineered defect by defect prefigures every tunable colour-centre application since. The lesson’s moral is the one Pohl taught: a reproducible colour is a measurement, and a measurement deserves a census row.' },
    { kind: 'heading', text: 'The Metal-Excess Route Without Vacancies: ZnO' },
    { kind: 'para', text: 'The F centre is the anion-vacancy route to metal excess, but the census bookkeeper should not conclude that vacancies are the only door. Zinc oxide provides the second register, and it is pinned in this chapter’s engine: heat zinc oxide — stoichiometric, white, every Zn²⁺ matched by an O²⁻ — and it loses oxygen, releasing O₂, and turns yellow; cool it in oxygen again and the white returns. The stoichiometry has drifted: the crystal is now zinc-rich, metal-excess, non-stoichiometric. But walk the census carefully and notice what has NOT happened: no anion site has been left empty by a diffusing anion pair — the oxygen left as gas from its lattice sites, and the excess zinc did not simply pile up as extra ions on ordinary sites, because the zinc oxide lattice is a strict 1:1 register with no spare cation sites to fill. What actually happens is the interstitial route: excess Zn²⁺ ions move into interstitial sites — the spaces BETWEEN the ordinary positions that seat 7.5’s void census already catalogued — and the charge books are balanced by electrons trapped in interstitial sites alongside them, two trapped electrons for every interstitial Zn²⁺ whose +2 they cancel. The heating walk below runs the three stations — the cold white crystal, the hot zinc-excess lattice with its interstitial census, the yellow chip — and the dashed return loop underneath records the reversibility that makes ZnO the classic demonstration.' },
    { kind: 'figure', caption: 'the ZnO heating walk: three badged stations from cold white stoichiometric ZnO, through oxygen loss with Zn²⁺ squeezed into interstitial sites and two trapped electrons per excess ion, to the hot yellow crystal — with the dashed return loop marking the re-oxidation that restores white on cooling.', svg: fphys7G(680, 380, 'Zinc oxide heating walk with three badged stations showing oxygen loss, interstitial zinc ions with trapped electrons and the reversible yellow colour', [
      t7g(340, 24, 'the ZnO walk — heat, O₂ out, zinc excess in, yellow', 15, f7G.ink, 'middle', '700'),
      c7g(56, 78, 11, f7G.panel, f7G.amber, 2), t7g(56, 83, '1', 12.5, f7G.ink, 'middle', '700'),
      t7g(76, 83, 'cold: white, stoichiometric', 12, f7G.ink, 'start', '700'),
      b7g(40, 96, 170, 120, f7G.white, f7G.sep),
      c7g(84, 132, 11, f7G.amber), c7g(116, 132, 11, f7G.teal), c7g(148, 132, 11, f7G.amber),
      c7g(84, 164, 11, f7G.teal), c7g(116, 164, 11, f7G.amber), c7g(148, 164, 11, f7G.teal),
      t7g(125, 200, 'Zn²⁺ / O²⁻ · strict 1:1', 11.5, f7G.ink, 'middle'),
      a7g(216, 156, 276, 156, f7G.orange, 2.4),
      c7g(234, 146, 4, f7G.teal), c7g(243, 137, 4, f7G.teal), c7g(249, 125, 4, f7G.teal),
      t7g(245, 178, 'O₂ escapes', 11.5, f7G.tealInk, 'middle', '700'),
      t7g(245, 200, 'heat 1000 K', 10.5, f7G.amber, 'middle', '700'),
      c7g(296, 78, 11, f7G.panel, f7G.amber, 2), t7g(296, 83, '2', 12.5, f7G.ink, 'middle', '700'),
      t7g(316, 83, 'hot: zinc excess, e⁻ trapped', 12, f7G.ink, 'start', '700'),
      b7g(280, 96, 170, 120, f7G.white, f7G.sep),
      c7g(324, 132, 11, f7G.amber), c7g(356, 132, 11, f7G.teal), c7g(388, 132, 11, f7G.amber),
      c7g(324, 164, 11, f7G.teal), c7g(356, 164, 11, f7G.amber), c7g(388, 164, 11, f7G.teal),
      c7g(340, 148, 10, f7G.amber, f7G.orange, 1.6), t7gw(340, 151, 'Zn', 10.5, f7G.white),
      c7g(370, 144, 4.5, f7G.red), c7g(380, 144, 4.5, f7G.red),
      t7g(365, 232, 'Zn²⁺ interstitial · 2 e⁻ trapped', 11.5, f7G.ink, 'middle'),
      a7g(456, 156, 516, 156, f7G.orange, 2.4),
      t7g(484, 120, 'e⁻ trapped', 10.5, f7G.tealInk, 'middle', '700'),
      t7g(486, 190, 'e⁻ absorb', 11.5, f7G.amber, 'middle', '700'),
      c7g(536, 78, 11, f7G.panel, f7G.amber, 2), t7g(536, 83, '3', 12.5, f7G.ink, 'middle', '700'),
      t7g(556, 83, 'hot ZnO: yellow', 12, f7G.ink, 'start', '700'),
      b7g(520, 106, 140, 46, f7G.sep, f7G.amber, 22),
      t7g(590, 135, 'yellow', 13.5, f7G.ink, 'middle', '700'),
      t7g(590, 172, 'metal excess without', 11.5, f7G.ink, 'middle'),
      t7g(590, 190, 'any anion vacancy', 11.5, f7G.ink, 'middle'),
      l7g(590, 214, 590, 320, f7G.tealInk, 2, '7 5'),
      l7g(590, 320, 125, 320, f7G.tealInk, 2, '7 5'),
      a7g(125, 320, 125, 222, f7G.tealInk, 2, '7 5'),
      t7g(340, 312, 'reversible: cool in oxygen — the O₂ census refills, the crystal whitens again', 12, f7G.tealInk, 'middle', '700'),
      t7g(340, 350, 'the trap is an interstitial site, not a vacancy — a metal-excess route, but NOT an F-centre crystal', 12.5, f7G.ink, 'middle', '700'),
      t7g(340, 368, 'engine census: ZnO heated loses O₂ → yellow — Zn excess, trapped electrons', 12, f7G.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Set the two metal-excess routes side by side, because the comparison is where students earn their marks. Both routes change the crystal’s composition: extra metal is in, the register is no longer 1:1, both are non-stoichiometric and neither is a Schottky-pair census — no matched vacancies, no density accounting shared with seat 7.3’s pairs. Both routes colour the crystal by the same physical mechanism: trapped electrons occupying discrete levels whose spacings absorb visible light. But the TRAPS differ, and the trap is what the census names. In the sodium-vapour route the excess metal never enters the lattice interior at all — it stays at the surface as new salt — and the interior’s books are balanced by an electron moved into an anion vacancy: the trap is a vacancy, the defect is an F centre, and the paramagnetism and photoconductivity probes all certify it. In the zinc oxide route the excess metal DOES enter the lattice interior, squeezed into interstitial sites, and the balancing electrons are trapped at interstitial positions too: the trap is not a vacancy, so the crystal is zinc-excess yellow but it is not a simple F-centre crystal, and a careful examiner will ask precisely this distinction. The derivation below returns to the sodium route and formalises its bookkeeping — because once the charge audit is on record, the zinc route’s audit is the same law applied to different sites.' },
    { kind: 'derivation', title: 'The charge-balance books of the metal-excess route', statement: 'Claim to audit: one extra sodium atom, deposited from the vapour, ends as exactly one anion vacancy holding one trapped electron — with the charge books balanced at every station and the crystal neutral at the close. The audit runs the five stations of the opening walk through a formal ledger.', steps: [
      { label: 'Open the books at the deposited atom', explanation: 'A neutral sodium atom from the vapour lands on the crystal surface. No charge has moved yet; the ledger opens at zero and the atom carries its own electron with it.', formula: '\\text{Na}^{0}_{(\\text{surface})} \\quad \\text{books: balanced}' },
      { label: 'Ionise at the surface', explanation: 'The deposited atom sheds its one valence electron and becomes Na⁺ — the ion species the lattice’s surface can bond to. The electron is thrown into the crystal as a free negative unit, and the ledger records both sides of the split.', formula: '\\text{Na}^{0} \\longrightarrow \\text{Na}^{+} + e^{-} \\quad (0 = +1 + (-1))' },
      { label: 'Pay the surface with a lattice anion', explanation: 'A Cl⁻ ion diffuses out from the interior and pairs with the surface Na⁺: ordinary neutral salt, written onto the growing face. The surface transaction is now fully paid — but the lattice interior is one chloride short, and the ledger’s interior column opens.', formula: '\\text{Na}^{+}_{(\\text{surface})} + \\text{Cl}^{-}_{(\\text{lattice})} \\longrightarrow \\text{NaCl}_{(\\text{surface})}' },
      { label: 'Book the vacancy the departure left', explanation: 'Relative to the lattice’s charge census, the departed Cl⁻ carried −1, so the site it left reads +1 — an anion vacancy is a positive centre in the lattice’s books. Record it; the interior column now shows +1 and the thrown-in electron shows −1.', formula: 'V_{\\text{Cl}} \\sim (+1) \\qquad e^{-} \\sim (-1) \\qquad \\text{sum so far: } 0' },
      { label: 'Trap the electron and close the ledger', explanation: 'The electron settles into the vacancy, caged by the Na⁺ ring. The unit vacancy-plus-electron — the F centre — sums to zero, the crystal as a whole is neutral, and the census closes: one extra metal atom in, one anion vacancy plus one trapped electron booked, nothing left over.', formula: 'e^{-} \\longrightarrow V_{\\text{Cl}} \\quad\\Longrightarrow\\quad (+1) + (-1) = 0 \\quad \\text{books closed} \\quad \\Rightarrow \\quad 1\\ \\text{extra Na} = 1\\ V_{\\text{Cl}} + 1\\ e^{-}' },
    ], result: 'one extra Na atom → one anion vacancy holding one trapped electron; every F centre is a neutral unit and the crystal stays electrically neutral — metal excess with the charge books exactly closed' },
    { kind: 'para', text: 'The audited route generalises into the law that governs every non-stoichiometric census in this chapter: charge neutrality is the constraint the composition drift must satisfy, and every excess is paid for in a currency the books accept. In the sodium route the currency is the trapped electron parked in an anion vacancy; in the zinc route it is the trapped electrons parked beside interstitial Zn²⁺ — two per excess ion, cancelling the ion’s +2; in the deficiency route coming next the currency inverts and the ions themselves pay, through oxidation-state changes rather than free electrons. Notice what all three have in common: no charged defect is ever left unbalanced, because a crystal that accumulated net charge would tear itself apart electrostatically long before a chemist could weigh it. This is the same bookkeeping discipline the seat 7.3 doping ledger ran — strontium’s +2 replacing sodium’s +1 had to be paid with cation vacancies — and the F-centre ledger is its vapour-side twin: the same law, audited from the other side of the surface.' },
    { kind: 'heading', text: 'Excess and Deficiency: the Two Branches' },
    { kind: 'para', text: 'Non-stoichiometric defects — the censuses in which the crystal’s composition has honestly drifted off its ideal formula — split into two branches, and the branch is the first sorting question any examination will ask. The METAL-EXCESS branch holds crystals carrying too much metal, and this lesson has now walked both of its routes: the anion-vacancy route, where the extra metal stays at the surface and the interior pays with anion vacancies holding trapped electrons — the F centres that make sodium chloride yellow and potassium chloride violet — and the interstitial route, where the extra metal squeezes into the lattice itself and pays with trapped electrons beside it — heated zinc oxide’s yellow. The METAL-DEFICIENCY branch holds crystals carrying too little metal, and its classic register is iron(II) oxide. Ideally FeO should be a strict 1:1 register, every Fe²⁺ matched by an O²⁻; in reality iron(II) oxide is essentially always iron-poor, its formula closer to Fe₀.₉₅O than to FeO, and the shortfall is not random — it is a census of cation vacancies, some Fe²⁺ sites simply empty, with the charge books balanced not by free electrons but by the mixed valence of the ions that remain.' },
    { kind: 'para', text: 'Run the iron(II) oxide ledger once, at census strength. Take 100 oxide ions: their charge is −200. If all iron were Fe²⁺, charge balance would demand exactly 100 iron ions; but the crystal carries only 95 iron per 100 oxide — five cation sites are vacant. Those 95 iron ions cannot all be Fe²⁺, because 95 × (+2) = +190, leaving the books ten units short of the +200 the oxides demand. The balance is paid in oxidation states: some iron ions sit as Fe³⁺ instead. Let x be the count of Fe³⁺: then 3x + 2(95 − x) = +200, which solves to x = 10 — ten Fe³⁺ ions and eighty-five Fe²⁺ among the ninety-five occupied sites, with five vacancies. Cross-check the rule at the vacancy level: each missing Fe²⁺ removes +2 from the books, and converting two neighbouring Fe²⁺ into Fe³⁺ pays exactly +2 back — so five vacancies demand ten Fe³⁺, which is precisely the census. The mirror figure below draws the two branches facing each other: the excess branch paying in trapped electrons, the deficiency branch paying in mixed valence, the centre chip naming the family both belong to.' },
    { kind: 'figure', caption: 'the non-stoichiometric mirror: the metal-excess panel with its two routes (F-centre anion vacancies in the alkali halides; the ZnO interstitial route) against the metal-deficiency panel (FeO with cation vacancies and Fe²⁺/Fe³⁺ mixed valence), both under the family chip.', svg: fphys7G(680, 380, 'Non-stoichiometric mirror with metal excess panel showing two routes against metal deficiency panel showing the iron oxide mixed valence census', [
      t7g(340, 24, 'the non-stoichiometric mirror — metal excess against metal deficiency', 15, f7G.ink, 'middle', '700'),
      b7g(40, 60, 296, 250, f7G.white, f7G.amber),
      b7g(344, 60, 296, 250, f7G.white, f7G.teal),
      b7g(274, 46, 132, 28, f7G.panel2, f7G.orange, 14),
      t7g(340, 65, 'non-stoichiometric', 12, f7G.ink, 'middle', '700'),
      t7g(188, 92, 'METAL EXCESS — too much metal', 13, f7G.amber, 'middle', '700'),
      t7g(188, 118, 'route 1 · anion vacancies hold e⁻', 12.5, f7G.ink, 'start', '700'),
      t7g(60, 140, 'NaCl → yellow · KCl → violet (F centres)', 11.5, f7G.ink, 'start'),
      t7g(60, 158, 'F centres — one trapped e⁻ per vacancy', 11.5, f7G.tealInk, 'start'),
      t7g(188, 186, 'route 2 · interstitial metal + e⁻', 12.5, f7G.ink, 'start', '700'),
      t7g(60, 208, 'ZnO heated loses O₂ → yellow', 11.5, f7G.ink, 'start'),
      t7g(60, 226, 'Zn²⁺ squeezed between sites, e⁻ beside it', 11.5, f7G.tealInk, 'start'),
      b7g(60, 244, 256, 44, f7G.panel, f7G.amber, 6),
      t7g(188, 262, 'verdict: charge in trapped electrons', 12, f7G.ink, 'middle', '700'),
      t7g(188, 278, 'colours the crystal; probe with a magnet', 11.5, f7G.amber, 'middle'),
      t7g(492, 92, 'METAL DEFICIENCY — metal short', 13, f7G.tealInk, 'middle', '700'),
      t7g(492, 118, 'the FeO census', 12.5, f7G.ink, 'start', '700'),
      t7g(364, 140, 'some Fe²⁺ sites vacant — iron-poor lattice', 11.5, f7G.ink, 'start'),
      t7g(364, 158, 'composition near Fe₀.₉₅O, never quite FeO', 11.5, f7G.ink, 'start'),
      t7g(492, 186, 'the balance rule', 12.5, f7G.ink, 'start', '700'),
      t7g(364, 208, 'each vacancy −2; two Fe²⁺ → Fe³⁺ pay +2', 11.5, f7G.ink, 'start'),
      t7g(364, 226, 'mixed valence — no free electron anywhere', 11.5, f7G.tealInk, 'start'),
      b7g(364, 244, 256, 44, f7G.panel, f7G.teal, 6),
      t7g(492, 262, 'verdict: charge in mixed valence', 12, f7G.ink, 'middle', '700'),
      t7g(492, 278, 'no trapped-electron colour census here', 11.5, f7G.tealInk, 'middle'),
      t7g(340, 336, 'both break the 1:1 books — excess pays in trapped electrons, deficiency in oxidation states', 12.5, f7G.ink, 'middle', '700'),
      t7g(340, 358, 'sort by branch first, then by route: vacancy trap or interstitial trap; cation vacancies', 12, f7G.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The mirror earns its place by preventing the cheapest error: treating all non-stoichiometry as one phenomenon. The branches differ in their census of charge carriers — the excess branch carries FREE ELECTRONS, trapped but unpaired, and everything that follows from them: the colour, the paramagnetism, the photoconductivity, the whole probe suite of this lesson. The deficiency branch carries no free electrons at all: its charge accounting is entirely ionic, Fe²⁺ promoted to Fe³⁺, holes in the cation census rather than electrons in the trap census — which is why iron(II) oxide’s darkness is a valence story, not an F-centre story, and why the deficiency branch does not belong in this lesson’s colour census even though it shares the non-stoichiometric family chip. The second guard the mirror mounts is against the routes within the excess branch: the F-centre route and the ZnO route are both metal-excess, both electron-coloured, but their traps differ — vacancy against interstitial — and the trap is what names the defect. Sort first by branch, then by route, and every non-stoichiometric register in the exercise set lands in exactly one box; sort by colour alone and zinc oxide will masquerade as a sodium chloride census, which it is not.' },
    { kind: 'callout', tone: 'warn', title: 'The five slips this lesson’s census collects', text: 'Slip one: calling the F centre an impurity or a Frenkel defect — it is neither; it is one anion vacancy holding one of the crystal’s own electrons, with no foreign atom and no interstitial ion anywhere in the books. Slip two: swapping the colours — NaCl with F centres is yellow and KCl with F centres is violet, engine-pinned and never reversible; the colour belongs to the trap in its lattice, so quote crystal and colour together. Slip three: filing heated ZnO as an F-centre crystal — its yellow is metal excess too, but the trap is an interstitial site, not an anion vacancy. Slip four: writing F-centred crystals off as diamagnetic — the trapped electron is unpaired, the crystal is paramagnetic, and the ESR probe depends on it. Slip five: letting iron(II) oxide into the F-centre column — FeO is the metal-DEFICIENCY census, its balance paid in Fe²⁺/Fe³⁺ mixed valence with cation vacancies, and no trapped electron colours it.' },
    { kind: 'heading', text: 'The Census Sealed' },
    { kind: 'para', text: 'Seal the lesson in three sentences, each one a column of the census. Sentence one, the structure: a metal-excess crystal has taken extra metal into its books, and the two ways to pay for it are an anion vacancy holding a trapped electron (the F centre, the alkali-halide route) or an interstitial metal ion with trapped electrons beside it (the ZnO route) — both neutral, both non-stoichiometric, both non-Schottky. Sentence two, the physics: the trapped electron sits in discrete levels inside the host’s band gap, the spacings absorb a visible slice of white light, and the transmitted remainder is the colour — sodium chloride yellow, potassium chloride violet, the lattice tuning the hue. Sentence three, the probes: the unpaired spin makes the crystal paramagnetic and visible to electron-spin resonance; the promoted electron makes it photoconductive under light; the absorption band makes it coloured — three independent readings of one defect, the full census habit at work. Every examination question in this seat is one of those three sentences wearing a disguise, and the exercises strip the disguises off.' },
    { kind: 'para', text: 'Hang the hooks. Backward to seat 7.3: the defect census there was stoichiometric — Schottky pairs and Frenkel pairs that preserved the 1:1 formula — plus the doped cation vacancies the strontium ledger bought; this lesson’s F centres are the first NON-stoichiometric entries, and the 2.23×10²² ion pairs per cubic centimetre that priced seat 7.3’s vacancy counts prices this lesson’s tint dilutions too. Backward again to seat 7.5 and 7.6: the interstitial sites the ZnO route uses are the voids of the close-packed census — the geometry lesson’s empty spaces doing chemistry’s work. Forward to seat 7.8: a crystal carrying vacancies has had its mass-per-cell arithmetic disturbed, and the density master formula is exactly the instrument that would audit an F-centred crystal’s books — the coloured crystal weighs measurably differently, and the formula turns the difference into a vacancy count. And forward, honestly, to the physics shelf: the energy-level read here is deliberately qualitative — levels exist, are discrete, sit in the gap, absorb visible light — and the quantitative ladder (well sizes, transition energies, band-structure machinery) belongs to the physics course, which this lesson cites rather than imitates. The habit to carry out of the seat is the one Pohl’s Göttingen school stamped on the subject: a colour is not decoration — it is a measurement, a census row written in light, and the crystal that wears it is telling you, for free, the population of its traps.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'An F centre is —',
        options: ['an anion vacancy holding one trapped electron — the Farbenzentre, colour centre', 'a cation vacancy paired with a cation ion sitting in an interstitial site', 'an equal pair of cation and anion vacancies left by evaporation of the crystal', 'an extra metal ion squeezed into an interstitial site with no electron nearby'],
        answer: 0,
        explain: 'Option A is the definition the whole lesson runs on: the chloride leaves the lattice entirely, the site reads +1, and the electron thrown in at the surface reads −1 — the neutral vacancy-plus-electron unit is the F centre, named from the German Farbenzentre, colour centre. Option B is a Frenkel defect (seat 7.3), where the cation never leaves the crystal. Option C is a Schottky pair, which needs BOTH vacancies matched. Option D is the ZnO interstitial route, metal excess but not an F centre — and note it carries its electrons with it.' },
      { q: 'NaCl is heated in an atmosphere of sodium vapour and KCl is heated in potassium vapour. The crystals turn, respectively —',
        options: ['violet and yellow — the two colours swap between the crystals', 'yellow and violet — sodium chloride yellow, potassium chloride violet', 'colourless — trapped electrons absorb only ultraviolet light', 'blue and green — the two standard halide registers'],
        answer: 1,
        explain: 'The engine census is option B: NaCl with F centres is yellow and KCl with F centres is violet — the pair of rows in the colour census table, quoted in that order on every examination paper. Option A swaps the rows, the classic slip. Option C is wrong because the trapped electron’s level spacings sit IN the visible window — that is the entire reason the colour appears at parts-per-million dilutions. Option D invents registers the subject does not carry. Same trap, different lattices — the colour belongs to the trap in its lattice.' },
      { q: 'A NaCl crystal coloured by F centres is found to be weakly attracted into a magnetic field. The correct read of this observation is —',
        options: ['the crystal is diamagnetic, since all its ions are closed-shell species', 'the colour must come from an impurity, because stoichiometric NaCl would be paramagnetic', 'the trapped electrons must be paired two per vacancy to feel the field', 'each trapped electron is unpaired, so the crystal is paramagnetic — one uncompensated moment per F centre'],
        answer: 3,
        explain: 'Attraction INTO the field is the paramagnetic signature (option D): perfect NaCl is diamagnetic because every closed-shell ion carries paired spins, but the vapour treatment added electrons that each occupy a vacancy ALONE — unpaired, uncompensated, one moment per F centre, countable by electron-spin resonance. Option A is the read for the PERFECT crystal, not the coloured one the experiment reports. Option B invents an impurity the vapour route never provides and misstates the perfect crystal too. Option C is backwards — paired spins cancel moments and give diamagnetism, the opposite of attraction.' },
      { q: 'Zinc oxide turns yellow on strong heating and white again on cooling. The engine census of this route is —',
        options: ['oxygen is lost as O₂, excess Zn²⁺ occupies interstitial sites and trapped electrons colour the crystal — metal excess, but not an anion-vacancy F centre', 'chloride vacancies trap electrons exactly as in NaCl heated in sodium vapour', 'zinc vacancies form and the charge is balanced by mixed Fe³⁺-style valence', 'the yellow is the intrinsic colour of pure stoichiometric ZnO at high temperature'],
        answer: 0,
        explain: 'Option A is the pinned census: ZnO heated loses oxygen reversibly, the crystal becomes zinc-rich, the excess Zn²⁺ sits in interstitial sites and two trapped electrons per excess ion balance the +2 — colour by trapped electrons, trap by interstitial site. Option B imports chloride into a chloride-free crystal — nonsense twice over. Option C is the metal-DEFICIENCY branch, the FeO census, which runs the opposite direction. Option D erases the defect entirely — stoichiometric ZnO is white, and the yellow tracks the oxygen loss, which is why cooling reverses it.' },
      { q: 'FeO is the classic register of the metal-DEFICIENCY branch because —',
        options: ['extra iron atoms sit in interstitial sites and trap electrons like the ZnO route does', 'its iron and oxygen are present in an exactly 1:1 stoichiometric ratio', 'oxygen vacancies trap electrons and colour it like the alkali halides', 'some Fe²⁺ sites are vacant and the charge books balance through Fe²⁺/Fe³⁺ mixed valence'],
        answer: 3,
        explain: 'Option D is the deficiency census: real FeO is iron-poor (near Fe₀.₉₅O), some cation sites are empty, and each missing Fe²⁺ removes +2 that two Fe²⁺ → Fe³⁺ promotions pay back — mixed valence, no free electron anywhere. Option A is the excess branch wearing the wrong crystal. Option B contradicts the branch definition — deficiency means the 1:1 register has broken. Option C is the F-centre route pointed the wrong way: oxygen VACANCIES with trapped electrons would be metal excess, and FeO’s vacancy census is on the cation side, balanced ionically.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A NaCl crystal is heated in sodium vapour until one extra sodium atom has been deposited for every 10⁶ NaCl ion pairs, and every deposited atom follows the metal-excess route. Using the seat 7.3 census of 2.23×10²² ion pairs per cm³, compute the number of anion vacancies, the number of trapped electrons and the number of F centres per cm³, and state whether the crystal remains electrically neutral.',
          solution: ['Split the treatment ratio: the crystal holds 2.23×10²² ion pairs per cm³ and takes one extra Na per 10⁶ pairs, so deposited atoms = 2.23×10²² ÷ 10⁶ = 2.23×10¹⁶ per cm³.', 'Apply the audited route: one extra Na atom → one Cl⁻ diffuses to the surface → one anion vacancy → one trapped electron, so vacancies = trapped electrons = deposited atoms = 2.23×10¹⁶ per cm³.', 'Name the units: each vacancy-with-electron unit is one F centre, so the crystal carries 2.23×10¹⁶ F centres per cm³ — one per million ion pairs.', 'Audit the charge books: each vacancy reads +1 and each trapped electron −1, so every F centre closes at zero; the surface NaCl written during the treatment is neutral, so the crystal as a whole stays electrically neutral.', 'State the sensitivity verdict: 10¹⁶ strong visible-light absorbers per cm³ tint the crystal yellow at one part per million — a population no analytical balance would catch and the eye reports instantly.'],
          answer: '2.23×10¹⁶ anion vacancies, 2.23×10¹⁶ trapped electrons and 2.23×10¹⁶ F centres per cm³ — every unit neutral, the crystal stays electrically neutral and visibly yellow' },
        { q: 'Sort the four registers into their defect families, one line each: (a) NaCl doped with a trace of SrCl₂ (the seat 7.3 ledger); (b) NaCl heated in sodium vapour; (c) AgBr, which shows both Schottky and Frenkel censuses; (d) ZnO heated until it loses O₂ and turns yellow.',
          solution: ['Register (a): Sr²⁺ substitutes for Na⁺ on the cation lattice, its extra charge paid by cation vacancies — a doped, stoichiometric-preserving vacancy census from seat 7.3, no colour, no trapped electrons.', 'Register (b): metal excess by the anion-vacancy route — the extra sodium stays at the surface as salt, interior anion vacancies hold trapped electrons, the units are F centres and the crystal turns yellow.', 'Register (c): stoichiometric point defects in pairs — Schottky pairs (density drops) and Frenkel pairs (density unchanged) both preserve the 1:1 formula; nothing is trapped, so no F-centre colour is available.', 'Register (d): metal excess by the interstitial route — O₂ leaves, excess Zn²⁺ squeezes into interstitial sites with two trapped electrons each; coloured, but the trap is not a vacancy, so it is not an F-centre crystal.', 'Sorting rule for the set: first ask whether the 1:1 formula survived (stoichiometric pairs and doping) or broke (the non-stoichiometric branches); inside the broken half, sort by which side drifted and which trap pays.'],
          answer: '(a) doped cation vacancies · (b) F centres, metal excess via anion vacancies · (c) stoichiometric Schottky + Frenkel pairs · (d) metal excess via interstitial Zn²⁺ with trapped electrons — not F centres' },
      ] },
      { level: 'L3', questions: [
        { q: 'A 1.00 cm³ crystal of NaCl is coloured yellow by heating in sodium vapour until one F centre exists for every 10⁷ ion pairs (the seat 7.3 census gives 2.23×10²² ion pairs per cm³). (a) Count the F centres per cm³. (b) Explain, in one walk, why the crystal is paramagnetic rather than diamagnetic, and estimate the number of unpaired electron spins per cm³. (c) State why each F centre is electrically neutral as a unit.',
          solution: ['Count the centres: 2.23×10²² ÷ 10⁷ = 2.23×10¹⁵ F centres per cm³ — one vacancy-and-electron unit per ten million ion pairs.', 'Walk the magnetism: perfect NaCl is diamagnetic because every ion is closed-shell and every spin is paired; the vapour treatment added 2.23×10¹⁵ electrons, each occupying a vacancy ALONE, so each trapped spin is unpaired with no partner to cancel it.', 'Land the estimate: unpaired spins per cm³ = F centres per cm³ = 2.23×10¹⁵, one uncompensated magnetic moment per centre — which is why the crystal is paramagnetic and why an electron-spin-resonance spectrometer counts the centres directly.', 'Audit the neutrality: the anion vacancy reads +1 against the lattice census and the trapped electron reads −1; the unit sums to zero, and the surface NaCl written during the treatment is neutral — so each F centre is a neutral unit and the crystal carries no net charge.', 'Connect the probes: the same unpaired electron that answers the magnet also absorbs the visible photon that makes the crystal yellow — colour and paramagnetism are two readings of one tenant.'],
          answer: '2.23×10¹⁵ F centres per cm³ → 2.23×10¹⁵ unpaired spins per cm³ → paramagnetic; each F centre is a neutral vacancy (+1) plus electron (−1) unit',
          figures: [{ caption: 'the paramagnetism read: the trapped electron’s unpaired spin feeding the magnetic census — paired spins make perfect NaCl diamagnetic, 2.23×10¹⁵ unpaired spins per cm³ make the F-centred crystal paramagnetic, and ESR counts them.', svg: fphys7G(640, 330, 'Paramagnetism read with a vacancy icon holding a spin-arrow electron feeding a magnetic census box of paired and unpaired spin verdicts', [
            t7g(320, 24, 'the paramagnetism read — one unpaired spin per F centre', 15, f7G.ink, 'middle', '700'),
            c7g(104, 120, 20, 'none', f7G.tealInk, 2.4),
            l7g(104, 106, 104, 134, f7G.tealInk, 2, '5 4'),
            l7g(90, 120, 118, 120, f7G.tealInk, 2, '5 4'),
            c7g(104, 120, 8, f7G.red),
            a7g(104, 120, 104, 92, f7G.orange, 2.6),
            t7g(104, 62, 'spin (unpaired)', 11.5, f7G.orange, 'middle', '700'),
            c7g(64, 84, 10, f7G.amber), c7g(144, 84, 10, f7G.amber), c7g(64, 156, 10, f7G.amber), c7g(144, 156, 10, f7G.amber),
            t7g(44, 196, 'the Na⁺ cage: one electron', 12, f7G.ink, 'start', '700'),
            a7g(196, 130, 252, 130, f7G.mid, 2.4),
            b7g(262, 60, 356, 190, f7G.paper, f7G.teal, 8),
            t7g(440, 86, 'the magnetic census', 13, f7G.tealInk, 'middle', '700'),
            t7g(282, 114, 'perfect NaCl: every spin paired', 12, f7G.ink, 'start'),
            t7g(282, 134, '→ diamagnetic — the field is refused', 11.5, f7G.tealInk, 'start'),
            t7g(282, 162, 'F-centred NaCl: 2.23×10¹⁵ unpaired', 12, f7G.ink, 'start', '700'),
            t7g(282, 182, 'spins per cm³ → paramagnetic', 12, f7G.ink, 'start', '700'),
            t7g(282, 210, 'probe: electron spin resonance counts them', 11.5, f7G.amber, 'start'),
            t7g(282, 232, 'one centre = one moment = one count', 11.5, f7G.ink, 'start'),
            t7g(320, 286, 'unpaired = uncompensated — the magnet draws the crystal in', 12, f7G.ink, 'middle'),
            t7g(320, 308, 'neutrality check: vacancy +1, electron −1, the unit closes at zero', 12, f7G.tealInk, 'middle', '700'),
          ]) }] },
        { q: 'Explain, as an energy-level walk, why NaCl heated in sodium vapour looks yellow while pure NaCl looks white. Then name the two probes besides colour that certify the trapped electron, and state what happens to a trapped electron that absorbs a visible photon — naming the photoconductive behaviour.',
          solution: ['Pure NaCl: every ion is closed-shell, the gap between the valence and conduction bands sits in the ultraviolet, so no visible photon has an energy the crystal can absorb — white light passes and the crystal is colourless.', 'Build the trap: the vapour route leaves an anion vacancy whose Na⁺ ring digs an electrostatic well; the trapped electron sits in discrete, hydrogen-like levels INSIDE that gap — a new ladder of allowed energies the perfect crystal did not have.', 'Absorb: photons matching the spacing from the ground level to an excited level are swallowed — that spacing sits in the visible window, the absorption band is strong at parts-per-million trap densities, and the blue-violet slice of white light is subtracted.', 'See the remainder: what survives the absorption is the complementary colour — for NaCl the crystal reads yellow; for KCl the same trap in a larger lattice spaces its levels differently and the remainder reads violet — the lattice tunes the hue.', 'Name the other two probes: the unpaired trapped spin makes the crystal paramagnetic (electron spin resonance counts the spins), and light that lifts the electron toward the conduction band makes the crystal photoconductive — conductivity that switches on with illumination and off in the dark.', 'Close the walk: an absorbed visible photon excites the trapped electron up its ladder; enough energy, or thermal help, frees it toward the conduction band — the crystal conducts while lit — and the electron falls back into the cage when the light is cut, restoring the colour.'],
          answer: 'the trapped electron’s discrete levels absorb a visible slice of white light (blue-violet for NaCl) and the yellow remainder is the crystal’s colour; paramagnetism and photoconductivity are the other two probes, and the absorbed photon promotes the electron up its levels — out toward conduction under strong light',
          figures: [{ caption: 'the colour-absorption walk: white light in, the F-centre trap absorbing the blue-violet slice through its discrete levels inside the gap, and the yellow remainder transmitted — with the photoconductive exit drawn alongside.', svg: fphys7G(640, 340, 'Colour absorption walk with white light entering an F centre lattice icon, a level diagram inside the band gap and a transmitted yellow chip', [
            t7g(320, 24, 'the colour-absorption walk — why NaCl with F centres is yellow', 15, f7G.ink, 'middle', '700'),
            b7g(36, 66, 120, 40, f7G.white, f7G.sep, 20),
            t7g(96, 91, 'white light in', 12, f7G.ink, 'middle', '700'),
            a7g(160, 86, 216, 86, f7G.amber, 2.6),
            c7g(264, 96, 17, 'none', f7G.tealInk, 2.2),
            c7g(264, 96, 6.5, f7G.red),
            c7g(234, 96, 9, f7G.amber), c7g(294, 96, 9, f7G.amber), c7g(234, 126, 9, f7G.amber), c7g(294, 126, 9, f7G.amber),
            l7g(234, 96, 294, 126, f7G.faint, 1.4, '3 3'),
            l7g(294, 96, 234, 126, f7G.faint, 1.4, '3 3'),
            a7g(212, 110, 246, 98, f7G.orange, 2.2),
            t7g(264, 152, 'the F centre trap', 11.5, f7G.ink, 'middle', '700'),
            b7g(340, 66, 150, 110, f7G.paper, f7G.teal, 6),
            t7g(415, 84, 'the band gap', 11.5, f7G.tealInk, 'middle', '700'),
            l7g(356, 160, 474, 160, f7G.ink, 2),
            l7g(356, 100, 474, 100, f7G.ink, 2, '6 4'),
            c7g(400, 160, 5, f7G.red),
            t7g(400, 176, 'ground level', 11, f7G.ink, 'start'),
            t7g(400, 96, 'excited level', 11, f7G.ink, 'start'),
            a7g(400, 158, 400, 104, f7G.orange, 2.4),
            t7g(406, 130, 'visible photon', 10.5, f7G.orange, 'start', '700'),
            t7g(340, 196, 'levels inside the gap — spacing in the visible', 11.5, f7G.tealInk, 'middle'),
            a7g(496, 86, 540, 86, f7G.red, 2.4),
            t7g(544, 82, 'absorbed slice', 11, f7G.red, 'start', '700'),
            t7g(544, 98, '(blue-violet)', 11, f7G.red, 'start'),
            a7g(496, 130, 540, 130, f7G.amber, 2.6),
            b7g(544, 112, 84, 34, f7G.sep, f7G.amber, 16),
            t7g(586, 134, 'yellow', 12, f7G.ink, 'middle', '700'),
            t7g(320, 240, 'the transmitted remainder is the colour — NaCl yellow, KCl violet, the lattice tunes the band', 12, f7G.ink, 'middle'),
            t7g(320, 266, 'strong light lifts the electron toward conduction — photoconductivity, bleaching while lit', 12, f7G.tealInk, 'middle'),
            t7g(320, 300, 'three probes, one tenant — colour, paramagnetism, photoconductivity', 12, f7G.ink, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Zinc oxide turns yellow at around 1000 K and white again on cooling. Walk the route completely: what leaves the crystal, where the excess zinc sits, what traps the electrons and in what ratio, why the colour appears, why the route counts as metal excess, and why the trap is NOT an F centre — including the reversibility that the cooling reveals.',
          solution: ['What leaves: on strong heating the crystal loses oxygen as O₂ gas from its lattice sites — the composition drifts zinc-rich, the crystal is no longer stoichiometric ZnO.', 'Where the excess sits: the 1:1 register has no spare cation sites, so the excess Zn²⁺ ions move into interstitial sites — the voids between ordinary positions that the close-packing census catalogued.', 'What traps the electrons: each interstitial Zn²⁺ carries +2 that the lattice books cannot leave open, so two electrons are trapped in interstitial positions beside each excess ion — the ratio is two trapped electrons per interstitial Zn²⁺, and the unit closes neutral.', 'Why the colour: the trapped electrons occupy discrete levels whose spacings absorb a visible slice of white light, and the transmitted remainder reads yellow — the same trapped-electron optics as the F centres, housed in a different trap.', 'Why metal excess and not deficiency: the crystal carries MORE metal than the 1:1 formula — the drift runs toward the cation, which is the definition of the excess branch; a deficiency branch census would have vacancies on the cation side and mixed valence paying the books, neither of which happens here.', 'Why not an F centre and why reversible: an F centre is an ANION vacancy holding one electron — here no anion site is left empty in the interior; the trap is an interstitial site. Cooling in oxygen lets the O₂ census refill and the interstitial excess anneal out, so the books close back to stoichiometric white ZnO — the reversibility is the register’s signature.'],
          answer: 'O₂ leaves → excess Zn²⁺ in interstitial sites with two trapped electrons each → trapped-electron absorption gives yellow → metal-excess, non-stoichiometric → the trap is interstitial, not an anion vacancy, so not an F centre → cooling re-oxidises and restores white' },
        { q: 'Wüstite (iron(II) oxide) is analysed and found to have composition Fe₀.₉₅O. Taking a census of 100 oxide ions, compute how many iron sites are vacant, how many Fe³⁺ ions the mixed-valence census holds, the Fe³⁺ : Fe²⁺ ratio, and state the charge-balance rule of the deficiency branch in one line.',
          solution: ['Set the base census: 100 O²⁻ ions carry −200 charge; the ideal 1:1 register would need 100 Fe²⁺ carrying +200 — but the analysis reports only 95 iron ions per 100 oxide, so five cation sites are vacant and the deficiency is real.', 'Show the shortfall: if all 95 iron were Fe²⁺, the positive charge would be 95 × (+2) = +190 — ten units short of the +200 the oxides demand, so pure Fe²⁺ cannot balance this crystal.', 'Let x be the count of Fe³⁺: the charge equation is 3x + 2(95 − x) = 200 → 190 + x = 200 → x = 10; the census holds 10 Fe³⁺ and 85 Fe²⁺ among the 95 occupied sites.', 'Cross-check at the vacancy level: each missing Fe²⁺ removes +2 from the books, and converting two neighbouring Fe²⁺ into Fe³⁺ pays exactly +2 back — so 5 vacancies demand 10 Fe³⁺, which matches the x = 10 the equation returned.', 'Assemble the ratios: Fe³⁺ : Fe²⁺ = 10 : 85 = 2 : 17 ≈ 0.118, vacancies = 5 of 100 cation sites = 5%; the composition Fe₀.₉₅O is the deficiency branch’s ledger — iron-poor, vacancy-carrying, charge balanced by mixed valence with no free electron anywhere.', 'State the rule in one line: every missing cation’s charge is paid by promoting the right number of remaining ions to higher oxidation states — two Fe²⁺ → two Fe³⁺ per vacancy — never by trapping free electrons.'],
          answer: '5 vacant iron sites per 100 oxide ions · 10 Fe³⁺ and 85 Fe²⁺ · Fe³⁺ : Fe²⁺ = 2 : 17 ≈ 0.118 · the rule: two Fe²⁺ → Fe³⁺ promotions pay each vacancy, no trapped electrons' },
      ] },
    ] },
  ],
}

export const lessonFphys708: Lesson = {
  id: 'pchem-metal-density-calculation',
  number: '7.8',
  title: 'Calculation of the Density of a Metal by Using Unit Cell Dimensions',
  concepts: ['the master density formula d = zM/(a³NA)', 'the pm→cm unit ladder', 'forward walk: density from the cell', 'reverse walk: molar mass from the cell', 'the edge back-computation', 'the census of unit cells in a weighed sample', 'occupancy z counted from the structure', 'honest rounding and the measured bracket'],
  objectives: [
    'Build the master formula d = zM/(a³NA) from cell mass and cell volume, and run the pm→cm unit ladder so every verdict emerges honestly in g cm⁻³.',
    'Walk the formula forward: compute the density of rock salt (2.165 g cm⁻³) from a = 564 pm, z = 4 and M = 58.44 g mol⁻¹, and name the measured band that brackets the verdict.',
    'Run the reverse walk M = d·a³·NA/z on niobium, aluminium and gold, and apply the honest-rounding read to the gaps against the periodic table (92.5 vs 92.91; 27.2 vs 26.98; 195.9 vs 197.0).',
    'Count the census of a weighed sample — 1.03×10²² formula units and 2.58×10²¹ unit cells in 1.00 g of NaCl — and scale it per cubic centimetre to the defect and doping registers.',
    'Back-compute the edge as the cube root of zM/(d·NA) for calcium (≈ 558.6 pm) and silver (≈ 409.5 pm), and cross-check both against their X-ray registers and the 7.2 radius reads.',
  ],
  prerequisites: ['pchem-f-centres', 'pchem-cubic-arithmetic'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'From the Balance to the Cell: Why Density Is the Bridge' },
    { kind: 'para', text: 'The two prerequisite lessons built the machinery this one finally cashes in. The unit-cell grammar counted the occupants — a corner particle worth 1/8 to its cell, an edge-centre 1/4, a face-centre 1/2, a body-centre the whole 1 — and the cubic arithmetic priced the geometry: packing efficiencies of 52.4, 68.0 and 74.0 per cent for the simple, body-centred and face-centred cubes, and the radius relations r = a/2, r = 0.4330a and r = 0.3536a. What neither lesson did was weigh anything. Weighing is the payoff, and it begins at a piece of laboratory furniture every bench owns: the analytical balance shown below, its glass doors shut against drafts, weighing out grams of a metal or a salt. The balance cannot see a unit cell — no instrument can — yet the cell is where the mass lives. This lesson builds the bridge between the two scales, and the bridge turns out to carry traffic in four directions: density forward from the cell, molar mass backward, the edge backward, and the census of cells out of any weighed sample.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-8-balance.webp', alt: 'A precision laboratory analytical balance with its glass doors open, weighing a small polished silver metal cube on the clean pan under soft laboratory lighting', caption: 'the analytical balance — the only instrument in this lesson that ever touches the crystal, weighing the grams that the unit-cell arithmetic must agree with.' },
    { kind: 'para', text: 'Start with the scale problem, because it dictates the whole method. A single unit cell of rock salt measures 564 pm along each edge and carries just four formula units; its mass works out near 3.9×10⁻²² g — a number no balance was ever built to read. The balance reads grams of CRYSTAL, and a gram of crystal contains not one cell but something like 10²¹ of them. The exchange rate between the two scales is Avogadro’s number, $N_{A} = 6.022\\times10^{23}$ per mole, and the molar mass M converts moles into grams. So the strategy writes itself: compute the mass of ONE cell from the occupancy census (z occupants, each worth M ÷ NA grams), compute the volume of ONE cell from the edge (a³, once a has run the picometre-to-centimetre ladder), and divide. Density — the grams per cubic centimetre the balance would quote for the bulk crystal — falls out of arithmetic performed on a cell no instrument can weigh. That is the entire trick; everything else in this lesson is bookkeeping discipline.' },
    { kind: 'para', text: 'The master formula is worth writing large and keeping large for the rest of the chapter: $d = \\frac{zM}{a^{3}N_{A}}$, with z the occupancy of one cell, M the molar mass, a the cell edge and NA Avogadro’s number. Three of its four symbols arrive as measurements — M from the periodic table, a from X-ray crystallography or from a back-computation, z counted off the structure — and the formula converts them into the one property the balance measures directly. The unit bookkeeping is not decoration; it is the first station of every walk. Cell edges are measured in picometres: 1 pm = 10⁻¹² m = 10⁻¹⁰ cm, so an edge quoted as 564 pm must be rewritten as 564 × 10⁻¹⁰ cm = 5.64×10⁻⁸ cm BEFORE it is cubed, because the verdict must carry the units g cm⁻³. OpenStax annotates its own worked example with exactly this conversion note. The figure below lays the whole instrument on the bench: three inputs on the left, the fraction in the middle, the unit ladder worked once on the right, and the reverse-read chips along the foot.' },
    { kind: 'figure', caption: 'the master-formula anatomy: the three inputs (z counted from the structure, M from the periodic table, a in picometres), the fraction d = z × M ÷ (a³ × NA) with the cell’s own mass over the cell’s own volume, the pm→cm unit ladder worked once on 564 pm, and the three rearrangement chips — the same law read forward and backward.', svg: fphys7H(680, 430, 'Master formula anatomy with three input cards, the density fraction, the picometre to centimetre unit ladder and three rearrangement chips', [
      t7h(340, 24, 'the master formula — density from the unit cell', 15, f7H.ink, 'middle', '700'),
      b7h(30, 58, 236, 92, f7H.white, f7H.sep, 8),
      c7h(52, 80, 11, f7H.panel, f7H.amber, 2),
      t7h(52, 84.5, '1', 12, f7H.ink, 'middle', '700'),
      t7h(74, 84, 'z — occupants per cell', 13, f7H.tealInk, 'start', '700'),
      t7h(46, 110, 'atoms for a metal, formula units for a salt', 11.5, f7H.ink, 'start'),
      t7h(46, 130, 'sc 1 · bcc 2 · fcc 4 · rock salt 4', 11.5, f7H.amber, 'start', '700'),
      b7h(30, 162, 236, 74, f7H.white, f7H.sep, 8),
      c7h(52, 184, 11, f7H.panel, f7H.amber, 2),
      t7h(52, 188.5, '2', 12, f7H.ink, 'middle', '700'),
      t7h(74, 188, 'M — molar mass (g mol⁻¹)', 13, f7H.tealInk, 'start', '700'),
      t7h(46, 214, 'the balance-side input, from the table', 11.5, f7H.ink, 'start'),
      b7h(30, 248, 236, 74, f7H.white, f7H.sep, 8),
      c7h(52, 270, 11, f7H.panel, f7H.amber, 2),
      t7h(52, 274.5, '3', 12, f7H.ink, 'middle', '700'),
      t7h(74, 270, 'a — cell edge, quoted in pm', 13, f7H.tealInk, 'start', '700'),
      t7h(46, 296, 'X-ray ruler, or the reverse walk below', 11.5, f7H.ink, 'start'),
      t7h(300, 152, 'd =', 21, f7H.ink, 'middle', '700'),
      b7h(328, 84, 176, 44, f7H.panel2, f7H.amber, 6),
      t7h(416, 112, 'z × M', 17, f7H.ink, 'middle', '700'),
      l7h(328, 152, 504, 152, f7H.ink, 2.5),
      b7h(328, 158, 176, 44, f7H.panel, f7H.teal, 6),
      t7h(416, 186, 'a³ × NA', 17, f7H.ink, 'middle', '700'),
      t7h(416, 230, 'grams per cubic centimetre', 11.5, f7H.ink, 'middle'),
      t7h(416, 250, 'mass of one cell ÷ volume of one cell', 11.5, f7H.tealInk, 'middle', '700'),
      b7h(520, 58, 132, 264, f7H.panel, f7H.teal, 8),
      t7h(586, 82, 'the pm → cm ladder', 12, f7H.tealInk, 'middle', '700'),
      t7h(586, 106, 'a = 564 pm', 12, f7H.ink, 'middle'),
      t7h(586, 124, '1 pm = 10⁻¹⁰ cm', 11, f7H.amber, 'middle'),
      a7h(586, 132, 586, 156, f7H.amber, 2),
      t7h(586, 174, '5.64×10⁻⁸ cm', 12, f7H.ink, 'middle'),
      t7h(586, 192, 'cube it', 11, f7H.amber, 'middle'),
      a7h(586, 200, 586, 224, f7H.amber, 2),
      t7h(586, 242, 'a³ = 1.794×10⁻²² cm³', 11.5, f7H.ink, 'middle'),
      t7h(586, 266, 'volume in cm³ —', 11, f7H.ink, 'middle'),
      t7h(586, 284, 'the unit density wears', 11, f7H.ink, 'middle'),
      b7h(40, 336, 206, 34, f7H.white, f7H.teal, 17),
      t7h(143, 357, 'reverse: M = d × a³ × NA ÷ z', 11.5, f7H.tealInk, 'middle', '700'),
      b7h(258, 336, 268, 34, f7H.white, f7H.amber, 17),
      t7h(392, 357, 'edge: a = cube root of zM ÷ (d × NA)', 11.5, f7H.amber, 'middle', '700'),
      b7h(538, 336, 114, 34, f7H.white, f7H.sep, 17),
      t7h(595, 357, 'z = d × a³ × NA ÷ M', 11.5, f7H.ink, 'middle', '700'),
      t7h(340, 396, 'one census, four directions: density forward, molar mass and edge in reverse — z counted, never guessed', 12.5, f7H.tealInk, 'middle', '700'),
      t7h(340, 416, 'the ladder is run first because cubing is unforgiving: skip it and every verdict lands 10³⁰ times off', 11.5, f7H.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Reading the figure is reading the method. The left column stocks the three inputs. z is the occupancy census — 1 for a simple-cubic metal cell, 2 for body-centred, 4 for face-centred, and 4 formula units for the rock-salt cell (4 chloride ions on the face-centred array, 4 sodium ions in the octahedral holes, the 7.5 census) — and it is COUNTED from the structure, never guessed from a chemical formula. M comes from the periodic table. a comes from the X-ray ruler or, when the density is known instead, from the reverse walk the third chip promises. The centre fraction divides the mass of one cell by the volume of ONE AND THE SAME cell — that sameness is the definition of density, and losing it is the classic wreck. The right column runs the unit ladder once, so the cube lands in cubic centimetres, the unit density is quoted in. The derivation below assembles the same fraction from scratch, and it is worth watching how few moves it takes.' },
    { kind: 'derivation', title: 'The master formula, built from the cell', statement: 'One unit cell is far too light for any balance — but its mass can be written down from the occupancy census and the molar mass, and its volume from the edge. Density is simply the one divided by the other; the derivation assembles the ledger and carries the units honestly at every station.', steps: [
      { label: 'Weigh one cell on paper', explanation: 'A cell carries z occupants — atoms for a metal, formula units for an ionic salt. A mole of them weighs M grams and holds NA of them, so the cell’s mass is z shares of M spread over Avogadro’s number.', formula: '\\text{cell mass} = \\frac{z\\,M}{N_{A}}\\ \\text{g}' },
      { label: 'Volume from the edge', explanation: 'A cubic cell of edge a fills a cube, so its volume is the edge cubed — carried in cubic centimetres once the pm→cm ladder has run.', formula: 'V_{\\text{cell}} = a^{3}\\ \\text{cm}^{3}' },
      { label: 'Divide mass by volume', explanation: 'Density is mass over volume for the same object — here the same cell — so the single Avogadro factor sits in the mass and the fraction collapses to the master form.', formula: 'd = \\frac{\\text{cell mass}}{\\text{cell volume}} = \\frac{zM/N_{A}}{a^{3}} = \\frac{zM}{a^{3}N_{A}}' },
      { label: 'Carry the pm→cm bookkeeping', explanation: 'The edge is measured in picometres and the verdict is quoted in g cm⁻³, so the ladder must run BEFORE the cube; otherwise a³ inherits an error of 10³⁰ and every digit after it is theatre.', formula: 'a\\ (\\text{pm}) \\times 10^{-10} = a\\ (\\text{cm}) \\quad\\Longrightarrow\\quad a^{3}\\ \\text{in cm}^{3}' },
      { label: 'Read the engine backwards', explanation: 'Three unknowns and one law means three rearrangements: molar-mass recovery, edge back-computation, and an occupancy check — each served by its own examination register later in this lesson.', formula: 'M = \\frac{d\\,a^{3}N_{A}}{z}, \\qquad a = \\sqrt[3]{\\frac{zM}{d\\,N_{A}}}, \\qquad z = \\frac{d\\,a^{3}N_{A}}{M}' },
      { label: 'Audit the units', explanation: 'Grams over cubic centimetres is the definition of g cm⁻³; the formula returns exactly the unit the balance quotes, which is the final proof the bookkeeping is honest.', formula: 'd = \\frac{\\text{g}}{\\text{cm}^{3}} = \\text{g\\,cm}^{-3}' },
    ], result: 'd = zM/(a³NA) — cell mass z·M ÷ NA in grams over cell volume a³ in cm³, the pm→cm ladder run before cubing; reverse reads: M = d·a³·NA ÷ z, a = cube root of zM ÷ (d·NA), z = d·a³·NA ÷ M.' },
    { kind: 'callout', tone: 'insight', title: 'One law, four unknowns — the examination’s favourite engine', text: 'The master formula has four symbols and one equals sign, so any three inputs determine the fourth: density forward (d), molar mass in reverse (M), the edge back-computed (a), the occupancy checked (z). Examiners serve the same ledger in all four costumes, and a student who memorises only the forward costume forfeits three-quarters of the marks. The discipline that unlocks every direction is the same two-move ritual: convert the edge to centimetres before cubing, and multiply or divide by z only AFTER deciding what one cell carries. With those two habits fixed, this is not four formulas but one — and the same one the defect, doping and nanoscience lessons downstream will quietly reuse.' },
    { kind: 'heading', text: 'The Forward Walk: Density from the Cell' },
    { kind: 'para', text: 'The anchor register for the whole lesson is the salt already sitting in the chapter’s ledger: rock salt itself. Sodium chloride crystallizes with the chloride ions in a face-centred cubic array and the sodium ions slipped into every octahedral hole — the 6:6 structure the radius-ratio lesson won from the 0.525 window. Count the occupants: 4 chloride on the fcc lattice, 4 sodium in the holes, z = 4 formula units per cell. The edge is a = 564 pm, measured crystallographically; the molar mass is M = 58.44 g mol⁻¹. Three inputs, one law, and the walk is the worked register below: convert the edge, cube it, price the cell mass from z and M, divide. Nothing in the walk is new — every move is the 7.1 contribution census or the 7.2 arithmetic — but the verdict is a property the balance can check, which is what makes the census testable rather than merely tidy.' },
    { kind: 'example', title: 'The NaCl walk — density from a = 564 pm, z = 4, M = 58.44', steps: [
      'Read off the census: rock salt carries z = 4 formula units per cell — 4 Cl⁻ on the fcc array and 4 Na⁺ in the octahedral holes (the 7.5 count) — with a = 564 pm and M = 58.44 g mol⁻¹.',
      'Run the pm→cm ladder first: a = 564 pm = 564 × 10⁻¹⁰ cm = 5.64×10⁻⁸ cm — cubing before converting would wreck every digit that follows.',
      'Volume: a³ = (5.64×10⁻⁸)³ = 1.794×10⁻²² cm³ — the cell’s volume in the units density is quoted in.',
      'Mass: zM ÷ NA = (4 × 58.44) ÷ 6.022×10²³ = 233.76 ÷ 6.022×10²³ = 3.882×10⁻²² g — the balance-side of one cell.',
      'Divide: d = 3.882×10⁻²² g ÷ 1.794×10⁻²² cm³ — grams landing on cubic centimetres, no patching needed.',
      'Verdict: d = 2.165 g cm⁻³ on the register, bracketed by the measured 2.16–2.17 g cm⁻³ band — the crystal weighs out exactly as its cell arithmetic says.',
    ], answer: 'd = 2.165 g cm⁻³ — the forward walk from a = 564 pm, z = 4, M = 58.44 g mol⁻¹, bracketed by the measured band 2.16–2.17 g cm⁻³' },
    { kind: 'para', text: 'The verdict seats the lesson: d = 2.165 g cm⁻³, and a real crystal of rock salt on a real balance reads between 2.16 and 2.17 g cm⁻³ — the arithmetic brackets the measurement, which is the strongest agreement the census can earn. The figure below draws the walk as four stations; note where the discipline lives. Station 1 is the unit ladder, and it comes FIRST because cubing is unforgiving: an edge carried as 564 instead of 5.64×10⁻⁸ cm poisons a³ by a factor of 10³⁰. Station 3 assembles the cell mass from the occupancy — 4 formula units × 58.44 g mol⁻¹ ÷ 6.022×10²³ — and it is the step where the 7.1 counting finally touches the balance. Station 4 divides mass by volume and the units land as g cm⁻³ with nothing patched at the end. One more cross-check, borrowed from the defect lesson: dividing the verdict by the molar mass and multiplying by NA prices 2.23×10²² ion pairs per cubic centimetre — the very census the 7.3 defect arithmetic stood on.' },
    { kind: 'figure', caption: 'the NaCl walk to 2.165: four numbered stations — 564 pm to 5.64×10⁻⁸ cm, a³ = 1.794×10⁻²² cm³, cell mass 3.882×10⁻²² g from z = 4 and M = 58.44, then the division — with the measured band 2.16–2.17 g cm⁻³ bracketing the verdict.', svg: fphys7H(680, 410, 'The sodium chloride density walk drawn as four numbered stations from edge conversion to the density verdict', [
      t7h(340, 24, 'the NaCl walk — 564 pm, z = 4, M = 58.44 → the density', 15, f7H.ink, 'middle', '700'),
      b7h(36, 56, 296, 86, f7H.white, f7H.sep, 8),
      c7h(58, 78, 11, f7H.panel, f7H.teal, 2),
      t7h(58, 82.5, '1', 12, f7H.ink, 'middle', '700'),
      t7h(80, 82, 'edge → centimetres', 12.5, f7H.tealInk, 'start', '700'),
      t7h(56, 106, 'a = 564 pm = 5.64×10⁻⁸ cm', 12.5, f7H.ink, 'start', '700'),
      t7h(56, 126, '1 pm = 10⁻¹⁰ cm — the ladder first, always', 11.5, f7H.amber, 'start'),
      b7h(348, 56, 296, 86, f7H.white, f7H.sep, 8),
      c7h(370, 78, 11, f7H.panel, f7H.teal, 2),
      t7h(370, 82.5, '2', 12, f7H.ink, 'middle', '700'),
      t7h(392, 82, 'cube the edge — cell volume', 12.5, f7H.tealInk, 'start', '700'),
      t7h(368, 106, 'a³ = (5.64×10⁻⁸)³ = 1.794×10⁻²² cm³', 12.5, f7H.ink, 'start', '700'),
      t7h(368, 126, 'the volume must carry cm³ units', 11.5, f7H.amber, 'start'),
      b7h(36, 168, 296, 86, f7H.white, f7H.sep, 8),
      c7h(58, 190, 11, f7H.panel, f7H.teal, 2),
      t7h(58, 194.5, '3', 12, f7H.ink, 'middle', '700'),
      t7h(80, 194, 'mass of one cell: z × M ÷ NA', 12.5, f7H.tealInk, 'start', '700'),
      t7h(56, 218, '233.76 ÷ 6.022×10²³ = 3.882×10⁻²² g', 12.5, f7H.ink, 'start', '700'),
      t7h(56, 238, 'z = 4 formula units per rock-salt cell', 11.5, f7H.amber, 'start'),
      b7h(348, 168, 296, 86, f7H.white, f7H.sep, 8),
      c7h(370, 190, 11, f7H.panel, f7H.teal, 2),
      t7h(370, 194.5, '4', 12, f7H.ink, 'middle', '700'),
      t7h(392, 194, 'divide mass by volume', 12.5, f7H.tealInk, 'start', '700'),
      t7h(368, 218, 'd = cell mass ÷ cell volume', 12.5, f7H.ink, 'start', '700'),
      t7h(368, 238, 'grams landing on cubic centimetres', 11.5, f7H.amber, 'start'),
      a7h(334, 99, 346, 99, f7H.mid, 2),
      a7h(184, 144, 184, 166, f7H.mid, 2),
      a7h(496, 144, 496, 166, f7H.mid, 2),
      a7h(334, 211, 346, 211, f7H.mid, 2),
      b7h(60, 282, 560, 56, f7H.panel, f7H.teal, 8),
      t7h(340, 306, 'verdict: d = 2.165 g cm⁻³', 15, f7H.ink, 'middle', '700'),
      t7h(340, 326, 'the measured density of rock salt, 2.16–2.17 g cm⁻³, brackets the walk', 11.5, f7H.tealInk, 'middle'),
      t7h(340, 366, 'the same walk served OpenStax’s metals: alpha-Po 9.16 (sc), Ca 1.53 (fcc), Ag 10.5 (fcc)', 12, f7H.ink, 'middle'),
      t7h(340, 388, 'only z and a change — the ledger never does', 11.5, f7H.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The metals walk the same road with different z, and the published registers are worth quoting because they are this lesson in its book costume. OpenStax’s Example 10.14 takes alpha-polonium: simple cubic, a = 336 pm, z = 1; the cell mass works out to 3.47×10⁻²² g, the volume to 3.79×10⁻²³ cm³, and the density to 9.16 g cm⁻³ — with the pm→cm conversion note printed in the book itself. Example 10.15 takes calcium: face-centred, a = 558.8 pm, z = 4; cell mass 2.662×10⁻²² g, volume 1.745×10⁻²² cm³, density 1.53 g cm⁻³. Silver’s check-your-learning runs the fcc cell at a = 409 pm and lands at 10.5 g cm⁻³. And the falsification register that closed the 7.2 lesson — nickel would read 2.23 g cm⁻³ IF it were simple cubic, against a measured 8.90, so it is not — is this very formula used as a lie detector. The table below stacks the chapter’s worked registers in one grid.' },
    { kind: 'table', caption: 'the chapter’s worked-density census: the ionic anchor (NaCl), the three molar-mass recoveries (Nb, Al, Au) and the two edge back-computations (Ca, Ag) — every verdict inside rounding of its register', head: ['substance', 'structure', 'a (pm)', 'z per cell', 'the inputs', 'the verdict'], rows: [
      ['NaCl', 'rock salt, 6:6', '564', '4 formula units', 'M = 58.44 g mol⁻¹', 'd = 2.165 g cm⁻³'],
      ['Nb', 'bcc', '330', '2 atoms', 'd = 8.55 g cm⁻³', 'M = 92.5 (register ~93, true 92.91)'],
      ['Al', 'fcc (ccp)', '405', '4 atoms', 'd = 2.72 g cm⁻³', 'M = 27.2 (true 26.98)'],
      ['Au', 'fcc (ccp)', '407', '4 atoms', 'd = 19.3 g cm⁻³', 'M = 195.9 (register 197.0)'],
      ['Ca', 'fcc (ccp)', 'back-computed', '4 atoms', 'd = 1.53 g cm⁻³, M = 40.078', 'a ≈ 558.6 pm (register 558.8)'],
      ['Ag', 'fcc (ccp)', 'back-computed', '4 atoms', 'd = 10.5 g cm⁻³, M = 107.868', 'a ≈ 409.5 pm (register 409)'],
    ] },
    { kind: 'para', text: 'Read the table by its z column and it teaches the lesson’s quiet moral: the formula is one, but the census is local. The three cubic metal cells carry z = 1, 2 and 4 — counted from the corner (1/8), face (1/2) and body (1) shares of the 7.1 grammar — while rock salt carries 4 formula units because the fcc anion array plus the octahedral-hole cations happen to seat four Na⁺Cl⁻ pairs per cell. Nickel’s falsification (2.23 against 8.90) shows what happens when z is guessed instead of counted: the wrong z is off by a factor of 4, and the density verdict misses the truth by the same factor — that is the whole detection mechanism. No examination can catch a student who carries the wrong z with confident consistency; only the measured density can. The census is checked against the balance, or it is not checked at all.' },
    { kind: 'callout', tone: 'warn', title: 'The three classic slips of the forward walk', text: 'Slip one: cubing before converting. An edge of 564 pm cubed as “564³” carries units of pm³, and the verdict that falls out is smaller than the truth by 10³⁰ — the single most expensive omission in the chapter. Slip two: guessing z. Rock salt is NOT z = 2 because its formula holds two ions; it is z = 4 because four formula units occupy one cell. Niobium is not z = 8 because bcc shows eight corners; it is z = 2 after the 1/8 shares are taken. Slip three: abandoning the units midway — the verdict must emerge as grams over cubic centimetres with nothing patched at the end; if the units do not come out as g cm⁻³, an earlier station is wrong and the walk must be re-run, not the unit “fixed”. Three slips, one cure: ladder first, census counted, units carried.' },
    { kind: 'heading', text: 'The Reverse Walk: Molar Mass from the Cell' },
    { kind: 'para', text: 'Turn the formula around and it becomes an identification engine. Solve $d = \\frac{zM}{a^{3}N_{A}}$ for the molar mass: $M = \\frac{d\\,a^{3}N_{A}}{z}$. Every symbol on the right is measurable without knowing the metal’s name — the density from the balance, the edge from X-ray diffraction, z from the structure the same diffraction photographs reveal. A mole of cells weighs d × a³ × NA grams (the balance-side scaled to Avogadro’s census), and one cell carries z atoms, so the quotient is the atomic mass. This is not a classroom trick; it is close to how the first crystallographers actually cross-checked atomic masses against crystal densities, and it remains the standard “unknown metal” register on examinations: a density, an edge, a structure type, and the question “which metal is this?”. The next three registers run the engine on three metals the chapter has already met — one body-centred, two close-packed — and each verdict lands within rounding of the periodic table.' },
    { kind: 'para', text: 'Niobium first, the body-centred case. Inputs: a = 330 pm, d = 8.55 g cm⁻³, and z = 2 because the bcc census counts 8 × 1/8 from the corners plus 1 wholly inside. The walk: a = 3.30×10⁻⁸ cm, so a³ = 3.594×10⁻²³ cm³; the cell mass is d × a³ = 8.55 × 3.594×10⁻²³ = 3.07×10⁻²² g; a mole of cells weighs 3.07×10⁻²² × 6.022×10²³ = 185.0 g; and since one cell carries 2 atoms, M = 185.0 ÷ 2 = 92.5 g mol⁻¹. The periodic table reads 92.91 for niobium and the school register rounds to ~93 — the walk’s 92.5 sits inside a rounding hair of both. That closing comparison is the honest-rounding habit in action: three-digit inputs (330 pm, 8.55) cannot manufacture a fourth digit of truth, so the verdict is quoted at the precision the inputs earned and the identification is accepted, not “corrected”.' },
    { kind: 'figure', caption: 'the reverse-M walk as bars on one scale: Nb 92.5 (bcc, z = 2), Al 27.2 (fcc, z = 4) and Au 195.9 (fcc, z = 4) — each recovered from nothing but a density, an edge and a counted occupancy, each inside rounding of its periodic-table value.', svg: fphys7H(680, 400, 'Reverse walk bar chart recovering molar masses of niobium, aluminium and gold from densities and cell edges', [
      t7h(340, 24, 'the reverse walk — M = d × a³ × NA ÷ z, three metals', 15, f7H.ink, 'middle', '700'),
      t7h(340, 46, 'density and edge measured, molar mass recovered — the identification engine', 12, f7H.tealInk, 'middle', '700'),
      t7h(30, 70, 'Nb · bcc · a = 330 pm · d = 8.55', 11.5, f7H.ink, 'start', '700'),
      b7h(150, 74, 171, 24, f7H.teal, f7H.tealInk, 4),
      t7h(330, 91, 'M = 92.5 g mol⁻¹', 12.5, f7H.tealInk, 'start', '700'),
      t7h(150, 114, 'register ~93 · true 92.91 — the honest rounding read', 11, f7H.amber, 'start'),
      t7h(30, 140, 'Al · fcc · a = 405 pm · d = 2.72', 11.5, f7H.ink, 'start', '700'),
      b7h(150, 144, 50, 24, f7H.mid, f7H.tealInk, 4),
      t7h(210, 161, 'M = 27.2 g mol⁻¹', 12.5, f7H.tealInk, 'start', '700'),
      t7h(150, 184, 'true 26.98 — inside 1% with three-digit inputs', 11, f7H.amber, 'start'),
      t7h(30, 210, 'Au · fcc · a = 407 pm · d = 19.3', 11.5, f7H.ink, 'start', '700'),
      b7h(150, 214, 362, 24, f7H.amber, f7H.orange, 4),
      t7h(522, 231, 'M = 195.9 g mol⁻¹', 12.5, f7H.orange, 'start', '700'),
      t7h(150, 254, 'register 197.0 — the 0.55% gap is the rounding of the three-digit inputs', 11, f7H.amber, 'start'),
      b7h(40, 292, 600, 66, f7H.panel, f7H.teal, 8),
      t7h(340, 316, 'Nb 92.5 (bcc, z = 2) · Al 27.2 (fcc, z = 4) · Au 195.9 (fcc, z = 4)', 13, f7H.ink, 'middle', '700'),
      t7h(340, 340, 'one law in reverse: the cell’s geometry and the balance agree on the periodic table', 12, f7H.tealInk, 'middle'),
      t7h(340, 374, 'bar lengths share one scale (1.85 px per g mol⁻¹) — gold runs the frame, aluminium barely leaves the gate', 11.5, f7H.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Aluminium runs the close-packed case: fcc (ccp), a = 405 pm, d = 2.72 g cm⁻³, z = 4 (8 × 1/8 plus 6 × 1/2). The walk: a³ = (4.05×10⁻⁸)³ = 6.643×10⁻²³ cm³; cell mass = 2.72 × 6.643×10⁻²³ = 1.807×10⁻²² g; a mole of cells = 1.807×10⁻²² × 6.022×10²³ = 108.8 g; M = 108.8 ÷ 4 = 27.2 g mol⁻¹. The periodic table reads 26.98 — a gap of 0.8%, larger than niobium’s, and instructive because of WHERE it lives: an edge quoted to three digits (405 pm) carries a rounding of up to 0.05%, and cubing triples it, while the density 2.72 adds its own three-digit slack. The bars in the figure above make the three verdicts comparable at a glance — gold’s bar runs the width of the frame, niobium’s reaches half, aluminium’s barely leaves the gate — one scale, three metals, one law.' },
    { kind: 'para', text: 'Gold closes the trio and stresses the honesty note hardest. Inputs: fcc, a = 407 pm, d = 19.3 g cm⁻³, z = 4. The walk: a³ = (4.07×10⁻⁸)³ = 6.742×10⁻²³ cm³; cell mass = 19.3 × 6.742×10⁻²³ = 1.301×10⁻²¹ g; a mole of cells = 1.301×10⁻²¹ × 6.022×10²³ = 783.6 g; M = 783.6 ÷ 4 = 195.9 g mol⁻¹. The register reads 197.0 — the walk is 0.55% light. The temptation is to “fix” the verdict toward the table value; the discipline is to locate the gap instead: d = 19.3 is quoted to three significant figures (its next digit alone can move the verdict by roughly 0.3%), and the edge 407 pm rounds in the same band. Quote 195.9, name gold, and record the residual as rounding — the identification was never in doubt at half a per cent. Three walks, three verdicts inside one per cent: the reverse engine works.' },
    { kind: 'callout', tone: 'historical', title: 'From a hypothesis about gases to the X-ray ruler', text: 'The ledger this lesson walks rests on two centuries of scaffolding. Avogadro’s 1811 hypothesis — equal volumes of gas hold equal numbers of molecules — made the very idea of a fixed Avogadro number thinkable, and Cannizzaro’s campaign after the 1860 Karlsruhe Congress used it to sort the atomic masses into the modern periodic table. But the unit cell itself stayed invisible until 1912, when von Laue’s X-rays diffracted through a copper sulphate crystal, and the Braggs — father and son, Nobel Prize 1915 — turned the diffraction pattern into a ruler for a. Once the edge could be MEASURED, the density formula ran in every direction, and crystal-density arithmetic became one of the classic routes to measuring Avogadro’s number itself. Every verdict in this lesson — 92.5, 27.2, 195.9 — is that history compressed into one division.' },
    { kind: 'heading', text: 'Counting Cells: the Census of a Weighed Sample' },
    { kind: 'para', text: 'One more direction remains, and it is the one students underestimate: from the balance to the CELLS. Given any weighed sample of a known crystal, the census of its unit cells is three moves down the mole ladder — the funnel the figure below draws for 1.00 g of sodium chloride. Divide by the molar mass: 1.00 ÷ 58.44 = 1.711×10⁻² mol. Multiply by Avogadro’s number: 1.711×10⁻² × 6.022×10²³ = 1.03×10²² formula units, each a Na⁺Cl⁻ pair. Then divide by the occupancy, because the rock-salt cell carries four formula units, not one: 1.03×10²² ÷ 4 = 2.58×10²¹ unit cells. That last division is the step most often skipped, and it is exactly the move the nickel falsification warns about in reverse: the cell’s occupancy decides what “per cell” means, whether the occupant is an atom (z = 1, 2 or 4) or a formula unit (z = 4 here).' },
    { kind: 'figure', caption: 'the unit-cell census of 1.00 g of NaCl: ÷ 58.44 → 1.711×10⁻² mol, × 6.022×10²³ → 1.03×10²² formula units, ÷ 4 per rock-salt cell → 2.58×10²¹ unit cells, with the four-formula-units-per-cell geometry drawn at the right.', svg: fphys7H(680, 400, 'Census funnel from one gram of sodium chloride down to unit cells with a drawn rock salt cube panel', [
      t7h(340, 24, 'the census of 1.00 g of NaCl — from the balance to the cells', 15, f7H.ink, 'middle', '700'),
      b7h(60, 52, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 74, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 78.5, '1', 12, f7H.ink, 'middle', '700'),
      t7h(104, 70, 'weigh: 1.00 g of NaCl', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 90, 'the balance side of the ledger', 11, f7H.amber, 'start'),
      a7h(230, 108, 230, 122, f7H.teal, 2),
      b7h(60, 124, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 146, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 150.5, '2', 12, f7H.ink, 'middle', '700'),
      t7h(104, 142, '÷ 58.44 g mol⁻¹ → 1.711×10⁻² mol', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 162, 'the mole ladder, run downward', 11, f7H.amber, 'start'),
      a7h(230, 180, 230, 194, f7H.teal, 2),
      b7h(60, 196, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 218, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 222.5, '3', 12, f7H.ink, 'middle', '700'),
      t7h(104, 214, '× 6.022×10²³ → 1.03×10²² formula units', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 234, 'Avogadro’s exchange rate', 11, f7H.amber, 'start'),
      a7h(230, 252, 230, 266, f7H.teal, 2),
      b7h(60, 268, 340, 54, f7H.white, f7H.sep, 8),
      c7h(82, 290, 11, f7H.panel, f7H.teal, 2),
      t7h(82, 294.5, '4', 12, f7H.ink, 'middle', '700'),
      t7h(104, 286, '÷ 4 per cell → 2.58×10²¹ unit cells', 12.5, f7H.ink, 'start', '700'),
      t7h(104, 306, 'the rock-salt cell carries 4 formula units', 11, f7H.amber, 'start'),
      b7h(430, 52, 220, 270, f7H.panel, f7H.teal, 8),
      t7h(540, 76, 'one rock-salt cell', 12.5, f7H.tealInk, 'middle', '700'),
      b7h(492, 88, 90, 90, f7H.panel2, f7H.tealInk, 2),
      l7h(468, 110, 492, 88, f7H.tealInk, 1.6),
      l7h(558, 110, 582, 88, f7H.tealInk, 1.6),
      l7h(468, 200, 492, 178, f7H.tealInk, 1.6),
      l7h(558, 200, 582, 178, f7H.tealInk, 1.6),
      b7h(468, 110, 90, 90, f7H.white, f7H.tealInk, 2),
      d7h(478, 120, f7H.orange),
      d7h(548, 120, f7H.orange),
      d7h(478, 190, f7H.orange),
      d7h(548, 190, f7H.orange),
      d7h(513, 155, f7H.teal),
      t7h(540, 226, '4 Na⁺Cl⁻ pairs sit in it', 11.5, f7H.ink, 'middle'),
      t7h(540, 246, 'so cells = pairs ÷ 4', 11.5, f7H.tealInk, 'middle', '700'),
      t7h(540, 270, 'and pairs = mass ÷ M × NA', 11.5, f7H.ink, 'middle'),
      t7h(540, 290, 'the whole census in two divisions', 11.5, f7H.amber, 'middle'),
      b7h(60, 344, 590, 40, f7H.panel2, f7H.amber, 8),
      t7h(355, 369, '1.00 g of NaCl = 1.03×10²² formula units = 2.58×10²¹ unit cells', 13, f7H.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The census scales honestly in both directions, which is why it powers the whole chapter. Per cubic centimetre: the verdict d = 2.165 g cm⁻³ says 1 cm³ of rock salt carries 2.165 ÷ 58.44 × 6.022×10²³ = 2.23×10²² ion pairs — the exact census the defect lesson (7.3) stood on when it priced 2.23×10¹⁷ cation vacancies per cm³ at a 10⁻⁵ vacancy fraction, and 2.2×10⁷ Schottky pairs at one-in-10¹⁵. Per gram: the 2.58×10²¹ cells of the funnel above. Per doping level: the semiconductor lesson ahead (7.4) runs the identical engine on silicon — 2.33 g cm⁻³ ÷ 28.09 g mol⁻¹ × 6.022×10²³ = 5.0×10²² atoms per cm³ — and every donor concentration in that lesson is a fraction OF this base. The density formula is quietly the chapter’s unit converter: grams to cells, cells to atoms, atoms to vacancies, vacancies to properties. And the census is per MASS, not per crystal: crush the sample, powder it, dissolve it — the count does not blink, because it tracks amount of substance, not shape. That invariance is what makes the census usable; when an examination quotes “a 1.00 g sample”, the funnel — ÷ M, × NA, ÷ z — is already the answer’s skeleton, and every extra fact (a doping fraction, a vacancy rate) is one multiplication on top.' },
    { kind: 'heading', text: 'The Edge Back-Computation' },
    { kind: 'para', text: 'The third direction answers the examination’s most elegant question: what if the X-ray measurement is missing? Solve the master law for the edge: $a = \\sqrt[3]{\\frac{zM}{d\\,N_{A}}}$ — the numerator assembled from the occupancy and the periodic table, the denominator from the balance alone. The physical picture is worth pausing on: zM ÷ NA is the mass of one cell computed on paper; dividing by the density converts that mass into a volume, the same divide the balance would perform; and the cube root converts the cubic volume back into the edge that generated it. Every input except the crystallographic one is an ordinary laboratory property — and the crystallographic one is exactly what falls out. The chapter’s own registers make the classic pair: calcium and silver, both face-centred, both with densities already on the table, both edges recovered to within a rounding hair of the X-ray values the 7.2 lesson pinned.' },
    { kind: 'para', text: 'Calcium’s walk, station by station — the solution figure in the exercise set below draws the same ledger. Inputs: fcc (ccp), z = 4, M = 40.078 g mol⁻¹, d = 1.53 g cm⁻³ — the very register OpenStax’s Example 10.15 built forward. Assemble the numerator: zM = 4 × 40.078 = 160.312. Build the denominator: d × NA = 1.53 × 6.022×10²³ = 9.214×10²³. Divide: a³ = 160.312 ÷ 9.214×10²³ = 1.740×10⁻²² cm³. Cube root: a ≈ 558.6 pm. The OpenStax forward register reads a = 558.8 pm — agreement inside 0.1%, the gap being nothing but the rounding of d = 1.53, whose next digit moves the verdict by a few tenths of a picometre on its own. Then close the loop with the 7.2 geometry: the fcc contact relation r = a ÷ 2√2 applied to the forward edge returns r ≈ 197.6 pm — the exact radius the 7.2 lesson pinned. Density, edge and radius: three censuses, one consistent crystal.' },
    { kind: 'para', text: 'Silver’s walk is the companion read. Inputs: fcc, z = 4, M = 107.868 g mol⁻¹, d = 10.5 g cm⁻³ — the density OpenStax’s check-your-learning handed over. Assemble: zM = 4 × 107.868 = 431.472. Denominator: 10.5 × 6.022×10²³ = 6.323×10²⁴. Divide: a³ = 6.823×10⁻²³ cm³. Cube root: a ≈ 409.5 pm, against the 7.2 register a = 409 pm — the same crystal seen from the balance side and the X-ray side, agreeing within the rounding the three-digit density allows. Feed the verdict into the contact relation and r = a ÷ 2√2 returns about 145 pm, the read the 7.2 lesson pinned as 144.6 pm from the forward edge. The examination pattern is exactly this pair: a density and a structure on the question paper, an identity and an edge on the answer sheet — and the guard rails are the ones this lesson has drilled all along: ladder before cube, z counted not guessed, verdicts quoted at the precision the inputs earned.' },
    { kind: 'callout', tone: 'warn', title: 'Cube-root slips: the reverse walk’s own traps', text: 'The back-computation fails in characteristic ways, and each failure has a signature. Slip one: forgetting z in the numerator — cube-rooting M ÷ (d × NA) instead of zM ÷ (d × NA) returns an edge short by the cube root of 4, about 37% for a face-centred crystal, a discrepancy no rounding can excuse. Slip two: mishandling the units at the root — a³ computed from zM ÷ (d × NA) lands in cm³, so the cube root is a length in centimetres; multiplying by 10¹⁰ converts to picometres AFTER the root, never before. Slip three: quoting the verdict beyond its inputs — three-digit densities cannot license four-digit edges; 558.6 pm is a register verdict, not a promise about the fifth decimal. Check every back-computation by running it forward: an edge that refuses to reproduce the given density within rounding is announcing a slip.' },
    { kind: 'heading', text: 'The Ledger Sealed' },
    { kind: 'para', text: 'Seal the ledger by walking it once in every direction, because the formula only becomes an instrument when all four roads are open. Forward: density from the cell — 2.165 for rock salt, 9.16 for alpha-polonium, 1.53 for calcium. Reverse: molar mass from the cell — 92.5 for niobium, 27.2 for aluminium, 195.9 for gold, each inside rounding of the periodic table. Back-computation: the edge from the balance — 558.6 pm for calcium, 409.5 pm for silver, each against its X-ray register. Census: cells from the balance — 2.58×10²¹ in a gram of rock salt, 1.03×10²² formula units beneath them. The habits that make it all hold are three, and they are short: run the pm→cm ladder before cubing; count z from the structure, never from the formula; quote verdicts at the precision the inputs earned. The next lesson shrinks this same cube arithmetic to the nanoscale, where a 1 nm crystal owns so little volume that surface atoms crowd out bulk ones — and the surface-to-volume census, 6 ÷ L per centimetre of edge, is this lesson’s geometry wearing a smaller ruler. The balance, meanwhile, stays on the bench: it was never measuring the crystal, only agreeing with it.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In the master formula d = zM/(a³NA), the symbol z counts —',
        options: ['the number of atoms (or formula units) packed into ONE unit cell — counted from the structure, never guessed', 'the number of unit cells contained in one gram of the crystal', 'the coordination number of the lattice — 6, 8 or 12', 'the charge carried by the ions in the formula unit'],
        answer: 0,
        explain: 'z is the occupancy census of one cell: 1 for simple cubic, 2 for bcc, 4 for fcc (ccp), and 4 formula units for rock salt (option A). Option B confuses z with the cell census of a weighed sample (the 2.58×10²¹ walk); option C is the coordination number, a different census entirely; option D is the ionic charge, which sits inside M through the formula mass. Getting z wrong wrecks every direction of the ledger, which is exactly why the nickel simple-cubic falsification (2.23 against 8.90) works at all.' },
      { q: 'A unit-cell edge is quoted as a = 405 pm. Before it can be cubed in a density walk, it must be rewritten as —',
        options: ['405 × 10⁻⁷ cm', '4.05 × 10⁻⁷ cm', '4.05 × 10⁻⁸ cm — 1 pm = 10⁻¹⁰ cm, so 405 pm = 405 × 10⁻¹⁰ cm', '4.05 × 10⁻¹⁰ cm'],
        answer: 2,
        explain: 'The pm→cm ladder is the first station of every walk: 1 pm = 10⁻¹⁰ cm, so 405 pm = 405 × 10⁻¹⁰ = 4.05 × 10⁻⁸ cm (option C). Option A drops two powers of ten; option B keeps only one; option D treats picometres as if they were femtometres. Skip the ladder and a³ carries the error cubed — a factor of 10³⁰ in the worst slip — which is why OpenStax annotates its own Example 10.15 with the conversion note printed beside the cube.' },
      { q: 'A metal crystallizes in a body-centred cubic lattice. The z to carry into the density walk is —',
        options: ['2 — 8 corner atoms each shared by 8 cells, plus 1 body-centre atom wholly inside', '4 — as in every cubic metal cell', '8 — one per corner, all counted whole', '1 — only the body-centre atom belongs to the cell'],
        answer: 0,
        explain: 'The 7.1 contribution census: bcc carries 8 × 1/8 = 1 atom from the corners plus the body-centre atom, for z = 2 (option A). Option C counts corner atoms without their 1/8 shares; option D ignores the corners; option B is the fcc census (8 × 1/8 + 6 × 1/2 = 4). Since z feeds the ledger as a multiplier, an occupancy slip moves the recovered molar mass by a whole factor — the difference between niobium at 92.5 and a nonsense 46.25 or 185.' },
      { q: 'Niobium is bcc with a = 330 pm and d = 8.55 g cm⁻³. The reverse walk M = d × a³ × NA ÷ z lands at —',
        options: ['92.5 g mol⁻¹ — against the register’s ~93 and niobium’s true 92.91, an honest rounding read', '185 g mol⁻¹ — the cell census forgotten, z never divided out', '46.25 g mol⁻¹ — z applied twice', '2.165 g mol⁻¹ — the NaCl verdict carried into the wrong register'],
        answer: 0,
        explain: 'a = 3.30×10⁻⁸ cm, a³ = 3.594×10⁻²³ cm³; d × a³ = 3.07×10⁻²² g per cell; × 6.022×10²³ = 185.0 g per mole of cells; ÷ z = 2 → 92.5 (option A), inside rounding of the true 92.91. Option B stops one division early — 185 is the mass of a mole of CELLS, not of a mole of atoms; option C divides by 4 as if niobium were face-centred; option D quotes the rock-salt density verdict as a molar mass. The register quotes ~93; both readings carry the same physics.' },
      { q: 'A 1.00 g sample of NaCl (M = 58.44 g mol⁻¹, rock-salt structure) is crushed from a single crystal to powder. Its census of unit cells is —',
        options: ['1.03×10²² — the formula units themselves', '2.58×10²¹ — the formula units ÷ 4, one rock-salt cell per four Na⁺Cl⁻ pairs', '6.022×10²³ — a full mole of cells, whatever the mass', '2.23×10²² — the per-cm³ census, quoted per gram'],
        answer: 1,
        explain: 'The funnel runs ÷ M, × NA, ÷ z: 1.00 ÷ 58.44 = 1.711×10⁻² mol; × 6.022×10²³ = 1.03×10²² formula units; ÷ 4 = 2.58×10²¹ unit cells (option B). Option A stops at the pairs and forgets that each rock-salt cell carries four; option C is Avogadro’s number itself, a per-mole census, not a per-gram one; option D quotes the per-cubic-centimetre pair census (2.165 ÷ 58.44 × 6.022×10²³) against a gram sample. Crushing changes nothing: the census is per mass, not per crystal.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Rock salt (NaCl) crystallizes in the rock-salt structure with cell edge a = 564 pm, z = 4 formula units per cell and M = 58.44 g mol⁻¹. Walk the master formula forward and compute the density of NaCl in g cm⁻³.',
          solution: ['Convert the edge first: 1 pm = 10⁻¹⁰ cm, so a = 564 pm = 5.64×10⁻⁸ cm — the pm→cm ladder before anything is cubed.', 'Cube for the cell volume: a³ = (5.64×10⁻⁸)³ = 1.794×10⁻²² cm³.', 'Price the cell mass from the census: zM ÷ NA = (4 × 58.44) ÷ 6.022×10²³ = 233.76 ÷ 6.022×10²³ = 3.882×10⁻²² g.', 'Divide mass by volume: d = 3.882×10⁻²² g ÷ 1.794×10⁻²² cm³ — grams landing on cubic centimetres, the units already honest.', 'Seat the verdict on the register: d = 2.165 g cm⁻³, with the measured density of rock salt, 2.16–2.17 g cm⁻³, bracketing the walk.'],
          answer: 'd = 2.165 g cm⁻³ (register verdict; the measured band 2.16–2.17 g cm⁻³ brackets it)' },
        { q: 'Using the same NaCl register (M = 58.44 g mol⁻¹, z = 4 formula units per rock-salt cell), count the formula units and the unit cells in a 1.00 g sample, and cross-check the count through the density.',
          solution: ['Convert mass to moles: 1.00 ÷ 58.44 = 1.711×10⁻² mol of NaCl.', 'Exchange moles for formula units: 1.711×10⁻² × 6.022×10²³ = 1.03×10²² Na⁺Cl⁻ pairs.', 'Divide by the occupancy: each rock-salt cell carries z = 4 formula units, so the cells number 1.03×10²² ÷ 4 = 2.58×10²¹.', 'Cross-check by density: 1.00 g occupies 1.00 ÷ 2.165 = 0.462 cm³, and the per-cm³ census (2.165 ÷ 58.44 × 6.022×10²³ ÷ 4 ≈ 5.58×10²¹ cells per cm³) × 0.462 cm³ returns 2.58×10²¹ — the two routes agree.', 'State the invariance: crushing the crystal changes nothing — the census is per mass, not per crystal shape.'],
          answer: '1.03×10²² formula units and 2.58×10²¹ unit cells in 1.00 g of NaCl, confirmed through the density route' },
      ] },
      { level: 'L3', questions: [
        { q: 'Aluminium crystallizes in the fcc (ccp) structure with cell edge a = 405 pm and density d = 2.72 g cm⁻³. Run the reverse walk to recover the molar mass of aluminium and compare it honestly with the periodic table.',
          solution: ['Edge to centimetres first: a = 405 pm = 4.05×10⁻⁸ cm, so a³ = 6.643×10⁻²³ cm³.', 'Cell mass from the balance: d × a³ = 2.72 × 6.643×10⁻²³ = 1.807×10⁻²² g — one cell weighed without weighing it.', 'Scale to a mole of cells: 1.807×10⁻²² × 6.022×10²³ = 108.8 g — the mass of 4 Avogadro aluminium atoms.', 'Divide out the occupancy: M = 108.8 ÷ 4 (fcc, z = 4) = 27.2 g mol⁻¹.', 'Compare honestly: the periodic table reads 26.98 — the 0.8% gap is the rounding of the three-digit inputs d = 2.72 and a = 405, not new physics, so the identification stands at the precision earned.'],
          answer: 'M = 27.2 g mol⁻¹ against the true 26.98 g mol⁻¹ — aluminium confirmed, the gap being input rounding' },
        { q: 'Silver is fcc with z = 4, M = 107.868 g mol⁻¹ and a measured density of 10.5 g cm⁻³. Back-compute the unit-cell edge and check it against the 7.2 register (a = 409 pm, r = 144.6 pm).',
          solution: ['Assemble the back-computation: a = cube root of zM ÷ (d × NA) = cube root of (4 × 107.868) ÷ (10.5 × 6.022×10²³).', 'Work the ledger: zM = 431.472, and d × NA = 10.5 × 6.022×10²³ = 6.323×10²⁴.', 'Divide: a³ = 6.823×10⁻²³ cm³ — the cell volume implied by the balance and the periodic table.', 'Take the cube root: a ≈ 409.5 pm — the register verdict, inside rounding of the forward read.', 'Check against the 7.2 register: the forward edge a = 409 pm gives r = a ÷ 2√2 = 144.6 pm, and feeding the back-computed 409.5 pm into the same relation returns ≈ 145 pm — same lattice, same story, the residue being the three-digit density.'],
          answer: 'a ≈ 409.5 pm (register 409 pm; r = 144.6 pm from the forward edge) — the density route and the crystallographic route agree',
          figures: [{ caption: 'the silver edge back-computation: 431.472 ÷ 6.323×10²⁴ → a³ = 6.823×10⁻²³ cm³ → cube root → a ≈ 409.5 pm, checked against the forward register a = 409 pm and r = 144.6 pm.', svg: fphys7H(640, 330, 'Silver edge back-computation walk from the inputs through the cube of the edge to the verdict chip', [
            t7h(320, 24, 'the edge back-computation — silver, the walk to 409.5 pm', 14.5, f7H.ink, 'middle', '700'),
            b7h(40, 44, 560, 40, f7H.panel, f7H.sep, 8),
            t7h(320, 69, 'inputs: Ag fcc (ccp) · z = 4 · M = 107.868 g mol⁻¹ · d = 10.5 g cm⁻³', 12.5, f7H.ink, 'middle', '700'),
            a7h(320, 90, 320, 102, f7H.teal, 2),
            b7h(40, 104, 560, 92, f7H.white, f7H.sep, 8),
            t7h(320, 128, 'a³ = z × M ÷ (d × NA) = 431.472 ÷ 6.323×10²⁴', 13, f7H.ink, 'middle', '700'),
            t7h(320, 152, '= 6.823×10⁻²³ cm³', 13, f7H.tealInk, 'middle', '700'),
            t7h(320, 176, 'the cell volume implied by the balance — no X-ray ruler needed', 11, f7H.amber, 'middle'),
            a7h(320, 202, 320, 214, f7H.teal, 2),
            b7h(40, 216, 560, 44, f7H.white, f7H.sep, 8),
            t7h(320, 243, 'cube root → a ≈ 409.5 pm — the register verdict', 13.5, f7H.tealInk, 'middle', '700'),
            b7h(40, 272, 560, 40, f7H.panel, f7H.teal, 8),
            t7h(320, 290, 'forward register: a = 409 pm, r = 144.6 pm (the 7.2 read)', 11.5, f7H.ink, 'middle'),
            t7h(320, 306, 'r = a ÷ 2√2 on the verdict returns ≈ 145 pm — same lattice, same story', 11, f7H.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Gold is fcc with a = 407 pm and density 19.3 g cm⁻³. Recover the molar mass by the reverse walk, quantify the gap against the register value 197.0, and argue which input’s rounding eats it.',
          solution: ['Edge first: a = 407 pm = 4.07×10⁻⁸ cm, so a³ = 6.742×10⁻²³ cm³.', 'Cell mass: d × a³ = 19.3 × 6.742×10⁻²³ = 1.301×10⁻²¹ g.', 'A mole of cells: 1.301×10⁻²¹ × 6.022×10²³ = 783.6 g — four gold atoms’ worth, since the cell is face-centred.', 'Divide out z = 4: M = 783.6 ÷ 4 = 195.9 g mol⁻¹.', 'Quantify and place the gap: the register reads 197.0, so the walk is 0.55% light; d = 19.3 is quoted to three significant figures (its next digit alone moves the verdict by roughly 0.3%) and a = 407 pm rounds in the same band, cubed — together they account for the gap, which is why the honest read stops at 195.9 and calls gold identified, not corrected.'],
          answer: 'M = 195.9 g mol⁻¹ against register 197.0 — a 0.55% rounding gap from the three-digit inputs, gold confirmed fcc' },
        { q: 'Calcium is fcc (ccp) with density 1.53 g cm⁻³ and M = 40.078 g mol⁻¹. Back-compute the unit-cell edge, compare it with the OpenStax forward register (a = 558.8 pm), and recover the atomic radius the 7.2 lesson pinned.',
          solution: ['Assemble: a = cube root of zM ÷ (d × NA), with z = 4, M = 40.078 g mol⁻¹ and d = 1.53 g cm⁻³.', 'Work the ledger: zM = 4 × 40.078 = 160.312, and d × NA = 1.53 × 6.022×10²³ = 9.214×10²³.', 'Divide: a³ = 160.312 ÷ 9.214×10²³ = 1.740×10⁻²² cm³.', 'Cube root: a ≈ 558.6 pm — the register verdict, agreeing with the OpenStax forward walk (558.8 pm) inside 0.1%, the gap being the rounding of d = 1.53.', 'Recover the radius: r = a ÷ 2√2 (fcc contact along the face diagonal) gives ≈ 197.6 pm from the forward edge — the 7.2 pin, now cross-checked from the density side.'],
          answer: 'a ≈ 558.6 pm (register 558.8 pm); r ≈ 197.6 pm — the density route and the X-ray route agree',
          figures: [{ caption: 'the calcium edge back-computation: zM = 160.312 ÷ 9.214×10²³ → a³ = 1.740×10⁻²² cm³ → cube root → a ≈ 558.6 pm, against the OpenStax forward register 558.8 pm.', svg: fphys7H(640, 330, 'Calcium edge back-computation walk from the inputs through the cube of the edge to the verdict chip', [
            t7h(320, 24, 'the edge back-computation — calcium, the walk to 558.6 pm', 14.5, f7H.ink, 'middle', '700'),
            b7h(40, 44, 560, 40, f7H.panel, f7H.sep, 8),
            t7h(320, 69, 'inputs: Ca fcc (ccp) · z = 4 · M = 40.078 g mol⁻¹ · d = 1.53 g cm⁻³', 12.5, f7H.ink, 'middle', '700'),
            a7h(320, 90, 320, 102, f7H.teal, 2),
            b7h(40, 104, 560, 92, f7H.white, f7H.sep, 8),
            t7h(320, 128, 'a³ = z × M ÷ (d × NA) = 160.312 ÷ 9.214×10²³', 13, f7H.ink, 'middle', '700'),
            t7h(320, 152, '= 1.740×10⁻²² cm³', 13, f7H.tealInk, 'middle', '700'),
            t7h(320, 176, 'the cell volume priced from the balance and the periodic table', 11, f7H.amber, 'middle'),
            a7h(320, 202, 320, 214, f7H.teal, 2),
            b7h(40, 216, 560, 44, f7H.white, f7H.sep, 8),
            t7h(320, 243, 'cube root → a ≈ 558.6 pm — the register verdict', 13.5, f7H.tealInk, 'middle', '700'),
            b7h(40, 272, 560, 40, f7H.panel, f7H.teal, 8),
            t7h(320, 290, 'crystallographic register: 558.8 pm (OpenStax forward read)', 11.5, f7H.ink, 'middle'),
            t7h(320, 306, 'agreement inside 0.1% — the gap is the rounding of d = 1.53; r ≈ 197.6 pm (7.2)', 11, f7H.tealInk, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

// Seat-name alias: the run’s harness (v-fphys708.ts) reads the ch.6-style letter
// export `lessonFphysH`, while SPEC_CORE pins the numbered `lessonFphys7H`.
// Both names are exported and refer to the SAME lesson object.

export const lessonFphys709: Lesson = {
  id: 'pchem-nanoscience-structured-solids',
  number: '7.9',
  title: 'Nanoscience and the Nanostructured Solids',
  concepts: ['the nanoscale ruler: 1 nm = 10⁻⁹ m = 10 Å, with atom diameters of 0.1–0.2 nm', 'the scale ladder: atom 0.1 nm, protein ~5 nm, virus ~100 nm, cell ~10 μm', 'the surface-to-volume ratio of a cube 6/L: 6 per cm (1 cm cube) against 6×10⁷ per cm (1 nm cube)', 'the surface-atom census: fraction = 1 − ((n−2)/n)³ — 48.8% at n = 10, 5.88% at n = 100, 0.598% at n = 1000', 'the nano regime below 100 nm: surface atoms dominate the behaviour of the solid', 'gold nanoparticle sols ruby-red against bulk yellow — the qualitative surface-plasmon read', 'applications named honestly: catalysis, TiO₂/ZnO sunscreens, antibacterial silver, imaging tags', 'fullerene and graphene: carbon at the nanoscale, crossed to the polymorphism lesson'],
  objectives: [
    'Place the nanoscale on the chapter ruler: convert between nanometres, metres and angstroms (1 nm = 10⁻⁹ m = 10 Å), set an atom diameter at 0.1–0.2 nm, and walk the scale ladder from atom to cell without losing a decimal.',
    'Compute the surface-to-volume ratio of a cube as 6/L, run the collapse from 6 per cm (1 cm cube) to 6×10⁷ per cm (1 nm cube), and prove the working law that dividing the edge by ten multiplies the ratio by ten.',
    'Derive the surface-atom fraction 1 − ((n−2)/n)³, evaluate it at n = 10, 100 and 1000 (48.8%, 5.88%, 0.598%), and use it as the quantitative test of when surface atoms dominate a solid\u2019s behaviour.',
    'Frame the colour of gold nanoparticle sols honestly and qualitatively: ruby-red sols against bulk yellow as a surface-plasmon effect of the conduction electrons, with no fabricated numbers and no overclaimed mechanism.',
    'Name the working applications of the nano regime — catalysis, TiO₂/ZnO sunscreens, antibacterial silver, imaging tags — at exactly the level the evidence supports, and cross-ref carbon\u2019s fullerene and graphene to the polymorphism lesson.',
  ],
  prerequisites: ['pchem-metal-density-calculation', 'pchem-unit-cell-grammar'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'A Matter of Scale' },
    { kind: 'para', text: 'Every lesson of this chapter so far has lived at one size — the size of the unit cell, the size of the tweezers, the size of the balance pan. Cells were counted, densities were priced, defects were audited, and all the while the atoms themselves sat quietly at a scale the instruments never touched. This lesson changes the ruler. The unit of the new scale is the nanometre: 1 nm = 10⁻⁹ m, one billionth of a metre, which is also 10 Å — ten of the angstrom units in which crystallographers quote atomic spacings. An atom\u2019s diameter runs about 0.1 to 0.2 nm (100 to 200 pm), so a single nanometre stacks only five to ten atoms shoulder to shoulder; the nanometre is the first ruler coarse enough for atoms to be counted on it and fine enough for molecules to span it. Everything this lesson discusses happens within a few hundred such stacks. The photograph sets the stage: a black laboratory rack holds three small glass vials — one glowing ruby-red, one deep purple, one pale gold — beside a beaker of ordinary clear yellow liquid. Nothing in the rack is dyed, and nothing needs to be: every vial holds gold, the very same element that colours the beaker\u2019s world yellow. What differs in the vials is the size of the gold, divided into particles only tens of nanometres across — and at that scale, as this lesson will earn rather than assert, matter behaves like a different substance while remaining exactly the same one.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-9-gold.webp', alt: 'A black laboratory rack holding three small glass vials filled with ruby-red, deep-purple and pale-gold nanoparticle liquids, a beaker of clear yellow liquid beside them, rim-lit against a dark laboratory background', caption: 'gold nanoparticle sols in a laboratory rack — ruby-red, deep-purple and pale-gold vials beside bulk-coloured yellow liquid: one element at two scales, and the whole argument of this lesson in one frame.' },
    { kind: 'para', text: 'Read the photograph as a question rather than a picture. The ruby-red and deep-purple vials and the yellow beaker are chemically the same stuff — gold atoms, each with its full complement of 79 electrons, bonded to nothing but more gold atoms or separated by nothing but water. Yet the eye reports three different colours before the mind has time to object. No new element has been introduced, no dye dissolved, no impurity planted; the only variable that separates the vials from the beaker is the size of the gold domains, and it is enough. That is the central experimental fact of nanoscience, and it is worth stating as a rule: below some threshold of size, the properties of a solid stop being properties of its composition alone and begin to answer to its geometry — to how much of itself it exposes, how many of its atoms stand at a boundary, how large a box its electron sea is confined to. This lesson builds the two instruments that make the rule quantitative — the surface-to-volume ratio and the surface-atom census — then walks the scale ladder that locates the threshold, and returns to the vials at the end to explain, honestly and qualitatively, why nano gold glows ruby where bulk gold keeps its yellow.' },
    { kind: 'figure', caption: 'the scale ladder this lesson walks: atom 0.1 nm, protein ~5 nm, virus ~100 nm, cell ~10 μm — five decades from the angstrom bridge to the visible cell, with the nano regime shaded below 100 nm.', svg: fphys7I(680, 360, 'The scale ladder from atom to cell on a log axis with the nano regime shaded below one hundred nanometres', [
      t7i(340, 26, 'the scale ladder — from the atom to the cell, five decades of size', 15, f7I.ink, 'middle', '700'),
      b7i(80, 150, 330, 110, f7I.panel2, f7I.amber, 6),
      t7i(245, 176, 'the nano regime — features below 100 nm', 12.5, f7I.amber, 'middle', '700'),
      t7i(245, 196, 'surface atoms can dominate behaviour here', 11.5, f7I.tealInk, 'middle'),
      d7i(80, 252, f7I.orange, 5.5), d7i(267, 252, f7I.teal, 5.5), d7i(410, 252, f7I.red, 5.5), d7i(630, 252, f7I.ink, 5.5),
      a7i(60, 252, 648, 252, f7I.ink, 2),
      t7i(80, 236, 'atom', 12.5, f7I.ink, 'middle', '700'), t7i(267, 236, 'protein', 12.5, f7I.ink, 'middle', '700'),
      t7i(410, 236, 'virus', 12.5, f7I.ink, 'middle', '700'), t7i(630, 236, 'cell', 12.5, f7I.ink, 'middle', '700'),
      t7i(80, 272, '0.1 nm', 12, f7I.ink, 'middle', '700'), t7i(267, 272, '~5 nm', 12, f7I.ink, 'middle', '700'),
      t7i(410, 272, '~100 nm', 12, f7I.ink, 'middle', '700'), t7i(630, 272, '~10 μm', 12, f7I.ink, 'middle', '700'),
      l7i(190, 248, 190, 256, f7I.sep, 1.5), l7i(300, 248, 300, 256, f7I.sep, 1.5), l7i(520, 248, 520, 256, f7I.sep, 1.5),
      t7i(190, 290, '1 nm = 10 Å', 11, f7I.tealInk, 'middle'), t7i(300, 290, '10 nm', 11, f7I.tealInk, 'middle'), t7i(520, 290, '1 μm', 11, f7I.tealInk, 'middle'),
      b7i(40, 306, 600, 44, f7I.panel, f7I.teal, 6),
      t7i(340, 324, 'atom 0.1 nm → protein ~5 nm → virus ~100 nm → cell ~10 μm — the ruler this lesson walks', 12.5, f7I.ink, 'middle', '700'),
      t7i(340, 342, '1 nm = 10⁻⁹ m = 10 Å · an atom spans 0.1–0.2 nm, so the nano regime is only tens to hundreds of atoms wide', 11.5, f7I.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The ladder in the figure above is worth climbing rung by rung, because each rung anchors a habit of conversion the exercises will assume. At the bottom sits the atom, 0.1 to 0.2 nm across — the unit of all the counting in this chapter, the object the unit-cell census seated at corners, edges and faces. One step up, at roughly 5 nm, rides a typical protein: a folded molecular machine some fifty to a hundred atoms thick, already a structured object with a surface of its own. A further twentyfold climb reaches the virus at about 100 nm — the upper edge of the nano regime, big enough to carry a coat of proteins, small enough that a substantial share of its matter still stands at its boundary. One more hundredfold step lands on the cell at about 10 μm, the smallest thing the unaided eye can loosely see and a hundred times larger than the regime\u2019s ceiling. The ladder spans five orders of magnitude, and the shaded band marks where this lesson lives: below 100 nm, where a line of matter spans only a few hundred to a thousand atomic diameters. Note the honest bookkeeping at the conversions: 1 nm = 10⁻⁹ m = 10 Å, 1 μm = 1000 nm, and an atom is one tenth to one fifth of a nanometre — three sentences that price every gap on the ladder.' },
    { kind: 'callout', tone: 'insight', title: 'Small is a different country', text: 'Changing size is not zooming the same picture; it changes which terms of physics lead the ledger. At the human scale, gravity and friction write the rules and a solid\u2019s identity seems fixed by its composition. At the nanoscale, gravity is irrelevant, and the leading terms are the ones this chapter has been quietly training: boundary area, coordination, confinement. A nanoparticle is mostly surface in the way a beach is mostly edge at the scale of a sand grain — the fraction of its atoms that touch the outside climbs toward half, and those atoms answer to different neighbours than the buried ones do. The same laws of chemistry hold everywhere; what changes is which of the laws\u2019 consequences dominate. That is the deep reason the vials differ from the beaker, and it is why the nanoscale is less a place than a change of regime.' },
    { kind: 'heading', text: 'The Surface-to-Volume Collapse' },
    { kind: 'para', text: 'The first instrument is pure geometry, and it needs no instrument at all. Take a cube of edge L. Its surface area is six faces of L² each — 6L² — and its volume is L³, so the surface-to-volume ratio is 6L² ÷ L³ = 6/L, an inverse length. Quoted per centimetre, the ratio reads 6/L per cm with L in centimetres. Now run the simplest case: a cube of edge exactly 1 cm has a surface-to-volume ratio of 6 ÷ 1 = 6 per cm — six square centimetres of boundary guarding every cubic centimetre of interior. A respectable number, and an honest one: a sugar-cube-sized piece of matter is almost entirely interior, its atoms buried in the middle of their own bulk. The formula\u2019s shape is the whole story: the ratio varies as one over the edge, so every division of the edge by ten multiplies the ratio by ten. Shrink the cube and you pay for the lost interior with exposed boundary. The figure below prices that law down the whole ladder from the centimetre cube to the nanometre cube, and the price is the most dramatic number this chapter has computed since the Avogadro walks.' },
    { kind: 'figure', caption: 'the surface-to-volume collapse on a log scale: the same formula 6/L prices a 1 cm cube at 6 per cm and a 1 nm cube at 6×10⁷ per cm — one order of magnitude for every division of the edge by ten.', svg: fphys7I(680, 340, 'The surface to volume collapse: log scaled bars from 6 per cm for a 1 cm cube to 6 times 10 to the 7 per cm for a 1 nm cube', [
      t7i(340, 26, 'the surface-to-volume collapse — 6/L priced down the ladder', 15, f7I.ink, 'middle', '700'),
      b7i(150, 66, 75, 28, f7I.ink, f7I.ink, 4), t7i(142, 85, '1 cm cube', 12.5, f7I.ink, 'end', '700'), t7i(221, 60, '6 per cm', 12.5, f7I.ink, 'end', '700'),
      b7i(150, 118, 133, 28, f7I.green, f7I.green, 4), t7i(142, 137, '1 mm cube', 12.5, f7I.ink, 'end', '700'), t7i(279, 112, '60 per cm', 12.5, f7I.ink, 'end', '700'),
      b7i(150, 170, 307, 28, f7I.amber, f7I.amber, 4), t7i(142, 189, '1 μm cube', 12.5, f7I.ink, 'end', '700'), t7i(453, 164, '6×10⁴ per cm', 12.5, f7I.ink, 'end', '700'),
      b7i(150, 222, 481, 28, f7I.red, f7I.red, 4), t7i(142, 241, '1 nm cube', 12.5, f7I.ink, 'end', '700'), t7i(627, 216, '6×10⁷ per cm', 13, f7I.red, 'end', '700'),
      a7i(150, 262, 631, 262, f7I.amber, 2.5),
      t7i(390, 254, 'seven divisions of ten — the ratio gains seven orders of magnitude', 12, f7I.amber, 'middle', '700'),
      b7i(40, 290, 600, 40, f7I.panel, f7I.teal, 6),
      t7i(340, 308, 'divide the edge by ten — multiply the ratio by ten: 6 → 60 → 6×10⁴ → 6×10⁷ per cm', 12.5, f7I.ink, 'middle', '700'),
      t7i(340, 324, 'bar widths drawn on a log scale; every rung is the same formula, 6/L with L in centimetres', 11.5, f7I.tealInk, 'middle'),
    ]) },
    { kind: 'example', title: 'The surface-to-volume ledger, worked — a 1 cm cube against a 1 nm cube', steps: [
      'Set the macroscopic case: a cube of edge L = 1 cm. Its surface area is 6 × (1 cm)² = 6 cm² and its volume is 1 cm³, so the surface-to-volume ratio is 6 ÷ 1 = 6 per cm — six square centimetres of boundary per cubic centimetre of interior.',
      'Set the nano case in matching units, which is the only subtle step of the walk: 1 nm = 10⁻⁹ m = 10⁻⁷ cm, so the edge is L = 10⁻⁷ cm. The ratio formula never changes; only the edge does.',
      'Square and cube the edge: the area is 6 × (10⁻⁷)² = 6×10⁻¹⁴ cm², because two sevens add to fourteen, and the volume is (10⁻⁷)³ = 10⁻²¹ cm³, because three sevens make twenty-one.',
      'Divide: 6×10⁻¹⁴ ÷ 10⁻²¹ = 6×10⁷ per cm. The division subtracts exponents — minus fourteen minus minus twenty-one leaves plus seven — and the nano cube\u2019s ledger is priced.',
      'Read the gap: 6×10⁷ ÷ 6 = 10⁷. Dividing the edge ten-million-fold multiplied the surface-to-volume ratio ten-million-fold, one order of magnitude per division of ten — the whole physics of the nano regime in one quotient.',
    ], answer: 'surface-to-volume = 6 per cm for the 1 cm cube and 6×10⁷ per cm for the 1 nm cube — a ten-million-fold rise, one order of magnitude for every division of the edge by ten' },
    { kind: 'para', text: 'The worked ledger and the bars of the figure tell one story, and it pays to say what the story means before the second instrument takes over. A ratio of 6 per cm says the centimetre cube barely notices its own boundary; a ratio of 6×10⁷ per cm says the nanometre cube is, in the language of the ledger, nearly all boundary. Put the two rungs side by side and the nano cube carries ten million times more surface per volume than the sugar-cube piece of the same gold. No chemistry has changed to produce that number — the formula 6/L is geometry, true of sugar cubes, salt crystals and metal grains alike — but the consequences are chemical through and through, because a solid\u2019s interior atoms and its boundary atoms live different lives. Every reaction a solid undergoes with the world must cross its surface; every atom the solid can offer to a gas, a solvent or a neighbouring phase is an atom at the boundary. Ten million times more boundary per volume is ten million times more frontier, and the nano regime is exactly the region where that frontier becomes the dominant fact about the material.' },
    { kind: 'para', text: 'What does it mean, atom by atom, to stand at that frontier? A buried atom is coordinated exactly as the chapter\u2019s lattices promised: twelve neighbours in close packing, eight in the body-centred array, its bonds satisfied on every side by the repeating grammar of the crystal. A surface atom has lost the neighbours that would have completed its shell — the layers simply stop — and it carries unsatisfied bonding capacity pointing outward into space. Unsatisfied capacity means higher energy and unused reactivity: surface atoms are the first to adsorb a gas, the first to dissolve, the first to react, and the first to rearrange when given the chance. In the defect lesson, a missing atom inside the crystal was an anomaly to be counted in parts per billion; a surface, by the same bookkeeping, is nothing but anomaly — an entire plane of imperfectly coordinated sites. Make the object small enough and the anomalies stop being the exception. The next section counts exactly how small, with the same style of share arithmetic the unit-cell grammar taught at the opening of this chapter.' },
    { kind: 'heading', text: 'The Surface-Atom Census' },
    { kind: 'para', text: 'The second instrument counts atoms rather than area, and it answers the question the ratio only gestured at: what fraction of a small particle\u2019s atoms actually stand on its surface? Model the particle as a cube with n atoms to every edge — an honest model, because a real nanoparticle is rounded and faceted, but the cube carries the census without fuss. The whole cube then holds n × n × n = n³ atoms. Now peel one atomic layer from each of the six faces. What remains is the buried core: a smaller cube with n − 2 atoms to each edge — the peel removes one layer from each end of every row — holding (n − 2)³ atoms, none of which touches the boundary. Every atom outside the core belongs to the surface. The surface-atom fraction is therefore one minus the buried fraction: the fraction of atoms left behind by the peel. The derivation below assembles the formula step by step and evaluates it at the benchmark value n = 10, where the answer is the most startling single number in this lesson: nearly half the cube\u2019s atoms are surface atoms.' },
    { kind: 'derivation', title: 'The surface-atom fraction of an n-atom cube', statement: 'Model a nanoparticle as a cube with n atoms to every edge. Peeling one atomic layer from each face leaves a buried core of (n − 2)³ atoms; every atom outside the core touches the surface. The surface-atom fraction follows in three lines, and evaluated at n = 10 it gives the lesson\u2019s benchmark: 48.8%.', steps: [
      { label: 'Count the whole cube', explanation: 'A cube with n atoms along each edge holds n × n × n atoms — the volume census of the model.', formula: 'N_{\\text{total}} = n^{3}' },
      { label: 'Peel the six faces', explanation: 'Removing one atomic layer from each face leaves a core with n − 2 atoms to an edge: the peel takes one layer off each end of every row and column.', formula: 'N_{\\text{core}} = (n-2)^{3}' },
      { label: 'Price the buried share', explanation: 'The buried fraction is the core over the total — the cube of the ratio of edge counts.', formula: 'f_{\\text{core}} = \\left(\\frac{n-2}{n}\\right)^{3}' },
      { label: 'Take the complement', explanation: 'Every atom not buried touches the surface, so the surface-atom fraction is one minus the buried fraction.', formula: 'f_{\\text{surface}} = 1 - \\left(\\frac{n-2}{n}\\right)^{3}' },
      { label: 'Evaluate at n = 10', explanation: 'The ratio inside the cube is 8/10 = 0.8; its cube is 0.512; the complement is 0.488 — 48.8% of the atoms sit on the surface.', formula: 'f_{10} = 1 - (0.8)^{3} = 1 - 0.512 = 0.488' },
    ], result: 'f(n = 10) = 48.8% — nearly half the atoms of a ten-atom-edge cube are surface atoms; the same formula gives 5.88% at n = 100 and 0.598% at n = 1000, and below 100 nm those shares are what the chemistry meets first.' },
    { kind: 'para', text: 'The derivation\u2019s three rungs deserve to be read as one collapsing story. At n = 10 the surface share is 48.8% — a cube of a thousand atoms keeps 512 buried and exposes 488, nearly every second atom standing at the boundary. At n = 100 the cube holds a million atoms and the census drops the share to 5.88% — about one atom in seventeen, a minority now but hardly a negligible one. At n = 1000 the cube holds a billion atoms and the share falls to 0.598% — one atom in about 167, the boundary a thin skin once more. Two habits make the collapse legible. First, it is steep because the formula cubes the edge ratio: growing the edge tenfold squares nothing visible but cubes the buried population, so the surface share drops roughly a hundredfold per tenfold growth. Second, for large n the fraction settles toward six over n — the cube has six faces each carrying about n² surface atoms over n³ total — a rule of thumb worth one line of prose and worth checking against the exact census: 6/100 = 5.88% would be exact to the digits shown, 6/1000 = 0.598% likewise, and only the small-n rung at 48.8% feels the correction. The figure below plots the three rungs on one axis so the glide is visible.' },
    { kind: 'figure', caption: 'the surface-atom census priced at three rungs: 48.8% of atoms on the surface at n = 10, 5.88% at n = 100, 0.598% at n = 1000 — the collapse that decides when surfaces can dominate.', svg: fphys7I(680, 400, 'The surface atom fraction curve at n equals 10, 100 and 1000 with census badges 48.8 percent, 5.88 percent and 0.598 percent', [
      t7i(340, 26, 'the surface-atom census — the fraction collapses as the cube grows', 15, f7I.ink, 'middle', '700'),
      t7i(16, 48, 'surface-atom fraction (%)', 12, f7I.tealInk, 'start'),
      l7i(110, 70, 650, 70, f7I.sep, 1), l7i(110, 118, 650, 118, f7I.sep, 1), l7i(110, 166, 650, 166, f7I.sep, 1), l7i(110, 214, 650, 214, f7I.sep, 1), l7i(110, 262, 650, 262, f7I.sep, 1),
      t7i(102, 122, '40', 11, f7I.tealInk, 'end'), t7i(102, 170, '30', 11, f7I.tealInk, 'end'), t7i(102, 218, '20', 11, f7I.tealInk, 'end'), t7i(102, 266, '10', 11, f7I.tealInk, 'end'),
      a7i(110, 310, 110, 58, f7I.ink, 2), a7i(110, 310, 655, 310, f7I.ink, 2),
      l7i(110, 76, 380, 282, f7I.orange, 2, '7 5'), l7i(380, 282, 650, 307, f7I.orange, 2, '7 5'),
      c7i(110, 76, 13, f7I.panel, f7I.red, 2), t7i(110, 80.5, '48.8%', 12.5, f7I.ink, 'middle', '700'),
      c7i(380, 282, 13, f7I.panel, f7I.amber, 2), t7i(380, 286.5, '5.88%', 12.5, f7I.ink, 'middle', '700'),
      c7i(650, 307, 13, f7I.panel, f7I.tealInk, 2), t7i(650, 311.5, '0.598%', 12.5, f7I.ink, 'middle', '700'),
      t7i(110, 330, 'n = 10', 12, f7I.ink, 'middle', '700'), t7i(380, 330, 'n = 100', 12, f7I.ink, 'middle', '700'), t7i(650, 330, 'n = 1000', 12, f7I.ink, 'middle', '700'),
      t7i(380, 352, 'n — atoms to an edge (log scale)', 12, f7I.tealInk, 'middle'),
      b7i(40, 364, 600, 30, f7I.panel, f7I.teal, 6),
      t7i(340, 383, 'n = 10: 488 of 1000 atoms out · n = 100: 1 in 17 · n = 1000: 1 in 167', 12, f7I.ink, 'middle', '700'),
    ]) },
    { kind: 'table', caption: 'the surface-atom census banked: the formula 1 − ((n−2)/n)³ priced at three edge lengths — the rungs the whole nano regime reads by, in the same ledger style as the unit-cell counts that opened the chapter.', head: ['edge n (atoms)', 'atoms in the cube n³', 'buried core (n−2)³', 'atoms on the surface', 'surface-atom fraction'], rows: [
      ['10', '1,000', '512', '488', '48.8% — nearly every second atom'],
      ['100', '1,000,000', '941,192', '58,808', '5.88% — about one atom in seventeen'],
      ['1000', '1,000,000,000', '994,011,992', '5,988,008', '0.598% — about one atom in 167'],
    ] },
    { kind: 'para', text: 'The table converts the curve back into countable things, and the conversions to real size are what make it land. A cube with 100 atoms to an edge spans, at an atom diameter of 0.1–0.2 nm, somewhere near 10–20 nm — deep inside the nano regime — yet its census still keeps 94% of its atoms buried: one surface atom for every sixteen or seventeen of its neighbours. A cube with 1000 atoms to an edge spans 100–200 nm, at or beyond the regime\u2019s ceiling, and its surface share has faded to one in 167. Somewhere between those rungs — for edges of a few tens of atoms, a few nanometres across — the surface population climbs to a fifth, a third, half of the whole. The lesson\u2019s working definition of the nano regime falls straight out of this table: a solid counts as nano not because a number in a brochure says so, but because its surface-atom fraction is high enough that the boundary chemistry is no longer a correction — it is the material. The definition callout below fixes the threshold, and the threshold\u2019s honesty matters: 100 nm is a working convention, and the census, not the convention, is the real test.' },
    { kind: 'callout', tone: 'definition', title: 'What “nano” officially means', text: 'The working definition of this lesson: the nano regime is the regime of structures with features smaller than about 100 nm — 100 nm = 10⁻⁷ m = one tenth of a micrometre = 1000 Å. The threshold is a convention, but a physically motivated one: a 100 nm line spans only 500–1000 atomic diameters (atoms run 0.1–0.2 nm), so structures below it are built of hundreds to hundreds-of-thousands of atoms, and the surface census of this lesson climbs from fractions of a per cent toward tens of per cent. The quantitative test is always the census: surface atoms dominate properties when the surface-atom fraction 1 − ((n−2)/n)³ is high enough that boundary behaviour — unsatisfied bonding, confined electron seas, exposed reactivity — is the leading term, not the correction.' },
    { kind: 'heading', text: 'Matter Gone Surface-Dominant' },
    { kind: 'para', text: 'What does a solid look like when the census says its surface leads? Start with the chemistry the boundary offers. Surface atoms are under-coordinated: they lack the neighbours that would complete their bonding, so they carry unused valence directed outward. Such atoms bind things. A gas molecule arriving at the surface can stick, stretch, or split; a reactant in solution can dock and be transformed. This is the entire logic of heterogeneous catalysis, and it is why nanoparticle catalysts dominate industrial chemistry: a catalyst works by offering its surface to the reaction, and the surface-to-volume collapse says that dividing a catalyst into smaller particles multiplies the working frontier it can offer per gram. No exotic physics is required for the claim — only the 6/L arithmetic of this lesson and the under-coordination argument of the section before. The names of the working systems belong to the applications, and the applications deserve their own paragraph — but every one of them stands on the same two-legged census: more boundary per volume, more boundary atoms per boundary.' },
    { kind: 'para', text: 'Name the applications as the evidence supports them — honestly, with no invented numbers. In catalysis, nanoparticle dispersions put their enormous surface area to work offering reaction sites, the standard architecture of industrial heterogeneous catalysis. In sunscreens, the mineral filters TiO₂ and ZnO are used as nanoscale particles that attenuate ultraviolet light while scattering visible light less than coarse grains do, which is why the modern formulations sit on the skin with less of a white cast. In antimicrobial coatings, silver is deployed as nanoparticles whose surfaces deliver silver ions to their surroundings — the antibacterial action rides on the boundary, and the nano form maximises it. In bio-imaging, luminescent nanoparticles serve as tags, small and bright enough to be attached to molecules of interest and followed inside biological systems. Each entry is a qualitative mechanism resting on the same quantitative skeleton: the surface census decides how much frontier the material offers, and the nano regime is where the frontier is largest. None of the entries needs a fabricated efficiency figure to be true, and this lesson posts none.' },
    { kind: 'callout', tone: 'warn', title: 'Read nano claims before banking them', text: 'Nano is a word commerce loves, and the honest student should carry three filters. Filter one: every mechanism in this lesson is qualitative by design — the surface plasmon, the catalysis advantage, the sunscreen optics are real effects, but their full treatments are quantitative theories beyond this chapter, and quoting precise figures for them without a source is fabrication. Filter two: the two instruments here — 6/L and 1 − ((n−2)/n)³ — are pure geometry; they bound what is possible, they do not price what a specific material will do, which depends on chemistry the census never sees. Filter three: beware the magic-number reflex — the census has no threshold at which a material becomes miraculous; it has a smooth collapse, 48.8% at n = 10 down to 0.598% at n = 1000, and every claim should be traceable to a rung of that ladder. When an examination or an advertisement asserts a nano number, ask which census produced it.' },
    { kind: 'heading', text: 'Gold at the Nanoscale: Colour from the Surface' },
    { kind: 'para', text: 'Now close the loop with the photograph, because gold is the regime\u2019s most famous witness. Bulk gold is the yellow metal — its conduction electrons absorb at the blue end of the visible spectrum and leave the reflected light rich in red and yellow, which is the colour the coin and the jeweller know. Divide the same gold into particles a few tens of nanometres across, dispersed in water as a sol, and the colour changes outright: the classic sols shine ruby-red, with deeper purples appearing as the particles grow or gather. The observation is old enough to have a birthday — Michael Faraday\u2019s 1857 sols showed the same ruby and purple tints, and Faraday recognised that the colouring matter was gold itself, not a dye — and modern enough to still matter: the effect underlies colorant glasses and diagnostic assays. The figure below sets the two states side by side, and the honest framing matters as much as the colour: what follows is a qualitative read of a real effect, with the quantitative theory belonging to electromagnetism and beyond this lesson.' },
    { kind: 'figure', caption: 'gold at two scales, qualitatively: bulk gold keeps its familiar yellow while nano gold sols shine ruby-red — a surface-plasmon read, honestly framed, with the deep-purple middle vial of the photograph standing between the rungs.', svg: fphys7I(680, 340, 'Gold at two scales: a yellow slab for bulk gold beside a ruby-red vial of nano gold sol, with a note box for the deep purple intermediate', [
      t7i(340, 26, 'gold at two scales — bulk yellow metal, ruby-red nano sol', 15, f7I.ink, 'middle', '700'),
      t7i(130, 72, 'bulk gold — the yellow metal', 12.5, f7I.ink, 'middle', '700'),
      b7i(40, 86, 180, 140, f7I.sep, f7I.amber, 4),
      l7i(62, 208, 112, 104, f7I.amber, 1.5), l7i(92, 208, 142, 104, f7I.amber, 1.5), l7i(122, 208, 172, 104, f7I.amber, 1.5),
      t7i(130, 246, 'the conduction electrons act as one sea', 11.5, f7I.tealInk, 'middle'),
      t7i(130, 262, 'the colour the coin and the jeweller know', 11.5, f7I.ink, 'middle'),
      t7i(268, 132, 'atoms unchanged,', 11.5, f7I.amber, 'middle', '700'),
      t7i(268, 148, 'scale changed', 11.5, f7I.amber, 'middle', '700'),
      a7i(236, 166, 300, 166, f7I.amber, 2.5),
      t7i(378, 50, 'nano gold sol — ruby-red', 12.5, f7I.ink, 'middle', '700'),
      b7i(356, 58, 44, 28, f7I.white, f7I.tealInk, 2),
      b7i(320, 86, 116, 160, f7I.white, f7I.tealInk, 10),
      b7i(326, 150, 104, 90, f7I.red, f7I.orange, 6),
      l7i(340, 164, 340, 226, f7I.white, 3),
      t7i(378, 266, 'the electron sea is confined to the particle', 11.5, f7I.tealInk, 'middle'),
      t7i(378, 282, 'oscillating under light — the resonance reshapes the colour', 11.5, f7I.ink, 'middle'),
      b7i(470, 86, 170, 160, f7I.panel, f7I.amber, 6),
      t7i(555, 108, 'between the rungs', 12.5, f7I.amber, 'middle', '700'),
      t7i(555, 132, 'larger particles, or', 11.5, f7I.ink, 'middle'), t7i(555, 150, 'clumped ones, shift', 11.5, f7I.ink, 'middle'), t7i(555, 168, 'the resonance and', 11.5, f7I.ink, 'middle'), t7i(555, 186, 'carry the sol toward', 11.5, f7I.ink, 'middle'), t7i(555, 204, 'deep purple — the', 11.5, f7I.ink, 'middle'), t7i(555, 222, 'middle vial above', 11.5, f7I.ink, 'middle'),
      b7i(40, 296, 600, 36, f7I.panel, f7I.teal, 6),
      t7i(340, 312, 'colour here is a surface-and-size property of gold — no new element, no dye, no fabricated number', 12, f7I.ink, 'middle', '700'),
      t7i(340, 328, 'a qualitative surface-plasmon read: the full theory is electromagnetic and lives beyond this lesson', 11.5, f7I.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The qualitative account runs in three sentences and stays honest about its reach. Gold\u2019s conduction electrons form a mobile sea; in a nanoparticle the sea is confined to a box only tens of nanometres wide, and light\u2019s electric field can drive it into a collective oscillation — all the sea sloshing together — at a frequency set by the particle\u2019s size and surroundings. That collective oscillation, the surface plasmon, resonates in the visible for nano gold: the particle strongly absorbs some visible frequencies and passes others, and the transmitted light, shorn of what the resonance took, reads to the eye as ruby-red. Change the particle — larger, or flattened, or clumped into aggregates — and the resonance shifts, which is why the same element fills the ruby vial and the purple one in the photograph. What the account does not claim is equally important: this lesson computes no resonance wavelength, quotes no particle-size colour table, and derives nothing quantitative about the oscillation — the surface-plasmon theory is a chapter of electromagnetism, and the honest nano student quotes the mechanism and its qualitative consequences, then stops.' },
    { kind: 'para', text: 'The vials, read correctly, are this entire chapter compressed into glassware. The gold in the ruby sol and the gold in the beaker differ in nothing but arrangement — size, division, surface — and the property that changed, colour, is as strikingly as a property can change. That is the structure-to-property lesson the chapter has been repeating since the first lattice: composition sets what the atoms are, structure sets what the material is, and at the nanoscale the structure that matters most is the division between interior and boundary. The theme has one more station later in this chapter: the polymorphism and allotropy lesson will meet carbon\u2019s nanoscale faces, the fullerene cage and the graphene sheet, where the same element builds structurally distinct solids with distinct properties — a story that pairs naturally with this one, since both prove that geometry is a chemical variable. Keep the habit of asking the census\u2019s question of any new material — how much of it is boundary? — and the question will carry you into the next section\u2019s solids, which are engineered, deliberately, around that very boundary.' },
    { kind: 'heading', text: 'Nanostructured Solids and the Road Ahead' },
    { kind: 'para', text: 'The vials hold particles dispersed in liquid; the solids of this lesson\u2019s title bring the same physics inside the bulk. A nanostructured solid is a solid whose interior is organised at the nanoscale — most commonly a polycrystalline material whose grains, the tiny crystals the unit-cell grammar describes, are grown or assembled to sizes of tens of nanometres rather than micrometres. Between neighbouring grains run grain boundaries — the surfaces where two lattices of different orientation meet, each side unable to continue its grammar into the other\u2019s territory. A boundary is internal surface, and the surface-to-volume collapse applies to it exactly: fill a solid with nanoscale grains and you fill it with boundary, until a substantial fraction of its atoms stand where the lattice stops. Such materials are not the bulk crystal of the early lessons nor the isolated particle of this one; they are bulk matter with nanoparticle boundary fractions built in, and their properties — how they deform, how fast atoms diffuse along their seams, how they conduct — reflect that built-in frontier. The census that priced the vial\u2019s particle prices the grain: same formula, same peel, same collapse.' },
    { kind: 'para', text: 'How are such materials and particles made? Two families of routes span the field, and their names are their logic. Top-down routes start with bulk and carve: milling, etching and lithographic patterning divide a macroscopic piece into nanoscale pieces, the sculptor\u2019s approach. Bottom-up routes start with atoms and build: crystal growth from solution or vapour, self-assembly of molecules into ordered arrays, the chemist\u2019s approach — and it is the approach this chapter has quietly described all along, because every crystal this book has counted, from the salt cube of the first lesson to the metal densities of the last, grew bottom-up, one unit at a time, its faces built by the grammar of its cell. The two routes meet at the same products and compete on control: top-down excels at placement, bottom-up at perfection. The honest summary of nano fabrication is that both are industrially mature in places and laboratory-limited in others, and this lesson\u2019s geometric instruments — 6/L and the surface census — are exactly the tools for reasoning about why size control, by either route, is the field\u2019s central problem.' },
    { kind: 'para', text: 'A closing honesty about the instruments themselves, because using a model well means knowing where it ends. Real nanoparticles are not cubes: they are rounded, faceted along their lattice\u2019s favourite planes, spread over a range of sizes, and surrounded by stabilising layers that occupy part of their surface. The cube census is therefore a model — deliberately simple, deliberately shared across the field, and accurate in what it is for: the scale of the effect. A real 10-nm particle\u2019s surface fraction is not the cube\u2019s 48.8% to three decimals, but it is of that order, and of that order is what every qualitative argument in this lesson needs. The same is true of the 6/L ratio, which prices a cube and approximates everything else. What the models buy is independence from instruments: the two formulas need no microscope, no calibration and no authority — they convert a size into a boundary budget on the back of an envelope, which is precisely the conversion this chapter\u2019s examinations and this field\u2019s intuition both demand.' },
    { kind: 'para', text: 'So the ladder, climbed once more in a single breath: an atom at 0.1–0.2 nm; a protein near 5 nm; a virus at 100 nm; a cell at 10 μm; and the nano regime, the shaded band below 100 nm where the boundary budget explodes. Its two instruments: the surface-to-volume ratio 6/L, which rose from 6 per cm at the centimetre cube to 6×10⁷ per cm at the nanometre cube — ten million-fold, one order per division of ten — and the surface-atom census 1 − ((n−2)/n)³, which fell from 48.8% at n = 10 through 5.88% at n = 100 to 0.598% at n = 1000, deciding by arithmetic alone when a material\u2019s surface leads. Its flagship witness: gold, ruby-red in the sol and yellow in the bulk, the same element at two divisions of itself. Its applications, named without embellishment: catalysis, TiO₂/ZnO sunscreens, antibacterial silver, imaging tags. Its promise to the chapter: carbon\u2019s fullerene and graphene waiting at the polymorphism lesson. The quiz below checks the instruments and the honesty together; the exercises run the walks until the arithmetic is reflex.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the nanoscale', text: 'Three standard costumes recur. Costume one: the surface-to-volume walk — given two cube sizes, compute both 6/L ratios and their ratio; the marks live in the unit conversion (1 nm = 10⁻⁷ cm) before the division, and a bare 6×10⁷ with no shown conversion forfeits the method marks. Costume two: the census plug — evaluate 1 − ((n−2)/n)³ at a given n; the marks live in the peel ((n − 2)³) and the complement, and quoting 48.8% at n = 10 from memory without the walk reads as recall. Costume three: the qualitative colour — explain the ruby sol against bulk gold in one or two sentences of surface-plasmon language; the marks reward the mechanism (collective oscillation of confined conduction electrons) and the honesty (qualitative, size-tuned), and penalise invented wavelengths or numbers. In every costume, show the conversion, show the peel, and stop where the evidence stops.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Compute the surface-to-volume ratio of a cube of edge exactly 1 nm, working in centimetres.',
        options: ['6×10⁷ per cm — the edge is 10⁻⁷ cm, and 6 ÷ L divides', '6 per cm — the ratio is a universal constant for all cubes', '6×10⁻⁷ per cm — shrinking the cube shrinks its ratio too', '6×10²¹ per cm — the ratio cubes along with the volume'],
        answer: 0,
        explain: 'The ratio is 6/L with L in centimetres: 1 nm = 10⁻⁹ m = 10⁻⁷ cm, so 6 ÷ 10⁻⁷ = 6×10⁷ per cm (option A). Option B is the 1 cm cube\u2019s value and misses the collapse entirely; option C inverts the division and shrinks where the formula grows; option D cubes the length factor where the ratio carries only one power of the edge in the denominator — the census is 6/L, not 6/L³.' },
      { q: 'A cube is modelled with n = 10 atoms to every edge. What fraction of its atoms sits on the surface?',
        options: ['0.488% — the surface is a thin skin even at this size', '5.88% — the value the census returns at n = 100', '48.8% — 1 − (8/10)³ = 1 − 0.512 = 0.488', '98.8% — nearly every atom touches the boundary'],
        answer: 2,
        explain: 'The census is f = 1 − ((n−2)/n)³: peeling one atomic layer from each face leaves a core of 8³ = 512 buried atoms among 10³ = 1000 total, so f = 488 ÷ 1000 = 0.488 → 48.8% (option C). Option A misplaces a decimal and contradicts the picture of a tiny cube; option B is the n = 100 rung; option D would need an edge of two or three atoms, not ten — the peel must still leave a core.' },
      { q: 'Bulk gold is yellow-gold metal; a sol of nano gold particles shines ruby-red. What is the honest qualitative account of the colour?',
        options: ['the nanoparticles are chemically a different element from bulk gold', 'the sol scatters every wavelength equally, like milk or fog', 'a surface plasmon — a collective oscillation of the particles\u2019 conduction electrons — resonates at visible frequencies and reshapes which colours the light carries', 'a dye dissolved in the water supplies the ruby tint, not the gold'],
        answer: 2,
        explain: 'For nano gold the confined conduction-electron sea oscillates collectively under light\u2019s field, and the resonance reshapes the transmitted colour — the qualitative surface-plasmon read (option C). Option A is false chemistry: the atoms are gold throughout. Option B describes wavelength-independent scattering, which cannot produce a selective ruby tint. Option D invents a dye; the colour tracks the particles\u2019 size and surface, as Faraday\u2019s classic 1857 sols already demonstrated.' },
      { q: 'By the working definition adopted in this lesson, a structure counts as nano when its features are smaller than about —',
        options: ['1 nm, a single stack of five to ten atoms', '10 μm, the span of a typical cell', '1 mm, the smallest grain the unaided eye resolves', '100 nm — the size below which surface atoms can dominate the behaviour'],
        answer: 3,
        explain: 'The working threshold is 100 nm (option D): below it the surface-atom census climbs toward tens of per cent and boundary behaviour can lead. Option A is one atomic scale — deep inside the regime but far too strict as its boundary. Option B is the cell rung of the scale ladder and far too loose; option C is a visibility limit, a fact about eyes rather than a fact about solids, and no census turns on it.' },
      { q: 'Run the surface-atom census at n = 1000 and quote the surface-atom fraction.',
        options: ['48.8% — the census barely moves between n = 10 and n = 1000', '0.598% — 1 − (998/1000)³, about one atom in 167 on the surface', '5.88% — the value the census returns at n = 100', '24.4% — exactly half the n = 10 value, by a halving rule'],
        answer: 1,
        explain: 'At n = 1000 the buried core is (998)³ of (1000)³, and 1 − 0.994012 ≈ 0.005988 → 0.598% (option B) — about one atom in 167 standing on the surface. Option A is the n = 10 rung, option C the n = 100 rung, and option D invents a halving symmetry the census does not contain: the fraction falls roughly as 6/n for large n, not by halves — 6/1000 ≈ 0.6% confirms the collapse.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the surface-to-volume ratio of a 1 cm cube and of a 1 nm cube, in per cm, and state how many times larger the nano cube\u2019s ratio is.',
          solution: ['Small case: L = 1 cm gives area 6 × (1 cm)² = 6 cm² and volume 1 cm³, so the ratio is 6 ÷ 1 = 6 per cm.', 'Convert the nano edge: 1 nm = 10⁻⁹ m = 10⁻⁷ cm — the unit conversion is the only subtle step of the walk.', 'Nano case: area = 6 × (10⁻⁷ cm)² = 6×10⁻¹⁴ cm² and volume = (10⁻⁷ cm)³ = 10⁻²¹ cm³.', 'Divide: 6×10⁻¹⁴ ÷ 10⁻²¹ = 6×10⁷ per cm — the nano cube\u2019s boundary budget.', 'Compare: 6×10⁷ ÷ 6 = 10⁷ — ten million times larger, one order of magnitude for every division of the edge by ten (1 cm = 10⁷ nm, seven divisions).'],
          answer: '6 per cm (1 cm cube) against 6×10⁷ per cm (1 nm cube) — a ten-million-fold rise',
          figures: [{ caption: 'the surface-to-volume walk: the 1 cm cube at 6 per cm, the 1 nm cube converted to 10⁻⁷ cm and priced at 6×10⁷ per cm — ten million times the macroscopic rung.', svg: fphys7I(640, 300, 'The surface to volume walk from 6 per cm for the 1 cm cube to 6 times 10 to the 7 per cm for the 1 nm cube', [
            t7i(320, 24, 'the surface-to-volume walk — 1 cm cube against 1 nm cube', 15, f7I.ink, 'middle', '700'),
            b7i(40, 44, 560, 58, f7I.white, f7I.sep),
            t7i(320, 66, '1 cm cube: area = 6 × (1 cm)² = 6 cm² · volume = 1 cm³', 13, f7I.ink, 'middle', '700'),
            t7i(320, 88, 'surface-to-volume = 6 ÷ 1 = 6 per cm', 12, f7I.tealInk, 'middle'),
            b7i(40, 114, 560, 76, f7I.white, f7I.sep),
            t7i(320, 136, '1 nm cube: edge L = 1 nm = 10⁻⁷ cm — the conversion carries the walk', 13, f7I.ink, 'middle', '700'),
            t7i(320, 158, 'area = 6 × (10⁻⁷)² cm² = 6×10⁻¹⁴ cm² · volume = (10⁻⁷)³ cm³ = 10⁻²¹ cm³', 12.5, f7I.ink, 'middle', '700'),
            t7i(320, 178, 'powers of ten subtract on division — that is the entire trick', 11.5, f7I.tealInk, 'middle'),
            b7i(40, 202, 560, 56, f7I.panel, f7I.teal, 6),
            t7i(320, 226, 'surface-to-volume = 6×10⁻¹⁴ ÷ 10⁻²¹ = 6×10⁷ per cm', 14, f7I.ink, 'middle', '700'),
            t7i(320, 248, 'ten million times the 1 cm cube\u2019s 6 per cm — 1 cm = 10⁷ nm, seven divisions of ten', 12, f7I.tealInk, 'middle'),
            t7i(320, 282, 'the ratio 6/L never changes — only the edge does, and the edge is everything', 12, f7I.ink, 'middle'),
          ]) }] },
        { q: 'Convert 1 nm into metres and into angstroms, and state the typical diameter range of a single atom in nanometres.',
          solution: ['Definition first: the prefix nano fixes the nanometre at 1 nm = 10⁻⁹ m — one billionth of a metre.', 'Angstrom bridge: 1 Å = 10⁻¹⁰ m, so 1 nm = 10⁻⁹ ÷ 10⁻¹⁰ = 10 Å — a nanometre is ten angstroms.', 'Atom diameter: atoms span 0.1–0.2 nm (100–200 pm), one tenth to one fifth of a nanometre.', 'Read the ruler: a 1 nm line therefore stacks 5 to 10 atoms shoulder to shoulder — the nanoscale is only a few atoms wide, which is why boundary and size dominate there.'],
          answer: '1 nm = 10⁻⁹ m = 10 Å; an atom\u2019s diameter is 0.1–0.2 nm (100–200 pm), so five to ten atoms span one nanometre' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-run the surface-atom census for a cube with n = 10 atoms to the edge: evaluate the surface fraction step by step, confirm the 48.8% benchmark, and count the surface atoms.',
          solution: ['Total: the cube holds n³ = 10³ = 1000 atoms.', 'Core: peeling one atomic layer from each face leaves (n − 2)³ = 8³ = 512 buried atoms.', 'Surface count: 1000 − 512 = 488 atoms touch the boundary.', 'Fraction: 488 ÷ 1000 = 0.488 → 48.8% — the benchmark value, nearly every second atom on the surface.', 'Cross-read: the formula route 1 − (8/10)³ = 1 − 0.512 = 0.488 lands on the same number — count route and formula route agree, which is the census\u2019s own audit.'],
          answer: 'f = 1 − (8/10)³ = 0.488 → 48.8%; 488 of the 1000 atoms sit on the surface',
          figures: [{ caption: 'the n = 10 surface-fraction walk: 10³ = 1000 atoms total, the peel leaves 8³ = 512 buried, 488 on the surface — f = 488 ÷ 1000 = 48.8%.', svg: fphys7I(640, 300, 'The n equals 10 surface fraction walk: 1000 atoms total, 512 buried in the core, 488 on the surface, fraction 48.8 percent', [
            t7i(320, 24, 'the n = 10 surface-fraction walk — the census, step by step', 15, f7I.ink, 'middle', '700'),
            b7i(40, 44, 560, 50, f7I.white, f7I.sep),
            t7i(320, 64, 'total atoms: n³ = 10³ = 1000', 13, f7I.ink, 'middle', '700'),
            t7i(320, 84, 'a cube with ten atoms to every edge', 11.5, f7I.tealInk, 'middle'),
            b7i(40, 106, 560, 50, f7I.white, f7I.sep),
            t7i(320, 126, 'buried core: (n − 2)³ = 8³ = 512', 13, f7I.ink, 'middle', '700'),
            t7i(320, 146, 'one atomic layer peeled from each of the six faces', 11.5, f7I.tealInk, 'middle'),
            b7i(40, 168, 560, 50, f7I.white, f7I.sep),
            t7i(320, 188, 'surface atoms: 1000 − 512 = 488', 13, f7I.ink, 'middle', '700'),
            t7i(320, 208, 'every atom the peel touched belongs to the boundary', 11.5, f7I.tealInk, 'middle'),
            b7i(40, 230, 560, 52, f7I.panel, f7I.teal, 6),
            t7i(320, 252, 'surface fraction = 488 ÷ 1000 = 0.488 → 48.8%', 14, f7I.ink, 'middle', '700'),
            t7i(320, 272, 'nearly every second atom sits on the surface — the nano benchmark', 12, f7I.tealInk, 'middle'),
          ]) }] },
        { q: 'Evaluate the surface-atom fraction at n = 100, count the surface atoms of the 1,000,000-atom cube, and express the share as one atom in how many.',
          solution: ['Core: (n − 2)³ = 98³ = 941,192 atoms stay buried when one layer is peeled from each face.', 'Surface count: 1,000,000 − 941,192 = 58,808 atoms on the boundary.', 'Fraction: 58,808 ÷ 1,000,000 = 0.058808 → 5.88% — the n = 100 rung of the census.', 'As a ratio: 1 ÷ 0.058808 ≈ 17.0 — about one atom in every seventeen is a surface atom.', 'Read: a cube only 100 atoms (about 10–20 nm) across still keeps 94% of its matter buried — the surface share collapses fast as n grows, which is why the regime\u2019s interest concentrates below it.'],
          answer: 'f(100) = 1 − (98/100)³ = 0.058808 → 5.88%; 58,808 surface atoms — about one atom in seventeen' },
      ] },
      { level: 'L5', questions: [
        { q: 'Show, from the formula 6/L, that dividing a cube\u2019s edge by ten multiplies its surface-to-volume ratio by ten; then run the chain from 1 cm down to 1 nm and confirm the 6×10⁷ per cm endpoint.',
          solution: ['General step: the ratio is 6/L. Replace L by L/10: 6 ÷ (L/10) = (6/L) × 10 — one division of the edge, one multiplication of the ratio.', 'Rung mm: 1 mm = 0.1 cm, so 6 ÷ 0.1 = 60 per cm.', 'Rung μm: 1 μm = 10⁻⁴ cm, so 6 ÷ 10⁻⁴ = 6×10⁴ per cm.', 'Rung nm: 1 nm = 10⁻⁷ cm, so 6 ÷ 10⁻⁷ = 6×10⁷ per cm — the endpoint of the ladder.', 'Audit: 1 cm = 10⁷ nm, seven divisions of ten, and the ratio rose by exactly 10⁷ from 6 to 6×10⁷ per cm — the general law and the ladder agree rung for rung.'],
          answer: 'one division of the edge multiplies the ratio by ten; 6 → 60 → 6×10⁴ → 6×10⁷ per cm down the cm → mm → μm → nm ladder' },
        { q: 'A nanoparticle is modelled as a cube with 30 atoms to the edge. Compute its surface-atom fraction, state whether the particle sits in the surface-dominated nano regime, and justify the regime call with the census rather than a slogan.',
          solution: ['Total and core: the cube holds 30³ = 27,000 atoms; the peel leaves (30 − 2)³ = 28³ = 21,952 buried.', 'Surface count: 27,000 − 21,952 = 5,048 atoms on the boundary.', 'Fraction: 5,048 ÷ 27,000 = 0.18696… → about 18.7% — nearly one atom in five is a surface atom.', 'Size check: an edge of 30 atoms at 0.1–0.2 nm per atom spans roughly 3–6 nm, far below the 100 nm threshold of the regime.', 'Regime call: with about 19% of its atoms on the surface and the whole particle under 100 nm, the census itself — 48.8% at n = 10, 18.7% here, 5.88% at n = 100 — places the particle among the surface-dominated structures; the ladder position, not a slogan, is the justification.'],
          answer: 'f(30) = 1 − (28/30)³ ≈ 18.7% — about one atom in five; the edge spans roughly 3–6 nm, well inside the 100 nm threshold, so the census places the particle firmly in the surface-dominated nano regime' },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys709.ts P02 reads the seat-letter export name lessonFphysI.

export const lessonFphys710: Lesson = {
  id: 'pchem-ionic-solids-born-haber',
  number: '7.10',
  title: 'Ionic Solids, Ionic Radii and the Born-Haber Cycle',
  concepts: ['lattice energy and lattice enthalpy: the one term no calorimeter reaches', 'the Born-Haber cycle: Hess’s law around five thermochemical stairs', 'the NaCl census: ΔH°f −411.2, sublimation +107.3, ionisation +495.8, half-dissociation +121.35, electron gain −348.6', 'U(form) = −787.2 kJ mol⁻¹ and lattice enthalpy +787.2 kJ mol⁻¹', 'cations shrink and anions swell: Na 186 → Na⁺ 95 pm, Cl ~99 → Cl⁻ 181 pm', 'the isoelectronic 10-electron series: 50 < 65 < 95 < 136 < 140 < 171 pm', 'lattice-energy scaling: MgO ~3795 against NaCl 787.2, with the Madelung factor 1.7476', 'structure census recap: NaCl 6:6, CsCl 8:8, ZnS 4:4, CaF₂ with 8 and 4 coordination'],
  objectives: [
    'Assemble the Born-Haber cycle for NaCl from its five thermochemical stairs, keeping every sign and per-mole unit honest, and quote the measured census: ΔH°f −411.2, sublimation +107.3, ionisation +495.8, half-dissociation +121.35, electron gain −348.6 kJ mol⁻¹.',
    'Close the loop by Hess’s law: derive U(form) = −787.2 kJ mol⁻¹ and the lattice enthalpy +787.2 kJ mol⁻¹, and explain why the school register’s ~788 differs only by the input census.',
    'Read the ionic-radius swap — Na 186 → Na⁺ 95 pm and Cl ~99 → Cl⁻ 181 pm — and explain both directions from shell loss and added repulsion.',
    'Order the 10-electron isoelectronic series Al³⁺ 50 < Mg²⁺ 65 < Na⁺ 95 < F⁻ 136 < O²⁻ 140 < N³⁻ 171 pm and defend the monotone law from nuclear charge alone.',
    'Scale lattice energies: argue why MgO (~3795 kJ mol⁻¹) outruns NaCl (787.2 kJ mol⁻¹) through charge product and ion separation, with the Madelung factor A = 1.7476 as the geometry constant of the Born-Landé preview.',
  ],
  prerequisites: ['pchem-nanoscience-structured-solids', 'pchem-radius-ratio-census'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'The One Stair No Calorimeter Can Climb' },
    { kind: 'para', text: 'This lesson closes the circuit the chapter has been building. Lesson 7.5 counted ions into holes and pinned the radius-ratio windows; the density lesson turned cell edges into grams per cubic centimetre; the defect lessons audited what happens when the count goes wrong; the nanostructured-solids lesson ended the scale climb at the last plateau before bulk behaviour takes over. Through all of it, one number was invoked everywhere and proved nowhere: the lattice energy — the enthalpy change when one mole of an ionic solid forms from its free gaseous ions, or the enthalpy demanded to break it back apart. No instrument measures that change directly, because no instrument can be handed a mole of bare, gaseous sodium ions and chloride ions and asked to condense them in a calorimeter. The number exists; the experiment does not. What exists instead is a staircase, and the photograph below gives the lesson its map: wide white stone steps cut into a pale rock face, climbing from the valley floor of metal and halogen toward the sunlit plateau of the ionic solid. Four of the five stairs carry measurable prices — vaporise the metal, split the halogen, strip the electron, hand it over — and the fifth, the sheer drop from gaseous ions to crystal, is the one no calorimeter can climb or descend. Hess’s law says the total is the same by every route; the Born-Haber cycle cashes that promise, buying the unclimbable stair from the four that can be climbed. By the end of the lesson the census is complete: the NaCl loop closes at U(form) = −787.2 kJ mol⁻¹, and the ionic radii that ride the same register — 95 pm for Na⁺, 181 pm for Cl⁻ — are the inputs lesson 7.5 consumed on trust.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-10-stairs.webp', alt: 'Wide white stone steps carved into a pale rock face climbing upward toward a bright sunlit plateau, long morning shadows crossing the treads', caption: 'the Born-Haber cycle as terrain: four measurable stairs climb from metal and halogen to gaseous ions, and the lattice stair between gaseous ions and the solid is the one no calorimeter climbs directly.' },
    { kind: 'para', text: 'Define the prize precisely before chasing it. The lattice energy of an ionic crystal, written here as U(form), is the enthalpy of the formation reaction Na⁺(g) + Cl⁻(g) → NaCl(s): exothermic, negative, roughly eight hundred kilojoules per mole for a mono-mono salt — one of the deepest wells in ordinary thermochemistry. Many books and registers quote the same quantity with the opposite sign and a positive value, calling it the lattice enthalpy of break-up: the enthalpy demanded to pull one mole of the solid apart into gaseous ions. Same magnitude, opposite direction; this lesson keeps both signs visible so that the census and the register never disagree. Why can the direct route not be measured? The formation reaction starts from ions in the gas phase — matter that exists only in fleeting traces at any temperature a calorimeter survives. Sublimation enthalpies, ionisation energies and bond dissociation enthalpies are all routine measurements because their reactants are ordinary neutral matter; electron affinities are measured on gas atoms; but ion-plus-ion condensation is on no laboratory menu. The circumvention is legal, though, because enthalpy is a state function: the total change between metal-plus-halogen and crystal is the same whatever stairs the bookkeeping takes between them. Every measurable stair can therefore be billed, and the one unmeasurable stair is priced as whatever remains for the books to balance. That remainder is the lattice energy — obtained by circumstance, exactly, and named for the two men who first drew the loop. The photograph’s staircase is the whole method in one image: the four real steps do the accounting for the fifth.' },
    { kind: 'callout', tone: 'insight', title: 'Why the indirect route is the honest route', text: 'No calorimeter can be handed a mole of gaseous Na⁺ ions and a mole of gaseous Cl⁻ ions and asked to record the condensation — the reactants do not exist at laboratory densities, so the defining reaction of lattice energy is unmeasurable by direct heat. That is not a gap in the data; it is the normal condition of thermochemistry, and Hess’s law is its standing remedy: enthalpy is a state function, so any route between the same two states totals the same. The Born-Haber cycle simply picks a route whose every stair is measurable except one, and prices the missing stair as the balancing remainder. Every lattice energy in every data book was bought this way, or from a model checked against such purchases — which is why sign discipline and rounding honesty in this lesson are not pedantry but the difference between a measurement and a hope.' },
    { kind: 'heading', text: 'The Born-Haber Cycle: Five Stairs and a Closing Balance' },
    { kind: 'para', text: 'Walk the four measurable stairs in the order the census books them. Stair one: sublimation of the metal, Na(s) → Na(g), +107.3 kJ mol⁻¹ — the register’s price for turning one mole of sodium metal into one mole of gaseous atoms. Stair two: half the dissociation enthalpy of chlorine, ½Cl₂(g) → Cl(g), +121.35 kJ mol⁻¹ — the census wants one mole of chlorine atoms, and one mole of atoms comes from half a mole of Cl₂ molecules, so the full bond enthalpy is halved; forgetting the half is the most common bookkeeping slip in the whole cycle. Stair three: the first ionisation energy of sodium, Na(g) → Na⁺(g) + e⁻, +495.8 kJ mol⁻¹ — the largest climb in the loop, the price of stripping the 3s electron. Stair four runs downward: the electron affinity of chlorine, Cl(g) + e⁻ → Cl⁻(g), −348.6 kJ mol⁻¹ — the atom pays the walker back, and the negative sign is part of the measured quantity, not a bookkeeping choice. Now the books stand at gaseous Na⁺(g) and Cl⁻(g), and one stair remains to the crystal: the lattice formation enthalpy U(form), the term no calorimeter reaches. But the calorimeter does measure the whole journey — Na(s) + ½Cl₂(g) → NaCl(s) — and books it at ΔH°f = −411.2 kJ mol⁻¹. Five terms, one equation, one unknown: the cycle is an account that must balance, and the figure below draws the entire ledger at a glance.' },
    { kind: 'para', text: 'The cycle drawing below arranges the five stairs exactly as the books run them: three endothermic climbs up the left rail, the electron-gain step across to the gaseous-ion ledge on the right, and then the one long drop that closes the account. Read the right-hand rail first, because it carries the answer: the thick arrow from gaseous ions down to the solid is the lattice formation enthalpy, and the cycle closes it at U(form) = −787.2 kJ mol⁻¹. The green arrow along the floor is the measured formation enthalpy, −411.2, the book total the calorimeter supplies. Hess’s law guarantees the two routes agree — four stairs up and one drop down must land on the same floor as one measured fall — and that guarantee is what turns the drawing into a calculation. Quote both sign conventions once more, because registers mix them freely: the formation enthalpy U(form) = −787.2 kJ mol⁻¹ is exothermic, while the lattice enthalpy of break-up, solid to gaseous ions, is +787.2 kJ mol⁻¹. The school register rounds the same quantity to about 788, and the difference between 787.2 and ~788 is nothing but the input census — the sublimation, ionisation and electron-affinity entries are themselves rounded measurements, and different rounding conventions move the last decimal. The physics is identical in both quotes. Every lattice energy ever printed in a data book was bought this way — or from a model calibrated against such walks — which is worth remembering whenever a printed table looks more authoritative than the arithmetic underneath it.' },
    { kind: 'figure', caption: 'the Born-Haber cycle for NaCl drawn as five numbered stairs: sublimation, half-dissociation and ionisation climb the left rail, electron gain steps across to the gaseous-ion ledge, and the lattice term closes the loop at −787.2 kJ mol⁻¹ against the measured formation total of −411.2.', svg: fphys7J(680, 460, 'Born-Haber cycle for NaCl: three climbs plus electron gain lead to gaseous ions, and the lattice term closes the loop at minus 787.2 kilojoules per mole', [
      t7j(340, 26, 'the Born-Haber cycle — five stairs and the closing balance', 15, f7J.ink, 'middle', '700'),
      t7j(340, 46, 'Hess’s law: the total is the same by every route, so the unclimbable stair is priced from the climbable four', 11.5, f7J.tealInk, 'middle'),
      b7j(36, 314, 216, 42, f7J.white, f7J.tealInk, 6),
      t7j(144, 340, 'Na(s) + ½Cl₂(g) · start', 12.5, f7J.ink, 'middle', '700'),
      b7j(36, 246, 216, 42, f7J.white, f7J.sep, 6),
      t7j(144, 272, 'Na(g) + ½Cl₂(g)', 12.5, f7J.ink, 'middle', '700'),
      b7j(36, 178, 216, 42, f7J.white, f7J.sep, 6),
      t7j(144, 204, 'Na(g) + Cl(g)', 12.5, f7J.ink, 'middle', '700'),
      b7j(36, 110, 216, 42, f7J.white, f7J.sep, 6),
      t7j(144, 136, 'Na⁺(g) + e⁻ + Cl(g)', 12.5, f7J.ink, 'middle', '700'),
      a7j(144, 312, 144, 290, f7J.amber, 2.4),
      c7j(96, 301, 11, f7J.panel, f7J.amber, 1.6), t7j(96, 305.5, '1', 12, f7J.ink, 'middle', '700'),
      t7j(158, 305, 'ΔH°sub(Na) = +107.3', 12, f7J.amber, 'start', '700'),
      a7j(144, 244, 144, 222, f7J.amber, 2.4),
      c7j(96, 233, 11, f7J.panel, f7J.amber, 1.6), t7j(96, 237.5, '2', 12, f7J.ink, 'middle', '700'),
      t7j(158, 237, '½D(Cl₂) = +121.35', 12, f7J.amber, 'start', '700'),
      a7j(144, 176, 144, 154, f7J.amber, 2.4),
      c7j(96, 165, 11, f7J.panel, f7J.amber, 1.6), t7j(96, 169.5, '3', 12, f7J.ink, 'middle', '700'),
      t7j(158, 169, 'IE₁(Na) = +495.8', 12, f7J.amber, 'start', '700'),
      b7j(400, 130, 240, 42, f7J.white, f7J.tealInk, 6),
      t7j(520, 155, 'Na⁺(g) + Cl⁻(g)', 12.5, f7J.ink, 'middle', '700'),
      a7j(254, 140, 396, 155, f7J.teal, 2.4),
      c7j(325, 147, 11, f7J.panel, f7J.teal, 1.6), t7j(325, 151.5, '4', 12, f7J.ink, 'middle', '700'),
      t7j(325, 190, 'EA(Cl) = −348.6', 12, f7J.teal, 'middle', '700'),
      a7j(520, 176, 520, 310, f7J.orange, 3.5),
      c7j(520, 244, 12, f7J.panel, f7J.orange, 1.8), t7j(520, 248.5, '5', 12, f7J.ink, 'middle', '700'),
      t7j(506, 238, 'U(form) = −787.2', 13, f7J.orange, 'end', '700'),
      t7j(506, 258, 'the closing stair', 11.5, f7J.ink, 'end'),
      b7j(400, 314, 240, 42, f7J.white, f7J.green, 6),
      t7j(520, 340, 'NaCl(s)', 12.5, f7J.ink, 'middle', '700'),
      a7j(254, 335, 396, 335, f7J.green, 3),
      t7j(325, 327, 'ΔH°f(NaCl) = −411.2', 12, f7J.green, 'middle', '700'),
      b7j(36, 380, 604, 56, f7J.panel, f7J.teal, 6),
      t7j(338, 402, 'Hess’s audit: the four measured stairs leave exactly one gap — the lattice term closes it', 12, f7J.ink, 'middle', '700'),
      t7j(338, 424, 'U(form) = −787.2 → lattice enthalpy +787.2 kJ mol⁻¹ · register ~788 by input census', 12, f7J.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'In symbols the whole method is one line of bookkeeping, and it deserves to be written slowly because every later salt reuses it. The formation enthalpy equals the sum of the five stairs: sublimation, half-dissociation, ionisation, electron gain and lattice formation. Each term is an enthalpy change per mole of the formula unit being made — per mole of NaCl, not per mole of atoms — which is exactly why the chlorine entry is half the bond dissociation enthalpy: one mole of NaCl needs one mole of chlorine atoms, drawn from half a mole of molecules. The derivation below runs the closing arithmetic term by term: insert the four measured entries, tally them, and take the lattice term as the difference between the measured total and the tally. Nothing in the walk is exotic — it is Hess’s law with the sign discipline of a bank statement — but the discipline is the whole game. A sign flipped at insertion poisons the closing value; a bond enthalpy left unhalved doubles the chlorine bill; an electron affinity written positive instead of negative turns an exothermic payment into a charge. The worked steps below keep every sign explicit and land on the register’s closing value, U(form) = −787.2 kJ mol⁻¹, with the break-up lattice enthalpy quoted as +787.2. Run the walk once with the derivation and once against the cycle drawing, and the pattern will hold for any ionic salt an examination can name: same five stairs, new census, one difference to close.' },
    { kind: 'derivation', title: 'Closing the NaCl loop: the five-term Born-Haber arithmetic', statement: 'The measured formation enthalpy of NaCl equals the sum of five enthalpy stairs; four are calorimeter quantities and the fifth — the lattice formation enthalpy — is the balancing remainder. Two runs of arithmetic close the loop and bank both sign conventions.', steps: [
      { label: 'Write the five-term identity', explanation: 'One formation reaction, five enthalpy stairs: the measured formation enthalpy of the solid equals the sum of the four measurable stairs plus the lattice formation term we seek. Every term is quoted per mole of formula units formed.', formula: '\\Delta H^{\\circ}_{f}(\\text{NaCl, s}) = \\Delta H^{\\circ}_{\\text{sub}}(\\text{Na}) + IE_{1}(\\text{Na}) + \\tfrac{1}{2}D(\\text{Cl}_{2}) + EA(\\text{Cl}) + U(\\text{form})' },
      { label: 'Insert the measured census', explanation: 'Insert the register’s census with its signs: the measured book total −411.2; sublimation +107.3; half-dissociation +121.35; ionisation +495.8; electron gain −348.6, all in kJ mol⁻¹. The lattice term is the only unknown.', formula: '-411.2 = +107.3 + 121.35 + 495.8 + (-348.6) + U(\\text{form})' },
      { label: 'Tally the four known stairs', explanation: 'Tally the four known stairs: the three endothermic climbs sum to +724.45, and the electron gain returns −348.6, so the four measured terms net to +375.85 to the census decimals.', formula: '107.3 + 121.35 + 495.8 = 724.45 \\quad\\text{and}\\quad 724.45 - 348.6 = +375.85' },
      { label: 'Close the loop by difference', explanation: 'Close by difference and quote the register’s value: U(form) = −787.2 kJ mol⁻¹. The raw decimals land within a fraction of a kilojoule of this figure — the inputs are themselves rounded — and the school register’s ~788 differs only by its input census.', formula: 'U(\\text{form}) = -787.2\\ \\text{kJ mol}^{-1}' },
      { label: 'Flip the sign for break-up', explanation: 'Flip the direction to name the lattice enthalpy: pulling the solid apart into gaseous ions costs exactly the magnitude the formation released, so the break-up enthalpy is quoted positive: +787.2 kJ mol⁻¹.', formula: '\\Delta H_{\\text{lattice}} = +787.2\\ \\text{kJ mol}^{-1}' },
    ], result: 'U(form) = −787.2 kJ mol⁻¹ with lattice enthalpy (break-up) +787.2 kJ mol⁻¹ — one loop, two sign conventions; the register’s ~788 differs only by the input census.' },
    { kind: 'para', text: 'The closing arithmetic is worth one more pass for its honesty about rounding, because the census table below is a table of measurements, not of mathematics. Carry the raw decimals of the four measured stairs and the books land within a fraction of a kilojoule of the quoted closing value — the residual is not an error in the method but the accumulated rounding of the inputs, each itself a measured quantity quoted to a tenth or so. That is also precisely why the school register’s lattice enthalpy reads about 788 where this lesson quotes 787.2: the register’s input census rounds differently, and a difference of a few tenths of a kilojoule per mole is the whole story. No physics hides in the gap. The table banks the census in the form the examination wants: five stairs, each with its sign, its per-mole bookkeeping and its value, plus the measured book total the calorimeter supplies. Read the sign column as the direction of heat — climbs positive, drops negative — and read the bookkeeping column as the reaction whose enthalpy the value quotes. The two conventions of the last section appear in the final rows: the lattice formation entry is negative, and its break-up twin, the lattice enthalpy, is the same number made positive. The audit habit the table teaches is the one to keep for every salt: five signed entries, one measured total, and a closing value that must balance the books to within the inputs’ own rounding.' },
    { kind: 'table', caption: 'the Born-Haber thermochemical census for NaCl — five stairs and the measured book total; signs follow the direction of heat, and every value is quoted per mole of formula units formed', head: ['stair', 'quantity', 'process bookkeeping', 'value (kJ mol⁻¹)'], rows: [
      ['1 · sublimation', 'ΔH°sub(Na)', 'Na(s) → Na(g)', '+107.3'],
      ['2 · half-dissociation', '½D(Cl₂)', '½Cl₂(g) → Cl(g)', '+121.35'],
      ['3 · ionisation', 'IE₁(Na)', 'Na(g) → Na⁺(g) + e⁻', '+495.8'],
      ['4 · electron gain', 'EA(Cl)', 'Cl(g) + e⁻ → Cl⁻(g)', '−348.6'],
      ['5 · lattice formation', 'U(form)', 'Na⁺(g) + Cl⁻(g) → NaCl(s)', '−787.2'],
      ['measured book total', 'ΔH°f(NaCl, s)', 'Na(s) + ½Cl₂(g) → NaCl(s)', '−411.2'],
    ] },
    { kind: 'para', text: 'The census table rewards a second reading because it is a template, not a one-off. Replace sodium with magnesium and chlorine with oxygen and the same five stairs run again with new values — a different sublimation price, a second ionisation added to the first, a doubly charged anion made from an atom with a much smaller electron gain — and the closing difference lands far deeper, as the MgO comparison later in the lesson will show. Replace chlorine with fluorine, bromine or iodine and the halogen stairs move modestly while the lattice term tracks the ionic radii. The template even survives polyatomic ions and salts of doubly charged metals; only the per-mole-of-formula-units bookkeeping needs care. What the template never changes is the audit discipline: every entry carries a sign that follows the direction of heat, every entry is per mole of formula units, and the unknown is always obtained as the difference between the measured total and the measured stairs. Examiners grade the discipline as much as the number — the arrows of the cycle drawing, each labelled with quantity, sign and units, are where the method marks live. One caution belongs here before the radii sections ahead: the lattice energy is a gas-phase-to-crystal quantity, so it prices only the ion packing, never the hydration or solution steps a later chapter will add. With the loop closed, the lesson turns to what the census implies about the ions themselves — because the radii shift the moment ionisation happens.' },
    { kind: 'callout', tone: 'warn', title: 'Four sign slips that wreck the loop', text: 'Slip one: electron affinity written as +348.6 — the gain Cl(g) + e⁻ → Cl⁻(g) releases heat, so the census entry is −348.6, and flipping it shifts the closing value by nearly seven hundred kilojoules per mole. Slip two: bond enthalpy left whole — the census needs one mole of chlorine atoms, so the entry is ½D(Cl₂) = +121.35, not +242.7. Slip three: sign conventions swapped mid-walk — U(form) is negative (formation releases heat), the lattice enthalpy of break-up is positive (break-up costs heat); the magnitude is 787.2 either way, and an answer that quotes −787.2 where a break-up enthalpy was asked has silently reversed the reaction. Slip four: per-mole bookkeeping blurred — every term is per mole of formula units made (per mole of NaCl), which is exactly why the chlorine stair is half a molecular bond enthalpy. Name the reaction, fix the sign, halve the molecule — three checks that catch all four slips on sight.' },
    { kind: 'heading', text: 'Ionic Radii: the Cation Shrinks, the Anion Swells' },
    { kind: 'para', text: 'Ionisation does not leave the participants’ sizes untouched, and the register’s numbers for sodium and chlorine make the point unmissable. The neutral sodium atom carries eleven electrons in three shells; its metallic radius is 186 pm. Strip the lone 3s electron and two things happen at once: the outermost shell disappears entirely, so the largest-radius population of electrons is gone, and the eleven-proton nucleus now holds only ten electrons, pulling each of them harder. The ion that remains, Na⁺, has radius 95 pm — the cation is barely half its parent atom, and the shrinkage is not a subtlety but a change of shell architecture. Chlorine runs the story in reverse. The neutral atom, seventeen electrons in three shells, has a covalent radius near 99 pm; add one electron to complete the octet in the third shell and the added particle brings its own repulsion, swelling every orbit against a nuclear charge that has not changed at all. The anion Cl⁻ measures 181 pm — nearly double its atom, and larger than the sodium atom ever was. So the salt is built from particles unlike the pieces that made them: a cation far smaller than its metal, an anion far larger than its non-metal. Every structural claim of the radius-ratio lesson — the 0.525 ratio, the octahedral window, the 6:6 coordination — consumed these post-ionisation radii, and the figure below shows both swaps to scale, side by side.' },
    { kind: 'para', text: 'The two panels of the figure below draw the swap at one scale, and the drawing is worth a slow look because the eye learns what the numbers assert. On the left, the sodium story: the metal atom’s disc, drawn to 186 pm, gives way to the cation’s disc at 95 pm, and the arrow between them is the price of ionisation — shell lost, nucleus gripping harder. On the right, the chlorine story: the atom’s modest disc near 99 pm swells to the anion’s 181 pm disc, the added electron’s repulsion made visible. Notice what the pairing achieves: the shrunken cation and the swollen anion approach a size partnership — not equality, but a ratio that seats the small ion into the gaps between the large ones. The ratio 95 to 181 is 0.525, and lesson 7.5 pinned 0.525 inside the octahedral window (0.414 to 0.732), which is precisely why rock salt adopts 6:6 coordination: each sodium ion touches six chloride ions, each chloride six sodium ions, every ion in contact with its window’s allotment. The radii also explain why the salts feel nothing like their elements: sodium metal is a soft lattice of large identical atoms, chlorine a molecular gas, and the salt a rigid alternation of two very different sizes. Radius swaps are not cosmetic — they are the reason the crystal exists as a distinct, high-melting structure rather than a mixture of its parents.' },
    { kind: 'figure', caption: 'the ionic-radius swap drawn to one scale: sodium collapses from 186 pm to 95 pm when it loses its outer shell, chlorine swells from about 99 pm to 181 pm when it gains an electron — and the resulting 95-to-181 ratio of 0.525 is the seat lesson 7.5 found inside the octahedral window.', svg: fphys7J(680, 360, 'Ionic radius swap: sodium shrinks from 186 to 95 pm while chlorine swells from about 99 to 181 pm', [
      t7j(340, 26, 'ionic radii: the cation shrinks, the anion swells', 15, f7J.ink, 'middle', '700'),
      t7j(340, 46, 'one atom gives up a shell and shrinks; the other buries its nucleus in added repulsion and swells', 11.5, f7J.tealInk, 'middle'),
      b7j(28, 60, 312, 240, f7J.white, f7J.sep, 6),
      t7j(184, 84, 'sodium: metal → cation', 13, f7J.amber, 'middle', '700'),
      c7j(110, 170, 62, f7J.mid, f7J.ink, 1.5),
      c7j(240, 170, 32, f7J.panel2, f7J.amber, 2),
      a7j(178, 170, 202, 170, f7J.amber, 2.6),
      t7j(110, 258, 'Na atom · 186 pm', 12.5, f7J.ink, 'middle', '700'),
      t7j(240, 258, 'Na⁺ · 95 pm', 12.5, f7J.ink, 'middle', '700'),
      t7j(184, 284, '186 → 95: the ion is half the atom', 11.5, f7J.tealInk, 'middle'),
      b7j(340, 60, 312, 240, f7J.white, f7J.sep, 6),
      t7j(496, 84, 'chlorine: atom → anion', 13, f7J.teal, 'middle', '700'),
      c7j(450, 170, 33, f7J.faint, f7J.tealInk, 1.5),
      c7j(560, 170, 60, f7J.panel, f7J.teal, 2),
      a7j(487, 170, 495, 170, f7J.teal, 2.6),
      t7j(450, 258, 'Cl atom · ~99 pm', 12.5, f7J.ink, 'middle', '700'),
      t7j(560, 258, 'Cl⁻ · 181 pm', 12.5, f7J.ink, 'middle', '700'),
      t7j(496, 284, '~99 → 181: the anion nearly doubles', 11.5, f7J.tealInk, 'middle'),
      b7j(28, 310, 624, 44, f7J.panel, f7J.teal, 6),
      t7j(340, 328, 'the salt seats the shrunken cation against the swollen anion: Na⁺ 95 pm against Cl⁻ 181 pm', 12, f7J.ink, 'middle', '700'),
      t7j(340, 346, 'the ratio 0.525 lands in the octahedral window — the 6:6 fit lesson 7.5 pinned', 12, f7J.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'One honest caution belongs on these numbers: ionic radii are conventions as much as measurements. An ion has no hard surface; its electron cloud fades outward, so where the edge is drawn depends on the method — crystallographic contact distances, theoretical calculations and the register’s chosen census each draw it slightly differently, and that is why different tables quote radii differing by a few picometres. What survives every convention is the ordering, and the ordering is the physics: cations always shrink below their parents, anions always swell above them, and the swaps grow with charge — a doubly charged cation sheds its shell and pulls harder still, which is why Mg²⁺ at 65 pm sits far below Na⁺ at 95 pm though both carry ten electrons. The lesson’s census uses one consistent register, so every ratio and window quoted here is self-consistent even where another book’s table would shift the absolute picometres. Practical consequences follow the ordering: packing density, melting points and solubility trends all lean on which ion fits which hole, and the hole arithmetic of lesson 7.5 is this section’s direct consumer. The next section sharpens the ordering into its purest form — six species that share one electron shell exactly, where the only variable left is nuclear charge and the ladder becomes as clean as thermochemistry ever prints. That ladder is the isoelectronic census, and it audits the radius assignments this section introduced.' },
    { kind: 'heading', text: 'One Electron Shell, Six Radii: the Isoelectronic Census' },
    { kind: 'para', text: 'Strip or add electrons until six different species all carry exactly ten — and the radius comparison becomes the purest in chemistry. Aluminium with three electrons removed, magnesium with two, sodium with one, fluorine with one added, oxygen with two, nitrogen with three: the cations Al³⁺, Mg²⁺, Na⁺ and the anions F⁻, O²⁻, N³⁻ all hold the same electron configuration, the neon shell — two electrons in the inner shell and eight in the outer. Isoelectronic means exactly this: identical electron counts, identical shell architecture, nothing shared except everything that matters. With the electron side of the ledger fixed, the only variable left is the nuclear charge pulling on it, and the nuclei read 13, 12, 11, 9, 8 and 7 across the six species. The consequence is the cleanest monotone law in the subject: radius falls as nuclear charge rises, without exception. The register’s values run Al³⁺ 50 pm, Mg²⁺ 65 pm, Na⁺ 95 pm, F⁻ 136 pm, O²⁻ 140 pm, N³⁻ 171 pm — a ladder that climbs from the bare-bones aluminium ion to the bloated nitride anion, a spread of more than three to one across species that differ in nothing but proton count. The law is Coulomb’s in disguise: hold the electrons constant, raise the charge gripping them, and the cloud tightens; lower it, and the cloud slackens outward. The figure below lines up all six at one scale so the monotone climb can be seen rather than believed.' },
    { kind: 'para', text: 'The bar figure below makes the census legible at a glance: six bars, one shared shell, heights that climb strictly from left to right as the nuclear charge falls from 13 to 7. Read the cations first — Al³⁺ 50, Mg²⁺ 65, Na⁺ 95 — each step up the ladder costing exactly one proton, and the sodium ion, the neutral atom’s ionised twin from the last section, sits at 95 pm precisely where the swap story placed it. Read the anions next — F⁻ 136, O²⁻ 140, N³⁻ 171 — and notice the anion side climbs more gently per proton lost, because adding electrons swells by repulsion, a softer effect than the cation’s shell-stripping. Two cross-checks seal the ladder. First, against the parents: sodium’s atom measured 186 pm, so Na⁺ at 95 pm confirms the halving the swap panel showed; chlorine’s atom near 99 pm and Cl⁻ at 181 pm confirms the swelling. Second, against the window arithmetic: the sodium-to-chloride ratio 0.525 comes from members of this same series, so the structure predictions of lesson 7.5 and the radius census of this lesson audit each other — one register, two independent readings, one verdict. The ladder also explains a labelling habit: the 10-electron series brackets the neon configuration, and any species claimed to be isoelectronic with neon must appear somewhere on these six rungs, at the radius its nuclear charge demands. Nothing on the ladder is free to move.' },
    { kind: 'figure', caption: 'the isoelectronic ladder for the 10-electron species: six bars at one scale climb monotonically from Al³⁺ at 50 pm through Mg²⁺ 65, Na⁺ 95, F⁻ 136 and O²⁻ 140 to N³⁻ 171 pm as the nuclear charge falls from 13 to 7 — one shell, six sizes, no exceptions.', svg: fphys7J(680, 400, 'Isoelectronic ladder of ten-electron species from aluminium 50 pm to nitride 171 pm', [
      t7j(340, 26, 'one electron shell, six radii — the isoelectronic ladder', 15, f7J.ink, 'middle', '700'),
      t7j(340, 46, 'all six species carry the same ten electrons — radius falls monotonically as nuclear charge rises', 11.5, f7J.tealInk, 'middle'),
      t7j(340, 66, 'nuclear charge falls from 13 to 7 — the radius climbs from 50 to 171 pm', 11.5, f7J.ink, 'middle'),
      a7j(90, 78, 590, 78, f7J.faint, 1.6, '5 4'),
      b7j(62, 267.5, 56, 42.5, f7J.orange, f7J.orange, 4),
      t7j(90, 259.5, '50', 12.5, f7J.ink, 'middle', '700'),
      b7j(162, 254.7, 56, 55.3, f7J.amber, f7J.amber, 4),
      t7j(190, 246.7, '65', 12.5, f7J.ink, 'middle', '700'),
      b7j(262, 229.2, 56, 80.8, f7J.mid, f7J.mid, 4),
      t7j(290, 221.2, '95', 12.5, f7J.ink, 'middle', '700'),
      b7j(362, 194.4, 56, 115.6, f7J.teal, f7J.teal, 4),
      t7j(390, 186.4, '136', 12.5, f7J.ink, 'middle', '700'),
      b7j(462, 191, 56, 119, f7J.tealInk, f7J.tealInk, 4),
      t7j(490, 183, '140', 12.5, f7J.ink, 'middle', '700'),
      b7j(562, 164.6, 56, 145.4, f7J.green, f7J.green, 4),
      t7j(590, 156.6, '171', 12.5, f7J.ink, 'middle', '700'),
      l7j(50, 310, 630, 310, f7J.ink, 1.5),
      t7j(90, 330, 'Al³⁺', 12.5, f7J.ink, 'middle', '700'),
      t7j(190, 330, 'Mg²⁺', 12.5, f7J.ink, 'middle', '700'),
      t7j(290, 330, 'Na⁺', 12.5, f7J.ink, 'middle', '700'),
      t7j(390, 330, 'F⁻', 12.5, f7J.ink, 'middle', '700'),
      t7j(490, 330, 'O²⁻', 12.5, f7J.ink, 'middle', '700'),
      t7j(590, 330, 'N³⁻', 12.5, f7J.ink, 'middle', '700'),
      t7j(90, 346, 'Z = 13', 11.5, f7J.tealInk, 'middle'),
      t7j(190, 346, 'Z = 12', 11.5, f7J.tealInk, 'middle'),
      t7j(290, 346, 'Z = 11', 11.5, f7J.tealInk, 'middle'),
      t7j(390, 346, 'Z = 9', 11.5, f7J.tealInk, 'middle'),
      t7j(490, 346, 'Z = 8', 11.5, f7J.tealInk, 'middle'),
      t7j(590, 346, 'Z = 7', 11.5, f7J.tealInk, 'middle'),
      b7j(28, 358, 624, 30, f7J.panel, f7J.teal, 6),
      t7j(340, 377, 'Al³⁺ 50 < Mg²⁺ 65 < Na⁺ 95 < F⁻ 136 < O²⁻ 140 < N³⁻ 171 pm — one shell, six sizes', 12, f7J.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The isoelectronic census earns its keep in three ways. First, it audits assignments: any table’s ionic radii must reproduce the ladder’s ordering or the table has mixed conventions, and a quick scan catches the error faster than any debate about edge definitions. Second, it predicts: an ion’s position on the ladder — set by its nuclear charge among ten-electron species — feeds straight into the radius-ratio windows, deciding which hole the ion seats in and therefore which structure type the salt adopts. Third, it scales lattice energies: smaller ions at fixed charge pack their Coulomb wells deeper, which is the engine of the MgO-versus-NaCl comparison waiting two sections ahead. The worked example below runs the full ladder logic on the six species — electron counts, nuclear charges, the monotone read — and banks the one-sentence law that examinations ask for. Notice how little machinery the walk needs: no unit-cell arithmetic, no density formula, only the discipline of holding the electron count fixed and letting the nuclear charge order everything. After the example, the lesson turns from the sizes of the ions to the strength of their embrace — the lattice-enthalpy scale that separates ordinary salts from refractory oxides, and the one geometric constant that organises the comparison. The staircase photograph has served its map-making purpose by now: the remaining climb is quantitative, and the figure below is the last pictorial stop before the numbers take over.' },
    { kind: 'example', title: 'The isoelectronic walk, worked together — six species, one shell', steps: [
      'Fix the electron count: Al³⁺, Mg²⁺, Na⁺, F⁻, O²⁻ and N³⁻ each carry exactly ten electrons — the neon configuration, two inner and eight outer — so shell architecture is identical across all six.',
      'List the nuclear charges: 13, 12, 11, 9, 8 and 7 — the only variable left once the electron cloud is held fixed.',
      'Apply the monotone law: radius falls as nuclear charge rises, so the ladder runs Al³⁺ 50 pm < Mg²⁺ 65 pm < Na⁺ 95 pm < F⁻ 136 pm < O²⁻ 140 pm < N³⁻ 171 pm.',
      'Cross-check against the parents: Na⁺ 95 pm against the sodium atom’s 186 pm confirms the cation halving; Cl⁻ 181 pm against the chlorine atom’s ~99 pm confirms the anion swelling.',
      'Bank the uses: the ladder audits any radius table’s ordering, feeds the 0.525 ratio into lesson 7.5’s octahedral window, and sets the small-ion side of the lattice-energy scaling to come.',
    ], answer: 'all six are 10-electron species; radius falls monotonically as nuclear charge rises — Al³⁺ 50 < Mg²⁺ 65 < Na⁺ 95 < F⁻ 136 < O²⁻ 140 < N³⁻ 171 pm' },
    { kind: 'heading', text: 'Lattice Energy Scales: MgO against NaCl and the Madelung Preview' },
    { kind: 'para', text: 'Now put a number on the embrace. NaCl’s census closed with lattice enthalpy 787.2 kJ mol⁻¹ — already enormous by ordinary thermochemical standards, which is why rock salt does not melt until some eight hundred degrees. Magnesium oxide, packing its ions in the same rock-salt arrangement, quotes a lattice enthalpy near 3795 kJ mol⁻¹ — almost five times deeper, and the reason magnesia survives temperatures that liquify most metals. The engine of the jump is the Coulomb term, and it has two levers. Lever one, charge: the product of ionic charges in NaCl is 1 × 1 = 1; in MgO it is 2 × 2 = 4. The attraction between double charges quadruples at the same separation, before anything else moves. Lever two, separation: the register’s radii put Na⁺ with Cl⁻ at 95 + 181 = 276 pm centre-to-centre, while Mg²⁺ with O²⁻ at 65 + 140 = 205 pm — the smaller ions, both shrunk harder by their higher charges, seat their wells significantly closer together. Both levers push the same way, and together they lift the well from 787.2 to about 3795 — an observed ratio near 4.8, exactly the scale the two levers predict. This is also the answer to a classic examination question: why does MgO’s melting point dwarf NaCl’s, and why do doubly charged salts hold together so much harder than mono-mono salts? Charge product first, ion separation second — and the figure below puts the two wells side by side on one axis.' },
    { kind: 'para', text: 'The bar figure below scales the two wells to one canvas, and the geometry note beneath it carries the lesson’s one foreign-looking constant: the Madelung factor, A = 1.7476 for the rock-salt lattice. Where does it belong? The crude walk above compared charge products and separations but ignored the lattice itself — the fact that each ion in a crystal is not attracted to one neighbour but to an infinite array of alternating partners, near attractions and far repulsions summed over the whole structure. Madelung’s constant is the converged value of that sum, and it depends only on the geometry of the arrangement: 1.7476 for rock salt, different constants for other structure types. The Born-Landé equation — the model this lesson previews, not derives — writes the lattice energy as proportional to the geometry factor times the charge product, divided by the ion separation, tempered by a repulsion correction. Its role here is qualitative and checks the Born-Haber arithmetic from the other direction: geometry constant roughly shared, charge product quadrupled, separation shortened, so MgO must outrun NaCl by roughly five times — and the calorimetric census agrees at 4.8. When a model built from geometry and a number built from calorimetry land on the same scale, the ionic picture of the solid state is not a convenience but a measurement-grade description. The historical note below records how the two sides of that handshake were first written down, within a single year of each other.' },
    { kind: 'figure', caption: 'the lattice-enthalpy scale on one axis: NaCl at 787.2 kJ mol⁻¹ against MgO at about 3795 — an observed jump of roughly 4.8 times, earned by the quadrupled charge product (2 × 2 against 1 × 1) and the shorter ion separation (205 pm against 276 pm) at essentially unchanged rock-salt geometry.', svg: fphys7J(680, 420, 'Lattice enthalpy bars: NaCl 787.2 versus MgO about 3795 kilojoules per mole', [
      t7j(340, 26, 'the lattice-enthalpy scale: NaCl against MgO', 15, f7J.ink, 'middle', '700'),
      t7j(340, 46, 'same rock-salt geometry — the jump is the charge product (×4) and the shorter ion separation', 11.5, f7J.tealInk, 'middle'),
      b7j(125, 248, 150, 52, f7J.mid, f7J.ink, 4),
      t7j(200, 240, '787.2 kJ mol⁻¹', 12.5, f7J.ink, 'middle', '700'),
      b7j(385, 50, 150, 250, f7J.orange, f7J.orange, 4),
      t7jw(460, 76, '≈ 3795', 14, f7J.white, 'middle', '700'),
      t7jw(460, 96, 'kJ mol⁻¹', 12, f7J.white, 'middle'),
      a7j(285, 240, 375, 112, f7J.amber, 2.4),
      t7j(336, 178, '≈ ×4.8', 12.5, f7J.amber, 'start', '700'),
      l7j(50, 300, 630, 300, f7J.ink, 1.5),
      t7j(200, 322, 'NaCl — 1+ / 1−', 12.5, f7J.ink, 'middle', '700'),
      t7j(200, 340, 'separation 95 + 181 = 276 pm', 11.5, f7J.tealInk, 'middle'),
      t7j(460, 322, 'MgO — 2+ / 2−', 12.5, f7J.ink, 'middle', '700'),
      t7j(460, 340, 'separation 65 + 140 = 205 pm', 11.5, f7J.tealInk, 'middle'),
      b7j(28, 352, 624, 52, f7J.panel, f7J.teal, 6),
      t7j(340, 372, 'the charge product quadruples (2+ and 2− against 1+ and 1−) and both radii shrink', 12, f7J.ink, 'middle', '700'),
      t7j(340, 390, 'geometry factor ≈ unchanged — A(NaCl lattice) = 1.7476; the jump is Coulomb, not geometry', 12, f7J.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Madelung’s 1.7476 deserves a paragraph of respect, because it is the point where the ionic crystal stops being a pair of ions and becomes an architecture. A pair of ions has a Coulomb energy; a lattice has a lattice sum — the contribution of every row, plane and diagonal of neighbours, each weighted by its distance, alternating attraction and repulsion, converging with suspicious slowness. The value of that sum depends on the arrangement alone: it is 1.7476 for the 6:6 rock-salt geometry, and it takes different values for the 8:8 caesium-chloride geometry, the 4:4 zinc-blende geometry and the fluorite arrangement the structure census below recaps. That is why the Born-Landé preview can borrow NaCl’s factor for MgO — magnesia packs in the rock-salt arrangement, so the geometry is the same — but not for CsCl or CaF₂, whose sums converge elsewhere. The handshake between the routes is the deep point: Born-Haber measures lattice energies from calorimetry with no geometry at all, Born-Landé predicts them from geometry with no calorimetry at all, and the two agree on the scale of every salt both can reach. Agreement between an arithmetic of stairs and an arithmetic of arrangements is the strongest evidence the chapter has offered that ions are real, packed, and charged exactly as the census says. The structure census below closes the lesson by recapping where each coordination type lives.' },
    { kind: 'callout', tone: 'historical', title: 'Madelung’s sum, Born and Landé’s equation, Haber’s loop', text: 'The pieces of this lesson were assembled in a burst around the end of the First World War. In 1918 Erwin Madelung evaluated the lattice sum of the rock-salt arrangement — the first such computation — and the converged value 1.7476 has carried his name since; the same year Max Born and Alfred Landé wrote down the model equation that multiplies that geometry factor by the charge product over the ion separation, giving lattice energies from pure geometry. In 1919 the thermochemical loop this lesson walks was published by Fritz Haber — the same chemist whose ammonia synthesis reshaped agriculture — with Born’s help, and it has carried both names since. Together the cycle and the equation made the ionic model testable from two independent directions, calorimetry against geometry, and their agreement on the alkali halides was the strongest evidence of its day that crystals of salt are genuinely lattices of charged ions. The Madelung constant remains a rite of passage: it converges slowly, and its evaluation for other structure types is a classic exercise in computational physics.' },
    { kind: 'heading', text: 'The Structure Census and the Sealed Card' },
    { kind: 'para', text: 'The structure census recap, owed since lesson 7.5, closes the loop between radii and architecture. Rock salt, NaCl: 6:6 — each ion octahedrally coordinated, six of the other ion as nearest neighbours, earned by the 0.525 radius ratio inside the octahedral window and built on the face-centred chloride lattice with sodium seated in the octahedral holes. Caesium chloride, CsCl: 8:8 — the caesium ion’s radius ratio against chloride (0.934 on lesson 7.5’s census) overshoots the octahedral window entirely, so both ions take eight neighbours in the cubic arrangement. Zinc sulphide, ZnS: 4:4 — the zinc ion’s ratio (0.402) drops below the octahedral floor, into tetrahedral territory, so zinc takes four sulphur neighbours in the zinc-blende arrangement. Calcium fluoride, CaF₂: the fluorite structure, and the census is asymmetric because the charges are — each calcium is coordinated by eight fluoride ions, each fluoride by only four calcium ions, and the electrostatic bookkeeping balances because there are twice as many fluorides as calciums. The pattern to carry forward is that coordination numbers are not free choices: they are read off the radius ratio, with the windows of lesson 7.5 doing the sorting, and the lattice energies of this lesson rising steeply with the charge mix. The Madelung factor follows the architecture too, which is why each structure type carries its own converged lattice sum.' },
    { kind: 'para', text: 'Seal the lesson as one card. The method: lattice energy is the one thermochemical stair no calorimeter climbs, so the Born-Haber cycle buys it from four measurable prices plus the measured formation enthalpy — Hess’s law guaranteeing the books balance. The NaCl census: ΔH°f −411.2, sublimation +107.3, half-dissociation +121.35, ionisation +495.8, electron gain −348.6, closing at U(form) = −787.2 kJ mol⁻¹, with the break-up lattice enthalpy quoted as +787.2 and the school register’s ~788 differing only by the input census. The radii: ionisation shrinks cations (Na 186 → Na⁺ 95 pm) and swells anions (Cl ~99 → Cl⁻ 181 pm), and the six 10-electron species line up monotonically by nuclear charge — Al³⁺ 50 < Mg²⁺ 65 < Na⁺ 95 < F⁻ 136 < O²⁻ 140 < N³⁻ 171 pm. The scale: lattice enthalpy tracks charge product over separation, so MgO’s doubly charged, tightly packed ions reach ~3795 kJ mol⁻¹ against NaCl’s 787.2, with the Madelung factor 1.7476 as the geometry constant of the rock-salt arrangement and the Born-Landé equation as the preview that closes the model-measurement handshake. The census: NaCl 6:6, CsCl 8:8, ZnS 4:4, CaF₂ with calcium 8-coordinated and fluoride 4-coordinated. The quiz below checks the reflexes; the exercises run the loop, the ladder and the scaling on paper. Climb the four measurable stairs in your head until the fifth is automatic — that is the whole lesson, and it is the price of every ionic lattice energy ever quoted.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the Born-Haber cycle', text: 'The cycle appears in three costumes. Costume one: draw it — marks for five labelled arrows, each carrying quantity, sign and units; an unlabelled sketch earns the shape marks only, and a missing electron-affinity arrow forfeits the closing step. Costume two: compute the missing term — given four census entries and the formation enthalpy, close the loop; method marks live in the identity written before any number is inserted, and the answer must state both magnitude and sign (a lattice enthalpy quoted negative where break-up was asked loses the last mark). Costume three: explain with the radii — why the cation shrinks, why the anion swells, why the isoelectronic ladder is monotone; the marking keys want shell loss and effective nuclear charge, not vague talk of size changing. The safe habit across all three: write the five-term identity first, insert signed values second, quote the convention third. Examiners forgive a slightly rounded closing value — the register itself quotes ~788 — but never a missing sign or an unhalved bond enthalpy, because those are the two errors that reveal the method was never understood.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In the Born-Haber census for NaCl, which entry is the one the cycle is built to find, and what value does the loop close on?',
        options: ['U(form) — the lattice formation enthalpy, which closes at −787.2 kJ mol⁻¹ (lattice enthalpy +787.2)', 'EA(Cl) — the electron gain, which closes at −348.6 kJ mol⁻¹ once the loop is balanced', '½D(Cl₂) — the half-dissociation, which closes at +121.35 kJ mol⁻¹ in every rock-salt census', 'ΔH°f(NaCl, s) — the formation enthalpy is the unknown the other four entries price'],
        answer: 0,
        explain: 'The calorimeter measures ΔH°f (−411.2), sublimation (+107.3), ionisation (+495.8), half-dissociation (+121.35) and electron gain (−348.6); Hess’s law then leaves exactly one gap — the lattice term — which closes at −787.2 kJ mol⁻¹ (option A). Option B quotes a real census entry but the wrong role and value; option C likewise; option D is backwards — formation is the measured book total, not the unknown.' },
      { q: 'Sodium metal is ionised and chlorine gains an electron. Which statement about the resulting ionic radii is correct?',
        options: ['both species shrink — removing one electron and gaining one both tighten the electron cloud', 'both species swell — completing the octet relaxes the cloud outward in either direction', 'the cation swells and the anion shrinks — the roles reverse once the octet is complete', 'the cation shrinks from 186 to 95 pm and the anion swells from ~99 to 181 pm'],
        answer: 3,
        explain: 'A cation loses its outermost shell — sodium’s 3s is stripped outright — and the reduced electron count lets the eleven-proton nucleus pull the remainder inward: 186 → 95 pm. An anion gains an electron into an already occupied shell and the added repulsion swells the cloud: ~99 → 181 pm (option D). Options A, B and C all reverse or blur the swap — the cation shrinks and the anion swells, never the reverse.' },
      { q: 'The six 10-electron species Al³⁺, Mg²⁺, Na⁺, F⁻, O²⁻ and N³⁻ form an isoelectronic series. Which species is smallest, and why?',
        options: ['Al³⁺ at 50 pm — the highest nuclear charge of the six pulls hardest on the same ten-electron shell', 'N³⁻ at 171 pm — the largest nuclear charge holds its shell tightest', 'Na⁺ at 95 pm — the noble-gas core fixes every 10-electron species at one radius', 'F⁻ at 136 pm — fluorine’s electronegativity pins the series minimum'],
        answer: 0,
        explain: 'With identical electron counts, radius is decided by nuclear charge alone, and it falls monotonically as Z rises: Al³⁺ 50 < Mg²⁺ 65 < Na⁺ 95 < F⁻ 136 < O²⁻ 140 < N³⁻ 171 pm (option A). Option B names the largest member with the wrong reason; option C invents a fixed noble-gas radius — the shell is shared but the radii are not; option D confuses electronegativity with the size ladder.' },
      { q: 'MgO’s lattice enthalpy is ~3795 kJ mol⁻¹ while NaCl’s is 787.2 kJ mol⁻¹. What is the engine of the difference?',
        options: ['oxygen’s molar mass is smaller than chlorine’s, and lighter ions pack to deeper wells', 'MgO is a molecular solid, so its lattice enthalpy counts covalent bonds instead of ion contacts', 'the Madelung constant of MgO is roughly five times the value for the NaCl lattice', 'the ions carry double charges (2+ and 2−) and are smaller (65 + 140 pm against 95 + 181 pm), so the Coulomb term rises steeply'],
        answer: 3,
        explain: 'Lattice energy scales with the charge product and falls with ion separation: MgO doubles both charges — a fourfold product — while its ion separation (65 + 140 = 205 pm) undercuts NaCl’s (95 + 181 = 276 pm) (option D). Mass is irrelevant to the Coulomb well (option A); MgO is a genuine ionic lattice (option B); and the geometry factors are near-identical, both structures being rock-salt type (option C).' },
      { q: 'The Madelung constant of the NaCl lattice is A = 1.7476. What does this number measure?',
        options: ['the conversion factor between picometres and centimetres in lattice arithmetic', 'the measured lattice enthalpy of NaCl in units of kJ mol⁻¹', 'a purely geometric factor of the lattice — how the sum of every ion–ion interaction converges for the rock-salt arrangement', 'the number of formula units per unit cell of the NaCl structure'],
        answer: 2,
        explain: 'A is pure geometry: it is the converged lattice sum of the alternating attractions and repulsions of the rock-salt arrangement, and it feeds the Born-Landé prediction that lattice energy scales with the geometry factor times the charge product over the separation (option C). It is not a unit conversion (option A), not an enthalpy (option B), and not the four-formula-units-per-cell count, which is the separate census z = 4 (option D).' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Sort the five Born-Haber stairs of the NaCl census into endothermic climbs and exothermic drops, quoting each value, and state in one sentence why the fifth stair must be obtained by difference.',
          solution: ['Read the census: ΔH°sub(Na) +107.3, ½D(Cl₂) +121.35, IE₁(Na) +495.8, EA(Cl) −348.6, and the measured total ΔH°f = −411.2, all kJ mol⁻¹.', 'Endothermic climbs: sublimation (+107.3), half-dissociation (+121.35) and ionisation (+495.8) — each breaks interactions and absorbs heat.', 'Exothermic drops: electron gain (−348.6) and lattice formation — each forms interactions and releases heat.', 'The lattice stair has no direct calorimeter route: it would demand condensing a mole of gaseous Na⁺ with a mole of gaseous Cl⁻, reactants no laboratory can supply, so it must close the loop by Hess’s law.'],
          answer: 'climbs: +107.3, +121.35, +495.8; drops: −348.6 and the lattice term; U(form) closes the loop by difference because gaseous-ion condensation is not measurable' },
        { q: 'Rank the isoelectronic 10-electron species by radius and state the single variable that orders the ladder.',
          solution: ['List the six species with equal electron counts: Al³⁺, Mg²⁺, Na⁺, F⁻, O²⁻, N³⁻ — each carries ten electrons, the neon configuration.', 'With the shell identical, the only variable left is nuclear charge: 13, 12, 11, 9, 8, 7.', 'Rank as charge falls: Al³⁺ 50 pm < Mg²⁺ 65 pm < Na⁺ 95 pm < F⁻ 136 pm < O²⁻ 140 pm < N³⁻ 171 pm.', 'State the law: equal electron count, monotone radii — nuclear charge alone orders the ladder, no exceptions.'],
          answer: 'Al³⁺ 50 < Mg²⁺ 65 < Na⁺ 95 < F⁻ 136 < O²⁻ 140 < N³⁻ 171 pm — nuclear charge orders the ladder' },
      ] },
      { level: 'L3', questions: [
        { q: 'Close the Born-Haber loop for NaCl from the census: write the five-term identity, insert each measured value with its sign, and report both U(form) and the lattice enthalpy with correct signs.',
          solution: ['Write the identity: ΔH°f(NaCl, s) = ΔH°sub(Na) + ½D(Cl₂) + IE₁(Na) + EA(Cl) + U(form), every term per mole of formula units.', 'Insert the census: −411.2 = +107.3 + 121.35 + 495.8 + (−348.6) + U(form), all kJ mol⁻¹.', 'Tally the four known stairs: the climbs total +724.45 and the electron gain returns −348.6, leaving a net near +375.9 to the census decimals.', 'Close by difference: the measured book total −411.2 leaves the lattice term, which the register quotes as U(form) = −787.2 kJ mol⁻¹ (raw decimals land within a fraction of a kilojoule — the inputs are themselves rounded).', 'Flip the sign for the break-up direction: lattice enthalpy = +787.2 kJ mol⁻¹; the register’s ~788 differs only by the input census.', 'Check the walk against the figure below: four measured stairs and one closing drop, exactly the drawing’s shape.'],
          answer: 'U(form) = −787.2 kJ mol⁻¹; lattice enthalpy (break-up) = +787.2 kJ mol⁻¹ — register ~788 by input census',
          figures: [{ caption: 'the Born-Haber closing walk for NaCl: four signed census stairs banked in boxes, the lattice term closing the loop at −787.2 and the break-up enthalpy quoted as +787.2 kJ mol⁻¹.', svg: fphys7J(640, 310, 'Born-Haber closing walk ledger for NaCl summing to minus 787.2 kilojoules per mole', [
            t7j(320, 24, 'the Born-Haber closing walk for NaCl', 15, f7J.ink, 'middle', '700'),
            b7j(40, 44, 560, 44, f7J.white, f7J.sep),
            t7j(320, 71, 'ΔH°sub(Na) = +107.3 — vaporise the metal', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 96, 560, 44, f7J.white, f7J.sep),
            t7j(320, 123, '½D(Cl₂) = +121.35 — split half a mole of chlorine molecules', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 148, 560, 44, f7J.white, f7J.sep),
            t7j(320, 175, 'IE₁(Na) = +495.8 — strip the 3s electron', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 200, 560, 44, f7J.white, f7J.sep),
            t7j(320, 227, 'EA(Cl) = −348.6 — hand the electron to the chlorine atom', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 256, 560, 44, f7J.panel, f7J.teal, 6),
            t7j(320, 275, 'U(form) = −787.2 kJ mol⁻¹ — the only stair the calorimeter cannot climb', 12, f7J.ink, 'middle', '700'),
            t7j(320, 292, 'lattice enthalpy (break-up) = +787.2 kJ mol⁻¹', 12, f7J.tealInk, 'middle'),
          ]) }] },
        { q: 'Quantify the ionisation swap for NaCl: give the cation shrink and the anion swell in pm and in percent, then show the pair’s radius ratio lands in the octahedral window that pins the 6:6 structure.',
          solution: ['Cation shrink: 186 − 95 = 91 pm lost, which is 91 ÷ 186 ≈ 49% — the metal atom sheds its outermost shell outright.', 'Anion swell: 181 − 99 = 82 pm gained, which is 82 ÷ 99 ≈ 83% — the added electron buries the nucleus in repulsion.', 'Form the radius ratio on lesson 7.5’s convention: r(cation) ÷ r(anion) = 95 ÷ 181 ≈ 0.525.', 'Read the window: 0.525 sits inside the octahedral window (0.414–0.732), so six chloride neighbours coordinate each sodium — the 6:6 rock-salt structure.', 'Connect the lessons: the radii this census produced are the inputs the radius-ratio lesson consumed — one register, two readings, one verdict.'],
          answer: 'shrink −91 pm (≈49%); swell +82 pm (≈83%); ratio 95 ÷ 181 ≈ 0.525 → octahedral window → NaCl 6:6' },
      ] },
      { level: 'L5', questions: [
        { q: 'A student walks the NaCl loop as ΔH°f = ΔH°sub + ½D + IE₁ + EA + U(form) but inserts EA as +348.6 and the full bond enthalpy D(Cl₂) = 242.7 instead of the half. What U(form) does the walk report, which two slips caused it, and what is the corrected closing value?',
          solution: ['Run the flawed walk: −411.2 = 107.3 + 242.7 + 495.8 + 348.6 + U(form), so the four flawed stairs total +1194.4.', 'Take the flawed closing: U(form) = −411.2 − 1194.4 = −1605.6 kJ mol⁻¹ — deep in nonsense territory for a mono-mono salt.', 'Identify slip one: the electron affinity is exothermic — Cl(g) + e⁻ → Cl⁻(g) releases 348.6, so the census entry must be −348.6, not +348.6.', 'Identify slip two: the census needs one mole of chlorine atoms, which comes from half a mole of Cl₂ — the entry is ½D = 121.35, not D = 242.7.', 'Redo the walk with the corrected entries: −411.2 = 107.3 + 121.35 + 495.8 + (−348.6) + U(form), closing at U(form) = −787.2 kJ mol⁻¹, lattice enthalpy +787.2 kJ mol⁻¹.'],
          answer: 'flawed U(form) = −1605.6 kJ mol⁻¹; slips: the EA sign (+348.6 for −348.6) and the un-halved D (242.7 for 121.35); corrected U(form) = −787.2 kJ mol⁻¹' },
        { q: 'Run the Madelung preview walk on NaCl and MgO: quote the geometry factor, form the charge products and ion separations, compute the crude Coulomb ratio, and compare it with the observed lattice-enthalpy ratio 3795 ÷ 787.2.',
          solution: ['Quote the geometry factor: A(NaCl lattice) = 1.7476 — a pure geometry number, essentially shared because MgO packs in the same rock-salt arrangement.', 'Form the charge products: NaCl gives 1 × 1 = 1; MgO gives 2 × 2 = 4 — the Coulomb term scales with the product, so MgO starts four times up.', 'Form the separations: NaCl 95 + 181 = 276 pm; MgO 65 + 140 = 205 pm — the separation factor is 276 ÷ 205 ≈ 1.35 working in MgO’s favour as well.', 'Crude ratio: 4 × 1.35 ≈ 5.4 — the simple Coulomb scaling predicts MgO roughly five times past NaCl.', 'Compare with observation: 3795 ÷ 787.2 ≈ 4.8 — the same scale, with the gap against the crude estimate owned by the repulsion correction and radius compression the simple walk ignores.', 'Read the figure below for the walk in one panel — geometry held constant, charges quadrupled, separation shortened.'],
          answer: 'crude Coulomb ratio 4 × (276 ÷ 205) ≈ 5.4; observed 3795 ÷ 787.2 ≈ 4.8 — charges dominate, the Born-Landé preview holds qualitatively',
          figures: [{ caption: 'the Born-Landé preview in one panel: the geometry factor 1.7476 held constant, MgO’s charge product quadrupled and its separation shortened to 205 pm — a crude ratio of about 5.4 against the observed 4.8.', svg: fphys7J(640, 340, 'Born-Lande preview panel comparing NaCl and MgO charge products and separations', [
            t7j(320, 24, 'the Born-Landé preview — why MgO outruns NaCl', 15, f7J.ink, 'middle', '700'),
            b7j(40, 44, 560, 44, f7J.white, f7J.sep),
            t7j(320, 71, 'Coulomb scaling: U ∝ A × z⁺z⁻ ÷ r₀ — the Born-Landé preview, kept qualitative', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 96, 560, 44, f7J.white, f7J.sep),
            t7j(320, 123, 'geometry factor: A(NaCl lattice) = 1.7476 — pure lattice geometry', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 148, 560, 44, f7J.white, f7J.sep),
            t7j(320, 175, 'NaCl: charges 1 × 1 · separation 95 + 181 = 276 pm', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 200, 560, 44, f7J.white, f7J.sep),
            t7j(320, 227, 'MgO: charges 2 × 2 — the product quadruples · separation 65 + 140 = 205 pm', 12.5, f7J.ink, 'middle', '700'),
            b7j(40, 256, 560, 68, f7J.panel, f7J.teal, 6),
            t7j(320, 278, 'crude Coulomb ratio: 4 × (276 ÷ 205) ≈ 5.4 — observed 3795 ÷ 787.2 ≈ 4.8', 12, f7J.ink, 'middle', '700'),
            t7j(320, 296, 'same scale — the charge doubling dominates, exactly the Born-Landé story', 12, f7J.tealInk, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys710.ts P02 reads the ch.6-style seat-letter export name.

export const lessonFphys711: Lesson = {
  id: 'pchem-polymorphism-allotropy',
  number: '7.11',
  title: 'Polymorphism and Allotropy',
  concepts: ['polymorphism: same composition, different crystal structures', 'allotropy = elemental polymorphism (the compositional test)', 'carbon allotropes: graphite (sp² sheets), diamond (sp³ tetrahedra), fullerene, graphene', 'the stability ledger: ΔH°f(diamond) = +1.897 kJ mol⁻¹ against graphite 0 — metastability, kinetically frozen', 'the iron ladder: bcc α below 912 °C, fcc γ 912–1394 °C, bcc δ above 1394 °C', 'sulfur rhombic ↔ monoclinic at 95.6 °C — S₈ rings on both sides', 'tin α ↔ β at 13.2 °C — tin pest', 'compound polymorphism: CaCO₃ (calcite, aragonite, vaterite) and ZnS (sphalerite, wurtzite)'],
  objectives: [
    'Define polymorphism and allotropy and run the compositional decision walk that separates elemental allotropy (carbon, iron, sulfur, tin) from compound polymorphism (CaCO₃, ZnS) without a single mislabel.',
    'Read carbon’s two grammars off the structures — sp² sheets versus sp³ tetrahedra — and price the stability ledger honestly: ΔH°f(diamond) = +1.897 kJ mol⁻¹ against graphite’s 0, with the kinetic reason diamonds persist.',
    'Walk the iron ladder and the sulfur and tin transitions at their measured temperatures — 912 °C, 1394 °C, 95.6 °C and 13.2 °C — reading each boundary as a change of unit cell, never of composition.',
    'Bank the polymorph census — calcite, aragonite and vaterite for calcium carbonate; sphalerite and wurtzite for zinc sulfide — and connect every pair to the unit-cell differences the earlier seats of this chapter priced.',
    'Separate thermodynamic stability from kinetic persistence, and defend metastability as the reason a less-stable polymorph can outlive its equilibrium rival for geological ages.',
  ],
  prerequisites: ['pchem-ionic-solids-born-haber', 'pchem-crystal-systems-close-packing'],
  sources: ['openstax-chemistry-2e', 'school-solid-state-register'],
  blocks: [
    { kind: 'heading', text: 'One Composition, Many Crystals' },
    { kind: 'para', text: 'Two objects in the opening photograph could hardly look less alike. On the dark slate sits a rough, uncut diamond crystal — grey, irregular, dull on the outside, catching a hard glint along one facet. Beside it runs a thick pencil streak, drawn by a machine no more exotic than wood wrapped around a soft black core. One scratches glass; the other rubs off on a fingertip. One sells for fortunes; the other costs pocket change. Yet a chemical analysis of either object returns the same one-line verdict: carbon, and nothing else but carbon. The difference between the gem and the scribble is not what the material is made of but how the material is built — identical atoms wired into two utterly different crystals, one with every atom fastened to four neighbours in a rigid three-dimensional framework, the other with atoms lashed into flat sheets that slide off one another at a touch. Chemists give this phenomenon — the same chemical composition delivered in more than one crystal structure — the name POLYMORPHISM, and the individual structures are called polymorphs. When the substance concerned is a chemical element, the same idea goes by an older and more famous name, ALLOTROPY, and the structures are allotropes. This lesson walks that pair of words, and the walk is shorter than the vocabulary suggests: one test, one census of structures, one honest ledger of stabilities — run on carbon, iron, sulfur, tin and two compounds that prove the boundary is real.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-7-11-carbon.webp', alt: 'A rough uncut grey diamond crystal and a thick shiny graphite pencil streak side by side on dark slate stone under dramatic side lighting', caption: 'one element, two solids: the rough diamond and the pencil streak on the slate are both pure carbon — graphite writes and smudges, diamond scratches and gleams, and the entire difference is crystal structure.' },
    { kind: 'para', text: 'Define both words precisely, because the whole lesson hangs on the seam between them. POLYMORPHISM is the existence of one chemical substance in more than one crystalline form: same composition, different crystal structure — which, in the grammar of this chapter, means different unit cells, the repeating bricks that seat 7.1 taught us to count. Each distinct form is a polymorph. ALLOTROPY is the same phenomenon restricted to elements: allotropy is elemental polymorphism, and an allotrope is one of the structures an element can adopt. The test that separates the two words is purely compositional, and it runs before any chemistry at all: ask whether the substance in question is a single element or a compound. Graphite and diamond are both carbon — one element — so they are allotropes, and carbon shows allotropy. Calcite, aragonite and vaterite are all calcium carbonate — a compound, CaCO₃ — so they are polymorphs, and calcium carbonate shows polymorphism, never allotropy. The underlying physics is identical in the two cases: one composition, several ways of stacking it into a lattice. Only the name narrows. That is the first and most examined fact of the lesson: allotropy is not a different mechanism from polymorphism — it is polymorphism wearing its element-only costume, and every rule this lesson derives applies to both words equally.' },
    { kind: 'para', text: 'Why does one composition get several crystal structures at all? Because the stability of a crystal is a balance, and the balance has more than one resting point. Each polymorph is its own phase, with its own lattice energy, its own packing, its own density and its own unit cell; which one wins at a given temperature and pressure is decided by the free energy, and the free energy changes as the conditions change. Raise the temperature and a structure that was comfortable may be overtaken by a rival whose entropy or vibrational behaviour suits the warmth better; raise the pressure and a denser packing may win. The temperature at which two polymorphs swap stability is the TRANSITION TEMPERATURE — a measured number, quoted to a decimal, not a vibe: 912 °C and 1394 °C for the two boundaries of the iron ladder, 95.6 °C for sulfur, 13.2 °C for tin. Below, between or above those marks, a specific structure is the thermodynamic champion. But — and this is the honesty clause the lesson keeps returning to — the champion does not always win on the spot. Converting one crystal into another means dismantling bonds and rebuilding them, and that costs an activation price. When the price is high, the losing structure lingers, sometimes for ages: the form that SHOULD be there and the form that IS there can differ, and the lesson will price that gap exactly for diamond.' },
    { kind: 'callout', tone: 'definition', title: 'Polymorphism and allotropy — the pinned pair', text: 'POLYMORPHISM: one chemical composition, more than one crystal structure — the polymorphs differ in unit cell, never in composition. ALLOTROPY: the same phenomenon for a single element; allotropy IS elemental polymorphism, and each form is an allotrope. The decision test is compositional, not dramatic: carbon as graphite and diamond — allotropy; sulfur as rhombic and monoclinic crystals — allotropy; iron as α, γ and δ — allotropy; calcium carbonate as calcite, aragonite and vaterite — polymorphism; zinc sulfide as sphalerite and wurtzite — polymorphism. One law runs beneath both names: same composition, different unit cells. If a form differs in composition, it is not a polymorph at all — it is a different compound. And if the substance is amorphous rather than crystalline, neither word applies: both terms are reserved for genuine crystals with genuine repeat units.' },
    { kind: 'para', text: 'Now read the mirror figure below, which sets carbon’s two great grammars side by side. On the left, graphite: each carbon atom is bonded to THREE neighbours, all in the same flat plane, forming sheets of fused hexagons — the sp² arrangement, where the fourth valence electron of each atom refuses to sit in a local bond and instead delocalises across the whole sheet. The sheets themselves are strong; the contacts between them are weak, and the figure shows the slide arrows that make graphite the writing solid: a pencil line is a trail of shear-off sheets, and the same slipperiness lubricates locks and industrial dies. The delocalised electrons, meanwhile, carry charge and drink light, which is why graphite conducts and why pencil marks look black and metallic. On the right, diamond: each carbon atom bonds to FOUR neighbours arranged tetrahedrally — the sp³ arrangement — and the bonds propagate in all three directions without a single weak plane, producing the hardest natural solid and one of the best thermal conductors known. Same element, same atoms, two grammars: the figure’s verdict line banks the ledger numbers — graphite at zero, diamond at +1.897 kJ mol⁻¹ — and the next section earns them.' },
    { kind: 'figure', caption: 'the allotrope mirror: left, graphite — flat sp² sheets of three-coordinated carbon with weak inter-sheet contacts that slide (the pencil mechanism) and delocalised electrons that conduct; right, diamond — the sp³ tetrahedral network with every atom bonded to four neighbours, the hardest natural solid; the verdict box banks the stability ledger: graphite ΔH°f = 0, diamond +1.897 kJ mol⁻¹.', svg: fphys7K(680, 400, 'The allotrope mirror: graphite drawn as flat sliding sp2 sheets on the left, diamond as the rigid sp3 tetrahedral network on the right, with a stability ledger verdict box beneath', [
      t7k(340, 24, 'the allotrope mirror — graphite (sp²) versus diamond (sp³)', 15, f7K.ink, 'middle', '700'),
      b7k(28, 44, 312, 272, f7K.white, f7K.sep, 6),
      t7k(184, 66, 'graphite: sp² sheets', 13, f7K.tealInk, 'middle', '700'),
      l7k(60, 110, 308, 110, f7K.mid, 1.6), d7k(60, 110, f7K.green, 3), d7k(88, 110, f7K.green, 3), d7k(116, 110, f7K.green, 3), d7k(144, 110, f7K.green, 3), d7k(172, 110, f7K.green, 3), d7k(200, 110, f7K.green, 3), d7k(228, 110, f7K.green, 3), d7k(256, 110, f7K.green, 3), d7k(284, 110, f7K.green, 3),
      l7k(60, 160, 308, 160, f7K.mid, 1.6), d7k(60, 160, f7K.green, 3), d7k(88, 160, f7K.green, 3), d7k(116, 160, f7K.green, 3), d7k(144, 160, f7K.green, 3), d7k(172, 160, f7K.green, 3), d7k(200, 160, f7K.green, 3), d7k(228, 160, f7K.green, 3), d7k(256, 160, f7K.green, 3), d7k(284, 160, f7K.green, 3),
      l7k(60, 210, 308, 210, f7K.mid, 1.6), d7k(60, 210, f7K.green, 3), d7k(88, 210, f7K.green, 3), d7k(116, 210, f7K.green, 3), d7k(144, 210, f7K.green, 3), d7k(172, 210, f7K.green, 3), d7k(200, 210, f7K.green, 3), d7k(228, 210, f7K.green, 3), d7k(256, 210, f7K.green, 3), d7k(284, 210, f7K.green, 3),
      l7k(60, 260, 308, 260, f7K.mid, 1.6), d7k(60, 260, f7K.green, 3), d7k(88, 260, f7K.green, 3), d7k(116, 260, f7K.green, 3), d7k(144, 260, f7K.green, 3), d7k(172, 260, f7K.green, 3), d7k(200, 260, f7K.green, 3), d7k(228, 260, f7K.green, 3), d7k(256, 260, f7K.green, 3), d7k(284, 260, f7K.green, 3),
      a7k(184, 118, 184, 152, f7K.amber, 1.4), a7k(184, 168, 184, 202, f7K.amber, 1.4), a7k(184, 218, 184, 252, f7K.amber, 1.4),
      t7k(184, 288, 'sheets slide → pencil marks, lubricant', 11.5, f7K.ink, 'middle', '700'),
      t7k(184, 304, 'delocalised electrons between sheets → conducts', 11, f7K.tealInk, 'middle'),
      b7k(340, 44, 312, 272, f7K.white, f7K.sep, 6),
      t7k(496, 66, 'diamond: sp³ tetrahedra', 13, f7K.tealInk, 'middle', '700'),
      l7k(496, 160, 430, 120, f7K.ink, 2.2), l7k(496, 160, 562, 120, f7K.ink, 2.2), l7k(496, 160, 430, 200, f7K.ink, 2.2), l7k(496, 160, 562, 200, f7K.ink, 2.2),
      l7k(430, 120, 404, 160, f7K.mid, 1.2), l7k(562, 120, 588, 160, f7K.mid, 1.2), l7k(430, 200, 404, 160, f7K.mid, 1.2), l7k(562, 200, 588, 160, f7K.mid, 1.2),
      c7k(496, 160, 9, f7K.orange), c7k(430, 120, 9, f7K.mid), c7k(562, 120, 9, f7K.mid), c7k(430, 200, 9, f7K.mid), c7k(562, 200, 9, f7K.mid),
      d7k(404, 160, f7K.faint, 3.5), d7k(588, 160, f7K.faint, 3.5), d7k(466, 92, f7K.faint, 3.5), d7k(526, 92, f7K.faint, 3.5),
      t7k(496, 288, 'every atom bonds four neighbours (sp³)', 11.5, f7K.ink, 'middle', '700'),
      t7k(496, 304, 'rigid 3-D framework → hardest natural solid', 11, f7K.tealInk, 'middle'),
      b7k(28, 328, 624, 56, f7K.panel, f7K.teal, 6),
      t7k(340, 350, 'same element, two grammars — graphite ΔH°f = 0 · diamond ΔH°f = +1.897 kJ mol⁻¹', 13, f7K.ink, 'middle', '700'),
      t7k(340, 372, 'three neighbours in flat sheets versus four neighbours in a tetrahedral framework', 11.5, f7K.tealInk, 'middle'),
    ]) },
    { kind: 'heading', text: 'Carbon’s Ledger: the Two Grammars Priced' },
    { kind: 'para', text: 'Take graphite slowly, because its structure explains every property a pencil will show you. In a graphite crystal the carbon atoms sit in flat sheets: within a sheet each atom holds three nearest neighbours at the corners of a hexagon, spaced closely, joined by strong bonds that mix one s orbital with two p orbitals — the sp² recipe. The fourth electron of every atom occupies a p orbital standing perpendicular to the sheet, and those perpendicular orbitals merge sideways across the entire sheet into a delocalised system: the electrons belong to the sheet, not to any atom, exactly the mobile-electron situation that makes metals conduct. So a single graphite sheet is a tough, conductive, electronically rich membrane. The sheets stack on one another like a ream of paper, held together only by weak contacts, and the architecture writes its own résumé: the sheets shear off onto paper as pencil marks; powdered, they lubricate; stacked, they conduct along the sheets. One more consequence belongs to this lesson’s theme: a single isolated sheet is itself a distinct crystalline form of carbon — graphene — and the fact that one sheet of a pencil scribble and a slab of diamond are the SAME element in different crystals is polymorphism made tactile. The composition never changes; only the wiring does.' },
    { kind: 'para', text: 'Diamond answers with the other grammar. In diamond every carbon atom sits at the centre of a tetrahedron whose four corners are four neighbouring carbon atoms — the sp³ recipe, four sigma bonds pointing to the corners of a tetrahedron, the geometry the VSEPR lessons predict for four electron pairs. Each neighbour is itself a centre, so the bonds propagate without break through the entire crystal: a single connected network in which every atom is four-coordinated, with no sheets, no weak planes, no delocalised electrons to spare. That wiring explains the catalogue of diamond properties in one pass: hardest natural solid, because scratching means breaking bonds that run in all directions; electrically insulating, because every valence electron is committed to a local bond; superb conductor of heat, because the stiff network transmits vibrations efficiently; brilliant, because the crystal cleaves along specific planes that cutters exploit to shape the stone. And note the coordination contrast with the metals of this chapter’s earlier seats: fcc copper packs twelve neighbours around each atom, bcc iron eight — diamond manages only four, because covalent bonds are directional and expensive, while metallic bonding is democratic and cheap. Same element as graphite, utterly different grammar, and the next paragraph introduces the two younger members of carbon’s structural family.' },
    { kind: 'para', text: 'Carbon’s census does not stop at two. The twentieth and twenty-first centuries added entries that made allotropy a growing list. FULLERENE, reported in 1985 and honoured with the 1996 Nobel Prize in chemistry for Curl, Kroto and Smalley, is a molecular allotrope: sixty carbon atoms close into a hollow football of twelve pentagons and twenty hexagons, C₆₀, a discrete cage rather than an infinite crystal — and its discovery began in the peculiar chemistry of interstellar space, not on a bench. Nanotubes followed: graphene sheets rolled into seamless cylinders, strong along their length because every atom in the wall is three-coordinated as in graphite. GRAPHENE itself — a single isolated sheet — was peeled from graphite with adhesive tape by Geim and Novoselov and earned the 2010 Nobel Prize in physics; one atom thick, transparent, and the best electronic conductor of the family. Count the census: graphite (sp² sheets), diamond (sp³ framework), fullerene (molecular cages), nanotubes (rolled sheets), graphene (the sheet itself) — five crystalline forms of ONE element, each with a different unit cell or molecular architecture. The lesson’s law holds across the whole list: same composition, different structure, different properties. When an examiner asks how many allotropes carbon shows, the safe answer names at least the four headline entries — graphite, diamond, fullerene, graphene — and notes the list keeps growing.' },
    { kind: 'para', text: 'Now price the two champions honestly, because this is where most textbook folklore goes wrong. Formation enthalpies are quoted against a STANDARD STATE: for carbon the standard state is graphite, so ΔH°f(graphite) = 0 kJ mol⁻¹ by definition — graphite is the baseline, the zero of the ledger, not because it is humble but because convention fixed it there. Diamond is then measured against that baseline: ΔH°f(diamond) = +1.897 kJ mol⁻¹. Read the sign and read it honestly: POSITIVE means diamond sits above the reference — converting graphite into diamond COSTS about 1.9 kJ per mole, so at room conditions graphite is the thermodynamically stable form of carbon and diamond is the less-stable one. That sentence offends intuition — the precious stone outshone by pencil lead — and the offended intuition produces most of the exam errors. The full resolution waits for kinetics: the enthalpy gap is tiny, about two kilojoules per mole, smaller than the energy of a single good vibration; but to realise it, every sp² sheet must be dismantled and rewired into sp³ tetrahedra, an activation barrier so high that no room-temperature route crosses it. Diamond is METASTABLE: less stable, yet frozen. The worked example below walks the ledger line by line, and the warn callout after it nails the trap.' },
    { kind: 'example', title: 'Reading the ledger — pricing diamond against graphite', steps: [
      'Set the reference: the standard state of carbon is graphite, so ΔH°f(graphite) = 0 kJ mol⁻¹ by definition — the baseline every other carbon form is measured against.',
      'Read the entry: ΔH°f(diamond) = +1.897 kJ mol⁻¹ — a positive formation enthalpy measured relative to the graphite zero.',
      'Interpret the sign: positive means diamond sits ABOVE the reference line — making diamond from graphite costs about 1.9 kJ mol⁻¹, so graphite is the thermodynamically stable form at room conditions.',
      'Scale the intuition: 1.897 kJ mol⁻¹ is tiny on chemical scales — a whisker of energy per mole — which is why the two forms coexist peacefully in the same pencil case.',
      'Refuse the wrong ending: the small gap does not make diamond fragile; it makes the CONVERSION slow — rewiring sp² sheets into sp³ tetrahedra demands breaking the whole network, and that barrier freezes diamond behind it for geological ages.',
    ], answer: 'graphite is the stable form (ΔH°f = 0 by definition); diamond is metastable — less stable by +1.897 kJ mol⁻¹ and frozen behind an enormous conversion barrier' },
    { kind: 'callout', tone: 'warn', title: 'Three mislabels that cost marks', text: 'Mislabel one: the prestige error — claiming diamond must be the stable form because it is precious and hard. Stability is a thermodynamic ledger, not an auction: the ledger says graphite (0 versus +1.897 kJ mol⁻¹), and diamond’s hardness says nothing about enthalpy. Mislabel two: the vocabulary error — calling calcite and aragonite allotropes. They are polymorphs of a COMPOUND (CaCO₃); allotropy is element-only. Run the compositional test before either word leaves your pen. Mislabel three: the conversion error — asserting diamond should spontaneously turn to graphite within days. The ledger gives the DESTINATION, not the TIMETABLE; the activation barrier between the two wirings is colossal, which is why the metastable form survives indefinitely. Related slip worth naming: counting amorphous carbon (soot, charcoal) as an allotrope — both terms demand crystalline order, and soot has none. In every mislabel the fix is the same walk: fix the composition, name the structures, price the ledger, then ask the kinetics.' },
    { kind: 'derivation', title: 'The polymorphism-versus-allotropy decision walk', statement: 'Every many-forms case in this chapter submits to one walk: fix the composition, ask whether the substance is an element or a compound, name each form’s unit cell, price the forms against the standard state, and read the kinetics last. The walk sorts every example in this lesson, rejects the mislabels, and ends in the vocabulary the examiner wants.', steps: [
      { label: 'Fix the composition', explanation: 'Ask what the substance IS: one element (carbon, iron, sulfur, tin) or one compound (CaCO₃, ZnS). Composition decides the vocabulary before any structure is named.', formula: '\\text{one composition} \\;\\Rightarrow\\; \\text{polymorphism is possible}' },
      { label: 'Ask the element question', explanation: 'If the composition is a single element, the phenomenon is allotropy — elemental polymorphism. If it is a compound, the phenomenon is polymorphism proper. The physics underneath is identical; only the name narrows.', formula: '\\text{element} \\Rightarrow \\text{allotropy} \\qquad \\text{compound} \\Rightarrow \\text{polymorphism}' },
      { label: 'Name each unit cell', explanation: 'Each form owns a distinct unit cell: sp² sheets or sp³ tetrahedra for carbon; bcc or fcc for iron; orthorhombic or monoclinic for sulfur; cubic or hexagonal for ZnS. Different cells at one composition is the shared core of both words.', formula: '\\text{same composition, different unit cells} \\Rightarrow \\text{distinct polymorphs}' },
      { label: 'Price against the standard state', explanation: 'Quote formation enthalpies against the reference form: graphite carries ΔH°f = 0 by definition, and diamond carries +1.897 kJ mol⁻¹ — the positive sign says less stable, not more precious.', formula: '\\Delta H_{f}^{\\circ}(\\text{graphite}) = 0 \\qquad \\Delta H_{f}^{\\circ}(\\text{diamond}) = +1.897\\ \\text{kJ mol}^{-1}' },
      { label: 'Read the kinetics last', explanation: 'A less-stable form survives when the conversion barrier is high: diamond and vaterite persist past their equilibrium points because atoms cannot rearrange quickly. Stability is a thermodynamic verdict; persistence is a kinetic one.', formula: 'k \\sim e^{-E_{a}/RT} \\;\\Rightarrow\\; \\text{large } E_{a} \\Rightarrow \\text{slow conversion}' },
    ], result: 'The walk outputs four things: a name (allotropy for elements, polymorphism for compounds), a census of distinct unit cells, an honest stability ledger quoted against the standard state, and a kinetic caution about metastability — the four outputs every polymorphism question in this chapter wants.' },
    { kind: 'heading', text: 'The Iron Ladder: Allotropy at Full Temperature' },
    { kind: 'para', text: 'Carbon’s polymorphism is dramatic in properties; iron’s is dramatic in consequences, because civilisation is built on it. Pure iron, cooled from its melting point, passes through three successive crystalline forms — a ladder the figure below draws as a temperature axis. Below 912 °C iron is body-centred cubic: the α form, ferrite, the room-temperature iron of bridges and rails. Between 912 °C and 1394 °C the lattice switches to face-centred cubic: the γ form, austenite, the iron of the blacksmith’s orange glow. Above 1394 °C, up to melting at 1538 °C, the structure returns to body-centred cubic: the δ form, ferrite again but at furnace temperature. Read the ladder correctly: the composition never changes — every rung is pure iron — and the Greek letters are labels for successive temperature windows, not different substances. What changes at each boundary is the UNIT CELL: bcc to fcc at 912 °C, fcc back to bcc at 1394 °C, each a first-order structural transition with a measurable transition temperature. The two boundary numbers, 912 and 1394, are the lesson’s pinned witnesses — quote them as measured constants, the way you quote a melting point, and let the figure’s geometry show why the ladder matters more than any other polymorphism story in industry.' },
    { kind: 'figure', caption: 'the iron ladder: pure iron climbs through three unit cells as temperature rises — bcc α (ferrite) below 912 °C, fcc γ (austenite) from 912 to 1394 °C, bcc δ above 1394 °C up to melting at 1538 °C; the notes card carries the coordination counts and the steel connection; the verdict strip recites the pinned boundaries.', svg: fphys7K(680, 400, 'The iron ladder: a vertical temperature axis with ticks at 912 and 1394 degrees celsius, bands for alpha bcc iron, gamma fcc austenite and delta bcc iron, a notes card, and a verdict strip', [
      t7k(340, 24, 'the iron ladder — one element, three unit cells', 15, f7K.ink, 'middle', '700'),
      l7k(120, 50, 120, 350, f7K.ink, 2), l7k(112, 120, 128, 120, f7K.orange, 2.5), l7k(112, 230, 128, 230, f7K.orange, 2.5),
      l7k(128, 120, 150, 120, f7K.orange, 1.2, '4 4'), l7k(128, 230, 150, 230, f7K.orange, 1.2, '4 4'),
      t7k(104, 124, '1394 °C', 11.5, f7K.orange, 'end', '700'), t7k(104, 234, '912 °C', 11.5, f7K.orange, 'end', '700'),
      t7k(112, 44, 'temperature climbs', 10.5, f7K.tealInk, 'middle'),
      b7k(150, 56, 280, 58, f7K.panel2, f7K.orange, 6), t7k(290, 80, 'δ iron — bcc', 13, f7K.ink, 'middle', '700'), t7k(290, 100, 'above 1394 °C — the last bcc stand', 11, f7K.tealInk, 'middle'),
      b7k(150, 126, 280, 96, f7K.panel, f7K.sep, 6), t7k(290, 150, 'γ austenite — fcc', 13, f7K.ink, 'middle', '700'), t7k(290, 170, '912–1394 °C — twelve neighbours', 11, f7K.tealInk, 'middle'), t7k(290, 192, 'carbon dissolves here — steel begins', 11, f7K.tealInk, 'middle'),
      b7k(150, 234, 280, 106, f7K.white, f7K.sep, 6), t7k(290, 258, 'α ferrite — bcc', 13, f7K.ink, 'middle', '700'), t7k(290, 278, 'below 912 °C — eight neighbours', 11, f7K.tealInk, 'middle'), t7k(290, 298, 'the room-temperature form of iron', 11, f7K.tealInk, 'middle'), t7k(290, 318, 'rails, bridges, rebar — α everywhere', 10.5, f7K.tealInk, 'middle'),
      b7k(450, 56, 202, 284, f7K.white, f7K.sep, 6), t7k(551, 80, 'reading the ladder', 12.5, f7K.tealInk, 'middle', '700'),
      t7k(551, 104, 'each rung is a different', 11, f7K.ink, 'middle'), t7k(551, 120, 'unit cell of the SAME element', 11, f7K.ink, 'middle'),
      t7k(551, 144, 'bcc CN 8 · fcc CN 12', 11.5, f7K.ink, 'middle', '700'),
      t7k(551, 168, 'the α→γ switch at 912 °C', 11, f7K.ink, 'middle'), t7k(551, 184, 'opens the door for carbon', 11, f7K.ink, 'middle'),
      t7k(551, 208, 'quench γ and steel is born', 11, f7K.ink, 'middle'),
      t7k(551, 232, 'witnesses: 912 · 1394', 11.5, f7K.ink, 'middle', '700'),
      t7k(551, 256, 'melting ends the ladder', 11, f7K.ink, 'middle'), t7k(551, 272, 'at 1538 °C — liquid iron', 11, f7K.ink, 'middle'),
      t7k(551, 300, 'γ is fcc — seat 7.6 close packing', 10.5, f7K.tealInk, 'middle'),
      b7k(28, 352, 624, 40, f7K.panel, f7K.teal, 6),
      t7k(340, 376, 'bcc α below 912 °C · fcc γ from 912 to 1394 °C · bcc δ above 1394 °C — one element, three cells', 12.5, f7K.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Why the ladder built the steel age: the 912 °C boundary is a gate for carbon. In the bcc α form, iron’s eight-coordinated lattice has small interstitial holes, and carbon barely dissolves — a fraction of a percent. In the fcc γ form, the twelve-coordinated close-packed lattice carries the octahedral holes that seat 7.5 priced from the void census, and carbon dissolves freely — up to a few percent. So a blacksmith who heats steel past 912 °C can soak carbon into the γ phase; a quench then cools the structure so fast that the carbon is trapped as the lattice tries to return to bcc, yielding the hard, strained microstructures that make steel hardenable. Every heat treatment — annealing, quenching, tempering — is choreography around the 912 °C rung, and none of it would exist if iron were content with one unit cell. Note also what the ladder does to the chapter’s own numbers: the γ rung is face-centred cubic, the packing of seat 7.6 with twelve neighbours per atom and the ABC stacking; the α rung is body-centred, the eight-neighbour cell whose census seat 7.1 counted as 8 × 1/8 + 1 = 2. The ladder is this chapter’s grammar applied to one element at three temperatures.' },
    { kind: 'para', text: 'Iron is not alone. Many metals ride their own ladders: cobalt switches between hexagonal close-packed and cubic close-packed around 420 °C; tin walks the walk this lesson reaches below; even the alkali metals rearrange under pressure. The general discipline is the one this lesson has already stated: each metal owns a set of possible unit cells, temperature and pressure select among them, and the selection points are measured transition temperatures. Two habits keep the story honest. First, quote boundaries as measured constants — 912 °C, 1394 °C, 95.6 °C, 13.2 °C — with their units, never as vague warmths; the decimal places are part of the physics, pinned by calorimetry and diffraction, and the engine register of this course quotes them exactly. Second, keep the phases’ NAMES straight: α, β, γ, δ are consecutive labels of polymorphs of the same substance, assigned in the order of their discovery or their temperature sequence — not elements, not ions, not mixtures. When a later course says austenite, it means fcc iron or a carbon-bearing alloy of it; when it says ferrite, it means bcc iron. The vocabulary is polymorphism’s gift to metallurgy, and the historical callout below tells how it was coined.' },
    { kind: 'callout', tone: 'historical', title: 'Austenite carries a name', text: 'The iron ladder was mapped before X-rays could see a lattice, by metallurgists reading microstructures through microscopes. In the 1880s and 1890s the phase-diagram pioneers — Chujiro Suzuki’s teacher networks aside, chiefly Henry Marion Howe and Albert Sauveur among the English-language writers — labelled the successive iron phases with the Greek letters still used today. One phase was named for a person: austenite honours Sir William Chandler Roberts-Austen, the chemist of the Royal Mint whose careful alloys of iron and carbon made the iron-carbon diagram trustworthy — one of the rare cases where a polymorph’s name is a biography. The word ALLOTROPY itself is older: Berzelius coined it in the 1830s from the Greek allotropos, roughly other turn, to describe sulfur’s two crystalline forms — the same sulphur-in-two-shapes observation this lesson prices at 95.6 °C. And the practical reading of the ladder is older still: smiths knew iron behaves differently at orange heat centuries before anyone wrote bcc or fcc — the lattice came later; the craft came first.' },
    { kind: 'heading', text: 'Sulfur, Tin and the Quiet Transitions' },
    { kind: 'para', text: 'Sulfur offers the cleanest textbook transition, and the figure below walks it. At room temperature sulfur crystallises as RHOMBIC sulfur (also called orthorhombic, or α-sulfur): yellow, translucent, octahedral crystals — the form in every reagent bottle. Warm it past 95.6 °C and the stable form becomes MONOCLINIC sulfur (β-sulfur): needle crystals with a tilted unit cell. Cool back below 95.6 °C and rhombic is the champion again. Two details make this transition the examiner’s favourite. First, the molecules do not change: both polymorphs are built of the same puckered S₈ rings — eight sulfur atoms closed into a crown — and the transition rearranges the PACKING of identical rings, not the rings themselves. Same composition, same molecules, different unit cells: the definition of polymorphism in its purest form, with nothing but geometry switching at the boundary. Second, the kinetics are lazy: rhombic sulfur heated quickly past 95.6 °C can outrun its own transition and melt as if nothing had happened, and monoclinic cooled slowly lingers past its stability range — metastability again, the same honesty clause the carbon ledger taught. The transition temperature 95.6 °C is a pinned witness of this lesson; the figure shows both ring packings, and the verdict box banks the both-rings point.' },
    { kind: 'figure', caption: 'the sulfur transition walk: an amber banner names the 95.6 °C boundary; left panel, rhombic sulfur below the transition — S₈ rings packed in the neat orthorhombic cells; right panel, monoclinic sulfur above it — the same S₈ rings in tilted packing drawn 22.5° off the regular seats; the verdict box banks the point that the rings never change, only the packing does.', svg: fphys7K(680, 360, 'The sulfur transition walk: a banner naming the 95.6 degree transition, two panels showing S8 rings of eight dots in regular and tilted packing, and a verdict box', [
      t7k(340, 24, 'the sulfur walk — one transition at 95.6 °C, S₈ rings on both sides', 15, f7K.ink, 'middle', '700'),
      b7k(28, 42, 624, 38, f7K.panel2, f7K.orange, 6), t7k(340, 64, 'rhombic → monoclinic at 95.6 °C — the molecules do not change, the packing does', 12.5, f7K.ink, 'middle', '700'),
      b7k(28, 92, 300, 196, f7K.white, f7K.sep, 6),
      t7k(178, 114, 'rhombic sulfur — below 95.6 °C', 12.5, f7K.tealInk, 'middle', '700'),
      c7k(120, 170, 26, 'none', f7K.mid, 2), d7k(146, 170, f7K.green, 3), d7k(138, 188, f7K.green, 3), d7k(120, 196, f7K.green, 3), d7k(102, 188, f7K.green, 3), d7k(94, 170, f7K.green, 3), d7k(102, 152, f7K.green, 3), d7k(120, 144, f7K.green, 3), d7k(138, 152, f7K.green, 3),
      c7k(230, 225, 26, 'none', f7K.mid, 2), d7k(256, 225, f7K.green, 3), d7k(248, 243, f7K.green, 3), d7k(230, 251, f7K.green, 3), d7k(212, 243, f7K.green, 3), d7k(204, 225, f7K.green, 3), d7k(212, 207, f7K.green, 3), d7k(230, 199, f7K.green, 3), d7k(248, 207, f7K.green, 3),
      t7k(178, 272, 'orthorhombic cells — yellow octahedral crystals', 10.5, f7K.ink, 'middle'),
      b7k(352, 92, 300, 196, f7K.white, f7K.sep, 6),
      t7k(502, 114, 'monoclinic sulfur — above 95.6 °C', 12.5, f7K.tealInk, 'middle', '700'),
      c7k(444, 175, 26, 'none', f7K.teal, 2), d7k(468, 185, f7K.tealInk, 3), d7k(454, 199, f7K.tealInk, 3), d7k(434, 199, f7K.tealInk, 3), d7k(420, 185, f7K.tealInk, 3), d7k(420, 165, f7K.tealInk, 3), d7k(434, 151, f7K.tealInk, 3), d7k(454, 151, f7K.tealInk, 3), d7k(468, 165, f7K.tealInk, 3),
      c7k(554, 222, 26, 'none', f7K.teal, 2), d7k(578, 232, f7K.tealInk, 3), d7k(564, 246, f7K.tealInk, 3), d7k(544, 246, f7K.tealInk, 3), d7k(530, 232, f7K.tealInk, 3), d7k(530, 212, f7K.tealInk, 3), d7k(544, 198, f7K.tealInk, 3), d7k(564, 198, f7K.tealInk, 3), d7k(578, 212, f7K.tealInk, 3),
      t7k(502, 272, 'same S₈ rings, tilted packing — needle crystals', 10.5, f7K.ink, 'middle'),
      b7k(28, 300, 624, 44, f7K.panel, f7K.teal, 6),
      t7k(340, 320, 'both forms are S₈ puckered rings — allotropy with identical molecules', 12.5, f7K.ink, 'middle', '700'),
      t7k(340, 338, 'the transition temperature 95.6 °C is measured, not memorised', 11, f7K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Tin’s walk is the quietest and the most mischievous. Ordinary tin — the metal of solder, tin plate and organ pipes — is WHITE TIN, β-tin, tetragonal, malleable and shiny, stable above 13.2 °C. Below 13.2 °C the stable form becomes GREY TIN, α-tin, cubic with the diamond structure of all places — the same sp³ wiring as carbon’s hardest allotrope — and grey tin is brittle, powdery and useless as a metal. The transition at 13.2 °C sits just below room temperature, in the range of unheated buildings in a hard winter, and it carries an ominous folk name: TIN PEST. Objects of pure tin left for years in deep cold develop blisters and crumble into grey powder as the β-to-α change creeps through them; museum organ pipes and nineteenth-century tin buttons are the cautionary exhibits. The full story needs the lesson’s honesty clause once more: the transformation is painfully slow near 13.2 °C because nucleation of the new phase is difficult, and alloyed tin (ordinary solder, pewter) resists the change entirely — so the dramatic disintegration tales, including the famous story of Napoleon’s army losing its buttons in a Russian winter, belong to legend more than to metallurgy, though the underlying phase change is perfectly real and perfectly pinned at 13.2 °C. A quiet transition, a real number, and a legend attached: tin teaches the polymorphism lesson with a wink.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask polymorphism', text: 'Four costumes recur. Costume one, the definition pair: state the difference between allotropy and polymorphism — the wanted answer is the compositional test (elements versus compounds) plus the shared core (same composition, different structures); answers that say allotropy means different properties lose the marks. Costume two, the trap list: which of the following are allotropes — where calcite and aragonite are planted as the compound decoys and graphite, diamond, fullerene, graphene, S₈’s two forms, tin’s two forms and iron’s three are the real entries. Costume three, the number recall: iron’s boundaries 912 °C and 1394 °C with the structures attached, sulfur at 95.6 °C, tin at 13.2 °C — quoted with units. Costume four, the ledger: interpret ΔH°f(diamond) = +1.897 kJ mol⁻¹ — the wanted reading is less stable but kinetically frozen, never more stable, never spontaneously vanishing. The safe habit is the decision walk in order: composition, element-or-compound, unit cells, ledger sign, kinetics — five beats that answer all four costumes.' },
    { kind: 'heading', text: 'The Polymorph Census: Compounds Join In' },
    { kind: 'para', text: 'Now let the compounds through the door, because polymorphism belongs to them at least as richly as allotropy belongs to the elements. The flag-bearer is calcium carbonate, CaCO₃, which nature builds into three distinct crystalline forms: CALCITE, the common polymorph — the trigonal form of limestone, marble, chalk and sea shells, with the rhombohedral cleavage that splits into tilted blocks (the very crystal whose clever cleaving led Haüy to the building-block idea of crystals, as the seat 7.1 history told); ARAGONITE, the orthorhombic polymorph — the form shells and pearls often prefer, the form that precipitates from hot springs, and the form pressure favours because it packs denser than calcite; and VATERITE, the rare third polymorph, metastable, showing up in gallstones, in some crustacean repair tissue and in laboratory mishaps. Three polymorphs, one composition, three unit cells — and here the vocabulary boundary bites: because CaCO₃ is a compound, calcite and aragonite are POLYMORPHS, never allotropes, no matter how many textbooks blur it. The figure below maps the census — calcium carbonate’s trio, zinc sulfide’s pair, tin’s duo and carbon’s quartet on one card — and the table banks the whole census with structure notes and transition temperatures, ready to be quoted in any order the examination asks.' },
    { kind: 'figure', caption: 'the polymorph census map: four substance cards — CaCO₃ with three polymorph chips (calcite, aragonite, vaterite) and the compound verdict; ZnS with two chips (sphalerite cubic, wurtzite hexagonal) and the 4:4 cross-reference to the radius-ratio lesson; tin with two allotrope chips split at 13.2 °C; carbon with its four allotrope chips; the verdict box states the one law — elements give allotropy, compounds give polymorphism.', svg: fphys7K(680, 400, 'The polymorph census map: four cards for CaCO3 with three polymorphs, ZnS with two polymorphs, tin with two allotropes and carbon with four allotropes, and a verdict box stating the compositional law', [
      t7k(340, 24, 'the polymorph census map — compounds join in', 15, f7K.ink, 'middle', '700'),
      b7k(28, 44, 306, 148, f7K.white, f7K.sep, 6),
      t7k(181, 66, 'CaCO₃ — three polymorphs', 12.5, f7K.tealInk, 'middle', '700'),
      b7k(44, 80, 86, 26, f7K.panel, f7K.amber, 13), t7k(87, 97, 'calcite', 11.5, f7K.ink, 'middle', '700'),
      b7k(138, 80, 86, 26, f7K.panel2, f7K.orange, 13), t7k(181, 97, 'aragonite', 11.5, f7K.ink, 'middle', '700'),
      b7k(232, 80, 86, 26, f7K.faint, f7K.teal, 13), t7k(275, 97, 'vaterite', 11.5, f7K.ink, 'middle', '700'),
      t7k(181, 124, 'one composition, three unit cells', 11, f7K.ink, 'middle'),
      t7k(181, 144, 'compound → polymorphism, NOT allotropy', 11, f7K.red, 'middle', '700'),
      t7k(181, 168, 'calcite common · aragonite in shells · vaterite rare', 10.5, f7K.tealInk, 'middle'),
      b7k(346, 44, 306, 148, f7K.white, f7K.sep, 6),
      t7k(499, 66, 'ZnS — two polymorphs', 12.5, f7K.tealInk, 'middle', '700'),
      b7k(362, 80, 130, 26, f7K.panel, f7K.amber, 13), t7k(427, 97, 'sphalerite · cubic', 11, f7K.ink, 'middle', '700'),
      b7k(504, 80, 130, 26, f7K.panel2, f7K.orange, 13), t7k(569, 97, 'wurtzite · hexagonal', 11, f7K.ink, 'middle', '700'),
      t7k(499, 124, 'both 4:4 — the radius-ratio lesson priced the window', 10.5, f7K.ink, 'middle'),
      t7k(499, 144, 'different stacking: cubic ABC versus hexagonal ABAB', 10.5, f7K.tealInk, 'middle'),
      t7k(499, 168, 'compound → polymorphism', 11, f7K.red, 'middle', '700'),
      b7k(28, 206, 306, 130, f7K.white, f7K.sep, 6),
      t7k(181, 228, 'tin — two allotropes', 12.5, f7K.tealInk, 'middle', '700'),
      b7k(44, 242, 128, 26, f7K.paper, f7K.sep, 13), t7k(108, 259, 'α grey · below 13.2 °C', 11, f7K.ink, 'middle', '700'),
      b7k(184, 242, 128, 26, f7K.panel2, f7K.orange, 13), t7k(248, 259, 'β white · above 13.2 °C', 11, f7K.ink, 'middle', '700'),
      t7k(181, 288, 'element → allotropy — the tin-pest walk', 11, f7K.ink, 'middle'),
      t7k(181, 310, 'grey cubic ↔ white tetragonal at 13.2 °C', 10.5, f7K.tealInk, 'middle'),
      b7k(346, 206, 306, 130, f7K.white, f7K.sep, 6),
      t7k(499, 228, 'carbon — four allotropes', 12.5, f7K.tealInk, 'middle', '700'),
      b7k(362, 242, 140, 24, f7K.panel, f7K.amber, 12), t7k(432, 258, 'graphite · sp² sheets', 10.5, f7K.ink, 'middle', '700'),
      b7k(510, 242, 124, 24, f7K.panel2, f7K.orange, 12), t7k(572, 258, 'diamond · sp³', 10.5, f7K.ink, 'middle', '700'),
      b7k(362, 274, 140, 24, f7K.paper, f7K.sep, 12), t7k(432, 290, 'fullerene · C₆₀ cages', 10.5, f7K.ink, 'middle', '700'),
      b7k(510, 274, 124, 24, f7K.faint, f7K.teal, 12), t7k(572, 290, 'graphene · one sheet', 10.5, f7K.ink, 'middle', '700'),
      t7k(499, 320, 'element → allotropy — the mirror figure', 10.5, f7K.tealInk, 'middle'),
      b7k(28, 348, 624, 40, f7K.panel, f7K.teal, 6),
      t7k(340, 372, 'elements give allotropy; compounds give polymorphism — same composition, different unit cells, one law', 12, f7K.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Zinc sulfide, ZnS, supplies the polymorphism pair this chapter already half-knows. SPHALERITE (older books say zinc blende) is the cubic polymorph: zinc and sulfide ions each four-coordinated, the 4:4 structure the radius-ratio lesson derived when Zn²⁺ at 74 pm against S²⁻ at 184 pm gave the ratio 0.402 and dropped the cation into the tetrahedral window. WURTZITE is the hexagonal polymorph: the same 4:4 coordination, the same ions, the same bonding — but the layers stack differently, hexagonal ABAB instead of cubic ABC, the very stacking contrast seat 7.6 drew for hcp versus ccp packing. So the two polymorphs differ ONLY in stacking sequence, which is the gentlest possible structural difference — and they still count as distinct polymorphs, with distinct unit cells, distinct X-ray fingerprints, distinct mineral names. That stacking-family phenomenon has its own name, POLYTYPISM, when many stacking variants of one structure appear in sequence; silicon carbide famously shows dozens. Sphalerite versus wurtzite is the case study to memorise: it proves that polymorphism lives at the level of the repeat unit, that a difference as slight as an ABC-versus-ABAB shuffle is a real crystallographic difference, and that the chapter’s earlier arithmetic — radius ratios, void censuses, stacking labels — was quietly preparing this lesson all along.' },
    { kind: 'para', text: 'Bank the census in the table below and read it as one instrument. Column one names the substance; column two lists its forms; column three carries the structural note — the wiring or stacking fact that makes the forms distinct; column four gives the transition or the status note the examination wants. Scan the rows top to bottom and watch the compositional test run itself: the first four rows are elements, so their entries are allotropes; the last two are compounds, so their entries are polymorphs. Scan instead left to right and watch the deeper law: every row, without exception, is one composition and a list of unit cells — graphite sheets versus diamond tetrahedra; bcc against fcc against bcc; S₈ rings packed neat against packed tilted; grey cubic against white tetragonal; calcite against aragonite against vaterite; cubic ABC against hexagonal ABAB. The table is the lesson compressed to one grid, and the numbers it carries — 0 and +1.897 for carbon, 912 and 1394 for iron, 95.6 for sulfur, 13.2 for tin — are the pinned constants to carry into any examination hall. The two paragraphs after the table separate the final subtleties of the vocabulary.' },
    { kind: 'table', caption: 'the polymorph census banked: six substances, one law — same composition, different unit cells; the four element rows are allotropy, the two compound rows are polymorphism proper', head: ['substance', 'polymorphs', 'structure note', 'transition / status'], rows: [
      ['carbon (element — allotropy)', 'graphite · diamond · fullerene · graphene', 'sp² sheets vs sp³ tetrahedral network vs molecular cages vs single sheets', 'graphite the standard state (ΔH°f = 0); diamond +1.897 kJ mol⁻¹, metastable'],
      ['iron (element — allotropy)', 'α (bcc) · γ (fcc) · δ (bcc)', 'bcc below 912 °C; fcc 912–1394 °C (austenite, dissolves carbon); bcc again above 1394 °C', 'boundaries 912 °C and 1394 °C; melts 1538 °C'],
      ['sulfur (element — allotropy)', 'rhombic · monoclinic', 'both built of puckered S₈ rings; neat packing vs tilted packing', 'transition 95.6 °C, reversible'],
      ['tin (element — allotropy)', 'α grey · β white', 'grey α cubic (diamond structure) vs white β tetragonal, metallic', 'transition 13.2 °C — tin pest in deep cold'],
      ['CaCO₃ (compound — polymorphism)', 'calcite · aragonite · vaterite', 'trigonal common form; orthorhombic shells form (denser); rare metastable third', 'polymorphism, NOT allotropy; pressure favours aragonite'],
      ['ZnS (compound — polymorphism)', 'sphalerite · wurtzite', 'cubic 4:4 (ABC stacking) vs hexagonal 4:4 (ABAB stacking)', 'polymorphism, NOT allotropy; polytypism family'],
    ] },
    { kind: 'para', text: 'Why reserve a separate word at all, if the physics is identical? Because the two words carry different chemistry in their wake, and precision pays. When an ELEMENT shows allotropy, the polymorphs differ in how the same atoms bond to each other — carbon three-coordinated or four-coordinated; the structural difference can change bonding itself, which is why graphite conducts and diamond does not, and why the property contrasts are wild. When a COMPOUND shows polymorphism, the polymorphs differ in how whole ions or molecules pack — the internal chemistry of CaCO₃ is the same in calcite and aragonite; what changes is the lattice that arranges the ion pairs, and the property contrasts are milder (density, cleavage, solubility nuances, crystal habit). The word ALLOTROPY thus signals element-versus-element rewiring; the word POLYMORPHISM signals packing-versus-packing rearrangement; and the shared law — one composition, several unit cells — sits above both. Borderline cases exist and are settled by the same walk: S₈ rings rearranging is allotropy with identical molecules (the rings are neutral molecules of one element); polytypes of ZnS are polymorphs of a compound; and an amorphous solid with no unit cell is neither. The walk, not the word, is the instrument.' },
    { kind: 'heading', text: 'The Mirror Sealed' },
    { kind: 'para', text: 'Seal the lesson by reciting its card. The definitions: polymorphism is one chemical composition delivered in more than one crystal structure; allotropy is elemental polymorphism — the same phenomenon, element-only; a polymorph or allotrope is one of the structures. The compositional test: single element → allotropy (carbon, iron, sulfur, tin); compound → polymorphism (CaCO₃, ZnS); different composition → not a polymorph at all; no unit cell → neither word. The carbon ledger: graphite is the standard state at ΔH°f = 0; diamond carries +1.897 kJ mol⁻¹ — less stable, yet persisting behind a kinetic barrier; four headline allotropes — graphite sp² sheets, diamond sp³ tetrahedra, fullerene cages, graphene sheets. The ladders and boundaries: iron bcc α below 912 °C, fcc γ 912–1394 °C, bcc δ above 1394 °C; sulfur rhombic ↔ monoclinic at 95.6 °C with S₈ rings on both sides; tin α ↔ β at 13.2 °C and the tin-pest legend. The compound census: calcite, aragonite, vaterite for CaCO₃; sphalerite (cubic ABC) and wurtzite (hexagonal ABAB) for ZnS, both 4:4. One law beneath every entry: same composition, different unit cells — the grammar of seat 7.1 recited six more times. And the card closes the chapter’s arc: the packing lesson’s ABC-versus-ABAB labels separate sphalerite from wurtzite; the density lesson explains why the denser aragonite wins under pressure; the defect lesson explains why metastable forms linger and tin pest takes years; the radius-ratio lesson priced the 4:4 window both ZnS polymorphs share; the Born-Haber lesson made ΔH°f = +1.897 kJ mol⁻¹ a readable sentence — and the opening photograph now reads as data, the gem and the streak being the two structural extremes of one element. The quiz below checks the reflexes, and the exercises run the decision walk on fresh cases until the compositional test is automatic.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Which statement pins the relationship between allotropy and polymorphism?',
        options: ['allotropy is polymorphism of a single element — same element, different crystal structures', 'allotropy applies to compounds, while polymorphism applies to elements', 'allotropy means the same crystal structure at different temperatures', 'polymorphism requires the forms to differ in chemical composition'],
        answer: 0,
        explain: 'Allotropy IS elemental polymorphism: the compositional test sends single elements (carbon, iron, sulfur, tin) to allotropy and compounds (CaCO₃, ZnS) to polymorphism proper, and both share the core — same composition, different unit cells (option A). Option B swaps the domains, option C confuses a change of structure with mere heating, and option D contradicts the definition, since polymorphs differ in structure, never in composition.' },
      { q: 'Which pair are polymorphs of a COMPOUND rather than allotropes of an element?',
        options: ['graphite and diamond', 'grey tin and white tin', 'rhombic and monoclinic sulfur', 'calcite and aragonite'],
        answer: 3,
        explain: 'Calcite and aragonite are two crystalline forms of calcium carbonate, CaCO₃ — a compound — so they are polymorphs, never allotropes (option D). The other three pairs are all single-element cases: graphite and diamond are both carbon, grey and white tin are both tin split at 13.2 °C, and rhombic and monoclinic sulfur are both S₈-built sulfur split at 95.6 °C — all allotropes. The compositional test settles every such question in one line.' },
      { q: 'Between 912 °C and 1394 °C, pure iron adopts which crystal structure?',
        options: ['bcc — the α form, ferrite', 'bcc — the δ form', 'fcc — the γ form, austenite', 'hcp — a close-packed ε form'],
        answer: 2,
        explain: 'The iron ladder runs bcc α below 912 °C, fcc γ from 912 to 1394 °C, and bcc δ above 1394 °C up to melting at 1538 °C — so the middle window belongs to face-centred austenite (option C). Option A is the room-temperature form, option B is the furnace form above 1394 °C, and option D invents a phase iron does not show. The middle rung matters most in practice: fcc γ dissolves carbon, which is where steel-making begins.' },
      { q: 'ΔH°f(diamond) = +1.897 kJ mol⁻¹ while graphite sits at 0 as the standard state. What follows?',
        options: ['diamond is less stable than graphite by about 1.9 kJ mol⁻¹, yet persists because the conversion is kinetically frozen', 'diamond is more stable than graphite by 1.897 kJ mol⁻¹', 'the two forms have identical enthalpies — the sign is only a convention', 'diamond must spontaneously convert to graphite at room temperature within days'],
        answer: 0,
        explain: 'A positive formation enthalpy relative to the standard state means diamond sits ABOVE graphite — less stable by about 1.9 kJ mol⁻¹ (option A). It survives because rewiring sp² sheets into sp³ tetrahedra demands a colossal activation barrier: metastable, not immortal and not doomed. Option B reads the sign backwards, option C denies the measured ledger, and option D confuses the destination with the timetable — thermodynamics gives the direction, kinetics the rate.' },
      { q: 'Sphalerite and wurtzite are both ZnS. What actually differs between them?',
        options: ['the crystal structure — sphalerite is cubic (ABC stacking), wurtzite hexagonal (ABAB), both 4:4 coordinated', 'the chemical composition — one is ZnS, the other ZnS₂', 'the oxidation state of zinc — 2+ in one, 1+ in the other', 'nothing at all — the two names label one and the same structure'],
        answer: 0,
        explain: 'Sphalerite and wurtzite are genuine polymorphs: identical composition (ZnS, zinc 2+, sulfide 2−) and identical 4:4 coordination — the ratio 0.402 window from the radius-ratio lesson — but different stacking of the layers, cubic versus hexagonal (option A). Option B invents a composition change, which would end their polymorph status; option C invents a redox change; option D erases a real X-ray-distinct structural difference. Same composition, different unit cells — the lesson’s one law.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Classify each pair as allotropy or compound polymorphism, with the one-line reason: (a) graphite and diamond; (b) calcite and aragonite; (c) rhombic and monoclinic sulfur; (d) sphalerite and wurtzite.',
          solution: ['Run the compositional test first — the walk asks, for each pair, whether the substance is a single element or a compound, before any structure is named.', '(a) graphite and diamond: both are pure carbon, one element → allotropy; the structures differ (sp² sheets vs sp³ tetrahedra) but the composition never does.', '(b) calcite and aragonite: both are CaCO₃, a compound → polymorphism proper; different unit cells for the same ion trio, and the word allotrope is forbidden here.', '(c) rhombic and monoclinic sulfur: both are elemental sulfur, both built of S₈ rings → allotropy; the 95.6 °C transition re-packs identical molecules.', '(d) sphalerite and wurtzite: both are ZnS, a compound → polymorphism; cubic versus hexagonal stacking at the same 4:4 coordination.'],
          answer: '(a) allotropy (element) · (b) compound polymorphism (CaCO₃) · (c) allotropy (element, S₈ both) · (d) compound polymorphism (ZnS)' },
        { q: 'Recite the iron ladder: name the three allotropic forms of pure iron with their crystal structures and the temperature windows between room temperature and melting.',
          solution: ['Set the ladder’s frame: pure iron, composition fixed, climbs through three unit cells as temperature rises — polymorphism in a metal, with each rung a different bcc/fcc choice.', 'Rung one: below 912 °C iron is body-centred cubic — the α form, ferrite, the room-temperature structural iron of rails and bridges, eight neighbours per atom.', 'Rung two: from 912 °C to 1394 °C the cell switches to face-centred cubic — the γ form, austenite, twelve neighbours per atom, the rung that dissolves carbon and enables steel.', 'Rung three: above 1394 °C the cell returns to body-centred cubic — the δ form — until melting at 1538 °C ends the ladder.', 'Check the law: the composition is iron at every rung; only the unit cell changes at the pinned boundaries 912 °C and 1394 °C — the definition of allotropy applied twice.'],
          answer: 'α ferrite bcc below 912 °C · γ austenite fcc 912–1394 °C · δ bcc above 1394 °C (melts 1538 °C) — one element, three cells' },
      ] },
      { level: 'L3', questions: [
        { q: 'Using the ledger ΔH°f(graphite) = 0 and ΔH°f(diamond) = +1.897 kJ mol⁻¹, decide which allotrope of carbon is thermodynamically stable at room conditions, and explain carefully why diamonds nonetheless survive indefinitely.',
          solution: ['Fix the reference: graphite is the standard state of carbon, so its formation enthalpy is 0 by definition — the baseline of the ledger, not a judgement of worth.', 'Read the diamond entry: +1.897 kJ mol⁻¹ is positive, meaning graphite-to-diamond costs about 1.9 kJ mol⁻¹ — diamond sits above the baseline.', 'Deliver the thermodynamic verdict: at room conditions the lower-ledger form wins, so graphite is stable and diamond is less stable by about 1.9 kJ mol⁻¹.', 'Insert the kinetics: converting requires dismantling sp² sheets and rewiring every atom into sp³ tetrahedra — an activation barrier so high that no room-temperature route crosses it in any human or geological timescale that matters for a gem.', 'Conclude with the honest label: diamond is metastable — less stable, yet persisting; the ledger gives the destination, the barrier gives the timetable, and the two together are why the photograph’s gem and pencil streak coexist on one slate.'],
          answer: 'graphite is thermodynamically stable (ΔH°f = 0); diamond is metastable — less stable by +1.897 kJ mol⁻¹, frozen behind a huge conversion barrier',
          figures: [{ caption: 'the diamond stability walk: the graphite reference line at 0, the diamond entry at +1.897 kJ mol⁻¹ with the red descent arrow marking the stability gap, and the persistence verdict — metastable means less stable AND kinetically frozen.', svg: fphys7K(640, 300, 'The diamond stability walk: ledger boxes for the graphite zero line, the diamond plus 1.897 kilojoule per mole entry and the metastability verdict', [
            t7k(320, 24, 'the diamond stability walk — the ledger against graphite', 15, f7K.ink, 'middle', '700'),
            b7k(40, 46, 560, 60, f7K.white, f7K.sep), t7k(320, 70, 'standard state: graphite ΔH°f = 0 kJ mol⁻¹ — the reference line', 13, f7K.ink, 'middle', '700'), t7k(320, 90, 'every other carbon form is priced relative to it', 11, f7K.tealInk, 'middle'),
            b7k(40, 118, 560, 60, f7K.panel, f7K.amber), t7k(320, 142, 'diamond: ΔH°f = +1.897 kJ mol⁻¹ — above the line', 13, f7K.ink, 'middle', '700'), t7k(320, 162, 'less stable than graphite by 1.897 kJ mol⁻¹ — honest', 11, f7K.tealInk, 'middle'),
            a7k(320, 182, 320, 206, f7K.red, 2),
            b7k(40, 214, 560, 58, f7K.panel, f7K.teal), t7k(320, 238, 'yet diamond persists — the conversion barrier freezes it', 13, f7K.ink, 'middle', '700'), t7k(320, 258, 'metastable: thermodynamics says graphite, kinetics says wait', 11, f7K.tealInk, 'middle'),
            t7k(320, 290, 'the walk’s order: price the form, read the sign, then ask the rate', 11.5, f7K.ink, 'middle'),
          ]) }] },
        { q: 'Sulfur has a rhombic ↔ monoclinic transition at 95.6 °C. State which form is stable below the transition and which above, name the molecular unit in each, and explain why the transition rearranges packing but not molecules.',
          solution: ['Below the boundary: from room temperature up to 95.6 °C the stable form is rhombic (orthorhombic) sulfur — yellow octahedral crystals, the form in the reagent bottle.', 'Above the boundary: from 95.6 °C upward the stable form is monoclinic sulfur — needle crystals with the tilted unit cell.', 'Name the molecule: both polymorphs are built of the same puckered S₈ rings — eight sulfur atoms closed into a crown — so the molecular unit NEVER changes across the boundary.', 'Explain the change: the transition alters only how identical S₈ rings stack in the lattice — neat orthorhombic packing versus tilted monoclinic packing — which is precisely the same-composition, different-unit-cell law of polymorphism.', 'Add the kinetic honesty: the change is slow near the boundary — rhombic heated quickly can outrun its own transition and melt, metastability again — but the pinned number 95.6 °C is the equilibrium boundary, quoted as measured.'],
          answer: 'rhombic stable below 95.6 °C · monoclinic stable above · both are S₈ rings — packing changes, molecules do not' },
      ] },
      { level: 'L5', questions: [
        { q: 'Walk the polymorphism-versus-allotropy decision for four substances — carbon, calcium carbonate, zinc sulfide and iron — and for each name the forms, the structural difference and the correct label.',
          solution: ['Question one, all four cases: one composition each — so polymorphism is possible for all four, and the element-or-compound branch decides the vocabulary.', 'Carbon: one element → allotropy; forms graphite (sp² sheets), diamond (sp³ tetrahedra), fullerene (C₆₀ cages) and graphene (single sheets) — bonding itself rewires, which only elemental allotropy can do.', 'Calcium carbonate: a compound → polymorphism proper; forms calcite (trigonal), aragonite (orthorhombic, denser) and vaterite (rare, metastable) — the ion trio CaCO₃ never changes, only the packing.', 'Zinc sulfide: a compound → polymorphism; forms sphalerite (cubic, ABC stacking) and wurtzite (hexagonal, ABAB stacking), both 4:4-coordinated — the stacking shuffle seat 7.6 drew for hcp versus ccp.', 'Iron: one element → allotropy; forms α bcc below 912 °C, γ fcc 912–1394 °C, δ bcc above 1394 °C — three temperature windows, one composition.'],
          answer: 'carbon — allotropy (4 forms) · CaCO₃ — polymorphism (calcite, aragonite, vaterite) · ZnS — polymorphism (sphalerite, wurtzite) · iron — allotropy (α, γ, δ at 912/1394 °C)',
          figures: [{ caption: 'the classification walk: the compositional question at the top, the element branch sending carbon and iron to allotropy, the compound branch sending CaCO₃ and ZnS to polymorphism proper, and the verdict box reciting the full census — carbon 4, Fe 3, S 2, Sn 2, CaCO₃ 3, ZnS 2.', svg: fphys7K(640, 340, 'The classification decision walk: one compositional question, branch boxes for element allotropy and compound polymorphism, and a verdict box with the full polymorph census', [
            t7k(320, 24, 'the polymorphism-versus-allotropy decision walk', 15, f7K.ink, 'middle', '700'),
            b7k(140, 42, 360, 40, f7K.panel2, f7K.orange, 6), t7k(320, 66, 'how many compositions? — one: continue', 12, f7K.ink, 'middle', '700'),
            c7k(158, 62, 12, f7K.panel, f7K.amber, 2), t7k(158, 66, '1', 12, f7K.ink, 'middle', '700'),
            a7k(320, 86, 320, 104, f7K.ink, 2),
            b7k(40, 110, 270, 92, f7K.white, f7K.sep, 6), c7k(58, 131, 12, f7K.panel, f7K.amber, 2), t7k(58, 135, '2', 12, f7K.ink, 'middle', '700'),
            t7k(175, 132, 'single element? yes → allotropy', 12.5, f7K.ink, 'middle', '700'), t7k(175, 152, 'carbon · iron · sulfur · tin', 11.5, f7K.tealInk, 'middle'), t7k(175, 172, 'the word means elemental polymorphism', 10.5, f7K.tealInk, 'middle'), t7k(175, 192, 'bonding itself may rewire', 10.5, f7K.ink, 'middle'),
            b7k(330, 110, 270, 92, f7K.white, f7K.sep, 6), c7k(348, 131, 12, f7K.panel, f7K.amber, 2), t7k(348, 135, '3', 12, f7K.ink, 'middle', '700'),
            t7k(465, 132, 'a compound? → polymorphism proper', 12.5, f7K.ink, 'middle', '700'), t7k(465, 152, 'CaCO₃ (three) · ZnS (two)', 11.5, f7K.tealInk, 'middle'), t7k(465, 172, 'same composition, different cells', 10.5, f7K.tealInk, 'middle'), t7k(465, 192, 'never call compound forms allotropes', 10.5, f7K.ink, 'middle'),
            a7k(175, 202, 175, 220, f7K.ink, 2), a7k(465, 202, 465, 220, f7K.ink, 2),
            b7k(40, 226, 560, 64, f7K.panel, f7K.teal, 6),
            t7k(320, 248, 'one law underneath: same composition, different unit cells', 13, f7K.ink, 'middle', '700'), t7k(320, 268, 'the census: carbon 4 · Fe 3 · S 2 · Sn 2 · CaCO₃ 3 · ZnS 2', 12, f7K.tealInk, 'middle'),
            t7k(320, 320, 'run the walk before naming the phenomenon — composition first, vocabulary second', 11.5, f7K.ink, 'middle'),
          ]) }] },
        { q: 'White tin (β) and grey tin (α) interchange at 13.2 °C. Explain what tin pest is, why unheated museums fear it for pure-tin objects, and why the damage takes years rather than days — and note what alloying does.',
          solution: ['Pin the boundary: 13.2 °C splits tin’s two allotropes — white β-tin (tetragonal, metallic, malleable) is the stable form above it; grey α-tin (cubic, diamond structure, brittle) is stable below it.', 'Describe the failure: in deep cold the β-to-α change creeps through pure-tin objects — the cubic α phase occupies volume differently, so the metal blisters, cracks and crumbles into grey powder: tin pest.', 'Explain the slowness: near 13.2 °C the transformation is nucleation-limited — starting the new phase inside the old lattice is difficult (a defect-driven process, as the defect lesson would predict), so unheated churches and museums watch damage accumulate over years, not days.', 'Flag the legend honestly: the famous story of Napoleon’s soldiers losing tin buttons in the Russian winter is more folklore than metallurgy — but the phase change behind it is real, pinned at 13.2 °C, and a genuine conservation problem for pure-tin artefacts.', 'Add the alloying rescue: ordinary solder and pewter carry dissolved alloying atoms that disrupt nucleation of grey tin, so practical tin alloys shrug off the pest — composition, once again, steering a polymorphic fate.'],
          answer: 'tin pest = the β→α transition below 13.2 °C turning malleable white tin into brittle grey powder; slow because nucleation-limited; alloying suppresses it' },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys711.ts P02 reads the ch.6-style seat-letter export name.



export const chapter7: Chapter = {
  number: 7,
  slug: 'solid-state-chemistry',
  title: 'The Solid State',
  summary:
    'The crystalline register: unit cells with the seven systems; the cubic families computed — packing efficiency and density arithmetic; point defects with Schottky-and-Frenkel named; the ionic solids census; and the semiconductor doping preview cross-referenced to the physics shelf’s solid-state book.',
  status: 'complete',
  lessons: [lessonFphys701, lessonFphys702, lessonFphys703, lessonFphys704, lessonFphys705, lessonFphys706, lessonFphys707, lessonFphys708, lessonFphys709, lessonFphys710, lessonFphys711],
}
