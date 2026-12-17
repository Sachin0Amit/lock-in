import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 5.2 · The Parotid's Facial-Nerve Craft — seat B
   Vivid palette + svg helpers, all prefixed anat5B (collision-safe).
   Orchestrator-written (the runs 22/5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat5BPAL = {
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

const anat5BFONT = 'system-ui, sans-serif'

function anat5BSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat5BFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat5BPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat5BTxt(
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
  const fill = opts.fill ?? anat5BPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat5BLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat5BDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat5BArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat5BRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat5BLabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat5BRrect(x, y - 15, wBox, 22, 11, anat5BPAL.tintB, color, 1.4) +
    anat5BTxt(x + wBox / 2, y, s, { size: 11.5, fill: anat5BPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}
function anat5BFig1(o: { aria: string }): string {
  const W = 820
  const H = 470
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the parotid gland in its box', 13.5, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BRrect(300, 70, 220, 250, 26, anat5BPAL.tintA, anat5BPAL.mid, 2.4))
  p.push(anat5BTxt(410, 110, 'the gland', 13, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(410, 132, 'largest · serous', 11, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(120, 60, 150, 280, 10, anat5BPAL.paper, anat5BPAL.structure, 2.2))
  p.push(anat5BTxt(195, 190, 'ramus of', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(195, 208, 'the mandible', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(195, 230, 'front wall', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(550, 60, 160, 280, 10, anat5BPAL.paper, anat5BPAL.structure, 2.2))
  p.push(anat5BTxt(630, 190, 'sternoclei', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(630, 208, 'domastoid', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(630, 230, 'back wall', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(300, 40, 220, 26, 6, anat5BPAL.paper, anat5BPAL.accent, 2))
  p.push(anat5BTxt(410, 57, 'external acoustic meatus above', 10.5, anat5BPAL.accent, 'middle', '700'))
  p.push(anat5BTxt(300, 356, 'the capsule: 2 sensory nerves ride its surface', 11.5, anat5BPAL.conn, 'start', '700'))
  p.push(anat5BLine(320, 366, 320, 396, anat5BPAL.conn, 1.6))
  p.push(anat5BDot(320, 406, 10.8, anat5BPAL.white, anat5BPAL.teal))
  p.push(anat5BTxt(320, 410, '1', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(340, 410, 'auriculotemporal — the gland surface', 11.5, anat5BPAL.ink))
  p.push(anat5BDot(320, 434, 10.8, anat5BPAL.white, anat5BPAL.accent))
  p.push(anat5BTxt(320, 438, '2', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(340, 438, 'great auricular — the sheath edge', 11.5, anat5BPAL.ink))
  p.push(anat5BTxt(410, 458, 'the box: ramus in front, sternocleidomastoid behind, the meatus as roof', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BFig2(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the in·gland sandwich, superficial to deep', 13.5, anat5BPAL.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['facial nerve', 'the surgeon finds it first', anat5BPAL.structure],
    ['retromandibular vein', 'the middle tenant', anat5BPAL.teal],
    ['external carotid artery', 'the deepest tenant', anat5BPAL.warn],
  ]
  let y = 64
  for (const [name, note, c] of rows) {
    p.push(anat5BRrect(150, y, 380, 74, 12, anat5BPAL.paper, c, 2.4))
    p.push(anat5BTxt(170, y + 31, name, 13, c, 'start', '700'))
    p.push(anat5BTxt(170, y + 54, note, 11, anat5BPAL.tealInk))
    p.push(anat5BLine(530, y + 37, 560, y + 37, c, 1.6))
    y += 92
  }
  p.push(anat5BTxt(600, 100, 'depth order', 12, anat5BPAL.ink, 'start', '700'))
  p.push(anat5BTxt(600, 122, 'nerve outside', 11, anat5BPAL.ink))
  p.push(anat5BTxt(600, 140, 'vein outside', 11, anat5BPAL.ink))
  p.push(anat5BTxt(600, 158, 'artery deepest', 11, anat5BPAL.ink))
  p.push(anat5BRrect(150, 350, 380, 62, 12, anat5BPAL.tintB, anat5BPAL.accent, 2.2))
  p.push(anat5BTxt(340, 377, 'the nerve splits the gland into 2 lobes', 12.5, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(340, 398, 'superficial lobe · deep lobe', 11, anat5BPAL.accent, 'middle'))
  p.push(anat5BTxt(410, 442, 'read the sandwich top down: the master key sits outside everything it owns', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BFig3(o: { aria: string }): string {
  const W = 820
  const H = 500
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the pes anserinus: the goose’s foot fans 5 branches', 13.5, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BDot(320, 220, 16, anat5BPAL.structure))
  p.push(anat5BTxt(320, 225, 'VII', 12, anat5BPAL.white, 'middle', '700'))
  p.push(anat5BTxt(110, 296, 'emerges at the', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(110, 312, 'stylomastoid foramen', 10.5, anat5BPAL.tealInk, 'middle'))
  const branches: Array<[string, string, number, number, string]> = [
    ['temporal', 'forehead muscles', 120, 80, anat5BPAL.mid],
    ['zygomatic', 'the eye closers', 150, 140, anat5BPAL.teal],
    ['buccal ×2', 'straddle the duct', 120, 230, anat5BPAL.conn],
    ['marginal mandibular', 'the lower lip', 210, 340, anat5BPAL.accent],
    ['cervical', 'the platysma', 480, 400, anat5BPAL.warn],
  ]
  for (const [name, target, tx, ty, c] of branches) {
    p.push(anat5BArrow(336, 224, tx + 150, ty + 46, c, 2.2))
    p.push(anat5BRrect(tx, ty, 190, 40, 10, anat5BPAL.paper, c, 1.8))
    p.push(anat5BTxt(tx + 12, ty + 17, name, 12, c, 'start', '700'))
    p.push(anat5BTxt(tx + 12, ty + 33, target, 10, anat5BPAL.tealInk))
  }
  p.push(anat5BRrect(480, 100, 300, 90, 12, anat5BPAL.tintA, anat5BPAL.accent, 2))
  p.push(anat5BTxt(630, 128, 'the marginal mandibular stake:', 11.5, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(630, 148, 'cut it and the lower lip droops', 11, anat5BPAL.accent, 'middle'))
  p.push(anat5BTxt(630, 168, 'the ward sign nobody forgets', 10, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(410, 478, 'the goose’s foot: one trunk out of the foramen, five branches out of the gland', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BFig4(o: { aria: string }): string {
  const W = 820
  const H = 430
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the parotid duct’s course, read as 3 acts', 13.5, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BRrect(90, 90, 170, 90, 12, anat5BPAL.tintA, anat5BPAL.mid, 2.2))
  p.push(anat5BTxt(175, 125, 'act 1 · the gland', 12, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(175, 148, '5 cm of duct set out', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BArrow(265, 135, 340, 135, anat5BPAL.mid, 2.4))
  p.push(anat5BRrect(340, 90, 170, 90, 12, anat5BPAL.tintB, anat5BPAL.teal, 2.2))
  p.push(anat5BTxt(425, 118, 'act 2 · the crossing', 12, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(425, 140, 'over masseter', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(425, 158, 'a right·angle turn at its edge', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BArrow(515, 135, 590, 135, anat5BPAL.teal, 2.4))
  p.push(anat5BRrect(590, 90, 180, 90, 12, anat5BPAL.paper, anat5BPAL.accent, 2.2))
  p.push(anat5BTxt(680, 118, 'act 3 · the entry', 12, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(680, 140, 'pierces buccinator', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(680, 158, '1 papilla by the upper 2nd molar', 10.5, anat5BPAL.accent, 'middle'))
  p.push(anat5BTxt(90, 230, 'the duct’s neighbors it must respect:', 12, anat5BPAL.ink, 'start', '700'))
  p.push(anat5BDot(100, 262, 10.8, anat5BPAL.white, anat5BPAL.conn))
  p.push(anat5BTxt(100, 266, '1', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(120, 266, 'the 2 buccal branches ride above and below it', 11.5, anat5BPAL.ink))
  p.push(anat5BDot(100, 292, 10.8, anat5BPAL.white, anat5BPAL.accent))
  p.push(anat5BTxt(100, 296, '2', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(120, 296, 'the buccinator is the last wall it pierces', 11.5, anat5BPAL.ink))
  p.push(anat5BDot(100, 322, 10.8, anat5BPAL.white, anat5BPAL.warn))
  p.push(anat5BTxt(100, 326, '3', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(120, 326, 'the papilla is the ward map of the gland', 11.5, anat5BPAL.ink))
  p.push(anat5BTxt(410, 398, 'follow the saliva: gland, masseter, turn, buccinator, papilla — 5 cm priced honestly', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BSol1(o: { aria: string }): string {
  const W = 820
  const H = 380
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the branch·to·target census, drawn', 13, anat5BPAL.ink, 'middle', '700'))
  const targets = [
    ['temporal → forehead', anat5BPAL.mid],
    ['zygomatic → eye closers', anat5BPAL.teal],
    ['buccal ×2 → lip and cheek', anat5BPAL.conn],
    ['marginal mandibular → lower lip', anat5BPAL.accent],
    ['cervical → platysma', anat5BPAL.warn],
  ]
  let y = 70
  for (const [t, c] of targets) {
    p.push(anat5BRrect(160, y, 470, 44, 10, anat5BPAL.paper, c, 2))
    p.push(anat5BTxt(182, y + 28, t, 12.5, anat5BPAL.ink, 'start', '700'))
    y += 56
  }
  p.push(anat5BTxt(410, 358, 'five branches, five posts: the census closes in 5 lines', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BSol2(o: { aria: string }): string {
  const W = 820
  const H = 300
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the parotid relay: 5 links from the brainstem to the gland', 13, anat5BPAL.ink, 'middle', '700'))
  const links = [
    ['IX', anat5BPAL.structure],
    ['lesser petrosal', anat5BPAL.teal],
    ['foramen ovale', anat5BPAL.mid],
    ['otic ganglion', anat5BPAL.conn],
    ['auriculotemporal', anat5BPAL.accent],
  ]
  let x = 90
  for (let i = 0; i < links.length; i++) {
    const [name, c] = links[i]
    p.push(anat5BRrect(x, 90, 118, 58, 10, anat5BPAL.paper, c, 2))
    p.push(anat5BTxt(x + 59, 124, name, 11.5, anat5BPAL.ink, 'middle', '700'))
    if (i < links.length - 1) p.push(anat5BArrow(x + 122, 119, x + 138, 119, c, 2.2))
    x += 142
  }
  p.push(anat5BTxt(410, 200, 'preganglionic fibres ride IX out of the jugular foramen', 11, anat5BPAL.ink))
  p.push(anat5BTxt(410, 222, 'they synapse in the otic ganglion, then ride the auriculotemporal nerve in', 11, anat5BPAL.ink))
  p.push(anat5BTxt(410, 268, 'the relay is why the parotid waters the mouth when IX speaks', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BSol3(o: { aria: string }): string {
  const W = 820
  const H = 330
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the danger area’s 1 route: valveless veins to the cavernous sinus', 13, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BDot(180, 120, 15, anat5BPAL.warn))
  p.push(anat5BTxt(180, 125, '!', 13, anat5BPAL.white, 'middle', '700'))
  p.push(anat5BTxt(180, 158, 'danger area', 11.5, anat5BPAL.warn, 'middle', '700'))
  p.push(anat5BTxt(180, 176, 'medial angle of the eye', 10, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BArrow(200, 112, 340, 96, anat5BPAL.accent, 2.4))
  p.push(anat5BTxt(280, 88, 'facial vein', 11, anat5BPAL.accent, 'middle', '700'))
  p.push(anat5BArrow(350, 96, 490, 96, anat5BPAL.conn, 2.4))
  p.push(anat5BTxt(420, 82, 'superior ophthalmic vein', 11, anat5BPAL.conn, 'middle', '700'))
  p.push(anat5BDot(540, 96, 17, anat5BPAL.teal))
  p.push(anat5BTxt(540, 101, 'CS', 11.5, anat5BPAL.white, 'middle', '700'))
  p.push(anat5BTxt(540, 138, 'the cavernous sinus', 11.5, anat5BPAL.teal, 'middle', '700'))
  p.push(anat5BTxt(540, 156, 'no valves anywhere on the road', 10, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(120, 220, 580, 66, 12, anat5BPAL.tintA, anat5BPAL.warn, 2))
  p.push(anat5BTxt(410, 248, 'a squeezed pimple at the medial angle can climb that road', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(410, 270, 'the warning that justifies the phrase danger area', 10.5, anat5BPAL.warn, 'middle'))
  p.push(anat5BTxt(410, 312, 'one route, drawn once: the face’s venous honesty', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

export const lessonAnat502: Lesson = {
  id: 'anat-the-parotids-facial-nerve-craft',
  number: '5.2',
  title: 'The Parotid’s Facial-Nerve Craft',
  concepts: [
    'parotid gland',
    'pes anserinus',
    'parotid duct',
    'otic ganglion relay',
    'Frey syndrome',
    'danger area of the face',
  ],
  objectives: [
    'Place the parotid gland in its box and name the capsule’s sensory nerves.',
    'Recite the in·gland sandwich in depth order and explain why the surgeon finds the nerve first.',
    'Fan the pes anserinus’s 5 branches and price the marginal mandibular’s stake.',
    'Trace the duct’s 3 acts and the parasympathetic relay’s 5 links through the otic ganglion.',
    'Name the two parotid syndromes and walk the danger area’s single venous route.',
  ],
  prerequisites: ['anat-the-foraminas-honesty-by-drill'],
  blocks: [
    { kind: 'para', text: 'The head and neck census opened with the skull base, where the openings told the story of what passes through them. This lesson crosses from bone into soft territory: the largest salivary pair in the body, the parotid glands, seated in the boxes carved for them behind the ramus of the mandible. The census here is small and surgical. There are 3 salivary pairs, the parotid the largest and fully serous; the submandibular mixed, the sublingual smallest. But inside this one gland sits the cranial nerve every head·and·neck surgeon prices first, and around it a venous geography with one dangerous road. The craft of the lesson is the craft of the surgeon: find the nerve, and everything else keeps its place.' },
    { kind: 'heading', text: 'The gland and its box' },
    { kind: 'para', text: 'A *parotid gland* is said to be the largest of the 3 paired salivary glands, entirely serous, seated in the retromandibular fossa. The box has 3 named walls: the ramus of the mandible in front, the sternocleidomastoid and its investing fascia behind, and the external acoustic meatus above as a roof. The gland overflows the box gently — a small process, the accessory parotid, sometimes rides the duct itself above the masseter. Because the capsule is tough and bound by investing fascia, swellings inside the box hurt in a characteristic way: the gland swells against a wall that cannot stretch, which is why mumps swellings are tender in eating and talking.' },
    { kind: 'callout', tone: 'definition', title: 'Parotid gland', text: 'The largest of the 3 paired salivary glands, fully serous, seated in the retromandibular fossa between the ramus of the mandible, the sternocleidomastoid, and the external acoustic meatus; drained by the parotid duct, innervated by a relay through the otic ganglion.' },
    { kind: 'para', text: 'The capsule carries its own small register of nerves. Two sensory supplies ride its surface: the auriculotemporal nerve, a branch of V3 arriving from above and behind, and the great auricular nerve, climbing from the cervical plexus over the sternocleidomastoid. This pairing explains the honest clinical split: the gland surface reports through the auriculotemporal, the capsule and overlying skin through the great auricular. When a patient points to pain in front of the ear, the examiner silently runs this census before deciding which chamber the trouble lives in.' },
    { kind: 'figure', caption: 'Figure 1 · The parotid gland in its box: the ramus in front, the sternocleidomastoid behind, the meatus as roof, and the capsule’s 2 sensory nerves.', svg: anat5BFig1({ aria: 'the parotid gland in its box with the ramus of the mandible in front, the sternocleidomastoid behind, the external acoustic meatus as roof, and the auriculotemporal and great auricular sensory nerves named' }) },
    { kind: 'heading', text: 'The sandwich: nerve, vein, artery' },
    { kind: 'para', text: 'Slice the gland in section and a sandwich appears, priced superficial to deep. The *facial nerve* lies most superficially, the retromandibular vein in the middle, the external carotid artery deepest. The order is not decoration: it is the whole craft of parotid surgery. The nerve enters the gland’s deep surface at the stylomastoid foramen, then splits the gland into 2 lobes — a superficial lobe and a deep lobe — with the branches fanning outward on the face. The vein and the artery lie deeper than the nerve and smaller than its consequence. A surgeon who has found the nerve owns the sandwich; one who has not is cutting blind, and the operation note that never mentions the trunk is a note the register reads with suspicion.' },
    { kind: 'callout', tone: 'insight', title: 'The surgeon’s first move', text: 'In parotid surgery the facial nerve is found first, at or beyond the stylomastoid foramen, before any gland is lifted. The nerve’s position superficial to the vein and artery means that once it is secured, the deeper tenants cannot be mistaken for it.' },
    { kind: 'figure', caption: 'Figure 2 · The in·gland sandwich: the facial nerve outside, the retromandibular vein in the middle, the external carotid artery deepest — and the nerve splitting the gland into 2 lobes.', svg: anat5BFig2({ aria: 'the in gland sandwich with the facial nerve superficial, the retromandibular vein in the middle, and the external carotid artery deepest, plus the two lobes the nerve creates' }) },
    { kind: 'derivation', title: 'Why the nerve is found first', statement: 'The craft of parotidectomy is argued, not memorized.', steps: [
      { label: 'Entry', explanation: 'The facial nerve exits the skull at the stylomastoid foramen and enters the gland’s upper deep surface as a single predictable trunk.' },
      { label: 'Division', explanation: 'Inside the gland the trunk divides into 5 terminal branches, splitting the gland into a superficial lobe and a deep lobe.' },
      { label: 'Consequence', explanation: 'Every other in·gland tenant — the retromandibular vein, the external carotid artery and its terminal branches — lies deeper than the nerve’s plane.' },
      { label: 'Therefore', explanation: 'A dissection that identifies the trunk first separates the lobes along a safe plane; a dissection that starts deeper meets vein and artery before nerve and loses the map.' },
    ], result: '$\\text{the nerve is the gland’s master key: find } \\text{VII first, and the sandwich keeps its order}$' },
    { kind: 'heading', text: 'The goose’s foot and its 5 branches' },
    { kind: 'para', text: 'The trunk’s division inside the gland is drawn with a farmyard name: the *pes anserinus*, the goose’s foot. From the trunk, 5 terminal branches fan out to the face: the temporal, the zygomatic, the buccal, the marginal mandibular and the cervical. Each has a target census: the temporal to the forehead muscles, the zygomatic to the eye closers, the buccal — 2 branches, upper and lower, straddling the parotid duct — to lip and cheek, the marginal mandibular to the lower lip, the cervical to the platysma. The fan is the surgeon’s map of the face: every branch is a named territory whose loss is a named deformity.' },
    { kind: 'callout', tone: 'warn', title: 'The marginal mandibular stake', text: 'The marginal mandibular branch crosses the mandible low and exposed. A careless incision or a careless clip costs the lower lip its depressors — the mouth sags to the injured side when the patient bares the teeth. It is the branch every register prices first.' },
    { kind: 'figure', caption: 'Figure 3 · The pes anserinus: one trunk out of the stylomastoid foramen, 5 branches out of the gland, each to its named target.', svg: anat5BFig3({ aria: 'the pes anserinus fan showing the five terminal branches of the facial nerve with their targets, the marginal mandibular flagged for the lower lip' }) },
    { kind: 'heading', text: 'The duct and its papilla' },
    { kind: 'para', text: 'The *parotid duct* — Stensen’s — runs 5 cm: from the gland’s anterior border across the masseter, turning a right angle at the muscle’s anterior edge, piercing the buccinator, and opening in the mouth as 1 papilla opposite the upper second molar. The course is a 3·act census: gland, crossing, entry. On the cheek’s surface the duct’s line can be rolled under the fingers when the gland is actively secreting; in the mouth the papilla is a small raised dome that salutes with a droplet at the smell of food. In mumps the papilla is the ward’s readout: red, pouting, tender — the gland speaking through its duct.' },
    { kind: 'para', text: 'Two neighbours ride the duct’s course. The 2 buccal branches of the facial nerve straddle it, above and below, so the duct is the surgeon’s landmark for finding them, and their shared course is why a duct injury and a buccal·branch injury travel together. And the duct pierces the buccinator obliquely — the muscle’s obliquity keeps a valvular honesty, resisting backflow into the gland. The papilla’s position opposite the upper second molar is the standard dental landmark; the duct is the gland’s public address system, and the papilla is its microphone.' },
    { kind: 'figure', caption: 'Figure 4 · The duct’s 3 acts: 5 cm from gland across masseter, the right·angle turn, through buccinator to 1 papilla by the upper second molar.', svg: anat5BFig4({ aria: 'the parotid duct course as three acts, from the gland across the masseter, the turn at the anterior border, through the buccinator to the papilla opposite the upper second molar' }) },
    { kind: 'example', title: 'Reading the duct at the chairside', steps: [
      '(i) Ask the patient to sip something sour and watch the papilla opposite the upper second molar.',
      '(ii) A healthy gland salutes: a clear droplet appears at the papilla within moments.',
      '(iii) Roll the duct across the masseter with a finger; a cord that tenderizes points back to the gland.',
      '(iv) Inspect the papilla itself: redness and pouting say the duct is inflamed — the mumps or stone census.',
      '(v) Close the loop: the gland’s state is public, announced through 5 cm of duct and 1 papilla.',
    ] },
    { kind: 'heading', text: 'The relay, the syndromes, the danger area' },
    { kind: 'para', text: 'The gland’s parasympathetic supply is a 5·link relay: preganglionic fibres leave the brainstem in CN IX, ride the lesser petrosal nerve, exit through the foramen ovale, synapse in the *otic ganglion*, and postganglionically ride the auriculotemporal nerve into the gland. Sympathetic fibres follow the external carotid artery’s plexus. The census is worth memorizing as a chain because every link is examinable and every link is a surgery’s neighbour: the lesser petrosal runs near the middle·ear floor, the ovale door was drilled in 5.1, the auriculotemporal rides the gland surface the capsule census already named — and a misprint at any link shows up as a gland that will not water, a face that sweats when it should not, or a dry papilla where the salute should rise.' },
    { kind: 'derivation', title: 'The relay priced link by link', statement: 'The chain IX → lesser petrosal → ovale → otic → auriculotemporal is walked, not memorized.', steps: [
      { label: 'Origin', explanation: 'The inferior salivatory nucleus sends fibres down CN IX, the glossopharyngeal, out of the jugular foramen with the trio 5.1 named.' },
      { label: 'Detour', explanation: 'The fibres leave IX as the lesser petrosal nerve, crossing the middle·ear floor to the foramen ovale drilled in 5.1.' },
      { label: 'Switch', explanation: 'In the otic ganglion they synapse; the postganglionic fibres join the auriculotemporal nerve.' },
      { label: 'Arrival', explanation: 'The auriculotemporal climbs to the gland surface and the gland waters the mouth — the census closes at the papilla.' },
    ], result: '$\\text{IX} \\to \\text{lesser petrosal} \\to \\text{otic} \\to \\text{auriculotemporal} \\to \\text{secretion}$' },
    { kind: 'callout', tone: 'insight', title: 'Frey’s honesty', text: 'After parotidectomy the relay can be miswired: parasympathetic fibres regrow along the auriculotemporal’s cut sheath into sweat glands of the overlying skin. Eating then sweats the cheek — *Frey syndrome*, gustatory sweating. The syndrome is the relay’s misprint, proof the census was real.' },
    { kind: 'callout', tone: 'definition', title: 'Pleomorphic adenoma', text: 'The commonest parotid tumour, the classic *mixed* salivary tumour: epithelial and mesenchymal·like components mingled. Slow, mobile, and honestly treated by superficial parotidectomy along the nerve plane the sandwich taught; shelled out carelessly, its left·behind cells are the recurrence the follow·up watches for.' },
    { kind: 'para', text: 'The face closes the lesson with its own warning geography. The *danger area of the face* is the triangle around the medial angle of the eye and the upper lip’s root. Its honesty is venous: the facial vein there connects, valveless, with the superior ophthalmic vein, which drains to the cavernous sinus inside the skull. Squeezing a pimple in that triangle can drive infection along the valveless road to the cavernous sinus — a clinical escalation with a neurological price. One route, 3 stations, no valves: the shortest dangerous census in the head, and the reason the old textbooks printed a red warning over the nose·and·lip triangle that every modern paper still honors.' },
    { kind: 'callout', tone: 'warn', title: 'The danger area’s rule', text: 'Never squeeze the medial·angle triangle. The road to the cavernous sinus is valveless in both directions, and the price of a squeezed pimple can be a cavernous·sinus thrombosis.' },
    { kind: 'para', text: 'A closing count of the face’s movers: the muscles of facial expression sit in the superficial fascia — not under it like the muscles of mastication — and every one of them is supplied by the facial nerve the gland carries. That is why a parotid tumour’s first neurological question is the face’s symmetry at rest and in motion. The trigeminal owns the chewing muscles beneath; the facial owns the mimics above. Two muscle families, two nerves, one gland standing between them with the nerve in its sandwich.' },
    { kind: 'list', marker: 'roman', items: [
      '3 salivary pairs; the parotid the largest and fully serous.',
      '1 box: ramus in front, sternocleidomastoid behind, meatus as roof.',
      '1 sandwich: nerve outside, vein in the middle, artery deepest — and 2 lobes made by the nerve.',
      '5 terminal branches in the goose’s foot, with 2 buccal branches straddling the duct.',
      '5 cm of duct to 1 papilla opposite the upper second molar.',
    ] },
    { kind: 'table', caption: 'The 5 branches and their posts', head: ['Branch', 'Target', 'Loss reads as'], rows: [
      ['Temporal', 'forehead muscles', 'brow cannot raise'],
      ['Zygomatic', 'the eye closers', 'the eye will not shut'],
      ['Buccal (upper + lower)', 'lip and cheek, straddling the duct', 'the cheek wilts'],
      ['Marginal mandibular', 'the lower lip’s depressors', 'the lower lip droops'],
      ['Cervical', 'the platysma', 'the neck’s sheet weakens'],
    ] },
    { kind: 'formula', name: 'the sandwich law', latex: '\\text{superficial} \\to \\text{deep} = \\text{facial nerve} \\to \\text{retromandibular vein} \\to \\text{external carotid artery}', note: 'The depth order is the surgical map: the nerve found first makes the deeper tenants safe to name.' },
    { kind: 'table', caption: 'The parotid register: structure, relation, clinical stake', head: ['Structure', 'Relation', 'Stake'], rows: [
      ['Facial nerve', 'superficial tenant, splits the gland into 2 lobes', 'palsy is the operation’s first risk'],
      ['Retromandibular vein', 'middle tenant', 'the vein that reappears as the external jugular’s root'],
      ['External carotid artery', 'deepest tenant, divides inside the gland', 'the gland’s arterial supply'],
      ['Parotid duct', '5 cm, across masseter, through buccinator', '1 papilla opposite the upper second molar'],
      ['Otic relay', 'IX → lesser petrosal → otic → auriculotemporal', 'Frey syndrome is the misprint'],
      ['Capsule', 'tough, investing fascia·bound', '2 sensory nerves: auriculotemporal, great auricular'],
    ] },
    { kind: 'terms', items: [
      { term: 'Parotid gland', def: 'The largest, fully serous salivary pair, seated in the retromandibular fossa behind the ramus of the mandible.' },
      { term: 'Pes anserinus', def: 'The goose’s foot: the facial nerve’s intraparotid division fanning 5 terminal branches across the face.' },
      { term: 'Parotid duct', def: 'Stensen’s duct, 5 cm from the gland across the masseter, through the buccinator, opening as 1 papilla opposite the upper second molar.' },
      { term: 'Otic ganglion', def: 'The parasympathetic switch of the parotid relay, sitting on V3 below the foramen ovale, fed by the lesser petrosal nerve.' },
      { term: 'Frey syndrome', def: 'Gustatory sweating of the cheek after parotidectomy: parasympathetic fibres regrowing into the sweat glands they were never meant to feed.' },
      { term: 'Danger area of the face', def: 'The medial·angle triangle whose valveless veins connect the face to the cavernous sinus — the 1 route infection can climb.' },
    ] },
    { kind: 'heading', text: 'The other two pairs, priced against the parotid' },
    { kind: 'para', text: 'A census gains meaning by contrast, so the other 2 salivary pairs are read here against the parotid’s register. The *submandibular gland* sits in the floor of the mouth, wrapped about the posterior edge of the mylohyoid — a superficial part against the mandible’s inner face and a deep part in the tongue’s floor. Its duct, Wharton’s, runs forward along the tongue’s floor to open at the sublingual papilla beside the lingual frenulum, and its secretion is mixed: serous for washing, mucous for coating. The *sublingual glands* are the smallest pair, a bed of mucous acini under the tongue’s mucosa, drained by a family of small ducts — some opening with Wharton’s at the papilla, most oozing straight through the floor’s mucosa as the ducts of Rivinus.' },
    { kind: 'para', text: 'The contrast prices three honest differences. First, position: the parotid behind the ramus, the submandibular below the jaw’s angle of floor, the sublingual beneath the tongue itself. Second, secretion: serous alone, mixed, and mucous-heavy — which is why parotid saliva is watery and the sublingual bed feels slick. Third, the duct geography: the parotid’s 5 cm crossing of a muscle against the submandibular’s long run along the floor and the sublingual’s many tiny doors. The three reads together: a stone in the submandibular duct hurts with every meal in the floor of the mouth; a stone in the parotid’s shorter duct announces itself at the cheek’s papilla; the sublingual’s many ducts rarely trap stones at all.' },
    { kind: 'table', caption: 'The 3 salivary pairs at a glance', head: ['Pair', 'Position', 'Secretion', 'Duct and door'], rows: [
      ['Parotid', 'retromandibular fossa, behind the ramus', 'fully serous', 'Stensen’s duct, 5 cm, 1 papilla opposite the upper second molar'],
      ['Submandibular', 'floor of the mouth, wrapped about mylohyoid', 'mixed serous and mucous', 'Wharton’s duct to the sublingual papilla by the frenulum'],
      ['Sublingual', 'under the tongue’s mucosa', 'mucous-heavy', 'many small ducts — some to the papilla, most straight through the floor'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why stones choose the submandibular', text: 'The submandibular duct runs long, uphill, and carries mixed mucus-rich saliva — the honest recipe for a stone. The parotid’s shorter, watery, downhill-crossing duct traps stones far less often. The anatomy writes the pathology.' },
    { kind: 'para', text: 'The same contrast sharpens the exam’s clinical stems. A tender swelling below the jaw that swells with every meal and lets a stone be rolled under the tongue’s side is submandibular by census; a tender swelling before the ear with a red papilla opposite the upper second molar is parotid; a boggy fullness under the tongue with no duct tenderness is the sublingual bed or a ranula’s lake. The wards teach the same lesson the anatomy teaches: name the gland first, and the diagnosis follows the duct.' },
    { kind: 'para', text: 'Three ward pictures complete the gland’s register. *Mumps* is the parotid’s viral swelling: both glands enlarging, the earlobes lifted, the papillas red and pouting, the tenderness sharpest at the sour test — and the honest register adds the warnings: orchitis and oophoritis after puberty, pancreatitis, and the rare deafness when the meatus’s neighbour, the inner ear, is caught. *Sialolithiasis*, the stone census, belongs mostly to the submandibular duct by the contrast just priced: colicky pain with meals, a palpable cord, and a dry salute at the papilla when the stone blocks fully. And the *pleomorphic adenoma* of the parotid is the tumour census: a slow, painless, mobile lump that has sat for years — treated by superficial parotidectomy along the nerve plane, because its honest risk is recurrence if shelled out incompletely.' },
    { kind: 'para', text: 'The ward census carries its own honesty about malignant lumps too. A parotid mass that fixes to the box’s walls, weakens one facial branch, or arrives with a neck node prices itself as suspicious at once — facial weakness is the register’s loudest red flag, because it means the sandwich’s top slice is invaded. The benign census is mobile and nerve·sparing; the malignant census is fixed and nerve·stealing. The examination at the chair is thus a census of the sandwich: check the lump’s mobility, then check every branch of the goose’s foot, and the lump writes its own differential. And a last honesty about the gland’s box: the external acoustic meatus that roofs it is why parotid swellings are examined from behind the ear as well as in front — the deep lobe’s growth presses the meatus’s cartilage inward, and the patient reports a full ear before any lump is seen. The parotid’s deep lobe climbs toward the parapharyngeal space, so a deep·lobe census ends with a look into the mouth: the tonsil pushed medially is the deep lobe’s signature. The box, the sandwich, the duct and the relay — four counts that make one gland readable at the bedside.' },
    { kind: 'terms', items: [
      { term: 'Retromandibular vein', def: 'The gland’s middle tenant: formed within the parotid from the superficial temporal and maxillary veins, emerging below to join the external jugular’s root.' },
      { term: 'External carotid artery', def: 'The deepest tenant of the sandwich: enters the gland, gives the posterior auricular branch, and divides into the superficial temporal and maxillary arteries inside or at the gland’s upper edge.' },
      { term: 'Buccinator', def: 'The cheek’s muscular wall and the duct’s last doorway: the duct pierces it obliquely to open in the mouth, its obliquity serving as a valve against backflow into the gland.' },
      { term: 'Masseter', def: 'The jaw’s strongest elevator, crossed superficially by the parotid duct on the duct’s way from gland to mouth — the muscle whose anterior border turns the duct into the mouth’s direction.' },
      { term: 'Accessory parotid tissue', def: 'A small tongue of serous gland that rides the duct above the masseter, out of the box but wired the same — removed with the same nerve census in mind.' },
      { term: 'Wharton’s duct', def: 'The submandibular gland’s duct: a long floor-of-mouth run to the sublingual papilla — the honest contrast that explains where stones choose to form.' },
    ] },
    { kind: 'heading', text: 'Testing the face honestly' },
    { kind: 'para', text: 'The census earns its keep at the bedside, where the facial nerve is tested branch by branch and the parotid’s anatomy is the reason the test works. Raise the eyebrows for the temporal branches; screw the eyes shut for the zygomatic; puff the cheeks and show the teeth for the buccal pair; push the lower lip down against resistance for the marginal mandibular; tighten the neck sheet for the cervical. Each move is one branch’s post, and the examiner who knows the posts reads weakness like a map — which branch, which territory, which neighbour in the gland was disturbed.' },
    { kind: 'para', text: 'The honesty of the test is in its timing. A weakness noticed at rest is priced differently from a weakness on demand: the mimic muscles move when the patient wills them, and the will’s pathway is the same nerve the gland carries. That is why the parotid lump’s examination always ends with the face commands — brow, eyes, cheeks, lips, neck — and why a surgeon quotes those five commands in the operation note. A lump that moves with salivation is the gland; a face that moves incompletely is the nerve; and the two findings together rewrite the plan the sandwich already priced.' },
    { kind: 'derivation', title: 'The five commands as a branch census', statement: 'The bedside test is derived from the branch-to-target census, one command per post.', steps: [
      { label: 'Command 1', explanation: 'Raise the eyebrows — the temporal branches to the forehead’s frontalis.' },
      { label: 'Command 2', explanation: 'Screw the eyes shut — the zygomatic branches to the orbicularis oculi, the eye closers.' },
      { label: 'Command 3', explanation: 'Puff the cheeks and bare the teeth — the buccal pair to lip and cheek, riding above and below the duct.' },
      { label: 'Command 4', explanation: 'Push the lower lip down — the marginal mandibular to the lip’s depressors at the mandible’s edge.' },
      { label: 'Command 5', explanation: 'Tighten the neck skin — the cervical branch to the platysma’s sheet.' },
    ], result: '$\\text{5 commands} = \\text{5 branches} = \\text{the goose’s foot tested honestly}$' },
    { kind: 'para', text: 'The test also separates the honest mimics from the chewers’ family. Ask the patient to clench the jaw and the masseter bulges — the trigeminal’s motor census, untouched by parotid disease. Ask for the smile and the mimic family fires — the facial’s census, the gland’s own prisoner. Two families, two commands, two nerves: the examiner who keeps them apart never blames the wrong nerve for a jaw that bites but a mouth that will not smile. And the last honesty belongs to the relay: the gland that will not water can be tested by the same sour sip that summoned the papilla’s salute. A dry papilla on one side with a tasting tongue that reports sour as sour locates the lesion below the taste’s crossing — the relay’s periphery, the gland itself. A dry mouth everywhere with both papillas dry reads as a different census, a systemic one. The bedside derives the level from the census, exactly as the derivation promised: command by command, link by link.' },
    { kind: 'list', marker: 'roman', items: [
      'Test in 5 commands: brow, eyes, cheeks, lips, neck — one per branch.',
      'Price the lump first: mobile and nerve·sparing reads benign; fixed and nerve·stealing reads malignant.',
      'Separate the families: the jaw’s bite is V3’s census, the smile is VII’s.',
      'Close with the papilla: a dry salute on one side is the relay’s periphery, not its center.',
    ] },
    { kind: 'heading', text: 'The census closes' },
    { kind: 'para', text: 'The register of the gland is short because the craft demands it: 3 salivary pairs with the parotid the serous giant; 1 box with 3 walls; 1 sandwich with the nerve on top; 5 branches in the goose’s foot; 5 cm of duct to 1 papilla; a 5·link relay through the otic ganglion; 2 syndromes and 1 dangerous road. Every count has a stake: the nerve counts because palsy is priced first, the duct counts because the papilla is the ward’s readout, the relay counts because Frey is its misprint, the danger area counts because the road is valveless, and the other two pairs count because contrast is how the census learns. The three ward pictures — mumps with its post·pubertal warnings, the stone that chose the submandibular by honest mechanics, the pleomorphic lump that must be taken along the nerve plane — are the census wearing its ward coat. The bedside testing section converts the branches into 5 commands so the register is not merely recited but examined. The census closes as it opened — with the surgeon’s sentence: find the nerve, and the gland gives up its secrets in order.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE stems here are branch·to·target matches, papilla landmarks, and relay chains: which branch droops the lower lip (marginal mandibular), where the duct opens (1 papilla opposite the upper second molar), which ganglion the relay passes (otic), which syndrome sweats the cheek with eating (Frey). USMLE Step 1 shapes the same census clinically: the postoperative patient whose cheek sweats at mealtime, or the parotid mass whose biopsy says pleomorphic adenoma. The honest stem never claims a specific paper printed the line; it prices the census as the examiners do.' },
    { kind: 'para', text: 'One honesty to carry: the parotid’s census is surgical, not merely descriptive. A register learned as a list is forgotten; a register learned as an operation — find the nerve, respect the sandwich, follow the duct, mind the valveless road — survives the ward. And with the gland closed, the walk returns to the nerves themselves: 5.3 takes the twelve cranial nerves one by one, exit by exit, sign by sign — the twelve doors 5.1 drilled, the gland’s nerve 5.2 crafted, and the ten others waiting with the sign each leaves when injured — and the facial nerve met here inside the gland will be met there again at the foramen where its whole journey begins.' },
    {
      kind: 'exercises',
      title: 'The parotid census: 15 drills',
    sets: [
      { level: 'L1', questions: [
        { q: 'Name the 3 salivary pairs and say which is fully serous.',
          solution: [
            'Setup: the census is short, so take the pairs in size order.',
            'Now the parotid: the largest, entirely serous, seated behind the ramus.',
            'So the submandibular: mixed serous and mucous, below the mandible’s floor.',
            'Check the sublingual: the smallest pair, resting under the tongue’s mucosa.',
            'Hence parotid, submandibular, sublingual — with the parotid the serous giant.',
          ],
          answer: 'Parotid (largest, fully serous), submandibular (mixed), sublingual (smallest).' },
        { q: 'Where does the parotid duct open into the mouth?',
          solution: [
            'Setup: the duct’s mouth is a named landmark, so pin it to a tooth.',
            'Now count the teeth: the papilla sits opposite the upper second molar.',
            'So place it: a small raised dome on the cheek’s inner wall.',
            'Check the delivery: the duct pierces the buccinator to reach exactly there.',
            'Hence the duct opens as 1 papilla opposite the upper second molar.',
          ],
          answer: 'As 1 papilla on the inner cheek, opposite the upper second molar.' },
      ] },
      { level: 'L2', questions: [
        { q: 'List the in·gland sandwich in depth order and say what each tenant is.',
          solution: [
            'Setup: the sandwich has 3 tenants, so read it superficial to deep.',
            'Now the top slice: the facial nerve, the surgeon’s master key.',
            'So the middle: the retromandibular vein, collecting the gland’s venous blood.',
            'Check the bottom: the external carotid artery, the gland’s deepest tenant.',
            'Hence nerve outside, vein in the middle, artery deepest — the sandwich law.',
          ],
          answer: 'Facial nerve (superficial), retromandibular vein (middle), external carotid artery (deepest).',
          figures: [{ caption: 'Figure 6 (solution) · The sandwich drawn: nerve, vein, artery — depth order priced.', svg: anat5BFig2({ aria: 'the sandwich depth order with facial nerve superficial, retromandibular vein middle, external carotid artery deepest' }) }] },
        { q: 'Name the 5 terminal branches of the facial nerve and give each its target.',
          solution: [
            'Setup: the goose’s foot fans 5 branches, so take them by territory.',
            'Now above: temporal to the forehead, zygomatic to the eye closers.',
            'So the middle: buccal to lip and cheek, riding above and below the duct.',
            'Check below: marginal mandibular to the lower lip, cervical to the platysma.',
            'Hence the census: temporal, zygomatic, buccal ×2, marginal mandibular, cervical.',
          ],
          answer: 'Temporal (forehead), zygomatic (eye closers), buccal ×2 (lip and cheek), marginal mandibular (lower lip), cervical (platysma).',
          figures: [{ caption: 'Figure 7 (solution) · The branch·to·target census: 5 branches, 5 posts.', svg: anat5BSol1({ aria: 'the five facial nerve branches matched to their targets in five rows' }) }] },
        { q: 'What splits the parotid into its 2 lobes, and where does the splitting trunk enter?',
          solution: [
            'Setup: the lobes are made by a structure, not a plane, so name the structure.',
            'Now the trunk: the facial nerve enters at the stylomastoid foramen.',
            'So the split: its intraparotid division divides the gland into superficial and deep lobes.',
            'Check the craft: the surgeon finds the trunk first precisely because it owns the plane.',
            'Hence the nerve splits the gland; it enters at the stylomastoid foramen.',
          ],
          answer: 'The facial nerve splits the gland into superficial and deep lobes; it enters at the stylomastoid foramen.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Trace the parotid duct’s course in its 3 acts with the lengths and landmarks.',
          solution: [
            'Setup: the duct is 5 cm and 3 acts, so walk it act by act.',
            'Now act 1: the duct sets out from the gland’s anterior border.',
            'So act 2: it crosses the masseter and turns a right angle at the muscle’s edge.',
            'Check act 3: it pierces the buccinator obliquely and opens by the upper second molar.',
            'Hence gland, crossing, entry — 5 cm ending in 1 papilla.',
          ],
          answer: 'From the gland across the masseter, a right·angle turn at the muscle’s anterior border, through the buccinator to the papilla opposite the upper second molar.' },
        { q: 'Name the capsule’s 2 sensory nerves and say what each territory is.',
          solution: [
            'Setup: the capsule carries a pair, so split the territory.',
            'Now the first: the auriculotemporal nerve, arriving from V3 above and behind.',
            'So its ground: the gland’s surface itself.',
            'Check the second: the great auricular nerve, climbing from the cervical plexus over the sternocleidomastoid.',
            'Hence auriculotemporal for the gland surface, great auricular for the sheath edge.',
          ],
          answer: 'Auriculotemporal (gland surface, from V3) and great auricular (capsule and overlying skin, from the cervical plexus).' },
        { q: 'Why do parotid swellings hurt characteristically on eating?',
          solution: [
            'Setup: pain on eating points to secretion against a wall, so name the wall.',
            'Now the capsule: tough and bound by investing fascia.',
            'So the mechanics: secretion swells the gland against a box that cannot stretch.',
            'Check the trigger: eating summons saliva, which raises the pressure sharply.',
            'Hence the characteristic tenderness: secretion against a rigid box.',
          ],
          answer: 'Eating summons secretion; the swollen gland rises against a tough, unyielding capsule, and the pressure is the pain.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Walk the parotid’s parasympathetic relay through all 5 links.',
          solution: [
            'Setup: the relay is a chain of 5, so take the links in order.',
            'Now the first: preganglionic fibres leave in CN IX.',
            'So the second: they ride the lesser petrosal nerve to the foramen ovale.',
            'Check the third and fourth: through the ovale, they synapse in the otic ganglion.',
            'Check the fifth: postganglionic fibres ride the auriculotemporal nerve into the gland.',
            'Hence IX → lesser petrosal → ovale → otic → auriculotemporal → secretion.',
          ],
          answer: 'CN IX → lesser petrosal nerve → foramen ovale → otic ganglion → auriculotemporal nerve into the gland.',
          figures: [{ caption: 'Figure 8 (solution) · The 5·link relay from the brainstem to the gland, drawn as a chain.', svg: anat5BSol2({ aria: 'the five link parotid relay chain from glossopharyngeal through lesser petrosal, foramen ovale, otic ganglion to auriculotemporal' }) }] },
        { q: 'Explain Frey syndrome as the relay’s misprint.',
          solution: [
            'Setup: the syndrome is postoperative, so start at the operation.',
            'Now the cut: parotidectomy divides the auriculotemporal’s relay to the gland.',
            'So the miswiring: parasympathetic fibres regrow along the cut sheath into the skin’s sweat glands.',
            'Check the readout: eating, which should water the mouth, sweats the cheek instead.',
            'Hence Frey syndrome: gustatory sweating — the relay misprinted onto the wrong organ.',
          ],
          answer: 'After parotidectomy, regrowing parasympathetic fibres rewire into sweat glands of the cheek skin; eating sweats the face — Frey syndrome.' },
        { q: 'Which branch does the lower lip most depend on, and what does its loss look like?',
          solution: [
            'Setup: the lower lip has one named nerve, so name it.',
            'Now the branch: the marginal mandibular, crossing the mandible low and exposed.',
            'So its targets: the lower lip’s depressor muscles.',
            'Check the loss: when the patient bares the teeth, the mouth sags to the injured side.',
            'Hence the marginal mandibular is the lower lip’s nerve, and its loss is the droop.',
          ],
          answer: 'The marginal mandibular branch; its loss shows as a drooping lower lip on the injured side when the teeth are bared.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Draw the danger area’s route from face to skull and price its honesty.',
          solution: [
            'Setup: the route has 3 stations, so place them in order.',
            'Now the first: the facial vein at the medial angle of the eye.',
            'So the second: the superior ophthalmic vein, running back with the ophthalmic artery.',
            'Check the third: the cavernous sinus, inside the skull — and no valves anywhere on the road.',
            'Hence squeeze a medial·angle pimple and infection climbs a valveless road: the danger area priced.',
          ],
          answer: 'Facial vein → superior ophthalmic vein → cavernous sinus, all valveless: the danger area’s 1 route.',
          figures: [{ caption: 'Figure 9 (solution) · The valveless road from the medial angle to the cavernous sinus.', svg: anat5BSol3({ aria: 'the danger area route from the medial angle of the eye via facial vein and superior ophthalmic vein to the cavernous sinus' }) }] },
        { q: 'Contrast the muscles of expression with the muscles of mastication by nerve and depth.',
          solution: [
            'Setup: two muscle families share the face, so split them by plane and nerve.',
            'Now the mimics: muscles of facial expression sit in the superficial fascia.',
            'So their nerve: the facial, the one the parotid carries in its sandwich.',
            'Check the chewers: muscles of mastication lie deeper, all supplied by the trigeminal’s mandibular division.',
            'Hence superficial mimics to VII, deep chewers to V3 — and the parotid stands between them.',
          ],
          answer: 'Expression muscles: superficial fascia, supplied by VII. Mastication muscles: deeper plane, supplied by V3.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A post·parotidectomy patient sweats over the cheek when eating. Explain the lesion and name the syndrome.',
          solution: [
            'Setup: the symptom is eating·locked, so open the relay census.',
            'Now the normal relay: IX through the otic ganglion should water the mouth via the gland.',
            'So the lesion: the cut auriculotemporal sheath let parasympathetic fibres regrow into sweat glands.',
            'Check the mismatch: the stimulus is salivary, the readout is sweat — the misprint is the diagnosis.',
            'Hence the relay’s misprint named: Frey syndrome, gustatory sweating.',
          ],
          answer: 'Frey syndrome: parasympathetic salivary fibres misregrew into cheek sweat glands after parotidectomy.' },
        { q: 'Assemble the whole gland census into one operation plan and price each step’s stake.',
          solution: [
            'Setup: the operation follows the lesson’s order, so plan it stepwise.',
            'Now step 1: find the facial nerve at the stylomastoid foramen — palsy is the first risk.',
            'So step 2: follow the trunk through the sandwich, splitting the 2 lobes along its plane.',
            'Check step 3: spare the relay and the capsule’s 2 sensory nerves where disease allows.',
            'Check step 4: lift the specimen with the duct’s course respected, and mind the marginal mandibular at the mandible’s edge.',
            'Hence the operation is the lesson: find the nerve, respect the sandwich, mind the branches, price the relay.',
          ],
          answer: 'Find VII first, split the lobes along its plane, spare relay and capsule nerves, respect the duct and the marginal mandibular — the census as an operation.' },
      ] },
    ],
    },
    {
      kind: 'quiz',
      title: 'The parotid quiz: 5 pins',
    items: [      {
        q: 'The parotid duct opens in the mouth opposite which landmark?',
        options: ['the lower lateral incisor', 'the upper second molar', 'the upper central incisor', 'the lower first molar', 'the palate’s midline raphe'],
        answer: 1,
        explain: 'The duct’s papilla is the ward’s readout and its address is dental: it sits opposite the upper second molar, the (b) row. (a) the lower lateral incisor is nowhere near the buccinator’s course; (c) the upper central incisor belongs to the midline; (d) the lower first molar is on the wrong arch; (e) the midline raphe carries no duct. The 5 cm duct crosses the masseter, turns at its edge, pierces the buccinator, and ends by that one molar — the census’s dental signature, priced honestly.',
      },
      {
        q: 'Which structure lies most superficially inside the parotid gland?',
        options: ['the external carotid artery', 'the retromandibular vein', 'the auriculotemporal nerve', 'the facial nerve', 'the great auricular nerve'],
        answer: 3,
        explain: 'The sandwich law prices depth: the facial nerve is the top slice — row (d). (a) the external carotid is the deepest tenant; (b) the retromandibular vein holds the middle; (c) the auriculotemporal rides the gland’s surface from outside, not inside the sandwich; (e) the great auricular is a capsule nerve entirely outside the gland. Finding the nerve first is the whole craft, because the 2 lobes are made by its trunk and the 5 branches fan from it.',
      },
      {
        q: 'The parotid’s parasympathetic relay synapses in which ganglion?',
        options: ['the ciliary ganglion', 'the pterygopalatine ganglion', 'the otic ganglion', 'the submandibular ganglion', 'the geniculate ganglion'],
        answer: 2,
        explain: 'The 5·link relay lands at the otic ganglion, row (c), below the foramen ovale. (a) the ciliary serves the eye via III; (b) the pterygopalatine serves the lacrimal and palatal glands via VII; (d) the submandibular serves the submandibular and sublingual glands via VII; (e) the geniculate is VII’s sensory ganglion, not a parasympathetic switch. The relay chain is IX, then lesser petrosal, then the ovale door, then otic, then auriculotemporal into the gland.',
      },
      {
        q: 'Gustatory sweating of the cheek after parotidectomy is named:',
        options: ['Bell syndrome', 'Horner syndrome', 'Ramsay Hunt syndrome', 'Frey syndrome', 'Sjögren syndrome'],
        answer: 3,
        explain: 'The misprinted relay is Frey syndrome — row (d). (a) Bell names the facial palsy, not the sweat; (b) Horner is the sympathetic triad of the neck’s chain; (c) Ramsay Hunt is the VII zoster syndrome with ear vesicles; (e) Sjögren is the dry·gland autoimmune census. In Frey, parasympathetic fibres that should feed the gland regrow into the skin’s sweat glands — eating sweats the cheek, the relay’s misprint made visible.',
      },
      {
        q: 'The trunk that is found first at the stylomastoid foramen is the:',
        options: ['glossopharyngeal nerve', 'vagus nerve', 'hypoglossal nerve', 'accessory nerve', 'facial nerve'],
        answer: 4,
        explain: 'The stylomastoid foramen is VII’s exit, and the trunk found there is the facial nerve — row (e) — that enters the gland to make the 2 lobes and fan the 5 branches. (a) IX exits with the jugular trio; (b) X rides the jugular foramen to the chest; (c) XII leaves by its own canal to the tongue; (d) XI exits the jugular foramen to the shoulder muscles. Only VII leaves by the stylomastoid door into the parotid’s box, which is why the surgeon finds it first.',
      },

    ],
    },
  ],
}
