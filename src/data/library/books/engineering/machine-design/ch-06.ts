import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 6 "Bearings" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 60 (2027-01-02, the 07:35 IST fire).
 *
 * AUTHORED IN ENG RUN 60: seats 6.1 'Journal Bearings: Petroff and Beyond'
 * (md601), 6.2 'Rolling Bearings: the L10 Arithmetic' (md602) and 6.3
 * 'Selection, Mounting, Preload' (md603) — ALL THREE ORCHESTRATOR
 * DIRECT-WRITTEN on the banked specs (spec-md601..603.md) after the swarm
 * wave died empty (the degraded-gateway law, thirteenth cycle; the
 * direct-write fallback behind every seat, the RUN 50-59 precedent) — and
 * BORN ELI5 (amendment 17, 2026-12-28): the docs/project/ELI5_PEDAGOGY.md
 * voice carries every seat (tiny sentences, home-first analogies,
 * name-and-gloss, warm coach), with the formal definition anchors and the
 * Cengage solution staircase kept, and EVERY pin intact. The verify-first
 * ground was banked pre-prose (the pin engine scripts/pin_check_md6.py —
 * 77/77 GREEN) and the bank-first commit pushed (be53cd8c) before any prose
 * (the bank-first law). Reference ground (reference-scan-first): SOURCE_LOG
 * keys eng-md-ch6-shigley-bearings (Shigley's Mechanical Engineering Design —
 * REAL BOOK — ch.11 'Rolling-Contact Bearings' 11.1-11.12 + ch.12
 * 'Lubrication and Journal Bearings' 12.1-12.15, BOTH live-confirmed via the
 * LoC ECIP TOC 2027-01-02), eng-md-ch6-khurmi-bearings (Khurmi & Gupta — REAL
 * BOOK — ch.26 'Sliding Contact Bearings' pp. 962-995 + ch.27 'Rolling
 * Contact Bearings' pp. 996-1020, live-confirmed via Google Books TOC),
 * eng-md-ch6-mrcet-bearings (the MRCET MD-II UNIT-I BEARINGS line),
 * eng-md-ch6-gate-lines, eng-md-ch6-tom-whirling-xref.
 * THE REGISTERS (ours): M24 the journal bearing (d 50 / L 75 / c 0.05,
 * n 1440, W 3000 N, mu 0.028 Pa.s; P 0.8 MPa EXACT, BCN 8.4e-7 EXACT,
 * S 0.21 EXACT, Petroff f 0.008290467696915061, T_f 0.6217850772686296
 * two-forms EXACT, Q_gen 93.762981 W, oil 1.644965 g/s = 5.921872 kg/h);
 * M25 the rolling L10 arithmetic (shelf 6208/6209/6210/6211 declared C
 * 29,100/31,900/35,100/43,000; spine L10 = 2.7^3 = 19.683 EXACT million,
 * L_h 455.625 EXACT, days 56.953125 EXACT; a1 ladder L96 10.431990 / L99
 * 4.133430 EXACT; combined P_eq 8680 EXACT, L10 66.124465, L_h 1530.658921;
 * roller 27.408118 / ratio 1.392477; cube mean P_m 8796.029545 -> 63.542063
 * -> 1470.881089; static P0 8000 EXACT, s0 2.9125 EXACT); M26 selection,
 * mounting, preload (L 691.2 EXACT million, C_req 76,745.744180 =
 * 1.784785x the 6211 — SHELF OVERRUN; roller route 61,716.436787; 96
 * percent C_req 94,833.623563 growth 1.235686; thermal growth 0.288 mm
 * EXACT declared walk; duplex F_p 400 -> F_loaded 650 / F_unloaded 150
 * EXACT, lift-off 2*F_p = 800 EXACT, collapse at 900 = -50; Hertz k ratio
 * 1.175667; k6 +0.002/+0.018 and H7 0/+0.035 declared; DN 36,000 EXACT).
 * Keys seated FREE vs the FRESH LIVE census (1,277 lessons / 922 distinct
 * keys, dumped 2027-01-02T02:10:31.426Z): md601 [0,3,2,3,1], md602
 * [2,0,4,0,3], md603 [3,2,0,2,4] — pairwise 5/5/5, disjoint from the live
 * bank, the md ch.1-5 banks and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */


// seat 6.1 (md601), ENG RUN 60 — machine-design ch.6, lesson 'Journal Bearings: Petroff and Beyond'.
// Orchestrator direct-write on the banked spec (spec-md601.md) after the swarm wave died
// empty (the degraded-gateway law, thirteenth cycle — the direct-write fallback behind every
// seat, per the RUN 50-59 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M24 (the journal bearing — Petroff and beyond, all OUR declared numbers):
//   OUR full-film journal: d 50 mm (r 25), L 75 (L/D 1.5), radial clearance c 0.05 mm
//   (c/r 0.002), n 1440 rpm (n_s 24 rev/s, omega 150.796447 rad/s), W 3000 N,
//   mu 0.028 Pa.s (28 mPa.s — the SAE 10 at 60 degrees C band, declared).
//   P = W/(d*L) = 800,000 Pa = 0.8 MPa EXACT (projected area d*L);
//   BCN = mu*n_s/P = 8.4e-7 EXACT (dimensionless);
//   Sommerfeld S = (r/c)^2*(mu*n_s/P) = 0.21 EXACT (deep full-film);
//   Petroff f = 2*pi^2*(mu*n_s/P)*(r/c) = 0.008290467696915061 -> shipped 0.008290;
//   v = pi*d*n_s = 3.769911 m/s; T_f = f*W*r = 0.621785 N.m; the DIRECT form
//   4*pi^2*mu*n_s*r^3*L/c lands the SAME 0.6217850772686296 EXACT (two forms, one physics);
//   Q_gen = T_f*omega = 93.762981 W = f*W*v (cross EXACT);
//   heat walk: c_oil 1900 declared, delta-T 30 declared -> oil flow 1.644965 g/s
//   = 5.921872 kg/h. Petroff linearity (engine truth, never shipped): double P -> f halves.
// The real-book map: Shigley ch.12 'Lubrication and Journal Bearings' (12.1-12.15, the
//   LoC ECIP TOC live-confirmed) + Khurmi & Gupta ch.26 'Sliding Contact Bearings'
//   (pp. 962-995, the bearing-modulus grammar) + the MRCET MD-II UNIT-I line —
//   section TITLES and method structure only, no book numbers reproduced.
// All numbers ride scripts/pin_check_md6.py (77/77 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdT — palette c842, font f842 (seat 6.1 only)
// ------------------------------------------------------------------
const c842 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f842 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdTSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdTTxt = (x: number, y: number, s: string, size = 13, color = c842.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f842 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdTLine = (x1: number, y1: number, x2: number, y2: number, color = c842.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdTCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c842.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdTDot = (x: number, y: number, color = c842.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdTArrow = (x1: number, y1: number, x2: number, y2: number, color = c842.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdTLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdTHalo = (x: number, y: number, s: string, size = 13, color = c842.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f842 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdTPoly = (pts: [number, number][], color = c842.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdTRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c842.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdTPill = (cx: number, cy: number, s: string, size = 11.5, color = c842.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdTRect(cx - wHalf, cy - 11, 2 * wHalf, 22, c842.panel, c842.sep, 1.2, 11) + mdTTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

// ------------------------------------------------------------------
// body figures (seat 6.1)
// ------------------------------------------------------------------
function mdTF1(): string {
  const g: string[] = []
  // the journal anatomy: shaft inside bush, clearance exaggerated, load W down
  g.push(mdTRect(30, 30, 540, 260, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTCirc(230, 150, 96, c842.panel, c842.teal, 2.4))
  g.push(mdTCirc(230, 150, 78, c842.white, c842.ink, 2.2))
  g.push(mdTHalo(230, 145, 'the journal', 12, c842.ink))
  g.push(mdTHalo(230, 163, 'd = 50 mm', 10.5, c842.tealInk))
  g.push(mdTHalo(230, 62, 'the bush (bore 50.1 mm)', 11, c842.teal))
  g.push(mdTArrow(150, 150, 154, 232, c842.teal, 1.6))
  g.push(mdTHalo(136, 246, 'the oil film, c = 0.05 mm', 10.5, c842.teal, 'start'))
  g.push(mdTArrow(230, 270, 230, 316, c842.rust, 2.6))
  g.push(mdTHalo(242, 312, 'W = 3000 N', 11.5, c842.rust, 'start'))
  g.push('<path d="M 316 118 A 42 42 0 1 1 316 150" fill="none" stroke="' + c842.amber + '" stroke-width="2"/>')
  g.push('<polygon points="316,150 310,138 322,138" fill="' + c842.amber + '"/>')
  g.push(mdTHalo(368, 96, 'n = 1440 rpm', 11, c842.amber, 'start'))
  g.push(mdTRect(420, 190, 130, 78, c842.white, c842.sep, 1.4, 6))
  g.push(mdTTxt(485, 212, 'L = 75 mm', 11, c842.ink))
  g.push(mdTTxt(485, 230, 'L/D = 1.5', 10.5, c842.mid))
  g.push(mdTTxt(485, 250, 'c/r = 0.002', 10.5, c842.mid))
  g.push(mdTTxt(300, 336, 'the shaft turns inside a sleeve of oil a hair thick — the bearing IS the film', 10.5, c842.ink))
  return mdTSvg(600, 356, 'The journal bearing anatomy: a 50 mm shaft turning at 1440 rpm inside a bush with a 0.05 mm oil film, carrying a 3000 newton load', g.join(''))
}

function mdTF2(): string {
  const g: string[] = []
  // the three regimes: boundary, mixed, full film
  g.push(mdTRect(24, 30, 176, 200, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTTxt(112, 52, 'boundary', 12, c842.rust, 'middle', '700'))
  g.push(mdTRect(60, 96, 100, 34, c842.white, c842.ink, 2))
  g.push(mdTDot(74, 130, c842.rust, 3.4))
  g.push(mdTDot(96, 130, c842.rust, 3.4))
  g.push(mdTDot(118, 130, c842.rust, 3.4))
  g.push(mdTDot(140, 130, c842.rust, 3.4))
  g.push(mdTHalo(112, 152, 'asperities touch', 10, c842.rust))
  g.push(mdTTxt(112, 182, 'start-up and stop', 9.8, c842.mid))
  g.push(mdTRect(212, 30, 176, 200, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTTxt(300, 52, 'mixed', 12, c842.amber, 'middle', '700'))
  g.push(mdTRect(248, 96, 100, 34, c842.white, c842.ink, 2))
  g.push(mdTRect(252, 108, 40, 12, c842.teal, c842.teal, 1, 6))
  g.push(mdTDot(316, 130, c842.rust, 3.4))
  g.push(mdTDot(336, 130, c842.rust, 3.4))
  g.push(mdTHalo(300, 152, 'part film, part touch', 10, c842.amber))
  g.push(mdTTxt(300, 182, 'slow or overloaded', 9.8, c842.mid))
  g.push(mdTRect(400, 30, 176, 200, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTTxt(488, 52, 'full film', 12, c842.green, 'middle', '700'))
  g.push(mdTRect(436, 96, 100, 34, c842.white, c842.ink, 2))
  g.push(mdTRect(440, 108, 92, 12, c842.teal, c842.teal, 1, 6))
  g.push(mdTHalo(488, 152, 'nothing touches', 10, c842.green))
  g.push(mdTTxt(488, 182, 'fast and fed with oil', 9.8, c842.mid))
  g.push(mdTArrow(210, 130, 240, 130, c842.mid, 1.6))
  g.push(mdTArrow(398, 130, 428, 130, c842.mid, 1.6))
  g.push(mdTTxt(300, 258, 'more speed, more oil, more clearance ratio -> the film takes over', 10.5, c842.ink))
  g.push(mdTTxt(300, 278, 'the regime decides whether wear or friction is your enemy', 10, c842.mid))
  return mdTSvg(600, 300, 'The three lubrication regimes: boundary with touching asperities, mixed with partial film, and full film where nothing touches', g.join(''))
}

function mdTF3(): string {
  const g: string[] = []
  const x0 = 78, y0 = 216, w = 460, h = 150
  g.push(mdTRect(40, 36, 520, 232, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTArrow(x0, y0, x0, y0 - h - 14, c842.mid, 1.6))
  g.push(mdTArrow(x0, y0, x0 + w + 14, y0, c842.mid, 1.6))
  g.push(mdTHalo(x0 - 16, y0 - h - 18, 'friction f', 10.5, c842.mid, 'start'))
  g.push(mdTHalo(x0 + w + 16, y0 + 6, 'BCN = mu·n_s/P', 10.5, c842.mid, 'end'))
  const pts: [number, number][] = [[x0, y0 - 30], [x0 + 40, y0 - 26], [x0 + 80, y0 - 18], [x0 + 120, y0 - 6], [x0 + 150, y0 + 6], [x0 + 180, y0 + 14], [x0 + 230, y0 + 22], [x0 + 300, y0 + 28], [x0 + 380, y0 + 33], [x0 + w, y0 + 36]]
  g.push(mdTPoly(pts, c842.teal, 2.6))
  g.push(mdTDot(x0 + 62, y0 - 16, c842.rust, 5))
  g.push(mdTHalo(x0 + 76, y0 - 30, 'OUR point: 8.4e-7, S = 0.21', 10.5, c842.rust, 'start'))
  g.push(mdTHalo(x0 + 262, y0 - 40, 'the knee', 10.5, c842.ink))
  g.push(mdTHalo(x0 + 46, y0 + 20, 'boundary', 10, c842.rust, 'start'))
  g.push(mdTHalo(x0 + 170, y0 + 34, 'mixed', 10, c842.amber, 'start'))
  g.push(mdTHalo(x0 + 330, y0 + 52, 'full film: f falls with load', 10, c842.green, 'start'))
  g.push(mdTTxt(300, 292, 'left of the knee the film collapses; right of it friction keeps FALLING as the load rises', 10, c842.mid))
  return mdTSvg(600, 316, 'The regime curve: friction against the bearing characteristic number with the knee between boundary and full film and our operating point marked', g.join(''))
}

function mdTF4(): string {
  const g: string[] = []
  // the wedge film: converging gap pumping pressure
  g.push(mdTRect(40, 34, 520, 226, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTLine(70, 90, 530, 90, c842.ink, 3))
  g.push(mdTHalo(300, 78, 'the journal surface, moving right at v', 11, c842.ink))
  g.push(mdTArrow(180, 108, 250, 108, c842.amber, 2.2))
  g.push(mdTHalo(278, 112, 'v = 3.769911 m/s', 10.5, c842.amber, 'start'))
  g.push(mdTPoly([[70, 220], [530, 170]], c842.ink, 3))
  g.push(mdTHalo(300, 240, 'the bush, tilted: the gap CONVERGES', 11, c842.ink))
  const pressures: [number, number, number][] = [[130, 196, 6], [210, 192, 12], [290, 188, 22], [370, 182, 30], [450, 177, 24]]
  for (const [px, py, ph] of pressures) {
    g.push(mdTArrow(px, py, px, py - ph, c842.teal, 2))
  }
  g.push(mdTHalo(300, 140, 'oil pressure grows INTO the wedge, peaks inside, then lets go', 10.5, c842.teal))
  g.push(mdTTxt(300, 288, 'the converging gap is the pump: no wedge, no pressure, no load capacity', 10.5, c842.ink))
  return mdTSvg(600, 312, 'The wedge film mechanism: a converging gap between moving surfaces pumps oil pressure that peaks inside the wedge and carries load', g.join(''))
}

function mdTF5(): string {
  const g: string[] = []
  const y0 = 170
  g.push(mdTRect(40, 36, 520, 224, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTRect(80, y0 - 40, 150, 80, c842.rust, c842.rust, 1.6, 6))
  g.push(mdTTxt(155, y0 - 12, 'friction power', 10.5, c842.white))
  g.push(mdTTxt(155, y0 + 10, '93.762981 W', 12, c842.white, 'middle', '700'))
  g.push(mdTArrow(240, y0, 320, y0 - 32, c842.teal, 2.4))
  g.push(mdTHalo(330, y0 - 42, 'out with the oil:', 10.5, c842.teal, 'start'))
  g.push(mdTHalo(330, y0 - 24, '1.644965 g/s', 11, c842.tealInk, 'start'))
  g.push(mdTHalo(330, y0 - 6, 'at delta-T 30 degrees C', 10.5, c842.teal, 'start'))
  g.push(mdTArrow(240, y0, 320, y0 + 46, c842.amber, 2.2))
  g.push(mdTHalo(330, y0 + 40, 'conduction to housing:', 10.5, c842.amber, 'start'))
  g.push(mdTHalo(330, y0 + 58, 'the rest of the 93.762981 W', 10, c842.amber, 'start'))
  g.push(mdTRect(80, 70, 340, 44, c842.white, c842.sep, 1.4, 6))
  g.push(mdTTxt(250, 88, '5.921872 kg of oil per hour circulates', 11, c842.ink))
  g.push(mdTTxt(250, 106, 'to hold the 30-degree band', 10, c842.mid))
  g.push(mdTTxt(300, 284, 'the film pays for itself in heat — the oil flow ledger must close or the bearing cooks', 10, c842.mid))
  return mdTSvg(600, 304, 'The heat ledger: friction power 93.762981 watts leaves partly with the circulating oil and partly by conduction to the housing', g.join(''))
}

function mdTF6(): string {
  const g: string[] = []
  // eccentricity: concentric Petroff vs loaded journal shifted
  g.push(mdTRect(40, 34, 520, 226, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTTxt(170, 58, 'Petroff assumes concentric', 11.5, c842.teal, 'middle', '700'))
  g.push(mdTCirc(170, 158, 62, 'none', c842.teal, 2.2))
  g.push(mdTCirc(170, 158, 50, c842.white, c842.ink, 2))
  g.push(mdTHalo(170, 162, 'gap = c everywhere', 10.5, c842.teal))
  g.push(mdTTxt(440, 58, 'a loaded journal settles off-center', 11.5, c842.rust, 'middle', '700'))
  g.push(mdTCirc(440, 158, 62, 'none', c842.rust, 2.2))
  g.push(mdTCirc(452, 146, 50, c842.white, c842.ink, 2))
  g.push(mdTHalo(505, 208, 'h_min here', 10, c842.rust, 'start'))
  g.push(mdTHalo(368, 116, 'c here', 10, c842.amber, 'start'))
  g.push(mdTArrow(452, 146, 440, 158, c842.rust, 1.4))
  g.push(mdTHalo(300, 232, 'e = the shift; eps = e/c; h_min = c(1 − eps) at the squeeze side', 11, c842.ink))
  g.push(mdTTxt(300, 276, 'Petroff prices the honest FIRST word; the charts of the full theory price the rest', 10.5, c842.mid))
  return mdTSvg(600, 296, 'The eccentricity picture: Petroff assumes a concentric journal with uniform gap while a loaded journal settles off-center with minimum film thickness at the squeeze side', g.join(''))
}

export const lessonMd601: Lesson = {
  id: 'md-journal-petroff-beyond',
  number: '6.1',
  title: 'Journal Bearings: Petroff and Beyond',
  concepts: ['journal bearing', 'sliding contact', 'Petroff equation', 'bearing characteristic number', 'Sommerfeld number', 'lubrication regimes', 'bearing materials', 'oil flow and heat'],
  prerequisites: ['md-couplings-flexibility'],
  sources: ['eng-md-ch6-shigley-bearings', 'eng-md-ch6-khurmi-bearings', 'eng-md-ch6-mrcet-bearings', 'eng-md-ch6-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'A rolling pin on a puddle of syrup' },
    { kind: 'para', text: 'Chapter 5 priced the spine: the shaft, the keys, the couplings. Chapter 6 asks the question every spinning machine must answer: WHAT LETS IT TURN EASILY? Something has to hold a spinning shaft off the walls around it, and that something is the bearing. This lesson owns the older, quieter half of the bearing world: the SLIDING bearing, where the shaft surface itself — the JOURNAL — rests on a film of oil thinner than a human hair, and turns on that film almost without touching anything at all.' },
    { kind: 'para', text: 'Try the picture a five-year-old already owns. Put a rolling pin on a puddle of syrup. Press it down if you like — the syrup pushes back, and the pin rides ON the syrup, not on the table. Now spin the pin. It turns easily, because a liquid lets things slide across it at a price set only by its thickness. A journal bearing is exactly this game with steel and oil: the shaft is the pin, the bush is the table, the oil film is the syrup — and this lesson prices what that film costs, what it carries, and what it needs to survive.' },
    { kind: 'callout', tone: 'definition', title: 'The journal bearing', text: 'A journal bearing is a sliding-contact bearing in which a rotating shaft surface (the journal) rides on a pressurized film of lubricant inside a sleeve (the bush); the film separates the metal surfaces so they never touch while the machine runs. In five-year-old words: the spinning stick floats on a puddle of syrup squeezed between it and its cradle, and floats so well that steel never kisses steel.' },
    { kind: 'terms', items: [
      { term: 'journal', def: 'the part of the shaft surface that rides inside the bearing — the shaft is the journal here, doing one job' },
      { term: 'bush', def: 'the sleeve that cradles the journal — the mating surface the film lives against' },
      { term: 'radial clearance c', def: 'the hair-thin gap between journal and bush at the same radius — OUR register uses 0.05 mm on a 50 mm journal' },
      { term: 'clearance ratio c/r', def: 'the gap compared to the radius — 0.002 in OUR register: two-thousandths of the radius, the honest working band' },
      { term: 'projected area', def: 'the rectangle d*L the film pressure is priced over — the honest convention for bearing pressure' },
      { term: 'lubricant film', def: 'the oil layer between journal and bush — the real bearing, of which the metal parts are only the walls' },
    ] },
    { kind: 'heading', text: 'One machine, two bearing worlds' },
    { kind: 'para', text: 'Every bearing on the shelf belongs to one of two worlds, and honest designers choose between them like choosing between two kinds of helpers. The SLIDING world (this lesson) carries the load on a fluid film: no hard contact at all while running, quiet, cheap, forgiving of dirt that embeds in a soft lining — but it demands oil discipline: the right viscosity, the right supply, the right clearance, or the film dies and the metal dies with it. The ROLLING world (the next lesson) carries the load on balls and rollers: point contact, fatigue-limited, sealed and greased, happy to start from rest without protest. Machines mix them freely: an electric motor runs its rotor on rolling bearings while its bigger, slower, heavier cousin — a turbine, a big pump — turns on journals.' },
    { kind: 'para', text: 'Why keep the sliding world at all, when balls are so convenient? Three honest reasons. FIRST: capacity — a journal spreads the load over a whole strip of shaft; a ball concentrates it on a spot smaller than a pinhead, and there is a limit to how long a spot-contact part survives a heavy, steady, slow load. SECOND: speed — at high speed the film gets BETTER (the pump behind the film runs on speed), while rolling contacts get worse (each ball laps the race more often per second). THIRD: forgivingness — a soft babbitt lining embeds grit and yields to misalignment where a hardened ball would bruisie or brinell. The sliding world is the quiet specialist for heavy, fast, steady duty. Our register in this chapter is exactly such a duty.' },
    { kind: 'figure', caption: 'The journal anatomy — a 50 mm journal, a 75 mm bush, a 0.05 mm film, and the 3000 N load the film must carry', svg: mdTF1() },
    { kind: 'heading', text: 'Viscosity: the only property that matters here' },
    { kind: 'para', text: 'Before any arithmetic, meet the oil properly. Viscosity is a fluid\u2019s resistance to being sheared — how hard it is to slide one layer of the liquid across another. Honey is viscous; water barely; the oils between them are graded by exactly this number. In a bearing the film works entirely by shearing: the journal surface drags the oil around, layer after layer slides across layer, and the resistance to that sliding IS the friction we are about to price. The viscosity is the oil\u2019s personality — every number in this lesson is downstream of it.' },
    { kind: 'callout', tone: 'definition', title: 'Absolute (dynamic) viscosity', text: 'The absolute or dynamic viscosity mu is the ratio of shear stress to the velocity gradient in a sheared fluid: shear stress = mu * (velocity change per gap). Its SI unit is the pascal-second (Pa·s). In five-year-old words: viscosity is how sticky the syrup is — the stickier it is, the more the layers argue when the pin drags them along.' },
    { kind: 'para', text: 'OUR register declares mu = 0.028 Pa·s — 28 millipascal-seconds, the classic band for an SAE 10 oil at around 60 degrees Celsius. Name what those numbers mean physically: an SAE 10 is a THIN oil — light, quick, at home in fast, moderate-load service; and 60 degrees C is a warm, healthy bearing, running hot enough to keep the oil at its working thinness. Viscosity falls as oil warms (a fact every bearing ledger must respect: the film you designed at cold-bench viscosity is NOT the film you run at operating temperature), so the honest design walk always prices the OIL AT ITS OPERATING temperature, never the bottle label.' },
    { kind: 'heading', text: 'The pressure the film must carry' },
    { kind: 'para', text: 'The first honest number in any bearing ledger is the load per area the film must support. The load W = 3000 N comes down through the journal onto the film; the area that carries it is the PROJECTED area: the rectangle whose sides are the journal diameter d = 50 mm and the bush length L = 75 mm. Why projected and not the curved wrap-around surface? Because pressure acts along its own direction — the vertical load is carried by the vertical components of the film pressure pushing on the journal, and those components add up exactly as if the pressure acted on the flat rectangle of the same width and length. The convention prices the load honestly and makes every chart in the bearing literature comparable.' },
    { kind: 'derivation', title: 'The bearing pressure, derived and priced', statement: 'A journal of diameter d inside a bush of length L carries a steady radial load W; the film pressure is quoted over the projected area d*L.', steps: [
      { label: 'Write the projected area', formula: 'A_proj = d \\cdot L', explanation: 'the rectangle 50 mm wide by 75 mm long — the honest area the load prices over.' },
      { label: 'Substitute OUR register', explanation: 'd and L in meters: the projected patch is 0.05*0.075 = 0.00375 m² — 3750 square millimeters, about a large postage stamp of film carrying a 3 kg-force load.' },
      { label: 'Divide load by area', formula: 'P = \\frac{W}{A_{proj}} = \\frac{3000}{0.00375} = 800{,}000 \\text{ Pa}', explanation: 'exactly 0.8 MPa — a gentle pressure for steel, a real pressure for a liquid film.' },
    ], result: 'P = W/(d·L) = 0.8 MPa EXACT — the first pin of the register, priced over the projected stamp of film.' },
    { kind: 'para', text: 'Hold that 0.8 MPa in your head, because it is a healthy design point and you should know why. Too LOW a pressure (a long bearing under a light load) wastes shaft length and friction area — the film chews power it need not. Too HIGH a pressure starves the film: the oil gets squeezed thin, the temperature climbs (more pressure, more shear, more heat), and the regime walks backward toward contact. The classic journals run roughly 0.5 to 2 MPa in steady service; OUR 0.8 sits comfortably in the middle of that band, and everything the rest of this lesson prices is priced AT this pressure.' },
    { kind: 'table', caption: 'OUR register at a glance — every number the lesson walks, declared once and used everywhere', head: ['quantity', 'symbol', 'value', 'where it comes from'], rows: [
      ['journal diameter', 'd', '50 mm', 'declared'],
      ['journal radius', 'r', '25 mm', 'd/2'],
      ['bush length', 'L', '75 mm', 'declared (L/D = 1.5)'],
      ['radial clearance', 'c', '0.05 mm', 'declared (c/r = 0.002)'],
      ['speed', 'n', '1440 rpm', 'declared'],
      ['speed, per second', 'n_s', '24 rev/s', 'n/60'],
      ['angular speed', 'omega', '150.796447 rad/s', '2*pi*n_s'],
      ['radial load', 'W', '3000 N', 'declared'],
      ['viscosity (at 60 degrees C)', 'mu', '0.028 Pa·s', 'declared — the SAE 10 band'],
      ['bearing pressure', 'P', '0.8 MPa EXACT', 'W/(d*L)'],
    ] },
    { kind: 'heading', text: 'The three regimes of the film' },
    { kind: 'para', text: 'The film is not one thing; it is three things on a dial. At the far left sits BOUNDARY lubrication: so little film that the tallest bumps on the two surfaces — their asperities — touch through it; the load rides on solid-to-solid patches, friction is high, and wear happens whenever anything moves. In the middle sits MIXED lubrication: a partial film carrying part of the load, contact patches carrying the rest — the transition, and the most dangerous place to loiter, because it is hot, wearing, and unstable. At the far right sits FULL-FILM (hydrodynamic) lubrication: the surfaces completely separated, the load carried entirely by the pressure inside the oil, friction tiny, wear effectively zero. The whole craft of journal-bearing design is choosing the duty and the geometry so the machine LIVES at the far right.' },
    { kind: 'figure', caption: 'The three regimes — boundary (asperities touch), mixed (partial film), full film (nothing touches)', svg: mdTF2() },
    { kind: 'para', text: 'What turns the dial from left to right? Three inputs, and they multiply together: more SPEED (the film needs motion to build pressure — a stopped journal has no film at all), enough VISCOSITY (a thicker oil resists being squeezed out of the gap), and the right GEOMETRY (a small enough clearance ratio for the wedge to work). Together they compress into the classic dimensionless dial of the bearing world: the bearing characteristic number. Divide the viscosity times the speed by the pressure — mu*n/P — and the units cancel completely (Pa·s times 1/s divided by Pa): a pure number that says WHERE on the dial you sit. Small values mean slow, thin, heavily loaded — the boundary and mixed zones. Large values mean fast, viscous, lightly loaded — the full-film home.' },
    { kind: 'callout', tone: 'definition', title: 'The bearing characteristic number (BCN)', text: 'The bearing characteristic number is BCN = mu*n/P: absolute viscosity times rotational speed divided by bearing pressure — a dimensionless index of where the bearing sits on the regime dial. In five-year-old words: it is one dial hand built from how sticky, how fast, and how squeezed the puddle is — and the hand tells you whether the pin is riding the syrup or grinding the table.' },
    { kind: 'para', text: 'Price OUR dial position. BCN = mu*n_s/P = 0.028 * 24 / 800,000 = 0.672/800,000 = 8.4e-7 EXACT — a pure number, and a healthy one: it sits the operating point on the full-film side of the regime curve\u2019s knee. And the geometry correction? Two journals with the same BCN but different clearance ratios do NOT sit equally well, so the honest index scales by the geometry: the Sommerfeld number.' },
    { kind: 'figure', caption: 'The regime curve — friction against BCN, the knee, and OUR point at 8.4e-7 deep in the full-film zone', svg: mdTF3() },
    { kind: 'callout', tone: 'definition', title: 'The Sommerfeld number', text: 'The Sommerfeld number is S = (r/c)² * (mu·n_s/P): the bearing characteristic number scaled by the square of the clearance-ratio inverse — the geometry-aware regime index of hydrodynamic bearing theory. In five-year-old words: the same dial hand, corrected for how wide the gap is — a skinny gap and a fat gap do not play by the same rules even with the same syrup and speed.' },
    { kind: 'para', text: 'S = 0.21 EXACT. Why the square, and why the inverse ratio? Because the film\u2019s ability to carry load without collapsing grows steeply as the gap narrows — halve the clearance and the load capacity does not halve, it multiplies (the pressure the wedge can pump goes roughly with the square of how fine the wedge is). Dividing r by c captures fineness; squaring captures the steepness. A Sommerfeld number around 0.2 is textbook full-film: the load is carried with margin, the friction coefficient sits under one percent of the load, and the temperature the film runs at is one the oil can live at. Which brings the lesson to the man who first priced that friction honestly.' },
    { kind: 'heading', text: 'Petroff\u2019s equation: the friction of the film' },
    { kind: 'para', text: 'Petroff asked the simplest possible honest question about a journal bearing: if the journal runs CONCENTRIC in its bush — dead center, the gap the same all around — what does the oil film cost in friction? He assumed what our figure shows: a cylinder of radius r spinning inside a sleeve with a thin uniform film of thickness c, dragging the oil around at surface speed v. The oil between them is sheared steadily, the shear stress at the metal surface is mu times v over c (velocity change v across gap c), and that stress acting over the journal area, times the radius for torque, gives the friction torque. Solve it and one of the most elegant results in machine design falls out.' },
    { kind: 'derivation', title: 'Petroff, derived once honestly', statement: 'A journal of radius r spins at surface speed v in a concentric film of thickness c and viscosity mu; the friction coefficient f follows from the shear stress on the journal surface.', steps: [
      { label: 'Shear stress at the wall', formula: '\\tau = \\mu \\cdot \\frac{v}{c}', explanation: 'velocity change v across gap c — the film is a steady shear block; mu*v/c is the drag per unit area.' },
      { label: 'Friction force on the journal', formula: 'F_f = \\tau \\cdot (2 \\pi r L)', explanation: 'the stress acts over the wrap-around area 2*pi*r*L of the journal skin.' },
      { label: 'Friction torque and coefficient', explanation: 'T_f = F_f*r, and f = T_f/(W*r) — substitute v = pi*d*n_s = 2*pi*r*n_s and P = W/(d*L); the pi-factors collapse into 2*pi² — the Petroff form.' },
    ], result: 'f = 2*pi² * (mu*n_s/P) * (r/c) — the friction coefficient as pure bookkeeping of viscosity, speed, pressure and clearance ratio.' },
    { kind: 'para', text: 'Price OUR register: f = 2*pi² * 8.4e-7 * 500 = 0.008290467696915061 — shipped as 0.008290. Say what that number MEANS, because it is the whole point of the film: the friction force is eight-tenths of one percent of the load. Slide the same load on dry steel and the coefficient would be fifteen or twenty times larger; the film buys a friction cost smaller than a rolling bearing\u2019s, and it does it with zero metal contact. Notice also the two honest lines hidden in the formula: f grows with clearance ratio (a sloppier gap shears harder) and f FALLS as the pressure rises (squeeze harder, and the same shear costs a smaller fraction of the load) — the full-film signature on the regime curve\u2019s right-hand slope.' },
    { kind: 'example', title: 'The Petroff walk, one pass, both forms', steps: [
      'Sol. OUR journal: d 50, L 75, c 0.05 mm; n 1440 rpm; W 3000 N; mu 0.028 Pa·s.',
      'Now, P = W/(d*L) = 3000/0.00375 = 800,000 Pa = 0.8 MPa EXACT, and BCN = mu*n_s/P = 0.028*24/800,000 = 8.4e-7 EXACT.',
      'So, the Petroff coefficient: f = 2*pi²*(mu*n_s/P)*(r/c) = 2*pi²*8.4e-7*500 = 0.008290467696915061 — call it 0.008290.',
      'Now, the same answer by the torque form: T_f = 4*pi²*mu*n_s*r³*L/c = 0.6217850772686296 N·m, and f = T_f/(W*r) = 0.6217850772686296/75 = 0.008290467696915061 — the SAME number, digit for digit.',
      'Hence two forms, one physics: the coefficient form and the torque form are the same equation wearing two coats, and either cross-checks the other.',
      '∴ f = 0.008290, T_f = 0.621785 N·m, both forms EXACT equal — the film turns the journal for eight-tenths of one percent of its load.',
    ], answer: 'f = 0.008290 (0.008290467696915061 exactly); T_f = 0.621785 N·m by both the coefficient and the direct torque form.' },
    { kind: 'figure', caption: 'The wedge film — why the gap must CONVERGE: the pressure grows into the wedge and peaks inside it', svg: mdTF4() },
    { kind: 'para', text: 'Petroff\u2019s concentric assumption is honest — and incomplete in exactly one instructive way. A loaded journal does not actually sit centered: the load pushes the shaft down until the film pressure under it balances the load, and the journal settles slightly OFF-center, riding on a wedge of oil that is thickest on the open side and thinnest on the loaded side. The wedge is not a defect; it is the ENGINE. A converging gap dragged by a moving surface pumps oil pressure — the gap squeezes the oil faster than it can leak away, the pressure climbs inside the wedge, peaks there, and lets go downstream. That pumped pressure is what carries W. Petroff\u2019s concentric film explains the friction perfectly (shear does not care much about the shape of the gap), but the LOAD CAPACITY lives in the eccentric wedge.' },
    { kind: 'figure', caption: 'Concentric vs eccentric — the shift e, the eccentricity ratio eps, and h_min at the squeeze side', svg: mdTF6() },
    { kind: 'para', text: 'The full theory names the eccentricity ratio eps = e/c — the shift measured against the clearance — and the minimum film thickness h_min = c(1 − eps): at eps = 0 the journal is concentric (h_min = c, no load), at eps = 1 it has touched (h_min = 0, disaster). Real journals run at moderate eccentricity: enough wedge to carry the load with margin, far from the touch. OUR register prices Petroff\u2019s honest first word — the friction — and names the chart journey (eccentricity, minimum film, oil flow through the wedge) as the full theory\u2019s second word: the charts are looked up, the physics is owned here. The bearing discipline in one sentence: build the wedge, feed it oil, keep the journal off the wall, and take the friction Petroff priced.' },
    { kind: 'heading', text: 'The heat the film pays for everything' },
    { kind: 'para', text: 'Friction at 0.008290 sounds like nothing — but multiply it by the load and the speed and it becomes HEAT that never stops arriving. OUR walk: the friction torque T_f = 0.621785 N·m spins at omega = 150.796447 rad/s, so the friction power is Q_gen = T_f*omega = 0.6217850772686296 * 150.796447 = 93.762981 watts. Cross-check by the force-speed road: the friction force is f*W = 24.871403 N and it drags at the journal surface speed v = pi*d*n_s = 3.769911 m/s, so Q = f*W*v = 93.762981 W — the same number, EXACT, by a road that never touched torque. Ninety-four watts sounds small; but a hair-thin film has nowhere to put it, and a bearing that cannot shed its friction heat cooks its own oil (viscosity falls, film thins, regime walks left, friction climbs — the failure spiral every real bearing ledger respects).' },
    { kind: 'example', title: 'The heat walk — how much oil keeps OUR bearing honest', steps: [
      'Sol. The film generates Q_gen = 93.762981 W (both roads: T_f*omega and f*W*v land the same number EXACT).',
      'Now, the oil must carry its share out: warming by a declared delta-T = 30 degrees C crossing the bearing, with specific heat c_oil = 1900 J per kg-degree declared.',
      'So, each kilogram of oil per second removes 1900*30 = 57,000 J of heat; the mass flow that balances the walk: m_dot = 93.762981/57,000 = 0.001644965 kg/s.',
      'Now, read the same number the ways a maintenance sheet writes it: 1.644965 grams per second, or 5.921872 kilograms per hour.',
      'Hence the honest verdict: OUR bearing needs about 6 kg of oil circulation every hour to hold its 30-degree band — a trivial trickle for a pressure feed, a real number for a wick or ring-fed bush.',
      '∴ m_dot = 1.644965 g/s = 5.921872 kg/h at delta-T 30 degrees C — the oil ledger closes only if the supply delivers it.',
    ], answer: 'm_dot = 0.001644965 kg/s = 1.644965 g/s = 5.921872 kg/h — the circulation the 93.762981 W walk demands at a 30-degree rise.', figures: [{ caption: 'The heat ledger at OUR register: 93.762981 W in, the oil share out at 1.644965 g/s and delta-T 30, conduction the rest', svg: mdTF5() }] },
    { kind: 'figure', caption: 'The heat ledger — friction power in, the two honest exits, and the 5.921872 kg/h oil circulation the walk prices', svg: mdTF5() },
    { kind: 'para', text: 'Notice what the heat walk quietly taught: the oil is not only a lubricant, it is the COOLANT. That double job is why bigger journals get pressure feeds (an oil pump that delivers exactly the m_dot the walk demands) and why small, cool bushes can live on rings and wicks that trickle. It is also why temperature is the bearing\u2019s own honest dashboard: a journal that runs steadily warm is fine, a journal whose temperature keeps CLIMBING hour over hour is telling you the film is thinning and the spiral has started. Every good bearing ledger ends with a thermometer.' },
    { kind: 'heading', text: 'Bearing materials: the soft servant' },
    { kind: 'para', text: 'One more vocabulary, and it is a lovely inversion: the bearing metal is chosen SOFT, and chosen soft on purpose. The journal (steel, hardened where it matters) is the precious part; the bush lining is the sacrificial servant, and its virtues are exactly the opposite of hardness. EMBEDDABILITY: a soft lining swallows grit that would otherwise lap the journal — the dirt goes into the bearing, not through it. CONFORMABILITY: a soft lining yields a little to misalignment and edge loading, spreading the load instead of concentrating it. The classic servant is BABBITT — a tin or lead alloy whose whole personality is soft, slippery against steel, and kind; bronzes serve hotter, higher-pressure duties by trading some embeddability for strength; and the lining concept (a thin babbitt layer on a strong steel shell) gets both: the servant\u2019s skin on the worker\u2019s body.' },
    { kind: 'table', caption: 'The bearing-material personalities (declared teaching properties — OUR words, no book table reproduced)', head: ['material', 'the personality', 'where it serves'], rows: [
      ['babbitt (tin/lead alloy)', 'softest: best embeddability and conformability, modest strength and temperature', 'the lining skin on steady, well-fed journals'],
      ['bronze', 'stronger and hotter-running, less forgiving of grit', 'standalone bushes on moderate duty'],
      ['babbitt-lined steel shell', 'the servant\u2019s skin on the worker\u2019s body — thin soft layer, strong back', 'the big-journal standard: engine and turbine bearings'],
      ['plastic/polymer linings', 'quiet, grease-fed, low-load servants', 'small appliances and light duty'],
    ] },
    { kind: 'para', text: 'The softness rule has one honest corollary: the START-UP and the SHUTDOWN are where the lining earns its keep, because a stopped journal has NO film — the full-film world only exists above some speed. Every start is a brief boundary-regime walk: metal touches metal through the last traces of oil until the film builds. That is why big machines (which cannot easily be lifted by hand) use jacking oil at start-up, why repeated jog-stop cycles murder journal bearings, and why the regime chart\u2019s left edge is not an academic place — it is where the wear is actually paid. The design discipline: arrive at full film FAST, leave it SLOWLY, and let the soft lining survive the crossings.' },
    { kind: 'heading', text: 'What the film is really for' },
    { kind: 'para', text: 'Close the loop on what this lesson\u2019s numbers are actually FOR. The friction number (f = 0.008290) prices the energy bill; the heat walk (93.762981 W, 5.921872 kg/h) prices the cooling bill; the regime indices (BCN 8.4e-7, S 0.21) price WHERE the bearing lives on the dial. But the film has one more job that no friction ledger shows: it is a SPRING and a DAMPER. The oil film does not just carry the static load — it stiffens against shaft motion, it cushions vibration, it damps the shaft\u2019s little wanderings before they can grow. That film stiffness joins the shaft\u2019s own bending stiffness in deciding where the shaft line\u2019s critical speeds fall — the whirling question our own Theory of Machines sibling (tom-critical-speed-whirling) prices properly, and the reason a bearing swap can move a whirl. A bearing is not a part you add to a shaft line; it is a stiffness and a damping you insert into it.' },
    { kind: 'terms', items: [
      { term: 'bearing characteristic number', def: 'mu*n/P — the dimensionless regime dial: small means boundary-ish, large means full film' },
      { term: 'Sommerfeld number', def: '(r/c)² times the BCN — the geometry-aware regime index; OUR 0.21 is deep full-film' },
      { term: 'Petroff equation', def: 'f = 2*pi²*(mu*n_s/P)*(r/c) — the concentric-film friction coefficient; OUR 0.008290' },
      { term: 'eccentricity ratio eps', def: 'e/c — how far the loaded journal settles off-center; h_min = c(1 − eps) at the squeeze side' },
      { term: 'wedge film', def: 'the converging gap that pumps the oil pressure and carries the load — the engine of the full-film regime' },
      { term: 'embeddability', def: 'the soft lining\u2019s virtue of swallowing grit — dirt goes into the bearing, not through it' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 6.1', items: [
      { q: 'Why is bearing pressure priced over the PROJECTED area d*L and not the curved wrap-around surface?',
        options: ['because the bush is flat inside', 'because the load\u2019s own direction prices the vertical components of the film pressure, which add exactly like pressure on the flat rectangle of the same width and length', 'because charts refuse curved areas', 'because oil cannot stick to curves', 'because the journal is hollow'],
        answer: 0,
        explain: 'The vertical load is carried by the vertical components of the film pressure acting on the journal; those components sum exactly as if the same pressure acted on the projected rectangle d wide by L long. The convention is honest arithmetic, not laziness — and it makes every bearing chart in the literature comparable.' },
      { q: 'OUR register prices BCN = mu*n_s/P. What does the number 8.4e-7 tell you, and where does OUR bearing live?',
        options: ['it is the friction coefficient — the bearing is very slippery', 'it is the oil flow rate — about 6 kg per hour', 'it is the clearance ratio — the gap is two-thousandths of the radius', 'it is a pure dimensionless regime index — OUR point sits deep in the full-film zone, right of the curve\u2019s knee', 'it is the oil temperature rise — the film runs 30 degrees warm'],
        answer: 3,
        explain: 'Pa·s times 1/s divided by Pa cancels completely, so BCN is a pure number indexing WHERE on the regime dial the bearing sits. At 8.4e-7 with the geometry-corrected Sommerfeld S = 0.21, OUR operating point is well past the knee — full film, load carried by oil pressure, metal never touching metal.' },
      { q: 'Petroff\u2019s coefficient form and his torque form both landed 0.621785 N·m / 0.008290. What does that exact agreement prove?',
        options: ['that the oil film is incompressible', 'that the journal is perfectly concentric', 'that the two forms are the same physics wearing two coats — either cross-checks the other', 'that viscosity stays constant with temperature', 'that Petroff\u2019s equation assumes boundary lubrication'],
        answer: 2,
        explain: 'f = 2*pi²*(mu*n_s/P)*(r/c) and T_f = 4*pi²*mu*n_s*r³*L/c are algebraically the same statement — substitute P = W/(d*L) and v = 2*pi*r*n_s and the pi-factors collapse identically. Landing the same 0.6217850772686296 digit-for-digit is the honest cross-check that the arithmetic, not the form, is right.' },
      { q: 'Why does the full-film friction coefficient FALL as the bearing pressure RISES — the signature our S = 0.21 register shows?',
        options: ['because hot oil flows better', 'because higher pressure pumps the wedge harder and grows the film', 'because steel softens under load', 'because the same shear cost becomes a smaller fraction of a bigger load — the film\u2019s drag barely changes while W climbs', 'because the journal speeds up under load'],
        answer: 3,
        explain: 'Petroff\u2019s shear cost depends on viscosity, speed and clearance — not on the load — while the coefficient divides that cost by W*r. Double P and the drag stays near enough the same while the denominator doubles: f halves (the engine-verified linearity), which is exactly the right-hand slope of the regime curve.' },
      { q: 'The heat walk priced 5.921872 kg of oil per hour. What breaks if the supply delivers LESS than that?',
        options: ['the friction coefficient drops to zero', 'the oil warms past its band, its viscosity falls, the film thins, the regime walks toward boundary — the failure spiral', 'the journal radius shrinks', 'the oil carries too much heat and the bearing freezes', 'nothing — conduction alone always suffices'],
        answer: 1,
        explain: 'The walk balances Q_gen = 93.762981 W against oil warmed by 30 degrees at 1900 J per kg-degree; starve the flow and the balance temperature climbs instead. Hotter oil is thinner oil, a thinner film sits closer to the knee, friction rises, heat rises — the spiral that ends in a wiped lining. The oil ledger must close.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 6.1', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three lubrication regimes and say, in one honest line each, who carries the load in each.',
          solution: [
            'Sol. The dial runs boundary, mixed, full film, left to right.',
            'Now, boundary: so little film that asperities touch through it — the load rides on solid contact patches; wear lives here.',
            'So, mixed: a partial film carries part of the load, contact patches the rest — the hot, unstable transition.',
            'Hence full film: the load is carried entirely by pressure pumped INSIDE the oil wedge; nothing touches, wear effectively zero.',
            '∴ The regimes decide whether wear or friction is your enemy — the design goal is to live at full film.',
          ], answer: 'boundary (solid patches carry), mixed (film + patches share), full film (oil pressure alone carries).' },
        { q: 'Explain why BCN = mu*n/P is dimensionless — no unit bookkeeping allowed, just the physics of the cancellation.',
          solution: [
            'Sol. Look at the units of each factor in Pa·s times rev/s divided by Pa.',
            'Now, mu carries Pa·s, the speed carries 1/s (per second, the unit of a rate), and P carries Pa.',
            'So, multiply mu by speed: (Pa·s)*(1/s) = Pa — the seconds cancel inside the product.',
            'Hence divide by P: Pa/Pa = 1 — nothing survives but a pure number.',
            '∴ BCN is dimensionless because viscosity already carries time: speed cancels it against pressure.',
          ], answer: 'BCN is dimensionless — the seconds in mu cancel against the speed, and the pascals cancel against P.' },
        { q: 'Why is a journal bearing\u2019s lining chosen SOFT when the journal is hard steel?',
          solution: [
            'Sol. The pairing is soft servant on hard master, by design.',
            'Now, embeddability: the soft lining swallows grit that would lap a hard journal — the dirt goes into the bearing, not through it.',
            'So, conformability: the lining yields a little under misalignment and edge loading, spreading load instead of concentrating it.',
            'Hence the precious surface (the journal) stays smooth and true, while the sacrificial lining takes the abuse and is cheap to renew.',
            '∴ Soft-on-hard is deliberate: the lining earns its keep by being the part you are happy to replace.',
          ], answer: 'the lining is the sacrificial servant — embeddability and conformability protect the precious hardened journal.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the bearing pressure of OUR register: W = 3000 N on a 50 mm journal, 75 mm bush.',
          solution: [
            'Sol. The projected area: A_proj = d*L = 0.05*0.075.',
            'Now, A_proj = 0.00375 m² (3750 mm² — the postage stamp).',
            'So, P = W/A_proj = 3000/0.00375 = 800,000 Pa.',
            'Hence 0.8 MPa EXACT — comfortably inside the classic 0.5-to-2 MPa journal band.',
            '∴ P = 0.8 MPa EXACT.',
          ], answer: 'P = 3000/0.00375 = 800,000 Pa = 0.8 MPa EXACT.' },
        { q: 'Price OUR bearing characteristic number at n_s = 24 rev/s and mu = 0.028 Pa·s.',
          solution: [
            'Sol. BCN = mu*n_s/P with P = 800,000 Pa from the pressure walk.',
            'Now, mu*n_s = 0.028*24 = 0.672 Pa.',
            'So, BCN = 0.672/800,000 = 8.4e-7.',
            'Hence a pure number — and healthy: right of the regime curve\u2019s knee.',
            '∴ BCN = 8.4e-7 EXACT.',
          ], answer: 'BCN = 0.672/800,000 = 8.4e-7 EXACT — the full-film side of the dial.' },
        { q: 'Price OUR Sommerfeld number with r = 25 mm and c = 0.05 mm.',
          solution: [
            'Sol. S = (r/c)²*(mu*n_s/P).',
            'Now, r/c = 25/0.05 = 500, so (r/c)² = 250,000.',
            'So, S = 250,000*8.4e-7 = 0.21.',
            'Hence geometry-aware and deep full-film — the fineness of the gap doubles credit in the square.',
            '∴ S = 0.21 EXACT.',
          ], answer: 'S = 500² * 8.4e-7 = 0.21 EXACT — deep in the full-film regime.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price OUR Petroff friction coefficient exactly.',
          solution: [
            'Sol. f = 2*pi²*(mu*n_s/P)*(r/c).',
            'Now, 2*pi² = 19.7392088, and the BCN factor is 8.4e-7, and r/c = 500.',
            'So, f = 19.7392088*8.4e-7*500 = 0.008290467696915061.',
            'Hence shipped as 0.008290 — the friction force is eight-tenths of one percent of the load.',
            '∴ f = 0.008290 (0.008290467696915061 exactly).',
          ], answer: 'f = 0.008290467696915061, shipped 0.008290.' },
        { q: 'Price OUR friction torque T_f by the coefficient road.',
          solution: [
            'Sol. T_f = f*W*r.',
            'Now, f*W = 0.008290467696915061*3000 = 24.871403 N (the drag force on the skin).',
            'So, T_f = 24.871403*0.025 = 0.6217850772686296 N·m.',
            'Hence 0.621785 N·m — the torque the oil charges for the turn.',
            '∴ T_f = 0.621785 N·m.',
          ], answer: 'T_f = 0.008290*3000*0.025 = 0.621785 N·m.' },
        { q: 'Cross-price T_f by Petroff\u2019s DIRECT torque form and confirm the two roads agree EXACTLY.',
          solution: [
            'Sol. The direct form: T_f = 4*pi²*mu*n_s*r³*L/c.',
            'Now, 4*pi²*mu*n_s = 39.4784176*0.672 = 26.52949663; r³ = 0.025³ = 1.5625e-5 m³.',
            'So, T_f = 26.52949663*1.5625e-5*0.075/5e-5 = 26.52949663*0.0234375 = 0.6217850772686296 N·m.',
            'Hence the SAME 0.6217850772686296 digit for digit — two forms, one physics; either cross-checks the other.',
            '∴ T_f = 0.6217850772686296 N·m by BOTH roads, EXACT equal.',
          ], answer: 'the direct form lands the same 0.6217850772686296 EXACT — the two Petroff forms agree digit for digit.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Price OUR friction power Q_gen by the torque road.',
          solution: [
            'Sol. Q_gen = T_f*omega.',
            'Now, omega = 2*pi*n_s = 2*pi*24 = 150.796447 rad/s.',
            'So, Q_gen = 0.6217850772686296*150.796447 = 93.762981 W.',
            'Hence ninety-four watts of continuous heat from a film 0.05 mm thick — small number, urgent business.',
            '∴ Q_gen = 93.762981 W.',
          ], answer: 'Q_gen = 0.621785*150.796447 = 93.762981 W.', figures: [{ caption: 'The heat flow strip: 93.762981 W from the film, the oil share out at delta-T 30, conduction the rest', svg: mdTS1() }] },
        { q: 'Cross-price Q_gen by the force-speed road and confirm the EXACT agreement.',
          solution: [
            'Sol. The force-speed road: Q = f*W*v.',
            'Now, v = pi*d*n_s = pi*0.05*24 = 3.769911 m/s (the journal skin speed).',
            'So, Q = 0.008290467696915061*3000*3.769911 = 24.871403*3.769911 = 93.762981 W.',
            'Hence the same 93.762981 EXACT — torque*omega and force*velocity are the same statement in two clothes.',
            '∴ Q_gen = 93.762981 W by both roads, EXACT equal.',
          ], answer: 'Q = f*W*v = 93.762981 W, EXACT equal to the torque road.' },
        { q: 'Price the oil circulation OUR bearing needs to hold a 30-degree rise.',
          solution: [
            'Sol. Balance: m_dot*c_oil*delta-T = Q_gen, with c_oil = 1900 and delta-T = 30 declared.',
            'Now, each kg/s removes 1900*30 = 57,000 J/s; so m_dot = 93.762981/57,000.',
            'So, m_dot = 0.001644965 kg/s = 1.644965 g/s.',
            'Hence 0.001644965*3600 = 5.921872 kg/h — about six kilograms of oil per hour keeps the band honest.',
            '∴ m_dot = 1.644965 g/s = 5.921872 kg/h at delta-T 30 degrees C.',
          ], answer: 'm_dot = 93.762981/57,000 = 0.001644965 kg/s = 5.921872 kg/h.', figures: [{ caption: 'The eccentricity ledger: the concentric Petroff assumption vs the loaded journal\u2019s off-center wedge', svg: mdTS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Why does START-UP — not steady running — pay the journal\u2019s wear bill?',
          solution: [
            'Sol. A stopped journal has no film: the pump behind full film runs on SPEED.',
            'Now, at start-up the journal turns inside the last traces of oil — boundary regime, asperities touching, wear real.',
            'So, the film builds only as speed and the wedge pick up; once past the knee, nothing touches and wear effectively stops.',
            'Hence every start is a brief walk across the dangerous left edge of the dial — arrive at full film fast, leave slowly, let the soft lining survive the crossings.',
            '∴ Start-up pays the wear because the film is absent at rest and only builds with speed.',
          ], answer: 'the film only exists above speed — every start crosses the boundary regime where wear is actually paid.' },
        { q: 'A journal bearing\u2019s temperature keeps climbing hour over hour. Name the spiral and the honest response.',
          solution: [
            'Sol. The climbing thermometer is the film\u2019s own distress signal.',
            'Now, hotter oil means lower viscosity (mu falls), and BCN = mu*n_s/P falls with it.',
            'So, the operating point walks LEFT toward the knee — friction climbs, heat climbs, viscosity falls again: the failure spiral.',
            'Hence the honest response is to restore the ledger: more oil flow (raise m_dot past 5.921872 kg/h), or cooler oil, or a less starved clearance — never to wait it out.',
            '∴ The spiral is heat-thin-film-friction-heat; the response is the oil ledger, fixed at the supply.',
          ], answer: 'heat thins the oil, the thin film raises friction, friction makes heat — break the spiral at the oil supply.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Price OUR journal end-to-end and give the honest verdict a maintenance sheet would carry.',
          solution: [
            'Sol. The register: d 50, L 75, c 0.05 mm; n 1440 rpm; W 3000 N; mu 0.028 Pa·s.',
            'Now, P = 0.8 MPa EXACT; BCN = 8.4e-7 EXACT; S = 0.21 EXACT — deep full film.',
            'So, f = 0.008290; T_f = 0.621785 N·m; Q_gen = 93.762981 W by two EXACT-equal roads.',
            'Now, the oil ledger: m_dot = 1.644965 g/s = 5.921872 kg/h at delta-T 30 degrees C.',
            'So, the verdict: full-film, healthy margins, friction under one percent, and a supply contract of about 6 kg/h — with start-up handled by the soft lining.',
            'Hence the sheet line: OUR 50x75 journal at 1440 rpm carries 3000 N at S = 0.21 full film, sheds 93.762981 W through 5.921872 kg/h of oil, and never lets steel kiss steel while it runs.',
            '∴ P 0.8 MPa, BCN 8.4e-7, S 0.21, f 0.008290, T_f 0.621785 N·m, Q_gen 93.762981 W, m_dot 5.921872 kg/h — full-film honest.',
          ], answer: 'P 0.8 MPa; BCN 8.4e-7; S 0.21; f 0.008290; T_f 0.621785 N·m; Q_gen 93.762981 W; m_dot 5.921872 kg/h — the full-film verdict.' },
      ] },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdTS1(): string {
  const g: string[] = []
  g.push(mdTRect(40, 40, 520, 150, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTRect(70, 70, 150, 34, c842.rust, c842.rust, 1.6))
  g.push(mdTTxt(145, 92, 'Q_gen 93.762981 W', 11, c842.white))
  g.push(mdTArrow(230, 87, 300, 87, c842.teal, 2.2))
  g.push(mdTRect(306, 66, 224, 42, c842.panel, c842.teal, 1.6, 6))
  g.push(mdTHalo(418, 84, 'oil out: m_dot*57,000', 10.5, c842.tealInk))
  g.push(mdTHalo(418, 100, '1.644965 g/s at delta-T 30', 10, c842.teal))
  g.push(mdTArrow(418, 116, 418, 146, c842.amber, 1.8))
  g.push(mdTHalo(418, 164, 'the balance closes: supply = demand', 10.5, c842.amber))
  g.push(mdTTxt(300, 216, 'the ledger: 93.762981 W in, 57,000 J per kg of oil out — 0.001644965 kg/s pays it', 10, c842.mid))
  return mdTSvg(600, 240, 'Solution figure: the heat balance strip from friction power to the oil mass flow that closes it', g.join(''))
}

function mdTS2(): string {
  const g: string[] = []
  g.push(mdTRect(40, 34, 520, 216, c842.cream, c842.sep, 1.5, 8))
  g.push(mdTTxt(180, 58, 'concentric (Petroff)', 11, c842.teal, 'middle', '700'))
  g.push(mdTCirc(180, 140, 54, 'none', c842.teal, 2))
  g.push(mdTCirc(180, 140, 44, c842.white, c842.ink, 1.8))
  g.push(mdTHalo(180, 144, 'gap c everywhere', 10.5, c842.teal))
  g.push(mdTTxt(420, 58, 'loaded (eccentric)', 11, c842.rust, 'middle', '700'))
  g.push(mdTCirc(420, 140, 54, 'none', c842.rust, 2))
  g.push(mdTCirc(430, 132, 44, c842.white, c842.ink, 1.8))
  g.push(mdTHalo(466, 186, 'h_min', 10, c842.rust, 'start'))
  g.push(mdTHalo(360, 104, 'c', 10, c842.amber, 'start'))
  g.push(mdTHalo(300, 226, 'eps = e/c; h_min = c(1 − eps) — the wedge carries, Petroff prices the drag', 10.5, c842.ink))
  return mdTSvg(600, 250, 'Solution figure: concentric versus eccentric journal positions with the eccentricity ratio and minimum film thickness named', g.join(''))
}



// seat 6.2 (md602), ENG RUN 60 — machine-design ch.6, lesson 'Rolling Bearings: the L10 Arithmetic'.
// Orchestrator direct-write on the banked spec (spec-md602.md) after the swarm wave died
// empty (the degraded-gateway law, thirteenth cycle — the direct-write fallback behind every
// seat, per the RUN 50-59 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M25 (rolling bearings — the L10 arithmetic, all OUR declared numbers):
//   OUR deep-groove shelf 6208/6209/6210/6211 DECLARED: C 29,100/31,900/35,100/43,000 N;
//   C0 17,800/20,700/23,300/28,500 N; bores 40/45/50/55, OD 80/85/90/100, widths 18/19/20/21.
//   THE SPINE: seat 6210-class C = 35,100 N, pure radial P_r = 13,000 N ->
//   L10 = (C/P)^3 = 2.7^3 = 19.683 EXACT million rev; L_h at n 720 = 455.625 EXACT h;
//   days at 8 h/day = 56.953125 EXACT.
//   RELIABILITY LADDER a1 declared 1.00/0.53/0.21 at 90/96/99 percent:
//   L96 = 10.431990, L99 = 4.133430 EXACT million.
//   COMBINED LOAD: X 0.56 / Y 1.4 / V 1 / e 0.42 declared; Fa/(V*Fr) = 3000/8000 = 0.375
//   <= e so the X,Y branch holds -> P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N;
//   C/P = 35,100/8680 = 4.0437788; L10 = 66.124465 million; L_h = 1530.658921 h.
//   ROLLER COMPARE at the same C/P: L10 = 2.7^(10/3) = 27.408118 million;
//   ratio 2.7^(1/3) = 1.392477.
//   DUTY-CYCLE CUBE MEAN: P1 8000 @ 40 percent, P2 5000 @ 35 percent, P3 12000 @ 25 percent:
//   P_m = (6.8055e11)^(1/3) = 8796.029545 N; C/P_m = 3.9904368;
//   L10 = 63.542063 million; L_h = 1470.881089 h; plain time-average 7950 N.
//   STATIC GLANCE: C0 23,300 declared; P0 = max(0.6*8000 + 0.5*3000, 8000) = max(6300, 8000)
//   = 8000 EXACT N; s0 = 23300/8000 = 2.9125 EXACT.
//   Engine truth (never shipped): doubling C/P = 8x life at a = 3; 2 to the 10/3 power = 10.079368.
// The real-book map: Shigley ch.11 'Rolling-Contact Bearings' (11.1-11.12, the LoC ECIP TOC
//   live-confirmed) + Khurmi & Gupta ch.27 'Rolling Contact Bearings' (pp. 996-1020) + the
//   MRCET MD-II rolling lines — section TITLES and method structure only, no book numbers
//   reproduced. The shelf is OURS, declared, never a real catalog citation.
// All numbers ride scripts/pin_check_md6.py (77/77 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdU — palette c852, font f852 (seat 6.2 only)
// ------------------------------------------------------------------
const c852 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f852 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdUSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdUTxt = (x: number, y: number, s: string, size = 13, color = c852.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f852 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdULine = (x1: number, y1: number, x2: number, y2: number, color = c852.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdUCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c852.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdUDot = (x: number, y: number, color = c852.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdUArrow = (x1: number, y1: number, x2: number, y2: number, color = c852.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdULine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdUHalo = (x: number, y: number, s: string, size = 13, color = c852.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f852 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdUPoly = (pts: [number, number][], color = c852.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdURect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c852.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdUPill = (cx: number, cy: number, s: string, size = 11.5, color = c852.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdURect(cx - wHalf, cy - 11, 2 * wHalf, 22, c852.panel, c852.sep, 1.2, 11) + mdUTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

// ------------------------------------------------------------------
// body figures (seat 6.2)
// ------------------------------------------------------------------
function mdUF1(): string {
  const g: string[] = []
  // the two worlds side by side: sliding film vs rolling spot
  g.push(mdURect(24, 30, 276, 220, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUTxt(162, 54, 'sliding (6.1)', 12, c852.teal, 'middle', '700'))
  g.push(mdUCirc(110, 150, 44, c852.white, c852.ink, 2))
  g.push(mdUCirc(110, 150, 56, 'none', c852.teal, 2.2))
  g.push(mdUHalo(110, 154, 'journal', 10.5, c852.ink))
  g.push(mdUHalo(180, 120, 'the film: no fatigue', 10, c852.teal, 'start'))
  g.push(mdUHalo(180, 138, 'needs oil discipline', 10, c852.mid, 'start'))
  g.push(mdUHalo(180, 156, 'at rest: no film', 10, c852.mid, 'start'))
  g.push(mdUHalo(180, 174, 'huge steady load, OK', 10, c852.mid, 'start'))
  g.push(mdURect(300, 30, 276, 220, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUTxt(438, 54, 'rolling (this seat)', 12, c852.rust, 'middle', '700'))
  g.push(mdUCirc(386, 150, 44, c852.white, c852.ink, 2))
  g.push(mdUCirc(386, 150, 56, 'none', c852.rust, 2.2))
  g.push(mdUDot(386, 94, c852.teal, 6))
  g.push(mdUHalo(456, 120, 'the spot: fatigues', 10, c852.rust, 'start'))
  g.push(mdUHalo(456, 138, 'starts from rest, cheap', 10, c852.mid, 'start'))
  g.push(mdUHalo(456, 156, 'sealed and forgettable', 10, c852.mid, 'start'))
  g.push(mdUHalo(456, 174, 'life is SPENT, not kept', 10, c852.mid, 'start'))
  g.push(mdUTxt(300, 278, 'pick the TYPE for the load\u2019s shape, then price the SIZE — never backwards', 10.5, c852.ink))
  return mdUSvg(600, 300, 'The two bearing worlds side by side: the sliding journal on its film versus the rolling ball on its contact spot, with the honest trade lines', g.join(''))
}

function mdUF2(): string {
  const g: string[] = []
  g.push(mdURect(30, 30, 540, 250, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUCirc(230, 155, 92, c852.white, c852.teal, 2.6))
  g.push(mdUCirc(230, 155, 58, 'none', c852.rust, 2.6))
  g.push(mdUCirc(230, 155, 30, c852.panel, c852.sep, 1.4))
  g.push(mdUDot(230, 97, c852.teal, 7))
  g.push(mdUHalo(230, 70, 'the ball rides both races', 11, c852.ink))
  g.push(mdUHalo(230, 148, 'bore 50', 10.5, c852.tealInk))
  g.push(mdUHalo(230, 252, 'OD 90', 10.5, c852.rust))
  g.push(mdURect(266, 92, 44, 10, c852.amber, c852.amber, 1.2, 5))
  g.push(mdUHalo(320, 100, 'the contact SPOT', 10.5, c852.amber, 'start'))
  g.push(mdUHalo(320, 118, 'smaller than a pinhead', 10, c852.amber, 'start'))
  g.push(mdUArrow(230, 290, 230, 330, c852.rust, 2.4))
  g.push(mdUHalo(244, 326, 'the load path, always through a spot', 10.5, c852.rust, 'start'))
  g.push(mdURect(420, 200, 130, 62, c852.white, c852.sep, 1.4, 6))
  g.push(mdUTxt(485, 222, 'inner ring turns', 10.5, c852.ink))
  g.push(mdUTxt(485, 240, 'outer ring rests', 10.5, c852.mid))
  g.push(mdUTxt(300, 366, 'one ball drawn of many; the cage keeps the elements from ever touching each other', 10, c852.mid))
  return mdUSvg(600, 390, 'The rolling bearing cross-section: inner and outer rings with one ball riding both, the tiny Hertzian contact spot marked and the load path through it', g.join(''))
}

function mdUF3(): string {
  const g: string[] = []
  const y0 = 216
  g.push(mdULine(50, y0, 560, y0, c852.sep, 1.6))
  const bars: [string, number, string][] = [
    ['6208', 29100, c852.sep], ['6209', 31900, c852.mid], ['6210', 35100, c852.teal], ['6211', 43000, c852.amber],
  ]
  let x = 110
  const sc = 170.0 / 43000.0
  for (const [name, v, col] of bars) {
    const hh = v * sc
    const ship = name === '6210'
    g.push(mdURect(x - 34, y0 - hh, 68, hh, ship ? c852.teal : c852.panel, ship ? c852.teal : c852.sep, ship ? 2.2 : 1.4))
    g.push(mdUHalo(x, y0 - hh - 10, String(v), 10.5, ship ? c852.tealInk : c852.mid, 'middle', ship ? '700' : '500'))
    g.push(mdUTxt(x, y0 + 18, name, 10.5, c852.mid))
    x += 120
  }
  g.push(mdULine(70, y0 - 13000 * sc, 540, y0 - 13000 * sc, c852.rust, 1.6, '5 4'))
  g.push(mdUHalo(540, y0 - 13000 * sc - 8, 'the spine load 13,000', 10, c852.rust, 'end'))
  g.push(mdUTxt(300, 258, 'the shelf ladder: one bore more, a bigger ball, a bigger C — OUR spine seat is the 6210-class', 10, c852.mid))
  return mdUSvg(600, 282, 'The declared shelf ladder: four deep-groove bearings with dynamic ratings 29100 to 43000 newtons and the 13000 newton spine load line', g.join(''))
}

function mdUF4(): string {
  const g: string[] = []
  const x0 = 78, y0 = 236, w = 450, h = 160
  g.push(mdURect(40, 36, 520, 252, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUArrow(x0, y0, x0, y0 - h - 12, c852.mid, 1.6))
  g.push(mdUArrow(x0, y0, x0 + w + 14, y0, c852.mid, 1.6))
  g.push(mdUHalo(x0 - 14, y0 - h - 16, 'L10, million rev', 10.5, c852.mid, 'start'))
  g.push(mdUHalo(x0 + w + 16, y0 + 6, 'C/P', 10.5, c852.mid, 'end'))
  const logMax = Math.log10(4.5 ** 3)
  const bp: [number, number][] = []
  const rp: [number, number][] = []
  for (let i = 0; i <= 30; i++) {
    const r_ = 1.0 + (i / 30) * 3.5
    const yb = Math.log10(r_ ** 3) / logMax * h
    const yr = Math.log10(r_ ** (10.0 / 3.0)) / logMax * h
    bp.push([x0 + w * (r_ - 1) / 3.5, y0 - yb])
    rp.push([x0 + w * (r_ - 1) / 3.5, y0 - yr])
  }
  g.push(mdUPoly(bp, c852.teal, 2.4))
  g.push(mdUPoly(rp, c852.rust, 2.4, 'none', '6 4'))
  const px = x0 + w * 1.7 / 3.5
  g.push(mdUDot(px, y0 - Math.log10(19.683) / logMax * h, c852.teal, 5))
  g.push(mdUDot(px, y0 - Math.log10(27.408118) / logMax * h, c852.rust, 5))
  g.push(mdUHalo(px + 10, y0 - Math.log10(19.683) / logMax * h + 4, 'ball 19.683', 10.5, c852.tealInk, 'start'))
  g.push(mdUHalo(px + 10, y0 - Math.log10(27.408118) / logMax * h - 4, 'roller 27.408118', 10.5, c852.rust, 'start'))
  g.push(mdUHalo(x0 + w * 0.62, y0 - h - 2, 'the cube', 10.5, c852.teal))
  g.push(mdUHalo(x0 + w * 0.34, y0 - h * 0.55, 'the 10/3 curve, dashed', 10.5, c852.rust))
  g.push(mdUTxt(300, 312, 'at C/P = 2.7 the roller\u2019s line contact walks 1.392477x the ball\u2019s life — the exponent is the geometry', 10, c852.mid))
  return mdUSvg(600, 336, 'The life curves on log-style axes: the ball cube law and the roller 10/3 law against C over P with both points at 2.7 pinned', g.join(''))
}

function mdUF5(): string {
  const g: string[] = []
  const y0 = 216
  g.push(mdULine(50, y0, 560, y0, c852.sep, 1.6))
  const bars: [string, number, string][] = [
    ['L10 (90 percent)', 19.683, c852.teal],
    ['L96 (96 percent)', 10.431990, c852.amber],
    ['L99 (99 percent)', 4.133430, c852.rust],
  ]
  let x = 120
  const sc = 8.0
  for (const [name, v, col] of bars) {
    const hh = v * sc
    g.push(mdURect(x - 34, y0 - hh, 68, hh, col, col, 1.6))
    g.push(mdUHalo(x, y0 - hh - 10, String(v), 11, col, 'middle', '700'))
    g.push(mdUTxt(x, y0 + 18, name, 9.5, c852.mid))
    x += 150
  }
  g.push(mdUTxt(300, 258, 'the a1 ladder 1.00 / 0.53 / 0.21 — six extra points of survival cost half the life', 10, c852.mid))
  return mdUSvg(600, 282, 'The reliability ladder bars: 19.683, 10.431990 and 4.133430 million revolutions at 90, 96 and 99 percent survival', g.join(''))
}

function mdUF6(): string {
  const g: string[] = []
  const x0 = 90, y0 = 200, w = 420, h = 120
  g.push(mdURect(40, 36, 520, 224, c852.cream, c852.sep, 1.5, 8))
  g.push(mdUArrow(x0, y0, x0, y0 - h - 12, c852.mid, 1.6))
  g.push(mdUArrow(x0, y0, x0 + w + 14, y0, c852.mid, 1.6))
  g.push(mdUHalo(x0 - 12, y0 - h - 16, 'thrust share Y*Fa', 10, c852.mid, 'start'))
  g.push(mdUHalo(x0 + w + 16, y0 + 6, 'Fa/(V*Fr)', 10, c852.mid, 'end'))
  g.push(mdULine(x0, y0 - h * 0.55, x0 + w, y0 - h * 0.55, c852.rust, 1.8, '6 4'))
  g.push(mdUHalo(x0 + w - 10, y0 - h * 0.55 - 8, 'e = 0.42', 10.5, c852.rust, 'end'))
  const px = x0 + w * 0.375 / 0.9, py = y0 - h * 0.28
  g.push(mdUDot(px, py, c852.teal, 5.5))
  g.push(mdUHalo(px + 8, py + 4, 'OUR 0.375', 10.5, c852.tealInk, 'start'))
  g.push(mdURect(x0 + 30, y0 + 34, 380, 44, c852.panel, c852.sep, 1.4, 6))
  g.push(mdUTxt(x0 + 220, y0 + 52, 'P_eq = 0.56*8000 + 1.4*3000 = 4480 + 4200 = 8680 EXACT', 10.5, c852.ink))
  g.push(mdUTxt(300, 288, 'left of e the thrust is mild and prices at Y = 1.4 — the fold lands 8680', 10, c852.mid))
  return mdUSvg(600, 312, 'The combined load map: the e gate at 0.42, our operating point at 0.375 in the mild-thrust region and the fold arithmetic strip', g.join(''))
}

function mdUF7(): string {
  const g: string[] = []
  const y0 = 210
  g.push(mdULine(46, y0, 550, y0, c852.sep, 1.6))
  const blocks: [string, number, string][] = [['8000 N', 40, c852.teal], ['5000 N', 35, c852.amber], ['12,000 N', 25, c852.rust]]
  let x = 80
  for (const [name, share, col] of blocks) {
    const bw = share * 4.2
    g.push(mdURect(x, y0 - 64, bw, 64, col, col, 1.4))
    g.push(mdUTxt(x + bw / 2, y0 - 28, name, 10.5, c852.white))
    g.push(mdUTxt(x + bw / 2, y0 - 10, share + ' percent', 10.5, c852.white))
    x += bw + 12
  }
  g.push(mdUHalo(140, 128, 'plain average: 7950 N', 10.5, c852.mid, 'start'))
  g.push(mdUHalo(140, 108, 'cube mean: 8796.029545 N — pulled up by the surge', 10.5, c852.rust, 'start'))
  g.push(mdUTxt(300, 250, 'damage cubes FIRST — the 12,000 N surge owns the honest average', 10.5, c852.ink))
  g.push(mdUTxt(300, 272, 'L10 duty = (35,100/8796.029545)³ = 63.542063 million = 1470.881089 h at 720 rpm', 10, c852.mid))
  return mdUSvg(600, 296, 'The duty cycle bars: three load blocks with time shares, the plain average and the cube mean compared, the surge pulling the honest average up', g.join(''))
}

export const lessonMd602: Lesson = {
  id: 'md-rolling-l10-arithmetic',
  number: '6.2',
  title: 'Rolling Bearings: the L10 Arithmetic',
  concepts: ['rolling contact bearing', 'basic dynamic load rating', 'L10 life', 'equivalent dynamic load', 'radial and thrust factors', 'reliability adjustment', 'variable loading', 'static load rating'],
  prerequisites: ['md-journal-petroff-beyond'],
  sources: ['eng-md-ch6-shigley-bearings', 'eng-md-ch6-khurmi-bearings', 'eng-md-ch6-mrcet-bearings', 'eng-md-ch6-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'A suitcase on marbles' },
    { kind: 'para', text: 'Last lesson priced the sliding world: a shaft floating on a film of oil, its friction paid in heat. This lesson prices the other half of the bearing world — the ROLLING bearings — where the shaft rests not on a fluid but on hardened balls and rollers trapped between two steel rings. Try the picture a five-year-old already owns: a heavy suitcase on a floor is hard to push; put a row of marbles under it and it glides. The marbles are the balls, the suitcase is the shaft, and the whole catalog of the rolling-bearing industry is one honest question about those marbles: HOW FAR CAN YOU PUSH THE SUITCASE BEFORE A MARBLE DENTS?' },
    { kind: 'para', text: 'That question is the L10 game, and this lesson teaches you to play it exactly: what the catalog\u2019s big number (the load rating C) promises, how life is measured (in MILLIONS of revolutions, not years), how a sideways load folds into the price (the equivalent load), how demanding more survivors costs life (the reliability ladder), and how a duty that surges averages honestly (the cube mean). One equation does all of it — but only if you own what each letter is really buying.' },
    { kind: 'callout', tone: 'definition', title: 'The rolling-contact bearing', text: 'A rolling-contact bearing carries a load through hardened rolling elements (balls or rollers) captured between an inner ring (on the shaft) and an outer ring (in the housing); the contact at every element is a tiny elastic spot or line — a Hertzian contact — whose fatigue, not wear, ends the bearing\u2019s life. In five-year-old words: the suitcase rides on marbles, and each marble only complains after you have pushed the suitcase a counted number of millions of hand-widths.' },
    { kind: 'terms', items: [
      { term: 'inner ring / outer ring', def: 'the two steel races the elements roll between — inner rides the shaft, outer rests in the housing' },
      { term: 'cage', def: 'the basket that keeps the elements evenly spaced so they never touch each other' },
      { term: 'Hertzian contact', def: 'the tiny elastic spot or line where an element kisses a race — the pressure there is enormous but the steel is harder' },
      { term: 'fatigue life', def: 'how many revolutions the contact survives before a flake of metal lifts from a race — the END of a rolling bearing, unlike a journal\u2019s wear' },
      { term: 'basic dynamic load rating C', def: 'the catalog\u2019s constant load that 90 percent of identical bearings survive for one million revolutions' },
      { term: 'basic rating life L10', def: 'the revolution count that 90 percent of identical bearings survive at a given load — the 10 names the ten percent that fail earlier' },
    ] },
    { kind: 'heading', text: 'The two worlds, priced side by side' },
    { kind: 'para', text: 'Before the arithmetic, put the two bearing worlds honestly next to each other, because choosing between them is half the design craft. The SLIDING world (6.1) carries load on a whole strip of shaft: no hard contact, no fatigue limit, quiet, cheap, and it does not care how heavy a STEADY load is — but it demands oil discipline, and at rest it has no film at all. The ROLLING world carries load through pinhead spots: friction is tiny (lower even than a good film when starting from rest — no shear block to break), it starts happily, it is sealed and forgettable — but every spot is a fatigue timer, and a rolling bearing\u2019s life is SPENT, never maintained back. The MRCET unit names the honest rolling advantages — low starting friction, both radial and thrust loads carried, momentary overload tolerance — and our own words add the price: the catalog\u2019s big C is a promise with a death clause; it buys revolutions, not immortality.' },
    { kind: 'para', text: 'When does each win? A rolling bearing wins wherever START matters (motors, fans, wheels — anything that stops and starts all day), where upkeep must be near zero, and where the load is moderate. A journal wins where the load is huge and steady, where speed is high enough to keep the film pump running, and where a fatigue timer is unacceptable — no catalog lists an L10 for the oil film, because a well-fed journal does not fatigue at all. Big slow mills and turbines: journals. Everything that starts and stops: rolling. Our chapter register carries both worlds exactly so you can price the choice.' },
    { kind: 'figure', caption: 'The two worlds side by side — the film that never fatigues against the spot that always keeps a timer', svg: mdUF1() },
    { kind: 'figure', caption: 'The rolling anatomy — two races, one ball, the Hertzian spot, and the load path through it', svg: mdUF2() },
    { kind: 'heading', text: 'The catalog shelf, and what C promises' },
    { kind: 'para', text: 'A bearing catalog is a shelf of numbered parts, and reading it honestly is a skill of its own. OUR register declares a shelf of deep-groove ball bearings — the most common type on earth: a single row of balls, carrying mostly radial load, tolerating a side of thrust, sealed against dust. The designation encodes the family and the bore: our 6208/6209/6210/6211 run bores 40/45/50/55 mm with outside diameters 80/85/90/100 and widths 18/19/20/21 — one size more bore, a little more ring, a bigger ball, a bigger rating. Every number on this shelf is DECLARED for our teaching register — the physics is the real physics, the specific ratings are ours — and the honest habit it teaches is always the same: read the shelf, compare ratings at equal families, and never assume the biggest number is the right part.' },
    { kind: 'table', caption: 'OUR declared shelf — the 62-series ladder (deep-groove ball bearings, teaching register)', head: ['designation', 'bore x OD x width (mm)', 'C dynamic (N)', 'C0 static (N)'], rows: [
      ['6208', '40 x 80 x 18', '29,100', '17,800'],
      ['6209', '45 x 85 x 19', '31,900', '20,700'],
      ['6210', '50 x 90 x 20', '35,100', '23,300'],
      ['6211', '55 x 100 x 21', '43,000', '28,500'],
    ] },
    { kind: 'figure', caption: 'The shelf ladder — C rising with bore, the spine load line at 13,000 N crossing below the 6210-class', svg: mdUF3() },
    { kind: 'callout', tone: 'definition', title: 'Basic dynamic load rating C', text: 'The basic dynamic load rating C is the constant radial load at which 90 percent of a large batch of identical bearings survive one million revolutions (at the standard laboratory speed). In five-year-old words: push the suitcase with exactly this force, and nine out of every ten marble sets carries it a million hand-widths before the first marble flakes.' },
    { kind: 'para', text: 'Two words in that definition are load-bearing (so to speak) and deserve their own honesty. DYNAMIC: C prices load while MOVING — a rolling bearing at rest is priced by a different number entirely (the static rating, later in this lesson). And 90 PERCENT: C is not the load the bearing can take — it is the load tied to a specific survival fraction and revolution count. Change either, and the honest price changes; the arithmetic below is exactly that translation, and the exponent in it is the whole story.' },
    { kind: 'heading', text: 'The L10 law: life as a cube' },
    { kind: 'para', text: 'Here is the entire catalog arithmetic in one line: L10 = (C/P) to the power a million revolutions, where P is the actual load on the bearing and a is the life exponent — a = 3 for BALL bearings, a = 10/3 for ROLLER bearings. The 10 in L10 names the survival fraction: ten percent of a batch lives SHORTER than this count, ninety percent longer. The exponent is not a fudge factor; it is the fingerprint of the CONTACT GEOMETRY. A ball touches its race on a tiny spot (point contact); a roller touches on a line (line contact). A line spreads the load over more steel, so the same overload hurts less — and the fatigue mathematics of the two geometries lands exactly on those two exponents. Ball: 3. Roller: 10/3. Every life walk in this lesson rides one of them.' },
    { kind: 'para', text: 'Why a cube changes everything: life scales with the CUBED ratio of rating to load. Halve the load and life does not double — it multiplies EIGHT-fold (2³). Double it and life collapses to an eighth. The engine-verified sanity (never shipped as book numbers): C/P = 2 buys 8x the life at a = 3, and the roller\u2019s 10/3 exponent turns the same doubling into 2 to the 10/3 power = 10.079368 — the line contact\u2019s deeper patience. This cube is why real designers are so anxious about the SURGE: a brief overload does not briefly cost life, it cubes the cost. Remember the cube when the duty-cycle walk arrives at the end of this lesson — it is why the peak load owns the average.' },
    { kind: 'example', title: 'The spine walk — OUR 6210-class seat, priced once honestly', steps: [
      'Sol. OUR seat: a 6210-class deep-groove ball bearing, C = 35,100 N declared; the pure radial duty P_r = 13,000 N declared, steady.',
      'Now, the ratio: C/P = 35,100/13,000 = 2.7 EXACT.',
      'So, the life: L10 = 2.7³ million revolutions = 19.683 EXACT million revolutions.',
      'Now, translate to hours at n = 720 rpm: 19.683 million revolutions at 720*60 = 43,200 revolutions per hour gives L_h = 19,683,000/43,200 = 455.625 EXACT hours.',
      'So, the 8-hour-day view: 19,683,000/(720*60*8) revolutions-per-day pricing = 56.953125 EXACT days of continuous 8-hour service.',
      'Hence the honest reading of the shelf: a 35,100-rated ball carrying 13,000 N runs about 456 hours or 57 working days for the ten percent that die early — the ninety percent run longer, and the walk prices the PROMISE, not the luck.',
      '∴ L10 = 19.683 million revolutions EXACT = 455.625 hours at 720 rpm = 56.953125 eight-hour days.',
    ], answer: 'L10 = 2.7³ = 19.683 million revolutions EXACT — 455.625 h at 720 rpm, 56.953125 eight-hour days.' },
    { kind: 'para', text: 'Read that walk again for its SHAPE, because it is the shape of every selection you will ever do. The catalog gives C. The duty gives P. The ratio gives 2.7, the cube gives 19.683 million, the speed converts to hours, the calendar converts to days. Nothing in the chain is mysterious — but every link is a place where a wrong number hides silently. And notice what the walk does NOT promise: it does not promise 57 days for YOUR bearing. It promises that ten percent of an enormous batch of identical bearings will have flaked by then. The honest phrase is rating life, not expected life — and the next section prices what demanding MORE survivors costs.' },
    { kind: 'para', text: 'Where does the catalog life COME FROM, physically? It is worth one honest paragraph, because it explains why the arithmetic looks the way it does. A rolling contact is a fatigue experiment running at speed: every time an element rolls through the load zone, the steel at its spot is squeezed and released once. Millions of such cycles work-harden the thin surface layer until, in perhaps one element of many, a fatigue crack starts just beneath the skin and grows toward the surface until a tiny flake of metal lifts away — the spall a maintenance teardown finds. The life of the bearing is the life of that fatigue process in its weakest element, and the scatter between identical bearings is enormous — hence the statistical language (L10, survival fractions, a1 ladders) instead of a single promised number. No amount of careful running removes the timer; the design can only size it.' },
    { kind: 'para', text: 'Reading a designation is the last shelf skill, and it is easier than it looks. The leading digits name the TYPE (6 for deep-groove, 3 for tapered roller, N for cylindrical roller); the next digit names the SIZE SERIES (light, medium — a bigger series at the same bore means bigger rings, bigger balls, bigger ratings); the trailing two digits are the bore in millimeters times five (08 on our shelf = 40 mm, 10 = 50 mm, 11 = 55 mm). Suffixes carry the options — seals and shields (2RS, ZZ), internal clearance grades, special cages. The honest habit: decode the designation BEFORE comparing ratings, because two numbers from different families or series are not comparable at all — a 6310 and a 6210 share only the bore.' },
    { kind: 'heading', text: 'The reliability ladder: what demanding more survivors costs' },
    { kind: 'para', text: 'L10 prices the ninety-ten promise. Real machines sometimes demand better odds — a passenger aircraft does not fly on ten-percent-failure parts. The honest adjustment is the reliability factor a1: a multiplier on life for a demanded survival fraction, and it is BRUTAL in the right direction. OUR declared ladder: a1 = 1.00 at 90 percent (by definition), a1 = 0.53 at 96 percent, a1 = 0.21 at 99 percent. Demand six extra points of survival and life drops to HALF the L10 walk; demand ninety-nine survivors in a hundred and the life is a fifth. The physics is honest: the tail of the fatigue distribution falls steeply, so each extra percentile of survivors is bought with a huge chunk of revolutions.' },
    { kind: 'figure', caption: 'The life ladder — L10, L96 and L99 for OUR spine seat: the price of each extra percentile of survivors', svg: mdUF5() },
    { kind: 'para', text: 'Price OUR ladder on the spine seat: L96 = 0.53 * 19.683 = 10.431990 EXACT million revolutions, and L99 = 0.21 * 19.683 = 4.133430 EXACT million. Same bearing, same load — the only thing that changed is the demanded survival fraction, and the life fell by half, then by five-fold. The lesson inside the ladder: reliability is bought with CAPACITY, not with hope. If a design must run at 99 percent survival for a demanded life, the honest fix is not to re-read the table — it is to buy a bigger C (the next chapter seat prices exactly how much bigger). This is also why safety-critical machinery rides conservative duty factors on top of the catalog walk: the tail is expensive.' },
    { kind: 'heading', text: 'The equivalent load: folding sideways into the price' },
    { kind: 'para', text: 'Real shafts rarely load a bearing in one clean direction. A motor\u2019s rotor pulls radially; a helical gear or an impeller adds thrust along the shaft. The catalog\u2019s C was priced on PURE radial load — so the honest move is to FOLD the mixed load into one equivalent radial load P that would cost the same life. The folding rule for a deep-groove ball bearing is P = X·V·Fr + Y·Fa: the radial load Fr weighted by factor X, the thrust Fa weighted by factor Y, and V named for which ring turns (V = 1 when the inner ring rotates — the common case). The factors are catalog-declared constants, and they come with a GATE: below a thrust-to-radial threshold e, the thrust is too small to matter and the X/Y branch prices it anyway; above e, deeper-groove physics takes over with bigger Y. OUR register declares the simple branch: X = 0.56, Y = 1.4, e = 0.42.' },
    { kind: 'figure', caption: 'The combined-load map — the e-gate and the X/Y branch, with OUR point at 0.375 inside the declared region', svg: mdUF6() },
    { kind: 'example', title: 'The combined walk — thrust folded, life re-priced', steps: [
      'Sol. OUR duty on the same 6210-class seat: Fr = 8000 N radial, Fa = 3000 N thrust, inner ring rotating (V = 1).',
      'Now, the gate: Fa/(V*Fr) = 3000/8000 = 0.375, and the declared e = 0.42.',
      'So, 0.375 <= 0.42 — the thrust is mild, the declared branch holds: P_eq = X*V*Fr + Y*Fa = 0.56*1*8000 + 1.4*3000.',
      'Now, the arithmetic: 0.56*8000 = 4480 and 1.4*3000 = 4200, so P_eq = 4480 + 4200 = 8680 EXACT N.',
      'So, the life: C/P = 35,100/8680 = 4.0437788, and L10 = 4.0437788³ = 66.124465 million revolutions.',
      'Now, the hours: L_h = 66,124,465/43,200 = 1530.658921 h at 720 rpm.',
      'Hence folding the thrust cost 220 N of equivalent load but nearly TRIPLED the life versus the pure-radial spine (19.683 -> 66.124465 million) — the lighter the price P, the cube rewards it.',
      '∴ P_eq = 8680 EXACT N; L10 = 66.124465 million revolutions; L_h = 1530.658921 h.',
    ], answer: 'P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N; L10 = 66.124465 million rev; L_h = 1530.658921 h at 720 rpm.' },
    { kind: 'para', text: 'One more honesty inside the fold: the V factor exists because WHICH ring rotates changes the contact rhythm. When the inner ring turns (V = 1, the common case), every point of the stationary outer race passes through the load zone at the ball-passing rate — a gentle, metronomic fatigue schedule. When the OUTER ring turns instead (a wheel hub riding its stationary axle, V = 1.7 declared for our register), the rotating load whips the same race spots at the ball-passing rate too, but with a harsher effective cycle — the factor prices that harshness. The habit it teaches: check which ring actually turns before you reach for the factor, because a gearbox pinion and a idler wheel with identical loads are not priced the same.' },
    { kind: 'para', text: 'That example carries a quiet design wisdom worth naming: the equivalent-load fold means THRUST IS EXPENSIVE IN A BALL BEARING — Y = 1.4 makes every newton of sideways load cost 1.4 newtons of price. Heavy thrust duty belongs to the angular-contact and tapered families (whose geometry is built to share the push), not to the deep-groove generalist. Honest selection is a family match before it is a number match: pick the TYPE for the load\u2019s shape, then pick the SIZE with the L10 walk.' },
    { kind: 'heading', text: 'Rollers: the exponent you buy with geometry' },
    { kind: 'para', text: 'The shelf\u2019s other family trades the ball\u2019s spot for a cylinder\u2019s line. The life law keeps its shape — L10 = (C/P) to the power a — but the exponent rises from 3 to 10/3. Price the difference at OUR spine ratio: at the same C/P = 2.7, the roller walks L10 = 2.7 to the 10/3 power = 27.408118 million revolutions against the ball\u2019s 19.683 — a ratio of 2.7 to the 1/3 power = 1.392477, about forty percent more life for nothing but the contact shape. The engine sanity behind it (never shipped): the doubling that buys a ball 8x buys a roller 10.079368x. The honest trade: rollers are heavier, fussier about alignment (a line contact punishes a tilted roller by overloading its edges), and happiest with pure radial load — the cylinder\u2019s patience is real, and so is its fussiness. Heavy-duty gearboxes ride cylindrical rollers for exactly this exponent.' },
    { kind: 'figure', caption: 'The life curves — the cube for ball, the 10/3 curve for roller, OUR two points pinned at C/P = 2.7', svg: mdUF4() },
    { kind: 'heading', text: 'The duty cycle: the cube mean' },
    { kind: 'para', text: 'Real machines do not carry one steady load; they carry a SCHEDULE. A conveyor idles light most of the day and surges heavy at the crusher feed; a fan runs light at part damper and hard at full. The honest average is NOT the time-average of load — because damage goes as the CUBE of load (at a = 3), the peaks speak loudest. The catalog-honest average is the cube mean: P_m = the cube root of the sum of (time share times load cubed). OUR duty: 8000 N for 40 percent of the time, 5000 N for 35 percent, and a 12,000 N surge for the last 25 percent. Note the honest gap already visible: the plain time-average of the loads is 7950 N — and it will UNDERSHOOT what the duty costs.' },
    { kind: 'example', title: 'The cube-mean walk — the surge owns the average', steps: [
      'Sol. The schedule: P1 = 8000 at t1 = 0.40, P2 = 5000 at t2 = 0.35, P3 = 12,000 at t3 = 0.25.',
      'Now, the cubes: 8000³ = 5.12e11, 5000³ = 1.25e11, 12,000³ = 1.728e12.',
      'So, the time-weighted sum: 0.40*5.12e11 + 0.35*1.25e11 + 0.25*1.728e12 = 2.048e11 + 4.375e10 + 4.32e11 = 6.8055e11 EXACT.',
      'Now, the cube root: P_m = the cube root of 6.8055e11 = 8796.029545 N.',
      'So, the honest reading: the cube mean sits at 8796.029545 — ABOVE the plain time-average of the loads (7950 N) and pulled hard toward the 12,000 surge.',
      'Hence the life: C/P_m = 35,100/8796.029545 = 3.9904368, so L10 = 3.9904368³ = 63.542063 million revolutions, and L_h = 63,542,063/43,200 = 1470.881089 h at 720 rpm.',
      '∴ P_m = 8796.029545 N; L10 = 63.542063 million; L_h = 1470.881089 h.',
    ], answer: 'P_m = the cube root of 6.8055e11 = 8796.029545 N; L10 = 63.542063 million rev; L_h = 1470.881089 h.', figures: [{ caption: 'The duty bars and their honest average: the time-average sits low, the cube mean sits up with the surge', svg: mdUF7() }] },
    { kind: 'figure', caption: 'The duty-cycle bars — the plain average vs the cube mean: the surge owns the damage arithmetic', svg: mdUF7() },
    { kind: 'para', text: 'The family map deserves one more tour, because the deep-groove generalist is only the first of a big catalogue of specialists. The ANGULAR-CONTACT family (single row, raceways ground at an angle) carries thrust on purpose: its contact angle shares the push between races, and a matched pair mounted face-to-face or back-to-back prices heavy combined duty — spindles and pump impellers live here. The TAPERED family (conical rollers, like a cone riding a cone) carries big thrust AND big radial in one seat — wheel hubs and gearbox shafts. The CYLINDICAL family is the radial specialist of the 10/3 exponent. The NEEDLE family packs many slim rollers into a tiny radial envelope for cramped housings. Each family has its own X/Y tables, its own e gates, its own exponent (the rollers all ride 10/3) — the honest selection matches the load shape to the family first, then prices the size, exactly as this seat has walked.' },
    { kind: 'heading', text: 'The static glance: the number for standstill and shock' },
    { kind: 'para', text: 'One more number on the shelf, and it prices the situation the dynamic walk never sees: the bearing AT REST or under shock. A heavy load pressed into a stationary bearing does not fatigue anything — it DENTS the race (brinelling, the machine-shop name): a permanent pit that then lumps every future rotation. The basic static load rating C0 prices that: the load that leaves a tolerable permanent deformation. The static equivalent load folds the same way: P0 = X0·Fr + Y0·Fa — but with its own factors (OUR declared: X0 = 0.6, Y0 = 0.5) — and honest practice takes the LARGER of that fold and the bare radial load: P0 = max(X0·Fr + Y0·Fa, Fr). OUR duty: X0*Fr + Y0*Fa = 0.6*8000 + 0.5*3000 = 4800 + 1500 = 6300, but the bare radial Fr = 8000 is larger, so P0 = 8000 EXACT N. The static safety factor s0 = C0/P0 = 23,300/8000 = 2.9125 EXACT — comfortable cover for a running machine, and the number you check FIRST when a bearing sits under load while stopped, under shock starts, or under slow oscillation.' },
    { kind: 'para', text: 'Close the loop with the whole lesson\u2019s shape. The shelf gives two ratings (C for turning, C0 for standing). The duty gives loads and a schedule. The arithmetic gives five honest numbers: the equivalent load P (8680 EXACT on the combined duty), the rating life L10 (19.683 million on the spine, 66.124465 on the combined, 63.542063 on the duty cycle), the hours at speed (455.625 / 1530.658921 / 1470.881089), the reliability ladders (10.431990 at 96, 4.133430 at 99), and the static cover s0 = 2.9125. Every one of them is the same promise in different clothes: the catalog sells revolutions, the exponent prices overload, and the cube mean makes the surge pay its share. The next lesson turns those numbers into DECISIONS — what to buy, how to hold it, and how to pre-tighten it.' },
    { kind: 'terms', items: [
      { term: 'life exponent a', def: 'the contact geometry\u2019s fingerprint in the catalog law — 3 for ball (point contact), 10/3 for roller (line contact)' },
      { term: 'reliability factor a1', def: 'the life multiplier for a demanded survival fraction — 1.00/0.53/0.21 at 90/96/99 percent, declared' },
      { term: 'equivalent dynamic load P', def: 'the folded radial price P = X·V·Fr + Y·Fa that would cost the same life as the real mixed load' },
      { term: 'cube mean P_m', def: 'the cube root of the sum of (time-share times load-cubed) — the schedule-honest average; the surge owns it' },
      { term: 'static load rating C0', def: 'the standstill price — the load that leaves tolerable denting; priced with s0 = C0/P0' },
      { term: 'brinelling', def: 'the permanent race dent a static or shock overload leaves — the failure the dynamic walk never sees' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 6.2', items: [
      { q: 'What does the 10 in L10 actually name?',
        options: ['ten million revolutions', 'ten stages of wear', 'the ten percent of a batch that fails EARLIER than the stated count', 'a tenfold safety factor built into C', 'the ten hours of test at the factory'],
        answer: 2,
        explain: 'L10 is the basic RATING life: the revolution count that 90 percent of an identical batch survives — so ten percent have flaked by then. It is a survival-fraction promise, not an expected value for your particular bearing; demanding more survivors moves you down the a1 ladder (0.53 at 96 percent, 0.21 at 99).' },
      { q: 'Why is the life exponent 3 for balls but 10/3 for rollers?',
        options: ['because the exponent is the fingerprint of the contact geometry — a point contact (ball) vs a line contact (roller) fatigue differently', 'because rollers are bigger', 'because rollers run slower', 'because balls are harder steel', 'because the cage counts the cycles differently'],
        answer: 0,
        explain: 'A ball kisses its race on a tiny Hertzian spot; a roller touches along a line, spreading the same load over more steel so overload hurts less. The fatigue mathematics of the two contact shapes lands exactly on a = 3 and a = 10/3 — the engine sanity: the doubling that buys a ball 8x life buys a roller 10.079368x.' },
      { q: 'OUR spine seat walks C/P = 2.7. What does doubling the load to 26,000 N do to the ball bearing\u2019s life?',
        options: ['halves it', 'cuts it to a quarter', 'nothing, life depends only on speed', 'doubles it', 'cuts it to an eighth — (2.7/1.35)³, the cube is brutal'],
        answer: 4,
        explain: 'Life goes as (C/P)³, so doubling P divides the ratio by 2 and the life by 2³ = 8. At C/P = 1.35 the walk gives about 2.46 million revolutions instead of 19.683 — the cube is why surges dominate duty-cycle averages and why capacity, not luck, buys reliability.' },
      { q: 'In OUR combined walk the gate test gave Fa/(V*Fr) = 0.375 against e = 0.42. What did that gate decide, and what did the fold land?',
        options: ['the mild-thrust branch holds, and the fold lands P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N', 'the thrust dominates — P_eq = 3000 N', 'the bearing must be replaced by a journal', 'the load must be doubled for safety', 'the V factor flips to 2'],
        answer: 0,
        explain: '0.375 <= 0.42 keeps the declared X/Y branch (X = 0.56, Y = 1.4, V = 1): the radial share 4480 plus the thrust share 4200 folds to P_eq = 8680 EXACT N. Above e the deeper-groove physics would take over with a bigger Y — the gate picks which physics prices the fold.' },
      { q: 'Why does the cube mean P_m = 8796.029545 sit ABOVE the plain time-average of the duty loads (7950 N)?',
        options: ['because the time-average forgets the speed', 'because the loads were declared too high', 'because oil viscosity rises with load', 'because damage goes as the CUBE of load — the 12,000 N surge speaks loudest in the average', 'because 40 percent of time was counted twice'],
        answer: 3,
        explain: 'The schedule weights damage, not load: 0.4*8000³ + 0.35*5000³ + 0.25*12000³ = 6.8055e11, and its cube root is 8796.029545 — above the plain average of 7950 because the surge\u2019s cube (1.728e12) dominates the sum. Averaging loads before cubing would under-price the duty; the catalog law cubes FIRST.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 6.2', sets: [
      { level: 'L1', questions: [
        { q: 'In one honest line each: what does the DYNAMIC rating price, and what does the STATIC rating price?',
          solution: [
            'Sol. The shelf carries two numbers, C and C0, and they price different worlds.',
            'Now, C (dynamic): the load tied to FATIGUE life while the bearing TURNS — priced at the 90-survive-one-million promise.',
            'So, C0 (static): the load tied to PERMANENT DENTING at standstill or shock — brinelling, the failure fatigue never sees.',
            'Hence a running design checks C against the turning duty and C0 against rest, shock and slow oscillation.',
            '∴ C prices turning fatigue; C0 prices standing dents.',
          ], answer: 'C prices fatigue while turning; C0 prices permanent denting at rest or under shock.' },
        { q: 'Why does a rolling bearing start more easily than a journal bearing of the same size?',
          solution: [
            'Sol. Compare what each world must build before it runs cheap.',
            'Now, the journal at rest has NO film — every start drags through boundary contact until speed pumps the wedge.',
            'So, the rolling bearing\u2019s marbles roll from the first millimeter — rolling resistance only, no shear block to break.',
            'Hence the honest advantage line: low STARTING friction is the rolling world\u2019s signature, while the journal\u2019s best friction arrives only at speed.',
            '∴ Rolling starts cheap; sliding starts expensive and gets cheap as the film builds.',
          ], answer: 'the journal\u2019s film does not exist at rest; the balls roll from the first turn — low starting friction is the rolling signature.' },
        { q: 'Why is OUR shelf table DECLARED for this register rather than copied from a real catalog?',
          solution: [
            'Sol. The teaching register separates physics from citation.',
            'Now, the LAW (L10 = (C/P) to the power a, with its exponents, the X/Y fold, the a1 ladder) is real, standard, and examinable.',
            'So, the specific ratings on the shelf are OURS — declared magnitudes that exercise the law honestly without citing any manufacturer\u2019s table as authority.',
            'Hence the habit it teaches is the professional one: read the actual shelf you are buying from, at the same family, and price with ITS numbers.',
            '∴ The law is universal and the shelf is declared — physics from citation, honestly separated.',
          ], answer: 'the law is standard and ours to use; the ratings are declared teaching numbers — the habit is to price from the shelf you actually buy.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price L10 for OUR spine seat: C = 35,100 N, pure radial P_r = 13,000 N, ball.',
          solution: [
            'Sol. The ratio first: C/P = 35,100/13,000.',
            'Now, C/P = 2.7 EXACT.',
            'So, L10 = 2.7³ million revolutions = 19.683 EXACT million.',
            'Hence the cube does the talking: 2.7 squared is 7.29, times 2.7 is 19.683.',
            '∴ L10 = 19.683 million revolutions EXACT.',
          ], answer: 'L10 = 2.7³ = 19.683 million revolutions EXACT.' },
        { q: 'Convert that life to hours at n = 720 rpm.',
          solution: [
            'Sol. Revolutions per hour: 720*60 = 43,200.',
            'Now, L_h = L10*1e6/(60*n) = 19,683,000/43,200.',
            'So, L_h = 455.625 EXACT hours.',
            'Hence the eight-hour-day view: 19,683,000/(720*60*8) = 56.953125 EXACT days.',
            '∴ L_h = 455.625 h = 56.953125 eight-hour days.',
          ], answer: 'L_h = 19,683,000/43,200 = 455.625 hours EXACT; 56.953125 eight-hour days.' },
        { q: 'Price the static equivalent load P0 for Fr = 8000, Fa = 3000 with X0 = 0.6, Y0 = 0.5 declared.',
          solution: [
            'Sol. The fold: X0*Fr + Y0*Fa = 0.6*8000 + 0.5*3000.',
            'Now, 0.6*8000 = 4800 and 0.5*3000 = 1500, so the fold lands 6300 N.',
            'So, honest practice takes the larger of the fold and the bare radial: max(6300, 8000).',
            'Hence P0 = 8000 EXACT N — the radial load alone prices the dent here.',
            '∴ P0 = 8000 EXACT N.',
          ], answer: 'P0 = max(6300, 8000) = 8000 EXACT N.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price L96 and L99 on the spine seat with the declared a1 ladder.',
          solution: [
            'Sol. The declared ladder: a1 = 1.00 / 0.53 / 0.21 at 90 / 96 / 99 percent.',
            'Now, L96 = 0.53*19.683 = 10.431990 EXACT million revolutions.',
            'So, L99 = 0.21*19.683 = 4.133430 EXACT million revolutions.',
            'Hence the shape of the ladder: six extra points of survival halve the life; three more cut it to a fifth — the fatigue tail is steep.',
            '∴ L96 = 10.431990 million, L99 = 4.133430 million EXACT.',
          ], answer: 'L96 = 0.53*19.683 = 10.431990 million; L99 = 0.21*19.683 = 4.133430 million EXACT.', figures: [{ caption: 'The life ladder for the spine seat: 19.683 / 10.431990 / 4.133430 million revolutions as survival demands rise', svg: mdUS1() }] },
        { q: 'A duty must run at 96 percent survival for 30 million revolutions. What capacity must the seat carry, in L10-equivalent terms?',
          solution: [
            'Sol. The demanded life rides the ladder: L96 = a1*L10 with a1 = 0.53.',
            'Now, the L10-equivalent must be 30/0.53 = 56.603774 million revolutions.',
            'So, (C/P)³ = 56.603774, so C/P = the cube root of 56.603774 = 3.840459.',
            'Hence at P = 13,000 N the required C = 3.840459*13,000 = 49,925.967 N — the shelf must step UP past our 6211 (43,000 is not enough; the honesty is the walk, not the hope).',
            '∴ C_req = (30/0.53) to the 1/3 power, times 13,000 = 49,925.967 N — reliability bought with capacity.',
          ], answer: 'C must reach (30/0.53) to the 1/3 power, times 13,000 = 49,925.967 N — a step up the shelf.' },
        { q: 'Price the static safety factor s0 for OUR combined duty on the 6210-class seat.',
          solution: [
            'Sol. s0 = C0/P0 with C0 = 23,300 declared and P0 = 8000 EXACT from the static fold.',
            'Now, s0 = 23,300/8000 = 2.9125 EXACT.',
            'So, the cover is comfortable: a dented race needs a load near C0, and the duty sits at a third of it.',
            'Hence the sheet line: static glance PASS — the shock and standstill cases are covered with margin.',
            '∴ s0 = 2.9125 EXACT.',
          ], answer: 's0 = 23,300/8000 = 2.9125 EXACT — comfortable static cover.', figures: [{ caption: 'The e-gate map with OUR point at 0.375 and the fold strip 4480 + 4200 = 8680 EXACT', svg: mdUS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Run the e-gate and price P_eq for Fr = 8000, Fa = 3000 on the declared branch.',
          solution: [
            'Sol. The gate: Fa/(V*Fr) against e = 0.42, with V = 1.',
            'Now, Fa/(V*Fr) = 3000/8000 = 0.375 <= 0.42 — the mild-thrust branch holds.',
            'So, P_eq = X*V*Fr + Y*Fa = 0.56*1*8000 + 1.4*3000.',
            'Now, 0.56*8000 = 4480; 1.4*3000 = 4200.',
            'Hence P_eq = 4480 + 4200 = 8680 EXACT N.',
            '∴ P_eq = 8680 EXACT N.',
          ], answer: '0.375 <= 0.42, so P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N.' },
        { q: 'Price the combined-duty life and hours on the 6210-class seat.',
          solution: [
            'Sol. C/P = 35,100/8680 = 4.0437788.',
            'Now, L10 = 4.0437788³ = 66.124465 million revolutions.',
            'So, L_h = 66,124,465/43,200 = 1530.658921 h at 720 rpm.',
            'Hence the fold\u2019s quiet gift: 8680 N prices far lighter than 13,000 N, and the cube rewards it — nearly triple the spine life.',
            '∴ L10 = 66.124465 million; L_h = 1530.658921 h.',
          ], answer: 'L10 = 4.0437788³ = 66.124465 million rev; L_h = 1530.658921 h at 720 rpm.' },
        { q: 'Price the roller life at the same C/P = 2.7 and the honest ratio to the ball\u2019s.',
          solution: [
            'Sol. The roller exponent: a = 10/3.',
            'Now, L10_roller = 2.7 to the 10/3 power = 27.408118 million revolutions.',
            'So, the ratio to the ball: 27.408118/19.683 = 1.392477 = 2.7 to the 1/3 power.',
            'Hence about forty percent more life for nothing but the contact shape — the cylinder\u2019s line buys patience at the same C/P.',
            '∴ L10_roller = 27.408118 million; ratio 1.392477.',
          ], answer: '2.7 to the 10/3 power = 27.408118 million — 1.392477x the ball\u2019s life at the same C/P.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the cube mean of OUR duty schedule and say why it sits above the plain average.',
          solution: [
            'Sol. The schedule: 8000 at 0.40, 5000 at 0.35, 12,000 at 0.25.',
            'Now, the cubes: 5.12e11 + 1.25e11 + 1.728e12, time-weighted: 2.048e11 + 4.375e10 + 4.32e11.',
            'So, the weighted sum = 6.8055e11 EXACT, and P_m = the cube root of 6.8055e11 = 8796.029545 N.',
            'Hence the plain time-average is 7950 N, but damage cubes FIRST — the 12,000 surge\u2019s cube dominates the sum and pulls the honest average up.',
            '∴ P_m = 8796.029545 N — above 7950 because the surge owns the cube mean.',
          ], answer: 'P_m = the cube root of 6.8055e11 = 8796.029545 N, above the 7950 N time-average — the surge\u2019s cube dominates.' },
        { q: 'Price the duty-cycle life and hours on the 6210-class seat.',
          solution: [
            'Sol. C/P_m = 35,100/8796.029545 = 3.9904368.',
            'Now, L10 = 3.9904368³ = 63.542063 million revolutions.',
            'So, L_h = 63,542,063/43,200 = 1470.881089 h at 720 rpm.',
            'Hence the honest duty verdict: between the spine walk (455.625 h) and the combined fold (1530.658921 h), priced by the surge\u2019s honest share.',
            '∴ L10 = 63.542063 million; L_h = 1470.881089 h.',
          ], answer: 'L10 = 63.542063 million rev; L_h = 1470.881089 h at 720 rpm.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Walk the whole 6.2 discipline on the combined duty: e-gate, P_eq, L10, hours, reliability, static — and give the sheet verdict.',
          solution: [
            'Sol. The seat: 6210-class, C = 35,100, C0 = 23,300; the duty Fr = 8000, Fa = 3000, inner ring rotating.',
            'Now, the gate: 3000/8000 = 0.375 <= 0.42 — the declared branch prices the fold.',
            'So, P_eq = 0.56*8000 + 1.4*3000 = 8680 EXACT N; C/P = 4.0437788.',
            'Now, L10 = 66.124465 million revolutions = 1530.658921 h at 720 rpm.',
            'So, the ladder: L96 = 0.53*66.124465 = 35.045966 million; L99 = 0.21*66.124465 = 13.886138 million.',
            'Now, the static glance: P0 = max(6300, 8000) = 8000; s0 = 23,300/8000 = 2.9125 EXACT.',
            'Hence the sheet verdict: 1530 hours at 90 percent survival, about 660 equivalent hours at 96, static cover 2.9125 — a healthy generalist seat for a mixed radial-thrust duty.',
            '∴ P_eq 8680 EXACT; L10 66.124465 million (1530.658921 h); L96 35.045966; L99 13.886138; s0 2.9125 EXACT.',
          ], answer: 'P_eq = 8680 EXACT; L10 = 66.124465 million (1530.658921 h); L96 = 35.045966 million; L99 = 13.886138 million; s0 = 2.9125 EXACT.',
           figures: [{ caption: 'The synthesis strip: gate, fold, ratio, cube, ladder and static cover on one honest map', svg: mdUS2() }] },
      ] },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdUS1(): string {
  const g: string[] = []
  const y0 = 196
  g.push(mdURect(40, 36, 520, 216, c852.cream, c852.sep, 1.5, 8))
  g.push(mdULine(60, y0, 540, y0, c852.sep, 1.5))
  const bars: [string, number, string][] = [
    ['19.683', 19.683, c852.teal], ['10.431990', 10.431990, c852.amber], ['4.133430', 4.133430, c852.rust],
  ]
  let x = 120
  const sc = 6.0
  for (const [label, v, col] of bars) {
    const hh = v * sc
    g.push(mdURect(x - 30, y0 - hh, 60, hh, col, col, 1.6))
    g.push(mdUHalo(x, y0 - hh - 9, label, 10.5, col, 'middle', '700'))
    x += 140
  }
  g.push(mdUTxt(120, y0 + 18, 'L10', 10.5, c852.teal))
  g.push(mdUTxt(260, y0 + 18, 'L96', 10.5, c852.amber))
  g.push(mdUTxt(400, y0 + 18, 'L99', 10.5, c852.rust))
  g.push(mdUTxt(300, 240, 'the ladder in one picture: a1 1.00 / 0.53 / 0.21 multiplies the same spine walk', 10, c852.mid))
  return mdUSvg(600, 264, 'Solution figure: the life ladder bars for the spine seat at the three survival demands', g.join(''))
}

function mdUS2(): string {
  const g: string[] = []
  g.push(mdURect(40, 36, 520, 216, c852.cream, c852.sep, 1.5, 8))
  g.push(mdURect(70, 62, 200, 40, c852.panel, c852.sep, 1.6, 6))
  g.push(mdUTxt(170, 80, 'gate: 3000/8000 = 0.375', 10.5, c852.ink))
  g.push(mdUTxt(170, 96, 'vs e = 0.42: branch holds', 10, c852.mid))
  g.push(mdUArrow(280, 82, 330, 82, c852.ink, 2))
  g.push(mdURect(336, 62, 200, 40, c852.teal, c852.teal, 1.6, 6))
  g.push(mdUTxt(436, 80, 'P_eq = 4480 + 4200', 10.5, c852.white))
  g.push(mdUTxt(436, 96, '= 8680 EXACT', 11, c852.white, 'middle', '700'))
  g.push(mdUArrow(436, 108, 436, 140, c852.rust, 2))
  g.push(mdUHalo(436, 158, 'C/P = 4.0437788 -> L10 = 66.124465 million', 10.5, c852.rust))
  g.push(mdUHalo(436, 178, 'L_h = 1530.658921 h at 720 rpm', 10.5, c852.rust))
  g.push(mdUTxt(300, 236, 'gate, fold, ratio, cube, hours — the combined walk on one strip', 10, c852.mid))
  return mdUSvg(600, 260, 'Solution figure: the combined-load walk strip from the e gate to the equivalent load to the life and hours', g.join(''))
}



// seat 6.3 (md603), ENG RUN 60 — machine-design ch.6, lesson 'Selection, Mounting, Preload'.
// Orchestrator direct-write on the banked spec (spec-md603.md) after the swarm wave died
// empty (the degraded-gateway law, thirteenth cycle — the direct-write fallback behind every
// seat, per the RUN 50-59 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M26 (selection, mounting, preload — all OUR declared numbers):
//   THE SELECTION WALK on the 6.2 combined duty: P_eq = 8680 N at n = 720 rpm,
//   demanded L_h = 16,000 h (2-shift, declared): L = 16,000*60*720 = 691.2 EXACT million rev;
//   C_req = 8680*691.2 to the 1/3 power = 8680*8.841676 = 76,745.744180 N.
//   THE SHELF VERDICT: vs the 6211's 43,000: 76,745.744180/43,000 = 1.784785 —
//   THE SHELF IS OVERRUN. Honest routes: the roller exponent (a = 10/3, inverted:
//   C_req_roller = 8680*691.2 to the 0.3 power = 61,716.436787 N — still beyond the deep-groove shelf,
//   the cylindrical-roller class territory) or the duty redesign.
//   THE 96 PERCENT PREMIUM: a1 = 0.53: C_req = 8680 times the cube root of (691.2/0.53) = 94,833.623563 N;
//   growth (1/0.53) to the 1/3 power = 1.235686 — +23.6 percent of C for +6 points of reliability.
//   THERMAL GROWTH declared walk: steel alpha 12e-6 per degree C, span 600 mm,
//   delta-T 40 degrees C: delta-L = 12e-6*600*40 = 0.288 mm EXACT.
//   DUPLEX PRELOAD: F_p = 400 N declared; working thrust F_a = 500:
//   F_loaded = F_p + F_a/2 = 650 EXACT; F_unloaded = F_p - F_a/2 = 150 EXACT > 0 —
//   both rings engaged; LIFT-OFF BOUNDARY F_a_max = 2*F_p = 800 EXACT
//   (at 900: F_unloaded = 400 - 450 = -50 < 0 — the pair collapses to one bearing).
//   HERTZ BEAT declared: delta grows as F to the 2/3 power, k as F to the 1/3 power: k ratio (650/400) to the 1/3 power = 1.175667.
//   FITS declared: k6 on the shaft seat (+0.002/+0.018 mm), H7 in the housing (0/+0.035 mm).
//   DN = 50*720 = 36,000 EXACT mm·rpm — grease territory.
// The real-book map: Shigley ch.11 11.8/11.12 (selection + Mounting and Enclosure) + Khurmi
//   & Gupta ch.27 close + the MRCET mounting lines — section TITLES and method structure
//   only, no book numbers reproduced.
// All numbers ride scripts/pin_check_md6.py (77/77 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdV — palette c862, font f862 (seat 6.3 only)
// ------------------------------------------------------------------
const c862 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f862 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdVSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdVTxt = (x: number, y: number, s: string, size = 13, color = c862.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f862 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdVLine = (x1: number, y1: number, x2: number, y2: number, color = c862.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdVCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c862.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdVDot = (x: number, y: number, color = c862.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdVArrow = (x1: number, y1: number, x2: number, y2: number, color = c862.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdVLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdVHalo = (x: number, y: number, s: string, size = 13, color = c862.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f862 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdVPoly = (pts: [number, number][], color = c862.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdVRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c862.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdVPill = (cx: number, cy: number, s: string, size = 11.5, color = c862.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdVRect(cx - wHalf, cy - 11, 2 * wHalf, 22, c862.panel, c862.sep, 1.2, 11) + mdVTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

// ------------------------------------------------------------------
// body figures (seat 6.3)
// ------------------------------------------------------------------
function mdVF1(): string {
  const g: string[] = []
  // the selection map: duty box -> L -> C_req vs the shelf ladder (demand line annotated not-to-scale)
  g.push(mdVRect(40, 34, 520, 226, c862.cream, c862.sep, 1.5, 8))
  g.push(mdVRect(60, 44, 180, 56, c862.white, c862.sep, 1.5, 6))
  g.push(mdVTxt(150, 60, 'the duty', 11, c862.ink, 'middle', '700'))
  g.push(mdVTxt(150, 76, '8680 N at 720 rpm', 10.5, c862.mid))
  g.push(mdVTxt(150, 92, 'demanded 16,000 h', 10.5, c862.mid))
  g.push(mdVArrow(246, 72, 292, 72, c862.ink, 2))
  g.push(mdVRect(298, 44, 190, 56, c862.white, c862.sep, 1.5, 6))
  g.push(mdVTxt(393, 60, 'the life', 11, c862.ink, 'middle', '700'))
  g.push(mdVTxt(393, 76, 'L = 691.2 million rev', 10.5, c862.mid))
  g.push(mdVTxt(393, 92, 'C_req = 76,745.744180 N', 10.5, c862.rust))
  const y0 = 224
  g.push(mdVLine(80, y0, 540, y0, c862.sep, 1.6))
  const bars: [string, number, string][] = [['6208', 29100, c862.sep], ['6209', 31900, c862.mid], ['6210', 35100, c862.panel], ['6211', 43000, c862.amber]]
  let x = 130
  const sc = 80.0 / 43000.0
  for (const [name, v, col] of bars) {
    const hh = v * sc
    g.push(mdVRect(x - 30, y0 - hh, 60, hh, col, c862.sep, 1.4))
    g.push(mdVHalo(x, y0 - hh - 9, String(v), 10.5, c862.mid))
    g.push(mdVTxt(x, y0 + 16, name, 10.5, c862.mid))
    x += 110
  }
  g.push(mdVLine(90, y0 - 112, 530, y0 - 112, c862.rust, 2.2, '6 4'))
  g.push(mdVHalo(530, y0 - 104, 'C_req 76,745.744180 — 1.784785x the 6211 (not to scale)', 10.5, c862.rust, 'end'))
  g.push(mdVTxt(300, 276, 'the demand clears the whole shelf — buy a family up, or change the duty', 10.5, c862.mid))
  return mdVSvg(600, 300, 'The selection map: duty box to life to required capacity annotated above the whole shelf ladder', g.join(''))
}

function mdVF2(): string {
  const g: string[] = []
  // the fixed-floating pair with thermal growth
  g.push(mdVRect(30, 34, 540, 216, c862.cream, c862.sep, 1.5, 8))
  g.push(mdVLine(60, 150, 540, 150, c862.ink, 6))
  g.push(mdVRect(120, 108, 46, 84, c862.panel, c862.teal, 2.4))
  g.push(mdVHalo(143, 100, 'FIXED', 11, c862.teal))
  g.push(mdVHalo(143, 226, 'shouldered both sides', 9.5, c862.mid))
  g.push(mdVRect(400, 112, 46, 76, c862.panel, c862.rust, 2.4, 3))
  g.push(mdVHalo(423, 106, 'FLOATING', 11, c862.rust))
  g.push(mdVHalo(423, 226, 'outer ring may slide', 9.5, c862.mid))
  g.push(mdVArrow(470, 150, 520, 150, c862.rust, 1.8))
  g.push(mdVHalo(520, 138, 'the slide', 9.8, c862.rust, 'end'))
  g.push(mdVRect(230, 60, 190, 34, c862.white, c862.sep, 1.4, 6))
  g.push(mdVTxt(325, 76, 'a warm shaft grows:', 10, c862.ink))
  g.push(mdVTxt(325, 90, '0.288 mm declared walk', 10, c862.rust))
  g.push(mdVArrow(150, 170, 150, 200, c862.teal, 1.6))
  g.push(mdVHalo(158, 196, 'thrust both ways', 9.8, c862.teal, 'start'))
  g.push(mdVTxt(300, 262, 'two fixed bearings fight over a warm shaft — one must float', 10.5, c862.ink))
  return mdVSvg(600, 286, 'The fixed floating pair: the left bearing shouldered both sides taking thrust both ways and the right bearing floating to forgive thermal growth of 0.288 mm', g.join(''))
}

function mdVF3(): string {
  const g: string[] = []
  // the fits anatomy: k6 shaft seat, H7 housing, shoulder, locknut
  g.push(mdVRect(40, 34, 520, 226, c862.cream, c862.sep, 1.5, 8))
  g.push(mdVRect(70, 110, 220, 44, c862.teal, c862.teal, 1.8))
  g.push(mdVTxt(180, 136, 'the shaft seat', 11, c862.white))
  g.push(mdVHalo(180, 178, 'k6: +0.002 to +0.018 mm', 10.5, c862.tealInk))
  g.push(mdVHalo(180, 196, 'a hair of interference locks the ring', 9.8, c862.mid))
  g.push(mdVRect(320, 110, 220, 44, c862.amber, c862.amber, 1.8))
  g.push(mdVTxt(430, 136, 'the housing bore', 11, c862.white))
  g.push(mdVHalo(430, 178, 'H7: 0 to +0.035 mm', 10.5, c862.amber))
  g.push(mdVHalo(430, 196, 'clearance-lite lets the floater slide', 9.8, c862.mid))
  g.push(mdVRect(200, 66, 60, 14, c862.white, c862.ink, 1.6))
  g.push(mdVHalo(230, 58, 'the shoulder touches the ring face, never the cage', 10, c862.ink))
  g.push(mdVPill(480, 66, 'locknut + tab washer', 10, c862.ink))
  g.push(mdVTxt(300, 282, 'the fits are the quiet half of bearing design: tight where it turns, loose where it slides', 10, c862.mid))
  return mdVSvg(600, 306, 'The fits anatomy: the k6 shaft seat with its interference band, the H7 housing bore with its clearance band, the shoulder and the locknut', g.join(''))
}

function mdVF4(): string {
  const g: string[] = []
  // the duplex pair with grinding offset and preload arrows
  g.push(mdVRect(40, 34, 520, 216, c862.cream, c862.sep, 1.5, 8))
  g.push(mdVRect(120, 110, 90, 60, c862.white, c862.teal, 2.2))
  g.push(mdVRect(210, 110, 90, 60, c862.white, c862.rust, 2.2))
  g.push(mdVLine(210, 104, 210, 116, c862.amber, 2.4))
  g.push(mdVHalo(210, 78, 'the grinding offset', 10.5, c862.amber))
  g.push(mdVHalo(165, 146, 'bearing A', 10, c862.teal))
  g.push(mdVHalo(255, 146, 'bearing B', 10, c862.rust))
  g.push(mdVArrow(165, 86, 165, 106, c862.amber, 2))
  g.push(mdVArrow(255, 86, 255, 106, c862.amber, 2))
  g.push(mdVHalo(340, 60, 'clamping pushes them together: F_p = 400 N each way', 10.5, c862.amber))
  g.push(mdVArrow(300, 196, 300, 216, c862.rust, 2.2))
  g.push(mdVHalo(312, 212, 'the working thrust F_a = 500 arrives', 10.5, c862.rust, 'start'))
  g.push(mdVTxt(300, 274, 'face the ground halves against each other and the play is gone before duty begins', 10, c862.mid))
  return mdVSvg(600, 298, 'The duplex pair: two bearings with a grinding offset clamped together so each pushes the other with 400 newtons of preload before the 500 newton thrust arrives', g.join(''))
}

function mdVF5(): string {
  const g: string[] = []
  const x0 = 80, y0 = 210, w = 430, h = 130
  g.push(mdVRect(40, 36, 520, 224, c862.cream, c862.sep, 1.5, 8))
  g.push(mdVArrow(x0, y0, x0, y0 - h - 12, c862.mid, 1.6))
  g.push(mdVArrow(x0, y0, x0 + w + 14, y0, c862.mid, 1.6))
  g.push(mdVHalo(x0 - 12, y0 - h - 16, 'force, N', 10.5, c862.mid, 'start'))
  g.push(mdVHalo(x0 + w + 16, y0 + 6, 'external thrust F_a', 10.5, c862.mid, 'end'))
  const Y = (F: number) => y0 - (F / 900.0) * h
  const X = (F: number) => x0 + w * (F / 1000.0)
  g.push(mdVLine(x0, Y(400.0), X(800.0), Y(800.0), c862.teal, 2.2))
  g.push(mdVLine(x0, Y(400.0), X(800.0), Y(0.0), c862.rust, 2.2))
  const px = X(500.0)
  g.push(mdVDot(px, Y(650.0), c862.teal, 5))
  g.push(mdVDot(px, Y(150.0), c862.rust, 5))
  g.push(mdVHalo(px + 8, Y(650.0) - 6, '650 loaded', 10.5, c862.tealInk, 'start'))
  g.push(mdVHalo(px + 8, Y(150.0) + 16, '150 unloaded', 10.5, c862.rust, 'start'))
  const lx = X(800.0)
  g.push(mdVLine(lx, y0, lx, y0 - h, c862.ink, 1.4, '4 3'))
  g.push(mdVHalo(lx, y0 - h - 6, 'F_a_max = 800: the lift-off line', 10.5, c862.ink))
  g.push(mdVHalo(lx + 12, y0 - 60, 'past it: collapse to one bearing', 10.5, c862.red, 'start'))
  g.push(mdVTxt(300, 284, 'F_loaded = F_p + F_a/2 and F_unloaded = F_p − F_a/2 — preload held while both stay positive', 10.5, c862.mid))
  return mdVSvg(600, 308, 'The preload sharing map: loaded and unloaded side forces against external thrust with the lift-off boundary at 800 newtons marked', g.join(''))
}

function mdVF6(): string {
  const g: string[] = []
  const y0 = 216
  g.push(mdVLine(50, y0, 560, y0, c862.sep, 1.6))
  g.push(mdVRect(90, y0 - 150, 170, 150, c862.green, c862.green, 1.6))
  g.push(mdVTxt(175, y0 - 120, 'grease', 12, c862.white, 'middle', '700'))
  g.push(mdVTxt(175, y0 - 96, 'slow to moderate speed', 10.5, c862.white))
  g.push(mdVTxt(175, y0 - 80, 'sealed, low upkeep', 10.5, c862.white))
  g.push(mdVRect(280, y0 - 150, 170, 150, c862.amber, c862.amber, 1.6))
  g.push(mdVTxt(365, y0 - 120, 'oil', 12, c862.white, 'middle', '700'))
  g.push(mdVTxt(365, y0 - 96, 'fast or hot duty', 10.5, c862.white))
  g.push(mdVTxt(365, y0 - 80, 'circulated, cooled', 10.5, c862.white))
  const px = 140
  g.push(mdVDot(px, y0 - 40, c862.white, 5))
  g.push(mdVTxt(px + 12, y0 - 36, 'OUR DN = 36,000', 10.5, c862.white, 'start'))
  g.push(mdVLine(280, y0 - 150, 280, y0, c862.white, 1.2, '4 3'))
  g.push(mdVTxt(300, 252, 'grease for the everyday, oil where the 6.1 heat walk says the film must be fed', 10, c862.mid))
  g.push(mdVTxt(300, 274, 'OUR 50 mm journal at 720 rpm: DN = 36,000 — deep in grease territory', 10, c862.mid))
  return mdVSvg(600, 296, 'The lubrication bands: grease territory and oil territory along a speed scale with our operating point at DN 36000 in the grease zone', g.join(''))
}

export const lessonMd603: Lesson = {
  id: 'md-selection-mounting-preload',
  number: '6.3',
  title: 'Selection, Mounting, Preload',
  concepts: ['bearing selection', 'required dynamic capacity', 'mounting practice', 'fixed-floating pair', 'fits and shoulders', 'duplex preload', 'lift-off boundary', 'lubrication and speed bands'],
  prerequisites: ['md-rolling-l10-arithmetic'],
  sources: ['eng-md-ch6-shigley-bearings', 'eng-md-ch6-khurmi-bearings', 'eng-md-ch6-mrcet-bearings', 'eng-md-ch6-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'Shoes for the hike: the trail, the shelf, the laces' },
    { kind: 'para', text: 'Chapter 6 has priced the two bearing worlds: the sliding film (6.1) and the rolling catalog (6.2). This closing seat turns arithmetic into DECISIONS, and the picture a five-year-old already owns is choosing shoes for a hike. You know the trail — the duty (loads, speeds, demanded life). You know the shelf — the catalog ladder of the last lesson. The arithmetic picks the pair. But two more things decide whether the shoes actually LAST: the LACES (how the bearing is mounted, held, and fitted) and the ARCH SUPPORT (how it is pre-tightened). A perfectly selected bearing, badly mounted, dies early; a mediocre bearing, perfectly mounted and preloaded, often outlives it. This lesson owns the laces and the arch support.' },
    { kind: 'para', text: 'The walk has three stations, and we will take them in order. FIRST, selection: invert the L10 law to ask what CAPACITY the duty demands, and face the honest verdict when the shelf cannot answer. SECOND, mounting: the fixed-floating pair, the fits, the shoulders, the thermal growth the design must forgive. THIRD, preload: the duplex trick that removes play by making two bearings push against each other — with its own honest boundary, the lift-off line, past which the trick collapses.' },
    { kind: 'callout', tone: 'definition', title: 'The selection walk', text: 'Bearing selection inverts the catalog law: from the demanded life L (in millions of revolutions) at the working load P, the required capacity is C_req = P times L to the 1/a power, with a the life exponent (3 for ball, 10/3 for roller); the shelf must carry C_req, or the duty must change. In five-year-old words: decide how far the trip must go, cube-root the distance, and pick shoes whose strength is at least that — or change the trip.' },
    { kind: 'terms', items: [
      { term: 'required capacity C_req', def: 'the load rating the demanded life prices — P times the demanded million-revolutions to the 1/a power' },
      { term: 'fixed-floating pair', def: 'two bearings on one shaft: one locates it (takes thrust both ways), the other floats in its housing to forgive growth' },
      { term: 'k6 / H7 fits', def: 'the declared seat bands: a hair of interference on the turning seat, clearance-lite in the housing that slides' },
      { term: 'duplex preload', def: 'two bearings ground with an offset and clamped so each pushes the other — play removed before duty begins' },
      { term: 'lift-off boundary', def: 'the thrust F_a_max = 2*F_p past which the unloaded side of a preloaded pair loses contact — the pair collapses to one bearing' },
      { term: 'DN value', def: 'bore in mm times speed in rpm — the quick speed-band index that picks grease versus oil' },
    ] },
    { kind: 'heading', text: 'The selection walk, priced honestly' },
    { kind: 'para', text: 'Take the duty the last lesson built: the combined load priced at P_eq = 8680 N, turning at n = 720 rpm, with a demanded life of 16,000 hours — the two-shift, every-working-day duty a mid-size machine owes before anyone opens it up. The demanded life in catalog units: L = 16,000 h * 60 min * 720 rev per min = 691.2 EXACT million revolutions. Now invert the cube law. The spine walk of 6.2 went from capacity to life by cubing the ratio; selection runs backwards: C_req = P times the cube root of L = 8680 times the cube root of 691.2. The cube root of 691.2 is 8.841676, so C_req = 8680 * 8.841676 = 76,745.744180 N. That is the honest capacity the duty DEMANDS.' },
    { kind: 'example', title: 'The demand walk — and the verdict the shelf must face', steps: [
      'Sol. The duty: P_eq = 8680 N (the 6.2 combined fold), n = 720 rpm, demanded L_h = 16,000 h.',
      'Now, the life in catalog units: L = 16,000*60*720/1e6 = 691.2 EXACT million revolutions.',
      'So, the cube root: the cube root of 691.2 = 8.841676.',
      'Now, the demand: C_req = 8680*8.841676 = 76,745.744180 N.',
      'So, the shelf verdict: OUR biggest deep-groove (the 6211, C = 43,000) covers 43,000/76,745.744180 — the demand is 76,745.744180/43,000 = 1.784785x the biggest seat: THE SHELF IS OVERRUN.',
      'Hence the honest routes: (a) buy the exponent — a cylindrical roller at a = 10/3 walks C_req = 8680*691.2 to the 0.3 power = 61,716.436787 N (the line contact\u2019s patience, still beyond the deep-groove shelf and into the roller family\u2019s territory); (b) redesign the duty — split the load between two bearings, soften the surge, or drop the demanded life honestly.',
      '∴ C_req = 76,745.744180 N = 1.784785x the 6211 — the deep-groove shelf cannot answer; the roller family or the duty must.',
    ], answer: 'C_req = 8680*8.841676 = 76,745.744180 N — 1.784785x the biggest deep-groove seat; the roller family or the duty must change.' },
    { kind: 'figure', caption: 'The selection map — duty to life to C_req, and the demand line drawn clearly above the whole shelf', svg: mdVF1() },
    { kind: 'para', text: 'Read the verdict slowly, because it is the most instructive sentence in the chapter. The demand 76,745.744180 N is not a failure of the shelf — it is the shelf TELLING THE TRUTH about what long life costs. Life goes as the CUBE of C/P: demanding 16,000 hours (691.2 million revolutions) at 8680 N asks the ratio to be 8.841676, and the capacity to be almost 77,000 N. The roller route asks for less (61,716.436787 N) because the 10/3 exponent buys patience — but that is a different FAMILY, with heavier rings and alignment fussiness. And the duty route (two bearings sharing the load halves P and drops the demand by the cube) is often the cheapest of all. Selection is not lookup; it is a three-way conversation between exponent, family and duty.' },
    { kind: 'para', text: 'One more honesty about demand: what if the machine must ALSO survive at 96 percent reliability — the safety-critical rating? The a1 ladder of 6.2 rides the walk: the demanded life is now L96 = a1*L10-equivalent, so the capacity must climb by the factor (1/0.53) to the 1/3 power = 1.235686. OUR demand becomes C_req = 8680 times the cube root of (691.2/0.53) = 8680*10.925533 = 94,833.623563 N — twenty-four percent MORE capacity for six points of survival. The lesson inside the number: reliability is bought with capacity, and the bill arrives at the cube-root of the a1 climb — but it always arrives.' },
    { kind: 'para', text: 'Before the walk, one honest reading of the verdict" + BS + "s shape: the demanded life and the demanded capacity pull in opposite directions with brutal symmetry. Our 16,000-hour demand asked for a ratio of 8.841676 — and the spine seat of 6.2 ran its ratio at 2.7 for only 455.625 hours. To double the demanded life, the cube law asks for a ratio up by the cube root of two (1.259921); to demand four times the life, 1.587401. There is no lever arm on the demand side — life is bought with capacity, capacity is bought with size or family, and both are bought with real money and real space on the shaft. That is why the demanded life is a DESIGN decision made at the drawing, not a maintenance wish made at the counter: every hour promised to the customer is priced by the cube the day the shaft is sketched.' },
    { kind: 'heading', text: 'Mounting I: the fixed-floating pair' },
    { kind: 'para', text: 'A selected bearing must be HELD, and the first holding decision is the quiet crisis of every two-bearing shaft: what happens when the shaft warms up? Steel grows honestly: delta-L = alpha*L*delta-T with alpha = 12e-6 per degree C declared. OUR walk: a 600 mm span warming 40 degrees C grows delta-L = 12e-6*600*40 = 0.288 mm EXACT — nearly a third of a millimeter, far more than the bearing\u2019s internal play. If BOTH bearings were held axially (fixed), the warm shaft would push itself into its own bearings: the rings load axially, the play vanishes, the preload spikes, the temperature climbs — the classic self-destruction. The honest answer is the FIXED-FLOATING pair: one bearing LOCATES the shaft (its inner ring shouldered on both sides, taking thrust both ways), and the other FLOATS (its outer ring free to slide in the housing), so the 0.288 mm of growth is forgiven silently at the floating end.' },
    { kind: 'para', text: 'When DOES both-fixed become the honest answer? The exceptions are as instructive as the rule. A matched pair mounted back-to-back AT ONE END (the duplex seat of the preload section) locates the shaft completely in one place — thrust both ways handled, play gone — so the far bearing floats freely: that is how machine-tool spindles hold their noses. And a shaft that carries real thrust at BOTH ends (a bevel-gear shaft pushed by its own gear, an axially-stirred mixer) can ride two angular-contact seats, each taking its share of push — but then the thermal walk must be priced into the preload, not forgiven by a slide, and the mounting becomes a precision job. The everyday lesson stands: before you draw the mounting, name where the thrust arrives and where the warmth goes — the fixed-floating choice is those two answers written in steel.' },
    { kind: 'figure', caption: 'The fixed-floating pair — the shouldered locator and the slider, with the 0.288 mm thermal growth forgiven', svg: mdVF2() },
    { kind: 'para', text: 'The rule of assignment is worth naming: the FIXED seat goes where the thrust lives (near the gear or the impeller that pushes), and the FLOATING seat goes at the far end where only radial load and growth arrive. Machines with two thrust-loaded bearings (a matched pair near a bevel gear, say) ride a different grammar — both located, with the growth forgiven by a preloaded design — but the everyday honest answer is one fixed, one floating, chosen by where the thrust actually arrives.' },
    { kind: 'heading', text: 'Mounting II: fits, shoulders, and the gentle hands' },
    { kind: 'para', text: 'The second mounting decision is how tightly each ring grips its seat — and the honest answer is DIFFERENT for the two rings, because their jobs differ. The INNER ring turns with the shaft: it must never creep, so its seat is a hair of interference — the k6 band on a 50 mm seat declares +0.002 to +0.018 mm above nominal: at assembly you press or warm the ring, and in service the tiny interference locks it forever (rotation tightens the fit\u2019s grip; it never loosens a pressed ring). The OUTER ring rests: it must never SPIN in its housing, but at the floating seat it may SLIDE axially — so its band is clearance-lite: H7 declares 0 to +0.035 mm, a fit that locks against rotation by friction, forgives growth by slide. The shoulders: each ring needs a flat face to be pushed against, and the shoulder diameter must touch the ring face — never the cage, never the seal (the catalog\u2019s shoulder bookkeeping exists for exactly this). And the locknut with its tab washer closes the chain axially, its tab bent into the nut\u2019s slot so vibration can never walk it loose.' },
    { kind: 'figure', caption: 'The fits anatomy — k6 on the turning seat, H7 in the sliding housing, the shoulder, the locknut', svg: mdVF3() },
    { kind: 'para', text: 'The assembly craft has one golden rule: FORCE GOES THROUGH THE RING THAT FITS, never through the balls. Press the inner ring onto the shaft by pushing its inner race; press the outer ring into the housing by pushing its outer race; hammer a race through the balls and you brinell the very contacts the catalog priced — the dent arithmetic of 6.2 paid at assembly time. Warm the inner ring (an oil bath or induction heater, never a torch flame licking the races), cool nothing, press slowly, and the fit goes home without stealing a single rated revolution. The mounting craft is quiet, and its reward is invisible: a bearing that delivers every hour its walk promised.' },
    { kind: 'para', text: 'The shoulder bookkeeping deserves its own honest line, because it is where mounting drawings quietly fail. Every catalog seat carries two limits you must respect: a maximum shaft shoulder diameter (the largest step the inner ring can climb over and still touch its face flat) and a minimum housing shoulder (the smallest ring the outer ring can rest on without touching its corner radii). Between those limits lives the shoulder: big enough to carry the axial push (the ring face works as a thrust washer), small enough that the corner radii never collide. Our teaching walk names the shapes without the numbers: the 50 mm seat sits between a shoulder that must climb to about 55 (the ring face, not the cage) and a housing shoulder that must drop to about 85 (the outer face, not the corner). The professional habit: read the seat" + BS + "s shoulder limits from the shelf you are buying, and let the drawing prove them — the arithmetic of life means nothing to a ring riding on its own fillet.' },
    { kind: 'para', text: 'Walk the whole mounting as the shop sheet reads it, because the order of operations IS the craft. One: check the seats — bore, seat diameter, shoulder faces, corner radii — against the seat" + BS + "s own limits, because nothing after this step can fix a wrong shoulder. Two: warm the inner ring (an oil bath or an induction heater at eighty or ninety degrees Celsius — comfortably above the interference, comfortably below the temper), never a torch, never a hammer racing through the balls. Three: drive the ring home against its shoulder in ONE confident motion, and hold it there while it grips — an interference fit sets as it cools. Four: seat the outer ring into its H7 bore by pushing on ITS race, never across the elements. Five: close the axial chain — the far bearing slid to its float, the locknut run home with its tab washer bent into a fresh slot. Six: spin the shaft by hand — the honest final gate: a correctly mounted bearing spins with a smooth drag you can barely feel, and any crunch, catch, or coarse grinding is a dent or a misfit that will only grow. Seven: log the temperature after the first hour of running — the climbing-thermometer alarm of 6.1 applies to rolling seats too. Seven steps, five minutes of discipline, and the whole catalog walk of 6.2 becomes real instead of theoretical.' },
    { kind: 'heading', text: 'Preload: the trick and its boundary' },
    { kind: 'para', text: 'A single bearing always carries a little PLAY — the internal clearance the manufacturer leaves so the balls never pinch at cold start. For most duty that play is fine. But for machines that must not wobble (machine-tool spindles, precise guides), the play is the enemy, and the honest fix is elegant: buy TWO bearings ground with a tiny offset (the duplex pair), and clamp them together FACE TO FACE or BACK TO BACK (the DB pair, declared OUR choice). The clamp squeezes the offset out — and the offset can only escape by the rings pressing INTO each other: each bearing now pushes the other with F_p = 400 N declared BEFORE any working load arrives. The play is gone; the pair behaves as one stiffer, tighter spring.' },
    { kind: 'figure', caption: 'The duplex pair — the grinding offset, the clamp, and the 400 N each way before the thrust arrives', svg: mdVF4() },
    { kind: 'para', text: 'The sharing arithmetic is honest bookkeeping. When an external thrust F_a arrives, it loads one side and RELAXES the other, and the linearized sharing (the honest simplification this register prices) walks: F_loaded = F_p + F_a/2 and F_unloaded = F_p − F_a/2. OUR working thrust F_a = 500 N: F_loaded = 400 + 250 = 650 EXACT N, F_unloaded = 400 − 250 = 150 EXACT N — both positive, both rings still engaged, the preload HELD. But push harder and the arithmetic tells you when the trick dies: the unloaded side reaches zero at F_a_max = 2*F_p = 800 EXACT N. OUR second walk: F_a = 900 gives F_unloaded = 400 − 450 = −50 N — NEGATIVE, meaning the unloaded ring has LIFTED OFF: the pair collapses to a single bearing carrying everything, the stiffness trick gone. The design rule priced honestly: size the preload so 2*F_p exceeds the PEAK thrust — OUR 400 N preload holds the 500 N duty with a 800 N boundary and 300 N of margin.' },
    { kind: 'figure', caption: 'The preload sharing map — both forces, the 800 N lift-off line, and the collapse region past it', svg: mdVF5() },
    { kind: 'para', text: 'Why bother at all? The Hertzian beat (declared, simplified honestly): a ball\u2019s deflection grows as F to the 2/3 power — the contact is stiffest when it is already squeezed, because stiffness k = dF/d(delta) grows as F to the 1/3 power. OUR loaded side at 650 N runs stiffness (650/400) to the 1/3 power = 1.175667x its relaxed value — nearly eighteen percent stiffer just by carrying preload — and the PAIR doubles the spring count on top of that. Preload buys stiffness and kills play; its budget is the lift-off line; and its price is a little more heat (the always-squeezed contacts shear a little more grease) — the honest trade every spindle designer makes.' },
    { kind: 'para', text: 'Sealing is the last mounting vocabulary, and its honest grammar is simple: the seal buys cleanliness at the price of friction. A CONTACT lip seal rubs the shaft (or the ring) as it turns — it wipes oil home and blocks grit, but its lip drags a little forever, a tiny constant tax on the friction ledger. A NON-CONTACT labyrinth (fitted grooves, shields, a zigzag gap) drags nothing and seals almost everything — but a flooded, filthy environment gets past it in time. The choice is the world outside: a clean indoor gearbox rides shields and forgets; a dusty crusher or a wet wash-down line pays the lip" + BS + "s tax gladly. Match the seal to the dirt, as you matched the lubricant to the speed — both are quiet decisions whose failure shows up only as a dead bearing months later.' },
    { kind: 'heading', text: 'Lubrication and the speed bands' },
    { kind: 'para', text: 'The last mounting decision is what feeds the contact, and the honest index is the DN value: bore in millimeters times speed in rpm. OUR duty: DN = 50*720 = 36,000 EXACT — deep in grease territory for a deep-groove seat (grease is happy for years at such speeds, sealed and forgettable). Oil earns its keep when speed or heat outruns grease: the fast spindles and the hot housings where circulated oil does what the 6.1 heat walk demanded — carry the friction power OUT. The band vocabulary: grease for the everyday (simple, sealing built in, temperature-limited), oil for the extreme (fast, hot, or the journals of 6.1 which live on it entirely). And the sealing that keeps the lubricant home: contact lips (they touch, they wipe, they cost a little friction) versus non-contact labyrinths (no touch, no wipe, less sealing at the same fit) — chosen by how dirty the world outside is.' },
    { kind: 'figure', caption: 'The lubrication bands — grease for the everyday, oil for the extreme, OUR DN = 36,000 pinned in grease territory', svg: mdVF6() },
    { kind: 'para', text: 'The duty-split route deserves its arithmetic spelled out, because it is the fix most shops reach for first. If the 8680 N duty is shared by TWO seats side by side, each carries 4340 N — and the demanded capacity drops by more than half, because the cube root works FOR you now: C_req per seat = 4340 * 8.841676 = 38,372.872090 N. That figure the shelf DOES answer: the 6211 at 43,000 covers it with margin (43,000/38,372.872090 = 1.120616). The price of the split: two seats, two fits, twice the width on the shaft — and an honest load-share walk (do the two seats actually share equally? a rigid shaft and a matched pair do; a cantilevered overhang does not, and the back seat can idle while the front one carries everything). The lesson generalizes: every route through a selection verdict — bigger family, split duty, softer demand — is the same conversation, and the cube is always listening.' },
    { kind: 'para', text: 'And one line for the ledger most selection chapters forget: the mounted bearing inherits the shaft line" + BS + "s honesty. A misaligned housing bore loads a bearing ring on its edge (the line contact of a roller turns that into edge spalling, the failure mode rollers fear most); a bent shaft flexes through the seat every turn and walks the internal clearance around like a bellows; a hammer-fit race carries a hidden dent from day one. The selection walk priced the PERFECT seat — the mounting craft is what buys the perfect seat in the real shop. This is why the craft rules above are not etiquette: each one is the difference between the catalog life the walk promised and the life the machine actually gets.' },
    { kind: 'heading', text: 'The discipline in one honest sentence' },
    { kind: 'para', text: 'Close the chapter\u2019s loop. Selection: the duty demanded 76,745.744180 N, the shelf said no, and the honest answers were the roller\u2019s 61,716.436787 N or a redesigned duty — a conversation, not a lookup. Mounting: one bearing fixed where the thrust lives, one floating where the 0.288 mm of warmth arrives, the fits tight where things turn and loose where things slide, the force always through the ring that fits. Preload: 400 N each way, the 500 N thrust held (650/150 EXACT), the 800 N boundary respected, stiffness bought honestly at 1.175667x. Lubrication: DN = 36,000, grease, sealed, forgettable. And underneath all of it, the film and the catalog of the two lessons before — because a bearing is never one decision: it is the load\u2019s path, the film\u2019s discipline, the catalog\u2019s arithmetic, the fits\u2019 quiet grip, and the preload\u2019s honest push, all agreeing at once. The film\u2019s stiffness of 6.1 joins the shaft line\u2019s bending stiffness in the whirling question our Theory of Machines sibling (tom-critical-speed-whirling) prices properly — one more reminder that in a machine, nothing is held alone.' },
    { kind: 'terms', items: [
      { term: 'C_req', def: 'the capacity the demanded life prices: P times L to the 1/a — OUR walk landed 76,745.744180 N' },
      { term: 'thermal growth delta-L', def: 'alpha*L*delta-T — OUR 600 mm span at 40 degrees C grows 0.288 mm, the float must swallow it' },
      { term: 'interference fit (k6)', def: 'the turning seat\u2019s declared band +0.002 to +0.018 mm — rotation locks it, never loosens it' },
      { term: 'clearance-lite fit (H7)', def: 'the floating housing\u2019s declared band 0 to +0.035 mm — no spin, free slide' },
      { term: 'F_p / lift-off', def: 'the preload pair\u2019s push (400 N declared) and its boundary F_a_max = 2*F_p = 800 EXACT N' },
      { term: 'grease vs oil bands', def: 'the DN bookkeeping — OUR 36,000 is grease territory; speed and heat promote oil' },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 6.3', items: [
      { q: 'Why must ONE of a two-bearing shaft\u2019s bearings float?',
        options: ['so the bearings can be swapped easily', 'because two fixed bearings would double the friction', 'because the housing is round', 'so the warm shaft\u2019s growth (0.288 mm on OUR walk) is forgiven instead of fighting its own bearings', 'so grease can flow through'],
        answer: 3,
        explain: 'A warm shaft grows — 12e-6 per degree C declared: 600 mm at 40 degrees C grows 0.288 mm EXACT. If both bearings were axially fixed, that growth would load the bearings axially against each other and spike the preload. One fixed seat locates and takes thrust; the floating outer ring slides and forgives.' },
      { q: 'OUR duty demanded 16,000 h at 8680 N and 720 rpm. What capacity does the walk demand, and what did the shelf say?',
        options: ['C_req = 8680 N — the shelf says yes', 'C_req = 16,000 N — the 6210 answers', 'C_req = 76,745.744180 N — 1.784785x the biggest deep-groove seat: the shelf is OVERRUN', 'C_req = 691.2 N — the units collapse', 'C_req = 43,000 N exactly — the 6211 barely answers'],
        answer: 2,
        explain: 'L = 16,000*60*720 = 691.2 EXACT million revolutions; the cube root of 691.2 = 8.841676; C_req = 8680*8.841676 = 76,745.744180 N. Against the 6211\u2019s 43,000 that is 1.784785x — the honest routes are the roller exponent (61,716.436787 N) or the duty redesign.' },
      { q: 'What does the 10/3 inversion (C/P = L to the 3/10 power) do in the roller route of the selection walk?',
        options: ['it converts the demanded life into the required C/P ratio for a roller — the cube-root becomes a 0.3 power', 'it halves the demanded life', 'it converts hours to revolutions', 'it prices the static rating', 'it sizes the housing bore'],
        answer: 0,
        explain: 'The roller law is L = (C/P) to the 10/3 power, so inverting gives C/P = L to the 3/10 power = L to the 0.3 power: OUR L = 691.2 walks to C_req = 8680*691.2 to the 0.3 power = 61,716.436787 N. The line contact\u2019s exponent buys patience — but the number still outruns the deep-groove shelf, hence the family change.' },
      { q: 'OUR duplex pair runs F_p = 400 N with a working thrust of 500 N. What do the two sides carry, and where is the boundary?',
        options: ['both carry 500 N; the boundary is 1000 N', '900 and 100; the boundary is 500', '650 EXACT and 150 EXACT — both positive, preload held; the lift-off boundary is 2*F_p = 800 EXACT N', '500 and 0 — one side is already lifting', 'the sharing cannot be priced'],
        answer: 2,
        explain: 'The linearized sharing: F_loaded = 400 + 250 = 650 EXACT, F_unloaded = 400 − 250 = 150 EXACT — both rings still engaged. The unloaded side hits zero at F_a = 2*F_p = 800 EXACT N; past it (OUR second walk: 900 gives −50) the pair collapses to one bearing and the stiffness trick dies.' },
      { q: 'Why does preload stiffen a spindle, in the honest Hertzian grammar?',
        options: ['because preload lubricates the balls', 'because preload cools the bearing', 'because the balls expand under load', 'because the housing tightens', 'because contact deflection grows as F to the 2/3 power, so stiffness grows as F to the 1/3 power — a squeezed contact is a stiffer contact, and the pair doubles the spring count'],
        answer: 4,
        explain: 'The Hertzian contact is nonlinear: delta grows as F to the 2/3, so k = dF/d(delta) grows as F to the 1/3 — OUR loaded side at 650 N runs (650/400) to the 1/3 power = 1.175667x its relaxed stiffness. Preload pre-squeezes every contact AND engages both bearings of the pair: play gone, stiffness bought, heat paid.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 6.3', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three stations of the mounting discipline and one honest rule at each.',
          solution: [
            'Sol. Selection, mounting, preload — in that order, each feeding the next.',
            'Now, selection: invert the law — C_req = P times L to the 1/a power; the shelf must answer or the duty changes.',
            'So, mounting: one fixed, one floating; k6 where it turns, H7 where it slides; force through the ring that fits.',
            'Hence preload: F_p sized so 2*F_p clears the peak thrust — stiffness bought inside the lift-off boundary.',
            '∴ The three stations are one discipline: buy the part, hold it honestly, pre-tighten it inside its budget.',
          ], answer: 'selection (invert the law), mounting (fixed-floating + the fits), preload (inside the 2*F_p boundary).' },
        { q: 'What is the 10/3 inversion for, in one honest line?',
          solution: [
            'Sol. Selection runs the life law BACKWARDS.',
            'Now, the roller law: L = (C/P) to the 10/3 power; inverting: C/P = L to the 3/10 power — the 0.3 power.',
            'So, a demanded life becomes the required C/P ratio, and the capacity follows: C_req = P times L to the 0.3 power.',
            'Hence OUR walk: 691.2 to the 0.3 power = 7.110189, so C_req = 8680*7.110189 = 61,716.436787 N.',
            '∴ The inversion converts demanded life into required capacity under the roller\u2019s exponent.',
          ], answer: 'C/P = L to the 3/10 power — the demanded life inverted under the 10/3 exponent; OUR walk lands 61,716.436787 N.' },
        { q: 'Why is the preload budget written as 2*F_p?',
          solution: [
            'Sol. Follow the sharing arithmetic to its zero.',
            'Now, F_unloaded = F_p − F_a/2; set it to zero: F_a = 2*F_p.',
            'So, at twice the preload the unloaded side kisses zero contact — past it the ring lifts and the pair collapses to one bearing.',
            'Hence the rule: size F_p so 2*F_p exceeds the PEAK thrust, with margin — OUR 400 gives an 800 boundary against a 500 duty.',
            '∴ 2*F_p is the exact thrust at which the preload trick dies — the budget line.',
          ], answer: 'F_unloaded = F_p − F_a/2 hits zero at F_a = 2*F_p — the lift-off line the preload must out-climb.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the demanded life in catalog units for OUR duty: 16,000 h at 720 rpm.',
          solution: [
            'Sol. Revolutions per hour: 720*60 = 43,200.',
            'Now, the demanded count: 16,000*43,200 = 691,200,000 revolutions.',
            'So, in catalog units: L = 691.2 EXACT million revolutions.',
            'Hence the cube-root stage: the cube root of 691.2 = 8.841676.',
            '∴ L = 691.2 EXACT million revolutions; its cube root is 8.841676.',
          ], answer: 'L = 16,000*43,200 = 691.2 EXACT million revolutions; the cube root of 691.2 = 8.841676.' },
        { q: 'Price the thermal growth of OUR shaft line: 600 mm span, steel alpha 12e-6 per degree C, warming 40 degrees C.',
          solution: [
            'Sol. delta-L = alpha*L*delta-T.',
            'Now, 12e-6*600 = 0.0072 mm per degree C.',
            'So, at 40 degrees C: 0.0072*40 = 0.288 mm EXACT.',
            'Hence nearly a third of a millimeter — far more than any bearing\u2019s internal play; the floating seat exists for exactly this.',
            '∴ delta-L = 0.288 mm EXACT.',
          ], answer: 'delta-L = 12e-6*600*40 = 0.288 mm EXACT — the growth the floating seat must swallow.' },
        { q: 'Price the DN value of OUR seat and name its lubrication band.',
          solution: [
            'Sol. DN = bore in mm times speed in rpm.',
            'Now, bore 50, speed 720: DN = 50*720 = 36,000 EXACT mm·rpm.',
            'So, the band: deep-groove seats at such DN run grease happily — sealed, low upkeep, temperature-limited.',
            'Hence oil is reserved for faster or hotter duty — where the 6.1 heat walk\u2019s ledger must be fed by circulation.',
            '∴ DN = 36,000 EXACT — grease territory.',
          ], answer: 'DN = 50*720 = 36,000 EXACT — the grease band for this duty.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Run the full selection walk for OUR duty and give the shelf verdict.',
          solution: [
            'Sol. The duty: P_eq = 8680 N, n = 720 rpm, demanded L_h = 16,000 h.',
            'Now, L = 16,000*60*720/1e6 = 691.2 EXACT million revolutions; the cube root 8.841676.',
            'So, C_req = 8680*8.841676 = 76,745.744180 N.',
            'Now, the verdict: vs the 6211\u2019s 43,000 — 76,745.744180/43,000 = 1.784785.',
            'Hence THE SHELF IS OVERRUN: the honest routes are the roller family (a = 10/3) or the duty redesign — never a bigger deep-groove that does not exist.',
            '∴ C_req = 76,745.744180 N = 1.784785x the biggest seat — the shelf says no, honestly.',
          ], answer: 'C_req = 76,745.744180 N; 1.784785x the 6211 — the deep-groove shelf is overrun.', figures: [{ caption: 'The selection walk on one strip: life, cube root, demand, and the verdict line above the shelf', svg: mdVS1() }] },
        { q: 'Price the roller route\u2019s capacity and say whether it answers the duty.',
          solution: [
            'Sol. The roller inversion: C_req = P times L to the 3/10 power.',
            'Now, 691.2 to the 0.3 power = 7.110189.',
            'So, C_req_roller = 8680*7.110189 = 61,716.436787 N.',
            'Now, the honest reading: 61,716.436787 is still beyond the deep-groove shelf (43,000) — but it is inside the cylindrical-roller family\u2019s normal range.',
            'Hence the route buys 15,029.307393 N of demand relief by changing the contact geometry — the exponent\u2019s patience priced in newtons.',
            '∴ C_req_roller = 61,716.436787 N — the family change is the honest answer, not a bigger ball.',
          ], answer: 'C_req_roller = 8680*691.2 to the 0.3 power = 61,716.436787 N — relief, but a family change.' },
        { q: 'The machine must survive at 96 percent reliability. Re-price the demand.',
          solution: [
            'Sol. The a1 ladder rides the walk: the demanded life is L96 = 0.53 times the L10-equivalent.',
            'Now, the L10-equivalent must be 691.2/0.53 = 1304.150943 million revolutions.',
            'So, its cube root: the cube root of 1304.150943 = 10.925533.',
            'Now, C_req = 8680*10.925090 = 94,833.623563 N.',
            'Hence the premium: (1/0.53) to the 1/3 power = 1.235686 — twenty-three and a half percent more capacity for six points of survival.',
            '∴ C_req_96 = 94,833.623563 N — reliability bought with capacity, always.',
          ], answer: 'C_req_96 = 8680 times the cube root of (691.2/0.53) = 94,833.623563 N; the premium is 1.235686x.', figures: [{ caption: 'The lift-off map with OUR point at 500 N and the collapse walk at 900 N', svg: mdVS2() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the two sides of OUR preloaded pair under the 500 N thrust.',
          solution: [
            'Sol. The linearized sharing: F_loaded = F_p + F_a/2, F_unloaded = F_p − F_a/2.',
            'Now, F_p = 400, F_a = 500: F_loaded = 400 + 250 = 650 EXACT N.',
            'So, F_unloaded = 400 − 250 = 150 EXACT N.',
            'Hence both positive — both rings engaged, the preload held, the trick alive.',
            '∴ 650 EXACT and 150 EXACT — preload held.',
          ], answer: 'F_loaded = 650 EXACT N; F_unloaded = 150 EXACT N — both engaged.' },
        { q: 'Walk the collapse: what happens at F_a = 900 N, and what should the designer have done?',
          solution: [
            'Sol. The boundary first: F_a_max = 2*F_p = 800 EXACT N.',
            'Now, at F_a = 900: F_unloaded = 400 − 450 = −50 N — NEGATIVE.',
            'So, negative contact is impossible: the unloaded ring has lifted off; the pair collapses to ONE bearing carrying everything.',
            'Hence the honest fix at design time: raise F_p past 450 (say 500, boundary 1000) or cap the duty\u2019s thrust below 800 — the budget line is real.',
            '∴ At 900 the pair is dead (−50 N); preload must be sized past the peak thrust, or the thrust capped.',
          ], answer: 'F_unloaded = −50 N: lifted off, collapsed to one bearing; the fix is F_p past 450 or a capped thrust.' },
        { q: 'Price the stiffness gain on the loaded side at 650 N versus its relaxed 400 N, in the Hertzian grammar.',
          solution: [
            'Sol. The declared grammar: delta grows as F to the 2/3 power, so k grows as F to the 1/3 power.',
            'Now, the ratio: (650/400) to the 1/3 power.',
            'So, 650/400 = 1.625, and 1.625 to the 1/3 power = 1.175667.',
            'Hence the loaded contact runs nearly eighteen percent stiffer than its relaxed state — and the PAIR doubles the spring count on top.',
            '∴ k ratio = 1.175667 — preload\u2019s stiffness dividend, priced honestly.',
          ], answer: '(650/400) to the 1/3 power = 1.175667 — the squeezed contact\u2019s stiffness dividend.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Choose the fits for OUR mounting: which band on the turning seat, which in the floating housing, and why they differ.',
          solution: [
            'Sol. The two rings do different jobs, so they wear different bands.',
            'Now, the inner ring TURNS with the shaft — creep would score the seat: the k6 band, +0.002 to +0.018 mm, a hair of interference; rotation only tightens its grip.',
            'So, the outer ring RESTS — but at the floating seat it must SLIDE axially to forgive the 0.288 mm of growth: the H7 band, 0 to +0.035 mm, clearance-lite; friction stops spin, the slide forgives warmth.',
            'Hence the grammar: tight where things turn, loose where things slide — and never both tight on one warm shaft.',
            '∴ k6 on the turning seat, H7 in the floating housing — the fits are the quiet half of the design.',
          ], answer: 'k6 (+0.002/+0.018) on the turning seat; H7 (0/+0.035) in the floating housing — tight to turn, loose to slide.' },
        { q: 'Why must mounting force never travel through the balls, and what is the honest assembly craft?',
          solution: [
            'Sol. The balls and races are the priced surface — the catalog sold their un-dented future.',
            'Now, force through the elements DENTS the races (the brinelling arithmetic of 6.2, paid at assembly time).',
            'So, the craft: press the inner ring by pushing its INNER race, the outer by pushing its OUTER race; warm the inner ring (oil bath or induction) to seat it without force.',
            'Hence every rated revolution survives assembly — the mounting that never steals from the catalog walk.',
            '∴ Force through the fitting ring only; warmth and patience do the rest.',
          ], answer: 'force through the balls brinells the priced contacts — press through the fitting race, warm the inner ring, press slowly.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Price the whole discipline end-to-end for OUR machine and give the honest sheet verdict.',
          solution: [
            'Sol. The duty: 8680 N equivalent at 720 rpm, 16,000 h demanded, a 500 N thrust.',
            'Now, selection: C_req = 8680*8.841676 = 76,745.744180 N — the deep-groove shelf is overrun (1.784785x); the roller route (61,716.436787) or a split duty.',
            'So, mounting: one fixed seat at the thrust, one floating for the 0.288 mm growth; k6 turning, H7 sliding; force through the fitting rings only.',
            'Now, preload: F_p = 400 — the thrust held at 650/150 EXACT, the 800 boundary respected, stiffness 1.175667x on the loaded side.',
            'So, lubrication: DN = 36,000 EXACT — grease, sealed, with contact lips where the world is dirty.',
            'Hence the sheet verdict: with the roller-family seat, the fixed-floating mount and the 400 N duplex pair, the duty runs inside every boundary — selection honest, mounting honest, preload inside its budget.',
            '∴ C_req 76,745.744180 (roller 61,716.436787); k6/H7; 650/150 EXACT inside 800; DN 36,000 grease — the whole discipline, priced.',
          ], answer: 'C_req 76,745.744180 (roller route 61,716.436787); fixed-floating with k6/H7; preload 650/150 EXACT inside the 800 boundary; DN 36,000 — grease.',
           figures: [{ caption: 'The end-to-end map: selection, mounting, preload and lubrication on one honest sheet', svg: mdVS1() }] },
      ] },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdVS1(): string {
  const g: string[] = []
  const y0 = 224
  g.push(mdVRect(40, 36, 520, 240, c862.cream, c862.sep, 1.5, 8))
  g.push(mdVLine(70, y0, 540, y0, c862.sep, 1.5))
  const bars: [string, number, string][] = [['6208', 29100, c862.sep], ['6209', 31900, c862.mid], ['6210', 35100, c862.panel], ['6211', 43000, c862.amber], ['roller', 61716.436787, c862.teal]]
  let x = 110
  const sc = 170.0 / 76745.744180
  for (const [name, v, col] of bars) {
    const hh = Math.min(v * sc, 170)
    g.push(mdVRect(x - 26, y0 - hh, 52, hh, col, c862.sep, 1.4))
    g.push(mdVHalo(x, y0 - hh - 9, String(Math.round(v)), 9.5, c862.mid))
    g.push(mdVTxt(x, y0 + 16, name, 10, c862.mid))
    x += 96
  }
  g.push(mdVLine(80, y0 - 76745.744180 * sc, 540, y0 - 76745.744180 * sc, c862.rust, 2.2))
  g.push(mdVHalo(310, y0 - 76745.744180 * sc - 8, 'C_req 76,745.744180 — the demand line', 10.5, c862.rust))
  g.push(mdVTxt(300, 262, 'the ball shelf stops at 43,000; the roller route reaches 61,716.436787 — the demand is still above both', 10, c862.mid))
  return mdVSvg(600, 286, 'Solution figure: the selection walk bars including the roller route with the demand line at 76745.744180 newtons above them all', g.join(''))
}

function mdVS2(): string {
  const g: string[] = []
  const x0 = 80, y0 = 206, w = 430, h = 120
  g.push(mdVRect(40, 36, 520, 220, c862.cream, c862.sep, 1.5, 8))
  g.push(mdVArrow(x0, y0, x0, y0 - h - 12, c862.mid, 1.6))
  g.push(mdVArrow(x0, y0, x0 + w + 14, y0, c862.mid, 1.6))
  const Y = (F: number) => y0 - (F / 1000.0) * h
  const X = (F: number) => x0 + w * (F / 1000.0)
  g.push(mdVLine(x0, Y(400.0), X(800.0), Y(800.0), c862.teal, 2.2))
  g.push(mdVLine(x0, Y(400.0), X(800.0), Y(0.0), c862.rust, 2.2))
  const px = X(500.0)
  g.push(mdVDot(px, Y(650.0), c862.teal, 5))
  g.push(mdVDot(px, Y(150.0), c862.rust, 5))
  g.push(mdVHalo(px + 8, Y(650.0) - 6, '650 / 150 EXACT at 500 N', 10.5, c862.ink, 'start'))
  const lx = X(800.0)
  g.push(mdVLine(lx, y0, lx, y0 - h, c862.ink, 1.4, '4 3'))
  g.push(mdVHalo(lx - 6, y0 - h - 6, 'the 800 lift-off line', 10.5, c862.ink, 'end'))
  const px2 = X(900.0)
  g.push(mdVDot(px2, y0 + 12, c862.red, 5))
  g.push(mdVHalo(px2 - 6, y0 + 28, 'at 900: −50 — collapsed', 10.5, c862.red, 'end'))
  g.push(mdVTxt(300, 288, 'the pair lives while both sides stay positive — the budget line is 2*F_p = 800 EXACT', 10.5, c862.mid))
  return mdVSvg(600, 312, 'Solution figure: the preload sharing lines with the operating point pair, the lift-off line at 800 newtons and the collapse point at 900', g.join(''))
}



export const chapter6: Chapter = {
  number: 6,
  slug: 'bearings',
  title: 'Bearings',
  summary:
    'The two worlds: sliding-contact (journal) bearings \u2014 Petroff\u2019s equation, the bearing characteristic number, Sommerfeld\u2019s glimpse, bearing materials and lubrication regimes; and rolling-contact bearings \u2014 the life-load arithmetic (L10), equivalent dynamic load with radial/thrust factors, static capacity, and mounting/preload practice.',
  status: 'complete',
  lessons: [lessonMd601, lessonMd602, lessonMd603],
  plannedLessons: [],
}