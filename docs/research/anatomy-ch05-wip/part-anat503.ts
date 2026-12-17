import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 5.3 · The Twelve Nerves Walked with Their Signs — seat C
   Vivid palette + svg helpers, all prefixed anat5C (collision-safe).
   Orchestrator-written (the runs 22/5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat5CPAL = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const anat5CFONT = 'system-ui, sans-serif'

function anat5CSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat5CFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat5CPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat5CTxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean } | number,
  posFill?: string,
  posAnchor?: 'start' | 'middle' | 'end',
  posBold?: boolean | string,
): string {
  const opts = typeof o === 'number'
    ? { size: o, fill: posFill, anchor: posAnchor, bold: posBold === true || posBold === '700' }
    : (o ?? {})
  const size = opts.size ?? 13
  const fill = opts.fill ?? anat5CPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat5CLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat5CDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat5CArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function anat5CRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat5CLabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat5CRrect(x, y - 15, wBox, 22, 11, anat5CPAL.tintB, color, 1.4) +
    anat5CTxt(x + wBox / 2, y, s, { size: 11.5, fill: anat5CPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}
function anat5CFig1(o: { aria: string }): string {
  const W = 820
  const H = 500
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the twelve exits, mapped on the skull base', 13.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CRrect(60, 60, 700, 110, 12, anat5CPAL.tintA, anat5CPAL.mid, 2))
  p.push(anat5CTxt(80, 88, 'ANTERIOR FOSSA', 12, anat5CPAL.mid, 'start', '700'))
  p.push(anat5CDot(200, 120, 11, anat5CPAL.white, anat5CPAL.mid))
  p.push(anat5CTxt(200, 124, 'I', 11, anat5CPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5CTxt(218, 124, 'cribriform plate', 11.5, anat5CPAL.ink))
  p.push(anat5CRrect(60, 178, 700, 140, 12, anat5CPAL.tintB, anat5CPAL.teal, 2))
  p.push(anat5CTxt(80, 206, 'MIDDLE FOSSA', 12, anat5CPAL.teal, 'start', '700'))
  const mid = [['II', 'optic canal'], ['III', 'fissure'], ['IV', 'fissure'], ['V', 'rotundum · ovale'], ['VI', 'fissure']]
  let x = 110
  for (const [n, door] of mid) {
    p.push(anat5CDot(x, 250, 11, anat5CPAL.white, anat5CPAL.teal))
    p.push(anat5CTxt(x, 254, n, 10.5, anat5CPAL.inkOnPaper, 'middle', '700'))
    p.push(anat5CTxt(x, 292, door, 9.5, anat5CPAL.tealInk, 'middle'))
    x += 118
  }
  p.push(anat5CRrect(60, 326, 700, 110, 12, anat5CPAL.paper, anat5CPAL.accent, 2))
  p.push(anat5CTxt(80, 354, 'POSTERIOR FOSSA', 12, anat5CPAL.accent, 'start', '700'))
  const post = [['VII', 'meatus'], ['VIII', 'meatus'], ['IX', 'jugular'], ['X', 'jugular'], ['XI', 'jugular'], ['XII', 'hypoglossal']]
  x = 110
  for (const [n, door] of post) {
    p.push(anat5CDot(x, 390, 11, anat5CPAL.white, anat5CPAL.accent))
    p.push(anat5CTxt(x, 394, n, 10.5, anat5CPAL.inkOnPaper, 'middle', '700'))
    p.push(anat5CTxt(x, 424, door, 9.5, anat5CPAL.accent, 'middle'))
    x += 110
  }
  p.push(anat5CTxt(410, 470, 'the exits table is 5.1’s map wearing numbers: 4 through the fissure, 2 through the meatus, 3 through the jugular', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CFig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the nerve·type census: sensory, motor, both', 13.5, anat5CPAL.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['I II VIII', 'pure sensory', anat5CPAL.teal],
    ['III IV VI XI XII', 'pure motor (XI to the shoulder muscles)', anat5CPAL.accent],
    ['V VII IX X', 'mixed — the great four', anat5CPAL.conn],
  ]
  let y = 64
  for (const [nerves, note, c] of rows) {
    p.push(anat5CRrect(120, y, 560, 66, 12, anat5CPAL.paper, c, 2.2))
    p.push(anat5CTxt(145, y + 30, nerves, 14, c, 'start', '700'))
    p.push(anat5CTxt(145, y + 52, note, 11, anat5CPAL.tealInk))
    y += 84
  }
  p.push(anat5CRrect(120, 320, 560, 58, 12, anat5CPAL.tintA, anat5CPAL.warn, 2))
  p.push(anat5CTxt(400, 344, 'the eye movers and the shoulder movers are motor census;', 11.5, anat5CPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5CTxt(400, 364, 'the face, the throat and the chest are mixed census', 11.5, anat5CPAL.warn, 'middle'))
  p.push(anat5CTxt(410, 430, 'the mixed four own the exam’s reflex arcs: cornea, gag, swallow, voice', 11, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CTxt(410, 456, 'and the parasympathetic ganglia hang off them like lanterns', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CFig3(o: { aria: string }): string {
  const W = 820
  const H = 430
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the SO4·LR6 census: 6 movers, 1 nerve mostly, 2 exceptions', 13.5, anat5CPAL.ink, 'middle', '700'))
  const movers = [
    ['medial rectus', 'III', anat5CPAL.structure],
    ['inferior rectus', 'III', anat5CPAL.structure],
    ['superior rectus', 'III', anat5CPAL.structure],
    ['inferior oblique', 'III', anat5CPAL.structure],
    ['superior oblique', 'IV', anat5CPAL.accent],
    ['lateral rectus', 'VI', anat5CPAL.warn],
  ]
  let y = 66
  for (const [m, n, c] of movers) {
    p.push(anat5CRrect(170, y, 300, 44, 10, anat5CPAL.paper, c, 2))
    p.push(anat5CTxt(190, y + 28, m, 12, anat5CPAL.ink, 'start', '700'))
    p.push(anat5CRrect(490, y + 8, 60, 28, 8, anat5CPAL.white, c, 1.8))
    p.push(anat5CTxt(520, y + 28, n, 11, anat5CPAL.inkOnPaper, 'middle', '700'))
    y += 52
  }
  p.push(anat5CRrect(600, 90, 190, 120, 12, anat5CPAL.tintA, anat5CPAL.accent, 2))
  p.push(anat5CTxt(695, 118, 'SO4', 14, anat5CPAL.accent, 'middle', '700'))
  p.push(anat5CTxt(695, 140, 'the superior oblique', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(695, 156, 'belongs to IV alone', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(695, 186, 'LR6', 14, anat5CPAL.warn, 'middle', '700'))
  p.push(anat5CTxt(695, 204, 'the lateral rectus', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(695, 222, 'belongs to VI alone', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(410, 398, 'III supplies 6 minus 2: the census every palsy stem prices first', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CFig4(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'VII’s canal journey: the middle ear’s intimate honesty', 13.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CRrect(70, 80, 180, 80, 12, anat5CPAL.paper, anat5CPAL.mid, 2.2))
  p.push(anat5CTxt(160, 114, 'internal acoustic', 11.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(160, 132, 'meatus (with VIII)', 11.5, anat5CPAL.ink, 'middle'))
  p.push(anat5CArrow(255, 120, 320, 120, anat5CPAL.mid, 2.2))
  p.push(anat5CRrect(320, 80, 200, 80, 12, anat5CPAL.tintB, anat5CPAL.conn, 2.2))
  p.push(anat5CTxt(420, 108, 'the facial canal', 11.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(420, 126, 'above the oval window', 10.5, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CTxt(420, 144, 'the stapedius branch', 10, anat5CPAL.conn, 'middle'))
  p.push(anat5CArrow(525, 120, 590, 120, anat5CPAL.conn, 2.2))
  p.push(anat5CRrect(590, 80, 180, 80, 12, anat5CPAL.paper, anat5CPAL.accent, 2.2))
  p.push(anat5CTxt(680, 114, 'stylomastoid', 11.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(680, 132, 'foramen exit', 11.5, anat5CPAL.ink, 'middle'))
  p.push(anat5CRrect(320, 190, 200, 56, 10, anat5CPAL.paper, anat5CPAL.teal, 2))
  p.push(anat5CTxt(420, 214, 'chorda tympani crosses', 10.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(420, 232, 'the tympanic membrane', 10, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CArrow(420, 190, 420, 162, anat5CPAL.teal, 1.8))
  p.push(anat5CRrect(120, 280, 580, 96, 12, anat5CPAL.tintA, anat5CPAL.warn, 2))
  p.push(anat5CTxt(410, 310, 'the honesty: injury above the canal’s middle ear stretch loses taste and hyperacusis too', 11.5, anat5CPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5CTxt(410, 334, 'injury below it (Bell’s classic) is a face that droops with taste and hearing kept', 11.5, anat5CPAL.warn, 'middle'))
  p.push(anat5CTxt(410, 356, 'the canal’s geography is the prognosis’ geography', 10.5, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CTxt(410, 424, 'VIII ends in the inner ear; VII merely passes — 2 nerves, 1 meatus, 2 very different signs', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CSol1(o: { aria: string }): string {
  const W = 820
  const H = 420
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the nerve·to·foramen drill, drawn', 13, anat5CPAL.ink, 'middle', '700'))
  const drills: Array<[string, string, string]> = [
    ['I', 'cribriform plate', anat5CPAL.mid],
    ['II', 'optic canal', anat5CPAL.teal],
    ['III IV V1 VI', 'superior orbital fissure', anat5CPAL.teal],
    ['VII VIII', 'internal acoustic meatus', anat5CPAL.accent],
    ['IX X XI', 'jugular foramen', anat5CPAL.accent],
    ['XII', 'hypoglossal canal', anat5CPAL.warn],
  ]
  let y = 60
  for (const [n, d, c] of drills) {
    p.push(anat5CRrect(120, y, 220, 42, 10, anat5CPAL.paper, c, 2))
    p.push(anat5CTxt(240, y + 27, n, 12, anat5CPAL.ink, 'middle', '700'))
    p.push(anat5CArrow(345, y + 21, 430, y + 21, c, 2))
    p.push(anat5CRrect(430, y, 250, 42, 10, anat5CPAL.tintA, c, 1.8))
    p.push(anat5CTxt(555, y + 27, d, 11.5, anat5CPAL.inkOnPaper, 'middle'))
    y += 54
  }
  p.push(anat5CTxt(410, 396, 'twelve nerves through 6 doors: the drill is the matching, the map is 5.1’s', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CSol2(o: { aria: string }): string {
  const W = 820
  const H = 330
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the palsy walk: III, IV and VI priced side by side', 13, anat5CPAL.ink, 'middle', '700'))
  const pals: Array<[string, string, string, string]> = [
    ['III palsy', 'eye down and out · lid droops · pupil wide', anat5CPAL.accent, 'the mover of 4 and the lid’s lifter is out'],
    ['IV palsy', 'vertical double vision · head tilts to the good side', anat5CPAL.conn, 'the down·and·in mover (the superior oblique) is out'],
    ['VI palsy', 'the eye drifts inward (a convergent squint)', anat5CPAL.warn, 'the outward mover (the lateral rectus) is out'],
  ]
  let y = 60
  for (const [name, sign, c, why] of pals) {
    p.push(anat5CRrect(90, y, 640, 70, 12, anat5CPAL.paper, c, 2.2))
    p.push(anat5CTxt(115, y + 28, name, 12.5, c, 'start', '700'))
    p.push(anat5CTxt(115, y + 50, sign, 11, anat5CPAL.ink))
    p.push(anat5CTxt(500, y + 50, why, 10, anat5CPAL.tealInk, 'end'))
    y += 82
  }
  p.push(anat5CTxt(410, 306, 'three palsies, three postures: the census the ward reads at the door', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CSol3(o: { aria: string }): string {
  const W = 820
  const H = 360
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the 4 parasympathetic ganglia, each hanging on its carrier', 13, anat5CPAL.ink, 'middle', '700'))
  const gang: Array<[string, string, string, string]> = [
    ['ciliary', 'III', 'the pupil’s constrictor and the ciliary muscle', anat5CPAL.structure],
    ['pterygopalatine', 'VII', 'lacrimal, palatal and nasal glands', anat5CPAL.teal],
    ['submandibular', 'VII', 'the submandibular and sublingual glands', anat5CPAL.conn],
    ['otic', 'IX', 'the parotid — 5.2’s relay', anat5CPAL.accent],
  ]
  let y = 60
  for (const [g, n, target, c] of gang) {
    p.push(anat5CRrect(110, y, 190, 52, 10, anat5CPAL.paper, c, 2))
    p.push(anat5CTxt(205, y + 24, g, 12, anat5CPAL.ink, 'middle', '700'))
    p.push(anat5CTxt(205, y + 42, 'ganglion', 10, anat5CPAL.tealInk, 'middle'))
    p.push(anat5CRrect(330, y + 10, 70, 32, 8, anat5CPAL.white, c, 1.8))
    p.push(anat5CTxt(365, y + 31, n, 11, anat5CPAL.inkOnPaper, 'middle', '700'))
    p.push(anat5CArrow(400, y + 26, 470, y + 26, c, 2))
    p.push(anat5CTxt(480, y + 31, target, 11, anat5CPAL.ink))
    y += 64
  }
  p.push(anat5CTxt(410, 336, '4 ganglia, 3 carriers: III and VII and IX lantern their way down the head', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

export const lessonAnat503: Lesson = {
  id: 'anat-the-twelve-nerves-walked-with-their-signs',
  number: '5.3',
  title: 'The Twelve Nerves Walked with Their Signs',
  concepts: [
    'cranial nerves',
    'corneal reflex',
    'parasympathetic ganglia',
    'extraocular muscles',
    'Bell palsy',
    'chorda tympani',
  ],
  objectives: [
    'Walk all 12 cranial nerves with exit, distribution and the injury sign each leaves.',
    'Derive the SO4·LR6 census and read the three eye·mover palsies at a glance.',
    'Split the trigeminal’s 3 divisions and price the corneal reflex’s afferent·efferent pair.',
    'Trace VII’s canal journey and the chorda tympani’s middle·ear honesty.',
    'Hang the 4 parasympathetic ganglia on their carrier nerves and close the autonomic loop.',
  ],
  prerequisites: ['anat-the-parotids-facial-nerve-craft'],
  blocks: [
    { kind: 'para', text: '5.1 drilled the doors; 5.2 crafted the gland that owns one nerve. Now the walk meets all twelve — every cranial nerve taken once with three questions: where does it exit, what does it distribute, and what sign does it leave when injured. The census is the exam’s most constant register because every stem prices the same trio. The map is already built: 4 nerves cross the superior orbital fissure, 2 share the internal acoustic meatus, 3 share the jugular foramen, and the rest own doors of their own. This lesson walks the twelve in order, signs first, and hangs the autonomic lanterns where they belong.' },
    { kind: 'heading', text: 'The walk’s contract' },
    { kind: 'callout', tone: 'definition', title: 'Cranial nerves', text: 'The 12 paired nerves that leave the brainstem and skull to serve the head and neck — three of them pure sensory, five effectively motor, four mixed — each with a named exit, a named territory, and a named injury sign.' },
    { kind: 'para', text: 'The contract is honest about the numbering. I and II attach to the forebrain rather than the brainstem, but the census counts them anyway. The exits table was 5.1’s map: I through the cribriform plate, II through the optic canal, III, IV and VI with V’s ophthalmic division through the superior orbital fissure, V2 through the foramen rotundum, V3 through the foramen ovale, VII and VIII through the internal acoustic meatus, IX, X and XI through the jugular foramen, XII through the hypoglossal canal. Eleven doors, twelve nerves, one table — the walk reads the table aloud and then prices each nerve’s territory.' },
    { kind: 'figure', caption: 'Figure 1 · The twelve exits mapped on the skull base: 1 nerve in the anterior fossa, 5 in the middle, 6 in the posterior.', svg: anat5CFig1({ aria: 'the twelve cranial nerve exits mapped on the skull base in three fossa bands with numbered badges' }) },
    { kind: 'heading', text: 'The eye movers' },
    { kind: 'para', text: 'The orbit holds 6 extraocular muscles — 4 recti and 2 obliques — and the census of their supply is the famous SO4·LR6: the *superior oblique* belongs to IV alone, the *lateral rectus* to VI alone, and all the rest — medial rectus, inferior rectus, superior rectus, inferior oblique — to III. III also lifts the eyelid and carries the pupil’s constrictor through the ciliary ganglion. The census is best derived, not memorized: III owns most of the orbit’s movers because it is the orbit’s great motor; IV and VI are the two specialists whose jobs are so directional they earned their own nerves. The three palsy postures follow from the census and are the exam’s favorite trio. An III palsy puts the eye down and out with the lid drooping and the pupil wide — the mover of 4 and the lid’s lifter and the pupil’s brake all lost together. An IV palsy costs the down·and·in look, so the patient tilts the head away from the weak side to keep the eyes level, and the double vision is vertical. A VI palsy lets the eye drift inward — the convergent squint — because the outward mover is out. Three postures, three nerves, read at the door.' },
    { kind: 'figure', caption: 'Figure 2 · The SO4·LR6 census: 6 movers drawn, III’s 4 named, the 2 exceptions flagged.', svg: anat5CFig3({ aria: 'the six extraocular muscles each labelled with its nerve, four to third nerve and the two exceptions to fourth and sixth' }) },
    { kind: 'para', text: 'IV carries two honesties the register loves. It is the only nerve to leave the dorsal brainstem — every other cranial nerve exits ventrally or laterally — and it crosses within the skull before its long ride, which prices its vulnerability. VI carries the other honesty: it has the longest course inside the subarachnoid space of any cranial nerve, climbing the clivus before turning into the cavernous sinus. Raised intracranial pressure stretches that long course first, so a convergent squint without a local cause is a neurological warning, not an eye problem. The exam prices both honesties as the exceptions to the ordinary walk.' },
    { kind: 'callout', tone: 'insight', title: 'Why the palsy trio reads at the door', text: 'Each posture is the muscle census wearing its injury: remove the mover and the eye rests where its remaining muscles pull. The ward reads III as down·and·out, IV as the tilt, VI as the inward drift — three postures derived, not memorized.' },
    { kind: 'heading', text: 'The face and the ear' },
    { kind: 'para', text: 'V is the face’s great sensory census with 3 divisions: V1 ophthalmic through the superior orbital fissure, V2 maxillary through the rotundum, V3 mandibular through the ovale — V3 also carrying the chewing muscles’ motor. V1 is the corneal reflex’s afferent: a wisp of cotton on the cornea travels V1 to the brainstem, and the blink returns through VII to the orbicularis oculi. The reflex pairs two nerves the exam loves to split: a numb cornea that still blinks when touched on the other side prices V1; a touch felt but never blinked prices VII. The corneal census is thus the cleanest two·nerve test in the head.' },
    { kind: 'para', text: 'VII is the face’s great motor — and 5.2’s gland nerve. Its exit is the internal acoustic meatus with VIII, then the facial canal through the middle ear’s wall, then the stylomastoid foramen into the parotid’s box. Along the canal it drops 2 honesties: the stapedius branch (the tiny muscle that damps the ossicle chain — its loss makes sounds painfully loud, the hyperacusis census) and the chorda tympani, which crosses the tympanic membrane carrying taste from the anterior two·thirds of the tongue and the submandibular relay. The canal’s geography is the prognosis’ geography: injury above the middle·ear stretch loses taste and hyperacusis with the face; the classic Bell palsy below it droops the face while taste and hearing are kept.' },
    { kind: 'figure', caption: 'Figure 3 · VII’s canal journey: meatus with VIII, the canal above the oval window with the stapedius branch, the chorda tympani crossing, the stylomastoid exit.', svg: anat5CFig4({ aria: 'the facial nerve journey from the internal acoustic meatus through the facial canal above the oval window with the chorda tympani branch crossing the tympanic membrane to the stylomastoid foramen' }) },
    { kind: 'callout', tone: 'warn', title: 'Bell palsy priced', text: 'The classic Bell palsy is a VII lesion below the canal’s middle·ear stretch: the whole half of the face droops, the eye will not shut, the forehead will not wrinkle — and taste and hearing survive. Forehead sparing instead reads as a stroke: the forehead’s cortical supply is double, the nuclear supply single. One reflex, two honesties, both examinable.' },
    { kind: 'para', text: 'VIII is the meatus’s other tenant and the inner ear’s census: the cochlear half hears, the vestibular half balances. Its injury is deafness with tinnitus and vertigo — the sign pair that names the nerve, because VII passing the same meatus leaves a face, not an ear. The two nerves sharing one door make the meatus the exam’s cleanest discriminator: a lesion here that keeps the face and costs the ear is VIII; one that costs both prices the meatus itself, as a tumour growing between the tenants would.' },
    { kind: 'heading', text: 'The swallowers and the tongue' },
    { kind: 'para', text: 'IX, X, XI and XII are the neck’s four, and their signs are the exam’s cleanest matches. IX carries the posterior third’s taste and the gag reflex’s afferent — touch the tonsil’s side and the gag runs IX in, X out. X is the swallow’s great motor: its palsy hoarsens the voice and drops the palate on the injured side, so the uvula — hanging from the good side’s intact lift — deviates away from the lesion. XI is the shoulder census: its palsy wastes the trapezius and the sternocleidomastoid, and the shoulder drops while the head cannot turn with its old force against resistance. XII is the tongue census: its palsy wastes the tongue’s own side, and on protrusion the tongue deviates toward the lesion — the weak side pushes less, the strong side pushes it over.' },
    { kind: 'para', text: 'X deserves one honesty beyond the neck: it is the parasympathetic giant of the body, riding from the neck into chest and abdomen — the lung’s cough census, the heart’s slowing census, the gut’s peristalsis census all ride X. The head·and·neck exam prices its neck signs, but the whole·body exam prices its reach. And IX prices its own honesty: the carotid sinus’s baroreceptor census rides IX as well — the reflex that slows the heart when the neck’s pressure receptors are squeezed. The neck’s four are thus not only swallowers; they are the body’s autonomic doorway.' },
    { kind: 'callout', tone: 'insight', title: 'The uvula and the tongue: away and toward', text: 'The two deviation signs are the walk’s favorite trap. The uvula deviates AWAY from the injured X (the good side lifts it across); the tongue deviates TOWARD the injured XII (the weak side cannot hold its own ground). Away for the palate, toward the tongue — the census in two words.' },
    { kind: 'para', text: 'The autonomic lanterns close the walk. Four parasympathetic ganglia hang on 3 carriers: the ciliary on III (the pupil’s constrictor and the ciliary muscle for near focus), the pterygopalatine and submandibular both on VII (lacrimal, palatal, nasal; submandibular and sublingual), and the otic on IX (the parotid — 5.2’s relay replayed). Each ganglion sits beside its target and posts the postganglionic fibres the last mile. The census turns the reflexes and secretions of the head into one wired family: touch the cornea (V1 in, VII out), taste the front of the tongue (VII’s chorda), taste the back (IX), water the eye (VII), water the mouth (VII then IX). The lanterns are the census’s punctuation.' },
    { kind: 'figure', caption: 'Figure 4 · The 4 parasympathetic ganglia, each hanging on its carrier nerve with its target named.', svg: anat5CSol3({ aria: 'the four parasympathetic ganglia each shown hanging from its carrier nerve with target organs named' }) },
    { kind: 'example', title: 'Reading a mixed·nerve lesion at the bedside', steps: [
      '(i) The patient droops on one whole half of the face, forehead included, and says food pools in the cheek.',
      '(ii) Taste is tested: the anterior two·thirds is lost on that side — the chorda tympani rides with the face.',
      '(iii) Sounds are painfully loud in that ear — the stapedius branch died with the taste.',
      '(iv) The census locates the lesion above the middle·ear stretch of the facial canal, not the classic Bell level.',
      '(v) The canal’s geography is the prognosis’ geography: the higher the injury, the more the census carries.',
    ] },
    { kind: 'table', caption: 'The twelve at a glance: exit, territory, sign', head: ['Nerve', 'Exit', 'Territory', 'Sign when injured'], rows: [
      ['I olfactory', 'cribriform plate', 'smell', 'anosmia'],
      ['II optic', 'optic canal', 'vision', 'blindness; the afferent pupil'],
      ['III oculomotor', 'superior orbital fissure', 'eye movers plus lid and pupil', 'down·and·out eye, ptosis, wide pupil'],
      ['IV trochlear', 'superior orbital fissure', 'superior oblique', 'vertical diplopia, head tilt'],
      ['V trigeminal', 'fissure · rotundum · ovale', 'face sensation, chewing', 'facial numbness; weak bite'],
      ['VI abducens', 'superior orbital fissure', 'lateral rectus', 'convergent squint'],
      ['VII facial', 'internal acoustic meatus', 'expression, taste, glands', 'Bell palsy, hyperacusis, dry eye'],
      ['VIII vestibulocochlear', 'internal acoustic meatus', 'hearing and balance', 'deafness, tinnitus, vertigo'],
      ['IX glossopharyngeal', 'jugular foramen', 'posterior taste, gag in', 'gag lost on the touched side'],
      ['X vagus', 'jugular foramen', 'palate, larynx, the chest', 'hoarseness, uvula away'],
      ['XI accessory', 'jugular foramen', 'shoulder muscles', 'shoulder drop, weak head turn'],
      ['XII hypoglossal', 'hypoglossal canal', 'tongue movement', 'tongue toward the lesion'],
    ] },
    { kind: 'derivation', title: 'The corneal reflex priced as a two·nerve test', statement: 'The reflex is argued from the census, not memorized.', steps: [
      { label: 'Stimulus', explanation: 'A wisp on the cornea travels V1, the ophthalmic division, into the brainstem — the afferent arm.' },
      { label: 'Switch', explanation: 'The brainstem links the afferent to both facial nuclei — the reflex blinks both eyes consensually.' },
      { label: 'Motor', explanation: 'The blink returns through VII to the orbicularis oculi — the efferent arm.' },
      { label: 'Readout', explanation: 'Touch felt but not blinked prices VII; touch not felt prices V1; both eyes failing together prices the brainstem link.' },
    ], result: '$\\text{V1 in} \\to \\text{brainstem} \\to \\text{VII out: the corneal census closes both eyes}$' },

    { kind: 'formula', name: 'the walk’s contract', latex: '\\text{nerve} = \\text{door} + \\text{territory} + \\text{sign}', note: 'Three questions per nerve: the exit from 5.1’s map, the territory the ward tests, the sign the injury leaves. The table is the exam’s constant register because the three columns are.' },
    { kind: 'heading', text: 'The mixed four, walked whole' },
    { kind: 'para', text: 'The walk now gives the great mixed four their whole paragraphs, because their censuses are the wards’ daily bread. V walks the face’s sensation in three floors: V1 the forehead and the cornea, V2 the cheek and the upper lip, V3 the jaw’s skin and the tongue’s front floor — and V3 alone carries motor, the chewing muscles’ census. A V3 palsy weakens the bite and numbs the jaw’s floor; a V2 palsy numbs the cheek and the upper teeth; a V1 palsy blots the cornea’s warning. The three floors are the exam’s favorite sensory map, and the corneal reflex above is the floor that pairs with VII.' },
    { kind: 'para', text: 'VII walks the face’s motion and taste as one journey: the meatus with VIII, the canal above the oval window dropping the stapedius and the chorda tympani, the stylomastoid foramen into 5.2’s gland, the goose’s foot across the face. The census prices the journey because every stage leaves a different signature: the meatus takes hearing with the face, the canal takes taste and damping, the foramen onward takes the face alone. The exam’s VII stems are geography stems — where does the face droop alone, where with taste, where with hyperacusis — and the canal’s answer is always the same table. IX walks a short territory with a long reach: the posterior third’s taste, the gag’s afferent arm, the stylopharyngeus’s lift, the carotid sinus’s pressure report, and 5.2’s relay to the parotid. Its exam census is the reflex pair — IX in, X out — and its honest stem is the middle·ear neighbour: IX gives the tympanic plexus its sensory branch, so an middle·ear disease can dull the throat’s taste side. The short nerve keeps its own honesty: a gag that dies on one side with a hoarse voice next door prices IX and X together at the jugular’s door.' },
    { kind: 'para', text: 'X walks the longest territory of the twelve: the palate’s lift and the larynx’s voice in the neck, then the chest’s lungs and heart, then the gut’s march to the colon’s bend. The neck prices two signs — hoarseness and the uvula away — and the body prices the rest: the cough reflex’s afferent census rides X, the heart’s slowing rides X, the gut’s peristalsis rides X. Its recurrent branch is the swallow’s most surgical fibre and 5.4’s whole subject: the nerve that hooks the arch, climbs in the groove, and supplies every intrinsic laryngeal muscle but one. The mixed four end where the surgical honesty begins.' },
    { kind: 'para', text: 'The cavernous sinus closes the section with its own crowded census, because the walk’s four eye nerves and two face divisions all pass through its walls. Inside the sinus run III, IV, V1, V2 and VI beside the internal carotid artery; outside its wall sits the pituitary beneath. The exam prices the crowd as stems: a sinus thrombosis takes the eye movers and the forehead’s sensation together; a pituitary tumour climbing into the sinus takes the same crowd from below. The orbit’s nerves, the face’s divisions and the carotid share one room — the census that explains why a cavernous lesion reads as so many nerves at once.' },
    { kind: 'derivation', title: 'The gag reflex priced as a two·nerve test', statement: 'The gag is argued from the census exactly as the cornea was.', steps: [
      { label: 'Stimulus', explanation: 'A touch on the posterior tongue or tonsil side travels IX into the brainstem — the afferent arm.' },
      { label: 'Switch', explanation: 'The brainstem links IX’s afferent to the vagal motor nuclei.' },
      { label: 'Motor', explanation: 'The gag returns through X: the palate lifts and the pharynx contracts — the efferent arm.' },
      { label: 'Readout', explanation: 'Touch felt but no gag prices X; no gag with numbness prices IX; both sides dead together prices the brainstem link.' },
    ], result: '$\\text{IX in} \\to \\text{brainstem} \\to \\text{X out: the gag closes both arms}$' },
    { kind: 'example', title: 'Localizing a jugular·foramen lesion', steps: [
      '(i) The voice is hoarse and the palate sags on one side — X’s neck census.',
      '(ii) The gag dies when that tonsil side is touched but the patient feels it — IX’s afferent gone.',
      '(iii) The shoulder drops and the head turn weakens — XI’s trapezius and sternocleidomastoid.',
      '(iv) Hearing is kept and the face moves — the meatus’s tenants are safe, doors apart.',
      '(v) The census pins the lesion where IX, X and XI share one door: the jugular foramen.',
    ] },
    { kind: 'table', caption: 'The two deviations and the two reflexes', head: ['Test', 'Afferent', 'Efferent', 'The readout'], rows: [
      ['Corneal reflex', 'V1', 'VII', 'felt but not blinked prices VII'],
      ['Gag reflex', 'IX', 'X', 'felt but not gagged prices X'],
      ['Uvula at rest', '—', 'X', 'deviates away from the injured side'],
      ['Tongue protrusion', '—', 'XII', 'deviates toward the injured side'],
    ] },
    { kind: 'list', marker: 'roman', items: [
      'The mixed four: V the face’s floors, VII the face’s journey, IX the short reach, X the long reach.',
      'The cavernous crowd: III, IV, V1, V2 and VI share the sinus walls with the carotid.',
      'The two reflexes: cornea V1→VII, gag IX→X — both priced by the felt·but·silent test.',
      'The two deviations: uvula away (X), tongue toward (XII).',
    ] },
    { kind: 'para', text: 'The dry mouth closes the census with its last honesty, because the secretomotor half of the walk is examinable from both ends. A dry mouth with both papillas dry and tears flowing prices a systemic census — fever, dehydration, the medicines the ward chart carries. A dry mouth on one side with a wet eye and a tongue that tastes the front poorly prices VII’s relay below the pterygopalatine lantern — the submandibular switch. And a dry mouth with the ear’s floor numb prices IX’s relay: the otic lantern out, the parotid dry, the auriculotemporal silent. Three dry readings, three doors — the census that turns a complaint into an address.' },
    { kind: 'para', text: 'The walk also owes the honest naming of what it is not. A cranial·nerve table is not a brainstem table: the nuclei sit inside the brainstem, the nerves outside, and a lesion can take the nuclei with the corticospinal tract beside them — the alternating hemiplegia stems the neurology exam prices. Nor is the table a spinal·nerve table: the head’s census ends at the neck’s own C1 to C4, whose sensory floors the trigeminal’s neck overlap prices. The twelve are the head’s nerves; the brainstem and the cord are their rooms. The census keeps its borders honestly, and the exam keeps its stems inside them.' },
    { kind: 'para', text: 'The pressure honesty is worth its own closing paragraph because it binds the walk to 5.1’s doors. The exits table named where each nerve leaves; the pressure census asks where each nerve can be squeezed between its door and its target. III, IV and VI squeeze together in the cavernous sinus and at the superior orbital fissure; VII squeezes alone in its canal; IX, X and XI squeeze together at the jugular foramen and in the retrocochlear angle where the meatus’s neighbours sit. The ward’s stems read these squeezes as syndromes — cavernous, canal, jugular, angle — and every syndrome is the exits map wearing pressure. The census closes where it began: the doors, the rooms between, and the signs when the rooms crowd.' },
    { kind: 'para', text: 'And the tongue’s own honesty deserves its closing line, because XII’s census is the walk’s most quoted and most misquoted. Protrusion asks the tongue to push; the genioglossus is the pusher; the injured side’s push fails; the tip swings toward the lesion. But ask the patient to rest the tongue on the floor of the mouth and the waste tells the same story without the push: the hemiatrophy sits on the injured side, fasciculating in chronic lesions. The push prices the nerve’s function; the waste prices its time. Both rows belong to XII, and the stem that prints both is the stem that was written from the ward. The meatus’s room also prices its tumour, because the vestibular schwannoma is the census’s slow tenant. It grows from VIII’s sheath inside the meatus, and the census reports in order: hearing first (VIII’s cochlear fibres squeezed), then the face (VII stretched against the meatus wall), then the trigeminal’s touch (V1 numbed as the tumour reaches the angle), and finally the long·pressure signs. The exam prints the early rows; the ward prints the late ones. The tenant is benign and slow, but its address is crowded — the meatus that held 2 nerves holds the census’s most surgical tumour.' },
    { kind: 'heading', text: 'The signs table priced' },
    { kind: 'para', text: 'The exam corner prices the table as stems. The matching stems ask nerve for door: 4 through the fissure, 2 through the meatus, 3 through the jugular. The posture stems ask the eye trio: down·and·out for III, the tilt for IV, the inward drift for VI. The reflex stems ask the pairs: cornea V1·in VII·out, gag IX·in X·out. The deviation stems ask the two directions: uvula away for X, tongue toward for XII. And the canal stems ask VII’s geography: above the middle·ear stretch loses taste and hyperacusis, below keeps them. Every stem is a row of the table wearing clothes.' },
    { kind: 'table', caption: 'The mixed four at a glance', head: ['Nerve', 'Head census', 'Body census', 'The signature stem'], rows: [
      ['V trigeminal', '3 sensory floors + chewing', 'none', 'numb floor + weak bite names the division'],
      ['VII facial', 'expression, taste, glands, damping', 'none', 'droop + taste + hyperacusis localizes the canal'],
      ['IX glossopharyngeal', 'posterior taste, gag in, sinus', 'none', 'the gag dies on the touched side'],
      ['X vagus', 'palate, larynx', 'lungs, heart, gut', 'hoarseness + uvula away'],
    ] },
    { kind: 'para', text: 'The table’s last column is the lesson’s exam theory in one row each: every stem is a signature wearing clothes. The signature is derived from the census — the floors, the canal, the reflex arms, the deviations — and the derivation is why the census is taught instead of memorized. A student who can rebuild the table from the census can answer any stem the exam invents; a student who memorized the table can answer the ones already printed. The library’s honesty prices the first student, and the twelve walk again as the drill.' },
    { kind: 'para', text: 'One honesty the table demands: the census is a map of the whole nerve, not of every fibre. VII’s motor census is the face, but its intermediate root carries taste and gland fibres; X’s neck census is the palate and larynx, but its thoracic census rides on. The exam prices the dominant territory; the ward prices the exceptions; and the student who walks the nerve whole prices both at once. Both honours are paid by walking the nerve whole — exit, territory, sign — which is why the walk’s contract asked three questions and refused to stop at one. The table earns its constancy honestly: it is checked at every ward door and every exam desk, and it has never once needed a rewrite — only a reader.' },
    { kind: 'list', marker: 'roman', items: [
      '4 nerves through the superior orbital fissure: III, IV, V1 and VI.',
      '2 nerves through the internal acoustic meatus: VII and VIII.',
      '3 nerves through the jugular foramen: IX, X and XI.',
      '6 extraocular muscles: III owns 4, IV owns the superior oblique, VI owns the lateral rectus.',
      '4 parasympathetic ganglia on 3 carriers: ciliary on III, pterygopalatine and submandibular on VII, otic on IX.',
    ] },
    { kind: 'terms', items: [
      { term: 'SO4·LR6', def: 'The eye·mover census: the superior oblique belongs to IV, the lateral rectus to VI, all the rest to III.' },
      { term: 'Corneal reflex', def: 'The two·nerve blink: V1 afferent, VII efferent — felt but not blinked prices VII, not felt prices V1.' },
      { term: 'Chorda tympani', def: 'VII’s middle·ear branch: taste from the anterior two·thirds and the submandibular relay, crossing the tympanic membrane.' },
      { term: 'Hyperacusis', def: 'Sounds painfully loud: the stapedius branch of VII is out, and the ossicle chain damps nothing.' },
      { term: 'Bell palsy', def: 'The classic peripheral VII palsy: the whole half of the face droops with the forehead included, taste and hearing kept.' },
      { term: 'Alternating hypoglossal honesty', def: 'On protrusion the tongue deviates toward the injured XII — the weak side loses its own push.' },
    ] },
    { kind: 'terms', items: [
      { term: 'V1 ophthalmic', def: 'The trigeminal’s first floor: forehead, cornea and the nose’s bridge — the corneal reflex’s afferent arm.' },
      { term: 'V2 maxillary', def: 'The second floor: cheek, upper lip and upper teeth — through the foramen rotundum.' },
      { term: 'V3 mandibular', def: 'The third floor with the motor: jaw skin, tongue’s front floor and the chewing muscles — through the foramen ovale.' },
      { term: 'Stapedius', def: 'VII’s tiny damping muscle on the ossicle chain; its loss is hyperacusis, sounds painfully loud.' },
      { term: 'Carotid sinus reflex', def: 'The pressure census of the neck: the sinus reports through IX, the heart slows through X.' },
      { term: 'Cavernous sinus syndrome', def: 'The crowded·room lesion: eye movers and face divisions fail together, with the carotid in the same room.' },
    ] },
    { kind: 'para', text: 'The walk closes with its own honest summary. Twelve nerves, three questions each: the census fits on one page because the exam fits it on one page. The exits were 5.1’s doors; the territories are the head’s registers; the signs are the wards’ postures. And one nerve of the twelve — X — has already been met with its neck duty and now waits at the neck’s rooms for the honesty it prices best: the recurrent laryngeal nerve, the swallow’s most surgical fibre. 5.4 takes it, with the thyroid that threatens it and the larynx that voices it.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG, FMGE and USMLE Step 1 all walk this lesson’s table as stems: which nerve through which door, which palsy gives which posture, which reflex pairs which nerves, which direction the uvula or the tongue deviates. The honest stem frames a ward picture — a convergent squint with raised pressure, a drooping face with taste kept, a shoulder that drops after a neck node biopsy — and asks for the census row. No specific paper is claimed; the census is priced as every examiner prices it.' },
    {
      kind: 'exercises',
      title: 'The twelve·nerve drills: 15',
    sets: [
      { level: 'L1', questions: [
        { q: 'Name the nerve that exits through each: cribriform plate, optic canal, hypoglossal canal.',
          solution: [
            'Setup: three doors, three solo nerves — take the doors in order.',
            'Now the cribriform: I, the olfactory, through the plate’s filaments.',
            'So the optic canal: II with the ophthalmic artery.',
            'Check the hypoglossal canal: XII alone to the tongue.',
            'Hence I, II, XII — three doors, three owners.',
          ],
          answer: 'Cribriform: I. Optic canal: II. Hypoglossal canal: XII.' },
        { q: 'Which 4 nerves cross the superior orbital fissure?',
          solution: [
            'Setup: the fissure is the orbit’s busiest door, so count its nerves.',
            'Now the movers: III and IV and VI, the eye’s three motor nerves.',
            'So the sensory: V1, the ophthalmic division of V.',
            'Check the vein: the superior ophthalmic vein crosses too, but it is not a nerve.',
            'Hence III, IV, V1, VI — 4 nerves through the fissure.',
          ],
          answer: 'III, IV, V1 and VI.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive the SO4·LR6 census and name the 4 muscles III supplies.',
          solution: [
            'Setup: the orbit has 6 movers, so split them by nerve.',
            'Now the exceptions: the superior oblique to IV, the lateral rectus to VI.',
            'So III owns the rest: medial rectus, inferior rectus, superior rectus, inferior oblique.',
            'Check the extras: III also lifts the lid and constricts the pupil.',
            'Hence SO4·LR6: III supplies 6 minus 2.',
          ],
          answer: 'III supplies medial rectus, inferior rectus, superior rectus and inferior oblique; IV has the superior oblique, VI the lateral rectus.' },
        { q: 'Which 2 nerves share the internal acoustic meatus, and what sign tells them apart?',
          solution: [
            'Setup: the meatus holds a pair, so name them and split the signs.',
            'Now VII: the face’s nerve, passing through toward its canal.',
            'So VIII: the inner ear’s nerve, ending there.',
            'Check the discriminator: a lesion that keeps the face but costs the ear prices VIII.',
            'Hence VII and VIII share the door; the face·ear split tells them apart.',
          ],
          answer: 'VII and VIII; ear signs without face signs price VIII, face signs without ear signs price VII.',
          figures: [{ caption: 'Figure 5 (solution) · The nerve·to·foramen drill: twelve nerves through 6 doors.', svg: anat5CSol1({ aria: 'the nerve to foramen matching drill with six rows of nerves and their doors' }) }] },
        { q: 'Name the jugular foramen’s 3 nerves and each one’s headline sign.',
          solution: [
            'Setup: the jugular trio is the neck’s four minus one, so take them in order.',
            'Now IX: the gag’s afferent — its loss kills the reflex on the touched side.',
            'So X: the voice’s nerve — hoarseness and the uvula pulled away.',
            'Check XI: the shoulder’s nerve — the shoulder drops, the head turns weakly.',
            'Hence IX gag·in, X voice·out, XI shoulder·down: the trio priced.',
          ],
          answer: 'IX (gag afferent lost), X (hoarseness, uvula away), XI (shoulder drop, weak head turn).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the corneal reflex through both nerves and say what a felt·but·unblinked touch means.',
          solution: [
            'Setup: the reflex has an afferent and an efferent, so name both.',
            'Now the afferent: the wisp travels V1 into the brainstem.',
            'So the efferent: both eyes blink through VII to the orbicularis oculi.',
            'Check the readout: felt but not blinked prices the efferent, VII.',
            'Hence V1 in, VII out — and the unblinked touch is VII’s verdict.',
          ],
          answer: 'V1 carries the touch in, VII blinks both eyes out; felt·but·unblinked prices VII.' },
        { q: 'Why does the tongue deviate toward the injured side on protrusion?',
          solution: [
            'Setup: protrusion is a push, so ask which side pushes.',
            'Now the healthy tongue: both XII·supplied halves push straight.',
            'So the injured side: its genioglossus pushes weakly.',
            'Check the balance: the strong side’s push now wins, and the tip swings toward the weak side.',
            'Hence the tongue points toward the lesion — the weak side loses its own ground.',
          ],
          answer: 'The weak half cannot push, the strong half pushes unopposed, and the tip swings toward the injured side.' },
        { q: 'Contrast a VI palsy with an III palsy at the door.',
          solution: [
            'Setup: both are eye·mover palsies, so split them by census.',
            'Now VI: the outward mover alone is out, so the eye drifts inward — a convergent squint.',
            'So III: the mover of 4 plus lid plus pupil is out, so the eye rests down and out.',
            'Check the pupil: wide in III (the constrictor rides III), quiet in VI.',
            'Hence the inward drift with quiet pupil is VI; down·and·out with wide pupil is III.',
          ],
          answer: 'VI: convergent squint, pupil spared. III: eye down·and·out with ptosis and a wide pupil.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Trace VII’s journey and locate a lesion that costs taste and hyperacusis with the face.',
          solution: [
            'Setup: VII’s journey has 3 stages, so walk them and test each branch.',
            'Now the meatus: VII enters with VIII.',
            'So the canal: above the oval window it drops the stapedius branch — its loss is hyperacusis.',
            'Check the chorda: it crosses the tympanic membrane — its loss is anterior taste.',
            'Hence a lesion above the middle·ear stretch costs face plus taste plus damping; the location is the canal’s upper stretch.',
          ],
          answer: 'A facial·canal lesion above the middle·ear stretch: face palsy with taste loss and hyperacusis together.',
          figures: [{ caption: 'Figure 6 (solution) · VII’s canal journey with the branch points that localize the lesion.', svg: anat5CFig4({ aria: 'the facial canal journey showing where the stapedius branch and chorda tympani leave, localizing injuries' }) }] },
        { q: 'Explain why the uvula deviates away from the injured X.',
          solution: [
            'Setup: the uvula hangs from the palate’s lift, so ask which side lifts.',
            'Now the healthy side: its levator lifts the palate and pulls the uvula across.',
            'So the injured side: the lift fails and the uvula rests away from it.',
            'Check the voice: the same lesion hoarsens the larynx X supplies.',
            'Hence uvula away, voice hoarse — the X census in two signs.',
          ],
          answer: 'The intact side’s levator pulls the uvula across the midline, away from the injured side.' },
        { q: 'A patient with raised intracranial pressure develops a convergent squint. Price the census.',
          solution: [
            'Setup: the pressure asks which nerve it stretches first, so recall the long courses.',
            'Now VI: the longest subarachnoid course of any cranial nerve, climbing the clivus.',
            'So the stretch: VI fails first, and the outward mover is out.',
            'Check the posture: the eye drifts inward — the convergent squint named.',
            'Hence a false·localizing VI palsy: the pressure, not the orbit, wrote the sign.',
          ],
          answer: 'Raised pressure stretches VI’s long course first — a false localizing convergent squint.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Hang the 4 parasympathetic ganglia on their carriers with each one’s target.',
          solution: [
            'Setup: the lanterns are 4 on 3 carriers, so take the carriers in order.',
            'Now III: the ciliary ganglion posts to the pupil’s constrictor and the ciliary muscle.',
            'So VII: two lanterns — pterygopalatine to lacrimal and palatal glands, submandibular to the submandibular and sublingual glands.',
            'Check IX: the otic ganglion posts to the parotid — 5.2’s relay replayed.',
            'Hence ciliary·III, pterygopalatine·VII, submandibular·VII, otic·IX: the census closed.',
          ],
          answer: 'Ciliary on III (pupil, focus); pterygopalatine and submandibular on VII (lacrimal, palatal, salivary); otic on IX (parotid).',
          figures: [{ caption: 'Figure 7 (solution) · The 4 ganglia and their 3 carriers, drawn as lanterns.', svg: anat5CSol3({ aria: 'the four parasympathetic ganglia hanging from carriers three seven and nine with targets named' }) }] },
        { q: 'Split a forehead·sparing facial weakness from a Bell palsy by census.',
          solution: [
            'Setup: the forehead is the discriminator, so ask why.',
            'Now the cortical truth: the forehead’s upper·face muscles get inputs from both hemispheres.',
            'So a stroke: the hemisphere’s loss is backfilled by the other side — the forehead is spared.',
            'Check the nuclear truth: a peripheral VII lesion takes the whole half, forehead included.',
            'Hence forehead sparing reads as a stroke; forehead included reads as Bell — the census splits the stem.',
          ],
          answer: 'Forehead sparing prices a central lesion (stroke); forehead included prices a peripheral VII (Bell palsy).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the whole twelve·nerve census into one bedside pass and price each station.',
          solution: [
            'Setup: the bedside pass walks the table’s rows, so order the commands.',
            'Now the senses: smell, vision, and the face’s three divisions.',
            'So the movers: the eye trio’s postures, then the face’s commands, then hearing and balance.',
            'Check the swallowers: gag in and out, voice and uvula, shoulders, tongue protrusion.',
            'Hence the pass is the table read aloud: 12 nerves, 3 questions, 1 page.',
          ],
          answer: 'Smell, vision, eye postures, face sensation and commands, hearing, gag, voice, uvula, shoulders, tongue — the table as a bedside pass.' },
        { q: 'Why is the twelve·nerve table the exam’s most constant register? Argue from the census design.',
          solution: [
            'Setup: constancy asks for design, so argue from the three questions.',
            'Now the exits: 5.1’s doors are fixed anatomy — one answer each, never argued.',
            'So the territories: each nerve owns a named register the wards test every day.',
            'Check the signs: each injury leaves a named posture or loss — the ward’s readout.',
            'Hence exits, territories, signs: three fixed columns make one exam·proof table.',
          ],
          answer: 'Fixed exits, named territories, named signs — three stable columns make the census constant across every exam.' },
      ] },
    ],
    },
    {
      kind: 'quiz',
      title: 'The twelve·nerve quiz: 5 pins',
    items: [      {
        q: 'A patient’s right eye rests down and out, the lid droops, and the pupil is wide. Which nerve is injured?',
        options: ['the trochlear nerve', 'the abducens nerve', 'the oculomotor nerve', 'the optic nerve', 'the ophthalmic division'],
        answer: 2,
        explain: 'Down·and·out with ptosis and a wide pupil is the III palsy trio — row (c): the mover of 4 muscles, the lid’s lifter and the pupil’s constrictor all ride III. (a) IV’s palsy gives vertical diplopia with a head tilt; (b) VI’s gives the convergent squint with the pupil spared; (d) II’s loss is blindness; (e) V1’s loss is corneal numbness. The trio is the SO4·LR6 census wearing its injury, derived from the muscle census.',
      },
      {
        q: 'The corneal reflex’s afferent and efferent arms are:',
        options: ['VII in, V1 out', 'II in, III out', 'V2 in, VII out', 'V1 in, III out', 'V1 in, VII out'],
        answer: 4,
        explain: 'The wisp travels V1, the ophthalmic division, in — row (e) — and the blink returns through VII to the orbicularis oculi. (a) reverses the arms; (b) prices the pupillary light reflex, not the cornea; (c) takes the wrong division, V2 of the cheek; (d) III opens nothing in the blink, the blink being VII’s muscle. A felt·but·unblinked touch prices VII; an unfelt touch prices V1 — the two·nerve census at the cornea.',
      },
      {
        q: 'On protrusion the tongue deviates to the left. The injured nerve is:',
        options: ['the right hypoglossal', 'the left vagus', 'the left hypoglossal', 'the left glossopharyngeal', 'the left accessory'],
        answer: 2,
        explain: 'The tongue points toward the lesion — row (c), the left XII: the weak half cannot push, so the strong half swings the tip across. (a) a right XII lesion deviates the tongue right; (b) X’s sign is the uvula away with a hoarse voice; (d) IX’s sign is the gag lost on the touched side; (e) XI’s sign is the shoulder drop. Toward for the tongue, away for the palate — the census’s favorite trap, priced honestly.',
      },
      {
        q: 'Which nerve has the longest subarachnoid course, explaining the false·localizing convergent squint of raised pressure?',
        options: ['the trochlear nerve', 'the oculomotor nerve', 'the facial nerve', 'the vestibulocochlear nerve', 'the abducens nerve'],
        answer: 4,
        explain: 'VI climbs the clivus the long way before turning into the cavernous sinus — row (e), the longest subarachnoid ride — so raised pressure stretches it first and the outward mover fails: a false·localizing convergent squint. (a) IV’s long intracranial course exits dorsally and its sign is the tilt; (b) III’s short course fails late; (c) VII rides the meatus and canal, not the clivus; (d) VIII’s course is short. The squint without a local cause is a pressure census.',
      },
      {
        q: 'The parasympathetic ganglion that posts to the pupil’s constrictor hangs on which carrier?',
        options: ['the facial nerve', 'the glossopharyngeal nerve', 'the vagus nerve', 'the oculomotor nerve', 'the maxillary division'],
        answer: 3,
        explain: 'The ciliary ganglion hangs on III — row (d): pre·ganglionic fibres ride III, synapse in the ganglion, and the short ciliary nerves constrict the pupil and focus the lens. (a) VII hangs the pterygopalatine and submandibular lanterns for lacrimal and salivary glands; (b) IX hangs the otic lantern for the parotid; (c) X rides the chest, not the pupil; (e) V2 carries sensory face, no lantern at all. Four lanterns, three carriers — III lights the pupil’s.',
      },

    ],
    },
  ],
}
