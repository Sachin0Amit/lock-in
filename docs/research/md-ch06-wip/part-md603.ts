import type { Block, Lesson } from '../../../types'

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

export default lessonMd603
