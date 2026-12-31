import type { Block, Lesson } from '../../../types'

// seat 4.3 (md403), ENG RUN 57 — machine-design ch.4, lesson 'Fillet and Butt Welds Priced'.
// Orchestrator direct-write on the banked spec (spec-md403.md) after the swarm wave died empty
// (the degraded-gateway law, eleventh cycle — the direct-write fallback behind every seat, per
// the RUN 50-56 precedent). Born ELI5 (amendment 17); the Cengage staircase stays (Sol. inline,
// Now,/So,/Hence, ∴ terminal, no step numbers).
// REGISTER M19 (the welds priced by the throat, all OUR declared numbers):
//   h 8 mm leg -> throat t = 0.707*h = 5.656 mm EXACT (the shop pricing line); true throat
//   h/sqrt(2) = 5.656854 mm (the honesty line — 0.707 rounds DOWN, the margin keeps it).
//   allowables declared: weld shear tau_w 96 MPa, weld tension sigma_w 120 MPa.
//   single fillet t*L*tau = 5.656*100*96 = 54297.6 N EXACT; lap pair 2*t*L*tau = 108595.2 N
//   EXACT; true-throat pair = 108611.601590 N (the gap < 0.02 percent); transverse pair
//   2*t*L*sigma = 135744 N EXACT; butt 12*100*120 = 144000 N EXACT (full thickness);
//   length walk at P 96000: total 176.803395 mm, per side 88.401697 mm.
// The real-book map: Shigley ch.9 — 9.2 Butt and Fillet Welds, 9.3-9.5 the weld stress and
//   strength register (section TITLES only, no numbers reproduced); the throat band
//   (t = 0.707*leg for equal-leg 90-degree fillets) via SOURCE_LOG eng-md-ch4-weld-web.
// All numbers ride scripts/pin_check_md4.py (81/81 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdO — palette c792, font f792 (seat 4.3 only)
// ------------------------------------------------------------------
const c792 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e3e7e2', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f792 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdOSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdOTxt = (x: number, y: number, s: string, size = 13, color = c792.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f792 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdOLine = (x1: number, y1: number, x2: number, y2: number, color = c792.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdOCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c792.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdODot = (x: number, y: number, color = c792.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdOArrow = (x1: number, y1: number, x2: number, y2: number, color = c792.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdOLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdOHalo = (x: number, y: number, s: string, size = 13, color = c792.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f792 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdOPoly = (pts: [number, number][], color = c792.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdORect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c792.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdOPill = (cx: number, cy: number, s: string, size = 11.5, color = c792.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef2ee" stroke="' + c792.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f792 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdOBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef2ee" stroke="' + c792.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f792 + '" font-size="11" fill="' + c792.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdOPlate = (x: number, y: number, w: number, h: number, fill = c792.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c792.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the fillet cross-section with the throat line
// ------------------------------------------------------------------
const mdOF1 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE FILLET\u2019S CROSS-SECTION — THE THROAT IS THE ONLY PASSPORT', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 252, '#f1f4f0'))
  // plate edges
  g.push(mdORect(140, 120, 300, 44, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(440, 120, 300, 44, '#e7ddd0', c792.sep, 1.8))
  // the weld bead triangle bridging the corner
  g.push(mdOPoly([[420, 120], [420, 90], [456, 120]], '#c9d6c9', 2.4, '#dcead9'))
  g.push(mdOLine(420, 90, 456, 120, c792.amber, 2.4))
  // leg dimension
  g.push(mdOArrow(404, 120, 404, 92, c792.teal, 1.8))
  g.push(mdOHalo(396, 100, 'h = 8', 11, c792.tealInk, 'end'))
  g.push(mdOArrow(470, 112, 444, 92, c792.teal, 1.8))
  g.push(mdOHalo(486, 100, 'leg h = 8', 11, c792.tealInk, 'start'))
  // throat line (perpendicular, shortest)
  g.push(mdOLine(429, 97, 447, 113, c792.red, 3))
  g.push(mdOHalo(470, 138, 'throat t = 0.707*h = 5.656 mm EXACT', 11, c792.red, 'start'))
  g.push(mdOHalo(470, 156, 'the shortest cut through the bead — the plane that shears first', 11, c792.ink, 'start'))
  g.push(mdOTxt(450, 206, 'the bead\u2019s FAT legs do not carry the load — the skinny waist does', 11, c792.mid))
  g.push(mdOTxt(450, 232, 'equal-leg 90-degree fillet: the throat sits at 45 degrees, h/sqrt(2) of the leg', 11, c792.mid))
  g.push(mdOTxt(450, 258, 'true throat 5.656854; the shop prices 0.707*h = 5.656 — rounding DOWN, the margin keeps it', 11, c792.tealInk))
  return mdOSvg(900, 296, 'The fillet weld cross section showing the 8 millimetre legs and the perpendicular throat line of 5.656 millimetres', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the butt seam
// ------------------------------------------------------------------
const mdOF2 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE BUTT SEAM — TWO PLATES BECOME ONE, FULL THICKNESS', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 240, '#f1f4f0'))
  g.push(mdORect(100, 120, 320, 52, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(480, 120, 320, 52, '#dfe7df', c792.sep, 1.8))
  // the fusion zone
  g.push(mdOPoly([[420, 120], [450, 108], [480, 120], [480, 172], [450, 184], [420, 172]], '#c9d6c9', 2.2, '#dcead9'))
  g.push(mdOLine(450, 108, 450, 184, c792.teal, 2.2, '5 4'))
  g.push(mdOHalo(450, 96, 'the fused zone — no fastener at all', 11, c792.tealInk))
  g.push(mdOArrow(70, 146, 98, 146, c792.red, 3))
  g.push(mdOArrow(830, 146, 802, 146, c792.red, 3))
  g.push(mdOHalo(60, 150, 'P', 12, c792.red))
  g.push(mdOHalo(240, 200, 't = 12 mm plate', 11, c792.ink))
  g.push(mdOTxt(450, 238, 'a full-penetration butt weld priced on the PARENT section: t*L*sigma_w', 11, c792.mid))
  g.push(mdOTxt(450, 264, 'the joint\u2019s dream: the seam carries what the plate carries — 144,000 N EXACT on our walk', 11, c792.tealInk))
  return mdOSvg(900, 280, 'The butt weld seam showing two plates fused into one with the full thickness section priced', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the lap pair plan view
// ------------------------------------------------------------------
const mdOF3 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE LAP PAIR IN PLAN — TWO PARALLEL BEADS SHARE P', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 254, '#f1f4f0'))
  // top plate over bottom plate
  g.push(mdORect(180, 80, 440, 70, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(140, 170, 520, 70, '#e7ddd0', c792.sep, 1.8))
  // beads
  g.push(mdORect(180, 150, 440, 10, '#c9d6c9', c792.teal, 1.8))
  g.push(mdORect(140, 240, 520, 10, '#c9d6c9', c792.teal, 1.8))
  g.push(mdOHalo(400, 66, 'bead 1: L = 100 mm', 11, c792.ink))
  g.push(mdOHalo(700, 226, 'bead 2: L = 100 mm', 11, c792.ink, 'end'))
  g.push(mdOArrow(80, 130, 138, 130, c792.red, 3))
  g.push(mdOHalo(64, 134, 'P', 12, c792.red))
  g.push(mdMPill5())
  g.push(mdOTxt(450, 306, 'each bead carries half of P through its throat: 54,297.6 N EXACT apiece', 11, c792.mid))
  g.push(mdOTxt(450, 330, 'the pair prices 108,595.2 N EXACT — two honest throats, one honest load', 11, c792.tealInk))
  return mdOSvg(900, 348, 'The lap joint plan view with two parallel weld beads of 100 millimetres sharing the pull', g.join(''))
}
// small helper pill for F3 only
function mdMPill5(): string {
  return '<rect x="560" y="118" width="240" height="30" rx="15" fill="#eef2ee" stroke="#0f766e" stroke-width="1.4"/><text x="680" y="138" font-family="Segoe UI" font-size="11" fill="#1f2937" text-anchor="middle" font-weight="600">P/2 through each throat</text>'
}

// ------------------------------------------------------------------
// body figure F4 — the strength census bars
// ------------------------------------------------------------------
const mdOF4 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE PRICING CENSUS — FOUR LINES ON OUR REGISTER', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 250, '#f1f4f0'))
  const rows: [string, number, string, string][] = [
    ['single fillet', 54297.6, '#dcead9', '5.656*100*96 = 54,297.6 EXACT'],
    ['lap pair', 108595.2, '#c9d6c9', '2*54,297.6 = 108,595.2 EXACT'],
    ['transverse pair', 135744, '#e7ddd0', '2*5.656*100*120 = 135,744 EXACT'],
    ['butt seam', 144000, '#e0dbe8', '12*100*120 = 144,000 EXACT'],
  ]
  let y = 70
  for (const [name, v, fill, detail] of rows) {
    g.push(mdORect(200, y, v / 144000 * 460, 36, fill, c792.sep, 1.6))
    g.push(mdOHalo(206, y + 23, name, 11.5, c792.ink, 'start'))
    g.push(mdOTxt(680, y + 23, detail, 10.5, c792.mid, 'start'))
    y += 46
  }
  g.push(mdOLine(660, 62, 660, 250, c792.sep, 1.2, '6 4'))
  g.push(mdOHalo(664, 56, 'solid-plate line: 144,000', 10.5, c792.tealInk, 'start'))
  g.push(mdOTxt(450, 278, 'the butt seam REACHES the parent line — the weld\u2019s honest brag; fillets pay the throat tax', 11, c792.mid))
  return mdOSvg(900, 292, 'The strength census bars: single fillet, lap pair, transverse pair and butt seam against the solid plate line', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the length walk layout
// ------------------------------------------------------------------
const mdOF5 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE LENGTH WALK — 96,000 N DEMANDS A BEAD OF 176.803395 mm', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 240, '#f1f4f0'))
  g.push(mdORect(200, 110, 300, 90, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(500, 110, 100, 90, '#e7ddd0', c792.sep, 1.8))
  // beads sized to the walk
  g.push(mdORect(200, 148, 88, 12, '#c9d6c9', c792.teal, 2))
  g.push(mdORect(200, 110, 88, 12, '#c9d6c9', c792.teal, 2))
  g.push(mdOHalo(246, 100, '88.4 each side (round to 90)', 11, c792.tealInk))
  g.push(mdOArrow(60, 155, 198, 155, c792.red, 3))
  g.push(mdOHalo(74, 168, 'P = 96,000', 11, c792.red))
  g.push(mdOHalo(430, 236, 'bracket plate welded to the column — the layout sketch pays the round-up', 11, c792.ink))
  g.push(mdOPill(640, 130, 'L_total = P/(t*tau)', 11))
  g.push(mdOTxt(660, 168, '96,000/(5.656*96)', 11, c792.mid))
  g.push(mdOTxt(660, 190, '= 176.803395 mm total', 11, c792.mid))
  g.push(mdOTxt(660, 212, '88.401697 per side', 11, c792.mid))
  g.push(mdOTxt(450, 272, 'the shop rounds UP, never down — a bead is cut by the torch, not by the calculator', 11, c792.tealInk))
  return mdOSvg(900, 288, 'The length walk layout: a bracket with two beads of 88.4 millimetres per side for the 96000 newton demand', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the size rules band
// ------------------------------------------------------------------
const mdOF6 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE SIZE RULES — WHERE h MAY LIVE', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 250, '#f1f4f0'))
  g.push(mdOArrow(120, 230, 120, 60, c792.mid, 1.8))
  g.push(mdOArrow(120, 230, 760, 230, c792.mid, 1.8))
  g.push(mdOHalo(104, 70, 'h', 11, c792.mid))
  g.push(mdOHalo(766, 246, 'plate t', 11, c792.mid))
  // the allowed band: h >= 3, h <= t (12 here)
  g.push(mdORect(240, 150, 380, 60, '#dcead9', c792.teal, 2))
  g.push(mdOHalo(430, 186, 'the legal band', 11.5, c792.tealInk))
  g.push(mdOLine(240, 60, 240, 230, c792.green, 2, '6 4'))
  g.push(mdOHalo(240, 252, 'h = 3 floor', 10.5, c792.ink))
  g.push(mdOLine(620, 60, 620, 230, c792.red, 2, '6 4'))
  g.push(mdOHalo(620, 252, 'h = t ceiling', 10.5, c792.ink))
  g.push(mdMDot6(430, 130))
  g.push(mdOHalo(430, 118, 'OUR h = 8 on t = 12 plates', 11, c792.tealInk))
  g.push(mdOTxt(450, 286, 'below the floor the bead overheats and cracks; above the ceiling the plate burns, not the bead', 11, c792.mid))
  g.push(mdOTxt(450, 310, 'the 3/4-t practice sits inside the band — the shop\u2019s comfortable default', 11, c792.mid))
  return mdOSvg(900, 326, 'The weld size rules band from the 3 millimetre floor to the plate thickness ceiling with our 8 millimetre choice marked', g.join(''))
}
// dot helper for F6 only
function mdMDot6(x: number, y: number): string {
  return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#b91c1c"/>'
}

export const lessonMd403: Lesson = {
  id: 'md-fillet-butt-welds',
  number: '4.3',
  title: 'Fillet and Butt Welds Priced',
  concepts: ['fillet weld', 'butt weld', 'leg size', 'throat', 'weld length', 'parallel weld', 'transverse weld', 'weld allowable'],
  objectives: [
    'Meet the family\u2019s third answer: the weld is not a fastener at all — it melts the parts into one, and the joint\u2019s whole price lives on one skinny section.',
    'Name the two forms and their sections: the FILLET\u2019s corner bead with leg h and perpendicular throat, and the BUTT\u2019s full-thickness fused seam.',
    'Carry the throat law to OUR register: h = 8 gives t = 0.707*h = 5.656 mm EXACT, with the true throat 5.656854 named honestly — the shop rounds down, the margin keeps the difference.',
    'Price the fillet family on our allowables (tau_w 96, sigma_w 120): single fillet 54,297.6 N EXACT, lap pair 108,595.2 N EXACT, transverse pair 135,744 N EXACT.',
    'Price the butt seam at full thickness: 12*100*120 = 144,000 N EXACT — the weld that reaches the parent metal\u2019s own line.',
    'Walk the length backwards: a 96,000 N demand needs 176.803395 mm of throat, 88.401697 mm per side — and the shop rounds UP.',
  ],
  prerequisites: ['md-bolt-preloaded-spring'],
  sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-weld-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the melted joint ==================== */
    { kind: 'heading', text: 'Two popsicle sticks and a bead of glue' },
    { kind: 'para', text: 'Glue two popsicle sticks together and look closely at the bead you laid. It has fat edges where the glue piled up and a skinny middle where it sagged — and when you pull the sticks apart, the joint does not fail at the fat edges. It fails at the skinny middle, the thinnest continuous path the glue offers. Children learn this the honest way, one broken kite spar at a time. Welding engineers learn the same law and gave the skinny middle a name: the THROAT. The whole of this lesson is one sentence long — a weld is priced by its throat, because the throat is the shortest cut through the bead and the shortest cut shears first.' },
    { kind: 'para', text: 'But first, feel how radically the weld differs from the family\u2019s first two members. The bolt joined two parts and stayed removable; the rivet joined them permanently but remained a SEPARATE pin with its own census. The weld does something neither could: it MELTS the parts into one continuous piece of metal. There is no fastener to shear, no hole tearing the plate, no clamp to maintain. The joint IS the parent metal — re-created locally by an electric arc at three thousand degrees. That is why the weld\u2019s arithmetic is so much simpler than the rivet\u2019s census: instead of pricing three ways a separate pin can die, we price ONE path through one continuous bead.' },
    { kind: 'para', text: 'Two bead shapes cover the lesson\u2019s whole world. The FILLET weld is the corner bead — laid where two surfaces meet at an angle (a lap, a T, a bracket on a column), roughly triangular, sized by its LEG h. The BUTT weld is the seam — laid in the gap between two plates that meet edge to edge, fused to full thickness. The fillet is the workhorse of structures (nearly every bracket and stiffener carries them); the butt is the honest champion of pressure vessels and pipe. The chapter\u2019s next lesson will twist a whole GROUP of fillets with an off-center load; this one prices the beads themselves.' },
    { kind: 'callout', tone: 'definition', title: 'The throat of a fillet weld', text: 'For an equal-leg 90-degree fillet weld of leg size h, the throat is the shortest (perpendicular) distance from the weld\u2019s root to its face: t = h/sqrt(2), which the shop prices as t = 0.707*h. The throat section carries the load — a fillet\u2019s strength is its throat area times the allowable: P = t*L*allowable, summed over every bead in the joint. In five-year-old words: the bead is fat at the edges and skinny in the middle, and the skinny middle is the only path the pull can squeeze through — price the middle, ignore the fat.' },
    { kind: 'terms', items: [
      { term: 'leg size (h)', def: 'the fillet\u2019s nominal side length along each surface — the number on the drawing; the throat hides inside it.' },
      { term: 'throat (t)', def: 'the shortest perpendicular cut through the bead, t = 0.707*h — the only section that carries load.' },
      { term: 'weld length (L)', def: 'the bead\u2019s run length along the joint — the other lever of fillet design: strength grows linearly with it.' },
      { term: 'parallel weld', def: 'a fillet laid along the load\u2019s direction (the lap pair) — priced in throat shear.' },
      { term: 'transverse weld', def: 'a fillet laid across the load (corner and T joints) — priced here conservatively by the tension allowable.' },
      { term: 'butt weld', def: 'the fused seam between edge-to-edge plates — priced on the parent section at full thickness.' },
      { term: 'weld allowable', def: 'the stress the weld metal may carry: tau_w 96 MPa in shear, sigma_w 120 MPa in tension on our register — declared, electrode-class dependent.' },
      { term: 'end return', def: 'the bead\u2019s little wrap around a plate end — the practice that keeps a stopping bead from unzipping.' },
    ] },
    /* ==================== section 2: the throat law ==================== */
    { kind: 'heading', text: 'The throat law, read off the bead' },
    { kind: 'para', text: 'Now build the throat from first principles, because the 0.707 deserves to be understood, not memorized. An equal-leg fillet fills a 90-degree corner: its cross-section is an isosceles right triangle with legs h on each surface. The load tries to shear the bead along its shortest continuous section — and in a right triangle the shortest distance from the right-angle corner to the opposite face is the PERPENDICULAR, which geometric construction drops from the apex to the hypotenuse. That perpendicular is the throat. Pythagoras (or a two-line argument on the similar triangles) gives its length: t = h/sqrt(2). For h = 8: the true throat is 8/1.41421356 = 5.656854 mm. The shop\u2019s pricing line rounds to 0.707*h = 5.656 mm EXACT — and rounds DOWN, which is the honest direction: the priced capacity sits a hair UNDER the true one, and the margin absorbs the rounding.' },
    { kind: 'para', text: 'Priced honestly, the gap is nearly nothing. Our pair of h-8, L-100 fillets carries 2*t*L*tau_w = 2*5.656*100*96 = 108,595.2 N EXACT on the shop line. On the true throat the same pair prices 108,611.601590 N — a difference of about 16 N, under 0.02 percent. That is the whole story of the 0.707: a shop-friendly constant that buys a two-significant-figure shortcut for a rounding the codes themselves consider noise. Use 0.707 for design, quote 5.656854 when the auditor asks, and never let anyone sell you a fancier constant as a safety improvement — the weld\u2019s real uncertainties (penetration, porosity, the heat-affected zone) live on a scale the constant cannot touch.' },
    { kind: 'figure', caption: 'The fillet cross-section — legs of 8, the perpendicular throat of 5.656, the only passport for the load', svg: mdOF1() },
    { kind: 'para', text: 'Allowables before any capacity: the weld metal\u2019s strength depends on the ELECTRODE — the filler wire\u2019s class sets the deposited metal\u2019s grade. OUR register declares the joint\u2019s working allowables directly: tau_w = 96 MPa in throat shear and sigma_w = 120 MPa in tension across a butt\u2019s section — honest working values for a mid-class electrode on structural steel, declared once and used for every line below. The code practice of deriving allowables from the electrode\u2019s tensile strength by fixed factors is named here and not reproduced; our register keeps the lesson\u2019s arithmetic self-contained, and the discipline (declare the class, then derive or declare the allowable — never both loosely) rides with it.' },
    /* ==================== section 3: the fillet family ==================== */
    { kind: 'heading', text: 'Pricing the fillet family' },
    { kind: 'para', text: 'The simplest fillet joint is the LAP PAIR: two plates overlapping, one bead along each edge, the load passed from plate to plate through both throats in parallel. Each bead runs L = 100 mm. One bead alone: P = t*L*tau_w = 5.656*100*96 = 54,297.6 N EXACT. The pair shares the load equally (the beads are identical and the lap is symmetric enough for honest design): 2*54,297.6 = 108,595.2 N EXACT. Feel the two levers working together — strength grows LINEARLY in throat thickness (bigger h) and LINEARLY in length (longer beads): a fillet joint is bought by the millimetre of throat-run, which is exactly why the length walk below works as a design tool.' },
    { kind: 'para', text: 'The TRANSVERSE fillet is the bead laid ACROSS the load — the corner welds of a T-joint or the two vertical beads of a bracket. The pull now tries to tear the bead in tension rather than slide-shear it, so the register prices it with the tension allowable: our pair of transverse fillets carries 2*t*L*sigma_w = 2*5.656*100*120 = 135,744 N EXACT. One honest historical note belongs here: older texts credited transverse fillets a strength bonus (the 45-degree throat sits favorably for the inclined failure path), quoting a 1.414 factor over the parallel case. The modern codes price ALL fillets by throat shear — the conservative, uniform way — and OUR register follows the modern discipline: every fillet, whatever its direction, is bought at the throat\u2019s counter with the governing allowable. The bonus is real geometry; the conservative pricing is the margin\u2019s job.' },
    { kind: 'figure', caption: 'The lap pair in plan — two parallel beads of 100 mm sharing the pull through their throats', svg: mdOF3() },
    { kind: 'table', caption: 'The pricing census on OUR register — every fillet line and the butt\u2019s brag', head: ['joint line', 'formula used', 'capacity (N)', 'the lever it rides'], rows: [
      ['single fillet (h 8, L 100)', 't*L*tau_w', '54,297.6 EXACT', 'one throat, one run'],
      ['lap pair (two parallel)', '2*t*L*tau_w', '108,595.2 EXACT', 'two throats in parallel'],
      ['true-throat pair (audit line)', '2*(h/sqrt(2))*L*tau_w', '108,611.601590', 'the 0.707 gap, < 0.02 percent'],
      ['transverse pair', '2*t*L*sigma_w', '135,744 EXACT', 'tension allowable, same throat'],
      ['butt seam (t 12, L 100)', 't*L*sigma_w', '144,000 EXACT', 'full parent thickness'],
    ] },
    { kind: 'derivation', title: 'The throat from Pythagoras — why 0.707 is not a magic number', statement: 'An equal-leg fillet is an isosceles right triangle; its shortest section is the perpendicular from the root corner to the face, and the square root of two prices it.', steps: [
      { label: 'the triangle', explanation: 'the bead fills a 90-degree corner: legs h along each surface, and the face (the hypotenuse) running at 45 degrees between their tips.' },
      { label: 'the shortest cut', explanation: 'the shortest distance from the right-angle corner (the root) to the face is the perpendicular — by geometry, the shortest segment from a point to a line is the one that meets it at 90 degrees.' },
      { label: 'the similar-triangle walk', explanation: 'drop the perpendicular: it splits the big triangle into two smaller ones similar to it, each with legs in the 1-to-sqrt(2) ratio of the original.' },
      { label: 'the length', explanation: 'the perpendicular’s length follows from the 45-degree geometry: t = h/sqrt(2) = 0.7071068*h — the 0.707 is just this square root, rounded at the third digit.' },
      { label: 'our numbers', explanation: 'h = 8: true throat 8/1.41421356 = 5.656854 mm; the shop line 0.707*8 = 5.656 mm EXACT — the rounding is at the fourth significant figure and rounds DOWN.' },
      { label: 'why the rounding is safe', explanation: 'capacity is linear in throat: the priced pair sits 16.4 N under the true pair (108,595.2 vs 108,611.601590) — under 0.02 percent, on the conservative side, where a margin lives.' },
    ], result: 't = h/sqrt(2) = 0.707*h — Pythagoras at the corner, not a convention; the shop’s constant is the same truth rounded down.' },
    { kind: 'para', text: 'The derivation’s last step deserves its own sentence of respect, because the direction of a rounding is a design decision. Rounding the throat DOWN (5.656 instead of 5.656854) prices every fillet a hair conservatively: the advertised capacity is slightly less than the bead truly offers, so the joint’s margin quietly keeps the difference. Had the shop rounded up, every bead on the drawing would promise 0.02 percent more than it owns — and margins are built from honest small directions, not lucky ones. The 0.707 habit is thus doubly right: easy to carry, and pointed the safe way.' },
    { kind: 'figure', caption: 'The pricing census — single fillet, lap pair, transverse pair, butt seam against the solid-plate line', svg: mdOF4() },
    /* ==================== section 4: the butt ==================== */
    { kind: 'heading', text: 'The butt weld: the seam that becomes the plate' },
    { kind: 'para', text: 'The butt weld abandons the corner and fills a GAP: two plates meet edge to edge, the arc melts the gap and the filler, and the fused zone bridges them at (ideally) full thickness. Pricing it needs no geometry fractions at all: the load passes through a rectangle of plate-thickness times weld-length — P = t*L*sigma_w. OUR walk: a 12 mm plate, a 100 mm seam, the tension allowable 120: 12*100*120 = 144,000 N EXACT. Now the sentence every weld designer knows by heart: that 144,000 is EXACTLY the solid plate\u2019s own capacity on the same section — the full-penetration butt weld, done right, carries what the parent carries. The joint has no efficiency tax (the rivet\u2019s 27 percent bill never arrives); the seam IS the plate.' },
    { kind: 'para', text: 'The idealism deserves one honest paragraph of shade, because "done right" is doing real work in that sentence. A butt weld is full-strength when it is FULL-PENETRATION: the fusion reaches through the whole thickness, the root is sound, and the heat-affected zone — the strip of parent metal the arc overheated and re-hardened — carries no nasty surprise. Partial penetration, an unwelded root gap, or a brittle HAZ crack each shave the seam below the parent line, and none of those defects are visible from outside. That is why butt welds in serious service are inspected (radiography, ultrasonics) while most fillets are not: the butt\u2019s brag is paid for in inspection. The lesson prices the honest ideal; the shop earns it with the torch and proves it with the probe.' },
    { kind: 'figure', caption: 'The butt seam — two plates fused to full thickness, priced on the parent section', svg: mdOF2() },
    { kind: 'callout', tone: 'insight', title: 'The family\u2019s three answers, priced side by side', text: 'Set the three joints against the same pull and the chapter\u2019s logic closes: the BOLT sells a clamp (removable, preload-protected, priced by C), the RIVET sells a pin (permanent, census-priced, taxed 27-43 percent), and the WELD sells CONTINUITY (permanent, throat-priced, tax-free when full-penetrating). Each answer trades something: the bolt its complexity, the rivet its efficiency, the weld its inspectability. Choosing among them is not picking a winner — it is picking which trade the service can afford. In five-year-old words: knots, staples, and glue — three ways to join, each honest about what it costs you.' },
    /* ==================== section 5: the length walk ==================== */
    { kind: 'heading', text: 'The length walk: designing in reverse' },
    { kind: 'para', text: 'Real design usually starts from the DEMAND, not the joint: the bracket must carry P, the allowable and the leg are fixed, and the question is how much bead to lay. The throat\u2019s linear arithmetic answers in one division. Total throat length required: L_total = P/(t*tau_w). OUR walk: a bracket must carry P = 96,000 N on h-8 fillets (t = 5.656) at tau_w = 96: L_total = 96,000/(5.656*96) = 96,000/542.976 = 176.803395 mm of throat in total. Split over two beads: 88.401697 mm per side. The shop\u2019s move: round UP — the torch lays 90 mm, the drawing reads 90, and the rounded joint carries 2*5.656*90*96 = 97,758.72 N, a hair above demand. Never round down: a bead is laid by hand and flame, and the calculator\u2019s 0.401697 mm is not a promise the torch can keep.' },
    { kind: 'para', text: 'The walk\u2019s second lesson is where the bead goes, not just how long it is. Throat length wants to sit where the load PATH is direct: beads along the plate\u2019s loaded edges, equal shares, no long unbranded runs that do nothing and no short runs that do everything. The classic layout puts the two main beads symmetric about the load\u2019s line (our 88.401697-each-side walk), and adds END RETURNS — the little wrap around each plate end — so a stopping bead cannot unzip from its own termination. The layout sketch is where fillet design is actually won: the arithmetic gives a number of millimetres, and the layout decides whether those millimetres stand where the pull can use them.' },
    { kind: 'figure', caption: 'The length walk — 96,000 N demands 176.803395 mm of throat, 88.401697 per side, laid at 90', svg: mdOF5() },
    { kind: 'example', title: 'Two beads or one thick one — the same newtons, two honest shapes', steps: [
      'The demand: 108,595.2 N EXACT (the lap pair’s own number, set as the target).',
      'Shape one, the length lever: keep h = 8 (t = 5.656) and solve for run: L = 108,595.2/542.976 = 200 mm total — two beads of 100 mm, the layout we priced.',
      'Shape two, the leg lever: keep L = 100 per bead and solve for h: 108,595.2 = 2*0.707*h*100*96 gives h = 8 — the same answer read backwards; both levers were already at the honest point.',
      'Shape three, the mixed move: h = 10 (t = 7.07 EXACT) needs only L = 108,595.2/678.72 = 160 mm total — 80 per side, a shorter but chunkier pair.',
      'The fences arbitrate: h = 10 still sits under the 12 mm plate ceiling, and 80 mm per side still clears the end-return practice — both shapes are legal.',
      'The tiebreak is the service: long thin beads spread heat and distortion; short thick beads concentrate it — the layout decides by the plate’s temperament, not the calculator’s.',
      'The example’s law: throat-run is the weld’s currency; how you mint it (length versus leg) is the layout’s honest freedom, fenced by the size rules.',
    ] },
    /* ==================== section 6: the size rules ==================== */
    { kind: 'heading', text: 'The size rules: where h may live' },
    { kind: 'para', text: 'One discipline fence remains, and it is the quiet reason welds behave in shops: the leg size may not be chosen freely. The FLOOR: h must exceed about 3 mm — a thinner bead cools too fast, traps slag, and cracks from its own shrinkage; the arc also struggles to even run a useful bead that small. The CEILING: h should not exceed the THINNER plate\u2019s thickness — the bead cannot strengthen a plate it is allowed to burn; oversized corner beads overheat the parent, distort it, and waste filler. Between the fences sits the comfortable practice band (the 3/4-of-thickness habit for plates of moderate thickness), and OUR h = 8 on 12 mm plates sits inside it honestly. Size rules are the weld\u2019s version of the bolt\u2019s preload floor: a discipline fence that turns metallurgy into a number the drawing can carry.' },
    { kind: 'para', text: 'And with the fence set, the seat\u2019s register closes into one clean picture: the throat law prices every fillet (5.656 on our h-8), the allowables convert millimetres to newtons (54,297.6 per fillet), the census ranks the joint forms (single 54,297.6, lap pair 108,595.2, transverse pair 135,744, butt 144,000 against the parent\u2019s own line), the length walk buys millimetres backwards from demand (88.401697 per side for 96,000 N), and the size rules fence the leg between 3 and the plate. The next lesson picks up the whole fillet vocabulary and hands it an OFF-CENTER load: a bracket\u2019s weld group, twisted by an eccentric pull — the direct shear of this lesson plus a moment\u2019s twist, composed honestly at the group\u2019s worst point.' },
    { kind: 'figure', caption: 'The size rules band — from the 3 mm floor to the plate-thickness ceiling, with our h = 8 marked', svg: mdOF6() },
    { kind: 'list', items: [
      'Price by the throat, always: t = 0.707*h = 5.656 mm EXACT on our h-8 bead — the skinny middle, never the fat legs.',
      'Quote the true throat when audited: 5.656854 mm — the 0.707 gap is under 0.02 percent and rounds DOWN.',
      'Convert with the declared allowables: tau_w 96 in throat shear, sigma_w 120 in tension — electrode class behind them, named not loose.',
      'Sum the throats in parallel: the lap pair carries 108,595.2 N EXACT — two honest beads, one honest load.',
      'Price transverse beads conservatively: 135,744 N EXACT via sigma_w — the modern uniform discipline, the old 1.414 bonus left to the margin.',
      'Let the butt brag: 144,000 N EXACT equals the parent line — and pay for the brag with inspection.',
      'Walk lengths backwards: 96,000 N needs 176.803395 mm of throat (88.401697 per side) — round UP, never down.',
      'Fence the leg size: 3 mm floor, thinner-plate ceiling — h = 8 on t = 12 sits honestly in the band.',
    ] },
    { kind: 'list', items: [
      'Declare the register once: h = 8, t = 5.656 EXACT, tau_w 96, sigma_w 120 — every capacity below rides these four numbers.',
      'Quote EXACT strings in every answer: 54,297.6 single, 108,595.2 lap pair, 108,611.601590 true-throat audit, 135,744 transverse pair, 144,000 butt.',
      'Walk backwards from demand: L_total = P/(t*allowable) — 176.803395 mm for 96,000 N — and round UP per bead, never down.',
      'Fence every leg choice: the 3 mm floor for the arc’s sake, the thinner-plate ceiling for the parent’s sake.',
      'Lay beads where the load path lives: symmetric about the pull, equal shares, end returns at every termination.',
      'Rank joint lines with the census: the butt reaches the parent line tax-free; fillets pay the 0.707 throat tax honestly.',
      'Respect the HAZ: the arc re-hardens parent metal beside every bead — the butt’s brag is proven by inspection, the fillet’s margin carries its own.',
      'Keep the roundings pointed safe: 0.707 rounds down, lengths round up, allowables already carry the bead’s variation — margins live on directions.',
    ] },
    { kind: 'para', text: 'A word on the joint\u2019s making, because the throat’s honesty ultimately lives in the torch hand. The bead’s leg is nominally the drawing’s h, but the deposited metal varies along the run — a steady hand and a steady machine keep the throat near its priced value; a hurried one lays beads that swim fat and thin. The code’s answer is the ALLOWABLE itself: tau_w 96 on our register already discounts the deposited metal well below its parent-grade capacity, so ordinary bead variation rides inside the margin. What the allowable cannot absorb is the gross defect — the skipped run, the unwelded gap at a plate edge, the crater crack where an arc stopped without an end return. Hence the practice discipline of this lesson’s list: end returns at terminations, continuous runs on loaded edges, and no bead started or stopped where the walk says the load is heaviest.' },
    { kind: 'para', text: 'And the exam frame, in the family’s usual three keys. Asked for a CAPACITY: throat times run times allowable, summed over beads — quote the EXACT register strings (54,297.6, 108,595.2, 135,744, 144,000). Asked for a DESIGN: walk the length backwards and round UP, checking the h-fences on the way. Asked to COMPARE joint lines: rank the census against the parent line and name the tax each form pays (the butt pays none; the fillets pay the throat’s 0.707). One discipline, three questions — the same census habit the rivet taught, returned at the throat’s counter.' },
    { kind: 'callout', tone: 'exam', title: 'The exam frame of the throat', text: 'Every weld question is one of four moves, and all four ride the register: price (t*L*allowable, EXACT strings quoted), walk (L = P/(t*allowable), rounded up), fence (3 mm floor, thinner-plate ceiling), and compose (beads in parallel sum; the family census ranks against the parent line). If a question mixes the moves, do them in that order — the throat prices, the walk buys, the fence vets, the census reports.' },
    { kind: 'para', text: 'Where the load PATH sits deserves its own paragraph, because it is the quiet difference between a correct number and a correct joint. The throat’s arithmetic assumes the pull flows THROUGH the beads evenly — which is true when the beads are symmetric about the load’s line and equal in length. Skew the layout (one long bead far from the pull, one short bead near it) and the short bead carries more than its share: the load follows stiffness and geometry, not the drawing’s generosity. Hence the layout habit of this seat — equal beads, symmetric about the pull, the eccentric case RESERVED for the next lesson where the moment gets its own honest arithmetic. Symmetry here, eccentricity there: the chapter saves its hardest composition for last on purpose.' },
    { kind: 'para', text: 'The history’s quiet lesson belongs here too, told honestly and briefly. Riveting ruled the boiler age because the rivet’s art was old and its inspection was possible (a driving hammer and a caliper). Welding displaced it through the twentieth century as arc machines, electrode classes and — decisively — inspection instruments matured: once radiography could look inside a seam, the butt’s full-parent brag became a provable engineering statement instead of a craftsman’s boast. The moral for the student is the family’s deepest: joints do not win on capacity alone; they win on capacity they can PROVE. The rivet’s census, the bolt’s preload discipline, and the weld’s throat pricing are all the same idea wearing three uniforms — make the strength a number, then make the number believable.' },
    { kind: 'para', text: 'One last fence-note before the exercises, because students ask it every year: why not simply weld EVERYTHING and retire the bolts? Because the family’s trades are real. Machines get assembled, aligned, and SERVICED — the bolt’s removability is not nostalgia, it is maintenance. Structures get transported in pieces and field-joined — sometimes the bolt or the rivet’s repeatability beats the field weld’s weather dependence. And some services (vibration, thermal cycling across the bolt’s window) are gentler on a preloaded clamp than on a rigid continuous seam. The weld is the family’s strongest ANSWER, not its only honest one — and the chapter’s last lesson will show that even the weld’s answer needs the bolt’s humility when the load arrives off-center.' },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 4.3', sets: [
      { level: 'L1', questions: [
        { q: 'Why is a fillet weld priced by its throat and not its leg?',
          solution: [
            'Sol. The bead\u2019s cross-section is a triangle with fat legs and a skinny middle.',
            'Now, the load takes the shortest continuous path through the bead — the perpendicular cut, the throat.',
            'So, the throat shears first; the legs add nothing to capacity.',
            'Hence pricing by leg would overstate the joint — the throat is the honest passport.',
            '∴ The throat is the shortest cut, and the shortest cut fails first.',
          ], answer: 'The throat is the shortest section through the bead, so it shears first — capacity lives there, not at the legs.' },
        { q: 'Compute the throat of an h = 8 fillet both ways (shop and true) and state which direction the rounding goes.',
          solution: [
            'Sol. Shop line: t = 0.707*h = 0.707*8 = 5.656 mm EXACT.',
            'Now, true line: t = h/sqrt(2) = 8/1.41421356 = 5.656854 mm.',
            'So, the shop constant rounds DOWN (5.656 < 5.656854).',
            'Hence the priced capacity sits a hair under the true one — the rounding direction is the safe one.',
            '∴ 5.656 EXACT priced; 5.656854 true; rounding down.',
          ], answer: 'Shop 0.707*8 = 5.656 mm EXACT; true 5.656854 mm; 0.707 rounds down, the safe direction.' },
        { q: 'What does a full-penetration butt weld promise about strength, and what does it cost to keep the promise?',
          solution: [
            'Sol. The promise: the seam carries the parent section\u2019s own capacity.',
            'Now, on our walk: 12*100*120 = 144,000 N EXACT — exactly the solid plate line.',
            'So, there is no efficiency tax like the rivet\u2019s.',
            'Hence the cost of the brag: the weld must truly be full-penetration and sound, which buys it the inspection bill (radiography, ultrasonics) that fillets escape.',
            '∴ 144,000 N EXACT equals the parent — paid for in inspection.',
          ], answer: 'The butt matches the parent\u2019s 144,000 N EXACT on our walk — the brag is kept by real penetration and proved by inspection.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute ONE h-8, L-100 fillet\u2019s capacity at tau_w = 96 MPa, then the lap pair\u2019s.',
          solution: [
            'Sol. One throat: P = t*L*tau_w = 5.656*100*96.',
            'Now, 5.656*100 = 565.6 mm² of throat area; 565.6*96 = 54,297.6 N EXACT.',
            'So, the pair shares the load: 2*54,297.6 = 108,595.2 N EXACT.',
            'Hence two identical beads in parallel double the capacity — fillet arithmetic is linear in everything.',
            '∴ Single 54,297.6 EXACT; pair 108,595.2 EXACT.',
          ], answer: 'Single fillet 54,297.6 N EXACT; the lap pair 108,595.2 N EXACT.' },
        { q: 'Price the transverse pair (same h, L) with sigma_w = 120 and explain why the register uses the tension allowable there.',
          solution: [
            'Sol. Transverse beads sit ACROSS the pull: P = 2*t*L*sigma_w.',
            'Now, 2*5.656*100*120 = 135,744 N EXACT.',
            'So, the tension allowable enters because the pull tears across the bead rather than sliding along it.',
            'Hence the modern discipline prices ALL fillets conservatively by throat and the governing allowable — the old 1.414 transverse bonus is left to the margin.',
            '∴ 135,744 N EXACT, priced the conservative uniform way.',
          ], answer: 'Transverse pair 135,744 N EXACT via 2*t*L*sigma_w — the pull tears across the bead, so the tension allowable governs.', figures: [{ caption: 'the read drawn: the transverse pair priced across the bead — 2*5.656*100*120 = 135,744 N EXACT; the pull tears across the bead, so the tension allowable governs the transverse fillet', svg: mdOS1() }] },
        { q: 'A bracket must carry 96,000 N on h-8 fillets (tau_w 96). Compute the required total throat length and the per-side length for a two-bead layout.',
          solution: [
            'Sol. Walk backwards: L_total = P/(t*tau_w) = 96,000/(5.656*96).',
            'Now, 5.656*96 = 542.976 N/mm of run; 96,000/542.976 = 176.803395 mm.',
            'So, two beads share it: 88.401697 mm per side.',
            'Hence the shop rounds UP to 90 per side — the rounded pair carries 97,758.72 N, above demand.',
            '∴ 176.803395 mm total; 88.401697 per side; lay 90.',
          ], answer: 'Total 176.803395 mm; 88.401697 mm per side — round up to 90 and the pair carries 97,758.72 N.', figures: [{ caption: 'the checkout drawn: the length walk from demand to millimetres — 96,000/542.976 = 176.803395 mm total, 88.401697 per side, laid at 90 so the rounded pair carries 97,758.72 N above demand', svg: mdOS2() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Compare the butt seam\u2019s 144,000 N EXACT against the transverse pair\u2019s 135,744 N EXACT on the same 100 mm run, and name what the 6 percent difference buys.',
          solution: [
            'Sol. Same section height (12 vs 2*5.656 = 11.312) and same 100 mm run, different allowables (120 vs 120) — but the butt prices FULL thickness.',
            'Now, butt: 12*100*120 = 144,000; transverse pair: 2*5.656*100*120 = 135,744.',
            'So, the butt carries 144,000/135,744 = 1.06 times the transverse pair — about 6 percent more.',
            'Hence the extra is the missing throat tax: the butt\u2019s section is the whole plate; the fillets\u2019 is only their throats.',
            '∴ The 6 percent is the throat tax the butt never pays — its seam IS the plate.',
          ], answer: '144,000 vs 135,744 — the butt\u2019s 6 percent edge is the throat tax the fillet pays and the seam does not.' },
        { q: 'The audit asks for the true-throat capacity of the lap pair. Compute it and state the gap against the shop line.',
          solution: [
            'Sol. True throat: t = 8/sqrt(2) = 5.656854 mm.',
            'Now, pair capacity: 2*5.656854*100*96 = 108,611.601590 N.',
            'So, the shop line priced 108,595.2 N EXACT.',
            'Hence the gap is about 16.4 N on 108.6 kN — under 0.02 percent, and the shop line rounds DOWN (conservative).',
            '∴ True pair 108,611.601590 N; the 0.707 shortcut costs nothing honest.',
          ], answer: 'True-throat pair 108,611.601590 N vs shop 108,595.2 EXACT — a sub-0.02-percent gap rounding down.' },
        { q: 'A designer proposes raising h from 8 to 10 to meet a growing load. Walk the throat and the pair capacity, and name the fence that must be re-checked.',
          solution: [
            'Sol. Throat scales with h: t = 0.707*10 = 7.07 mm EXACT.',
            'Now, pair capacity: 2*7.07*100*96 = 135,744 N EXACT.',
            'So, the pair gains exactly the same 25 percent the leg did — linear in h.',
            'Hence re-check the fence: the ceiling is the THINNER plate\u2019s thickness — h = 10 on t = 12 plates still sits inside the band (h <= t).',
            '∴ t = 7.07 EXACT; pair 135,744 EXACT; the t-ceiling holds — the change is legal.',
          ], answer: 'Throat 7.07 EXACT, pair 135,744 EXACT (linear in h); the plate-thickness ceiling t >= h still holds on 12 mm plates.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Combine the levers: the bracket\u2019s demand grows to 135,000 N on h-8 beads. Find the required total length and propose an honest layout using BOTH levers (length and leg) within the size rules.',
          solution: [
            'Sol. Pure length first: L_total = 135,000/542.976 = 248.629... mm — over 124 mm per side, an awkward long bead.',
            'Now, the leg lever: step h to 10 (t = 7.07 EXACT) — capacity per mm rises to 7.07*96 = 678.72 N/mm.',
            'So, L_total = 135,000/678.72 = 198.9 mm total, 99.5 mm per side — a comfortable 100 mm bead.',
            'Hence the honest layout: h = 10, two beads of 100 mm (inside the h <= 12 ceiling), carrying 2*7.07*100*96 = 135,744 EXACT >= 135,000 PASS.',
            '∴ Both levers together: h 10 at 100 per side — the balanced answer, inside every fence.',
          ], answer: 'At h 10: 198.9 mm total, 99.5 per side — lay h-10 beads of 100 mm, carrying 135,744 EXACT against the 135,000 demand.', figures: [{ caption: 'the read drawn: the transverse pair priced across the bead — 2*5.656*100*120 = 135,744 N EXACT; the pull tears across the bead, so the tension allowable governs the transverse fillet', svg: mdOS1() }] },
        { q: 'Explain, with the heat-affected zone, why the butt\u2019s full-parent brag needs inspection while the fillet\u2019s conservative pricing does not.',
          solution: [
            'Sol. The arc overheats parent metal beside every bead — the HAZ re-hardens locally.',
            'Now, the butt\u2019s brag PRICES the whole section as sound parent: any HAZ brittleness or root defect breaks the equality 144,000 = parent line.',
            'So, the equality must be PROVEN — radiography and ultrasonics look for the hidden defects.',
            'Hence the fillet never claimed the parent\u2019s strength: its conservative throat price carries its own margin, so a small HAZ surprise does not break the design\u2019s promise.',
            '∴ The brag is bought with inspection; the conservative price is its own insurance.',
          ], answer: 'The butt claims the parent line and must prove penetration and a sound HAZ; the fillet\u2019s conservative throat price carries its margin by construction.', figures: [{ caption: 'the checkout drawn: the length walk from demand to millimetres — 96,000/542.976 = 176.803395 mm total, 88.401697 per side, laid at 90 so the rounded pair carries 97,758.72 N above demand', svg: mdOS2() }] },
        { q: 'Two layouts carry the same 108,595.2 N EXACT: two h-8 beads of 100 mm, or two h-10 beads of 80 mm. Compare them honestly and name what arbitrates.',
          solution: [
            'Sol. Both are legal on the walk: the register\u2019s currency is throat-run (t x L), and 5.656*200 = 7.07*160 EXACTLY.',
            'Now, the h-8/200 layout spreads heat along a longer line — less distortion per millimetre, thinner beads.',
            'So, the h-10/160 layout concentrates heat — faster to lay, chunkier fusion, more local shrinkage.',
            'Hence the fences do not arbitrate (both sit inside the band); the SERVICE does: distortion-sensitive plates take the long thin pair.',
            '\u2234 Same newtons, different temperament — the layout chooses by the plate, not the calculator.',
          ], answer: 'Throat-run is identical (5.656*200 = 7.07*160 EXACT); the fences pass both — distortion temperament arbitrates the layout.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A T-joint carries 60,000 N on a single transverse fillet pair (two corner beads). Choose h and L honestly within the size rules on 12 mm plates.',
          solution: [
            'Sol. Transverse pricing: P = 2*t*L*sigma_w = 2*0.707*h*L*120.',
            'Now, try h = 6 (t = 4.242 EXACT): capacity per mm of run = 2*4.242*120 = 1,018.08 N/mm.',
            'So, L_total = 60,000/1,018.08 = 58.937 mm — 29.47 mm per bead; lay 30 mm.',
            'Hence check the fences: h = 6 sits between the 3 mm floor and the 12 mm ceiling; the rounded pair carries 2*4.242*30*120 = 30,542.4... wait — 2*4.242*30*120 = 30,542.4 N? No: 4.242*30*120 = 15,271.2 per bead, 30,542.4 total — SHORT.',
            '∴ The honest fix: lengthen to 60 mm per bead (2*4.242*60*120 = 61,084.8 >= 60,000 PASS) — the walk again, rounded up.',
          ], answer: 'h 6 needs 58.937 mm total: lay 60 mm per bead — 61,084.8 N EXACT against the 60,000 demand, inside every fence.' },
        { q: 'Write the shop\u2019s one-page weld card for OUR register: the four numbers a welder must know and the one habit they must keep.',
          solution: [
            'Sol. The numbers: throat law t = 0.707*h (5.656 EXACT at h 8); the allowables tau_w 96 / sigma_w 120; the fences h >= 3 and h <= thinner plate; and the walk L_total = P/(t*allowable), rounded UP.',
            'Now, the habit: the bead goes where the load path lives — equal beads, symmetric about the pull, with end returns.',
            'So, the card reads: price by throat, convert by allowable, fence the size, walk the length, lay it symmetric.',
            'Hence a weld is a process like the bolt\u2019s clamp: the capacity exists only where the torch laid the throat honestly.',
            '∴ Four numbers, one habit — the throat, the allowable, the fence, the walk, and the honest layout.',
          ], answer: 'Throat 5.656 at h 8, allowables 96/120, fences 3-to-t, the backward walk — and the habit: beads symmetric about the load path, rounded up.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the family\u2019s three answers in one paragraph each: what the bolt, the rivet, and the weld sell — and what each trade costs.',
          solution: [
            'Sol. The bolt sells a CLAMP: removable, priced by the joint diagram (C = 0.2 on our register), its fatigue amplitude divided by 1/C — the cost is the whole preload discipline and the K-band\u2019s honesty.',
            'Now, the rivet sells a PIN: permanent, census-priced (tear, shear, bear; our lap eta 0.269279) — the cost is the efficiency tax and the balance work.',
            'So, the weld sells CONTINUITY: permanent, throat-priced (5.656 EXACT on h-8), tax-free at full penetration (144,000 = the parent line) — the cost is inspectability and the size-rule fences.',
            'Hence no winner exists: the service chooses which trade it can afford — removable versus permanent versus one-piece, each honest about its bill.',
            '∴ Clamp, pin, continuity — three answers, three prices, one chapter\u2019s logic.',
          ], answer: 'The bolt sells clamp (cost: preload discipline), the rivet a pin (cost: efficiency tax), the weld continuity (cost: inspectability) — three honest trades.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 4.3', items: [
      { q: 'The throat of an equal-leg 90-degree fillet is…',
        options: ['equal to the leg h', '0.707 times the leg — the perpendicular shortest cut', 'half the leg', 'the bead\u2019s face width', 'the plate\u2019s thickness'],
        answer: 1,
        explain: 'The throat is the perpendicular distance from root to face across the triangular bead: t = h/sqrt(2), priced as 0.707*h. On our h-8 bead: 5.656 mm EXACT (true 5.656854). It is the shortest continuous path, so it shears first and carries the pricing.' },
      { q: 'OUR lap pair (two h-8, L-100 fillets, tau_w 96) carries…',
        options: ['108,595.2 N EXACT', '54,297.6 N EXACT total', '135,744 N EXACT', '144,000 N EXACT', '5,656 N EXACT'],
        answer: 0,
        explain: 'One bead: 5.656*100*96 = 54,297.6 N EXACT; the pair doubles it: 108,595.2 N EXACT. The transverse pair (135,744) and the butt (144,000) are different joint lines on the same register — the census ranks them, the lap pair is the lap pair.' },
      { q: 'Why does OUR register price transverse fillets conservatively by throat rules rather than taking the old 1.414 bonus?',
        options: ['because the bonus is wrong', 'because transverse welds fail instantly', 'because sigma_w is smaller than tau_w', 'because modern codes price all fillets uniformly by throat and the margin absorbs the old bonus', 'because the throat is larger in transverse beads'],
        answer: 3,
        explain: 'The 1.414 transverse credit is real geometry, but the modern discipline prices every fillet at the throat\u2019s counter with the governing allowable — conservative, uniform, auditable. Our register follows it: 135,744 EXACT via sigma_w, the bonus left to the margin.' },
      { q: 'A full-penetration butt weld on a 12 mm plate, L = 100, sigma_w = 120 prices at…',
        options: ['144,000 N EXACT — exactly the parent line', '85,486 N — the throat tax applies', '108,595.2 N EXACT', '135,744 N EXACT', 'it cannot be priced without the electrode number'],
        answer: 0,
        explain: 'The butt prices on the parent section: 12*100*120 = 144,000 N EXACT — the same number the solid plate carries on that section. That equality IS the butt\u2019s brag, and it holds only when penetration is real and sound, which is why serious butt welds are inspected.' },
      { q: 'The length walk says 96,000 N needs 176.803395 mm of throat on h-8 beads. The shop\u2019s honest move is…',
        options: ['lay 88 mm per side — close enough', 'lay 88.4 mm per side exactly', 'lay 90 mm per side — round UP, never down', 'lay 176 mm total on one bead', 'double the leg instead of lengthening'],
        answer: 2,
        explain: 'A bead is laid by torch, not calculator: 88.401697 mm per side rounds UP to 90, and the rounded pair carries 97,758.72 N — above demand. Rounding down would ship a joint below its own design pull; the walk\u2019s remainder is never traded away.' },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdOS1(): string {
  const g: string[] = []
  g.push(mdOTxt(430, 20, 'TRANSVERSE PRICING — TENSION ACROSS THE BEAD', 11.5, c792.ink))
  g.push(mdOPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdORect(120, 90, 200, 40, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(120, 130, 200, 40, '#e7ddd0', c792.sep, 1.8))
  g.push(mdOPoly([[150, 130], [150, 100], [180, 130]], '#c9d6c9', 2, '#dcead9'))
  g.push(mdOPoly([[310, 130], [310, 100], [280, 130]], '#c9d6c9', 2, '#dcead9'))
  g.push(mdOArrow(90, 145, 118, 145, c792.red, 3))
  g.push(mdOArrow(470, 145, 442, 145, c792.red, 3))
  g.push(mdOHalo(80, 150, 'P', 12, c792.red))
  g.push(mdOHalo(600, 110, '2*t*L*sigma_w', 11.5, c792.ink))
  g.push(mdOHalo(600, 140, '= 2*5.656*100*120', 11, c792.ink))
  g.push(mdMPill2())
  g.push(mdOTxt(430, 232, 'the pull tears across the bead — the tension allowable prices it, conservatively', 10.5, c792.mid))
  return mdOSvg(860, 248, 'Solution figure: a T joint with two transverse corner beads priced by the tension allowable', g.join(''))
}
function mdMPill2(): string {
  return '<rect x="540" y="158" width="220" height="30" rx="15" fill="#eef2ee" stroke="#0f766e" stroke-width="1.4"/><text x="650" y="178" font-family="Segoe UI" font-size="11" fill="#1f2937" text-anchor="middle" font-weight="600">= 135,744 N EXACT</text>'
}
function mdOS2(): string {
  const g: string[] = []
  g.push(mdOTxt(430, 20, 'THE LENGTH WALK — FROM DEMAND TO MILLIMETRES', 11.5, c792.ink))
  g.push(mdOPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdOPill(430, 70, 'L_total = P/(t*tau_w)', 12))
  g.push(mdOTxt(430, 108, '96,000/(5.656*96) = 96,000/542.976', 11, c792.mid))
  g.push(mdOTxt(430, 130, '= 176.803395 mm total', 11, c792.ink))
  g.push(mdORect(180, 160, 88, 14, '#c9d6c9', c792.teal, 2))
  g.push(mdORect(460, 160, 88, 14, '#c9d6c9', c792.teal, 2))
  g.push(mdOHalo(224, 152, '88.4 → lay 90', 11, c792.tealInk))
  g.push(mdOHalo(504, 152, '88.4 → lay 90', 11, c792.tealInk))
  g.push(mdOHalo(430, 208, 'rounded pair carries 97,758.72 N — above demand', 11, c792.amber))
  g.push(mdOTxt(430, 236, 'the torch lays millimetres, the calculator only suggests them — round UP', 10.5, c792.mid))
  return mdOSvg(860, 252, 'Solution figure: the length walk from 96000 newtons to two beads of 90 millimetres each', g.join(''))
}

export default lessonMd403
