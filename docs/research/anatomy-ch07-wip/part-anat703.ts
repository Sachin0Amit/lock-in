import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 7.3 · The Arch-and-Pouch Craft — seat C (orchestrator
   direct-write, RUN 58: both waves died EMPTY — the run-56/57 ladder).
   Vivid palette + svg helpers, prefixed a73/f73. The throat's stacked
   bars and pockets: every derivative DROPS and DRAGS; the adult position
   is the receipt of the journey.
   ================================================================ */

const a73 = {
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

const a73FONT = 'system-ui, sans-serif'

function f73Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a73FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a73.paper}"/>` +
    inner +
    '</svg>'
  )
}

function f73Txt(
  x: number, y: number, s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? a73.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function f73Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function f73Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function f73Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function f73Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function f73Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    f73Rrect(x, y - 15, wBox, 22, 11, a73.tintB, color, 1.4) +
    f73Txt(x + wBox / 2, y, s, { size: 11.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------- body figures ---------- */

function f73Fig1(): string {
  const parts: string[] = []
  parts.push(f73Txt(230, 24, 'The arch stack and the pouch pockets', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  const archNerve = ['V', 'VII', 'IX', 'X sup.', 'X rec.']
  const ys = [44, 104, 164, 224, 284]
  for (let i = 0; i < 5; i++) {
    parts.push(f73Rrect(60, ys[i], 170, 40, 10, i % 2 === 0 ? a73.tintA : a73.tintB, a73.structure, 1.8))
    parts.push(f73Txt(76, ys[i] + 25, `arch ${[1, 2, 3, 4, 6][i]}`, { size: 11.5, fill: a73.tealInk, anchor: 'start', bold: true }))
    parts.push(f73Label(250, ys[i] + 25, `nerve ${archNerve[i]}`, a73.conn))
  }
  parts.push(f73Txt(45, 350, 'the fifth arch never forms in humans', { size: 11.5, fill: a73.warn, anchor: 'start' }))
  parts.push(f73Line(60, 298, 230, 298, a73.warn, 1.4, '5 4'))
  const pouches = ['middle ear + tube', 'palatine tonsil', 'inf. parathyroids + thymus', 'sup. parathyroids + C cells']
  for (let i = 0; i < 4; i++) {
    parts.push(f73Rrect(330, 44 + i * 60, 230, 44, 8, a73.white, a73.accent, 1.6))
    parts.push(f73Txt(344, 62 + i * 60, `pouch ${i + 1}`, { size: 11, fill: a73.accent, anchor: 'start', bold: true }))
    parts.push(f73Txt(344, 78 + i * 60, pouches[i], { size: 10, fill: a73.inkOnPaper, anchor: 'start' }))
  }
  parts.push(f73Rrect(330, 284, 230, 24, 8, a73.paper, a73.warn, 1.2))
  parts.push(f73Txt(445, 300, 'pouch five — vestigial, dashes only', { size: 9.5, fill: a73.warn, anchor: 'middle' }))
  parts.push(f73Txt(230, 396, 'five bars contribute; five pockets are numbered; four pockets work', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(600, 420, 'The pharyngeal arch bars with their nerves and the pouch pockets', parts.join(''))
}

function f73Fig2(): string {
  const parts: string[] = []
  parts.push(f73Txt(220, 24, 'The skeletal drop of each arch', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  const drops: [string, string, string][] = [
    ['arch 1 (Meckel)', 'malleus, incus, mandible, sphenomandibular lig.', a73.conn],
    ['arch 2 (Reichert)', 'stapes, styloid, stylohyoid lig., lesser horn + upper hyoid', a73.accent],
    ['arch 3', 'greater horn + lower body of the hyoid', a73.teal],
    ['arch 4', 'thyroid cartilage', a73.structure],
    ['arch 6', 'cricoid + arytenoid cartilages', a73.mid],
  ]
  for (let i = 0; i < 5; i++) {
    const y = 50 + i * 62
    parts.push(f73Rrect(40, y, 150, 34, 8, a73.tintA, drops[i][2], 1.8))
    parts.push(f73Txt(50, y + 22, drops[i][0], { size: 11, fill: a73.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f73Line(115, y + 34, 115, y + 50, drops[i][2], 1.6))
    parts.push(f73Arrow(115, y + 50, 115, y + 56, drops[i][2], 1.6))
    parts.push(f73Txt(190, y + 22, drops[i][1], { size: 10.5, fill: a73.ink, anchor: 'start' }))
  }
  parts.push(f73Txt(220, 386, 'the drop ends in bone and cartilage — the ladder the ward names', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(560, 404, 'Each arch bar and its skeletal derivatives as a vertical drop', parts.join(''))
}

function f73Fig3(): string {
  const parts: string[] = []
  parts.push(f73Txt(220, 24, 'The descent irony of pouches three and four', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(40, 50, 130, 46, 8, a73.tintA, a73.accent, 1.8))
  parts.push(f73Txt(105, 70, 'pouch 3', { size: 11.5, fill: a73.accent, anchor: 'middle', bold: true }))
  parts.push(f73Txt(105, 86, 'inf. parathyroids + thymus', { size: 9, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Rrect(230, 50, 130, 46, 8, a73.tintB, a73.structure, 1.8))
  parts.push(f73Txt(295, 70, 'pouch 4', { size: 11.5, fill: a73.tealInk, anchor: 'middle', bold: true }))
  parts.push(f73Txt(295, 86, 'sup. parathyroids + C-cell body', { size: 9, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Arrow(105, 100, 105, 220, a73.accent, 2.4))
  parts.push(f73Txt(112, 150, 'the thymus drags its partners down', { size: 10.5, fill: a73.accent, anchor: 'start' }))
  parts.push(f73Arrow(295, 100, 295, 150, a73.structure, 1.6))
  parts.push(f73Rrect(60, 230, 90, 36, 8, a73.white, a73.accent, 2))
  parts.push(f73Txt(105, 252, 'inferior glands', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(250, 160, 90, 36, 8, a73.white, a73.structure, 2))
  parts.push(f73Txt(295, 182, 'superior glands', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(420, 190, 130, 76, 8, a73.white, a73.warn, 2))
  parts.push(f73Txt(485, 212, 'the irony', { size: 11, fill: a73.warn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(485, 232, 'pouch 3 (lower number', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(485, 248, 'of the pair) ends LOWER', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(220, 306, 'the thymus rides the same drag — the gland names are receipts, not addresses', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(600, 330, 'The descent of pouch three and four derivatives', parts.join(''))
}

function f73Fig4(): string {
  const parts: string[] = []
  parts.push(f73Txt(230, 24, 'The grooves and the membranes: the one survivor', { size: 15, fill: a73.ink, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(40, 46, 180, 240, 12, a73.tintA, a73.structure, 2))
  parts.push(f73Txt(130, 68, 'the neck’s outside', { size: 11.5, fill: a73.tealInk, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(60, 84, 50, 60, 6, a73.white, a73.accent, 1.8))
  parts.push(f73Txt(85, 118, 'groove 1', { size: 9.5, fill: a73.accent, anchor: 'middle', bold: true }))
  parts.push(f73Arrow(85, 150, 85, 190, a73.accent, 2))
  parts.push(f73Rrect(60, 196, 50, 40, 6, a73.tintB, a73.accent, 1.8))
  parts.push(f73Txt(85, 220, 'ear canal', { size: 9.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Rrect(140, 84, 60, 60, 6, a73.paper, a73.warn, 1.4))
  parts.push(f73Txt(170, 118, 'grooves 2 to 4', { size: 9, fill: a73.warn, anchor: 'middle', bold: true }))
  parts.push(f73Arrow(170, 150, 170, 185, a73.warn, 1.6))
  parts.push(f73Txt(170, 205, 'buried as the', { size: 9.5, fill: a73.warn, anchor: 'middle' }))
  parts.push(f73Txt(170, 219, 'cervical sinus', { size: 9.5, fill: a73.warn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(170, 233, 'then gone', { size: 9.5, fill: a73.warn, anchor: 'middle' }))
  parts.push(f73Rrect(280, 84, 150, 90, 8, a73.white, a73.conn, 2))
  parts.push(f73Txt(355, 106, 'membrane 1', { size: 11, fill: a73.conn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(355, 126, 'groove 1 meets', { size: 10, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(355, 142, 'pouch 1 here', { size: 10, fill: a73.inkOnPaper, anchor: 'middle' }))
  parts.push(f73Txt(355, 162, 'the eardrum', { size: 10.5, fill: a73.conn, anchor: 'middle', bold: true }))
  parts.push(f73Txt(230, 320, 'one groove survives as the ear canal — its floor is the eardrum', { size: 11.5, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(460, 344, 'The groove and membrane fate map', parts.join(''))
}

/* ---------- solution mini-figures ---------- */

function f73Sol1(): string {
  const parts: string[] = []
  const nerves = ['V', 'VII', 'IX', 'X sup', 'X rec']
  for (let i = 0; i < 5; i++) {
    parts.push(f73Rrect(20, 18 + i * 26, 90, 20, 5, i % 2 === 0 ? a73.tintA : a73.tintB, a73.structure, 1.4))
    parts.push(f73Txt(30, 32 + i * 26, `arch ${[1, 2, 3, 4, 6][i]}`, { size: 10, fill: a73.inkOnPaper, anchor: 'start', bold: true }))
    parts.push(f73Label(130, 32 + i * 26, nerves[i], a73.conn))
  }
  parts.push(f73Txt(120, 158, 'five bars, five nerve pairs — the throat’s wiring map', { size: 11, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(300, 172, 'The arch nerve ladder mini', parts.join(''))
}

function f73Sol2(): string {
  const parts: string[] = []
  const rows = ['1: middle ear + auditory tube', '2: palatine tonsil', '3: inferior parathyroids + thymus', '4: superior parathyroids + C cells']
  for (let i = 0; i < 4; i++) {
    parts.push(f73Rrect(20, 20 + i * 30, 260, 24, 6, i % 2 === 0 ? a73.tintB : a73.tintA, a73.accent, 1.6))
    parts.push(f73Txt(32, 37 + i * 30, rows[i], { size: 10.5, fill: a73.inkOnPaper, anchor: 'start', bold: true }))
  }
  parts.push(f73Txt(150, 156, 'four pockets work; the fifth is a dash in the builder’s notes', { size: 11, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(300, 170, 'The pouch pocket strip mini', parts.join(''))
}

function f73Sol3(): string {
  const parts: string[] = []
  parts.push(f73Dot(60, 40, 10, a73.tintB, a73.accent))
  parts.push(f73Txt(60, 70, 'pouch 3 pair', { size: 10.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Dot(180, 40, 10, a73.tintA, a73.structure))
  parts.push(f73Txt(180, 70, 'pouch 4 pair', { size: 10.5, fill: a73.inkOnPaper, anchor: 'middle', bold: true }))
  parts.push(f73Line(60, 52, 60, 120, a73.accent, 2))
  parts.push(f73Arrow(60, 120, 60, 130, a73.accent, 2))
  parts.push(f73Line(180, 52, 180, 90, a73.structure, 1.6))
  parts.push(f73Arrow(180, 90, 180, 100, a73.structure, 1.6))
  parts.push(f73Dot(60, 140, 8, a73.accent))
  parts.push(f73Txt(60, 166, 'ends INFERIOR', { size: 10, fill: a73.accent, anchor: 'middle', bold: true }))
  parts.push(f73Dot(180, 110, 8, a73.structure))
  parts.push(f73Txt(180, 136, 'ends SUPERIOR', { size: 10, fill: a73.tealInk, anchor: 'middle', bold: true }))
  parts.push(f73Txt(120, 196, 'the thymus drags pouch three the longer way down', { size: 11, fill: a73.tealInk, anchor: 'middle' }))
  return f73Svg(240, 210, 'The descent irony mini panel', parts.join(''))
}

/* ================================================================
   the lesson object
   ================================================================ */

export const lessonAnat703: Lesson = {
  id: 'anat-the-arch-and-pouch-craft',
  number: '7.3',
  title: 'The Arch-and-Pouch Craft',
  concepts: [
    'pharyngeal arch',
    'Meckel cartilage',
    'Reichert cartilage',
    'arch-nerve pairs',
    'pharyngeal pouch',
    'ultimobranchial body',
    'DiGeorge syndrome',
    'first-arch syndrome',
  ],
  objectives: [
    'Recount the census: six arches numbered, five that contribute; five pouches numbered, four that work.',
    'Name all five arch-nerve pairs and walk each arch’s skeletal derivatives as a vertical drop.',
    'List the four working pouches’ products and price the descent irony of the parathyroids.',
    'Assemble the failure receipts: DiGeorge’s triad and the first-arch syndromes.',
    'Trace the grooves and membranes — the one survivor and the tympanic membrane.',
  ],
  prerequisites: ['anat-the-hearts-septation-registers'],
  sources: ['moore-developing-human-register', 'langman-embryology-register', 'teachmeanatomy-pharyngeal-arches', 'statpearls-digeorge'],
  blocks: [
    { kind: 'para', text: 'Lesson 7.2 left a heart beating inside a folded tube. Now look at the throat side of the same embryo. Picture a stack of thick cushion-like bars pressed into the wall of the neck, like the ribs of a paper lantern, each bar carrying its own nerve, artery and cartilage core. Between the bars, little pockets bulge inward from the throat’s lining. These bars are the **pharyngeal arches** (pharynx = the throat; an arch is a supporting bar), and the pockets are the **pharyngeal pouches**. Every structure chapter 5 walked — the parotid and its nerve, the hyoid and its horns, the larynx and its cartilages — began its life on one of these bars or in one of these pockets. This lesson reads the builder’s ledger.' },
    { kind: 'para', text: 'A promise about method before the census. This chapter has priced windows and seams — WHEN things happen. The throat’s craft prices something different: WHO drops WHERE. Almost every hard question in this lesson is a journey question — which bar did it drop from, which pocket did it bud from, who dragged it, where did it land. So as you read, keep two columns in your head: the builder’s address (the bar or pocket of origin) and the adult’s address (where you find it on a patient). The lesson’s best receipts are the pairs where the two columns disagree.' },
    { kind: 'heading', text: 'The Census: Six Named, Five Built' },
    { kind: 'callout', tone: 'definition', title: 'The pharyngeal apparatus', text: 'The pharyngeal apparatus is the repeating bar-and-pocket construction of the embryo’s throat in weeks 4 to 5: bars (arches) outside, pockets (pouches) inside, grooves between the bars outside. In five-year-old words: it is the throat’s own brick wall — rows of soft bricks with the mortar pockets hidden between them, each brick carrying its own electric wire.' },
    { kind: 'para', text: 'Count with the register. SIX arches are numbered in the human embryo. But the FIFTH never forms — or forms as a whisper and vanishes — so FIVE bars actually contribute. The engine runs the arithmetic: 6 − 1 = 5. Now the pockets: FIVE pouches are numbered, and the fifth is vestigial — a dash in the notes — so FOUR pockets do real work: 5 − 1 = 4. Two subtractions, one lesson. Every exam question about “how many” starts here, and the answer always comes from this ledger, never from memory alone.' },
    { kind: 'para', text: 'Why would a builder number a bar that never exists? Because the numbering follows the blood-vessel pattern of our ancestors — the fishy plan of paired throat supports. Humans inherited the numbering, dropped the fifth bar, and repurposed the rest. That is the deep reason the arch nerves look untidy in the adult: they are the wiring of an older machine, kept by descent. Hold that thought; the nerve pairs below are the receipt.' },
    { kind: 'para', text: 'Here is the rehearsal trick that makes the census stick. Say it as a story of subtraction, not a list of facts. The builder planned six bars and five pockets; evolution trimmed one of each; the trim is the whole census. Then hang the wirings on the trimmed frame: five bars that remain, five wires, four pockets that work. Any exam question that seems to ask for a list is really asking for this frame — and a frame survives exam nerves far better than a list, because you can rebuild a lost piece from the neighbours, exactly as this chapter rebuilds every number from the register.' },
    { kind: 'figure', caption: 'Figure 7.3-1 — The five contributing bars with their nerves beside the four working pockets (the fifth pocket dashed). The two census subtractions — 6 − 1 = 5 arches, 5 − 1 = 4 pouches — are pinned beneath.', svg: f73Fig1() },
    { kind: 'heading', text: 'The Nerve Pairs: Five Wires, Five Bars' },
    { kind: 'para', text: 'Each contributing bar carries exactly one cranial nerve, and the pairing is the most-asked embryology ladder in the neck. Arch one is served by the **trigeminal** (CN V) — its mandibular branch (V3) runs the muscles that chew. Arch two is served by the **facial** (CN VII). Arch three by the **glossopharyngeal** (CN IX). Arch four by the **vagus** (CN X) through its superior laryngeal branch. Arch six by the vagus again, through its **recurrent laryngeal** branch. Five wires, five bars — the engine counts the map: five entries, one nerve per bar.' },
    { kind: 'para', text: 'Chapter 5 priced the recurrent laryngeal nerve’s long detour around the great vessels; now you can finally say WHY the detour exists. The nerve belongs to arch six, whose bar sits low in the neck. The arches’ blood vessels remodel dramatically — the sixth arch’s distal vessel becomes the ductus arteriosus you met in 7.2 — and the nerve, hooked under that vessel, is dragged along with the heart’s descent. The adult’s detour is the embryo’s receipt. The same honesty you learned from the parathyroid journey below applies to the nerve: adult position is travel history.' },
    { kind: 'callout', tone: 'insight', title: 'One nerve per bar, and no more', text: 'The tidy one-nerve-per-bar rule is the lantern’s wiring diagram. When a disorder hits a bar, the nerve tells you WHICH bar was hit: chewing trouble with V (arch one), facial expression with VII (arch two), swallowing sensation with IX (arch three), and the two laryngeal branches of X for arches four and six. The ladder is diagnostic, not decorative.' },
    { kind: 'para', text: 'One refinement on the first bar’s wire, because the exam likes the split. The trigeminal carries three big branches, but only ONE of them is the arch-one nerve: the mandibular (V3) runs the bar’s muscles and carries its general sensation. The other two branches serve territories that grew nearby rather than the bar itself. The honest reading of any trigeminal question is therefore “which branch?” first — the bar’s payroll is V3 only, and the ladder’s first row is V3, not V-the-whole.' },
    { kind: 'heading', text: 'The Skeletal Drop of Each Bar' },
    { kind: 'para', text: 'Each bar’s cartilage core drops into named bone and cartilage. Arch one’s core is **Meckel’s cartilage** — named for the anatomist who mapped it. Its drop: the **malleus** and **incus** (two of the three ear bones), the **mandible** formed around the cartilage, and the **sphenomandibular ligament** that still ties jaw to skull. Four items — the engine pins the census. The muscles of mastication ride V3, one nerve, one bar, one job.' },
    { kind: 'para', text: 'Arch two’s core is **Reichert’s cartilage**, and its drop is just as crisp: the **stapes** (the third ear bone — the one from a different bar than its two partners!), the **styloid process**, the **stylohyoid ligament**, and the **lesser horn and upper body of the hyoid**. Four items again. Notice the ear-bone split: two hearing bones from arch one, one from arch two. Exams adore that split because it is the kind of fact only a ledger explains. The muscles of facial expression ride VII — the nerve that chapter 5 walked through the parotid.' },
    { kind: 'para', text: 'Arch three drops the **greater horn and lower body of the hyoid** — the part of the hyoid you did NOT get from arch two — and its muscle, the stylopharyngeus, rides IX. Arch four drops the **thyroid cartilage**, and its muscle, the cricothyroid, rides the superior laryngeal branch. Arch six drops the **cricoid and arytenoid cartilages**, and every other intrinsic laryngeal muscle rides the recurrent branch. Figure 7.3-2 draws the whole drop as a ladder; read it once and the hyoid’s two-part parentage becomes impossible to forget.' },
    { kind: 'para', text: 'The ladder also settles an argument you will eventually meet on a ward round: which arch “owns” the larynx? The honest answer is that the larynx is a four-and-six partnership — bar four builds its shield (the thyroid cartilage) and its pitch-raiser (the cricothyroid), while bar six builds its door-frame (cricoid and arytenoids) and every muscle that opens and closes the door except the pitch-raiser. One structure, two bars, two branches of one nerve. Splitting the larynx between its bars is not pedantry; it explains why a superior-laryngeal injury and a recurrent-laryngeal injury produce COMPLETELY different voices — one hits the pitch, the other hits the door.' },
    { kind: 'figure', caption: 'Figure 7.3-2 — The skeletal drop: arch one lands the malleus, incus, mandible and its ligament; arch two the stapes, styloid, its ligament and the hyoid’s upper part; arch three the hyoid’s lower part; arches four and six the laryngeal cartilages.', svg: f73Fig2() },
    { kind: 'callout', tone: 'warn', title: 'The hyoid is a two-bar composite', text: 'The hyoid’s upper part comes from arch two and its lower part from arch three — a composite bone straddling a boundary. When a question pins a hyoid part to “the” arch, the honest answer names the part first: lesser horn and upper body = arch two; greater horn and lower body = arch three. Composite structures need composite answers.' },
    { kind: 'para', text: 'The ear-bone trio deserves one more sentence of assembly logic, because the split across bars is the trio’s most-asked fact. The three bones work as one chain in the adult — drum to stapes to inner ear — yet the ledger shows the chain assembled from TWO bars, with malleus and incus dropping from Meckel’s core and the stapes from Reichert’s. Working together does not mean built together. Whenever an adult structure behaves as one machine, this chapter’s discipline is to ask for its parts’ BARS first — the parts carry their own birthplaces, and the birthplaces carry the nerves, and the nerves carry the clinic.' },
    { kind: 'heading', text: 'The Pockets and the Descent Irony' },
    { kind: 'para', text: 'Turn to the pockets. Pouch one becomes the **middle ear cavity** and the **auditory tube** — the space and the corridor that chapter 5’s ear lessons walked. Pouch two becomes the **palatine tonsil**, its crypts lined by pocket epithelium. Pouch three grows TWO products: the **inferior parathyroids** and the **thymus**. Pouch four also grows two: the **superior parathyroids** and the **ultimobranchial body**, which dives into the thyroid to become the **C cells** — the calcitonin makers. Four pockets, seven products; the engine pins each mapping.' },
    { kind: 'para', text: 'Pause on the thymus, pouch three’s chestward product, because its job explains the journey’s urgency. The thymus is the school where the immune system’s T cells learn their lessons — self from intruder — and the body cannot wait long for it. So the pouch does not wait for the neck to finish; it grows and descends early, carrying its parathyroid hitch-hikers on the way down. The urgency of the immune curriculum is why the drag exists at all, and why its receipt — the inferior parathyroids’ low address — is written into every neck surgeon’s map.' },
    { kind: 'para', text: 'Now the irony the lesson prices straight. The inferior parathyroids come from pouch THREE, and the superior parathyroids come from pouch FOUR. Read that again: the pouch with the SMALLER number (three) delivers the gland with the LOWER adult name. How? The thymus — pouch three’s other product — descends a long way into the chest, and the inferior parathyroids ride along before dropping off early. The superior parathyroids, from pouch four, barely travel at all, so they end up higher. The names superior and inferior are receipts of the JOURNEY, not labels of the builder’s order. The engine’s descent walk prices it step by step.' },
    { kind: 'figure', caption: 'Figure 7.3-3 — The descent: pouch three’s thymus drags its parathyroid partners down past pouch four’s barely-travelling pair — so the inferior glands come from the smaller-numbered pouch. The irony panel sits beside.', svg: f73Fig3() },
    { kind: 'callout', tone: 'definition', title: 'Ultimobranchial body', text: 'The ultimobranchial body is pouch four’s deep product that migrates INTO the thyroid gland and becomes the C cells, the source of calcitonin. In five-year-old words: a little travel case from pocket four that moves into the thyroid house and grows up to be the house’s calcium-counter.' },
    { kind: 'para', text: 'Pocket four’s second gift deserves its job description too. The C cells’ work — lowering blood calcium by damping bone’s release — is the quiet counterweight to the parathyroids’ raising work, and both regulators now live in one neighbourhood: the C cells inside the thyroid, the parathyroids on its back surface. The clinic’s calcium questions walk this neighbourhood daily, and the embryology explains the geography: one pocket sent the glands, the other sent the counterweight, and the thyroid simply hosted both. Two organs’ worth of regulation, one pocket pair’s journey.' },
    { kind: 'heading', text: 'The Failure Receipts' },
    { kind: 'para', text: 'The craft’s failures have names, and each name is a ledger line. **DiGeorge syndrome** is a failure of pouches three and four together — the thymus fails (no T-cell school), the parathyroids fail (low calcium, twitchy nerves), and — cross-reference 7.2 — the outflow tract often fails too, because the same neural-crest-steered construction corner is nearby: conotruncal defects travel with the pouch failure. The genetic receipt is a deletion at chromosome 22q11.2. Triad: thymic aplasia, hypocalcaemia, conotruncal defects. Three failures, one address.' },
    { kind: 'para', text: 'Notice how the triad TEACHES rather than lists. Each of the three failures is the loss of a product you already mapped: no thymus means no immune school (pouch three), low calcium means no parathyroid brake (pouches three and four), and the heart’s truncal defect means the neighbouring construction corner faltered with them. DiGeorge is the ledger read backwards — the failures pointing to their shared address. When you can derive a syndrome from the map, you stop memorising it; that is the craft’s whole reward.' },
    { kind: 'para', text: 'The first bar has its own receipt, named the **first-arch syndrome**: under-built first-arch structures produce facial and jaw malformations, with Treacher Collins syndrome and Pierre Robin sequence as the classic named forms. The bar’s bones and its chewing muscles share the failure because they share the bar — the under-built mandible, the displaced ear bones and the weak masticators are one finding read at three depths. Name the bar and the family; the individual syndromes are its variants.' },
    { kind: 'heading', text: 'The Grooves and the One Survivor' },
    { kind: 'para', text: 'The grooves between the bars have their own honest ledger, and it is the shortest in the chapter. Of the four outside grooves, only the FIRST survives as a real structure — it deepens into the **external acoustic meatus**, the ear canal. The first membrane between groove and pocket becomes the **tympanic membrane**, the eardrum — the meeting point where groove one’s outside world touches pouch one’s middle ear space. Grooves two to four are buried by the growing overhang of arch two into a temporary neck dimple, the **cervical sinus**, which normally vanishes without a trace.' },
    { kind: 'para', text: 'Persistence, of course, is a receipt too. A cervical sinus that fails to vanish is the classical branchial cleft cyst — a smooth lump in the neck that follows the buried groove’s address. And the arch arteries tell the same after-story on the vessel side: each bar carried its own artery, most of those vessels remodel away, and the survivors are the great vessels you already know — including the sixth arch’s distal piece, which 7.2 priced as the ductus arteriosus. One lantern, three ledgers: bones, pockets, vessels — and the nerves wait on all three.' },
    { kind: 'figure', caption: 'Figure 7.3-4 — The groove-and-membrane fate: groove one survives as the ear canal with membrane one as its floor (the eardrum); grooves two to four sink into the cervical sinus and normally vanish.', svg: f73Fig4() },
    { kind: 'callout', tone: 'historical', title: 'The cartilage names are biographies', text: 'Meckel’s cartilage (1780s) and Reichert’s cartilage (1830s) are named for embryologists who traced the bars by dissection and comparison — Reichert even followed the arch cores into the ear bones across species. The names you memorise are the receipts of two centuries of the same ledger-walking this lesson just did.' },
    { kind: 'heading', text: 'The Muscle Craft on Each Bar' },
    { kind: 'para', text: 'The bars also pre-hire their muscles, and the hiring list is examinable in one line per bar. Arch one hires the **muscles of mastication** — plus two small helpers with odd addresses, the tensor tympani in the middle ear and the anterior belly of the digastric and the mylohyoid in the floor of the mouth — all waiting for V3’s wiring. Arch two hires the **muscles of facial expression**, plus the stapedius, the stylohyoid and the posterior belly of the digastric — all VII-wired. Arch three hires exactly one muscle, the **stylopharyngeus**, on IX. Arch four hires the soft palate’s and throat’s constrictor team plus the **cricothyroid** on the superior laryngeal branch; arch six hires every OTHER intrinsic laryngeal muscle on the recurrent branch.' },
    { kind: 'para', text: 'Read the hiring list as a diagnostic ladder and it earns its keep twice. First, each muscle’s nerve is determined by its BAR, not by where the muscle ends up — that is why the cricothyroid (an intrinsically laryngeal muscle that lives with the arch-six cartilages) is wired by the arch-four branch instead: it was hired by bar four. Second, the tiny middle-ear muscles carry their bar numbers with them: the tensor tympani is a V3 muscle inside the ear because bar one built the ear’s walls, and the stapedius is a VII muscle there because bar two built the stapes it dampens. The bar travels; the payroll follows.' },
    { kind: 'para', text: 'The digastric muscle is the payroll’s neatest party trick. Its two bellies — one in front, one behind the hyoid — are hired by DIFFERENT bars: the anterior belly is arch one’s hire on V3, the posterior belly arch two’s hire on VII. The adult muscle looks like one strap; the ledger shows two crews joining at a shared tendon. Meet any question that asks “which nerve to the digastric?” and you now know the honest answer refuses to choose: it splits by belly, and the split is a two-line embryology receipt rather than a memorised oddity.' },
    { kind: 'table', caption: 'Table 7.3-B — The groove-and-vessel ledger after the bars: the one groove survivor, the buried pair, and the vessel survivors you already met.', head: ['Piece', 'Its fate', 'The receipt in the adult'], rows: [
        ['groove 1', 'deepens', 'the external acoustic meatus'],
        ['membrane 1', 'thins at the meeting of groove 1 and pouch 1', 'the tympanic membrane — the eardrum'],
        ['grooves 2 to 4', 'buried by arch two’s overgrowth into the cervical sinus', 'normally gone; persistence = a branchial cleft cyst'],
        ['arch arteries 1, 2, 5', 'largely remodel away', '— the lantern’s spare wires'],
        ['arch artery 6 (left, distal)', 'persists as the fetal bypass', 'the ductus arteriosus (7.2), later the ligamentum arteriosum'],
      ] },
    { kind: 'heading', text: 'Worked Illustrations' },
    { kind: 'example', title: 'Walk the census arithmetic (6 − 1 = 5; 5 − 1 = 4)', steps: [
        'Setup: the register numbers six arches and five pouches.',
        'Now, strike the fifth arch: it never forms in humans — 6 − 1 = 5 bars contribute.',
        'So, strike the fifth pouch: vestigial — 5 − 1 = 4 pockets work.',
        'Hence, the two subtractions are the chapter’s first receipt: five bars, four pockets, every later mapping built on this census.',
      ] },
    { kind: 'example', title: 'Walk the nerve-pair table, row by row', steps: [
        'Setup: one nerve per bar — build the five-row table.',
        'Now, arch one to V (chewing), arch two to VII (face), arch three to IX (stylopharyngeus).',
        'So, arch four to X via the superior laryngeal (cricothyroid), arch six to X via the recurrent (the other intrinsics).',
        'Hence, five rows, five wires — and every row a diagnostic route: name the nerve, name the bar, name the muscle.',
      ], figures: [{ svg: f73Sol1(), caption: 'The nerve ladder, the table walked as a picture.' }] },
    { kind: 'example', title: 'Price the descent irony, step by step', steps: [
        'Setup: pouch three grows the inferior parathyroids AND the thymus; pouch four grows the superior pair.',
        'Now, the thymus descends far into the chest, dragging pouch three’s parathyroids with it part of the way.',
        'So, pouch three’s pair drops off LOWER in the neck than pouch four’s pair, which barely travels.',
        'Hence, the inferior parathyroids come from the smaller-numbered pouch — the name is a journey receipt, exactly like the recurrent nerve’s detour.',
      ], figures: [{ svg: f73Sol3(), caption: 'The two journeys compared: the long drag and the short drop.' }] },
    { kind: 'heading', text: 'The Ledger Table' },
    { kind: 'table', caption: 'Table 7.3-A — The full craft ledger: each bar with its nerve and skeletal drop; each pocket with its products.', head: ['Bar / pocket', 'Nerve', 'The drop / the product'], rows: [
        ['arch 1 (Meckel)', 'CN V', 'malleus + incus + mandible + sphenomandibular ligament; chewing muscles'],
        ['arch 2 (Reichert)', 'CN VII', 'stapes + styloid + stylohyoid ligament + lesser horn and upper hyoid; facial muscles'],
        ['arch 3', 'CN IX', 'greater horn + lower body of hyoid; stylopharyngeus'],
        ['arch 4', 'CN X (superior laryngeal)', 'thyroid cartilage; cricothyroid'],
        ['arch 6', 'CN X (recurrent laryngeal)', 'cricoid + arytenoid cartilages; the other intrinsic laryngeals'],
        ['pouch 1', '—', 'middle ear cavity + auditory tube'],
        ['pouch 2', '—', 'palatine tonsil (crypts)'],
        ['pouch 3', '—', 'inferior parathyroids + thymus'],
        ['pouch 4', '—', 'superior parathyroids + ultimobranchial body (C cells)'],
      ] },
    { kind: 'terms', items: [
        { term: 'pharyngeal arch', def: 'One of the throat’s repeated bars in weeks 4 to 5 — mesenchyme around a cartilage core, carrying its own nerve and artery; five contribute in humans.' },
        { term: 'pharyngeal pouch', def: 'An inward pocket between two bars, lined by throat endoderm; four of the five numbered pouches produce named organs.' },
        { term: 'Meckel cartilage', def: 'Arch one’s cartilage core, whose surround forms the mandible and whose remnants are the malleus, incus and sphenomandibular ligament.' },
        { term: 'Reichert cartilage', def: 'Arch two’s cartilage core, dropping into the stapes, styloid process, stylohyoid ligament and the hyoid’s upper part.' },
        { term: 'ultimobranchial body', def: 'Pouch four’s deep product that enters the thyroid and becomes the calcitonin-secreting C cells.' },
        { term: 'DiGeorge syndrome', def: 'The third-and-fourth pouch failure: thymic aplasia, hypocalcaemia and conotruncal defects, classically on a 22q11.2 deletion.' },
      ] },
    { kind: 'derivation', title: 'Why the pouch names invert their numbers', statement: 'Show that pouch three’s products end up INFERIOR to pouch four’s, using only the drag register.', steps: [
        { label: 'The pairing', explanation: 'Pouch three buds two organs — parathyroids and thymus; pouch four buds two — parathyroids and the ultimobranchial body.' },
        { label: 'The drag', explanation: 'The thymus descends deep into the chest; pouch three’s parathyroids travel with it before releasing partway down.' },
        { label: 'The contrast', explanation: 'Pouch four’s parathyroids travel only a short way with their small partner, so they settle higher.' },
        { label: 'The receipt', explanation: 'Final positions: pouch three’s pair INFERIOR, pouch four’s pair SUPERIOR — inverted relative to the pouch numbers.' },
      ], result: 'Inferior glands from pouch $3$, superior glands from pouch $4$ — the descent, not the numbering, names the adult glands.' },
    { kind: 'derivation', title: 'Why the hyoid needs two bars', statement: 'Show that the hyoid is necessarily a composite of arch two and arch three, using the drop ladder only.', steps: [
        { label: 'The upper piece', explanation: 'The lesser horn and upper body drop from Reichert’s core — arch two’s gift, riding the VII bar’s territory.' },
        { label: 'The lower piece', explanation: 'The greater horn and lower body drop from arch three — the IX bar’s gift, arriving with the stylopharyngeus’s bar.' },
        { label: 'The junction', explanation: 'The two pieces fuse at the hyoid’s waist — a bone straddling the bar boundary exactly where the two bars meet.' },
        { label: 'The consequence', explanation: 'A hyoid question without a part named has no single-arch answer — the honest answer always splits by part first.' },
      ], result: 'Upper hyoid from arch $2$, lower hyoid from arch $3$ — one bone, two bars, a boundary you can point to.' },
    { kind: 'formula', name: 'The craft census', latex: '6 - 1 = 5 \\text{ arches}; \\quad 5 - 1 = 4 \\text{ pouches}', note: 'The fifth arch never forms in humans; the fifth pouch is vestigial. Two subtractions pin the whole chapter’s count.' },
    { kind: 'formula', name: 'One nerve per bar', latex: '\\text{arch} \\in \\{1,2,3,4,6\\} \\leftrightarrow \\{V, VII, IX, X_{sup}, X_{rec}\\}', note: 'Five contributing bars, five nerve pairs; the X split carries arches four and six.' },
    { kind: 'formula', name: 'The descent law', latex: '\\text{pouch } 3 \\text{ travels} \\; > \\; \\text{pouch } 4 \\text{ travels}', note: 'The thymus’s long drag drops pouch three’s glands lower than pouch four’s barely-travelling pair — the names are journeys.' },
    { kind: 'para', text: 'A final clinic paragraph before the exam corner, because the craft’s receipts are operationally real. A surgeon removing a neck lump first asks WHICH groove it came from; a paediatrician hearing a hoarse cry asks WHICH branch was hit — pitch (superior laryngeal, bar four) or door (recurrent, bar six); an immunologist meeting a baby with infections and low calcium asks about the pouches at one address. The throat’s embryology is not background reading for these moments — it IS the diagnostic instrument. That is the anatomy book’s whole bargain: walk the build, and the adult body reads as a map you can navigate from either end.' },
    { kind: 'terms', items: [
        { term: 'stylopharyngeus', def: 'Arch three’s single hired muscle — the IX-wired lifter of the throat, and the ladder’s cleanest one-bar-one-muscle example.' },
        { term: 'cervical sinus', def: 'The temporary neck dimple where grooves two to four are buried by arch two’s overgrowth; persistence is the branchial cleft cyst.' },
        { term: 'branchial cleft cyst', def: 'A neck lump that follows a buried groove’s address — the receipt of a cervical sinus that failed to vanish.' },
        { term: 'stapedius', def: 'Arch two’s tiny middle-ear muscle on VII, damping the stapes it helped build — the payroll following the bar into the ear.' },
        { term: 'tensor tympani', def: 'Arch one’s middle-ear muscle on V3 — the second proof that the ear’s muscles keep their bar numbers.' },
        { term: '22q11.2 deletion', def: 'The genetic address of DiGeorge syndrome — the pouches three-and-four failure with its conotruncal partner.' },
      ] },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE/NEXT price the pouch table and the descent irony directly — “inferior parathyroids come from which pouch?” is a perennial one-marker. USMLE Step 1 loves DiGeorge: expect the triad assembled from 22q11.2, and expect the conotruncal link to 7.2’s spiral septum in the same stem. MCAT asks the mapping logic — one nerve per bar, and which ear bones come from which arch. Walk Figure 7.3-1 the night before; the bars-with-nerves picture answers three question families.' },
    { kind: 'quiz', items: [
        { q: 'How many pharyngeal arches contribute to human structures?', options: ['six', 'four', 'seven', 'three', 'five'], answer: 4, explain: 'Six are numbered, but the fifth never forms in humans — 6 − 1 = 5 bars contribute. Four is the pouch count, not the arch count.' },
        { q: 'Which cranial nerve serves the second pharyngeal arch?', options: ['the trigeminal (CN V)', 'the glossopharyngeal (CN IX)', 'the vagus (CN X)', 'the facial (CN VII)', 'the hypoglossal (CN XII)'], answer: 3, explain: 'One nerve per bar: arch two is the facial nerve’s bar — its muscles of facial expression ride VII. V serves arch one, IX arch three, X arches four and six.' },
        { q: 'The inferior parathyroids come from which pouch?', options: ['pouch three', 'pouch four', 'pouch one', 'pouch two', 'pouch five'], answer: 0, explain: 'The descent irony: pouch three’s thymus drags its parathyroids down past pouch four’s pair — so the inferior glands come from the SMALLER-numbered pouch.' },
        { q: 'DiGeorge syndrome pairs which failures?', options: ['a first-arch failure alone', 'a third-and-fourth pouch failure', 'a fifth-arch failure', 'a groove-one failure', 'a membrane-one failure'], answer: 1, explain: 'DiGeorge is the third-and-fourth pouch failure: thymic aplasia, hypocalcaemia and conotruncal defects — on a 22q11.2 deletion. The first-arch failures are the Treacher Collins family.' },
        { q: 'The ultimobranchial body becomes which adult structure?', options: ['the thymus cortex', 'the tonsillar crypts', 'the middle ear lining', 'the C cells that make calcitonin', 'the tympanic membrane'], answer: 3, explain: 'Pouch four’s deep product dives into the thyroid to become the C cells — the calcitonin source. The thymus cortex is pouch three, the tonsil pouch two, and the middle ear pouch one.' },
      ] },
    { kind: 'exercises', sets: [
        { level: 'L1', questions: [
            { q: 'Name the four pouch products of pouches one and two.', solution: ['Setup: walk the pockets from the top.', 'Now, pouch one gives the middle ear cavity and the auditory tube.', 'So, pouch two gives the palatine tonsil with its crypts.', 'Hence, four products named: middle ear cavity, auditory tube, palatine tonsil, and its crypt lining.'], answer: 'Middle ear cavity, auditory tube, palatine tonsil (with crypts).', figures: [{ svg: f73Sol2(), caption: 'The pocket strip, walked top to bottom.' }] },
            { q: 'Which cartilage core belongs to arch one, and which to arch two?', solution: ['Setup: the two named cores.', 'Now, arch one carries Meckel’s cartilage.', 'So, arch two carries Reichert’s cartilage.', 'Hence, the names drop with the bars: Meckel first, Reichert second.'], answer: 'Arch one: Meckel cartilage. Arch two: Reichert cartilage.' },
          ] },
        { level: 'L2', questions: [
            { q: 'List arch two’s four skeletal drops.', solution: ['Setup: Reichert’s core drops into four named pieces.', 'Now, the ear piece: the stapes.', 'So, the skull piece: the styloid process; the tie: the stylohyoid ligament.', 'Hence, the hyoid piece: the lesser horn and upper body — four drops, one bar.'], answer: 'Stapes, styloid process, stylohyoid ligament, lesser horn and upper body of the hyoid.' },
            { q: 'Which muscles ride the recurrent laryngeal branch, and which bar hired them?', solution: ['Setup: the intrinsic laryngeal team splits by bar.', 'Now, the cricothyroid alone rides the superior laryngeal branch — bar four’s hire.', 'So, every OTHER intrinsic laryngeal muscle rides the recurrent branch — bar six’s crew.', 'Hence, the recurrent’s payroll: all the intrinsics except the cricothyroid, hired by arch six.'], answer: 'All intrinsic laryngeal muscles except the cricothyroid; hired by arch six.' },
            { q: 'Which nerve serves each of arches one, two and three?', solution: ['Setup: one nerve per bar.', 'Now, arch one is the trigeminal’s bar (V, with V3 to the chewing muscles).', 'So, arch two is the facial’s (VII); arch three the glossopharyngeal’s (IX).', 'Hence, the ladder: V, VII, IX — the first three wires of the throat’s map.'], answer: 'Arch 1: CN V. Arch 2: CN VII. Arch 3: CN IX.', figures: [{ svg: f73Sol1(), caption: 'The ladder the answer walks.' }] },
          ] },
        { level: 'L3', questions: [
            { q: 'Explain why the inferior parathyroids end up lower than the superior ones, naming both pouches.', solution: ['Setup: pouch three buds the inferior parathyroids and the thymus; pouch four buds the superior pair.', 'Now, the thymus descends deep, dragging pouch three’s parathyroids partway.', 'So, pouch three’s pair releases LOW; pouch four’s pair travels little and settles HIGH.', 'Hence, the adult names are journey receipts: inferior from pouch three, superior from pouch four — the numbering inverted by the drag.'], answer: 'Inferior parathyroids from pouch three (dragged by the descending thymus); superior parathyroids from pouch four (short travel).', figures: [{ svg: f73Sol3(), caption: 'The two journeys, the answer’s own picture.' }] },
            { q: 'A child has low calcium, no thymic shadow, and a truncal heart defect. Assemble the diagnosis from the ledger.', solution: ['Setup: three findings, three ledger lines.', 'Now, low calcium = parathyroid failure; no thymic shadow = thymic aplasia; a truncal defect = the conotruncal corner of 7.2.', 'So, the third-and-fourth pouch failure joins all three: DiGeorge syndrome.', 'Hence, the genetic receipt is the 22q11.2 deletion — one address, three failures.'], answer: 'DiGeorge syndrome — the 3rd-and-4th pouch failure on 22q11.2: hypocalcaemia, thymic aplasia, conotruncal defect.' },
            { q: 'Which muscles ride the recurrent laryngeal branch, and which bar hired them?', solution: ['Setup: the intrinsic laryngeal team splits by bar.', 'Now, the cricothyroid alone rides the superior laryngeal branch — bar four’s hire.', 'So, every OTHER intrinsic laryngeal muscle rides the recurrent branch — bar six’s crew.', 'Hence, the recurrent’s payroll: all the intrinsics except the cricothyroid, hired by arch six.'], answer: 'All intrinsic laryngeal muscles except the cricothyroid; hired by arch six.' },
          ] },
        { level: 'L4', questions: [
            { q: 'Build the full arch-to-nerve table from memory, then justify the X split.', solution: ['Setup: five bars, one nerve each.', 'Now, rows: arch 1 to V, arch 2 to VII, arch 3 to IX.', 'So, arches 4 and 6 both to X — the superior laryngeal branch serves 4 (cricothyroid), the recurrent branch serves 6 (the other intrinsics).', 'Hence, the split is one nerve with two branch names — the bar count is five, the nerve count is four, the branch count is five.'], answer: '1–V, 2–VII, 3–IX, 4–X (superior laryngeal), 6–X (recurrent laryngeal); CN X carries two bars on two named branches.' },
            { q: 'Why do the stapes and the malleus come from different arches when all three ear bones work together?', solution: ['Setup: the three hearing bones are malleus, incus, stapes.', 'Now, the ledger: malleus and incus drop from Meckel’s core (arch one); the stapes drops from Reichert’s core (arch two).', 'So, the working chain spans a bar boundary — the team was assembled from two crews.', 'Hence, the composite answer: two bones from arch one, one from arch two — a ledger fact no adult anatomy alone can explain.'], answer: 'Malleus + incus from arch one (Meckel); stapes from arch two (Reichert) — the ear’s chain is a two-bar composite.' },
            { q: 'A stem describes a jaw and ear-bone malformation with chewing-muscle weakness. Price it on the ledger.', solution: ['Setup: jaw, ear bones and chewing muscles all ride one bar.', 'Now, arch one drops the mandible, the malleus and incus, and its V3 runs the chewing muscles.', 'So, all three findings are arch-one findings — the first-arch syndrome family (Treacher Collins, Pierre Robin).', 'Hence, the receipt: one bar under-built, its nerve route still routed, its drops named.'], answer: 'A first-arch (Meckel) failure: mandible + malleus/incus + V3 findings — the first-arch syndrome family.' },
          ] },
        { level: 'L5', questions: [
            { q: 'DiGeorge joins a pouch failure to a heart failure. Explain the join using both lessons’ registers.', solution: ['Setup: 7.3 owns the pouches; 7.2 owns the outflow corner.', 'Now, pouches three and four fail together (22q11.2): thymus and parathyroids absent.', 'So, the same developmental corner is patrolled by neural-crest cells that also steer the spiral septum — their disruption brings conotruncal defects alongside.', 'Hence, one address (22q11.2), two lessons’ receipts: the pouch ledger and the outflow ledger fail in the same child — which is exactly why DiGeorge stems feel like two exams in one.'], answer: 'Pouches 3 + 4 fail (thymus, parathyroids) while the neural-crest-steered outflow fails alongside (conotruncal defects) — one 22q11.2 address, two ledgers.' },
            { q: 'Two students argue: “The inferior parathyroids are named for their pouch.” Referee with the drag register.', solution: ['Setup: the claim — inferior glands come from a “lower” pouch.', 'Now, the ledger: pouch three (numerically lower than four) delivers the INFERIOR glands — so the claim is backwards.', 'So, the names track the journey, not the number: the thymus’s drag, not the pouch’s label, set the adult position.', 'Hence, the honest ruling: adult position is travel history — the student who quoted the journey wins, and the same referee call applies to the recurrent nerve’s detour from 7.2.'], answer: 'The claim is inverted: inferior glands come from pouch three — the name records the thymus-drag journey, not the pouch number.' },
          ] },
        { level: 'L6', questions: [
            { q: 'Design the one-question probe that separates a first-arch failure from a DiGeorge failure on a stem, using only this lesson.', solution: ['Setup: both are “something in the throat failed” — the stem must be split by one question.', 'Now, ask: are the failures SKELETAL (jaw, ear bones, chewing) or ORGAN-POCKET (thymus, calcium, heart)?', 'So, skeletal findings = the first-arch family (Meckel, Treacher Collins/Pierre Robin); organ-pocket findings = the 3rd/4th pouch failure (DiGeorge, 22q11.2).', 'Hence, the probe — “bones or organs?” — routes the stem to the right ledger in one move.'], answer: 'Ask “bones or organs?”: skeletal = first-arch syndrome; organ-pocket (thymus/calcium/heart) = DiGeorge, 22q11.2.' },
            { q: 'A model embryo loses its neural crest migration entirely. Using 7.1, 7.2 and this lesson, predict the throat-and-heart receipt in order.', solution: ['Setup: three lessons share one cell type.', 'Now, 7.1: the crest buds from the fold crests — the plate still folds, the tube still closes (crest-independent windows hold: day 22 to 25 to 27-28).', 'So, 7.2: the spiral septum (weeks 5 to 7) fails — truncal/TGA-class outflow findings; 7.3: arch remodelling falters — arch-derivative findings ride the same loss.', 'Hence, the ordered receipt: a closed neural tube with a beating heart, then outflow and arch failures together — exactly the DiGeorge-shaped corner, arrived at by a different door.'], answer: 'Tube closes and beats on schedule; then the crest-dependent weeks 5-to-7 work fails together — outflow (7.2) and arch derivatives (7.3) — the DiGeorge-shaped corner by another door.' },
          ] },
      ] },
    { kind: 'para', text: 'Close the craft with its ledger restated. Five bars contributed (the fifth never formed) with five nerve pairs — V, VII, IX, and X’s two branches for arches four and six. The skeletal drops: Meckel to malleus, incus and mandible; Reichert to stapes, styloid and the hyoid’s upper part; arch three to the hyoid’s lower part; arches four and six to the laryngeal cartilages. Four pockets worked: ear and tube, tonsil, inferior parathyroids with the thymus, superior parathyroids with the C-cell body — and the thymus’s drag inverted the gland names. The failures have addresses: first-arch syndromes on the bar, DiGeorge on the pockets with 22q11.2, a buried groove leaving its cyst. Every line is pinned; the throat’s whole adult map now reads as one receipt.' },
        { kind: 'para', text: 'One last walk before the hand-off, the whole ladder in a breath. Six numbered, five built, five wired, four pockets working; malleus and incus from Meckel, stapes from Reichert, the hyoid split at its waist, the larynx split between bar four and bar six; pouches to ear, tonsil, thymus and glands, the drag inverting the gland names; groove one surviving as the ear canal, its floor the eardrum; DiGeorge at the one address, first-arch syndromes on their bar. If you can say that breath back, you own the craft — and the exam can only ask you for pieces of it.' },
{ kind: 'para', text: 'And the hand-off to 7.4. This lesson followed pieces as they DROPPED and DRAGGED; the last lesson of the chapter asks the doctor’s two remaining questions — how twins come to share (or not share) the same house, and WHEN the whole build is fragile enough that one bad exposure rewrites the receipts. The critical period you will meet sits inside the same weeks this chapter has been walking; the split ladder repeats the lesson’s oldest rule — timing decides the outcome. Bring the census discipline; the receipt page closes the chapter.' },
  ],
}
