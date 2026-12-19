import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 5 "Constitutions and Institutions"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 36 fire, 2026-12-20,
 * the ALL-SUBJECTS rotation slot 6's fifth visit — ch.1 closed COMPLETE in
 * run 6-resume, ch.2 in RUN 15, ch.3 in RUN 20, ch.4 in RUN 24; the hss-lane
 * collision check NEGATIVE at STATE time: the sibling holds world-history
 * ch.7 VLM debt, the figures lane holds elementary-algebra 1.2; the seat
 * relaunch precedent held — seats A and C died empty twice on new agents and
 * landed whole on the proven seat's resumed context).
 *
 * THE PIN REGISTER: docs/research/pol-ch05-wip/pin_check_pol501.py
 * (100/100 GREEN, run BEFORE any prose — the three keys probed FREE against
 * the live library census by the orchestrator's key probes before the pin).
 * Engine law held: all three engines green before assembly (A 66/66; B
 * 82/82; C 102/102). The assembler keeps each seat's prefixed helpers
 * (pol5A..pol5C) and its own palette consts (c5A..c5C); the shipped lesson
 * objects are byte-pass-through from the parts. The official ground: the
 * AP US Government and Politics CED (apcentral.collegeboard.org, the
 * Fall-2026 effective edition), the Constitution Center's founding FAQs,
 * the UK Constitution Society's constitution explainer, the Dicey and
 * Bagehot source texts (Liberty Fund / the 1885 first edition), the
 * Indian Kanoon NJAC verdict of 16 October 2015 and the SC's sanctioned
 * strength census (SOURCE_LOG run-36 block).
 */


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


// LockIn Library — Political Science, chapter 5, lesson 5.2 (seat B, RUN 36)
// 'Executives and Leadership' — the political reading of the executive.
// House slate palette only; shared SVG helpers below; engine checks live in v-pol5B.ts.

const c5B = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' }
const f5B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5B = (n: number) => Math.round(n * 100) / 100

const pol5BTxt = (x: number, y: number, s: string, size = 12.5, color: string = c5B.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5B(x)}" y="${r5B(y)}" font-family="${f5B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol5BLine = (x1: number, y1: number, x2: number, y2: number, color: string = c5B.ink, w = 2.4, dash?: string) =>
  `<line x1="${r5B(x1)}" y1="${r5B(y1)}" x2="${r5B(x2)}" y2="${r5B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol5BDot = (x: number, y: number, color: string = c5B.ink, r = 4) =>
  `<circle cx="${r5B(x)}" cy="${r5B(y)}" r="${r}" fill="${color}"/>`

const pol5BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c5B.white, stroke: string = c5B.ink, sw = 1.8) =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" rx="${r5B(rad)}" ry="${r5B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5BRect = (x: number, y: number, w: number, h: number, fill: string = c5B.white, stroke: string = c5B.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r5B(x)}" y="${r5B(y)}" width="${r5B(w)}" height="${r5B(h)}" rx="${r5B(rad)}" ry="${r5B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c5B.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol5BLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r5B(x2)},${r5B(y2)} ${r5B(bx + px)},${r5B(by + py)} ${r5B(bx - px)},${r5B(by - py)}" fill="${color}"/>`
}

const pol5BBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r5B(x)}" cy="${r5B(y)}" r="9.5" fill="${c5B.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol5BTxt(x, y + 4, n, 11, c5B.ink, 'middle', '700')

const pol5BSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the two models side by side: fused vs separated
const pol5BFig1 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BTxt(196, 26, 'Parliamentary: the fused model', 13.5, P.ink, 'middle', '700')
  b += pol5BTxt(584, 26, 'Presidential: the separated model', 13.5, P.ink, 'middle', '700')
  b += pol5BRrect(16, 44, 360, 244, 10, P.white, P.sep, 1.6)
  b += pol5BBadge(34, 60, '1', P.teal)
  b += pol5BRrect(116, 54, 160, 40, 8, P.white, P.teal, 2)
  b += pol5BTxt(196, 70, 'Head of state', 11.5, P.tealInk)
  b += pol5BTxt(196, 85, 'the dignified part', 10.5, P.mid)
  b += pol5BLine(196, 94, 196, 126, P.mid, 1.8, '4 4')
  b += pol5BTxt(196, 113, 'appoints the leader the house will accept', 10.5, P.mid)
  b += pol5BRrect(36, 128, 320, 146, 8, P.panel, P.ink, 2)
  b += pol5BTxt(196, 146, 'Legislature: the house of the people', 11.5, P.ink)
  b += pol5BRrect(66, 158, 260, 44, 6, P.white, P.teal, 2)
  b += pol5BTxt(196, 176, 'Prime Minister and cabinet', 11.5, P.tealInk)
  b += pol5BTxt(196, 192, 'the efficient secret sits inside', 10.5, P.mid)
  b += pol5BArrow(100, 204, 100, 240, P.ink, 2.2)
  b += pol5BArrow(292, 240, 292, 204, P.ink, 2.2)
  b += pol5BTxt(196, 224, 'sustains and can dismiss', 10.5, P.mid)
  b += pol5BTxt(196, 262, 'fusion: the ministry lives in the house', 11, P.tealInk)
  b += pol5BRrect(404, 44, 360, 244, 10, P.white, P.sep, 1.6)
  b += pol5BBadge(422, 60, '2', P.amber)
  b += pol5BRrect(428, 88, 130, 48, 8, P.white, P.amber, 2)
  b += pol5BTxt(493, 106, 'President', 11.5, P.ink)
  b += pol5BTxt(493, 122, 'fixed term, own vote', 10.5, P.mid)
  b += pol5BRrect(606, 88, 140, 48, 8, P.white, P.green, 2)
  b += pol5BTxt(676, 106, 'Congress', 11.5, P.ink)
  b += pol5BTxt(676, 122, 'fixed term, own vote', 10.5, P.mid)
  b += pol5BArrow(562, 104, 602, 104, P.mid, 2)
  b += pol5BArrow(602, 124, 562, 124, P.mid, 2)
  b += pol5BRrect(428, 162, 318, 52, 8, P.panel, P.mid, 1.4)
  b += pol5BTxt(587, 180, 'neither hires nor fires the other', 10.5, P.ink)
  b += pol5BTxt(587, 196, 'checks run through money, courts, impeachment', 10.5, P.mid)
  b += pol5BTxt(584, 240, 'the president is both head of state and head of government', 10.5, P.amber)
  b += pol5BTxt(196, 310, 'confidence link: the house makes and unmakes ministries', 10.5, P.tealInk)
  b += pol5BTxt(584, 310, 'two mandates: dismissal only through impeachment', 10.5, P.amber)
  return pol5BSvg(780, 330, aria, b)
}

// Figure 2 — the Indian executive chain, Articles 52, 53, 74, 75(3), 76, and the cap
const pol5BFig2 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  const chain = [
    { x: 16, ring: P.orange, t: 'Article 52', l1: 'The President of India', l2: 'head of state of the union' },
    { x: 206, ring: P.orange, t: 'Article 53', l1: 'Executive power of the union', l2: 'vested in the President' },
    { x: 396, ring: P.teal, t: 'Article 74', l1: 'Council of Ministers', l2: 'aids and advises the President' },
    { x: 586, ring: P.teal, t: 'Article 75(3)', l1: 'Collective responsibility', l2: 'to the Lok Sabha' },
  ]
  chain.forEach((c, i) => {
    b += pol5BRrect(c.x, 62, 164, 74, 8, P.white, c.ring, 2)
    b += pol5BBadge(c.x + 14, 62, String(i + 1), c.ring)
    b += pol5BTxt(c.x + 82, 86, c.t, 12, P.ink, 'middle', '700')
    b += pol5BTxt(c.x + 82, 104, c.l1, 10.5, P.tealInk)
    b += pol5BTxt(c.x + 82, 120, c.l2, 10.5, P.mid)
  })
  b += pol5BArrow(182, 99, 204, 99, P.ink, 2.2)
  b += pol5BArrow(372, 99, 394, 99, P.ink, 2.2)
  b += pol5BArrow(562, 99, 584, 99, P.ink, 2.2)
  b += pol5BArrow(668, 138, 668, 166, P.amber, 2.2)
  b += pol5BRrect(300, 168, 380, 58, 10, P.panel, P.amber, 2)
  b += pol5BTxt(490, 188, '91st Amendment, 2003: ministers at most 15% of the Lok Sabha', 11, P.ink, 'middle', '700')
  b += pol5BTxt(490, 206, '543 seats × 0.15 = 81.45, so at most 81 ministers', 11, P.tealInk)
  b += pol5BRrect(16, 240, 360, 50, 8, P.white, P.teal, 1.8)
  b += pol5BTxt(196, 260, 'Article 76: the Attorney-General', 11.5, P.tealInk)
  b += pol5BTxt(196, 278, 'Article 88: right to speak in either House, no vote', 10.5, P.mid)
  b += pol5BRrect(404, 240, 360, 50, 8, P.white, P.green, 1.8)
  b += pol5BTxt(584, 260, '70th Amendment, 1992: the college widens', 11.5, P.ink)
  b += pol5BTxt(584, 278, 'Delhi and Puducherry join the Article 54 college', 10.5, P.mid)
  b += pol5BTxt(390, 322, 'power flows down the chain; responsibility flows back up to the house', 11, P.ink)
  return pol5BSvg(780, 340, aria, b)
}

// Figure 3 — the impeachment flow with the census and the Nixon note
const pol5BFig3 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BRrect(230, 40, 260, 62, 8, P.white, P.amber, 2)
  b += pol5BBadge(248, 40, '1', P.amber)
  b += pol5BTxt(360, 62, 'House: simple majority votes', 11.5, P.ink)
  b += pol5BTxt(360, 80, 'impeachment is the indictment, not the verdict', 10.5, P.mid)
  b += pol5BArrow(360, 104, 360, 128, P.ink, 2.2)
  b += pol5BRrect(230, 130, 260, 62, 8, P.white, P.orange, 2)
  b += pol5BBadge(248, 130, '2', P.orange)
  b += pol5BTxt(360, 152, 'Senate sits as a court', 11.5, P.ink)
  b += pol5BTxt(360, 170, 'two-thirds of senators must convict', 10.5, P.mid)
  b += pol5BArrow(360, 194, 360, 218, P.ink, 2.2)
  b += pol5BRrect(230, 220, 260, 62, 8, P.white, P.teal, 2)
  b += pol5BBadge(248, 220, '3', P.teal)
  b += pol5BTxt(360, 242, 'conviction removes at once', 11.5, P.ink)
  b += pol5BTxt(360, 260, 'the vice-president succeeds', 10.5, P.mid)
  b += pol5BLine(360, 284, 360, 300, P.sep, 1.6)
  b += pol5BRrect(20, 300, 680, 52, 8, P.white, P.sep, 1.4)
  b += pol5BTxt(360, 322, 'conviction has never reached two-thirds: the gate is real but rare', 11, P.ink)
  b += pol5BTxt(360, 340, 'House impeaches by simple majority; Senate convicts by two-thirds; removal only on conviction', 10.5, P.mid)
  b += pol5BRrect(20, 60, 190, 130, 10, P.panel, P.mid, 1.6)
  b += pol5BTxt(115, 84, 'The near-miss', 12, P.mid, 'middle', '700')
  b += pol5BTxt(115, 104, 'Nixon resigned in', 10.5, P.ink)
  b += pol5BTxt(115, 120, 'August 1974, before', 10.5, P.ink)
  b += pol5BTxt(115, 136, 'the full House voted', 10.5, P.ink)
  b += pol5BTxt(115, 162, 'no fifth impeachment', 10.5, P.mid)
  b += pol5BLine(212, 125, 228, 100, P.mid, 1.4, '3 3')
  b += pol5BRrect(510, 60, 190, 130, 10, P.panel, P.red, 2)
  b += pol5BTxt(605, 84, 'The census so far', 12, P.red, 'middle', '700')
  b += pol5BTxt(605, 104, 'impeached: Johnson, 1868', 10.5, P.ink)
  b += pol5BTxt(605, 120, 'Clinton, 1998', 10.5, P.ink)
  b += pol5BTxt(605, 136, 'Trump, 2019 and 2021', 10.5, P.ink)
  b += pol5BTxt(605, 162, '4 impeached, 0 removed', 12, P.red, 'middle', '700')
  return pol5BSvg(720, 380, aria, b)
}

// Figure 4 — cohabitation timeline on the president and prime minister tracks
const pol5BFig4 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  const X = (yr: number) => 50 + (yr - 1958) * (690 / 64)
  const bands = [
    { a: 1986, z: 1988, lab: '1986 to 1988', name: 'Mitterrand with Chirac', ly: 92 },
    { a: 1993, z: 1995, lab: '1993 to 1995', name: 'Mitterrand with Balladur', ly: 108 },
    { a: 1997, z: 2002, lab: '1997 to 2002', name: 'Chirac with Jospin', ly: 92 },
  ]
  for (const d of bands) {
    const x1 = X(d.a)
    const x2 = X(d.z)
    b += pol5BRect(x1, 128, x2 - x1, 94, P.panel, P.panel, 0, 2)
    b += pol5BLine(x1, 128, x1, 222, P.amber, 1.4, '3 3')
    b += pol5BLine(x2, 128, x2, 222, P.amber, 1.4, '3 3')
    const cx = (x1 + x2) / 2
    b += pol5BTxt(cx, d.ly, d.lab, 10.5, P.ink, 'middle', '700')
    b += pol5BLine(cx, d.ly + 8, cx, 128, P.amber, 1.2, '2 3')
  }
  b += pol5BLine(X(1962), 70, X(1962), 250, P.green, 1.6, '2 4')
  b += pol5BTxt(155, 66, 'direct election of the president since the 1962 referendum', 10.5, P.green, 'start')
  b += pol5BTxt(50, 66, 'the Fifth Republic', 10.5, P.mid, 'start')
  b += pol5BLine(40, 175, 750, 175, P.ink, 2.4)
  b += pol5BLine(50, 140, 740, 140, P.sep, 1.2, '2 5')
  b += pol5BLine(50, 210, 740, 210, P.sep, 1.2, '2 5')
  b += pol5BTxt(8, 144, 'President', 11, P.orange, 'start')
  b += pol5BTxt(8, 214, 'Prime Minister', 11, P.teal, 'start')
  const ticks = [1958, 1962, 1981, 1986, 1993, 1997, 2002, 2022]
  for (const yr of ticks) {
    b += pol5BLine(X(yr), 171, X(yr), 179, P.mid, 1.6)
    b += pol5BTxt(X(yr), 193, String(yr), 10.5, P.mid)
  }
  b += pol5BTxt(X(1963), 140, 'de Gaulle', 10.5, P.orange)
  b += pol5BTxt(X(1987), 140, 'Mitterrand 1981 to 1995', 10.5, P.orange)
  b += pol5BTxt(X(2001), 140, 'Chirac 1995 to 2007', 10.5, P.orange)
  b += pol5BTxt(X(2012), 140, 'presidents since 2007', 10.5, P.orange)
  b += pol5BTxt(X(1968), 214, 'founding prime ministers', 10.5, P.teal)
  b += pol5BTxt(X(2005), 214, 'majority prime ministers', 10.5, P.teal)
  for (const d of bands) {
    const cx = (X(d.a) + X(d.z)) / 2
    b += pol5BLine(cx, 222, cx, d.name === 'Mitterrand with Balladur' ? 258 : 238, P.mid, 1.2, '2 3')
    b += pol5BTxt(cx, d.name === 'Mitterrand with Balladur' ? 272 : 252, d.name, 10.5, P.tealInk)
  }
  b += pol5BTxt(390, 316, 'after 2002 the five-year presidential term aligned the two calendars and cohabitation faded', 10.5, P.mid)
  return pol5BSvg(780, 340, aria, b)
}

// Solution figure 1 — the four-contrast matrix
const pol5BSol1 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BRrect(20, 36, 680, 196, 8, P.white, P.ink, 1.8)
  b += pol5BTxt(135, 54, 'Structural contrast', 12, P.ink, 'middle', '700')
  b += pol5BTxt(365, 54, 'Parliamentary', 12, P.teal, 'middle', '700')
  b += pol5BTxt(590, 54, 'Presidential', 12, P.amber, 'middle', '700')
  b += pol5BLine(20, 64, 700, 64, P.sep, 1.4)
  b += pol5BLine(250, 36, 250, 232, P.sep, 1.4)
  b += pol5BLine(480, 36, 480, 232, P.sep, 1.4)
  b += pol5BLine(20, 106, 700, 106, P.sep, 1.4)
  b += pol5BLine(20, 148, 700, 148, P.sep, 1.4)
  b += pol5BLine(20, 190, 700, 190, P.sep, 1.4)
  const rows = [
    { c: 85, ring: P.teal, lab: 'Fusion of powers', pl: 'ministry sits inside the house', pr: 'executive elected apart' },
    { c: 127, ring: P.green, lab: 'Responsibility', pl: 'collective, to the house', pr: 'individual, to voters and courts' },
    { c: 169, ring: P.amber, lab: 'Terms', pl: 'flexible, ends on lost confidence', pr: 'fixed for the elected span' },
    { c: 211, ring: P.orange, lab: 'Heads of state and government', pl: 'dignity held by a separate head', pr: 'one person wears both hats' },
  ]
  for (const r of rows) {
    b += pol5BBadge(36, r.c, String(rows.indexOf(r) + 1), r.ring)
    b += pol5BTxt(52, r.c + 4, r.lab, 11, P.ink, 'start', '700')
    b += pol5BTxt(365, r.c + 4, r.pl, 10.5, P.tealInk)
    b += pol5BTxt(590, r.c + 4, r.pr, 10.5, P.ink)
  }
  b += pol5BTxt(360, 256, 'the hybrid answers each row partly: fixed president, flexible prime minister, divided heads', 10.5, P.mid)
  return pol5BSvg(720, 274, aria, b)
}

// Solution figure 2 — the council of ministers cap computation and the three tiers
const pol5BSol2 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BRrect(20, 56, 110, 62, 8, P.white, P.orange, 2)
  b += pol5BTxt(75, 84, '543', 16, P.ink, 'middle', '700')
  b += pol5BTxt(75, 104, 'elected seats', 10.5, P.mid)
  b += pol5BTxt(146, 92, '×', 15, P.ink, 'middle', '700')
  b += pol5BRrect(162, 56, 150, 62, 8, P.white, P.amber, 2)
  b += pol5BTxt(237, 84, '15%', 16, P.ink, 'middle', '700')
  b += pol5BTxt(237, 104, '91st Amendment cap', 10.5, P.mid)
  b += pol5BTxt(328, 92, '=', 15, P.ink, 'middle', '700')
  b += pol5BRrect(344, 56, 110, 62, 8, P.white, P.mid, 2)
  b += pol5BTxt(399, 84, '81.45', 16, P.ink, 'middle', '700')
  b += pol5BTxt(399, 104, 'exact product', 10.5, P.mid)
  b += pol5BArrow(458, 87, 488, 87, P.ink, 2.2)
  b += pol5BRrect(492, 56, 208, 62, 8, P.white, P.teal, 2.4)
  b += pol5BTxt(596, 84, '81 ministers', 14, P.teal, 'middle', '700')
  b += pol5BTxt(596, 104, 'the ceiling, read downward', 10.5, P.mid)
  b += pol5BTxt(360, 142, 'why floor, not round: the cap is a ceiling on people, and 82 would breach it', 10.5, P.mid)
  b += pol5BRrect(20, 168, 216, 64, 8, P.white, P.teal, 1.8)
  b += pol5BTxt(128, 190, 'Tier 1: cabinet ministers', 11, P.tealInk, 'middle', '700')
  b += pol5BTxt(128, 208, 'the inner ring of the ministry', 10.5, P.mid)
  b += pol5BRrect(252, 168, 216, 64, 8, P.white, P.green, 1.8)
  b += pol5BTxt(360, 190, 'Tier 2: ministers of state', 11, P.ink, 'middle', '700')
  b += pol5BTxt(360, 208, 'the middle ring', 10.5, P.mid)
  b += pol5BRrect(484, 168, 216, 64, 8, P.white, P.orange, 1.8)
  b += pol5BTxt(592, 190, 'Tier 3: deputy ministers', 11, P.ink, 'middle', '700')
  b += pol5BTxt(592, 208, 'the outer ring', 10.5, P.mid)
  b += pol5BTxt(360, 262, 'the 15% cap counts all three tiers together under Article 75(1A)', 11.5, P.ink, 'middle', '700')
  b += pol5BTxt(360, 284, 'the Prime Minister counts inside the same ceiling', 10.5, P.mid)
  return pol5BSvg(720, 300, aria, b)
}

// Solution figure 3 — the Article 54 electoral college and the Article 55 value
const pol5BSol3 = ({ aria }: { aria: string }): string => {
  const P = c5B
  let b = ''
  b += pol5BArrow(232, 91, 266, 140, P.mid, 2)
  b += pol5BArrow(232, 213, 266, 178, P.mid, 2)
  b += pol5BArrow(472, 140, 506, 91, P.mid, 2)
  b += pol5BArrow(472, 178, 506, 213, P.mid, 2)
  b += pol5BRrect(270, 120, 200, 78, 10, P.panel, P.orange, 2.2)
  b += pol5BBadge(292, 124, '1', P.orange)
  b += pol5BTxt(370, 150, 'The Article 54 college', 12.5, P.ink, 'middle', '700')
  b += pol5BTxt(370, 168, 'elects the President of India', 10.5, P.tealInk)
  b += pol5BTxt(370, 186, 'one vote per elector', 10.5, P.mid)
  b += pol5BRrect(20, 56, 210, 70, 8, P.white, P.teal, 2)
  b += pol5BBadge(38, 58, '4', P.teal)
  b += pol5BTxt(125, 82, 'Elected members of Parliament', 11, P.tealInk, 'middle', '700')
  b += pol5BTxt(125, 100, 'both Houses, elected seats only', 10.5, P.mid)
  b += pol5BRrect(20, 178, 210, 70, 8, P.white, P.green, 2)
  b += pol5BBadge(38, 180, '5', P.green)
  b += pol5BTxt(125, 204, 'Elected MLAs of the states', 11, P.ink, 'middle', '700')
  b += pol5BTxt(125, 222, 'nominated members sit out', 10.5, P.mid)
  b += pol5BRrect(510, 56, 210, 70, 8, P.white, P.amber, 2)
  b += pol5BBadge(528, 58, '2', P.amber)
  b += pol5BTxt(615, 82, '70th Amendment, 1992', 11, P.ink, 'middle', '700')
  b += pol5BTxt(615, 100, 'Delhi and Puducherry join', 10.5, P.mid)
  b += pol5BRrect(510, 178, 210, 70, 8, P.white, P.ink, 2)
  b += pol5BBadge(528, 180, '3', P.ink)
  b += pol5BTxt(615, 202, 'Article 55 value per MLA', 11, P.ink, 'middle', '700')
  b += pol5BTxt(615, 218, 'state population divided by', 10.5, P.mid)
  b += pol5BTxt(615, 234, '(assembly seats × 1000)', 10.5, P.mid)
  b += pol5BTxt(370, 300, 'uniformity within each state and parity between states and the union: the two ideas of Article 55', 10.5, P.mid)
  return pol5BSvg(740, 316, aria, b)
}

const pol5BBlocks: any[] = [
  { kind: 'heading', text: 'The Executive: Who Commands, and Who Can Dismiss' },
  { kind: 'para', text: 'Every constitution must answer one blunt question: who is in charge between elections, and who is entitled to dismiss that person before the term runs out? The executive is the branch that answers the first half. It is the collection of offices and ministries that carry the day-to-day command of the state: directing administration, proposing law, commanding the forces and speaking for the country abroad. Legislatures deliberate and courts adjudicate, but neither can act for the state at speed; the executive can. That speed, and the discretion that comes with it, is why political science watches the executive more closely than any other branch of government.' },
  { kind: 'para', text: 'A warning about scope before the argument starts. Public Administration owns the machinery itself: the rules of business, the civil service, the anatomy of a ministry. This lesson keeps to the political question wrapped around that machinery: who heads it, on what mandate, removable by whom, and with what consequences for leadership. The political reading of the executive is a study of power and accountability, not of office manuals. Hold that boundary firmly and the two disciplines will complement rather than blur into each other.' },
  { kind: 'callout', tone: 'definition', title: 'Head of state and head of government', text: 'The head of state is the office that personifies the state: it reigns, signs, receives ambassadors, grants clemency and symbolises continuity. The head of government is the office that actually directs policy: it chooses ministers, chairs the cabinet and answers daily for outcomes. One person can wear both hats, as an American president does; two people can split them, as a British monarch and a British prime minister do. Nearly every puzzle in this lesson follows from which of these arrangements a constitution chooses.' },
  { kind: 'heading', text: "The Executive Wears Two Hats: Bagehot's Split" },
  { kind: 'para', text: 'Walter Bagehot lived fifty-one years, from 1826 to 1877, and spent them watching British government from the inside of journalism. He made The Economist into a serious paper, and in 1867, at the age of forty-one, he published The English Constitution, the short book that still frames every discussion of the executive. His method was unromantic: describe what actually happens, not what the law books claim happens. The English constitution, he argued, could only be understood by separating what it displays from what it does, and the two are strikingly different.' },
  { kind: 'para', text: 'Bagehot divided every constitution into two kinds of part. The dignified parts excite reverence and gather loyalty: they are the theatre of the state, the crown, the ceremony, the pageantry that makes obedience feel natural. The efficient parts do the actual governing: they tax, appoint, command and repeal. The pair maps neatly onto the two offices defined above: dignity clusters in the head of state, efficiency in the head of government. Confusing the two is not a small slip of vocabulary; it hides where real power sits, which is exactly what a student of politics cannot afford.' },
  { kind: 'para', text: 'His most quoted phrase names the hinge between the two. The cabinet, he wrote, is the efficient secret of the English constitution: a committee of the legislature that runs the executive. The fusion is the whole point. The body that makes the laws and the body that executes them are bound together by shared membership, so parliament can never be at war with its own government for long. Bagehot treated the American separation with disdain because it seemed to lack any connecting rod: Congress and the president could deadlock, since nothing fused them.' },
  { kind: 'callout', tone: 'historical', title: 'The book that named the machine', text: 'The English Constitution appeared in 1867, when Bagehot was forty-one; he died in 1877, at fifty-one, without seeing how far his categories would travel. Dignified and efficient parts, and the cabinet as the efficient secret, remain the standard first cut through any executive. They were observations rather than flatteries: Bagehot praised the fusion precisely because it made responsibility legible, letting voters punish a government they could actually see.' },
  { kind: 'figure', caption: 'The fused and the separated executive side by side, with the confidence link and the fixed-term contrast', svg: pol5BFig1({ aria: 'Two panels comparing the fused parliamentary executive and the separated presidential executive' }) },
  { kind: 'para', text: 'The two architectures Bagehot compared are drawn side by side in the figure above. On the left, the parliamentary model: the prime minister and cabinet sit inside the assembly box, joined to it by a confidence link that runs both ways, while the head of state floats above as the dignified part. On the right, the presidential model: the president and the legislature stand in separate boxes with fixed terms and separate mandates, and neither branch can dismiss the other. Every structural argument in the rest of this lesson is an elaboration of that left-right contrast.' },
  { kind: 'heading', text: 'Three Architectures and Four Structural Contrasts' },
  { kind: 'para', text: 'The parliamentary model fuses its executive into its legislature. Voters elect the assembly; the assembly produces a government; the leader able to command a majority becomes prime minister and picks a cabinet from the house itself. The head of state, monarch or president, appoints formally but is bound to appoint the person the house will accept. Survival is political: the government lives as long as it can win votes in the house, and dies the day it cannot. India, the United Kingdom, Germany and Japan all run on this design.' },
  { kind: 'para', text: 'The presidential model separates the two branches and lets each stand on its own mandate. Voters elect the president directly or through an electoral college, and elect the legislature separately; neither inherits legitimacy from the other. The president appoints a cabinet of outsiders who answer to the president, not to congress. Terms are fixed: a president serves out the calendar whether popular or not, and leaves early only through the heavy machinery of impeachment. The United States is the template, and much of Latin America follows it.' },
  { kind: 'para', text: 'The hybrid splits the difference by creating two executives at once. A directly elected president holds a fixed term and real powers; a prime minister responsible to the assembly runs the government of the day. The Fifth Republic of France, born in 1958, is the classic case, and its dual executive works because the constitution distributes the jobs: foreign and strategic policy lean to the president, domestic and legislative policy lean to the prime minister. Who actually dominates depends on arithmetic, on whether the president\u2019s camp also holds the assembly.' },
  { kind: 'table', caption: 'The four structural contrasts across the three architectures', head: ['Structural contrast', 'Parliamentary', 'Presidential', 'Semi-presidential'], rows: [
    ['Fusion or separation', 'Ministry sits inside the house', 'Executive stands apart from congress', 'President apart, PM inside the assembly'],
    ['Responsibility', 'Collective, to the lower house', 'Individual, to voters and courts', 'Split: PM to house, president above it'],
    ['Terms', 'Flexible, the house can end them', 'Fixed for the elected span', 'Mixed: fixed presidency, flexible house'],
    ['Heads of state and government', 'Dignity held by a separate office', 'One person wears both hats', 'Divided between the two offices'],
  ] },
  { kind: 'para', text: 'Beneath the family portraits, the comparison resolves into four clean questions, set out in the table above. First, fusion: does the ministry sit inside the legislature or beside it? Second, responsibility: does the government answer collectively as one body, or do ministers answer individually? Third, terms: can the election calendar be moved, or is it fixed? Fourth, heads: are the two offices split or combined? Ask those four questions of any constitution and it will sort itself quickly into parliamentary, presidential or hybrid.' },
  { kind: 'callout', tone: 'insight', title: 'One design question behind the four contrasts', text: 'The four contrasts are really one question asked four ways: who can hire and fire whom. Fusion plus collective responsibility plus flexible terms means the legislature hires and fires the government. Separation plus individual responsibility plus fixed terms means the voters do, and only impeachment can interrupt them. Hybrid systems split the hiring from the firing: the voters hire the president, while the assembly keeps or dismisses the prime minister. Keep this question in hand and the vocabulary stops being arbitrary.' },
  { kind: 'para', text: 'The hybrid answers the four contrasts with a deliberate mix. Its heads are divided; its presidential half has a fixed term; its parliamentary half faces flexible confidence; and its responsibility runs on two rails at once. That mix is not instability by accident; it is the design. But the mix prices in a risk the pure models never face: the two executives can be commanded by opposing majorities at the same time. What happens then has a French name, and it is the subject of a later section on cohabitation.' },
  { kind: 'heading', text: "The Parliamentary Model at Work: India's Framed Executive" },
  { kind: 'para', text: 'India\u2019s constitution opens its executive chapter with an economy worth admiring. Article 52 declares simply that there shall be a President of India. Article 53 vests the executive power of the union in that President, to be exercised by the office directly or through officers subordinate to it. On paper, then, the whole executive power of the republic flows through one head. The framers had studied both models closely, and the paper claim is deliberately sovereign; the operating rule arrives two articles later and quietly reverses its practical force.' },
  { kind: 'para', text: 'Article 74 requires a Council of Ministers with the Prime Minister at its head to aid and advise the President, who acts on that advice in exercising his functions; its second clause forbids any court even to inquire into the advice once given. Article 75 then wires accountability: ministers are appointed by the President on the Prime Minister\u2019s advice, and clause (3) makes the Council of Ministers collectively responsible to the House of the People. Executive power formally flows from the President; political power visibly flows from the Lok Sabha. Read together, the two articles manufacture a constitutional head without ever saying so.' },
  { kind: 'para', text: 'Two supporting clauses complete the design. Article 76 creates the Attorney-General, the chief law officer of the union, appointed by the President. Article 88 gives that officer, along with ministers, the right to speak in either House of Parliament and to take part in its proceedings, though never to vote. The right is a small clause with a large effect: it lets legal reasoning enter parliamentary debate directly, while keeping the office outside every headcount. The Attorney-General bridges the executive and the legislature by voice, not by vote.' },
  { kind: 'figure', caption: 'The Indian executive chain from Article 52 to Article 75(3), with the Attorney-General bridge and the 91st Amendment cap', svg: pol5BFig2({ aria: 'The Indian executive chain across Articles 52, 53, 74 and 75(3) with the 15 percent ministerial cap' }) },
  { kind: 'para', text: 'The whole chain is drawn in the figure above, from Article 52 down to the collective responsibility of Article 75(3), with the Attorney-General\u2019s bridge on one side. Read it as a loop rather than a ladder: command runs downward from the President through the Council of Ministers, while survival runs upward from the Lok Sabha back to the same Council. A ministry that loses the confidence of the house loses its life, and no discretion of the President can save it. That loop is what fusion looks like when it is written down article by article.' },
  { kind: 'derivation', title: 'From 543 seats to an 81-minister ceiling', statement: 'The 91st Amendment of 2003 caps the Council of Ministers at 15% of the strength of the Lok Sabha. Derive the working ceiling.', steps: [
    { label: 'State the rule', explanation: 'Take the text of Article 75(1A), inserted by the 91st Amendment in 2003: the Council of Ministers, Prime Minister included, may not exceed 15% of the total membership of the Lok Sabha.' },
    { label: 'Fix the strength', explanation: 'Take the strength of the house: the Lok Sabha is elected with 543 seats filled by direct election, and the clause counts that full strength.' },
    { label: 'Multiply', explanation: 'Now, multiply the two numbers: 543 × 0.15 = 81.45, so fifteen per cent of the house is 81.45 ministers.' },
    { label: 'Read the cap', explanation: 'Check what kind of number the clause demands: a cap on the size of a council of people must be a whole number, and a ceiling is read downward, because 82 would breach it.' },
    { label: 'Conclude', explanation: 'Hence the working ceiling is 81 ministers: the arithmetic of the cap is the exact product 81.45 floored to the largest whole number below it.' },
  ], result: 'The ceiling is 81 ministers: 543 × 0.15 = 81.45, read downward because the cap is a ceiling.' },
  { kind: 'para', text: 'Fusion has one known abuse: a ministry can swell until the house is stuffed with its own members. India closed that door in 2003. The 91st Amendment inserted Article 75(1A), capping the size of the Council of Ministers at 15% of the strength of the Lok Sabha, Prime Minister included, and the derivation above shows why the ceiling lands on 81. The same amendment tightened the anti-defection rules, so the cap and the defection floor were repaired in one motion: ministers could no longer be multiplied to purchase loyalty, and loyalty could no longer be sold in bulk.' },
  { kind: 'para', text: 'Fusion also built India a removal device the presidential model lacks. A ministry that cannot command the Lok Sabha can be ended in an afternoon by a no-confidence motion, and a replacement can be sworn in within the week. The United States offers no equivalent: a congress that loses patience with a president can only reach for impeachment, the slow quasi-judicial route examined below. Flexible terms versus fixed terms is therefore not a scheduling detail; it decides how a government can fall. The parliamentary route is political, fast and routine in principle; the presidential route is legal, slow and rare.' },
  { kind: 'para', text: 'The President of India is elected indirectly, and the electoral college is itself a piece of design. Under Article 54 the electors are the elected members of both Houses of Parliament and the elected members of the legislative assemblies of the states. The 70th Amendment of 1992 widened the circle: the assemblies of Delhi and Puducherry joined, so union territories with legislatures became part of the college. Article 55 then weights every vote by population, with each elected MLA of a state carrying a value equal to the state\u2019s population divided by its assembly seats multiplied by a thousand. The college mirrors people, not merely seats.' },
  { kind: 'example', title: 'One state\u2019s Article 55 arithmetic', steps: [
    'Take an illustrative state whose population is counted at 60 million and whose legislative assembly has 100 seats.',
    'Now, apply the Article 55 rule: each elected MLA of that state carries a vote value equal to the state population divided by the assembly seats multiplied by 1000.',
    'So, substitute the numbers: 60,000,000 divided by (100 × 1000) gives 60,000,000 divided by 100,000.',
    'Check the quotient: 60,000,000 over 100,000 gives exactly 600, so each MLA of the state carries a vote value of 600.',
    'Hence the design point: bigger populations spread over the same number of seats raise the value, so the college stays proportionate to people rather than to seats.',
  ], answer: 'Each MLA of the illustrative state carries a vote value of 600 in the presidential electoral college.' },
  { kind: 'callout', tone: 'exam', title: 'Where this appears in examinations', text: 'Exam-style: UPSC GS2 repeatedly pairs Article 74 and Article 75(3) with the 91st Amendment, so know the 15% cap and the ceiling of 81 ministers cold. CDS GK asks the impeachment census and the 22nd and 25th Amendments as one-mark recalls. CUET and UGC-NET Political Science favour Bagehot\u2019s dignified and efficient parts and the three French cohabitations. A-Level and IB Global Politics ask for executive comparison across regimes, which is exactly the four-contrast table of this lesson.' },
  { kind: 'heading', text: 'The Presidential Model at Work: the American Separated Executive' },
  { kind: 'para', text: 'The United States hardened its own rule by amendment. The custom of two terms, set by Washington, was broken by Franklin Roosevelt, who won four elections between 1932 and 1944. Congress responded with the 22nd Amendment, passed in 1947 and ratified on 27 February 1951: no person may be elected to the presidency more than twice, with a partial extra term allowed to a successor who has served more than half of another\u2019s term. The FDR precedent is the whole point of the text. A convention had failed, so the convention was rewritten as a constitutional limit.' },
  { kind: 'para', text: 'Succession needed the same treatment. The 25th Amendment, ratified on 10 February 1967, fixed what custom had left vague: the vice-president becomes president on a vacancy, a new vice-president is nominated to fill the office subject to majority votes in both houses of Congress, and declared disability hands power temporarily to the vice-president. Before 1967 such questions were answered by improvisation, and a vacancy could sit unfilled for years. The amendment turned the presidency\u2019s fragility into a typed procedure with numbered clauses, which is exactly what a fixed-term executive requires.' },
  { kind: 'para', text: 'Removal is the constitution\u2019s last resort, and its mechanics matter. The House of Representatives impeaches by simple majority; the Senate then sits as a court and can remove only on a two-thirds vote. Four presidents have been impeached: Andrew Johnson in 1868, Bill Clinton in 1998 and Donald Trump twice, in 2019 and 2021. None has been convicted by the Senate. Richard Nixon resigned in August 1974, before the full House could vote, so the census of impeached presidents stops at four and the count of removals stays at zero.' },
  { kind: 'figure', caption: 'The impeachment flow from House majority to Senate conviction, with the census of four impeachments and zero removals', svg: pol5BFig3({ aria: 'Impeachment flow from the House simple majority through the Senate two-thirds conviction gate' }) },
  { kind: 'para', text: 'The flow is traced in the figure above with its census. Impeachment is an indictment, not a verdict: crossing the House majority only opens the Senate\u2019s court, where the real threshold sits. The two-thirds bar has proved decisive every time the gate has been reached, which is why impeachment reads best as a brake rather than a dismissal device. The structural point stands: in a separated executive the legislature cannot simply dismiss the executive; it can only mount a quasi-judicial prosecution and hope for two-thirds of senators.' },
  { kind: 'para', text: 'The president\u2019s cabinet completes the picture, and its size is recent history. Since the Department of Homeland Security was created in November 2002 and became operational on 1 March 2003, the cabinet has counted 15 executive departments, from State and the Treasury to Veterans Affairs. Secretaries answer individually: each serves at the president\u2019s pleasure, each can be dismissed alone, and none falls because a colleague falls. Set that against Article 75(3) and the contrast is exact. Collective responsibility sinks the Indian ministry together; individual responsibility sinks American secretaries one at a time.' },
  { kind: 'heading', text: 'Cohabitation, Fixed Terms and Codified Conventions' },
  { kind: 'para', text: 'France\u2019s Fifth Republic was drafted in 1958 around a strong, indirectly elected president, and it converted that office into a direct mandate three years later. The referendum of 1962 made the president elected by the people, which permanently changed the weight of the office. The design intends a division of labour: the president leads on foreign and strategic affairs, the prime minister governs domestically on the assembly\u2019s confidence. As long as both tracks belong to the same camp, the dual executive runs smoothly and the president clearly leads.' },
  { kind: 'para', text: 'When the tracks diverge, the constitution has a name for it: cohabitation. It happened three times. From 1986 to 1988 the socialist president Mitterrand worked with the gaullist prime minister Chirac; from 1993 to 1995 Mitterrand shared the executive with Balladur; from 1997 to 2002 Chirac, by then president, governed alongside the socialist Jospin. In each episode the president kept the dignified lead and the grand commitments, while the prime minister ran domestic policy through the assembly majority. The timeline in the figure below shows how narrow those episodes sit against the Fifth Republic\u2019s whole span.' },
  { kind: 'figure', caption: 'The Fifth Republic on two tracks, with the three cohabitation bands of 1986 to 1988, 1993 to 1995 and 1997 to 2002', svg: pol5BFig4({ aria: 'Timeline of the French Fifth Republic showing three shaded cohabitation bands on president and prime minister tracks' }) },
  { kind: 'para', text: 'Cohabitation was absorbed, not fatal: no constitutional crisis attended any of the three episodes, which is a quiet tribute to the 1958 text. But the episodes pushed reform. From 2002 the presidential term was cut to five years and aligned with the assembly\u2019s calendar, so a newly elected president now faces a fresh assembly elected alongside him, and the cohabitation window narrowed sharply. The hybrid learned to schedule away its main risk, which is one working answer to the danger the four contrasts warn about.' },
  { kind: 'para', text: 'The United Kingdom tried the opposite experiment: fixing flexible terms. The Fixed-term Parliaments Act 2011 pinned general elections to five-year intervals and allowed an early election only through a two-thirds Commons vote or a defined no-confidence route. Conventions were codified too: the Cabinet Manual of 2011 wrote down practices that had never been law. The experiment lasted eleven years. The Dissolution and Calling of Parliament Act 2022 repealed the 2011 Act and restored the prime minister\u2019s traditional power to call an election, and with it the flexible term the parliamentary model prefers.' },
  { kind: 'callout', tone: 'warn', title: 'Fixed terms and presidentialism', text: 'The British repeal is a warning against grafting presidential rigidity onto parliamentary soil. Fixed terms suit a separated executive because neither branch can dismiss the other; they sit badly in a fused system where confidence is the engine of legitimacy. Between 2011 and 2022 British governments had to manufacture two-thirds majorities simply to go to the country, and the device produced improvisations no draughtsman intended. Flexible terms and fusion belong together; fixed terms and separation belong together; mixing the pairs costs realism somewhere else.' },
  { kind: 'heading', text: 'Leadership: the Charismatic Well and the Two Faces of Influence' },
  { kind: 'para', text: 'Structures decide who can be dismissed; leadership decides what dismissal is worth. Max Weber\u2019s three types of authority, met in the earlier lesson on power and its faces, place charisma at the personal extreme: authority obeyed because followers believe in the exceptional person rather than the office. Charisma is a well, not a pipeline: it dries, and Weber\u2019s own term for the conversion is the routinisation of charisma, the moment personal magic hardens into office and rule. Every executive in this lesson manages that conversion, from prime ministers produced by party rooms to presidents elected by tens of millions.' },
  { kind: 'para', text: 'James MacGregor Burns gave the modern vocabulary its shape. He lived from 1918 to 2014, ninety-six years, and published Leadership in 1978 at the age of sixty. Its central distinction separates transactional leadership, which bargains: things valued by one side are exchanged for things valued by the other, and followers are moved by their own interests. Transforming leadership, by contrast, raises followers to higher motives and a shared purpose, so that leaders and led come out of the exchange different from how they entered. The transforming and transactional pair has governed leadership studies ever since.' },
  { kind: 'callout', tone: 'insight', title: 'Why the pair maps onto the two models', text: 'The two registers suit the two architectures differently. A prime minister defending the house in a confidence vote must lift a coalition beyond bargains toward a shared account of the country, which is Burns\u2019s transforming register. A president facing Congress deals: votes for appointments, concessions for budgets, the transactional register in its purest institutional form. Neither model owns either style; but fusion creates moments that demand transformation, while separation institutionalises transaction for daily business.' },
  { kind: 'para', text: 'The two registers also explain why the same person can look like two different leaders in two different chairs. A transforming opposition leader can become a transactional coalition manager within a year of taking office, because the confidence calendar demands counting heads nightly. A transactional senator can become a transforming president, because a fixed term frees four years for appeals over the heads of congress. Structure shapes the register as much as temperament does, which is the quiet lesson of putting leadership after architecture rather than before it.' },
  { kind: 'terms', items: [
    { term: 'Head of state', def: 'The office that personifies the state, reigns rather than rules, and carries the dignified work of ceremony, signature and continuity.' },
    { term: 'Head of government', def: 'The office that directs the ministry, chairs the cabinet and answers daily for policy; the efficient head of the state machine.' },
    { term: 'Dignified part', def: 'Bagehot\u2019s name for the parts of a constitution that excite reverence and gather loyalty: the crown, the ceremony, the theatre of command.' },
    { term: 'Efficient secret', def: 'Bagehot\u2019s name for the cabinet: a committee of the legislature that runs the executive, fusing the two branches into one working whole.' },
    { term: 'Collective responsibility', def: 'The rule under Article 75(3) that the Council of Ministers swims or sinks together before the Lok Sabha; a lost confidence vote removes the whole ministry.' },
    { term: 'Individual responsibility', def: 'The presidential rule that each secretary answers personally to the president and the Senate\u2019s process, and falls alone without toppling colleagues.' },
    { term: 'Fixed term', def: 'A mandate that ends on a calendar date and survives shifts in support; breakable only through the heavy gate of impeachment.' },
    { term: 'Cohabitation', def: 'The French arrangement in which a directly elected president and an assembly-chosen prime minister come from opposing camps and must share the executive.' },
    { term: 'Transforming leadership', def: 'Burns\u2019s term for leadership that raises followers to higher motives and shared purpose; its bargaining counterpart is transactional leadership.' },
  ] },
  { kind: 'list', marker: 'roman', items: [
    'Name the two heads: is the state personified and the government directed by one office or by two?',
    'Read the four contrasts: fusion, responsibility, terms and heads, in that order.',
    'Trace the removal devices: confidence votes where terms are flexible, impeachment where terms are fixed.',
    'Compute the caps and the colleges: the 81-minister ceiling under the 15% rule, the Article 55 values of the electors.',
    'Check the leadership registers: where does the moment demand transforming appeal, and where does it demand transactional bargain?',
  ] },
  { kind: 'para', text: 'Put the lesson back together. An executive is one branch wearing, splitting or sharing two hats, and the wearing is a constitutional choice with consequences: fused systems build flexible terms and collective responsibility; separated systems build fixed terms, individual responsibility and a heavy removal gate; hybrids build both and then schedule the friction away. Bagehot\u2019s split tells you where to look, the four contrasts tell you what to compare, and the Indian and American chapters show the same choices drawn in full constitutional detail. Leadership then decides what all of it is worth: the structures hire and fire, but transforming and transactional leaders decide what actually gets done inside them.' },
  { kind: 'quiz', title: 'Quiz: the executive in five questions', items: [
    { q: 'Bagehot called the cabinet the efficient secret of the English constitution. What did he mean?', options: [
      'The cabinet kept the real work of government hidden from parliament',
      'The cabinet fused the executive and the legislature into one working whole',
      'The cabinet was a ceremonial relic admired only for its dignity',
      'The cabinet was chosen directly by the voters in general elections',
      'The cabinet administered the civil service entrance examinations',
    ], answer: 1, explain: 'Bagehot argued that the cabinet links the lawmaking machine to the law-executing machine: it is a committee of the legislature that runs the executive, which is precisely the fusion he praised. Neither ceremony nor concealment is the point; the connection between the two bodies is.' },
    { q: 'The 91st Amendment of 2003 caps the Council of Ministers at 15% of the Lok Sabha. With 543 elected seats, the ceiling is:', options: [
      '84 ministers, rounding 81.45 upward to be safe',
      '79 ministers, counting only cabinet rank',
      '82 ministers, since 81.45 rounds to the nearest whole number',
      '81 ministers, reading the ceiling downward to the whole number below 81.45',
      '90 ministers, since the cap excludes the Prime Minister',
    ], answer: 3, explain: 'A cap is a ceiling on the size of a council of people. The exact product is 543 × 0.15 = 81.45, and 82 ministers would breach it, so the largest lawful council is 81. The cap counts the Prime Minister and all three tiers of the ministry together, so no rank-based exemption exists.' },
    { q: 'Which statement states one of the four structural contrasts correctly?', options: [
      'Presidential executives face collective responsibility before the lower house',
      'Parliamentary heads of government serve fixed terms that cannot be cut short',
      'Parliamentary terms are flexible while presidential terms are fixed on a calendar',
      'Presidential systems fuse the executive and the legislature through the cabinet',
      'Semi-presidential systems abolish the office of prime minister entirely',
    ], answer: 2, explain: 'The term contrast runs flexible against fixed: a parliamentary house can end a ministry at any sitting through no-confidence, while a president serves a fixed mandate interrupted only by impeachment. The other options invert fusion, invert responsibility, or misdescribe the hybrid, which keeps both offices.' },
    { q: 'Which statement about impeachment of an American president is accurate?', options: [
      'The Senate impeaches by simple majority and the House convicts by two-thirds',
      'Four presidents have been impeached by the House and none has been removed by the Senate',
      'Nixon was impeached by the Senate and removed in August 1974',
      'Impeachment requires a ruling of the Supreme Court before the House can vote',
      'Removal requires two-thirds of the House and a simple majority of the Senate',
    ], answer: 1, explain: 'The House impeaches by simple majority: Johnson in 1868, Clinton in 1998 and Trump in 2019 and 2021 make four impeachments, and no Senate trial has reached the two-thirds needed to remove. Nixon resigned in August 1974 before the full House voted, so he was never impeached at all.' },
    { q: 'In the French Fifth Republic, cohabitation refers to a period when:', options: [
      'The president and the prime minister come from opposing camps and must share the executive',
      'The president suspends the National Assembly and rules by decree',
      'The two rounds of the presidential election are merged into one',
      'The prime minister replaces the president as head of state',
      'The Constitutional Council governs in place of both offices',
    ], answer: 0, explain: 'Cohabitation emerged when legislative elections produced a majority opposed to the elected president, as in 1986 to 1988, 1993 to 1995 and 1997 to 2002. The president keeps the dignified lead and the foreign commitments while the prime minister runs domestic government through the assembly majority.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on executives and leadership', sets: [
    { level: 'L1', questions: [
      { q: 'Name the two parts of a constitution that Bagehot separated, and give the book and year in which he drew the line.', solution: [
        'Split the question into its two demands: the pair of parts, and the source that drew the line.',
        'Take the pair first: the dignified parts excite reverence and gather loyalty, while the efficient parts do the actual governing.',
        'Check the source: the line is drawn in The English Constitution, published in 1867 when its author was forty-one.',
        'Hence the answer is dignified versus efficient, drawn in The English Constitution of 1867.',
      ], answer: 'dignified and efficient parts, drawn in 1867' },
      { q: 'Which two offices does a semi-presidential constitution create, and which country is the classic case?', solution: [
        'Split the term: semi-presidential systems keep a popularly elected president and add a prime minister responsible to the assembly.',
        'Take the powers: the president holds a fixed term and the strategic brief, while the prime minister runs domestic government on the house\u2019s confidence.',
        'Check the classic case: the France of the Fifth Republic from 1958 is the standard example of this dual executive.',
        'So the pair is president plus prime minister, and the classic case is France.',
      ], answer: 'a president and a prime minister; France' },
    ] },
    { level: 'L2', questions: [
      { q: 'Explain why the President of India is a constitutional head in practice even though Article 53 vests executive power in the office.', solution: [
        'Split the two articles: Article 53 vests the executive power of the union in the President, while Article 74 requires a Council of Ministers to aid and advise the office.',
        'Take the binding force of that advice: the President acts on it in exercising all functions, and Article 74(2) forbids any court from inquiring into the advice given.',
        'Now, add Article 75(3): the Council is collectively responsible to the Lok Sabha, so the ministers who advise must keep the confidence of the house.',
        'Hence a text that vests power in one head is converted, by the aid-and-advice clause, into a constitutional head who acts through a ministry answerable to the Lok Sabha.',
      ], answer: 'Article 74 binds the President to act with the aid and advice of the Council of Ministers' },
      { q: 'Distinguish collective responsibility from individual responsibility, using India and the United States as the two illustrations.', solution: [
        'Split the concept into its halves: collective responsibility binds a ministry as a single body; individual responsibility binds each office-holder separately.',
        'Take India: under Article 75(3) the Council of Ministers is collectively responsible to the Lok Sabha, so a lost confidence vote removes the whole ministry at once.',
        'Take the United States: the secretaries of the 15 executive departments answer individually to the president, and a hostile vote in Congress removes no colleague.',
        'Hence one rule sinks the team and the other sinks the player: the Indian ministry falls together, an American secretary falls alone.',
      ], answer: 'collective responsibility sinks the whole council; individual responsibility sinks one secretary' },
      { q: 'Why did the makers of the 22nd Amendment point to the Franklin Roosevelt precedent, and when was the amendment ratified?', solution: [
        'Split the rule from its trigger: the amendment bars election to the presidency more than twice, with a partial extra term for a successor who served more than half of another\u2019s term.',
        'Take the trigger: Franklin Roosevelt won four elections between 1932 and 1944, breaking the two-term custom that Washington had set.',
        'Check the date: Congress passed the amendment in 1947, and it was ratified on 27 February 1951, six years after Roosevelt\u2019s death.',
        'Hence the FDR precedent is the reason: a custom had failed, so the convention was hardened into constitutional text.',
      ], answer: 'the four elections of Franklin Roosevelt; ratified 27 February 1951' },
    ] },
    { level: 'L3', questions: [
      { q: 'A state has a population of 54,000,000 and a legislative assembly of 90 seats. Compute the Article 55 vote value of each elected MLA and say what the result represents.', solution: [
        'Take the Article 55 formula: the value of each elected MLA equals the state population divided by the assembly seats multiplied by 1000.',
        'Now, substitute: 54,000,000 divided by (90 × 1000) gives 54,000,000 divided by 90,000.',
        'So, compute the quotient: 54,000,000 over 90,000 is exactly 600.',
        'Hence each MLA carries a vote value of 600 in the presidential electoral college, proportionate to the population standing behind each seat.',
      ], answer: '600 per elected MLA' },
      { q: 'A ministry in a 543-seat Lok Sabha contains 84 ministers. Does this breach Article 75(1A)? Show the arithmetic and the repair.', solution: [
        'Take the cap: the 91st Amendment of 2003 fixes the ceiling at 15% of the strength of the Lok Sabha, counting all three tiers of the ministry.',
        'Now, compute the ceiling: 543 × 0.15 = 81.45, and a ceiling read downward gives 81.',
        'Check the roster against the figure, which runs the strip from 543 seats through 81.45 to the ceiling of 81 across cabinet ministers, ministers of state and deputy ministers: 84 exceeds 81 by 3, so the composition is unconstitutional as it stands.',
        'Hence the ministry must shed at least 3 ministers, and 81 is the largest lawful council.',
      ], answer: 'yes, 84 exceeds the ceiling of 81 by three ministers',
        figures: [{ caption: 'The cap computation from 543 seats to the 81-minister ceiling, with the three tiers the cap counts together', svg: pol5BSol2({ aria: 'Computation of the 15 percent council of ministers cap of the 91st Amendment' }) }] },
      { q: 'The Fixed-term Parliaments Act 2011 tried to fix British parliamentary terms. What did the Dissolution and Calling of Parliament Act 2022 change, and what does the episode teach about flexible terms?', solution: [
        'Split the two statutes: the 2011 Act pinned general elections to five-year intervals and let an early election come only through a two-thirds vote or a defined no-confidence route; the 2022 Act repealed it.',
        'Take the interval: the experiment ran for eleven years, from the 2011 Act to the repeal of 2022, which also restored the prime minister\u2019s traditional power of dissolution.',
        'Check the convention layer: the Cabinet Manual of 2011 had codified conventions without giving them legal force, so practice still ran on custom beneath the statute.',
        'So the return of the prerogative shows that flexible terms are hard to bolt down by statute in a conventional constitution: the confidence engine eventually reasserted its calendar.',
      ], answer: 'the 2022 Act repealed the 2011 Act and restored flexible dissolution after eleven years' },
    ] },
    { level: 'L4', questions: [
      { q: 'Contrast the removal routes available against a serving head of government in India and against a serving president in the United States.', solution: [
        'Split each system into its removal devices: India carries the no-confidence motion in the Lok Sabha under Article 75(3); the United States carries impeachment in the House and conviction in the Senate.',
        'Take the Indian route: a majority of the house can end the ministry at any sitting, so removal is quick, political and available on demand.',
        'Take the American route: the House impeaches by simple majority and the Senate must convict by two-thirds, a legal gate so heavy that four impeachments have produced zero removals.',
        'Check the matrix in the figure, which sets the two models against fusion, responsibility, terms and heads: the removal routes fall straight out of the first two rows, fusion and responsibility.',
        'Hence the parliamentary device is a political knife kept sharp, while the presidential device is a judicial-style gate kept rare.',
      ], answer: 'India removes by majority confidence vote; the United States removes only by a two-thirds Senate conviction',
        figures: [{ caption: 'The four structural contrasts set against the parliamentary and presidential models', svg: pol5BSol1({ aria: 'Matrix of the four structural contrasts across the two executive models' }) }] },
      { q: 'Why does the 25th Amendment matter to the design of presidential succession, and what gap did it close?', solution: [
        'Split the problem it answers: what happens when a president dies, resigns or is disabled, and how a vice-presidential vacancy is filled.',
        'Take the text: ratified on 10 February 1967, the amendment sends the vice-president to the presidency on a vacancy, lets the president nominate a replacement subject to majority votes in both houses, and shifts power temporarily on declared disability.',
        'Check the gap: earlier practice left disability ambiguous and vacancies unfilled for years, since custom had no numbered procedure to apply.',
        'Hence the amendment closed the improvisation gap and turned succession from custom into a typed procedure with numbered clauses.',
      ], answer: 'it typed succession and disability into numbered clauses, ratified 10 February 1967' },
      { q: 'Assess the claim that the Attorney-General under Article 76 is a bridge between the executive and Parliament.', solution: [
        'Split the office from its access: Article 76 creates the Attorney-General as the chief law officer of the union, appointed by the President.',
        'Take Article 88: the Attorney-General has the right to speak in either House of Parliament and to take part in its proceedings, though never to vote.',
        'Check the bridge claim against that right: speaking without voting imports legal reasoning into debate while keeping the office outside every legislative headcount.',
        'Hence the claim holds in a precise sense: the bridge runs by voice, not by vote, and the duty of the office runs to the union rather than to any party.',
      ], answer: 'yes, a bridge by voice and not by vote, through the Article 88 right to speak' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate whether the three French cohabitations disproved the dual executive or refined it.', solution: [
        'Split the record: cohabitation ran from 1986 to 1988 under Mitterrand with Chirac, from 1993 to 1995 under Mitterrand with Balladur, and from 1997 to 2002 under Chirac with Jospin.',
        'Take the conduct of the episodes: the president kept the dignified lead and the foreign commitments while the prime minister ran domestic policy through the assembly majority, so the division of labour held.',
        'Check the institution: no constitutional crisis attended any episode, and the 1958 text absorbed all three without amendment, which suggests resilience rather than failure.',
        'Hence the verdict is refinement: cohabitation revealed a working division of labour inside the hybrid, though it also motivated the aligned five-year term that narrowed the window afterwards.',
      ], answer: 'it refined the dual executive; the three episodes were absorbed without amendment' },
      { q: 'Evaluate the trade-off built into fixed terms: they protect a president from legislative revenge, and they also protect an unpopular president from removal. Which protection dominates in practice?', solution: [
        'Split the claim into its two protections: tenure against legislative revenge, and tenure against mere unpopularity.',
        'Take the evidence for the second: fixed terms carry presidents through hostile congresses, because removal needs a two-thirds conviction that four impeachments never reached.',
        'Check the first protection: the House impeaches by simple majority, so revenge is not impossible; it is merely expensive, and Johnson in 1868 survived conviction by a single vote.',
        'Hence the second protection dominates in practice: the two-thirds gate prices revenge out of ordinary politics, while popularity alone never removes anybody.',
      ], answer: 'protection from unpopularity dominates; revenge is priced out by the two-thirds gate' },
    ] },
    { level: 'L6', questions: [
      { q: 'Burns drew his line between transforming and transactional leadership in 1978. Apply the pair to a prime minister winning a confidence vote and to a president signing a budget with congressional leaders.', solution: [
        'Split the two scenes: the prime minister\u2019s scene turns on persuading a fused house; the president\u2019s scene turns on bargaining across a separation.',
        'Take the parliamentary scene: sustaining a ministry requires lifting supporters beyond bargains toward a shared account of government, which is Burns\u2019s transforming register.',
        'Take the presidential scene: budget deals trade concessions for votes, the classic transactional exchange that Burns set against transformation.',
        'Hence the pair maps onto the two models: fusion creates moments that demand transforming leadership, while separation institutionalises transactional bargaining for daily business.',
      ], answer: 'the confidence scene leans transforming; the budget scene leans transactional' },
      { q: 'After the 70th Amendment of 1992, the assemblies of Delhi and Puducherry joined the presidential electoral college. Using Article 54 and the Article 55 value rule, explain what changed in the college.', solution: [
        'Split the college into its members: Article 54 counts the elected members of both Houses of Parliament and the elected members of the legislative assemblies of the states.',
        'Take the amendment: ratified in 1992, the 70th Amendment brought the National Capital Territory of Delhi and Puducherry into the college, so their elected MLAs became electors.',
        'Check the weighting in the figure, which draws the college and its value rule: each new MLA enters with the Article 55 value, computed as the population of the territory divided by its assembly seats multiplied by 1000.',
        'Hence the college widened from parliament plus the states to parliament plus the states plus the two union territories with assemblies, every entrant weighted by population.',
      ], answer: 'Delhi and Puducherry MLAs joined the Article 54 college with population-weighted values',
        figures: [{ caption: 'The Article 54 college and the Article 55 value rule, with the entrants of the 70th Amendment', svg: pol5BSol3({ aria: 'Electoral college for the President of India under Articles 54 and 55' }) }] },
    ] },
  ] },
]


// LockIn Library — Political Science, chapter 5, lesson 5.3 (seat C, RUN 36)
// 'Foundations of American Democracy and the Branches of Government' — the book's comparative glance.
// House slate palette only; shared SVG helpers below; engine checks live in v-pol5C.ts.

const c5C = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155', amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb', panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8', white:'#ffffff', paper:'#ffffff' }
const f5C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r5C = (n: number) => Math.round(n * 100) / 100

const pol5CTxt = (x: number, y: number, s: string, size = 12.5, color: string = c5C.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r5C(x)}" y="${r5C(y)}" font-family="${f5C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol5CLine = (x1: number, y1: number, x2: number, y2: number, color: string = c5C.ink, w = 2.4, dash?: string) =>
  `<line x1="${r5C(x1)}" y1="${r5C(y1)}" x2="${r5C(x2)}" y2="${r5C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol5CDot = (x: number, y: number, color: string = c5C.ink, r = 4) =>
  `<circle cx="${r5C(x)}" cy="${r5C(y)}" r="${r}" fill="${color}"/>`

const pol5CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c5C.white, stroke: string = c5C.ink, sw = 1.8) =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" rx="${r5C(rad)}" ry="${r5C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5CRect = (x: number, y: number, w: number, h: number, fill: string = c5C.white, stroke: string = c5C.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r5C(x)}" y="${r5C(y)}" width="${r5C(w)}" height="${r5C(h)}" rx="${r5C(rad)}" ry="${r5C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol5CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c5C.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol5CLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r5C(x2)},${r5C(y2)} ${r5C(bx + px)},${r5C(by + py)} ${r5C(bx - px)},${r5C(by - py)}" fill="${color}"/>`
}

const pol5CBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r5C(x)}" cy="${r5C(y)}" r="9.5" fill="${c5C.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol5CTxt(x, y + 4, n, 11, c5C.ink, 'middle', '700')

const pol5CSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the Articles to Constitution path on two tracks
const pol5CFig1 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(400, 24, 'From the first charter to the Constitution', 13.5, P.ink, 'middle', '700')
  b += pol5CTxt(400, 48, 'track one: independence, the Articles, the trigger, the signing', 11, P.mid)
  b += pol5CLine(40, 100, 760, 100, P.ink, 2.4)
  const top = [
    { x: 70, ring: P.teal, name: 'the Declaration', date: '4 July 1776' },
    { x: 210, ring: P.mid, name: 'Articles adopted', date: '15 November 1777' },
    { x: 360, ring: P.mid, name: 'Articles in force', date: '1 March 1781' },
    { x: 510, ring: P.red, name: 'Shays Rebellion', date: '1786 to 1787' },
    { x: 680, ring: P.amber, name: 'Constitution signed', date: '17 September 1787' },
  ]
  top.forEach((n, i) => {
    b += pol5CBadge(n.x, 100, String(i + 1), n.ring)
    b += pol5CTxt(n.x, 78, n.name, 10.5, P.ink, 'middle', '700')
    b += pol5CTxt(n.x, 122, n.date, 10.5, P.mid)
  })
  b += pol5CTxt(285, 140, '1202 days from adoption to force', 10.5, P.mid)
  b += pol5CTxt(595, 140, '115 days from quorum to signature', 10.5, P.mid)
  b += pol5CTxt(400, 190, 'track two: ratification and the 9 of 13 threshold', 11, P.mid)
  b += pol5CLine(40, 250, 760, 250, P.ink, 2.4)
  const bot = [
    { x: 60, ring: P.teal, date: '7 December 1787', name: 'Delaware first' },
    { x: 200, ring: P.amber, date: '21 June 1788', name: 'New Hampshire ninth' },
    { x: 340, ring: P.mid, date: '25 June 1788', name: 'Virginia 89-79' },
    { x: 480, ring: P.mid, date: '26 July 1788', name: 'New York 30-27' },
    { x: 620, ring: P.amber, date: '4 March 1789', name: 'government begins' },
    { x: 740, ring: P.mid, date: 'May 1790', name: 'Rhode Island last' },
  ]
  bot.forEach((n) => {
    b += pol5CDot(n.x, 250, n.ring, 4.5)
    b += pol5CTxt(n.x, 234, n.date, 10.5, P.ink)
    b += pol5CTxt(n.x, 270, n.name, 10.5, P.mid)
  })
  b += pol5CLine(200, 210, 200, 292, P.amber, 1.6, '4 4')
  b += pol5CTxt(200, 306, '9 of 13: the government may begin', 11, P.amber, 'middle', '700')
  b += pol5CTxt(400, 330, 'North Carolina came in November 1789, Rhode Island in May 1790', 10.5, P.mid)
  b += pol5CTxt(400, 350, 'Maryland was the thirteenth state for the Articles on 2 February 1781', 10.5, P.mid)
  return pol5CSvg(800, 370, aria, b)
}

// Figure 2 — the three branches and the five checks
const pol5CFig2 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(410, 24, 'Three branches, five checks', 13, P.ink, 'middle', '700')
  b += pol5CRrect(300, 44, 220, 74, 8, P.white, P.teal, 2.2)
  b += pol5CTxt(410, 64, 'Article I: the legislature', 11.5, P.tealInk, 'middle', '700')
  b += pol5CTxt(410, 82, 'House 435 voting, 2-year terms', 10.5, P.mid)
  b += pol5CTxt(410, 98, 'Senate 100, 6-year staggered thirds', 10.5, P.mid)
  b += pol5CRrect(60, 240, 220, 74, 8, P.white, P.amber, 2.2)
  b += pol5CTxt(170, 260, 'Article II: the presidency', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(170, 278, 'a 4-year term', 10.5, P.mid)
  b += pol5CTxt(170, 294, '538 electors, 270 to win', 10.5, P.mid)
  b += pol5CRrect(540, 292, 220, 74, 8, P.white, P.green, 2.2)
  b += pol5CTxt(650, 312, 'Article III: the courts', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(650, 330, '9 justices since 1869', 10.5, P.mid)
  b += pol5CTxt(650, 346, 'life tenure, good behaviour', 10.5, P.mid)
  b += pol5CArrow(240, 250, 330, 122, P.amber, 2.2)
  b += pol5CArrow(360, 124, 268, 236, P.teal, 2.2)
  b += pol5CLine(398, 124, 300, 236, P.teal, 2, '5 4')
  b += pol5CArrow(285, 277, 535, 277, P.green, 2.2)
  b += pol5CTxt(410, 268, 'appoints, Senate consents', 10.5, P.green)
  b += pol5CArrow(612, 236, 520, 124, P.orange, 2.2)
  b += pol5CLine(410, 396, 410, 126, P.red, 2, '6 5')
  b += pol5CTxt(410, 412, 'Article V: the amendment route runs over all three', 10.5, P.red)
  b += pol5CRrect(575, 44, 235, 240, 8, P.panel, P.sep, 1.6)
  b += pol5CTxt(692, 66, 'The five checks', 11.5, P.ink, 'middle', '700')
  b += pol5CBadge(595, 88, '1', P.amber)
  b += pol5CTxt(613, 92, 'the veto blocks a bill;', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 106, 'override needs 2/3', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 124, '2', P.green)
  b += pol5CTxt(613, 128, 'advice and consent: treaties', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 142, '2/3, appointments by majority', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 160, '3', P.teal)
  b += pol5CTxt(613, 164, 'impeachment: the House impeaches,', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 178, 'the Senate tries; the Chief Justice', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 192, 'presides over presidential trials', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 210, '4', P.orange)
  b += pol5CTxt(613, 214, 'judicial review: the courts void', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 228, 'acts that breach the Constitution', 10.5, P.ink, 'start')
  b += pol5CBadge(595, 246, '5', P.red)
  b += pol5CTxt(613, 250, 'the Article V route: amendments', 10.5, P.ink, 'start')
  b += pol5CTxt(613, 264, 'move the rules themselves', 10.5, P.ink, 'start')
  return pol5CSvg(820, 420, aria, b)
}

// Figure 3 — the federalism two-sphere with McCulloch and Lopez arrows
const pol5CFig3 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(390, 26, 'Federalism: two spheres and their boundaries', 13, P.ink, 'middle', '700')
  b += `<circle cx="300" cy="150" r="110" fill="${P.white}" stroke="${P.teal}" stroke-width="2.2"/>`
  b += `<circle cx="480" cy="150" r="110" fill="none" stroke="${P.green}" stroke-width="2.2"/>`
  b += pol5CTxt(300, 88, 'Enumerated powers', 11.5, P.tealInk, 'middle', '700')
  b += pol5CTxt(268, 108, 'listed in Article I, section 8:', 10.5, P.ink, 'middle')
  b += pol5CTxt(268, 124, 'coin money, declare war,', 10.5, P.ink, 'middle')
  b += pol5CTxt(268, 140, 'regulate interstate commerce', 10.5, P.ink, 'middle')
  b += pol5CTxt(512, 88, 'Reserved powers', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(512, 108, 'the 10th Amendment keeps', 10.5, P.ink, 'middle')
  b += pol5CTxt(512, 124, 'them with the states: police,', 10.5, P.ink, 'middle')
  b += pol5CTxt(512, 140, 'schools, local government', 10.5, P.ink, 'middle')
  b += pol5CTxt(390, 186, 'concurrent: taxes, courts', 10.5, P.mid)
  b += pol5CTxt(390, 204, 'the supremacy clause settles clashes', 10.5, P.mid)
  b += pol5CArrow(220, 292, 272, 206, P.teal, 2.2)
  b += pol5CBadge(202, 298, '1', P.teal)
  b += pol5CTxt(218, 302, 'McCulloch, 1819: implied powers widen the national sphere', 10.5, P.teal, 'start')
  b += pol5CArrow(560, 292, 512, 206, P.red, 2.2)
  b += pol5CBadge(542, 298, '2', P.red)
  b += pol5CTxt(558, 302, 'Lopez, 1995: the first limit in 60 years', 10.5, P.red, 'start')
  b += pol5CTxt(390, 330, 'double security: the national government checks itself, and each sphere checks the other', 10.5, P.mid)
  return pol5CSvg(780, 350, aria, b)
}

// Figure 4 — the electoral college arithmetic bar
const pol5CFig4 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CTxt(400, 26, 'The electoral college: 538 electors', 13, P.ink, 'middle', '700')
  b += pol5CRect(60, 100, 517.5, 70, P.panel, P.teal, 2)
  b += pol5CRect(577.5, 100, 119, 70, P.white, P.amber, 2)
  b += pol5CRect(696.5, 100, 3.5, 70, P.white, P.red, 2)
  b += pol5CTxt(318, 132, '435', 14, P.ink, 'middle', '700')
  b += pol5CTxt(318, 152, 'House electors', 10.5, P.tealInk)
  b += pol5CTxt(637, 132, '100', 12, P.ink, 'middle', '700')
  b += pol5CTxt(637, 152, 'Senate', 10.5, P.ink)
  b += pol5CLine(698, 100, 698, 74, P.mid, 1.4)
  b += pol5CTxt(698, 62, '3 DC electors', 10.5, P.red)
  b += pol5CLine(381.2, 84, 381.2, 196, P.red, 1.8, '4 4')
  b += pol5CTxt(381.2, 216, '270 to win: one more than half of 538', 10.5, P.red, 'middle', '700')
  b += pol5CTxt(400, 252, '435 plus 100 plus 3: the House, the Senate, and the 3 DC electors added by the 23rd Amendment of 1961', 10.5, P.mid)
  b += pol5CTxt(400, 276, 'if no candidate reaches 270, the House of Representatives picks the president', 10.5, P.mid)
  return pol5CSvg(800, 300, aria, b)
}

// Solution figure 1 — the checks-and-balances matrix
const pol5CSol1 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CRrect(20, 40, 760, 250, 6, P.white, P.ink, 1.8)
  b += pol5CLine(200, 40, 200, 290, P.sep, 1.4)
  b += pol5CLine(400, 40, 400, 290, P.sep, 1.4)
  b += pol5CLine(600, 40, 600, 290, P.sep, 1.4)
  b += pol5CLine(20, 80, 780, 80, P.sep, 1.4)
  b += pol5CLine(20, 150, 780, 150, P.sep, 1.4)
  b += pol5CLine(20, 220, 780, 220, P.sep, 1.4)
  b += pol5CTxt(110, 64, 'holds this check', 10.5, P.mid)
  b += pol5CTxt(300, 64, 'against Congress', 11.5, P.teal, 'middle', '700')
  b += pol5CTxt(500, 64, 'against the President', 11.5, P.amber, 'middle', '700')
  b += pol5CTxt(690, 64, 'against the Courts', 11.5, P.green, 'middle', '700')
  b += pol5CTxt(110, 118, 'Congress', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(300, 108, 'override by 2/3:', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 124, '290 House plus 67 Senate', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 140, 'impeachment, consent', 10.5, P.mid, 'middle')
  b += pol5CTxt(500, 108, 'the veto blocks a bill', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 124, 'until overridden', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 140, 'can convene the legislature', 10.5, P.mid, 'middle')
  b += pol5CTxt(690, 108, 'creates the lower courts', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 124, 'and can resize them', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 140, 'Senate confirms justices', 10.5, P.mid, 'middle')
  b += pol5CTxt(110, 188, 'President', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(300, 178, 'executes the statutes', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 194, 'Congress passes', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 210, 'wields the appointment power', 10.5, P.mid, 'middle')
  b += pol5CTxt(500, 178, 'self: commander of the', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 194, 'executive, a 4-year term', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 210, 'held to the election clock', 10.5, P.mid, 'middle')
  b += pol5CTxt(690, 178, 'nominates all judges', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 194, 'with Senate consent', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 210, 'vacancies are the lever', 10.5, P.mid, 'middle')
  b += pol5CTxt(110, 258, 'Courts', 11.5, P.ink, 'middle', '700')
  b += pol5CTxt(300, 248, 'judicial review of statutes', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 264, 'since Marbury, 1803', 10.5, P.ink, 'middle')
  b += pol5CTxt(300, 280, 'statutes must fit the text', 10.5, P.mid, 'middle')
  b += pol5CTxt(500, 248, 'judicial review of', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 264, 'executive action', 10.5, P.ink, 'middle')
  b += pol5CTxt(500, 280, 'no FORCE nor WILL, but judgment', 10.5, P.mid, 'middle')
  b += pol5CTxt(690, 248, 'self: decides cases', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 264, 'under life tenure', 10.5, P.ink, 'middle')
  b += pol5CTxt(690, 280, 'no purse, no sword', 10.5, P.mid, 'middle')
  b += pol5CTxt(390, 318, 'each cell names the check the row branch holds against the column branch', 10.5, P.mid)
  return pol5CSvg(780, 332, aria, b)
}

// Solution figure 2 — the Federalist 10 faction cure
const pol5CSol2 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CRrect(30, 70, 300, 150, 10, P.white, P.red, 2)
  b += pol5CTxt(180, 94, 'A pure democracy', 12, P.red, 'middle', '700')
  b += pol5CTxt(180, 116, 'small territory, direct votes', 10.5, P.ink)
  b += pol5CTxt(180, 132, 'a faction can be the majority', 10.5, P.ink)
  b += pol5CTxt(180, 148, 'and sacrifice the rest', 10.5, P.ink)
  b += pol5CTxt(180, 164, 'nothing cures it but virtue', 10.5, P.mid)
  b += pol5CArrow(345, 145, 425, 145, P.ink, 2.4)
  b += pol5CRrect(440, 50, 310, 190, 10, P.white, P.teal, 2.2)
  b += pol5CTxt(595, 74, 'The republic: two cures', 12, P.tealInk, 'middle', '700')
  b += pol5CBadge(462, 94, '1', P.teal)
  b += pol5CTxt(478, 98, 'representation: delegates refine', 10.5, P.ink, 'start')
  b += pol5CTxt(478, 114, 'the views of the nation', 10.5, P.ink, 'start')
  b += pol5CBadge(462, 138, '2', P.green)
  b += pol5CTxt(478, 142, 'the extent of territory: a faction', 10.5, P.ink, 'start')
  b += pol5CTxt(478, 158, 'must grow too large to dominate', 10.5, P.ink, 'start')
  b += pol5CTxt(478, 174, 'the whole society', 10.5, P.ink, 'start')
  b += pol5CTxt(595, 204, 'factions are cured by scale, not by virtue', 10.5, P.mid)
  b += pol5CTxt(390, 278, 'Federalist 10: the danger most to be dreaded is faction, and the republic is the cure', 10.5, P.ink)
  return pol5CSvg(780, 300, aria, b)
}

// Solution figure 3 — the ratification timeline with the 9-of-13 threshold
const pol5CSol3 = ({ aria }: { aria: string }): string => {
  const P = c5C
  let b = ''
  b += pol5CLine(40, 150, 760, 150, P.ink, 2.4)
  b += pol5CDot(60, 150, P.teal, 4.5)
  b += pol5CDot(203, 150, P.amber, 5.5)
  b += pol5CDot(216, 150, P.mid, 4)
  b += pol5CDot(238, 150, P.mid, 4)
  b += pol5CDot(390, 150, P.amber, 5.5)
  b += pol5CDot(566, 150, P.mid, 4)
  b += pol5CDot(698, 150, P.mid, 4)
  b += pol5CLine(203, 66, 203, 150, P.amber, 1.8, '4 4')
  b += pol5CTxt(203, 56, '9 of 13: the government may begin', 11, P.amber, 'middle', '700')
  b += pol5CTxt(203, 76, 'New Hampshire ninth, 21 June 1788', 10.5, P.ink, 'middle', '700')
  b += pol5CLine(390, 66, 390, 150, P.amber, 1.8, '4 4')
  b += pol5CTxt(410, 96, '4 March 1789: government under the Constitution', 10.5, P.amber, 'middle', '700')
  b += pol5CTxt(238, 118, 'New York 30-27, 26 July 1788', 10.5, P.ink)
  b += pol5CTxt(60, 176, 'Delaware first', 10.5, P.tealInk, 'middle', '700')
  b += pol5CTxt(60, 192, '7 December 1787', 10.5, P.mid)
  b += pol5CTxt(216, 176, 'Virginia 89-79, 25 June 1788', 10.5, P.mid)
  b += pol5CTxt(566, 176, 'North Carolina, November 1789', 10.5, P.mid)
  b += pol5CTxt(698, 196, 'Rhode Island last, May 1790', 10.5, P.mid)
  b += pol5CTxt(400, 250, 'the ninth state crossed the Article VII threshold; the last two joined after the government already ran', 10.5, P.mid)
  return pol5CSvg(800, 280, aria, b)
}

const pol5CBlocks: any[] = [
  { kind: 'heading', text: 'A Republic Built Against Itself' },
  { kind: 'para', text: 'The American founding is the clearest case in this chapter of a constitution written against a fear. The framers feared the crowd, feared the king, feared the legislature and feared their own creation; nearly every clause of the text is a lock on one of those doors. Political science reads the founding not as a shrine but as a set of design choices made under pressure: a separation thesis borrowed from France, a failed first charter, a convention that sat through one hot Philadelphia summer, and a ratification fight fought in essays. Each choice is reconstructible, and this lesson reconstructs it.' },
  { kind: 'para', text: 'A comparative thread runs through the whole lesson, because the Indian story of 5.1 keeps answering the American one. India\u2019s Constituent Assembly sat for 2 years 11 months 18 days with 299 members and produced a 395-article text; Philadelphia sat 115 days with 55 delegates and produced seven. India polices its executive by the 15% cabinet cap and the confidence vote; the American design polices conduct by the impeachment route and leaves the cabinet\u2019s size to the president. Hold those two registers side by side and both constitutions teach better than either alone.' },
  { kind: 'callout', tone: 'definition', title: 'Separation of powers and checks and balances', text: 'Separation of powers assigns lawmaking, execution and adjudication to distinct branches held by distinct persons, so that power cannot concentrate in one set of hands. Checks and balances is the correction that follows: each branch also receives specific legal weapons against the others, so the separation is enforced by interest rather than by hope. The American text is the classic built example; Montesquieu supplied the theory, and the Federalist papers supplied the defence.' },
  { kind: 'heading', text: 'The Separation Thesis: Montesquieu to Marbury' },
  { kind: 'para', text: 'Charles-Louis de Secondat, the Baron de Montesquieu, lived sixty-six years, from 1689 to 1755, and published De l\u2019esprit des lois in 1748 at the age of fifty-nine. Its eleventh book contains the sentence the founders quoted back at themselves: when the legislative and executive powers are united in the same person, or in the same body, there can be no liberty. Montesquieu read English politics through the eyes of an admiring foreigner, saw the crown, parliament and courts as three natural kinds of power, and argued that only their separation keeps a state from sliding into tyranny. The thesis crossed the Atlantic faster than most philosophy: it was in every colonial pamphlet worth quoting.' },
  { kind: 'para', text: 'The lineage has five stops, and each one matters. First, Montesquieu\u2019s 1748 statement of the thesis. Second, the early state constitutions of 1776 to 1780, Virginia first, which tried the thesis in miniature and separated powers in their declarations of rights. Third, the Philadelphia Convention of 1787, which built the thesis into the federal frame. Fourth, Federalist 51, where Madison admitted that none of the departments would keep its place by paper alone and proposed ambition to counteract ambition. Fifth, Marbury v. Madison in 1803, which gave the courts their own stake in the arrangement by adding judicial review to the toolkit. A thesis that runs five stops in twenty-two years is not theory; it is infrastructure.' },
  { kind: 'para', text: 'One refinement matters politically. Montesquieu wanted separation; the framers wanted separation plus connection, because branches with no leverage over each other cannot defend themselves. The result was the hybrid this lesson calls checks and balances: powers are separated by function but laced together by appointment, veto, override and trial. Students who know only the tidy phrase misread the design. The American system is not three sealed boxes; it is three boxes with legal keys into each other\u2019s locks.' },
  { kind: 'heading', text: 'The Failed First Charter: the Articles of Confederation' },
  { kind: 'para', text: 'Independence came first, and with it a national charter drafted in a hurry. The Declaration of Independence was adopted on 4 July 1776, announcing the principles: unalienable rights, consent of the governed, the right to alter or abolish. The working constitution followed slower. Congress adopted the Articles of Confederation on 15 November 1777, but the Articles could not take force until every state ratified, and that took until Maryland, the thirteenth state, signed on 2 February 1781, with the government under the Articles running from 1 March 1781. The adoption-to-force gap is 1202 days, an early lesson in what unanimity costs.' },
  { kind: 'para', text: 'The Articles\u2019 weaknesses were four, and they compounded each other. Congress had no direct taxation, so it could requisition the states but not collect; the requisitions went unpaid. There was no executive arm, so the laws Congress passed had no officer to execute them and no-one to administer a national moment. There was no federal judiciary, so disputes between states and between citizens of different states had no national umpire. And amendment required unanimous consent, so reform of any single defect needed every state\u2019s agreement, which the 1202-day ratification had already shown was nearly impossible. A charter with no money, no hands, no referee and no door for repair could not survive its own peace.' },
  { kind: 'para', text: 'The trigger came in western Massachusetts. Shays\u2019 Rebellion of 1786 to 1787, led by Daniel Shays, a former army captain, saw indebted farmers shut courts and march on an arsenal while the Confederation Congress watched without money or an army to answer with. Its danger was less military than instructional: the proved inability of the national government to keep order under its own charter broke the argument for patching the Articles. Congress called a convention to revise them; the states sent delegates; and revision quietly turned into replacement.' },
  { kind: 'heading', text: 'The Convention and Ratification' },
  { kind: 'para', text: 'The convention that would replace the Articles assembled in Philadelphia in the summer of 1787, and its census is worth holding exactly. It was called to meet on 14 May 1787, but the quorum only gathered on 25 May, and the delegates sat through the summer to 17 September 1787, 115 days in all. Fifty-five delegates came from twelve states; Rhode Island, distrusting any gathering that might tighten the central government, sent none. Thirty-nine signed the finished text. Washington presided, and the oldest man in the room, Benjamin Franklin at eighty-one, lent the undertaking its one touch of comedy and gravity at once.' },
  { kind: 'para', text: 'The fight then moved to the states, and to the newspapers. Article VII fixed the threshold: ratification by nine of thirteen states would put the new constitution into force among those that accepted it, dispensing with the unanimity that had crippled the Articles. Delaware went first on 7 December 1787; New Hampshire, the ninth, crossed the line on 21 June 1788; Virginia ratified on 25 June 1788 by 89-79, and New York on 26 July 1788 by 30-27, both narrow and both decisive. Government under the Constitution began on 4 March 1789. North Carolina held out until November 1789 and Rhode Island, the lone holdout of 1787, until May 1790, the last of the thirteen.' },
  { kind: 'figure', caption: 'The path from the Articles to the Constitution: the charter gap, Shays, the 115-day convention and the 9-of-13 threshold', svg: pol5CFig1({ aria: 'Two-track timeline from the Declaration and Articles of Confederation through Shays and the convention to ratification' }) },
  { kind: 'para', text: 'The figure above compresses the whole path into two tracks, and reading it teaches the sequence better than any single date. Track one runs from the Declaration through the Articles\u2019 1202-day charter gap to Shays and the 115-day convention. Track two runs the ratification ladder against the 9-of-13 threshold, from Delaware first through New Hampshire ninth to the government of 4 March 1789. The two tracks share one lesson: the design moved because the old charter visibly failed, and it stuck because nine states, not thirteen, were enough to begin.' },
  { kind: 'para', text: 'The defence of the new text came as eighty-five essays under the name Publius, written between October 1787 and May 1788: Hamilton 51, Madison 29 and Jay 5, the count skewed by Jay\u2019s illness. The Federalist was newspaper persuasion, not a treatise, which is exactly why it survives: it answers the objections real readers raised. Alongside it ran the opposition, and its best case was Brutus No. 1, attributed to Robert Yates in 1787. Brutus read the necessary-and-proper clause together with the supremacy clause and drew the honest conclusion: those two clauses make the national government\u2019s powers elastic and its laws supreme, which is consolidated government by another name. The anti-federalist case lost the vote, but it wrote the Bill of Rights.' },
  { kind: 'callout', tone: 'historical', title: 'Publius was three men and a deadline', text: 'The Federalist ran as eighty-five essays from October 1787 to May 1788, published under the single pseudonym Publius to sound like one reasonable citizen rather than three campaigning lawyers. The tally was Hamilton 51 essays, Madison 29 and Jay 5, with illness and deadlock over New York accounting for the gaps. It persuaded contemporaries narrowly and has instructed constitutional lawyers ever since: three of its essays, Numbers 10, 51 and 78, now carry more doctrinal weight than most statutes.' },
  { kind: 'heading', text: 'The Bill of Rights and the Amendment Census' },
  { kind: 'para', text: 'The ratification bargain produced the first amendment wave. Twelve amendments were proposed on 25 September 1789 by Madison, steering the 1st Congress; ten were ratified on 15 December 1791 and stand as the Bill of Rights, with two falling by the wayside, one on apportionment and one on congressional pay. Virginia was the deciding state, the eleventh of the required three-fourths. The span from proposal to ratification is 811 days, and the anti-federalist demand that had nearly blocked the text became the text\u2019s most quoted part. The founding closed by admitting its critics into the document.' },
  { kind: 'para', text: 'The amendment census across the whole life of the text is the best single index of American rigidity. 27 amendments have been ratified in all, so 17 have followed the Bill of Rights. The slowest was the 27th Amendment, on congressional pay, proposed on 25 September 1789 with the original twelve and ratified on 7 May 1992: 74003 days, the standard 202 years, 225 days, most of it spent dormant at the states. Since 1789, more than 11,000 amendments have been proposed; 33 passed Congress, 27 were ratified, and 6 fell at the states. The gate is heavy by design, and the 5.1 comparison holds: India\u2019s Article 368 amended its text often and early; the American Article V makes each amendment a national event.' },
  { kind: 'derivation', title: 'Counting the 27th Amendment: 25 September 1789 to 7 May 1992', statement: 'The standard figure for the longest ratification is 202 years, 225 days. Derive it, and check the total of 74003 days.', steps: [
    { label: 'State the span', explanation: 'Take the two endpoints first: proposed 25 September 1789, ratified 7 May 1992, and count the run exclusive of the first day.' },
    { label: 'Take the years', explanation: 'Now, 202 years carry the span from 25 September 1789 to 25 September 1991: 202 × 365 = 73730 days, plus 48 leap days in the span, the leap years from 1792 to 1988 excepting 1800 and 1900, for 73778 days.' },
    { label: 'Take the residue', explanation: 'So, add the stretch from 25 September 1991 to 7 May 1992: 5 days of September, 31 October, 30 November, 31 December, 31 January, 29 February in the leap year, 31 March, 30 April and 7 May, which sums to 225 days.' },
    { label: 'Conclude', explanation: 'Check the sum: 73778 + 225 = 74003 days, which is the canonical 202 years, 225 days from proposal to ratification.' },
  ], result: '202 years, 225 days: 74003 days from proposal on 25 September 1789 to ratification on 7 May 1992.' },
  { kind: 'callout', tone: 'warn', title: 'Rigidity has a shadow', text: 'The census cuts both ways, and a careful reader keeps both halves. Rigidity protects the text from majorities and fashions, but it also means the constitution changes less than the country: more than 11,000 proposals have died for every 27 that passed, and 6 fell at the states even after clearing Congress. Reform energy therefore migrates into the courts and into interpretation, which is why a lesson on amendment arithmetic must end in a lesson on judicial review. The rules you cannot change by vote get changed by argument.' },
  { kind: 'heading', text: 'The Three Branches and the Five Checks' },
  { kind: 'para', text: 'The text distributes the separated powers across three articles, each with its own census. Article I creates the legislature in two halves: a House of 435 voting members, a number fixed by statute since the 1929 Reapportionment Act, elected for 2-year terms; and a Senate of 100, two per state, with 6-year terms staggered so that a third of the chamber stands for election at a time. Article II creates the presidency on a 4-year term, chosen through the electoral college. Article III creates the judiciary, and the puzzle is that it creates only the Supreme Court, leaving Congress to build every other court; the Court has had 9 justices since the Judiciary Act of 1869, eighty years after 1789, and judges hold office during good behaviour, which in practice means life tenure. The figure below draws the three boxes and the checks that lace them.' },
  { kind: 'figure', caption: 'The three branches by article, with the five checks numbered against the triangle', svg: pol5CFig2({ aria: 'Triangle of the three branches with five numbered checks and a legend of each check' }) },
  { kind: 'para', text: 'Five checks do the enforcement, and each has arithmetic attached. The president\u2019s veto stops a bill; Congress can override it by 2/3 of both chambers, 290 of the 435 House votes and 67 of the 100 Senate votes. The Senate\u2019s advice and consent shapes both branches: treaties need 2/3 of the Senate, appointments a majority. Impeachment is the removal route the comparative glance of 5.2 traced: the House impeaches, the Senate tries, and the Chief Justice presides over presidential trials, with none of four impeached presidents removed. Judicial review lets the courts void acts of the other two branches. And the Article V route lets the people move the rules themselves, the one check that outranks all the others. The comparative thread closes here: India caps its ministry at 15% of the Lok Sabha and dismisses it by confidence; the United States polices conduct through impeachment and accepts the cabinet\u2019s size as the president\u2019s affair.' },
  { kind: 'para', text: 'The two-house design is itself a check before any branch-versus-branch weapon fires. A House elected for 2-year terms answers the moment; a Senate seated in 6-year staggered thirds answers the span, so no single election can swing either chamber wholesale, let alone both. The Convention expected the Senate to cool the lower house, which is why treaties and confirmations were lodged there rather than in the larger room. Bicameralism doubles the price of any ordinary statute, and the American word for that price is deliberation. India kept the pattern for a different reason: its upper house, never dissolved, keeps continuity where the Lok Sabha keeps confidence.' },
  { kind: 'para', text: 'The electoral college deserves its own arithmetic because it decides the presidency. Its 538 electors are the sum of the two houses, 435 plus 100, plus the 3 electors the District of Columbia received through the 23rd Amendment of 1961. A majority of 270 electors wins. The figure below draws the bar, and the example beneath it works the sum.' },
  { kind: 'figure', caption: 'The electoral college arithmetic bar: 538 equals 435 plus 100 plus 3, with the 270 majority line', svg: pol5CFig4({ aria: 'Stacked bar of the electoral college showing 435 House, 100 Senate and 3 DC electors against the 270 majority line' }) },
  { kind: 'example', title: 'The electoral college by the numbers', steps: [
    'Take the components first: the House contributes 435 electors, the Senate 100, and the 23rd Amendment of 1961 gave the District of Columbia 3.',
    'Now, sum them: 435 + 100 + 3 = 538 electors in all.',
    'Check the majority rule: half of 538 is 269, and a tie or a lower count sends the choice to the House, so a candidate needs 270.',
    'Hence the working census: 538 electors, 270 to win, with every state\u2019s share equal to its whole congressional delegation.',
  ], answer: '538 electors; 270 to win, one more than half of the 435 plus 100 plus 3 total.' },
  { kind: 'heading', text: 'Judicial Review, Federalism and the Foundational Documents' },
  { kind: 'para', text: 'Judicial review is the American system\u2019s fifth stop on the Montesquieu lineage, and its story runs through Marbury v. Madison of 1803. The background was the midnight judges: the Judiciary Act of 1801 had packed the circuit courts with last-minute appointments of the outgoing administration, and one commission, Marbury\u2019s, had not been delivered. Chief Justice John Marshall ruled that Marbury had a right to his commission but that the section 13 of the Judiciary Act of 1789, on which Marbury relied, exceeded the constitution and was void. Federalist 78 had promised the judiciary would be neither FORCE nor WILL, but merely judgment; Marbury made judgment itself a branch-level power. The comparative glance from 5.1 applies exactly: India wrote judicial review into Articles 13, 32 and 226; America improvised it into the text.' },
  { kind: 'para', text: 'What made Marbury durable was Marshall\u2019s restraint. The court refused to give Marbury his commission, so Jefferson got the political outcome he wanted, and in the same breath the court claimed the power to void statutes, so the judiciary got the constitutional outcome it needed. A decision that had granted the commission would have invited defiance it had no force to answer; a decision that had granted nothing and claimed nothing would have been forgotten. The holding is remembered precisely because it traded a small remedy for a large doctrine, the classic exchange of a weak branch playing the long game.' },
  { kind: 'para', text: 'The Federalist essays do the constitutional theory. Federalist 10 names faction as the danger most to be dreaded and offers two cures: representation, which refines and enlarges the public views, and the extent of territory, which makes any single faction too large to dominate the whole. Federalist 51 turns from the people to the government itself: If men were angels, no government would be necessary, so the branches must be made to check each other, and the federal structure adds the double security of two levels each policing the other. Federalist 70 argues for energy in the executive: unity, duration and competent powers make a presidency that can act. Federalist 78 ranks the judiciary as the least dangerous branch, holding neither purse nor sword, whose judgments depend on their reasons. Four essays, one architecture.' },
  { kind: 'para', text: 'Federalism is the second axis of the design, and the 10th Amendment states it plainly: powers not delegated to the United States nor prohibited to the states are reserved to the states or to the people. The enumerated and reserved spheres have never sat still, and three cases trace their movement. McCulloch v. Maryland in 1819 upheld Congress\u2019s implied powers under the necessary-and-proper clause, barred a state from taxing the national bank, and left the sentence every student quotes: the power to tax involves the power to destroy. Gibbons v. Ogden in 1824, five years later, read the commerce clause broadly enough to reach navigation between states. United States v. Lopez in 1995 drew the first commerce-clause limit in sixty years, 171 years after Gibbons, striking a school-zone gun statute. The figure below draws the two spheres and the two arrows of drift.' },
  { kind: 'figure', caption: 'The federalism two-sphere: enumerated against reserved powers, with the McCulloch widening and the Lopez limit', svg: pol5CFig3({ aria: 'Two overlapping spheres of enumerated and reserved powers with McCulloch and Lopez arrows' }) },
  { kind: 'callout', tone: 'theorem', title: 'Marbury\u2019s holding, stated once', text: 'The holding of Marbury v. Madison has three clauses worth memorising as a theorem. Marbury had a legal right to his commission, because the signature made it complete. He had a remedy, because where there is a right there is a remedy. But the court could not grant it, because the section of the Judiciary Act of 1789 that gave the Supreme Court original jurisdiction over such requests exceeded the constitutional grant, and an act of Congress inconsistent with the constitution is void. Judicial review is not an attack on law; it is the claim that the higher law outranks it.' },
  { kind: 'table', caption: 'The nine required foundational documents of the AP course and what each contributes', head: ['Document', 'Year', 'What it contributes'], rows: [
    ['The Declaration of Independence', '4 July 1776', 'the principles: unalienable rights and consent'],
    ['The Articles of Confederation', '15 November 1777', 'the first charter and its lesson in weakness'],
    ['The Constitution with the Bill of Rights', '1787 and 1791', 'the architecture: separation, federalism, rights'],
    ['Federalist 10', '1787', 'factions and the extended republic'],
    ['Federalist 51', '1788', 'checks, ambition against ambition, double security'],
    ['Federalist 70', '1788', 'energy in the executive: unity and duration'],
    ['Federalist 78', '1788', 'the judiciary as the least dangerous branch'],
    ['Brutus No. 1', '1787', 'the anti-federalist case against consolidation'],
    ['Letter from Birmingham Jail', '16 April 1963', 'the just-law test carried into the streets'],
  ] },
  { kind: 'para', text: 'The table above is the course census, nine documents from 1776 to 1963, and the last entry matters most politically. The Letter from Birmingham Jail, written on 16 April 1963, 176 years after 1787, takes the founding\u2019s own vocabulary and turns it on the founding\u2019s failures. King\u2019s just-law line runs through Augustine and Aquinas: an unjust law is no law at all, a law that degrades personhood is out of harmony with the moral law. The civil-rights movement argued the Declaration against the statutes, which is the founding working as designed, a century and three-quarters late. Every document in the census is an argument, and arguments remain open.' },
  { kind: 'callout', tone: 'insight', title: 'One architecture, four essays', text: 'Read Federalist 10, 51, 70 and 78 as a single design document with four clauses. Federalist 10 defends the frame against the people: an extended republic cures faction. Federalist 51 defends the frame against itself: ambition counteracts ambition, and federalism doubles the security. Federalist 70 defends the frame against weakness: energy in the executive comes from unity, duration and competent powers. Federalist 78 defends the frame against its judges: the weakest branch, armed with judgment alone. Brutus No. 1 then answers all four at once, and the Bill of Rights was the compromise the exchange produced.' },
  { kind: 'callout', tone: 'exam', title: 'Where this appears in examinations', text: 'Exam-style: AP US Government Unit 1 rests directly on the nine required foundational documents in the table, so quote If men were angels and the neither FORCE nor WILL line accurately. UPSC GS2 asks the comparative-polity angle, usually against India: separation with checks against the 15% cap and confidence removal, and the making registers of 115 days against 2 years 11 months 18 days. CUET political science and UGC-NET Political Science test the Articles\u2019 four weaknesses and the McCulloch to Lopez arc. A-Level and IB Global Politics use the founding as the standard case of a constitution designed against fear.' },
  { kind: 'para', text: 'Put the lesson back together. A thesis crossed from Paris in 1748 and became a constitution in Philadelphia in 115 days; a failed charter with no money, no hands, no referee and no door for repair provided the motive; nine of thirteen states provided the consent; and eighty-five essays under one pseudonym provided the defence. The three branches that emerged check each other through a veto, a 2/3 override, advice and consent, impeachment and judicial review, and the federalism beneath them swings between McCulloch\u2019s implied powers and Lopez\u2019s limits. The census numbers are the handrails: 55 delegates, 39 signed, 9 of 13, 12 amendments proposed, 10 ratified, 27 in all, 538 electors, 270 to win. Learn the numbers and the design explains itself.' },
  { kind: 'terms', items: [
    { term: 'Separation of powers', def: 'The assignment of lawmaking, execution and adjudication to distinct branches, on Montesquieu\u2019s ground that united powers leave no liberty.' },
    { term: 'Checks and balances', def: 'The legal weapons each branch holds against the others: veto, override, advice and consent, impeachment, judicial review and the Article V route.' },
    { term: 'Articles of Confederation', def: 'The first charter, adopted 15 November 1777 and in force from 1 March 1781, lacking direct taxation, an executive, a federal judiciary and any workable amendment route.' },
    { term: 'Ratification threshold', def: 'Article VII\u2019s rule that nine of thirteen states suffice to put the Constitution in force among those ratifying, first crossed by New Hampshire on 21 June 1788.' },
    { term: 'Advice and consent', def: 'The Senate\u2019s role in appointments, by majority vote, and treaties, by 2/3 of the senators present and voting.' },
    { term: 'Electoral college', def: 'The 538 electors drawn from the two houses plus 3 for the District of Columbia under the 23rd Amendment, with 270 required to win.' },
    { term: 'Judicial review', def: 'The power established in Marbury v. Madison of 1803 to void statutes and executive acts inconsistent with the Constitution.' },
    { term: 'Enumerated powers', def: 'The federal government\u2019s powers listed in Article I, section 8, widened by the necessary-and-proper clause in McCulloch in 1819.' },
    { term: 'Reserved powers', def: 'The powers the 10th Amendment keeps with the states or the people: police, schools, local government.' },
    { term: 'Faction', def: 'Federalist 10\u2019s target: a group united by interest adverse to the rights of others, cured by representation and the extent of territory.' },
  ] },
  { kind: 'list', marker: 'roman', items: [
    'Ask what each article creates: Article I the two houses, Article II the presidency, Article III the courts.',
    'Run the census: 55 delegates from 12 states, 115 days, 39 signed, 9 of 13 to begin.',
    'Trace the checks: veto, advice and consent, impeachment, judicial review, Article V.',
    'Do the arithmetic: 538 equals 435 plus 100 plus 3, and 270 to win.',
    'Read the cases in order: Marbury 1803, McCulloch 1819, Gibbons 1824, Lopez 1995.',
    'Hold the nine documents: from the Declaration of 1776 to the Letter from Birmingham Jail of 1963.',
  ] },
  { kind: 'quiz', title: 'Quiz: the founding in five questions', items: [
    { q: 'Why did the Articles of Confederation fail, in the convention generation\u2019s own account?', options: [
      'They crowned a king with far too much power',
      'They gave Congress direct taxation, which the states refused to fund',
      'They lacked direct taxation, an executive arm, a federal judiciary and any amendment route short of unanimity',
      'They created a federal judiciary stronger than Congress',
      'They separated powers too sharply among three new branches',
    ], answer: 2, explain: 'The Articles had four compounding defects: no direct taxation, no executive arm, no federal judiciary, and amendment only by unanimous consent, a bar the 1202-day ratification had already proved nearly impossible. Shays\u2019 Rebellion of 1786 to 1787 then made the failure visible, and the convention called to revise the charter replaced it instead.' },
    { q: 'The convention sat 115 days in 1787. Which census matches the convention and its personnel?', options: [
      '55 delegates from 13 states, 39 signed, Hamilton presided',
      '74 delegates from 12 states, 39 signed, Franklin presided',
      '55 delegates from 12 states, 42 signed, Washington presided',
      '55 delegates from 12 states, 39 signed, Madison presided',
      '55 delegates from 12 states, 39 signed, Washington presided, Franklin the oldest at 81',
    ], answer: 4, explain: 'The convention met to 17 September 1787 after a quorum on 25 May, 115 days in all: 55 delegates from 12 states, since Rhode Island sent none; 39 signed; Washington presided throughout; and Franklin, 81, was the oldest delegate. The presiding officer and the state count are the classic traps.' },
    { q: 'The electoral college arithmetic is:', options: [
      '435 plus 100 plus 2, with 269 to win',
      '538 electors appointed for life, 269 to win',
      '435 plus 100 plus 5, with 272 to win',
      '435 plus 100 plus 3, with 270 to win',
      '438 electors plus 100 senators, with 270 to win',
    ], answer: 3, explain: 'The 538 electors are the House\u2019s 435, the Senate\u2019s 100, and the 3 the District of Columbia gained through the 23rd Amendment of 1961. Half of 538 is 269, so a candidate needs 270; a shortfall sends the choice to the House. Every wrong option here swaps one of the three components or the majority figure.' },
    { q: 'McCulloch v. Maryland (1819) established:', options: [
      'That the commerce clause reaches every economic activity',
      'That states may tax federal agencies they dislike',
      'That the 10th Amendment blocks all implied powers',
      'That the necessary-and-proper clause implies federal powers, and states cannot destroy them by taxation',
      'That judicial review of state statutes is unconstitutional',
    ], answer: 3, explain: 'Marshall read the necessary-and-proper clause as a grant of implied powers, let Congress charter the national bank, and barred Maryland from taxing it, because the power to tax involves the power to destroy. The broad commerce reading belongs to Gibbons v. Ogden of 1824, and the first limit to Lopez in 1995.' },
    { q: 'Federalist 78 says the judiciary holds:', options: [
      'Neither FORCE nor WILL, but merely judgment',
      'The force of the sword and the purse',
      'FORCE without WILL',
      'WILL without FORCE',
      'Neither judgment nor any independent position',
    ], answer: 0, explain: 'Hamilton\u2019s essay ranks the judiciary as the least dangerous branch: it commands neither the sword nor the purse, and depends on judgment alone, which Marbury in 1803 turned into judicial review. The phrase is canonical, public domain, and regularly tested word for word.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on the American founding and its branches', sets: [
    { level: 'L1', questions: [
      { q: 'State Montesquieu\u2019s separation thesis and name the book and year in which it appeared.', solution: [
        'Split the thesis into its claim and its ground: when the legislative and executive powers are united in the same person or body, there can be no liberty.',
        'Take the source: De l\u2019esprit des lois, published in 1748 by Montesquieu, who lived from 1689 to 1755.',
        'Hence the thesis is that liberty survives only where lawmaking, execution and adjudication sit in separated hands.',
      ], answer: 'united legislative and executive powers leave no liberty; De l\u2019esprit des lois, 1748' },
      { q: 'List the four weaknesses of the Articles of Confederation.', solution: [
        'Split the weaknesses by function: money, hands, umpire and repair.',
        'Take them in order: no direct taxation, no executive arm, no federal judiciary, and amendment only by unanimous consent.',
        'Check how they compounded: without money the laws went unfunded, without an executive unenforced, without a judiciary unadjudicated, and without consent of all states unrepaired.',
        'Hence the Articles failed structurally, not by accident, which is why Shays\u2019 Rebellion could turn a disturbance into a trigger.',
      ], answer: 'no direct taxation, no executive, no federal judiciary, unanimous amendment' },
    ] },
    { level: 'L2', questions: [
      { q: 'Recount the convention census: length, delegates, states, signatures and the presiding officer.', solution: [
        'Split the census into its calendar and its personnel.',
        'Take the calendar: quorum 25 May 1787, adjournment 17 September 1787, 115 days in all.',
        'Take the personnel: 55 delegates from 12 states, since Rhode Island sent none; 39 signed; Washington presided; Franklin, at 81, was the oldest.',
        'Hence the whole design was written in 115 days by 55 people and accepted for signature by 39 of them.',
      ], answer: '115 days, 55 delegates from 12 states, 39 signed, Washington presiding' },
      { q: 'Give the authorship census of the Federalist papers and the name they were written under.', solution: [
        'Split the count from the pseudonym: the essays ran under the single name Publius.',
        'Take the tally: Hamilton 51 essays, Madison 29 and Jay 5.',
        'Check the total: 51 + 29 + 5 = 85 essays, published from October 1787 to May 1788.',
        'Hence eighty-five essays by three men defending one constitution have become three documents a course requires by themselves.',
      ], answer: '85 essays as Publius: Hamilton 51, Madison 29, Jay 5' },
      { q: 'Tell the story of the Bill of Rights: how many were proposed, how many ratified, when, and by how many days.', solution: [
        'Split the story into proposal and ratification.',
        'Take the proposal: 12 amendments proposed on 25 September 1789 by Madison in the 1st Congress.',
        'Check the ratification: 10 were ratified on 15 December 1791, two fell away, and Virginia was the deciding state.',
        'Hence the proposal-to-ratification span is 811 days, and the anti-federalists\u2019 price for joining the union became the text\u2019s most quoted part.',
      ], answer: '12 proposed 25 September 1789; 10 ratified 15 December 1791; 811 days' },
    ] },
    { level: 'L3', questions: [
      { q: 'Compute the 1202-day charter gap: from the adoption of the Articles on 15 November 1777 to their taking force on 1 March 1781.', solution: [
        'Take the endpoints: adopted 15 November 1777, in force 1 March 1781 after Maryland, the thirteenth state, on 2 February 1781.',
        'Now, count 15 November 1777 to 15 November 1780 as three yearly runs containing two ordinary years and one leap-year stretch: 365 + 365 + 366 = 1096 days.',
        'So, add the residue to 1 March 1781: 15 days of November, 31 December, 31 January, 28 February and 1 day of March = 106 days.',
        'Hence 1096 + 106 = 1202 days, the cost of requiring unanimous consent before the charter could even begin.',
      ], answer: '1202 days from adoption to force' },
      { q: 'Compute the override thresholds: 2/3 of the House and of the Senate.', solution: [
        'Take the rule first: a veto dies only if 2/3 of each chamber votes to override.',
        'Now, compute the House: 435 × 2/3 = 290 exactly.',
        'Check the Senate: 100 × 2/3 = 66.67, and a fraction of a senator cannot vote, so 67 senators are needed.',
        'Hence an override requires 290 House votes plus 67 Senate votes, which is why vetoes usually stand.',
      ], answer: '290 House votes and 67 Senate votes' },
      { q: 'Explain the 9-of-13 rule and place the ninth state in time.', solution: [
        'Split the rule from its use: Article VII let the new constitution take effect among the states ratifying once nine of thirteen had done so.',
        'Take the sequence: Delaware first on 7 December 1787; New Hampshire, the ninth, on 21 June 1788.',
        'Check the consequence: Virginia by 89-79 and New York by 30-27 followed within weeks, and government under the Constitution began 4 March 1789, before North Carolina in November 1789 and Rhode Island in May 1790.',
        'Hence the threshold replaced the unanimity that had stranded the Articles for 1202 days, and the union could run while its laggards considered.',
      ], answer: 'nine of thirteen states; New Hampshire ninth on 21 June 1788' },
    ] },
    { level: 'L4', questions: [
      { q: 'Fill the checks-and-balances matrix: name the specific check each branch holds against each other branch.', solution: [
        'Split the matrix by row: what Congress, the President and the Courts can each do to the other two.',
        'Take Congress\u2019s row: override by 2/3, impeachment, Senate consent against the president; creation of the lower courts and confirmation of justices against the courts.',
        'Take the other two rows: the veto and appointments against Congress and the courts; judicial review of statutes and executive action from the courts.',
        'Check the figure, which lays the cells out against all three columns: each weapon is legal, specific and owned by the row branch alone.',
        'Hence the separation is enforced by interest: no branch need trust another to restrain itself, because the weapons are written down.',
      ], answer: 'override 2/3, impeachment, consent; veto, appointments; judicial review both directions',
        figures: [{ caption: 'The checks-and-balances matrix with each branch\u2019s specific check against each column', svg: pol5CSol1({ aria: 'Matrix of checks and balances between Congress, the President and the Courts' }) }] },
      { q: 'Explain the two cures Federalist 10 offers for faction, and why a pure democracy has neither.', solution: [
        'Split the problem from the cure: a faction is a group united by an interest adverse to others\u2019 rights or the public good.',
        'Take the first cure: representation, because delegates refine and enlarge the public views beyond the local passion of the moment.',
        'Take the second cure against the figure\u2019s two panels: the extent of territory, because in an extended republic any faction must grow too large to dominate the whole.',
        'Hence a pure democracy, small and direct, lets a majority faction act unchecked, while the republic cures faction by scale rather than by virtue.',
      ], answer: 'representation plus the extent of territory cure faction; pure democracy cannot',
        figures: [{ caption: 'The Federalist 10 faction cure: pure democracy against the extended republic', svg: pol5CSol2({ aria: 'Diagram of the pure democracy and the republic with the two cures for faction' }) }] },
      { q: 'Reconstruct Marbury v. Madison: the midnight judges, the commission, the section struck, and the doctrine born.', solution: [
        'Split the case into setting, grievance and holding.',
        'Take the setting: the Judiciary Act of 1801 packed the courts with last-minute appointments, the midnight judges, as an administration left office.',
        'Take the grievance and the holding: Marbury\u2019s undelivered commission gave him a right and a remedy, but section 13 of the Judiciary Act of 1789, under which he sued, exceeded the constitution and was void.',
        'Hence the doctrine of judicial review was born in refusing relief: the court claimed the power to void statutes as the price of its modesty.',
      ], answer: 'midnight judges; section 13 of the 1789 Act struck; judicial review born' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate Brutus No. 1\u2019s case that the necessary-and-proper clause plus the supremacy clause mean consolidated government.', solution: [
        'Split the case into its two texts and its inference: Brutus, attributed to Robert Yates in 1787, read the necessary-and-proper clause with the supremacy clause.',
        'Take the inference: powers elastic enough to mean anything, backed by laws that override every state law, amount to consolidated government however federal the frame looks.',
        'Check the reply and the history: Publius answered that enumerated powers still bound the centre, and the Bill of Rights of 15 December 1791 was the concession the case won.',
        'Hence the anti-federalist case lost the vote and shaped the text: two centuries of McCulloch-style implied powers show Brutus read the clause better than his opponents admitted.',
      ], answer: 'the case lost the vote but won the Bill of Rights and anticipated McCulloch' },
      { q: 'Evaluate the federalism arc from McCulloch 1819 through Gibbons 1824 to Lopez 1995: which way has the boundary drifted, and what checked it?', solution: [
        'Split the arc into its three stations: implied powers, broad commerce, and the first limit.',
        'Take the first two: McCulloch in 1819 implied powers from the necessary-and-proper clause and barred state taxation of the bank, since the power to tax involves the power to destroy; Gibbons in 1824, five years later, read the commerce clause broadly.',
        'Check the limit: Lopez in 1995, 171 years after Gibbons, struck a school-zone gun statute as the first commerce-clause limit in sixty years, showing the reserved sphere of the 10th Amendment can still bite.',
        'Hence the drift has run national for most of two centuries, with the judiciary now acting as the boundary\u2019s only active maintenance crew.',
      ], answer: 'drift ran national; Lopez 1995 checked it after 171 years of Gibbons-era breadth' },
    ] },
    { level: 'L6', questions: [
      { q: 'Trace the five-stop lineage of the separation thesis and say what each stop added.', solution: [
        'Split the lineage by contribution rather than by date alone.',
        'Take the first two stops: Montesquieu\u2019s 1748 statement supplied the thesis; the state constitutions of 1776 to 1780 tried it in miniature.',
        'Take the next three: the Convention of 1787 built it into the frame; Federalist 51 added the enforcement logic that ambition must counteract ambition; Marbury in 1803 added the courts\u2019 own weapon.',
        'Hence the thesis became an enforcement architecture in twenty-two years, and every stop was necessary: without the last one, the separation depends on paper promises.',
      ], answer: 'Montesquieu, the states, the Convention, Federalist 51, Marbury' },
      { q: 'Reconstruct the ratification path against the 9-of-13 threshold and say what the laggards\u2019 delay teaches.', solution: [
        'Split the path by the threshold: before it, at it and after it.',
        'Take the before and the crossing: Delaware first on 7 December 1787, and New Hampshire, the ninth, on 21 June 1788, crossing the Article VII line drawn in the figure.',
        'Check the aftermath: Virginia by 89-79 and New York by 30-27 followed within weeks, government under the Constitution began on 4 March 1789, and North Carolina and Rhode Island joined only in November 1789 and May 1790.',
        'Hence the threshold taught the founding\u2019s last lesson: a union may run before it is complete, and laggards can be incorporated without waiting for unanimity, the very rule that stranded the Articles for 1202 days.',
      ], answer: 'Delaware first, New Hampshire ninth, government from 4 March 1789; the last two followed',
        figures: [{ caption: 'The ratification timeline with the 9-of-13 threshold line and the laggards', svg: pol5CSol3({ aria: 'Ratification timeline from Delaware through New Hampshire to Rhode Island with the threshold line' }) }] },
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

export const lessonPol5B: Lesson = {
  id: 'pol-executives-and-leadership',
  number: '5.2',
  title: 'Executives and Leadership',
  concepts: [
    'head of state and head of government',
    'dignified and efficient parts',
    'parliamentary fusion',
    'presidential separation',
    'dual executive',
    'collective responsibility',
    'impeachment and succession',
    'cohabitation',
  ],
  objectives: [
    'Separate the head of state from the head of government and place Bagehot\'s dignified and efficient parts on that line.',
    'Contrast parliamentary, presidential and semi-presidential executives across fusion, responsibility, terms and heads.',
    'Trace the Indian chain from Articles 52 and 53 through 74, 75(3) and 76, and compute the 15% ministerial cap of the 91st Amendment.',
    'Explain the American 22nd and 25th Amendments and run the impeachment arithmetic of the House and the Senate.',
    'Judge what the three French cohabitations and the British repeal of the Fixed-term Parliaments Act reveal about hybrid and conventional executives.',
    'Apply Burns\'s transforming and transactional distinction to leadership in both executive models.',
  ],
  prerequisites: ['pol-power-and-its-faces', 'pol-democracy-models-legitimacy'],
  sources: ['pol-ch05-ground'],
  blocks: pol5BBlocks,
}

export const lessonPol5C: Lesson = {
  id: 'pol-american-democracy-branches',
  number: '5.3',
  title: 'Foundations of American Democracy and the Branches of Government',
  concepts: [
    'separation of powers',
    'Articles of Confederation',
    'ratification and Publius',
    'the Bill of Rights',
    'checks and balances',
    'electoral college',
    'judicial review',
    'federalism',
  ],
  objectives: [
    'State the separation thesis and follow its five-stop lineage from Montesquieu to Marbury.',
    'Reconstruct the Articles of Confederation, their four weaknesses and the 1202-day charter gap.',
    'Recount the convention and ratification census, including the 9-of-13 threshold and the anti-federalist case.',
    'Run the amendment census from the Bill of Rights to the 27th Amendment and the Article V arithmetic.',
    'Map the three branches onto their articles and compute the five checks between them.',
    'Explain judicial review and federalism through Marbury, McCulloch, Gibbons, Lopez and the foundational documents.',
  ],
  prerequisites: ['pol-state-and-sovereignty', 'pol-regimes-census'],
  sources: ['pol-ch05-ground'],
  blocks: pol5CBlocks,
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'constitutions-and-institutions',
  title: 'Constitutions and Institutions',
  summary:
    'The institutional core taught as three live registers: constitutions as higher law (the codified against the uncodified — the Westminster chain 1215-1689 against the US 1787 text and the Grundgesetz’s eternity clause; Dicey’s 1885 rule of law and its three principles; the making census of 9 December 1946 to 26 November 1949 to 26 January 1950); executives — Bagehot’s 1867 fused cabinet against the separated presidency, the Articles 52/74/75 register with the 91st Amendment’s 15 per cent cap, the impeachment census (four impeachments, zero removals) and France’s three cohabitations; and the American foundations glance — Montesquieu’s 1748 thesis, the Articles-of-Confederation failure, the 115-day convention’s 55 delegates and 39 signatures, the 9-of-13 ratification, the Federalist essays’ architecture and the five checks with Marbury’s judicial review.',
  status: 'complete',
  lessons: [lessonPol5A, lessonPol5B, lessonPol5C],
}
