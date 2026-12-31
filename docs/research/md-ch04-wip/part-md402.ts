import type { Block, Lesson } from '../../../types'

// seat 4.2 (md402), ENG RUN 57 — machine-design ch.4, lesson 'Riveted Joints and Their Efficiency'.
// Orchestrator direct-write on the banked spec (spec-md402.md) after the swarm wave died empty
// (the degraded-gateway law, eleventh cycle — the direct-write fallback behind every seat, per
// the RUN 50-56 precedent). Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat; every formal anchor and the Cengage staircase stay (Sol. inline,
// Now,/So,/Hence, ∴ terminal, no step numbers).
// REGISTER M18 (the riveted joint, all OUR declared numbers):
//   allowables declared: plate sigma_t 120 MPa, rivet tau 90 MPa, bearing sigma_b 180 MPa.
//   LAP strip: t 10 mm, pitch p 56 mm, rivet d 16 mm (driven), one rivet per pitch.
//   solid p*t*sigma_t = 67200 N EXACT; tearing (p-d)*t*sigma_t = 48000 N EXACT (eta 5/7 =
//   0.714286); single shear (pi/4)*d^2*tau = 5760*pi = 18095.573685 N (eta 0.269279);
//   bearing d*t*sigma_b = 28800 N EXACT (eta 3/7 = 0.428571); LAP GOVERNING = shear,
//   eta = 0.269279. BUTT (double strap): double shear 11520*pi = 36191.147369 N
//   (eta 0.538559 = 2x lap EXACT) — the GOVERNING MODE FLIPS to bearing, eta = 3/7 = 0.428571.
//   margin m = 1.5*d = 24 mm EXACT (the edge-distance shop rule).
// The real-book map: Shigley ch.9 — 9.9 Bolted and Riveted Joints Loaded in Shear (section
//   TITLE only, no numbers reproduced); Khurmi & Gupta's riveted-joint chapter structure
//   (rivet heads, lap/butt forms, pitch/margin anatomy, the tearing/shear/bearing census,
//   efficiency) via SOURCE_LOG eng-md-ch4-khurmi-rivets. Study-never-reproduce honored.
// All numbers ride scripts/pin_check_md4.py (81/81 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdN — palette c782, font f782 (seat 4.2 only)
// ------------------------------------------------------------------
const c782 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e3e7e2', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f782 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdNSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdNTxt = (x: number, y: number, s: string, size = 13, color = c782.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f782 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdNLine = (x1: number, y1: number, x2: number, y2: number, color = c782.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c782.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNDot = (x: number, y: number, color = c782.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdNArrow = (x1: number, y1: number, x2: number, y2: number, color = c782.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdNLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdNHalo = (x: number, y: number, s: string, size = 13, color = c782.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f782 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdNPoly = (pts: [number, number][], color = c782.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c782.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNPill = (cx: number, cy: number, s: string, size = 11.5, color = c782.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef2ee" stroke="' + c782.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f782 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdNBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef2ee" stroke="' + c782.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f782 + '" font-size="11" fill="' + c782.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdNPlate = (x: number, y: number, w: number, h: number, fill = c782.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c782.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the lap joint anatomy
// ------------------------------------------------------------------
const mdNF1 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE LAP JOINT ANATOMY — PITCH, RIVET, MARGIN', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 280, '#f1f4f0'))
  // upper plate
  g.push(mdNRect(120, 90, 560, 55, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(120, 175, 560, 55, '#e7ddd0', c782.sep, 1.6))
  // rivets
  for (const cx of [200, 400, 600]) {
    g.push(mdNCirc(cx, 160, 16, '#c9d6c9', c782.teal, 2.4))
    g.push(mdNCirc(cx, 160, 8, '#eef2ee', c782.teal, 1.4))
    g.push(mdNHalo(cx, 128, 'd = 16', 10.5, c782.ink))
  }
  // pitch dimension
  g.push(mdNArrow(200, 248, 400, 248, c782.teal, 1.8))
  g.push(mdNArrow(400, 248, 200, 248, c782.teal, 1.8))
  g.push(mdNHalo(300, 262, 'pitch p = 56 mm', 11, c782.tealInk))
  // margin dimension
  g.push(mdNArrow(120, 110, 184, 110, c782.amber, 1.8))
  g.push(mdNHalo(152, 100, 'm = 24', 10.5, c782.ink))
  // loads
  g.push(mdNArrow(80, 160, 118, 160, c782.red, 3))
  g.push(mdNArrow(720, 160, 682, 160, c782.red, 3))
  g.push(mdNHalo(760, 164, 'P', 12, c782.red))
  g.push(mdNTxt(450, 306, 't = 10 mm each plate; one rivet per pitch carries the strip\u2019s pull — the repeating cell of every riveted seam', 11, c782.mid))
  return mdNSvg(900, 322, 'The lap joint anatomy with three rivets, the pitch dimension of 56 millimetres and the margin of 24 millimetres', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the three failure modes
// ------------------------------------------------------------------
const mdNF2 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THREE WAYS TO LOSE — TEAR, SHEAR, CRUSH', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 240, '#f1f4f0'))
  // tearing
  g.push(mdNTxt(190, 60, '1. TEARING between holes', 11.5, c782.ink))
  g.push(mdNRect(90, 80, 200, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNCirc(150, 105, 14, '#eef2ee', c782.teal, 2))
  g.push(mdNCirc(250, 105, 14, '#eef2ee', c782.teal, 2))
  g.push(mdNLine(215, 80, 215, 130, c782.red, 3))
  g.push(mdNHalo(215, 145, 'the rip runs hole to hole', 10.5, c782.red))
  // shear
  g.push(mdNTxt(450, 60, '2. SHEAR of the rivet', 11.5, c782.ink))
  g.push(mdNRect(360, 80, 180, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(360, 130, 180, 50, '#e7ddd0', c782.sep, 1.6))
  g.push(mdNCirc(450, 130, 16, '#c9d6c9', c782.teal, 2.4))
  g.push(mdNLine(450, 96, 450, 164, c782.red, 3, '7 4'))
  g.push(mdNHalo(450, 200, 'the plane slides at the seam', 10.5, c782.red))
  // bearing
  g.push(mdNTxt(710, 60, '3. BEARING (crushing)', 11.5, c782.ink))
  g.push(mdNRect(620, 80, 180, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(620, 130, 180, 50, '#e7ddd0', c782.sep, 1.6))
  g.push(mdNCirc(710, 130, 16, '#c9d6c9', c782.teal, 2.4))
  g.push(mdNPoly([[698, 116], [722, 116], [716, 142], [704, 142]], c782.amber, 2.4, '#f6e3cf'))
  g.push(mdNHalo(710, 200, 'the hole stretches oval', 10.5, c782.red))
  g.push(mdNTxt(450, 240, 'the joint is only as strong as its weakest mode — the census is the design', 11, c782.mid))
  g.push(mdNTxt(450, 266, 'whichever of the three capacities is smallest IS the joint\u2019s strength', 11, c782.tealInk))
  return mdNSvg(900, 284, 'The three riveted joint failure modes: plate tearing between holes, rivet shear at the seam and bearing crushing oval', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the efficiency census bars
// ------------------------------------------------------------------
const mdNF3 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE EFFICIENCY CENSUS ON OUR STRIP — THREE BARS, ONE GOVERNS', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 260, '#f1f4f0'))
  const bars: [string, number, string, string][] = [
    ['tearing', 0.714286, '#d8e5d8', '48,000 of 67,200 = 5/7 = 0.714286'],
    ['shear (single)', 0.269279, '#e7ddd0', '18,095.573685 of 67,200 = 0.269279'],
    ['bearing', 0.428571, '#e0dbe8', '28,800 of 67,200 = 3/7 = 0.428571'],
  ]
  let y = 70
  for (const [name, eta, fill, detail] of bars) {
    g.push(mdNRect(190, y, eta * 480, 40, fill, c782.sep, 1.6))
    g.push(mdNHalo(196, y + 25, name, 11.5, c782.ink, 'start'))
    g.push(mdNTxt(660, y + 25, detail, 10.5, c782.mid, 'start'))
    y += 62
  }
  g.push(mdNPoly([[670, 190], [700, 190]], c782.red, 2.5))
  g.push(mdNHalo(706, 194, 'governing', 11, c782.red, 'start'))
  g.push(mdNPill(400, 258, 'lap efficiency eta = 0.269279 — the shear bar is the weakest', 11))
  g.push(mdNTxt(450, 288, 'efficiency = weakest capacity / solid strip — the tax the joint pays the plate', 11, c782.mid))
  return mdNSvg(900, 302, 'Three efficiency bars for the lap joint: tearing 0.714286, shear 0.269279 governing, bearing 0.428571', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the butt joint double strap
// ------------------------------------------------------------------
const mdNF4 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE BUTT JOINT — DOUBLE STRAP, TWO SHEAR PLANES', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 258, '#f1f4f0'))
  // main plates
  g.push(mdNRect(80, 130, 240, 55, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(480, 130, 240, 55, '#dfe7df', c782.sep, 1.6))
  // straps
  g.push(mdNRect(300, 96, 200, 30, '#e0dbe8', c782.sep, 1.6))
  g.push(mdNRect(300, 190, 200, 30, '#e0dbe8', c782.sep, 1.6))
  // rivets through all
  for (const cx of [350, 450]) {
    g.push(mdNLine(cx, 86, cx, 230, c782.teal, 5, ''))
    g.push(mdNCirc(cx, 130, 11, '#c9d6c9', c782.teal, 1.8))
    g.push(mdNCirc(cx, 190, 11, '#c9d6c9', c782.teal, 1.8))
  }
  // shear planes
  g.push(mdNLine(400, 130, 430, 130, c782.red, 2.6, '5 3'))
  g.push(mdNLine(400, 190, 430, 190, c782.red, 2.6, '5 3'))
  g.push(mdNHalo(452, 134, 'plane 1', 10, c782.red, 'start'))
  g.push(mdNHalo(452, 194, 'plane 2', 10, c782.red, 'start'))
  g.push(mdNArrow(52, 158, 78, 158, c782.red, 3))
  g.push(mdNArrow(748, 158, 722, 158, c782.red, 3))
  g.push(mdNTxt(450, 262, 'same rivet d = 16: shear capacity doubles to 11,520*pi = 36,191.147369 N', 11, c782.mid))
  g.push(mdNHalo(450, 288, 'AND THE GOVERNING MODE FLIPS TO BEARING — 3/7 = 0.428571', 11.5, c782.amber))
  return mdNSvg(900, 302, 'The butt joint with double straps showing two shear planes through each rivet and the governing mode flipping to bearing', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the mode-flip walk
// ------------------------------------------------------------------
const mdNF5 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE MODE FLIP — STRENGTHEN ONE MODE, ANOTHER BECOMES THE WEAKEST', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 260, '#f1f4f0'))
  // lap census
  g.push(mdNTxt(240, 62, 'LAP (single shear)', 11.5, c782.tealInk))
  g.push(mdNRect(120, 76, 0.714286 * 140, 30, '#d8e5d8', c782.sep, 1.5))
  g.push(mdNRect(120, 112, 0.269279 * 140, 30, '#e7ddd0', c782.red, 2.2))
  g.push(mdNRect(120, 148, 0.428571 * 140, 30, '#e0dbe8', c782.sep, 1.5))
  g.push(mdNHalo(270, 128, '0.269279 governs', 10.5, c782.red, 'start'))
  // butt census
  g.push(mdNTxt(640, 62, 'BUTT (double shear)', 11.5, c782.tealInk))
  g.push(mdNRect(520, 76, 0.714286 * 140, 30, '#d8e5d8', c782.sep, 1.5))
  g.push(mdNRect(520, 112, 0.538559 * 140, 30, '#d8e5d8', c782.sep, 1.5))
  g.push(mdNRect(520, 148, 0.428571 * 140, 30, '#e0dbe8', c782.red, 2.2))
  g.push(mdNHalo(670, 164, '0.428571 governs — the flip', 10.5, c782.red, 'start'))
  // arrow between
  g.push(mdNArrow(430, 120, 500, 120, c782.amber, 3))
  g.push(mdNHalo(464, 106, 'double the shear', 10.5, c782.amber))
  g.push(mdNTxt(450, 218, 'tearing never moved (5/7), bearing never moved (3/7) — yet the verdict changed', 11, c782.mid))
  g.push(mdNTxt(450, 244, 'design is the art of the BALANCED census: buy capacity where the census is thin', 11, c782.tealInk))
  g.push(mdNTxt(450, 290, 'the honest close: our lap strip reports 27 percent — a real designer would re-balance before signing', 11, c782.mid))
  return mdNSvg(900, 304, 'The mode flip walk: lap census governed by shear at 0.269279, butt census governed by bearing at 0.428571', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the pitch strip repeating cell
// ------------------------------------------------------------------
const mdNF6 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE REPEATING CELL — WHY THE CENSUS TALKS IN PER-PITCH STRIPS', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 250, '#f1f4f0'))
  // long seam
  g.push(mdNRect(80, 90, 640, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(80, 170, 640, 50, '#e7ddd0', c782.sep, 1.6))
  for (let cx = 120; cx <= 680; cx += 56 * 3) {
    const x = Math.min(cx, 672)
    g.push(mdNCirc(x, 160, 14, '#c9d6c9', c782.teal, 2.2))
  }
  // highlight one cell
  g.push(mdNRect(302, 74, 148, 164, 'none', c782.amber, 2.4, 8))
  g.push(mdNHalo(376, 66, 'one cell = one pitch = one rivet', 11, c782.amber))
  g.push(mdNRect(316, 90, 120, 50, 'none', c782.teal, 1.8, 4))
  g.push(mdNHalo(376, 250, 'the solid line: the UNRIVETED strip p*t = 56*10 carries 67,200 N', 11, c782.tealInk))
  g.push(mdNTxt(450, 276, 'a whole seam is N cells in a row — design ONE cell honestly and the seam is designed', 11, c782.mid))
  return mdNSvg(900, 292, 'A long riveted seam with one highlighted pitch cell showing the repeating cell idea of riveted design', g.join(''))
}

export const lessonMd402: Lesson = {
  id: 'md-riveted-joints-efficiency',
  number: '4.2',
  title: 'Riveted Joints and Their Efficiency',
  concepts: ['rivet', 'lap joint', 'butt joint', 'pitch', 'tearing', 'single shear', 'double shear', 'bearing', 'efficiency', 'margin'],
  objectives: [
    'Meet the OLDEST fastener: the rivet never preloads anything — it is a soft filler pin whose whole census (tear, shear, crush) must be honest from the first bolt.',
    'Read the repeating cell: one pitch p = 56 mm of a t = 10 mm plate with one d = 16 mm rivet — design one cell honestly and the whole seam is designed.',
    'Price the solid strip and the three failure capacities on OUR register: solid 67,200 N EXACT, tearing 48,000 N EXACT (5/7), single shear 18,095.573685 N, bearing 28,800 N EXACT (3/7).',
    'Report the lap joint\u2019s efficiency honestly: the shear bar governs at 0.269279 — a 27 percent tax on the plate.',
    'Walk the butt joint\u2019s mode flip: double shear lifts the shear bar to 0.538559 EXACTLY twice, and the governing mode FLIPS to bearing (3/7 = 0.428571).',
    'Keep the shop rules honest: the 1.5*d margin (24 mm EXACT), the pitch levers, and the seal question (caulking named, not reproduced).',
  ],
  prerequisites: ['md-bolt-preloaded-spring'],
  sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-khurmi-rivets', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the soft pin ==================== */
    { kind: 'heading', text: 'A chain of paper loops' },
    { kind: 'para', text: 'Pull two pieces of paper together and try to make the join permanent. Staples work — until you learn their three ways to die. Pull hard enough and one of exactly three things happens: the paper RIPS between the staples, or a staple itself SNAPS, or a staple PUNCHES through the paper like a cookie cutter. Three ways to lose, and the join is exactly as strong as whichever loses first. Now replace paper with steel plate, staples with hot-driven rivets, and you have the oldest load-bearing joint in engineering — the joint that built boilers, bridges, ships and the Eiffel Tower, decades before anyone machined a reliable screw thread.' },
    { kind: 'para', text: 'The rivet\u2019s personality is the opposite of the bolt\u2019s, and the contrast is the lesson\u2019s engine. Last lesson\u2019s bolt was a PRELOADED spring: stretched on purpose, selling an invisible clamp, protecting its own fatigue life by arithmetic. The rivet does NONE of that. It is a soft metal pin slipped red-hot into aligned holes and hammered so its tail flattens into a second head — it fills the hole snugly, it squeezes the plates only by its cooling shrink, and it carries load the honest blunt way: by resisting shear across the seam. No preload, no joint diagram, no load factor C. Its whole story is a CENSUS: three ways to lose, three capacities, and the smallest of them is the truth.' },
    { kind: 'para', text: 'That census has a name of its own — EFFICIENCY — and it is the lesson\u2019s headline number. Efficiency asks: the riveted strip carries X newtons; the SAME strip of unriveted plate would carry Y; how much of the plate\u2019s own strength did the joint keep? A riveted seam is a tax on the plate: every hole removes metal, every rivet adds a shear plane and a bearing patch, and the efficiency reports the bill as a single fraction. Our lap joint will report 0.269279 — twenty-seven percent — and by the end of the lesson you will know exactly which failure mode set that number, why the butt joint\u2019s number is different, and what a designer does about it.' },
    { kind: 'callout', tone: 'definition', title: 'Riveted joint efficiency', text: 'The efficiency of a riveted joint is the ratio of its weakest failure capacity to the strength of the solid (un-riveted) strip it interrupts: eta = min(tearing, shear, bearing) / (p*t*sigma_t). The three capacities: TEARING of the plate along the row of holes, SHEAR of the rivets across the seam plane, and BEARING (crushing) of the plate against the rivet shank. In five-year-old words: a chain of paper loops is only as strong as its weakest loop — and efficiency is the weakest loop\u2019s strength told as a fraction of the uncut paper.' },
    { kind: 'terms', items: [
      { term: 'rivet', def: 'a soft metal fastener with a pre-formed head, set hot and hammered into a second head — the removable-bolt\u2019s permanent blunt ancestor.' },
      { term: 'pitch (p)', def: 'center-to-center distance between rivets in a row — the repeating length of the seam\u2019s cell.' },
      { term: 'margin (m)', def: 'the edge distance from the last rivet\u2019s center to the plate edge — the 1.5*d shop rule keeps the edge from shearing off.' },
      { term: 'lap joint', def: 'the plates overlap and one rivet shears on ONE plane — the simplest form, and the one whose census teaches shear.' },
      { term: 'butt joint (double strap)', def: 'the plates butt and straps bridge them — each rivet shears on TWO planes, doubling the shear capacity.' },
      { term: 'tearing', def: 'plate failure along the row: the metal between holes rips in tension — capacity (p−d)*t*sigma_t per pitch.' },
      { term: 'single shear', def: 'one shearing plane through the rivet at the seam — capacity (pi/4)*d²*tau per rivet.' },
      { term: 'double shear', def: 'two shearing planes (butt with straps) — capacity exactly twice the single-shear value.' },
      { term: 'bearing', def: 'the local crushing of plate against shank — capacity d*t*sigma_b per pitch; the hole stretches oval.' },
      { term: 'efficiency (eta)', def: 'weakest capacity over solid-strip strength — the joint\u2019s tax rate on the plate, reported as one honest fraction.' },
    ] },
    /* ==================== section 2: the repeating cell ==================== */
    { kind: 'heading', text: 'The repeating cell: design one pitch, design the seam' },
    { kind: 'para', text: 'A riveted seam runs for meters — a boiler drum\u2019s circumference, a ship\u2019s hull plate, a bridge girder\u2019s flange. Nobody prices the whole seam at once, and nobody needs to. The seam is a REPEATING CELL stamped over and over: one pitch of length p, one rivet of diameter d, one strip of plate of thickness t. Every cell carries exactly the same pull (the membrane tension of the vessel divided by the number of cells), fails in exactly the same three ways, and reports exactly the same efficiency. Design ONE cell honestly — pick p, d, t so the three capacities are balanced — and the entire seam, however long, is designed. This is the same trick the maths shelf used on repeating decimals: find the unit, price the unit, multiply.' },
    { kind: 'para', text: 'OUR register declares the cell now, once, and every number below rides it. The plate: t = 10 mm thick, allowable tension sigma_t = 120 MPa (our shop\u2019s honest value for the joint\u2019s steel — declared, not copied). The rivet: d = 16 mm driven, allowable shear tau = 90 MPa. The bearing pair: allowable sigma_b = 180 MPa. The pitch: p = 56 mm — one rivet per pitch, the simple chain-lap. And the margin rule: the edge distance m = 1.5*d = 1.5*16 = 24 mm EXACT — too close to the edge and the plate shears a sliver off at the last rivet, a fourth way to lose that the margin rule buys out cheaply.' },
    { kind: 'figure', caption: 'The lap joint anatomy — pitch 56, rivet 16, margin 24: the repeating cell of every riveted seam', svg: mdNF1() },
    { kind: 'para', text: 'Now the solid strip, the denominator of the whole lesson: a 56 mm length of UNRIVETED 10 mm plate at 120 MPa carries p*t*sigma_t = 56*10*120 = 67,200 N EXACT. That is the strength the joint taxes. Hold the number — every capacity below reports against it, and the efficiency is literally a bar chart against this line. The riveted cell must survive the same 67,200 N pull through three different mechanisms, and each mechanism reports its own capacity: the smallest one sets what the cell truly carries.' },
    /* ==================== section 3: the census ==================== */
    { kind: 'heading', text: 'The census: three ways to lose, priced' },
    { kind: 'para', text: 'Mode one: TEARING of the plate between the holes. The holes remove metal, so between two rivets only a (p − d) width of plate carries tension: P_tear = (p − d)*t*sigma_t = (56 − 16)*10*120 = 40*10*120 = 48,000 N EXACT. The efficiency: 48,000/67,200 = 5/7 = 0.714286. Read that fraction with pleasure — our pitch leaves a plate that keeps five sevenths of itself, a clean rational number, because tearing is the PLATE\u2019S own failure and the plate\u2019s arithmetic is simple multiplication. Notice the lever hiding inside the formula: efficiency against tearing improves with a WIDER pitch (more metal between holes) and worsens with bigger holes.' },
    { kind: 'derivation', title: 'Why tearing is priced per pitch — the per-cell trick, derived', statement: 'A long seam carries a uniform membrane pull; slicing it into pitch-length cells turns one big design into one honest cell, and the tearing line falls out of the slice.', steps: [
      { label: 'the uniform seam', explanation: 'a boiler shell or hull plate under internal pressure carries the SAME membrane tension at every station along the seam — no cell is special, which is the license to design one and repeat it.' },
      { label: 'slice at the rivets', explanation: 'cut the seam mentally down the middle of each rivet row: each slice leaves a cell of length p containing one rivet and one share of the pull — the repeating cell of the whole census.' },
      { label: 'the net section', explanation: 'within the cell the tension can only pass through the metal BETWEEN the holes: width p minus one hole diameter d — the net area (p − d)*t.' },
      { label: 'the tear line', explanation: 'capacity = net area times the plate allowable: (p − d)*t*sigma_t — on our cell 40*10*120 = 48,000 N EXACT, the clean plate arithmetic.' },
      { label: 'the fraction', explanation: 'efficiency = 48,000/67,200 = 5/7 = 0.714286 — and because both lines scale linearly with t and sigma_t, the TEARING efficiency depends only on the pitch-to-hole ratio (p−d)/p: a pure geometry fraction.' },
      { label: 'the license edge', explanation: 'the trick holds while every cell is identical — staggered rows and chain patterns break the single-cell fiction and are priced per rupture path; the census habit survives, the one-line shortcut does not.' },
    ], result: 'tearing per pitch = (p − d)*t*sigma_t, with efficiency (p−d)/p of the plate line — the repeating-cell license, spent honestly.' },
    { kind: 'para', text: 'Mode two: SHEAR of the rivet. The pull across the seam tries to slice the rivet like a guillotine through soft cheese, on ONE plane in the lap joint: P_shear = (pi/4)*d²*tau = (pi/4)*256*90 = 5760*pi = 18,095.573685 N. The pi enters because the rivet\u2019s cross-section is a circle, and it never cancels — shear capacities live with pi forever. The efficiency: 18,095.573685/67,200 = 0.269279. That is the census\u2019s thin bar: one rivet of 16 mm per 56 mm pitch simply does not carry much before it slices. The lever: MORE rivets per pitch (a double-riveted seam) or thicker rivets — shear capacity grows with d² and with count.' },
    { kind: 'para', text: 'Mode three: BEARING — the honest plate-crush. The rivet presses against the hole\u2019s wall over a projected rectangle d by t, and the wall crushes: P_bear = d*t*sigma_b = 16*10*180 = 28,800 N EXACT. The efficiency: 28,800/67,200 = 3/7 = 0.428571. Bearing is not a crack or a slice — it is the hole stretching oval, the quiet deformation that shows up as elongated holes and leaking seams long before anything actually breaks. The lever: thicker plate (more crush area) or a bigger allowable — the same sigma_b that boilers respect.' },
    { kind: 'figure', caption: 'The three failure modes — tear between holes, shear at the seam plane, crush the hole oval', svg: mdNF2() },
    { kind: 'table', caption: 'The lap census on OUR cell — one row per mode, one governing verdict', head: ['mode', 'capacity (N)', 'efficiency', 'the lever'], rows: [
      ['solid strip (denominator)', '67,200 EXACT', '1 by definition', 'the uncut plate\u2019s strength'],
      ['tearing between holes', '48,000 EXACT', '5/7 = 0.714286', 'wider pitch, smaller holes'],
      ['single shear of the rivet', '18,095.573685', '0.269279', 'more rivets, thicker rivets'],
      ['bearing of the wall', '28,800 EXACT', '3/7 = 0.428571', 'thicker plate, bigger allowable'],
      ['GOVERNING = shear', '18,095.573685', '0.269279', 'the weakest bar IS the joint'],
    ] },
    { kind: 'para', text: 'The census\u2019s verdict writes itself: the joint is only as strong as its weakest mode, and on our lap cell the SHEAR bar is thinnest. The lap joint\u2019s efficiency is therefore eta = 0.269279 — the cell carries 18,095.573685 N where the solid plate would carry 67,200 N, a 73 percent tax. Is that a bad number? It is an HONEST number, and it is the number our declared cell deserves: one 16 mm rivet per 56 mm of 10 mm plate is a shear-thin design, and the census says so without mercy. A real designer\u2019s next move is not to argue with the number but to rebalance the cell — and the butt joint shows what happens when you pull exactly one lever.' },
    { kind: 'figure', caption: 'The efficiency census bars — tearing 5/7, shear 0.269279 governing, bearing 3/7', svg: mdNF3() },
    /* ==================== section 4: the flip ==================== */
    { kind: 'heading', text: 'The butt joint and the mode flip' },
    { kind: 'para', text: 'The lap joint\u2019s hidden vice is not even in the census: the lap puts the load path OFF-CENTER — the two plates\u2019 lines of pull are separated by the joint\u2019s thickness, so the seam carries a quiet bending with its shear, and the plates lever against each other at the ends. The butt joint fixes the geometry: the plates stay in one plane, and straps (single on the inside for light work, double — one each side — for the honest census below) bridge the gap. The rivets now pass through plate-and-strap-and-plate, and the seam\u2019s shear plane splits in TWO: the rivet must be sliced at both the outer interfaces to fail. Same rivet, same d = 16, same tau = 90 — but the capacity doubles.' },
    { kind: 'para', text: 'The arithmetic is one line and one delight: P_shear(double) = 2*(pi/4)*d²*tau = 11,520*pi = 36,191.147369 N, and the shear efficiency doubles with it: 36,191.147369/67,200 = 0.538559 — EXACTLY twice the lap\u2019s 0.269279, because doubling a capacity doubles its fraction. Now watch the census re-rank itself, because this is the lesson\u2019s signature move. Tearing never moved: still 48,000 EXACT, still 5/7 = 0.714286. Bearing never moved: still 28,800 EXACT, still 3/7 = 0.428571. But shear jumped from LAST place to FIRST-and-a-half — and the weakest bar is now BEARING. The butt joint\u2019s efficiency is eta = 3/7 = 0.428571, set by a mode nobody touched.' },
    { kind: 'figure', caption: 'The butt joint — double straps, two shear planes per rivet, and the governing mode flipped to bearing', svg: mdNF4() },
    { kind: 'callout', tone: 'theorem', title: 'The mode-flip law', text: 'Strengthen one mode of a riveted census and ANOTHER mode becomes the governing one. On our cell: double shear lifts the shear bar from 0.269279 to 0.538559 (EXACTLY 2x) and the governing mode flips from shear to bearing — the butt joint\u2019s eta = 3/7 = 0.428571 is set by the untouched bar. Efficiency is decided by the MINIMUM of the census, so design is the art of BALANCING the census, not maximizing any single mode. In five-year-old words: if you fix the weakest link in a chain, the second-weakest becomes the weakest — keep fixing and checking, or the chain breaks somewhere new and surprising.' },
    { kind: 'para', text: 'The design moral deserves its own paragraph, because it generalizes far past rivets. The census is a MINIMUM of three mechanisms, so the best cell is the BALANCED cell: pitch, rivet size and count chosen so the three bars stand at nearly equal heights — no capacity wasted far above the governing one, no mode left embarrassingly thin. Our teaching cell is deliberately unbalanced (shear-thin at 0.269279 in the lap; bearing-thin at 0.428571 in the butt) so you can SEE the census move; a production cell would walk the levers — widen or narrow the pitch, add a second rivet per pitch, thicken the plate or the straps — until the bars stand level, and then the efficiency is as high as THAT geometry allows. The census is not a test you pass; it is a balance you tune.' },
    { kind: 'figure', caption: 'The mode-flip walk — the same two untouched bars, a doubled third, and a new verdict', svg: mdNF5() },
    { kind: 'example', title: 'The double-riveted lap — the rebalance lever, walked once', steps: [
      'The verdict from the single-riveted lap is eta = 0.269279, governed by shear — the thin bar every rebalance must target.',
      'Lever one, the cheapest: a SECOND rivet per pitch (the double-riveted lap). Shear capacity doubles: 2*5760*pi = 36,191.147369 N.',
      'Re-price the denominator honestly: the pitch is unchanged at 56 mm, so the solid strip stays 67,200 N EXACT — shear rises to 0.538559.',
      'Re-rank the census: tearing 0.714286, shear 0.538559, bearing 0.428571 — bearing now governs; the joint climbs from 0.269279 to 0.428571.',
      'Read the cost side too: the second rivet doubles the bearing patches (2*28,800 = 57,600 against the same denominator — 0.857143, not governing) and tightens the spacing rules.',
      'So the honest summary: one lever moved the tax rate from 73 percent to 57 percent — and the NEXT lever would target bearing (thicker plate), never shear again.',
      'The law of the walk: rebalance aims at the GOVERNING bar, and the census is re-run from scratch after every move — the minimum is a moving target.',
    ] },
    /* ==================== section 5: honesty ==================== */
    { kind: 'heading', text: 'The honesty section: what the census leaves out' },
    { kind: 'para', text: 'The three-mode census is the classical treatment and it is honest — but three honest omissions belong in every engineer\u2019s pocket. First: the census prices a CLEAN strip; real boiler plates lap-seam in patterns (chain, zig-zag, multiple rows) where the pitch you walk past a rivet is not the pitch that governs across a staggered row — the per-row census generalizes, the discipline (price every plausible rupture path) does not change. Second: the rivet\u2019s cooling shrink actually clamps the plates a little — real riveted seams gain friction grip the census politely ignores, which is why riveted seams long outperformed their paper census. Third: the SEAL question — a riveted boiler leaks; the industry\u2019s answer was caulking (hammering the seam edges together) and later seal welding, a practice whose physics the census does not price at all. Name all three; price none of them here; respect that the classical efficiency is a lower bound on an old, clever art.' },
    { kind: 'para', text: 'One honest word about the making, too, because the shop built these joints, because the making is half the art. A rivet arrives as a simple cylinder with one head formed; the setter heats it cherry-red, slips it through aligned holes, and hammers or presses the tail into a second head while the metal is soft. The driving spreads the shank to FILL the hole — the fit is tight by making, not by machining — and as the hot metal cools it shrinks a few thousandths, gripping the plates lightly together. That shrink-grip is the rivet’s only hint of preload, and it is far too small and too uncertain to price: the census treats the rivet as a pure shear pin, which is the honest lower bound and the reason the census has survived a century of real boilers.' },
    { kind: 'para', text: 'The inspection eye finishes the section, because riveted structures still stand — bridges, tanks, the odd boiler survivor — and their exam question is always the census read backwards. Start at the SEAM: rust weeping from a joint is a seal failure, and the seal question rides outside the census. Move to the HOLES: elongated (oval) holes are bearing speaking — the wall has crushed toward its 0.428571 bar. Then the RIVET HEADS: missing or cracked heads unload individual pins and shift the census to their neighbors. Then the PLATE between holes: a hairline tear along a row is tearing arriving at its 5/7 bar. The census’s three rows are also the inspection’s three stations — the same arithmetic, read from the metal’s end instead of the drawing’s.' },
    { kind: 'para', text: 'The margin rule closes the honesty section with its small, practical wisdom: m = 1.5*d = 24 mm EXACT. Too small a margin and the last rivet\u2019s bearing patch tears a sliver off the plate edge — a fourth failure the census above does not list because the rule exists to prevent it. Too large a margin and the plate tip flaps unloaded, wasting metal. The 1.5*d line is the shop\u2019s compromise, carried by every riveted drawing since the boiler age, and it costs one multiplication. Practical rules like this are the census\u2019s quiet siblings: not derived in the lesson, but load-bearing in every real design review.' },
    { kind: 'figure', caption: 'The repeating cell along the seam — design one pitch honestly and the whole seam is designed', svg: mdNF6() },
    { kind: 'list', items: [
      'Declare the cell once: t = 10, p = 56, d = 16, with allowables 120/90/180 — every capacity and every efficiency rides these six numbers.',
      'Price the denominator first: solid strip 67,200 N EXACT — every capacity reports against it.',
      'Run the census in order: tearing 48,000 EXACT (5/7), single shear 18,095.573685 (0.269279), bearing 28,800 EXACT (3/7).',
      'Report the minimum: the lap\u2019s eta = 0.269279, governed by shear — the honest 27 percent tax.',
      'Double the shear honestly: the butt\u2019s two planes give 36,191.147369 (0.538559, EXACTLY 2x) — and watch the verdict flip to bearing, 3/7 = 0.428571.',
      'Rebalance, do not argue: the census is a minimum — walk the pitch, count and thickness levers until the bars stand level.',
      'Respect the margin: 1.5*d = 24 mm EXACT keeps the edge from inventing a fourth way to lose.',
      'Name the omissions: staggered rows, shrink grip, and the seal question ride outside the classical census — lower bound, old art.',
    ] },
    { kind: 'example', title: 'The pitch chosen backwards — a target efficiency, walked to a pitch', steps: [
      'The demand arrives in design language: this seam must keep at least 35 percent of the plate against TEARING — eta_tear >= 0.35.',
      'Recall the derived geometry fraction: eta_tear = (p − d)/p — thickness and allowable cancel, only geometry remains.',
      'Solve once symbolically: (p − 16)/p >= 0.35 gives p − 16 >= 0.35p, so 0.65p >= 16, and p >= 24.6 mm.',
      'Read the trap before trusting it: a pitch of 25 mm on a 16 mm rivet leaves only 9 mm of plate between holes — tearing passes while SHEAR collapses and the 24 mm margin rule fits no rivet row.',
      'So the honest design walks BOTH directions: eta_tear >= 0.35 sets a MINIMUM pitch of 24.6 mm, the census’s other bars set a practical band around it, and the spacing rules fence the window.',
      'On our declared cell (p = 56), eta_tear = 5/7 = 0.714286 — far above the demand; the binding bars are shear and bearing, exactly as the census reported.',
      'The example’s law: a target efficiency is a CONSTRAINT, not a design — the design is the balanced cell that satisfies every bar at once.',
    ] },
    { kind: 'para', text: 'One more honest sentence about the denominator, because the efficiency’s meaning lives there. The solid strip p*t*sigma_t prices the plate that NEVER EXISTED — a seam without holes is not a real alternative, since the plates must be joined somehow. So efficiency is not a statement that riveted design wastes 73 percent; it is a STATEMENT OF ACCOUNT: the holes and pins that make joining possible cost the plate a measured fraction of its strength, and the census reports the invoice. The engineer’s job is not to lament the fraction but to keep it as low as the joining method allows — and to know, when the drawing is signed, exactly which bar set the number.' },
    /* ==================== section 6: the close ==================== */
    { kind: 'heading', text: 'The close: the family so far' },
    { kind: 'para', text: 'Set the two joints side by side and the chapter\u2019s first half reads itself. The bolt (4.1) was a stretched spring selling invisible clamp — its census was a single diagram (who carries P) and its discipline was a window between floor and cliff. The rivet (4.2) is a blunt pin selling nothing invisible — its census is three honest capacities and its discipline is BALANCE: the weakest mode governs, the designer tunes the cell until no mode shames the others. The bolt\u2019s arithmetic protected ITSELF (the amplitude law); the rivet\u2019s arithmetic protects the PLATE (the efficiency tax). Removable versus permanent; spring versus pin; one diagram versus a census.' },
    { kind: 'para', text: 'And the next lesson completes the family\u2019s third answer to the same question. The weld does not fasten two parts at all — it MELTS them into one, so there is no fastener to shear and no hole to tear: the joint IS the parent metal, priced along a single skinny section called the throat. Where the rivet reported an efficiency (a tax on the plate), the weld reports a CAPACITY per millimetre of bead (a salary for the throat). Where the bolt lived between two fences and the rivet balanced three bars, the weld lives on one line: t = 0.707*h. Bring the census habit with you — the eccentric weld group of 4.4 will need every bit of it — and meet the throat honestly.' },
    { kind: 'para', text: 'The last honest paragraph belongs to the pattern atlas, because the census\u2019s single-cell fiction is exactly that — a fiction real seams upgrade. Chain rows stack the rivets in line: every rupture path crosses the same number of holes, and the per-row census reads straight through. Zig-zag rows stagger the pins: a diagonal rupture path crosses holes from both rows but travels a longer metal distance, and the honest census prices EVERY plausible path, not just the straight one. Multiple-row seams add straps and more planes in the butt form, and the same min-of-the-census law ranks them all. The cell is where the lesson lives; the atlas is where the practice grew — and the two agree because the census, unlike the shortcut, never assumed the seam was simple.' },
    { kind: 'callout', tone: 'exam', title: 'The exam frame of the census', text: 'The examination asks this seat three ways, and the census answers all three. Asked for a CAPACITY: compute all three lines and quote the minimum (18,095.573685 N on our lap). Asked for an EFFICIENCY: divide that minimum by the solid strip (0.269279) and name the governing mode. Asked to DESIGN: choose pitch, rivet count and thickness so the bars balance — and show the re-run census proving no mode was left thin. The three-question frame is one discipline: the census is always computed whole, never assumed.' },
    { kind: 'para', text: 'And a closing caution worth its own line, since it is the seat\u2019s most common student slip: the pi in the shear line NEVER cancels against the plate lines — tearing and bearing are rectangles (width times thickness times allowable) while shear is a CIRCLE (pi over four times diameter squared times allowable). Mixing the shapes mixes the census: a rectangular rivet area against a circular one is the classic half-mark error the examiners wait for. Circle for the pin, rectangle for the plate — say it once more and keep it for the weld lesson, where the same discipline returns as throat versus leg.' },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 4.2', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three failure modes of a riveted joint and the one line each is priced with.',
          solution: [
            'Sol. The census has three rows, one formula each.',
            'Now, tearing of the plate between holes: (p − d)*t*sigma_t.',
            'So, shear of the rivets: (pi/4)*d²*tau — times the number of shear planes.',
            'Hence bearing of the wall: d*t*sigma_b; the joint\u2019s strength is the MINIMUM of the three.',
            '∴ Tear, shear, bear — three lines, one governing minimum.',
          ], answer: 'Tearing (p−d)*t*sigma_t; shear (pi/4)*d²*tau; bearing d*t*sigma_b — the minimum governs.' },
        { q: 'Define joint efficiency in one sentence and say what the denominator is on OUR cell.',
          solution: [
            'Sol. Efficiency asks how much of the plate\u2019s own strength the joint kept.',
            'Now, eta = weakest capacity / solid strip strength.',
            'So, the denominator is the UNRIVETED strip: p*t*sigma_t.',
            'Hence on our cell: 56*10*120 = 67,200 N EXACT — every capacity reports against this line.',
            '∴ eta = min(tear, shear, bear)/67,200 — the tax rate on the plate.',
          ], answer: 'eta = weakest capacity over solid strip p*t*sigma_t = 67,200 N EXACT on our cell.' },
        { q: 'OUR margin rule: compute m for d = 16 and say what failure the rule prevents.',
          solution: [
            'Sol. The shop rule is m = 1.5*d.',
            'Now, m = 1.5*16 = 24 mm EXACT.',
            'So, the last rivet\u2019s center sits 24 mm from the plate edge.',
            'Hence too little margin lets the edge tear a sliver off at the last rivet — a fourth failure the rule buys out; too much wastes metal.',
            '∴ m = 24 mm EXACT, guarding the edge.',
          ], answer: 'm = 1.5*16 = 24 mm EXACT — it prevents the plate edge shearing a sliver at the last rivet.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the solid strip on OUR cell (p = 56, t = 10, sigma_t = 120) and the tearing capacity; report both efficiencies of tearing.',
          solution: [
            'Sol. Denominator first: p*t*sigma_t = 56*10*120 = 67,200 N EXACT.',
            'Now, tearing: (p − d)*t*sigma_t = (56 − 16)*10*120 = 48,000 N EXACT.',
            'So, eta_tear = 48,000/67,200 = 5/7 = 0.714286.',
            'Hence the plate between holes keeps five sevenths of itself — tearing is the PLATE\u2019S arithmetic, clean and rational.',
            '∴ 67,200 EXACT and 48,000 EXACT; eta_tear = 0.714286.',
          ], answer: 'Solid 67,200 N EXACT; tearing 48,000 N EXACT; efficiency 5/7 = 0.714286.' },
        { q: 'Compute the single-shear capacity of the d = 16 rivet at tau = 90 MPa and the lap\u2019s governing efficiency.',
          solution: [
            'Sol. One shear plane: P = (pi/4)*d²*tau.',
            'Now, P = (pi/4)*256*90 = 5760*pi = 18,095.573685 N.',
            'So, eta_shear = 18,095.573685/67,200 = 0.269279 — the thinnest bar.',
            'Hence the lap\u2019s governing efficiency is 0.269279: one rivet per 56 mm pitch is shear-thin, and the census says so.',
            '∴ 18,095.573685 N; the lap reports eta = 0.269279 governed by shear.',
          ], answer: 'Single shear 5760*pi = 18,095.573685 N; lap efficiency eta = 0.269279, governed by shear.' },
        { q: 'Compute the bearing capacity and its efficiency on OUR cell, and describe what bearing failure looks like on the plate.',
          solution: [
            'Sol. The projected crush area is d by t: P_bear = d*t*sigma_b.',
            'Now, P_bear = 16*10*180 = 28,800 N EXACT; eta_bear = 28,800/67,200 = 3/7 = 0.428571.',
            'So, bearing is not a crack or a slice — the hole wall crushes.',
            'Hence the visible symptom: the round hole stretches OVAL, the quiet deformation that shows as elongated holes and weeping seams long before a fracture.',
            '∴ 28,800 N EXACT, eta = 0.428571; the failure is the oval, not the break.',
          ], answer: 'Bearing 28,800 N EXACT (eta 3/7 = 0.428571) — the failure is the hole stretching oval.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The butt joint (double strap) doubles the shear planes. Compute the new shear capacity and efficiency, and state EXACTLY how they relate to the lap\u2019s.',
          solution: [
            'Sol. Two planes: P = 2*(pi/4)*d²*tau = 11,520*pi.',
            'Now, P = 11,520*pi = 36,191.147369 N.',
            'So, eta_shear = 36,191.147369/67,200 = 0.538559.',
            'Hence 0.538559 is EXACTLY twice 0.269279 — doubling a capacity doubles its fraction against the same denominator.',
            '∴ 36,191.147369 N at eta = 0.538559 = 2x the lap\u2019s shear bar.',
          ], answer: 'Double shear 11,520*pi = 36,191.147369 N; eta = 0.538559 — EXACTLY 2x the lap value.', figures: [{ caption: 'the read drawn: one shear plane on the lap against two on the butt — the bar doubles with the planes (18,095.573685 to 36,191.147369 N), eta 0.269279 to 0.538559, EXACTLY 2x', svg: mdNS1() }] },
        { q: 'After the doubling, which mode governs the BUTT joint, and what is its efficiency? Name the law this demonstrates.',
          solution: [
            'Sol. Re-rank the census: tearing 5/7 = 0.714286; shear 0.538559; bearing 3/7 = 0.428571.',
            'Now, the smallest is bearing — untouched by the doubling.',
            'So, the butt\u2019s efficiency is eta = 3/7 = 0.428571, set by the bar nobody moved.',
            'Hence the MODE-FLIP law: strengthen one mode and another becomes governing — efficiency is a minimum, so design balances the census.',
            '∴ Bearing governs at 0.428571 — the mode flip.',
          ], answer: 'Bearing governs: eta = 3/7 = 0.428571 — the mode-flip law: the minimum re-ranks when one bar is strengthened.', figures: [{ caption: 'the checkout drawn: the same census re-ranked — on the lap shear governs (0.269279), on the butt bearing governs (0.428571); strengthen one mode and another speaks', svg: mdNS2() }] },
        { q: 'A designer widens the pitch from 56 to 64 on the same cell. Walk tearing\u2019s capacity and efficiency, and name the mode that must be re-checked next.',
          solution: [
            'Sol. Tearing: (64 − 16)*10*120 = 48*1200 = 57,600 N.',
            'Now, the denominator grew too: 64*10*120 = 76,800 N.',
            'So, eta_tear = 57,600/76,800 = 3/4 = 0.75 — tearing improved.',
            'Hence the shear bar did NOT grow: 18,095.573685/76,800 = 0.235615 — shear is now even thinner.',
            '∴ Tearing rose to 0.75; the next re-check is shear — widening pitch taxes the pin.',
          ], answer: 'Tearing 57,600 N, eta 0.75; shear falls to 0.235615 — widen pitch and the shear bar governs harder.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Balance the census on paper: what single change lifts OUR lap\u2019s shear bar to match bearing (0.428571), and what does the joint then govern on?',
          solution: [
            'Sol. The shear bar needs to reach 28,800/67,200 = 0.428571 of the unchanged denominator.',
            'Now, shear capacity must rise from 18,095.573685 to 28,800 N — a factor 28,800/18,095.573685.',
            'So, the clean lever is a second rivet per pitch (double-riveted lap): shear capacity doubles to 36,191.147369, eta 0.538559.',
            'Hence the census re-ranks: bearing 0.428571 governs — the same flip the butt joint showed, bought with one extra rivet per cell.',
            '∴ Add the second rivet: shear 0.538559, bearing 0.428571 governs — balanced-by-flip, the census\u2019s honest trade.',
          ], answer: 'A second rivet per pitch doubles shear to 36,191.147369 N (eta 0.538559); bearing then governs at 3/7 = 0.428571.' },
        { q: 'Explain why the lap joint carries a hidden bending the butt joint avoids, and why the census never prices it.',
          solution: [
            'Sol. In the lap, the two plates\u2019 pull lines are separated by the joint thickness — the load path is off-center.',
            'Now, an off-center pull on a seam adds a moment: the plates lever against each other near the joint ends.',
            'So, the seam carries bending PLUS shear; the rivets see a slightly skewed, not purely planar, load.',
            'Hence the classical census prices the planar shear honestly and leaves the secondary bending to geometry fixes (butt joints, straps, staggering) — the reason heavy seams are butted, not lapped.',
            '∴ The lap\u2019s eccentric pull path adds quiet bending; the butt\u2019s in-plane geometry removes it.',
          ], answer: 'The lap\u2019s off-center load path adds a moment at the seam; the butt\u2019s in-plane straps remove it — why heavy seams are butted.' },
        { q: 'Explain, via the census, why a designer would RARELY report the average of the three efficiencies as the joint\u2019s number.',
          solution: [
            'Sol. The joint fails at the FIRST mode to reach its limit — the minimum, not the mean.',
            'Now, an average of 5/7, 0.269279 and 3/7 lands near 0.47 — a number no mode can honor.',
            'So, quoting the average would promise capacity the shear plane cannot deliver.',
            'Hence efficiency is defined as the minimum over the solid strip: honest, conservative, and mode-named.',
            '\u2234 The average is not conservative — it is a fiction; the minimum is the design.',
          ], answer: 'The joint fails at the weakest mode: efficiency is the MINIMUM over the solid strip — the average promises capacity no mode delivers.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A boiler seam must carry 40 kN per pitch cell. Check OUR butt cell (eta 0.428571 of 67,200 EXACT) and, if short, propose the honest smallest fix.',
          solution: [
            'Sol. The butt cell\u2019s governing capacity: 0.428571*67,200 = 28,800 N EXACT (bearing governs).',
            'Now, 28,800 < 40,000 — the cell is short by 11,200 N.',
            'So, the fix must lift the BEARING bar (the governing one): thicken the plate (t up) or raise sigma_b — plate thickness multiplies both bearing AND the denominator.',
            'Hence the honest smallest fix on our cell: add a second rivet per pitch — shear doubles to 0.538559*67,200 = 36,191.147369, still short; so the real fix is t = 14 mm: solid 14*56*120 = 94,080, bearing 16*14*180 = 40,320 EXACT >= 40,000 PASS.',
            '∴ The cell fails at 28,800; the honest fix is plate thickness — bearing governs, so feed the bearing bar.',
          ], answer: 'Butt cell carries 28,800 EXACT < 40,000 — governing is bearing, so thicken the plate (t = 14 gives bearing 40,320 EXACT).', figures: [{ caption: 'the read drawn: one shear plane on the lap against two on the butt — the bar doubles with the planes (18,095.573685 to 36,191.147369 N), eta 0.269279 to 0.538559, EXACTLY 2x', svg: mdNS1() }] },
        { q: 'Write the inspection note: a 90-year-old riveted tank reports elongated (oval) holes at a seam row. Diagnose by the census and rank the follow-ups.',
          solution: [
            'Sol. Oval holes are the BEARING symptom — the wall crushes before anything breaks.',
            'Now, bearing elongation means the row has run near its 0.428571 bar (on our register) under real loads above the design fraction.',
            'So, the follow-ups rank: (1) re-price the census with today\u2019s loads — which bar governs now; (2) inspect for the flip — did corrosion thin the plate and drop bearing further; (3) check the margins and the seal — oval holes weep.',
            'Hence the diagnosis is never "rivets are bad": the census names the governing bar and the corrosion history names why it slipped.',
            '∴ Oval holes = bearing speaking; re-run the census before touching steel.',
          ], answer: 'Oval holes are bearing failure: re-price the census under today\u2019s loads, check corrosion-thinned plate, then the seal.', figures: [{ caption: 'the checkout drawn: the same census re-ranked — on the lap shear governs (0.269279), on the butt bearing governs (0.428571); strengthen one mode and another speaks', svg: mdNS2() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the chapter\u2019s first half in four sentences: the spring, the pin, the census, the balance.',
          solution: [
            'Sol. The spring: 4.1\u2019s bolt sells invisible clamp, priced by the joint diagram — C = 0.2 on our register, the amplitude divided by 1/C.',
            'Now, the pin: 4.2\u2019s rivet sells nothing invisible — it is a blunt shear pin with no preload and no diagram.',
            'So, the census: tear 5/7, shear 0.269279, bear 3/7 on our lap cell — the minimum (shear) IS the joint, eta = 0.269279.',
            'Hence the balance: double the shear and the verdict flips to bearing (3/7) — design is tuning the census\u2019s bars level, never maximizing one.',
            '∴ Spring, pin, census, balance — the removable joint and the permanent pin, one chapter\u2019s two honest answers.',
          ], answer: 'The bolt\u2019s diagram and the rivet\u2019s census: C-split versus min-of-three; the flip teaches balance — the first half of joints in four sentences.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 4.2', items: [
      { q: 'A riveted joint\u2019s strength is decided by…',
        options: ['the average of the three failure capacities', 'the largest of the three capacities', 'the smallest of the three capacities', 'the rivet\u2019s tensile strength', 'the plate\u2019s yield strength alone'],
        answer: 4,
        explain: 'The census is a MINIMUM: tear, shear and bear are three parallel ways to lose, and the joint fails at whichever capacity is smallest. Efficiency reports that minimum against the solid strip — never an average, never a maximum.' },
      { q: 'On OUR lap cell (p 56, t 10, d 16, allowables 120/90/180), the governing mode and efficiency are…',
        options: ['tearing at 0.714286', 'shear at 0.269279', 'bearing at 0.428571', 'shear at 0.538559', 'tearing at 0.269279'],
        answer: 1,
        explain: 'The three bars: tearing 48,000/67,200 = 5/7 = 0.714286; single shear 18,095.573685/67,200 = 0.269279; bearing 28,800/67,200 = 3/7 = 0.428571. The minimum is shear — one rivet per pitch is shear-thin, and the lap reports 0.269279.' },
      { q: 'Switching the lap to a butt joint with double straps does what to the census?',
        options: ['doubles every capacity', 'doubles tearing only', 'changes nothing — the rivet is the same', 'halves the solid strip', 'doubles shear exactly and flips the governing mode to bearing'],
        answer: 4,
        explain: 'Double shear lifts the shear bar to 36,191.147369/67,200 = 0.538559 — EXACTLY twice 0.269279. Tearing and bearing never move, so the weakest bar is now bearing (3/7 = 0.428571): the mode-flip law — strengthen one mode, another governs.' },
      { q: 'The margin rule m = 1.5*d exists to prevent…',
        options: ['the rivet shearing twice', 'the pitch growing too wide', 'the plate edge tearing a sliver at the last rivet', 'the seam leaking', 'the head cracking'],
        answer: 2,
        explain: 'm = 1.5*16 = 24 mm EXACT keeps the last rivet\u2019s bearing patch clear of the plate edge. Too little margin and the edge shears a sliver — a fourth failure mode the rule buys out cheaply; the census never has to list it.' },
      { q: 'A designer reports "our lap efficiency is 73 percent." The census\u2019s honest reading is…',
        options: ['correct — efficiency is the tax the joint pays', 'impossible — efficiency cannot exceed 50 percent', 'the plate is overloaded', 'the efficiency is 27 percent — 73 is the LOSS, not the efficiency', 'the rivets are double-shear'],
        answer: 3,
        explain: 'Our lap reports eta = 0.269279 — the joint KEEPS 27 percent of the plate\u2019s strength and TAXES 73 percent. The designer quoted the tax as the efficiency: the denominator is the solid strip, and the fraction kept is the min of the census.' },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdNS1(): string {
  const g: string[] = []
  g.push(mdNTxt(430, 20, 'DOUBLE SHEAR — ONE RIVET, TWO PLANES, TWICE THE BAR', 11.5, c782.ink))
  g.push(mdNPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdNLine(200, 60, 200, 200, c782.teal, 7, ''))
  g.push(mdNLine(170, 110, 230, 110, c782.red, 2.6, '6 4'))
  g.push(mdNLine(170, 160, 230, 160, c782.red, 2.6, '6 4'))
  g.push(mdNHalo(240, 114, 'plane 1', 11, c782.red, 'start'))
  g.push(mdNHalo(240, 164, 'plane 2', 11, c782.red, 'start'))
  g.push(mdNPill(560, 90, 'lap: 5760*pi = 18,095.573685', 11))
  g.push(mdNPill(560, 140, 'butt: 11520*pi = 36,191.147369', 11))
  g.push(mdNHalo(560, 178, 'the fraction doubles with the capacity', 10.5, c782.tealInk))
  g.push(mdNTxt(430, 232, 'same denominator 67,200 — eta 0.269279 to 0.538559, EXACTLY 2x', 10.5, c782.mid))
  return mdNSvg(860, 248, 'Solution figure: one rivet with two shear planes and the doubled capacity pills', g.join(''))
}
function mdNS2(): string {
  const g: string[] = []
  g.push(mdNTxt(430, 20, 'THE MODE FLIP — RE-RANKING THE CENSUS', 11.5, c782.ink))
  g.push(mdNPlate(30, 34, 800, 210, '#f1f4f0'))
  // lap ranking
  g.push(mdNTxt(150, 56, 'LAP', 11, c782.tealInk))
  g.push(mdNRect(60, 66, 100, 22, '#d8e5d8', c782.sep, 1.4))
  g.push(mdNRect(60, 94, 38, 22, '#e7ddd0', c782.red, 2.2))
  g.push(mdNRect(60, 122, 60, 22, '#e0dbe8', c782.sep, 1.4))
  g.push(mdNHalo(104, 110, 'shear governs', 10, c782.red, 'start'))
  // butt ranking
  g.push(mdNTxt(640, 56, 'BUTT', 11, c782.tealInk))
  g.push(mdNRect(560, 66, 100, 22, '#d8e5d8', c782.sep, 1.4))
  g.push(mdNRect(560, 94, 75, 22, '#d8e5d8', c782.sep, 1.4))
  g.push(mdNRect(560, 122, 60, 22, '#e0dbe8', c782.red, 2.2))
  g.push(mdNHalo(604, 138, 'bearing governs', 10, c782.red, 'start'))
  g.push(mdNArrow(240, 110, 520, 110, c782.amber, 3))
  g.push(mdNHalo(380, 100, 'double the shear', 11, c782.amber))
  g.push(mdNTxt(430, 232, 'the minimum decides — the flip is the lesson: balance the bars, do not worship one', 10.5, c782.mid))
  return mdNSvg(860, 248, 'Solution figure: the lap census governed by shear re-ranked to the butt census governed by bearing', g.join(''))
}

export default lessonMd402
