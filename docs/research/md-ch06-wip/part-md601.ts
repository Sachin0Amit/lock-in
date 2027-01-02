import type { Block, Lesson } from '../../../types'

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

export default lessonMd601
