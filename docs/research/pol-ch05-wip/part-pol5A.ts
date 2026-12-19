import type { Lesson } from '../../../src/data/library/types'

// LockIn Library — Political Science, chapter 5, lesson 5.1 (seat A, RUN 36)
// 'Constitutions and the Rule of Law' — the political reading of constitutions.
// House slate palette only; shared SVG helpers below; engine checks live in v-pol5A.ts.

const c5A = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' }
const f5A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5A = (n: number) => Math.round(n * 100) / 100

const pol5ATxt = (x: number, y: number, s: string, size = 12.5, color: string = c5A.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5A(x)}" y="${r5A(y)}" font-family="${f5A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol5ALine = (x1: number, y1: number, x2: number, y2: number, color: string = c5A.ink, w = 2.4, dash?: string) =>
  `<line x1="${r5A(x1)}" y1="${r5A(y1)}" x2="${r5A(x2)}" y2="${r5A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol5ADot = (x: number, y: number, color: string = c5A.ink, r = 4) =>
  `<circle cx="${r5A(x)}" cy="${r5A(y)}" r="${r}" fill="${color}"/>`

const pol5ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c5A.white, stroke: string = c5A.ink, sw = 1.8) =>
  `<rect x="${r5A(x)}" y="${r5A(y)}" width="${r5A(w)}" height="${r5A(h)}" rx="${r5A(rad)}" ry="${r5A(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5ARect = (x: number, y: number, w: number, h: number, fill: string = c5A.white, stroke: string = c5A.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r5A(x)}" y="${r5A(y)}" width="${r5A(w)}" height="${r5A(h)}" rx="${r5A(rad)}" ry="${r5A(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c5A.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol5ALine(x1, y1, bx, by, color, w) +
    `<polygon points="${r5A(x2)},${r5A(y2)} ${r5A(bx + px)},${r5A(by + py)} ${r5A(bx - px)},${r5A(by - py)}" fill="${color}"/>`
}

const pol5ABadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r5A(x)}" cy="${r5A(y)}" r="9.5" fill="${c5A.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol5ATxt(x, y + 4, n, 11, c5A.ink, 'middle', '700')

const pol5ASvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the constitution-text chain from 1215 to 1958, with the two gap callouts
const pol5AFig1 = ({ aria }: { aria: string }): string => {
  const P = c5A
  let b = ''
  b += pol5ATxt(400, 26, 'The constitution-text chain, 1215 to 1958', 13.5, P.ink, 'middle', '700')
  b += pol5ARrect(560, 40, 230, 58, 8, P.panel, P.mid, 1.6)
  b += pol5ATxt(675, 57, 'the chain kept growing:', 10.5, P.ink)
  b += pol5ATxt(675, 73, 'Parliament Acts 1911 and 1949 cut', 10.5, P.ink)
  b += pol5ATxt(675, 89, 'the Lords veto to two years, then one', 10.5, P.mid)
  b += pol5ALine(30, 160, 775, 160, P.ink, 2.4)
  const nodes = [
    { yr: '1215', name: 'Magna Carta', above: false, ring: P.teal },
    { yr: '1628', name: 'Petition of Right', above: true, ring: P.teal },
    { yr: '1679', name: 'Habeas Corpus Act', above: false, ring: P.teal },
    { yr: '1689', name: 'Bill of Rights', above: true, ring: P.teal },
    { yr: '1701', name: 'Act of Settlement', above: false, ring: P.teal },
    { yr: '1707', name: 'Acts of Union', above: true, ring: P.teal },
    { yr: '1787', name: 'US Constitution', above: false, ring: P.amber },
    { yr: '1949', name: 'Grundgesetz', above: true, ring: P.amber },
    { yr: '1950', name: 'Indian Constitution', above: false, ring: P.amber },
    { yr: '1958', name: 'Fifth Republic', above: true, ring: P.amber },
  ]
  nodes.forEach((n, i) => {
    const x = 40 + i * 80
    b += pol5ADot(x, 160, n.ring, 4.5)
    if (n.above) {
      b += pol5ALine(x, 156, x, 130, P.sep, 1.4)
      b += pol5ATxt(x, 108, n.yr, 11.5, P.ink, 'middle', '700')
      b += pol5ATxt(x, 124, n.name, 10.5, P.mid)
    } else {
      b += pol5ALine(x, 164, x, 190, P.sep, 1.4)
      b += pol5ATxt(x, 202, n.yr, 11.5, P.ink, 'middle', '700')
      b += pol5ATxt(x, 218, n.name, 10.5, P.mid)
    }
  })
  b += pol5ALine(40, 242, 280, 242, P.teal, 2)
  b += pol5ALine(40, 236, 40, 248, P.teal, 2)
  b += pol5ALine(280, 236, 280, 248, P.teal, 2)
  b += pol5ATxt(160, 260, '474 years of uncodified pieces', 10.5, P.teal, 'middle', '700')
  b += pol5ALine(280, 242, 520, 242, P.amber, 2)
  b += pol5ALine(520, 236, 520, 248, P.amber, 2)
  b += pol5ATxt(400, 260, '98 years to the first codified model', 10.5, P.amber, 'middle', '700')
  b += pol5ATxt(400, 292, 'two gaps frame the story: 474 years of pieces, then 98 years to a single written text', 10.5, P.mid)
  return pol5ASvg(800, 310, aria, b)
}

// Figure 2 — Dicey's three pillars on one base
const pol5AFig2 = ({ aria }: { aria: string }): string => {
  const P = c5A
  let b = ''
  b += pol5ATxt(390, 26, 'Dicey (1835 to 1922): the rule of law in three principles', 13, P.ink, 'middle', '700')
  b += pol5ATxt(390, 46, 'Introduction to the Study of the Law of the Constitution, 1885', 10.5, P.mid)
  b += pol5ARrect(55, 90, 210, 190, 8, P.white, P.teal, 2.2)
  b += pol5ABadge(73, 108, '1', P.teal)
  b += pol5ATxt(160, 112, 'No arbitrary power', 12, P.tealInk, 'middle', '700')
  b += pol5ATxt(160, 138, 'no punishment except for a breach', 10.5, P.ink)
  b += pol5ATxt(160, 154, 'of law established in the ordinary', 10.5, P.ink)
  b += pol5ATxt(160, 170, 'courts: discretion without law', 10.5, P.mid)
  b += pol5ATxt(160, 186, 'is itself unlawful', 10.5, P.mid)
  b += pol5ARrect(285, 90, 210, 190, 8, P.white, P.green, 2.2)
  b += pol5ABadge(303, 108, '2', P.green)
  b += pol5ATxt(390, 112, 'Equality before the law', 12, P.ink, 'middle', '700')
  b += pol5ATxt(390, 138, 'officials stand under the ordinary', 10.5, P.ink)
  b += pol5ATxt(390, 154, 'law and the ordinary courts, not', 10.5, P.ink)
  b += pol5ATxt(390, 170, 'under special privilege or', 10.5, P.mid)
  b += pol5ATxt(390, 186, 'administrative exception', 10.5, P.mid)
  b += pol5ARrect(515, 90, 210, 190, 8, P.white, P.orange, 2.2)
  b += pol5ABadge(533, 108, '3', P.orange)
  b += pol5ATxt(620, 112, 'Rights as the result', 12, P.ink, 'middle', '700')
  b += pol5ATxt(620, 138, 'the constitution is the result of', 10.5, P.ink)
  b += pol5ATxt(620, 154, 'the ordinary law: rights come', 10.5, P.ink)
  b += pol5ATxt(620, 170, 'from judicial decisions, not', 10.5, P.mid)
  b += pol5ATxt(620, 186, 'from a founding document', 10.5, P.mid)
  b += pol5ARrect(40, 280, 700, 46, 10, P.panel, P.ink, 2)
  b += pol5ATxt(390, 300, 'the ordinary law and the ordinary courts', 12.5, P.ink, 'middle', '700')
  b += pol5ATxt(390, 316, 'the single base all three principles stand on', 10.5, P.mid)
  b += pol5ATxt(390, 348, 'all three flow from one idea: power answers to law made and applied in the ordinary way', 10.5, P.mid)
  return pol5ASvg(780, 360, aria, b)
}

// Figure 3 — the codified/uncodified x rigid/flexible grid with four systems placed
const pol5AFig3 = ({ aria }: { aria: string }): string => {
  const P = c5A
  let b = ''
  b += pol5ATxt(365, 46, 'rigid: a special procedure is needed to change it', 11, P.ink)
  b += pol5ARrect(90, 60, 550, 190, 6, P.white, P.ink, 1.8)
  b += pol5ALine(365, 60, 365, 250, P.sep, 1.4)
  b += pol5ALine(90, 155, 640, 155, P.sep, 1.4)
  b += pol5ATxt(84, 152, 'uncodified', 11, P.mid, 'end', '700')
  b += pol5ATxt(84, 168, 'no single text', 10.5, P.mid, 'end')
  b += pol5ATxt(648, 152, 'codified', 11, P.mid, 'start', '700')
  b += pol5ATxt(648, 168, 'one authoritative text', 10.5, P.mid, 'start')
  b += pol5ATxt(365, 272, 'flexible: the ordinary process can change it', 11, P.ink)
  b += pol5ABadge(197, 170, '1', P.teal)
  b += pol5ATxt(227, 196, 'United Kingdom', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(227, 214, 'an uncodified chain plus conventions', 10.5, P.mid)
  b += pol5ABadge(445, 70, '2', P.amber)
  b += pol5ATxt(475, 95, 'United States', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(475, 113, 'Article V: two gates', 10.5, P.mid)
  b += pol5ABadge(555, 90, '3', P.orange)
  b += pol5ATxt(585, 115, 'Germany', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(585, 133, 'eternity clause 79(3)', 10.5, P.mid)
  b += pol5ABadge(487, 137, '4', P.red)
  b += pol5ATxt(505, 150, 'India', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(505, 168, 'Article 368: the blend', 10.5, P.mid)
  b += pol5ATxt(505, 218, 'the rare corner: written yet easily changed', 10.5, P.faint)
  b += pol5ATxt(390, 300, 'the axes are independent: how a constitution is written does not fix how it can be changed', 10.5, P.mid)
  return pol5ASvg(780, 320, aria, b)
}

// Figure 4 — the Indian judicial-review ladder
const pol5AFig4 = ({ aria }: { aria: string }): string => {
  const P = c5A
  let b = ''
  b += pol5ARrect(40, 196, 230, 44, 8, P.white, P.teal, 2)
  b += pol5ABadge(58, 196, '1', P.teal)
  b += pol5ATxt(155, 214, 'Golaknath, 1967', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(155, 230, '11 judges, 6:5: rights beyond amendment', 10.5, P.mid)
  b += pol5AArrow(272, 216, 298, 160, P.mid, 2)
  b += pol5ARrect(300, 128, 240, 56, 8, P.white, P.orange, 2.2)
  b += pol5ABadge(318, 128, '2', P.orange)
  b += pol5ATxt(420, 148, 'Kesavananda Bharati, 1973', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(420, 166, '13 judges, the largest bench, 7:6', 10.5, P.ink)
  b += pol5ATxt(420, 180, 'amendment cannot touch the basic structure', 10.5, P.mid)
  b += pol5AArrow(542, 158, 568, 92, P.mid, 2)
  b += pol5ARrect(570, 60, 210, 56, 8, P.white, P.amber, 2.2)
  b += pol5ABadge(588, 60, '3', P.amber)
  b += pol5ATxt(675, 80, 'Minerva Mills, 1980', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(675, 98, '4:1: the amending power', 10.5, P.ink)
  b += pol5ATxt(675, 112, 'itself sits inside limits', 10.5, P.mid)
  b += pol5ALine(155, 240, 155, 250, P.mid, 2)
  b += pol5ARrect(20, 250, 760, 60, 8, P.white, P.ink, 2)
  b += pol5ATxt(400, 272, 'The constitutional base', 12, P.ink, 'middle', '700')
  b += pol5ATxt(400, 290, 'Article 13 voids laws that breach fundamental rights; Article 226 gives the high courts writ power', 10.5, P.ink)
  b += pol5ATxt(400, 304, 'Article 32 moves the Supreme Court to enforce rights: Ambedkar called it the heart and soul', 10.5, P.mid)
  b += pol5ATxt(400, 336, 'the ladder climbs from rights enforcement to limits on the amending power itself', 10.5, P.mid)
  return pol5ASvg(800, 350, aria, b)
}

// Solution figure 1 — the higher-law pyramid
const pol5ASol1 = ({ aria }: { aria: string }): string => {
  const P = c5A
  let b = ''
  b += `<polygon points="300,50 373.7,127 226.3,127" fill="${P.panel}"/>`
  b += `<polygon points="226.3,127 373.7,127 448.3,205 151.7,205" fill="${P.white}"/>`
  b += `<polygon points="151.7,205 448.3,205 520,280 80,280" fill="${P.panel}"/>`
  b += `<polygon points="300,50 520,280 80,280" fill="none" stroke="${P.ink}" stroke-width="2"/>`
  b += pol5ALine(226.3, 127, 373.7, 127, P.sep, 1.4)
  b += pol5ALine(151.7, 205, 448.3, 205, P.sep, 1.4)
  b += pol5ALine(343, 95, 536, 95, P.sep, 1.2, '3 3')
  b += pol5ALine(410, 165, 536, 165, P.sep, 1.2, '3 3')
  b += pol5ALine(483.7, 242, 536, 242, P.sep, 1.2, '3 3')
  b += pol5ABadge(548, 91, '1', P.teal)
  b += pol5ATxt(566, 95, 'The constitution: the higher law', 11, P.ink, 'start', '700')
  b += pol5ATxt(566, 113, 'changed only by the special route', 10.5, P.mid, 'start')
  b += pol5ABadge(548, 161, '2', P.green)
  b += pol5ATxt(566, 165, 'Statutes made under it', 11, P.ink, 'start', '700')
  b += pol5ATxt(566, 183, 'void if it breaches the higher law', 10.5, P.mid, 'start')
  b += pol5ABadge(548, 238, '3', P.amber)
  b += pol5ATxt(566, 242, 'Delegated rules and by-laws', 11, P.ink, 'start', '700')
  b += pol5ATxt(566, 260, 'valid only inside the parent statute', 10.5, P.mid, 'start')
  b += pol5ATxt(380, 302, 'judicial review is the glue: each tier survives only inside the tier above', 10.5, P.ink)
  return pol5ASvg(760, 320, aria, b)
}

// Solution figure 2 — the rigidity spectrum ruler
const pol5ASol2 = ({ aria }: { aria: string }): string => {
  const P = c5A
  let b = ''
  b += pol5AArrow(60, 120, 730, 120, P.ink, 3)
  b += pol5ARrect(25, 40, 230, 56, 8, P.white, P.teal, 2)
  b += pol5ABadge(43, 40, '1', P.teal)
  b += pol5ATxt(140, 62, 'United Kingdom', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(140, 80, 'no special route: the ordinary', 10.5, P.mid)
  b += pol5ATxt(140, 94, 'process makes and unmakes any rule', 10.5, P.mid)
  b += pol5ARrect(275, 40, 230, 56, 8, P.white, P.green, 2)
  b += pol5ABadge(293, 40, '2', P.green)
  b += pol5ATxt(390, 62, 'India', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(390, 80, 'Article 368: special majority,', 10.5, P.mid)
  b += pol5ATxt(390, 94, 'some changes need half the states', 10.5, P.mid)
  b += pol5ARrect(525, 40, 230, 56, 8, P.white, P.amber, 2)
  b += pol5ABadge(543, 40, '3', P.amber)
  b += pol5ATxt(640, 62, 'United States', 11.5, P.ink, 'middle', '700')
  b += pol5ATxt(640, 80, 'Article V: two-thirds proposal,', 10.5, P.mid)
  b += pol5ATxt(640, 94, 'three-fourths ratification', 10.5, P.mid)
  b += pol5ALine(140, 96, 140, 116, P.mid, 1.6)
  b += pol5ALine(390, 96, 390, 116, P.mid, 1.6)
  b += pol5ALine(640, 96, 640, 116, P.mid, 1.6)
  b += pol5ADot(140, 120, P.teal, 4.5)
  b += pol5ADot(390, 120, P.green, 4.5)
  b += pol5ADot(640, 120, P.amber, 4.5)
  b += pol5ATxt(395, 146, 'harder to change as you move right', 10.5, P.mid)
  b += pol5ATxt(140, 180, 'flexible end: change follows daily politics', 10.5, P.teal)
  b += pol5ATxt(390, 180, 'the blend: harder but always possible', 10.5, P.green)
  b += pol5ATxt(640, 180, 'rigid end: change needs supermajorities', 10.5, P.amber)
  b += pol5ATxt(390, 216, 'the spectrum is about procedure, not importance: all three are higher law', 10.5, P.mid)
  return pol5ASvg(780, 236, aria, b)
}

// Solution figure 3 — the appointment-debate flow
const pol5ASol3 = ({ aria }: { aria: string }): string => {
  const P = c5A
  let b = ''
  b += pol5ATxt(400, 40, 'The appointment debate in five stations', 12.5, P.ink, 'middle', '700')
  const nodes = [
    { x: 20, ring: P.teal, l1: 'Second Judges Case', l2: '1993', l3: 'the collegium is born,', l4: 'judicial primacy begins' },
    { x: 178, ring: P.green, l1: 'Third Judges Case', l2: '1998', l3: 'CJI plus four senior', l4: 'judges: a bench of five' },
    { x: 336, ring: P.amber, l1: '99th Amendment', l2: 'NJAC Act, 2014', l3: 'a commission, not the', l4: 'collegium, picks judges' },
    { x: 494, ring: P.red, l1: 'The verdict', l2: '16 October 2015', l3: 'struck down 4:1,', l4: 'judicial primacy kept' },
    { x: 652, ring: P.ink, l1: 'The rule today', l2: 'collegium restored', l3: 'CJI plus four judges', l4: 'hold the field' },
  ]
  nodes.forEach((n, i) => {
    b += pol5ARrect(n.x, 80, 140, 90, 8, P.white, n.ring, 2)
    b += pol5ABadge(n.x + 18, 80, String(i + 1), n.ring)
    b += pol5ATxt(n.x + 70, 104, n.l1, 11, P.ink, 'middle', '700')
    b += pol5ATxt(n.x + 70, 121, n.l2, 10.5, P.mid)
    b += pol5ATxt(n.x + 70, 141, n.l3, 10.5, P.ink)
    b += pol5ATxt(n.x + 70, 155, n.l4, 10.5, P.ink)
    if (i < 4) b += pol5AArrow(n.x + 142, 125, n.x + 156, 125, P.mid, 2.2)
  })
  b += pol5ATxt(400, 210, 'from 1993 to 2015 the contest asked one question: who may choose the judges', 10.5, P.mid)
  b += pol5ATxt(400, 232, 'the 4:1 verdict on 16 October 2015 answered: the collegium, under judicial primacy', 10.5, P.mid)
  return pol5ASvg(800, 252, aria, b)
}

const pol5ABlocks: any[] = [
  { kind: 'heading', text: 'The State and Its Rulebook' },
  { kind: 'para', text: 'Every modern state runs on two layers of rules. The first layer is the ordinary law of the land: statutes, regulations and judgments, made and remade daily by whichever majority holds power. The second layer stands above the first and tells everyone, including the lawmakers themselves, who may make law, by what procedure, and within what limits. That second layer is the constitution, and political science reads it as higher law: the rulebook that organises power before power is exercised. A state without one is not lawless, but its politics must settle fundamental questions in each round of ordinary politics, which is exactly what a rulebook exists to avoid.' },
  { kind: 'para', text: 'A boundary note before the argument begins. Law and Legal Studies owns the legal depth of this subject: the doctrine, the drafting technique and the close reading of case law. This lesson keeps to the political question the constitution answers: how the higher law distributes, enables and restrains power, and what the rule of law demands of whoever wields it. The two readings meet but do not merge. Keep the political lens in view and the legal material will serve the argument instead of swallowing it.' },
  { kind: 'callout', tone: 'definition', title: 'The constitution as higher law', text: 'A constitution is the body of rules that creates the offices of the state, distributes power among them, and sets the procedures by which ordinary law is made and changed. It is higher law in two senses: ordinary statutes must fit inside it, and it can normally be changed only by a procedure weightier than the one that makes statutes. Where both features hold, courts or conventions can test daily politics against the rulebook.' },
  { kind: 'heading', text: 'Two Axes and Three Functions: What a Constitution Does' },
  { kind: 'para', text: 'Andrew Heywood sorts the work of a constitution into three functions, and the sorting is worth memorising because each function explains a different institution. First, constitutions supply the established rules: they create the legislature, the executive and the courts, state how each is composed, and fix how each is filled and emptied. Second, they state the rights and duties of government and governed: they declare what the state may do to citizens and what citizens may claim from the state. Third, they stand as the collection of rules: a single point of reference that gathers the fundamentals in one place, or, where no single place exists, spreads them across a recognised chain.' },
  { kind: 'para', text: 'Classifying constitutions runs on two independent axes. The first axis is textual: a codified constitution is contained in one authoritative written document, as in the United States or India; an uncodified constitution is spread across statutes, judicial decisions and conventions, as in the United Kingdom and New Zealand. The second axis is procedural: a rigid constitution demands a special, weightier procedure for amendment, while a flexible constitution changes through the ordinary legislative process. The two axes do not presuppose each other, and the grid they form is the fastest way to compare any two systems.' },
  { kind: 'figure', caption: 'The two-axis classification with the United Kingdom, the United States, Germany and India placed on the grid', svg: pol5AFig3({ aria: 'Grid of codified against uncodified and rigid against flexible constitutions with four countries placed' }) },
  { kind: 'para', text: 'The grid in the figure above carries the four systems this chapter returns to. The United Kingdom sits alone in the uncodified and flexible corner, ruled by an accumulation rather than a document. The United States and Germany occupy the codified and rigid corner, each behind its own amendment gate, Germany double-locked by its eternity clause. India takes the codified side but straddles the rigidity line: Article 368 is harder than an ordinary statute yet far easier than Article V, which is why the blend deserves its own station. The empty corner, codified yet easily changed, is rare because a people who bother to write a founding document usually bother to protect it.' },
  { kind: 'para', text: 'The classification pays its way the moment you ask how a constitution will change. Codification tells you where to look for the rules; rigidity tells you how hard they will be to move. A flexible uncodified constitution can absorb a new practice as soon as it becomes a convention; a rigid codified one forces every reform through supermajorities or state ratifications, which filters what gets through. Much of the comparative politics of constitutional reform is simply the two axes with dates attached.' },
  { kind: 'heading', text: 'The Texts: an Uncodified Chain and Three Codified Models' },
  { kind: 'para', text: 'The British constitution is a chain of pieces laid down across centuries rather than a text ratified in a founding summer. Magna Carta in 1215 first bound the crown to law, at least for the barons who forced it. The Petition of Right in 1628 renewed the demand against a Stuart king; the Habeas Corpus Act of 1679 made detention answerable to a court; the Bill of Rights of 1689 settled the quarrel between crown and parliament after 1688; the Act of Settlement of 1701 fixed the succession; and the Acts of Union of 1707 joined the two kingdoms. None of these texts was called a constitution when passed, and together they still are not one.' },
  { kind: 'para', text: 'The chain kept growing into the twentieth century. The Parliament Act of 1911 cut the House of Lords\u2019 veto over legislation from an absolute claim to a delay of two years, and the Parliament Act of 1949 cut the delay to one. Conventions grew alongside the statutes: collective cabinet responsibility, the royal assent refused for the last time in 1708, the leader who commands the Commons becoming prime minister. The gaps tell the story as sharply as the texts do: from Magna Carta to the Bill of Rights runs 474 years of gradual entrenchment, and from the Bill of Rights to the American convention of 1787 runs just 98 years, the span in which pieces became a model.' },
  { kind: 'figure', caption: 'The constitution-text chain from 1215 to 1958 with the 474-year and 98-year gaps marked between the pieces', svg: pol5AFig1({ aria: 'Timeline of constitution texts from Magna Carta 1215 to the Fifth Republic 1958 with two gap callouts' }) },
  { kind: 'para', text: 'The codified model writes the rulebook in one moment and one document. The United States drew its constitution in 1787, drafted at a founding convention and operative from 1789, and it has been amended rather than replaced ever since. Germany\u2019s Grundgesetz of 23 May 1949 was drafted as a provisional basic law for a defeated and divided state, yet it hardened into the founding text of the Federal Republic; its Article 79(3) is the famous eternity clause, forbidding any amendment that touches the federal structure, democracy or human dignity. France\u2019s Fifth Republic, adopted on 4 October 1958, is the third model: a codified constitution drafted around a president it later made directly elected.' },
  { kind: 'table', caption: 'Six texts that anchor the comparative story of this lesson', head: ['Text', 'Year', 'System', 'What it fixed'], rows: [
    ['Magna Carta', '1215', 'uncodified UK', 'the crown bound by law, rights forced from below'],
    ['Bill of Rights', '1689', 'uncodified UK', 'parliamentary privilege and limits on the crown'],
    ['Constitution of the United States', '1787', 'codified US', 'separation with checks and the amendment gate'],
    ['Grundgesetz', '1949', 'codified Germany', 'human dignity first and the eternity clause'],
    ['Constitution of India', '1950', 'codified India', 'fundamental rights and the Article 32 route'],
    ['Fifth Republic constitution', '1958', 'codified France', 'the dual executive of one republic'],
  ] },
  { kind: 'para', text: 'The table above gathers the anchors, and the contrast within it is the lesson\u2019s first payoff. The two uncodified entries were never drafted as constitutions; they are statutes that carried constitutional weight because politics made them permanent. The four codified entries were all born from founding moments: independence, defeat, partition and crisis. Where a constitution begins tells you what its authors feared: the Americans feared concentrated power, the Germans feared another collapse into barbarism, the French feared assembly rule, and the Indian makers feared both foreign rule\u2019s return and their own majority\u2019s temptation.' },
  { kind: 'callout', tone: 'historical', title: '474 years, then 98', text: 'The uncodified chain needed 474 years to run from Magna Carta in 1215 to the Bill of Rights in 1689, building restraint on the crown one piece at a time. Then, within 98 years of the Bill of Rights, the Americans wrote the pieces into one document in 1787. The uncodified way grows by accretion; the codified way is an act of foundation. Every later constitution inherits from both instincts: Germany and India wrote documents and then, like the British, surrounded them with conventions.' },
  { kind: 'heading', text: 'The Rule of Law: Dicey and Three Principles' },
  { kind: 'para', text: 'A. V. Dicey lived eighty-seven years, from 1835 to 1922, and in 1885 he published Introduction to the Study of the Law of the Constitution, the book that fixed two doctrines in the anglophone mind: the rule of law and parliamentary sovereignty. His method was Vinerian: state the principle, test it against the actual practice of English law, and admit where the theory outruns the facts. The book was written at fifty, from a lifetime of Oxford lectures, and it remains the standard first statement of what the rule of law means in a political sense.' },
  { kind: 'para', text: 'His first principle runs: no punishment except for a breach of law established in the ordinary courts. No one may be fined, imprisoned or otherwise punished except after conviction for a specific breach of the law of the land, proved before the ordinary tribunals. The negative force is the point: the principle excludes arbitrary power, wide discretion exercised without legal warrant, and punishment invented after the deed. Where officials can act first and invent the law later, the rule of law has already failed, whatever the constitution says.' },
  { kind: 'para', text: 'His second principle is equality before the law. Every person, whatever the office held, stands under the ordinary law of the land and answers in the ordinary courts: the tax collector and the minister have no special tribunal waiting for them. Dicey drew the point against the French administrative tradition, with its separate courts for the state; England, he argued, made officials ordinary defendants. Whether that was ever quite true of England matters less than what the principle demands: uniform accountability, with no zone where power answers to itself.' },
  { kind: 'para', text: 'His third principle is the strangest to students raised on written texts: the constitution is the result of the ordinary law. English rights, he argued, were not declared in a charter and then enforced; they were worked out in particular cases by the courts, and the constitution is simply the aggregate of those decisions. Rights come from judicial decisions, not from a document. The claim fits the uncodified chain of section two exactly, and it sets up the sharpest comparison in this lesson: Dicey\u2019s Britain derived its constitution from ordinary law, while codified states derive the ordinary law from their constitution. The figure below puts his three pillars on the one base they share.' },
  { kind: 'figure', caption: 'Dicey\u2019s three pillars of the rule of law standing on the ordinary law and the ordinary courts', svg: pol5AFig2({ aria: 'Three pillars of Dicey rule of law on a base of ordinary law and ordinary courts' }) },
  { kind: 'callout', tone: 'theorem', title: 'Parliamentary sovereignty, stated plainly', text: 'Dicey paired the rule of law with parliamentary sovereignty: Parliament may make or unmake any law whatever, and no body and no rule can override its enactments. There is no procedure Parliament must follow beyond its own ordinary one, and no court may strike down a statute. The two doctrines are not in tension in his scheme: rights survive precisely because Parliament answers to the voters, and because the courts enforce whatever Parliament has enacted. Written constitutions invert the pairing, which is why the sovereignty clause had to be read differently in India.' },
  { kind: 'heading', text: 'Judicial Review: from Marbury to the Basic Structure' },
  { kind: 'para', text: 'The codified world needed a device the uncodified world did not: some authority must be able to say that ordinary law has breached the higher law. The American invention came early. Marbury v. Madison, decided in 1803 by Chief Justice John Marshall, who lived from 1755 to 1835, arose from a midnight commission and ended with the court refusing to enforce an act of Congress as unconstitutional. The decision fell fourteen years into the republic, and it planted the origin of judicial review: courts may test ordinary law against the constitution and decline to apply what fails. No other single case has shaped written constitutions more.' },
  { kind: 'para', text: 'India built the device into its text from the start. Article 13 declares that any law inconsistent with the fundamental rights is, to that extent, void. Article 32 gives the right to move the Supreme Court directly for the enforcement of those rights, and Ambedkar called that article the heart and soul of the constitution, the very soul of it: a guarantee without an enforcement route would be a sermon. Article 226 extends the power sideways, letting high courts issue writs for any legal right, not only the fundamental ones. The base was written; the fights came over what stands above the amending power itself.' },
  { kind: 'para', text: 'The fights form a ladder. In Golaknath, 1967, eleven judges split 6:5 and held that parliament could not amend the fundamental rights at all. In Kesavananda Bharati, 1973, the largest bench ever assembled, thirteen judges, split 7:6 and reversed the absolute bar while planting the basic structure doctrine: the amending power under Article 368 is wide but cannot destroy the constitution\u2019s basic structure. In Minerva Mills, 1980, a bench of five split 4:1 and completed the balance: limited amending power is itself part of the basic structure, so parliament cannot amend away its own limits. The figure below draws the climb.' },
  { kind: 'figure', caption: 'The Indian judicial-review ladder from the Articles 13, 32 and 226 base up through the three great cases', svg: pol5AFig4({ aria: 'Ladder of Indian judicial review from Articles 13, 32 and 226 through Golaknath, Kesavananda Bharati and Minerva Mills' }) },
  { kind: 'para', text: 'Who guards the guardians became a live political question too, and India fought it through the appointments route. The Second Judges Case of 1993 created the collegium, shifting primacy in judicial appointments to the judges themselves. The Third Judges Case of 1998 widened the Supreme Court collegium to the Chief Justice plus four senior judges, five in all. Parliament answered with the 99th Amendment of 2014 and the NJAC Act, a commission that would pick judges together; a five-judge bench struck both down 4:1 on 16 October 2015, and judicial primacy was restored. The episode shows the deepest layer of the design: even the rules about who staffs the courts are themselves policed by the courts.' },
  { kind: 'callout', tone: 'warn', title: 'Who guards the guardians', text: 'The appointment battle is a warning about reading judicial review as neutral machinery. Every device that lets courts check politics also concentrates interpretive power in the courts, and the rules for staffing that power decide who really holds it. The collegium system was born from judicial case law, widened by judicial case law and defended against a constitutional amendment by judicial case law. Supporters read that as independence secured; critics read it as accountability denied. Both readings agree on the political fact: the guardian selects its own successors.' },
  { kind: 'heading', text: 'How Constitutions Change: Rigidity and Amendment' },
  { kind: 'para', text: 'Rigidity is a designed friction, and each system sets its own. The American Article V route has two gates. A proposal needs two-thirds of both houses of Congress or a convention called on the application of two-thirds of the states; ratification then needs three-fourths of the states. The census shows how heavy the gate is: 33 amendments have passed Congress, 27 have been ratified, and 6 fell at the states. The worked example below puts numbers on both gates as they stand today.' },
  { kind: 'example', title: 'Article V by the numbers', steps: [
    'Take the proposal gate: two-thirds of both houses means 67 of the 100 senators and 290 of the 435 representatives, or a convention on the application of two-thirds of the states.',
    'Now, take the ratification gate: three-fourths of the 50 states is 37.5, and a fraction of a state cannot ratify, so 38 states are needed.',
    'Check the historical census: 33 amendments passed Congress, 27 were ratified, so 33 − 27 = 6 fell at the states, the price of the second gate.',
    'Hence Article V is a two-gate device: proposal clears one chamber-wide supermajority, and ratification clears a near-national one.',
  ], answer: '67 senators, 290 representatives or a two-thirds convention; then 38 of 50 states to ratify.' },
  { kind: 'para', text: 'India\u2019s Article 368 is a deliberate blend. Most of the constitution can be amended by a special majority: a majority of the total membership of each house and a majority of not less than two-thirds of the members present and voting, which is harder than an ordinary statute and easier than Article V. Some changes climb further: amendments that touch the federal provisions, such as the distribution of powers between union and states, also need ratification by the legislatures of not less than half the states. The blend is why the Indian constitution is both the most amended of the great codified texts and the one whose core the courts have fenced off.' },
  { kind: 'para', text: 'The British route is the opposite pole: no special procedure exists to find. Constitutional statutes pass as ordinary statutes, by simple majority in the Commons, and later parliaments may repeal them by the same route. What the system has instead is political weight: pieces like Magna Carta or the Bill of Rights are repealed in form almost never, because no government wants the cost. Flexibility does not mean shallowness; it means the constitution moves at the speed of politics, which is why the Parliament Acts could adjust a veto in 1911 and again in 1949 without any founding convention meeting.' },
  { kind: 'para', text: 'Put the three routes on one ruler and the trade-off stands clear. Flexibility buys adaptation: the uncodified constitution absorbs social change without crisis, as the Parliament Acts show. Rigidity buys stability and minority protection: supermajorities stop a temporary majority from rewriting the rules in its own favour, and Germany\u2019s eternity clause stops even supermajorities. India\u2019s blend tries to price both: easy enough to amend for social reform, hard enough to make repeal of the core a national event. Every choice on the ruler buys something and pays somewhere else.' },
  { kind: 'callout', tone: 'insight', title: 'Amendment as the constitution\u2019s heartbeat', text: 'The amendment route is the best single diagnostic of a constitution\u2019s political theory. Ask one question: who must agree before the rulebook moves? Article V answers the states and supermajorities; Article 368 answers a weighted parliament, with the states added for federal matters; the British route answers today\u2019s majority. The basic structure doctrine then adds a fourth answer in India: nobody, for the core. Where change is hard, courts become the shock absorbers of change; where change is easy, courts can stay quiet.' },
  { kind: 'heading', text: 'The Making Census: India Writes Its Rulebook' },
  { kind: 'para', text: 'The Indian constitution was written by a body with a claim no drafters\u2019 convention has matched. The Constituent Assembly first sat on 9 December 1946, before independence, with the twilight of the British Raj behind it. It worked through committees and drafts until it adopted the constitution on 26 November 1949, and the text came into force on 26 January 1950, sixty-one days later, a date chosen for the anniversary of the independence pledge. The making took 2 years 11 months 18 days from first sitting to adoption, counted inclusively, and the derivation below shows the arithmetic of that count.' },
  { kind: 'derivation', title: 'Counting the making: 9 December 1946 to 26 November 1949', statement: 'The census says the making took 2 years 11 months 18 days. Derive the count inclusively, endpoint to endpoint.', steps: [
    { label: 'State the rule', explanation: 'Take the census convention first: the span counts both endpoint days, so an inclusive run from day a to day b contains (b − a) + 1 days.' },
    { label: 'Fix the years', explanation: 'Now, add years from 9 December 1946: two years land on 9 December 1948, and a third year would run past the November adoption, so the years count is 2.' },
    { label: 'Fix the months', explanation: 'Take the months from 9 December 1948: eleven months land on 9 November 1949, and one more month would overshoot 26 November, so the months count is 11.' },
    { label: 'Fix the days', explanation: 'Check the days from 9 November to 26 November inclusive: (26 − 9) + 1 = 18 days, exactly the census figure.' },
    { label: 'Conclude', explanation: 'Hence the making took 2 years 11 months 18 days, and from adoption on 26 November 1949 the text waited 61 days to commence on 26 January 1950.' },
  ], result: '2 years 11 months 18 days to adopt, counted inclusively; 61 days more to commencement on 26 January 1950.' },
  { kind: 'para', text: 'The census of the document is as striking as the calendar. The Assembly\u2019s membership finally stood at 299 when the work was done, after the provinces that went to Pakistan withdrew. The adopted text carried originally 395 articles in 22 parts, with 8 schedules, one of the longest written constitutions in the world. Growth started at once: the 1st Amendment of 1951 added the 9th Schedule, the list of laws shielded from challenge on rights grounds, and the schedules have grown to 12 in the text of today. A codified constitution, once written, becomes the standing arena for every later political fight.' },
  { kind: 'para', text: 'What does the census teach politically? First, that codification is an act of politics, not clerical work: 299 people argued for nearly three years because the distribution of power, and the rights against it, were being settled. Second, that the document was built to grow: 395 articles in 22 parts already included the amending machinery, and the 9th Schedule arrived within eighteen months of commencement. Third, that the courts would become the second author: Golaknath, Kesavananda Bharati and Minerva Mills rewrote the amending rules without a single amendment of their own. The rulebook and its guardians grew together.' },
  { kind: 'callout', tone: 'exam', title: 'Where this appears in examinations', text: 'Exam-style: UPSC GS2 asks the making census, the Article 368 special majority and the basic structure cases almost every cycle, so hold 2 years 11 months 18 days, 299 members and the 7:6 split of Kesavananda Bharati. CDS GK dates the chain: 1215, 1689, 1803, 1949, 1950. CLAT legal reasoning runs Marbury and the basic structure through hypotheticals, and CUET political science tests the codified-uncodified grid. UGC-NET Political Science favours Dicey\u2019s three principles against real cases, and A-Level and IB Global Politics ask for rule-of-law comparison across regimes.' },
  { kind: 'para', text: 'Put the lesson back together. A constitution is the higher law that organises power before power moves, and every system answers three questions about it: what does the text do, how was it written, and how can it change. The British chain answers with 474 years of accretion and ordinary repeal; the American, German and French texts answer with founding moments and amendment gates of descending or ascending weight; India answers with a blend, a written base of Articles 13, 32 and 226, and courts that guard even the amending power itself. Dicey\u2019s three principles remain the test any of these arrangements must ultimately pass: no punishment without breach, equality before the law, and a constitution that keeps power answerable somewhere.' },
  { kind: 'terms', items: [
    { term: 'Constitution', def: 'The body of higher law that creates the offices of the state, distributes power and sets the procedure for making and changing ordinary law.' },
    { term: 'Codified constitution', def: 'A constitution contained in one authoritative written document, as in the United States, Germany, France and India.' },
    { term: 'Uncodified constitution', def: 'A constitution spread across statutes, judicial decisions and conventions, as in the United Kingdom; the chain, not the document, is the constitution.' },
    { term: 'Rigid constitution', def: 'One amendable only by a special, weightier procedure, such as the American two-gate Article V route.' },
    { term: 'Flexible constitution', def: 'One amendable through the ordinary legislative process, as in the United Kingdom, where constitutional statutes pass as ordinary statutes.' },
    { term: 'Rule of law', def: 'Dicey\u2019s doctrine: no punishment except for a breach of law established in the ordinary courts, equality before the law, and rights as the result of ordinary judicial decisions.' },
    { term: 'Parliamentary sovereignty', def: 'Dicey\u2019s paired doctrine: Parliament may make or unmake any law, and no body can override its enactments.' },
    { term: 'Judicial review', def: 'The power, originated in Marbury v. Madison of 1803, to test ordinary law against the higher law and decline to apply what fails.' },
    { term: 'Basic structure doctrine', def: 'The Kesavananda Bharati holding of 1973: the Article 368 amending power cannot destroy the constitution\u2019s basic structure.' },
    { term: 'Collegium', def: 'The judges-created system of 1993 and 1998 under which the Chief Justice plus four senior judges put forward judicial appointments.' },
  ] },
  { kind: 'list', marker: 'roman', items: [
    'Ask what the higher law authorises: which offices exist, who fills them, and who may change the rules.',
    'Locate the text on both axes: codified or uncodified, rigid or flexible.',
    'Name the change route: ordinary process, the Article 368 blend, or the Article V two gates.',
    'Run the Dicey test: no punishment without breach, equality before the law, rights as court results.',
    'Trace judicial review: who may strike what down, from Marbury to the basic structure.',
    'Check the making census: who wrote it, how long it took, and how the document has grown.',
  ] },
  { kind: 'quiz', title: 'Quiz: the rulebook in five questions', items: [
    { q: 'Dicey published Introduction to the Study of the Law of the Constitution in 1885. Which claim belongs to his rule of law?', options: [
      'The constitution must be a single written founding document',
      'Officials answer only to special administrative tribunals of their own',
      'Parliament cannot change any law once it has been passed',
      'Rights come first from a founding charter and only later from courts',
      'Officials stand under the ordinary law of the land and the ordinary courts',
    ], answer: 4, explain: 'Equality before the law is Dicey\u2019s second principle: whatever the office, the person answers in the ordinary courts under the ordinary law, with no special tribunal waiting. The other options either invert his third principle, which makes rights the result of judicial decisions, or misstate parliamentary sovereignty, which lets Parliament unmake any law.' },
    { q: 'The Constituent Assembly first sat on 9 December 1946 and adopted the constitution on 26 November 1949. The making took:', options: [
      '2 years 9 months 18 days',
      '2 years 10 months 18 days',
      '2 years 11 months 18 days',
      '3 years 1 month 18 days',
      '2 years 11 months 26 days',
    ], answer: 2, explain: 'Counted inclusively from 9 December 1946: two years reach 9 December 1948, eleven more months reach 9 November 1949, and the days from 9 November to 26 November inclusive are (26 − 9) + 1 = 18. The text then waited 61 days to commence on 26 January 1950.' },
    { q: 'In Kesavananda Bharati (1973) the bench and the holding were:', options: [
      '11 judges, 6:5, with the amending power unlimited',
      '13 judges, 7:6, the basic structure doctrine limiting amendment',
      '13 judges, 7:6, allowing parliament to amend the basic structure',
      '9 judges, 5:4, taking fundamental rights outside amendment',
      '7 judges, 4:3, voiding Article 368 altogether',
    ], answer: 1, explain: 'Kesavananda Bharati was decided by 13 judges, the largest bench ever assembled, splitting 7:6: the Article 368 amending power is wide but cannot destroy the constitution\u2019s basic structure. The 11-judge 6:5 split belongs to Golaknath of 1967, which barred rights amendment absolutely; Minerva Mills of 1980 completed the balance on a 4:1 split.' },
    { q: 'Marbury v. Madison (1803) matters because:', options: [
      'It originated judicial review: courts may refuse to enforce an unconstitutional act',
      'It created the collegium for judicial appointments',
      'It first applied the German eternity clause to a statute',
      'It gave parliament sovereignty over the courts',
      'It ended the Petition of Right of 1628',
    ], answer: 0, explain: 'Decided by Chief Justice John Marshall fourteen years into the republic, Marbury established that courts may test ordinary law against the constitution and decline to apply what fails. The collegium is an Indian development of 1993, and parliamentary sovereignty is the opposite of what Marbury planted in a codified system.' },
    { q: 'The 99th Amendment and the NJAC Act were struck down on 16 October 2015 by:', options: [
      '4:1, restoring judicial primacy in appointments',
      '7:6, upholding the commission after a long hearing',
      '6:5, referring the question to a larger bench',
      'A unanimous bench that upheld the commission',
      '4:1, upholding the commission with a dissent',
    ], answer: 0, explain: 'A five-judge bench struck down both the 99th Amendment and the NJAC Act 4:1 on 16 October 2015, holding that judicial primacy in appointments is part of independence itself. The collegium of the Second and Third Judges Cases of 1993 and 1998 therefore remained the operative system.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on constitutions and the rule of law', sets: [
    { level: 'L1', questions: [
      { q: 'State what a constitution does for a polity, using the idea of higher law.', solution: [
        'Split the state\u2019s rules into two layers: the ordinary law made daily, and the rules about who may make that law.',
        'Take the second layer as the constitution: it creates the offices, distributes power and sets the procedures for changing everything else.',
        'Hence a constitution is higher law because ordinary statutes must fit inside it and because it usually demands a weightier procedure for its own amendment.',
      ], answer: 'the higher law that organises power before power is exercised' },
      { q: 'Distinguish a codified from an uncodified constitution, naming one example of each.', solution: [
        'Split the distinction by location: a codified constitution sits in one authoritative written document; an uncodified one is spread across statutes, cases and conventions.',
        'Take the examples: the United States and India are codified; the United Kingdom is uncodified, running on a chain from Magna Carta 1215 to the Parliament Acts.',
        'Check the consequence: codification gives a single point of reference, while the uncodified form lets practice enter the constitution as soon as it hardens into convention.',
        'So the axis is about where the rules live, not about whether the rules exist.',
      ], answer: 'codified: one document, as in the US; uncodified: a chain, as in the UK' },
    ] },
    { level: 'L2', questions: [
      { q: 'State Heywood\u2019s three functions of a constitution and match one institution to each.', solution: [
        'Split the functions: the established rules, the rights and duties of government and governed, and the collection of rules.',
        'Take the first: the established rules create the legislature, executive and courts and fix how each is filled and emptied.',
        'Take the second and third: the rights-and-duties function binds the state to citizens, and the collection function gives a single point of reference, or a recognised chain where no single text exists.',
        'Hence each function explains an institution: parliaments execute the first, courts enforce the second, and the document or chain serves the third.',
      ], answer: 'established rules; rights and duties of government and governed; the collection of rules' },
      { q: 'Explain Dicey\u2019s first principle of the rule of law and name what it excludes.', solution: [
        'Split the principle into its claim and its target: no punishment except for a breach of law established in the ordinary courts.',
        'Take the target: the principle excludes arbitrary power, wide discretion without legal warrant, and penalties invented after the deed.',
        'Check the mechanism: punishment must follow conviction for a specific breach, proved before the ordinary tribunals of the land.',
        'Hence where officials can act first and invent the law later, the rule of law has failed whatever the constitution says.',
      ], answer: 'no punishment except for a breach of law established in the ordinary courts' },
      { q: 'What does equality before the law demand of officials, and which tradition did Dicey contrast it with?', solution: [
        'Split the principle from its contrast: equality before the law makes every person answerable in the ordinary courts, whatever office the person holds.',
        'Take the official\u2019s position: ministers and collectors have no special tribunal waiting, so accountability is uniform with no zone where power answers to itself.',
        'Check the contrast: Dicey pointed at the French administrative tradition, with separate courts for the state, and claimed England made officials ordinary defendants.',
        'Hence the principle demands uniform accountability, and the contrast shows it is a political choice, not a technical one.',
      ], answer: 'officials stand under the ordinary law and the ordinary courts, against the French administrative tradition' },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the two gaps in the constitution-text chain: Magna Carta 1215 to the Bill of Rights 1689, and the Bill of Rights to the US Constitution of 1787.', solution: [
        'Take the first gap: 1689 − 1215 = 474 years of uncodified accretion, one piece at a time.',
        'Now, take the second gap: 1787 − 1689 = 98 years from the Bill of Rights to the first great codified model.',
        'So the chain needed nearly five centuries to build, and less than a century to inspire a written rival.',
        'Hence the two numbers frame the whole comparative story: accretion is slow, foundation is sudden.',
      ], answer: '474 years and then 98 years' },
      { q: 'The Article V census: 33 amendments have passed Congress and 27 have been ratified. How many fell at the states, and what does the figure show about the second gate?', solution: [
        'Take the census: 33 passed Congress, 27 were ratified.',
        'Now, compute the fall-out: 33 − 27 = 6 amendments fell at the states, failing the three-fourths ratification gate.',
        'Check the weight of the gate: today 38 of the 50 states are needed, a near-national supermajority that kills even proposals already passed by Congress.',
        'Hence the second gate does the filtering: Congress proposes more than the states will ratify, which is the rigidity Article V was designed to buy.',
      ], answer: '6 fell at the states; ratification by three-fourths is the real filter' },
      { q: 'Set out the facts of Marbury v. Madison: who decided it, when, and why it matters.', solution: [
        'Split the case into its parties and moment: Chief Justice John Marshall decided Marbury v. Madison in 1803, fourteen years into the republic.',
        'Take the holding: the court refused to enforce an act of Congress as unconstitutional, planting the origin of judicial review.',
        'Check the political meaning: some authority in a codified system must be able to say that ordinary law has breached the higher law, and the court claimed that role.',
        'Hence every later device of this lesson, from Article 13 to the basic structure, runs on the road Marbury opened.',
      ], answer: 'Marshall, 1803, fourteen years into the republic; the origin of judicial review' },
    ] },
    { level: 'L4', questions: [
      { q: 'Trace the ladder of Indian cases: Golaknath 1967, Kesavananda Bharati 1973 and Minerva Mills 1980, with bench sizes and splits.', solution: [
        'Split the ladder into its rungs: each case answered what the Article 368 amending power may touch.',
        'Take the first rung: Golaknath, 1967, eleven judges split 6:5, held that parliament could not amend the fundamental rights at all.',
        'Take the second and third rungs: Kesavananda Bharati, 1973, thirteen judges split 7:6, replaced the absolute bar with the basic structure doctrine; Minerva Mills, 1980, split 4:1, made limited amending power itself basic structure.',
        'Hence the ladder climbs from rights enforcement to limits on the amending power itself, with each rung narrower and more designed than the last.',
      ], answer: '11 judges 6:5; 13 judges 7:6 basic structure; 4:1 limited amending power' },
      { q: 'Reconstruct the appointment debate: what did the Second and Third Judges Cases create, what did the 99th Amendment try, and how did it end?', solution: [
        'Split the debate into four stations: creation, widening, response and verdict.',
        'Take creation and widening: the Second Judges Case of 1993 created the collegium, and the Third Judges Case of 1998 widened it to the Chief Justice plus four senior judges.',
        'Check the response and the verdict against the figure, which runs the stations end to end: the 99th Amendment of 2014 and the NJAC Act set up a commission, and a five-judge bench struck both down 4:1 on 16 October 2015, restoring judicial primacy.',
        'Hence the rules about who staffs the courts are themselves policed by the courts, which is the deepest layer of the design.',
      ], answer: 'collegium 1993, five judges 1998, commission struck down 4:1 on 16 October 2015',
        figures: [{ caption: 'The appointment debate from the 1993 collegium to the 2015 verdict', svg: pol5ASol3({ aria: 'Flow of the judicial appointment debate from the Second Judges Case to the 2015 verdict' }) }] },
      { q: 'Why did Germany entrench an eternity clause, and what does Article 79(3) protect?', solution: [
        'Split the clause into its setting and its content: the Grundgesetz of 23 May 1949 was written after defeat, division and barbarism.',
        'Take the content: Article 79(3) forbids any amendment that touches the federal structure, democracy or human dignity.',
        'Check the logic of entrenchment: the three protected items are the ones whose failure enabled the catastrophe, so even supermajorities may not move them.',
        'Hence the eternity clause is rigidity at its maximum: some rules are placed outside the reach of all amendment, however large the majority.',
      ], answer: 'Article 79(3) protects federalism, democracy and human dignity beyond all amendment' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate the trade-off between flexible and rigid amendment routes, placing the British, Indian and American systems on the spectrum.', solution: [
        'Split the trade-off: flexibility buys adaptation, rigidity buys stability and minority protection.',
        'Take the flexible pole against the figure\u2019s ruler: the British ordinary process lets constitutional statutes pass as ordinary statutes, so the constitution moves at the speed of politics.',
        'Check the rigid pole: Article V needs two-thirds in both chambers plus three-fourths of the states, and India\u2019s Article 368 blend sits between, harder than statute and easier than the two gates.',
        'Hence each route prices something: Britain pays in permanence, the United States pays in adaptability, and India\u2019s blend pays a little of both to get a little of both.',
      ], answer: 'flexibility buys adaptation, rigidity buys stability; India\u2019s blend prices both',
        figures: [{ caption: 'The rigidity spectrum from the ordinary British process to the American two-gate route', svg: pol5ASol2({ aria: 'Rigidity spectrum ruler with the British, Indian and American amendment routes placed' }) }] },
      { q: 'Evaluate Dicey\u2019s third principle, that the constitution is the result of the ordinary law, against the codified world.', solution: [
        'Split the principle from its setting: Dicey described a Britain where rights were worked out case by case and the constitution was their aggregate.',
        'Take the fit: the claim matches the uncodified chain of 1215 to 1707 exactly, where no founding document ever spoke first.',
        'Check the codified world: the United States, Germany and India reverse the order, deriving ordinary law from a written text that predates the cases.',
        'Hence the principle is best read as a description of one constitutional tradition, not a universal law: codified states make the document the source, uncodified states make the document the residue.',
      ], answer: 'true of the uncodified tradition; codified states invert the order' },
    ] },
    { level: 'L6', questions: [
      { q: 'Using the higher-law pyramid, place a constitutional amendment, a statute and a municipal by-law in order, and say what judicial review does to each.', solution: [
        'Split the three instruments onto the pyramid\u2019s tiers: the amendment lives at the constitutional tier, the statute at the middle tier, the by-law at the delegated bottom.',
        'Take the vertical rule from the figure: each tier survives only inside the tier above it, so the statute is valid while it fits the constitution and the by-law while it fits its parent statute.',
        'Check the enforcement mechanism: judicial review is the glue, letting courts void a by-law against its statute and a statute against the constitution.',
        'Hence the pyramid is not a diagram of importance but of validity: every lower rule borrows its force from the tier above, and the amendment route is the only way to move the top itself.',
      ], answer: 'amendment at the top, statute in the middle, by-law below; review voids what breaks the tier above',
        figures: [{ caption: 'The higher-law pyramid: constitution above statute above delegated rules', svg: pol5ASol1({ aria: 'Pyramid of higher law with constitution, statute and delegated rules in three tiers' }) }] },
      { q: 'Reconstruct the making census of the Indian constitution and say what it teaches about codification.', solution: [
        'Split the census into its calendar and its document: the Assembly first sat on 9 December 1946, adopted the text on 26 November 1949, and the constitution commenced on 26 January 1950.',
        'Take the calendar figure: the making took 2 years 11 months 18 days counted inclusively, with 61 days between adoption and commencement.',
        'Check the document figures: 299 members finally, originally 395 articles in 22 parts with 8 schedules; the 1st Amendment of 1951 added the 9th Schedule, and the schedules stand at 12 today.',
        'Hence codification is an act of politics built to grow: the document settled power and rights for nearly three years, and it has been amended and interpreted ever since.',
      ], answer: '9 December 1946 to 26 November 1949, 2 years 11 months 18 days; 299 members, 395 articles, 22 parts, 8 schedules' },
    ] },
  ] },
]

export const lessonPol5A: Lesson = {
  id: 'pol-constitutions-rule-of-law',
  number: '5.1',
  title: 'Constitutions and the Rule of Law',
  concepts: [
    'higher law',
    'codified and uncodified texts',
    'rigid and flexible amendment',
    'rule of law',
    'parliamentary sovereignty',
    'judicial review',
    'basic structure doctrine',
    'the collegium debate',
  ],
  objectives: [
    'State what a constitution does for a polity and sort texts on the codified-uncodified and rigid-flexible axes.',
    'Recount the British uncodified chain and place the American, German and French codified models in time.',
    'Set out Dicey\u2019s three principles of the rule of law and his doctrine of parliamentary sovereignty.',
    'Explain judicial review from Marbury v. Madison through Articles 13, 32 and 226 to the basic structure doctrine.',
    'Compare the Article V, Article 368 and ordinary British amendment routes and compute their arithmetic.',
    'Reconstruct the Indian making census from the first sitting of 1946 to the schedules of today.',
  ],
  prerequisites: ['pol-authority-and-legitimacy', 'pol-democracy-models-legitimacy'],
  sources: ['pol-ch05-ground'],
  blocks: pol5ABlocks,
}
