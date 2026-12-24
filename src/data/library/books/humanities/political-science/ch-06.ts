import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 6 — "The Indian Constitution" — CLOSED COMPLETE
 * 4 of 4 (pol-constitution-making-features, pol-rights-duties-directives,
 * pol-basic-structure-earned, pol-amendments-census; closed by the EXAM-GAP
 * LANE RUN 48, 2026-12-25 — the ALL-SUBJECTS rotation, slot 6 humanities'
 * sixth visit; ch.1 closed COMPLETE in run 6-resume, ch.2 in RUN 15, ch.3 in
 * RUN 20, ch.4 in RUN 24, ch.5 in RUN 36). The four seat parts are INLINED
 * here from docs/research/pol-ch06-wip/part-pol6A..D.ts (the pol6A/B/C/D
 * prefix law keeps every helper unique); the engines v-pol6A/B.ts, the
 * orchestrator-built chapter verifier scripts/verify-pol-ch06.ts and
 * pin_check_pol601.py (95/95 GREEN pre-prose) carry the gate. The quiz keys
 * [0,1,0,4,3]/[0,2,3,0,4]/[0,4,1,1,2]/[1,0,4,0,3] are library-fresh against
 * the live 773-key census and pairwise-distinct (min spread 4). The
 * amendment census is dated honestly: 107 acts as of 2026-12-25 (the 106th
 * commenced 16 April 2026; the 107th assented 12 December 2026).
 *
 * Palette: BOOK_FORMAT vivid warm hues only (no blue/indigo, no retired hexes).
 */

/**
 * Political Science — chapter 6 "The Indian Constitution" (EXAM-GAP LANE RUN 48,
 * Job 555249). Seat A owns lesson 6.1 'The Making and the Salient Features' only.
 *
 * VERIFY-FIRST LAW: docs/research/pol-ch06-wip/v-pol6A.ts (engine) is the pin
 * register for this seat — run `bun docs/research/pol-ch06-wip/v-pol6A.ts` until
 * 0 failures. All pinned numbers in this file are governed by that engine.
 *
 * PALETTE LAW (seat A): vivid warm slate only — greens #16a34a/#166534/#65a30d,
 * teals #0d9488/#0f766e, amber #d97706, orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separators #fcd34d, faint dots #5eead4, white.
 * NO blue, NO indigo/violet, NO retired muted set. Strokes >= 1.2px. Every
 * <text> carries the white paint-order halo. SVG text is PLAIN (no $...$, no
 * carets); minus would be U+2212. Helpers carry the seat-A prefix (c6A, f6A,
 * pol6A*) so the assembler can keep them beside pol5X without collision.
 */

const c6A = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f6A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6A = (n: number) => Math.round(n * 100) / 100

const pol6ATxt = (x: number, y: number, s: string, size = 12.5, color: string = c6A.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6A(x)}" y="${r6A(y)}" font-family="${f6A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol6ALine = (x1: number, y1: number, x2: number, y2: number, color: string = c6A.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6A(x1)}" y1="${r6A(y1)}" x2="${r6A(x2)}" y2="${r6A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol6ADot = (x: number, y: number, color: string = c6A.ink, r = 4.5) =>
  `<circle cx="${r6A(x)}" cy="${r6A(y)}" r="${r}" fill="${color}"/>`

const pol6ARect = (x: number, y: number, w: number, h: number, fill: string = c6A.white, stroke: string = c6A.ink, sw = 1.6, rad = 0) =>
  `<rect x="${r6A(x)}" y="${r6A(y)}" width="${r6A(w)}" height="${r6A(h)}" rx="${r6A(rad)}" ry="${r6A(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6AArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6A.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol6ALine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6A(x2)},${r6A(y2)} ${r6A(bx + px)},${r6A(by + py)} ${r6A(bx - px)},${r6A(by - py)}" fill="${color}"/>`
}

const pol6ASvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure F1 — the seven-act chain, 1858 to 1947, with the 1935 act flagged as the largest single source
const pol6AFig1 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 28, 'The seven-act chain, 1858 to 1947', 13.5, P.ink, 'middle', '700')
  b += pol6ATxt(460, 46, 'the institutional spine the framers inherited, act by act', 10.5, P.mid)
  b += pol6ALine(50, 180, 870, 180, P.ink, 2.4)
  const nodes = [
    { yr: '1858', name: 'Government of India Act', note: 'Crown rule begins', ring: P.teal, above: false },
    { yr: '1861', name: 'Councils Act', note: 'Indians join law-making', ring: P.teal, above: true },
    { yr: '1892', name: 'Councils Act', note: 'indirect elections', ring: P.teal, above: false },
    { yr: '1909', name: 'Morley-Minto', note: 'separate electorates', ring: P.teal, above: true },
    { yr: '1919', name: 'Montagu-Chelmsford', note: 'dyarchy; bicameral centre', ring: P.teal, above: false },
    { yr: '1935', name: 'Government of India Act', note: 'provincial autonomy; three lists', ring: P.orange, above: true },
    { yr: '1947', name: 'Indian Independence Act', note: 'dominion freedom', ring: P.amber, above: false },
  ]
  nodes.forEach((n, i) => {
    const x = 90 + i * 115
    b += pol6ADot(x, 180, n.ring, i === 5 ? 5.5 : 4.5)
    if (n.above) {
      b += pol6ALine(x, 174, x, 156, P.sep, 1.4)
      b += pol6ATxt(x, 140, n.yr, 11.5, P.ink, 'middle', '700')
      b += pol6ATxt(x, 124, n.name, 10, P.ink)
      b += pol6ATxt(x, 108, n.note, 9.5, P.mid)
    } else {
      b += pol6ALine(x, 186, x, 204, P.sep, 1.4)
      b += pol6ATxt(x, 220, n.yr, 11.5, P.ink, 'middle', '700')
      b += pol6ATxt(x, 236, n.name, 10, P.ink)
      b += pol6ATxt(x, 250, n.note, 9.5, P.mid)
    }
  })
  b += pol6ALine(665, 186, 665, 268, P.orange, 1.8)
  b += pol6ARect(560, 268, 340, 46, P.panelB, P.orange, 1.6, 8)
  b += pol6ATxt(730, 286, 'the largest single source: roughly 250 provisions', 10.5, P.orange, 'middle', '700')
  b += pol6ATxt(730, 302, 'carried into the Constitution by the 1935 Act', 9.5, P.ink)
  b += pol6ATxt(460, 326, 'seven acts, seven layers — each act handed the framers a fuller machine', 10, P.mid)
  return pol6ASvg(920, 336, aria, b)
}

// Figure F2 — the Assembly's calendar: first sitting to adoption to effect, with the 61-day wait
const pol6AFig2 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 28, 'The calendar of the Constituent Assembly', 13.5, P.ink, 'middle', '700')
  b += pol6ATxt(460, 46, 'from the first sitting to the commencement, milestone by milestone', 10.5, P.mid)
  b += pol6ALine(40, 160, 880, 160, P.ink, 2.4)
  const ms = [
    { yr: '9 December 1946', name: 'the first sitting', note: 'Sachchidananda Sinha in the chair', above: false },
    { yr: '22 January 1947', name: 'Objectives Resolution adopted', note: 'moved 13 December 1946', above: true },
    { yr: '29 August 1947', name: 'Drafting Committee set up', note: 'seven members, Ambedkar chairman', above: false },
    { yr: 'February 1948', name: 'the first draft published', note: '315 articles', above: true },
    { yr: '26 November 1949', name: 'the Constitution adopted', note: '395 articles, 22 parts, 8 schedules', above: false },
    { yr: '26 January 1950', name: 'the Constitution in force', note: 'Purna Swaraj Day', above: true },
  ]
  ms.forEach((n, i) => {
    const x = 90 + i * 145
    b += pol6ADot(x, 160, n.above ? P.teal : P.amber, 4.5)
    if (n.above) {
      b += pol6ALine(x, 154, x, 130, P.sep, 1.4)
      b += pol6ATxt(x, 114, n.yr, 11, P.ink, 'middle', '700')
      b += pol6ATxt(x, 98, n.name, 10, P.ink)
      b += pol6ATxt(x, 82, n.note, 9.5, P.mid)
    } else {
      b += pol6ALine(x, 166, x, 190, P.sep, 1.4)
      b += pol6ATxt(x, 206, n.yr, 11, P.ink, 'middle', '700')
      b += pol6ATxt(x, 222, n.name, 10, P.ink)
      b += pol6ATxt(x, 238, n.note, 9.5, P.mid)
    }
  })
  b += pol6ALine(90, 266, 670, 266, P.teal, 2)
  b += pol6ALine(90, 260, 90, 272, P.teal, 2)
  b += pol6ALine(670, 260, 670, 272, P.teal, 2)
  b += pol6ATxt(380, 288, '2 years 11 months 18 days of deliberation', 10.5, P.tealInk, 'middle', '700')
  b += pol6ALine(670, 60, 815, 60, P.orange, 2)
  b += pol6ALine(670, 54, 670, 66, P.orange, 2)
  b += pol6ALine(815, 54, 815, 66, P.orange, 2)
  b += pol6ATxt(742, 48, '61 days', 11, P.orange, 'middle', '700')
  b += pol6ATxt(460, 308, 'six milestones and one deliberate wait: the framers picked 26 January to honour the 1930 pledge', 10, P.mid)
  return pol6ASvg(920, 318, aria, b)
}

// Figure F3 — the membership reconstitution bars: planned 389 = 296 + 93, reconstituted 299 = 229 + 70
const pol6AFig3 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 28, 'The membership of the Assembly: planned 389, reconstituted 299', 13.5, P.ink, 'middle', '700')
  b += pol6ARect(60, 66, 518, 54, P.green, P.ink, 1.6)
  b += pol6ARect(578, 66, 162.75, 54, P.amber, P.ink, 1.6)
  b += `<text x="319" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff" font-family="${f6A}">296</text>`
  b += `<text x="659" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff" font-family="${f6A}">93</text>`
  b += pol6ATxt(760, 98, '= 389 planned', 12, P.ink, 'start', '700')
  b += pol6ATxt(60, 140, '296 from British India + 93 from the princely states', 10.5, P.tealInk, 'start')
  b += pol6ADot(508, 158, P.red, 4)
  b += pol6ATxt(520, 162, 'partition withdraws the provinces that went to Pakistan', 10.5, P.red, 'start')
  b += pol6ARect(60, 176, 400.75, 54, P.green, P.ink, 1.6)
  b += pol6ARect(460.75, 176, 122.5, 54, P.teal, P.ink, 1.6)
  b += `<text x="260" y="208" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff" font-family="${f6A}">229</text>`
  b += `<text x="522" y="208" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff" font-family="${f6A}">70</text>`
  b += pol6ATxt(600, 208, '= 299 after partition', 12, P.ink, 'start', '700')
  b += pol6ATxt(60, 250, '229 from British India + 70 from the princely states', 10.5, P.tealInk, 'start')
  b += pol6ATxt(460, 280, 'same scale on both bars: partition redrew the roll, not the task', 10, P.mid)
  return pol6ASvg(920, 290, aria, b)
}

// Figure F4 — the borrowed frame: ten sources and one act, one row each
const pol6AFig4 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 28, 'The borrowed frame: ten sources and one act', 13.5, P.ink, 'middle', '700')
  b += pol6ARect(30, 44, 860, 34, P.panelA, P.teal, 1.8)
  b += pol6ATxt(50, 66, 'Source', 11.5, P.tealInk, 'start', '700')
  b += pol6ATxt(210, 66, 'What the framers took', 11.5, P.tealInk, 'start', '700')
  const rows = [
    { src: 'United Kingdom', feat: 'parliamentary government, the cabinet, the rule of law, single citizenship' },
    { src: 'United States', feat: 'fundamental rights, judicial review, impeachment, the vice-president as Senate ex-officio' },
    { src: 'Ireland', feat: 'directive principles, the method of presidential election, Rajya Sabha nomination of 12' },
    { src: 'Canada', feat: 'federation with a strong centre, residuary powers with the centre, centrally-appointed governors' },
    { src: 'Australia', feat: 'the concurrent list, freedom of inter-state trade, joint sitting of the two houses' },
    { src: 'USSR', feat: 'fundamental duties, the ideals of justice — social, economic, political — in the preamble' },
    { src: 'France', feat: 'the republic, liberty, equality, fraternity' },
    { src: 'Germany (Weimar)', feat: 'emergency suspension of fundamental rights' },
    { src: 'South Africa', feat: 'proportional-representation election of Rajya Sabha members, the amendment procedure' },
    { src: 'Japan', feat: 'procedure established by law' },
    { src: 'the 1935 Act', feat: 'the largest single source: roughly 250 provisions — the federal scheme, the three lists, emergency machinery' },
  ]
  rows.forEach((row, i) => {
    const y = 86 + i * 44
    const hot = i === 10
    b += pol6ARect(30, y, 860, 44, hot ? P.panelB : P.white, hot ? P.orange : P.sep, hot ? 1.8 : 1.2)
    b += pol6ATxt(50, y + 26, row.src, 11.5, hot ? P.orange : P.ink, 'start', '700')
    b += pol6ATxt(210, y + 26, row.feat, 10.5, hot ? P.orange : P.ink, 'start')
  })
  b += pol6ATxt(460, 608, 'ten parliaments and one act fed one hall; the framers took the machinery and wrote the soul themselves', 10, P.mid)
  return pol6ASvg(920, 620, aria, b)
}

// Figure F5 — the three-storey structure metaphor: 395 articles, 22 parts, 8 schedules
const pol6AFig5 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 14, 'The three-storey structure: 395 articles, 22 parts, 8 schedules', 13.5, P.ink, 'middle', '700')
  b += `<polygon points="300,80 620,80 460,30" fill="${P.panelA}" stroke="${P.amber}" stroke-width="2"/>`
  b += pol6ATxt(460, 70, 'the Preamble — the entrance', 10.5, P.tealInk, 'middle', '700')
  b += pol6ARect(280, 88, 360, 72, P.white, P.amber, 2.2)
  b += pol6ATxt(460, 116, '8 schedules — the annexes with the tools', 12, P.ink, 'middle', '700')
  b += pol6ATxt(460, 134, 'lists and codes kept out of the article body', 9.5, P.mid)
  b += pol6ARect(220, 168, 480, 72, P.white, P.teal, 2.2)
  b += pol6ATxt(460, 196, '22 parts — the wings that group the rooms', 12, P.ink, 'middle', '700')
  b += pol6ATxt(460, 214, 'the union, the states, the services, the emergency wings', 9.5, P.mid)
  b += pol6ARect(160, 248, 600, 72, P.panelB, P.green, 2.4)
  b += pol6ATxt(460, 276, '395 articles — the rooms of government', 12.5, P.ink, 'middle', '700')
  b += pol6ATxt(460, 294, 'rights, unions, courts, elections, services: the working text', 9.5, P.mid)
  b += pol6ATxt(460, 340, 'the revision metaphor: rooms, wings and annexes, counted 395, 22 and 8 as adopted', 10, P.mid)
  return pol6ASvg(920, 350, aria, b)
}

// Solution figure S1 — the 61-day adoption-to-effect arithmetic strip
const pol6ASol1 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 26, 'The 61-day wait: adoption to commencement', 13.5, P.ink, 'middle', '700')
  b += pol6ARect(60, 80, 220, 60, P.white, P.green, 2, 8)
  b += pol6ATxt(170, 104, '26 November 1949', 12, P.ink, 'middle', '700')
  b += pol6ATxt(170, 122, 'adopted', 10, P.mid)
  b += pol6ARect(640, 80, 220, 60, P.white, P.orange, 2, 8)
  b += pol6ATxt(750, 104, '26 January 1950', 12, P.ink, 'middle', '700')
  b += pol6ATxt(750, 122, 'in force', 10, P.mid)
  b += pol6AArrow(290, 110, 630, 110, P.amber, 2.4)
  const sums = [
    { x: 300, n: '4', label: 'rest of November' },
    { x: 405, n: '31', label: 'December' },
    { x: 510, n: '26', label: 'January, to the 26th' },
  ]
  sums.forEach((s) => {
    b += pol6ARect(s.x, 150, 90, 42, P.white, P.teal, 1.6, 6)
    b += pol6ATxt(s.x + 45, 168, s.n, 13, P.ink, 'middle', '700')
    b += pol6ATxt(s.x + 45, 184, s.label, 8, P.mid)
  })
  b += pol6ATxt(398, 175, '+', 12, P.amber, 'middle', '700')
  b += pol6ATxt(503, 175, '+', 12, P.amber, 'middle', '700')
  b += pol6ATxt(612, 175, '= 61 days', 14, P.orange, 'start', '700')
  b += pol6ATxt(460, 228, 'the wait was chosen: 26 January 1950 honoured the Purna Swaraj pledge of 26 January 1930, 20 years on', 10, P.mid)
  return pol6ASvg(920, 240, aria, b)
}

// Solution figure S2 — the membership sums: 389 = 296 + 93 and 299 = 229 + 70
const pol6ASol2 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 26, 'The membership sums: 389 planned, 299 after partition', 13.5, P.ink, 'middle', '700')
  b += pol6ARect(60, 56, 518, 46, P.green, P.ink, 1.6)
  b += pol6ARect(578, 56, 162.75, 46, P.amber, P.ink, 1.6)
  b += pol6ATxt(319, 84, '296', 12.5, P.white, 'middle', '700')
  b += pol6ATxt(659, 84, '93', 12.5, P.white, 'middle', '700')
  b += pol6ATxt(770, 84, '389 = 296 + 93', 13, P.ink, 'start', '700')
  b += pol6ARect(60, 150, 400.75, 46, P.green, P.ink, 1.6)
  b += pol6ARect(460.75, 150, 122.5, 46, P.teal, P.ink, 1.6)
  b += pol6ATxt(260, 178, '229', 12.5, P.white, 'middle', '700')
  b += pol6ATxt(522, 178, '70', 12.5, P.white, 'middle', '700')
  b += pol6ATxt(610, 178, '299 = 229 + 70', 13, P.ink, 'start', '700')
  b += pol6ADot(60, 222, P.green, 5)
  b += pol6ATxt(75, 226, 'British India seats', 10.5, P.ink, 'start')
  b += pol6ADot(240, 222, P.amber, 5)
  b += pol6ATxt(255, 226, 'princely states, planned roll', 10.5, P.ink, 'start')
  b += pol6ADot(490, 222, P.teal, 5)
  b += pol6ATxt(505, 226, 'princely states, reconstituted roll', 10.5, P.ink, 'start')
  b += pol6ATxt(460, 258, 'partition redrew the roll; the Drafting Committee kept the task unchanged', 10, P.mid)
  return pol6ASvg(920, 270, aria, b)
}

// Solution figure S3 — the 42nd Amendment's three preamble additions chip row
const pol6ASol3 = ({ aria }: { aria: string }): string => {
  const P = c6A
  let b = ''
  b += pol6ATxt(460, 26, 'The 42nd Amendment, 18 December 1976: three words enter the Preamble', 13.5, P.ink, 'middle', '700')
  const chips = ['socialist', 'secular', 'integrity']
  chips.forEach((chip, i) => {
    const x = 160 + i * 210
    b += pol6ARect(x, 64, 180, 54, P.panelB, P.orange, 2, 10)
    b += pol6ATxt(x + 90, 96, chip, 13, P.ink, 'middle', '700')
  })
  b += pol6ARect(60, 150, 800, 48, P.white, P.teal, 1.8, 8)
  b += pol6ATxt(90, 170, 'Berubari, 1960: not part of the Constitution', 10.5, P.ink, 'start')
  b += pol6AArrow(400, 174, 440, 174, P.amber, 2)
  b += pol6ATxt(450, 170, 'Kesavananda, 1973: part of it, though unenforceable', 10.5, P.tealInk, 'start', '700')
  b += pol6ATxt(460, 218, 'one amendment touched the words; two verdicts settled the status', 10, P.mid)
  return pol6ASvg(920, 230, aria, b)
}

const pol6ABlocks: any[] = [
  { kind: 'heading', text: 'Seven Acts in the Long Shadow, 1858 to 1947' },
  { kind: 'para', text: 'The Constitution of 1950 did not begin on a blank page, and this lesson begins with the pages that already existed. Between the Government of India Act of 1858 and the Indian Independence Act of 1947, the British Parliament passed a chain of seven great statutes, each written to answer the political crisis of its own decade. Each act, in solving one emergency, built machinery that the next crisis would quarrel over: a council here, an electorate there, a federation promised and postponed. When the Constituent Assembly finally met, it wrote on walls that these seven acts had already built. To read the making of the Constitution without the chain is to mistake a renovation for a founding.' },
  { kind: 'para', text: 'The chain opens with a transfer of ownership. The Government of India Act of 1858 ended the rule of the East India Company after the great rising, and placed India directly under the Crown: a Secretary of State for India, advised by a fifteen-member Council, took charge in London, while the Governor-General acquired the new title of Viceroy. The Councils Act of 1861 then began the long experiment of association: Indians were nominated to advise legislation, and legislative powers were returned to the presidencies of Bombay and Madras, planting the decentralisation that would later grow into federalism. Nothing about either act is democratic by modern standards, and both were never meant to be. They are the foundation course on which everything later was built.' },
  { kind: 'para', text: 'The middle acts taught India the vocabulary of elections. The Councils Act of 1892 allowed members to be chosen on the recommendation of municipal boards and chambers of commerce — indirect elections, cautious and filtered, but elections all the same, and with them the right to discuss the budget and put questions. The Morley-Minto reforms of 1909 enlarged the councils and crossed a line whose consequences would run for a century: separate electorates for Muslims, voters divided by religion into compartments that could not mix. The same reforms also carried the first Indian into the Viceroy\u2019s executive council. The 1909 experiment is remembered less for its widening of councils than for that communal division, which every later constitutionalist had to either inherit or dismantle.' },
  { kind: 'para', text: 'The Government of India Act of 1919, the Montagu-Chelmsford reforms, tried to answer the demand for responsible government by splitting it in two. In the provinces it introduced dyarchy: subjects divided into a reserved half kept by the executive and a transferred half handed to ministers answerable to the elected members, a machinery so split-brained that it satisfied nobody. At the centre it made the legislature bicameral for the first time, and it opened the door to direct elections. Communal representation was extended beyond the 1909 settlement, and the provincial and central governments were given separate identities. The framers read dyarchy as a lesson in what fragmentation costs: when the same government must answer in two opposite directions at once, it answers nobody.' },
  { kind: 'para', text: 'Then came the reservoir. The Government of India Act of 1935 proposed an all-India federation — a union of British provinces and princely states that never came into being, because the conditions for its birth were never met — and gave the provinces full provincial autonomy in its place. It distributed legislation across three lists, federal, provincial and concurrent, sketching the division of powers the new Constitution would refine. It established reserve banks and federal courts, offices of governors, public service commissions and a full set of emergency provisions. When the framers sat down, roughly 250 provisions of this single act were carried into the Constitution of 1950, which is why the 1935 statute is counted as the largest single source of the Indian text. The Indian Independence Act of 1947 closed the parenthesis: two dominions, sovereign constituent assemblies, and an empire of law turned into two free states (F1).' },
  { kind: 'figure', caption: 'F1 · The seven-act chain, 1858 to 1947, with the 1935 Act flagged as the largest single source', svg: pol6AFig1({ aria: 'Timeline of the seven acts from the Government of India Act 1858 to the Indian Independence Act 1947 with the 1935 act highlighted as the largest single source' }) },
  { kind: 'table', caption: 'The seven-act census: what each statute handed to the framers', head: ['The act', 'What it handed on'], rows: [
    ['Government of India Act, 1858', 'Crown rule: the Secretary of State and the Council of India replace the Company'],
    ['Indian Councils Act, 1861', 'Indians nominated into law-making; legislative powers returned to Bombay and Madras'],
    ['Indian Councils Act, 1892', 'Indirect elections; the right to discuss the budget and to question the executive'],
    ['Indian Councils Act, 1909', 'Morley-Minto: separate electorates for Muslims; the councils enlarged again'],
    ['Government of India Act, 1919', 'Montagu-Chelmsford: dyarchy in the provinces, a bicameral centre, direct elections'],
    ['Government of India Act, 1935', 'Provincial autonomy, the all-India federation plan, the three lists — the largest single source'],
    ['Indian Independence Act, 1947', 'Dominion freedom, sovereign constituent assemblies, the British parenthesis closed'],
  ] },
  { kind: 'callout', tone: 'exam', title: 'Reading the chain in one breath', text: 'Exam-style questions rarely ask for the seven acts one by one; they ask which act did what. Read the chain as a sentence: Crown rule in 1858, Indians into the councils in 1861, indirect elections in 1892, separate electorates in 1909, dyarchy and a bicameral centre in 1919, provincial autonomy and the three lists in 1935, dominion freedom in 1947. Two confessions are tested most often: separate electorates belong to Morley-Minto, not to Montagu-Chelmsford, and the three lists belong to the 1935 Act, not to the Constitution\u2019s own invention.' },
  { kind: 'example', title: 'Pin the largest single source', steps: [
    'Take the candidates: the seven parliamentary acts from 1858 to 1947, and ask which single instrument contributes the most operative text to the Constitution of 1950.',
    'Now, weigh the Crown-rule and Councils acts: they built personnel, precedent and confidence, but few articles of the new text trace to them in close detail.',
    'Weigh the 1935 Act next: provincial autonomy, the federal scheme, the three lists, the governors, the services and the emergency machinery — roughly 250 provisions carried into the Constitution, more than from any other single source.',
    'Check the 1947 Independence Act as well: it is a transitional door out of empire, not a source of structural provisions.',
    'Hence the answer sits with the long statute of 1935, the framers\u2019 largest single source.',
  ], answer: 'the Government of India Act, 1935 — roughly 250 provisions carried into the Constitution' },
  { kind: 'heading', text: 'Two Pairings Before the Assembly, 1928 to 1932' },
  { kind: 'para', text: 'Before the Assembly existed, Indians had already begun drafting constitutions, and the decade before its first sitting produced two pairings that every later chapter of this story presupposes. The first pairing runs from demand to pledge. The Nehru Report of 1928, prepared by a committee under Motilal Nehru, was the first Indian-drafted statement of fundamental rights for India — rights written by Indians, for an Indian constitution, at a moment when the constitutional conversation was still being held on British terms. Two years later the mood hardened: the Purna Swaraj resolution of 1929 gave up the language of dominion status altogether and demanded complete independence, and 26 January 1930 was celebrated across the country as independence day. Remember that January date; the framers would deliberately revive it twenty years on.' },
  { kind: 'para', text: 'The second pairing runs from award to pact. In August 1932 the British prime minister announced the Communal Award, granting separate electorates to the depressed classes — the same compartmentalisation the 1909 reforms had introduced for Muslims, now extended to those the caste system had pushed to its margins. Mahatma Gandhi, fasting in protest, refused to accept a scheme that would split Hindu society into two voting nations, and in September 1932 the Poona Pact replaced the Award: reserved seats for the depressed classes, but within a joint electorate, so that all communities voted together and the seats remained guaranteed. The Pact\u2019s logic — reserved seats inside a common roll — is the direct ancestor of the reserved seats the Constitution later wrote for the scheduled castes and tribes.' },
  { kind: 'para', text: 'Why insist on the pairings? Because they settle a question the Assembly is often accused of dodging: the constitutional debate in India was already Indian before the Assembly ever convened. Fundamental rights had been drafted by a committee of Indians in 1928; the communal question had been renegotiated by Indians at Poona in 1932; the date of national sovereignty had been fixed by the people themselves in 1930. When Jawaharlal Nehru rose in the first fortnight of December 1946 to move the Objectives Resolution, he spoke a language rehearsed in these two pairings — rights as the foundation, unity as the condition, independence as the goal. The Assembly inherited arguments, not just institutions.' },
  { kind: 'callout', tone: 'historical', title: 'The pairing habit of the freedom movement', text: 'Each pairing in this decade follows the same grammar: a British announcement or an Indian demand, followed by an Indian compromise that became constitutional doctrine. The Nehru Report answered a British challenge; the Purna Swaraj resolution answered the Report\u2019s half-measures. The Communal Award was announced from London; the Poona Pact was negotiated in a Bombay jail compound. The pattern explains why the Constitution reads as it does: its framers had learned, across two decades, that a settlement imposed from outside does not hold, while a settlement negotiated among the affected parties becomes law that lasts.' },
  { kind: 'heading', text: 'The Constituent Assembly: Composition and Calendar' },
  { kind: 'para', text: 'The body that wrote the Constitution was itself a constitutional artefact, planned by the Cabinet Mission of 1946. Its members were not elected by universal franchise: they were chosen indirectly, by the provincial assemblies, in proportions roughly keyed to population, with seats reserved for the princely states that were invited to send their own representatives. On that roll the Assembly was designed to hold 389 members — $296 + 93 = 389$, as the sums run, with 296 from British India and 93 from the princely states. The Muslim League chose to stay out, so the early sittings spoke for a partitioned political nation; after partition the Assembly was reconstituted at 299 members, $229 + 70 = 299$, and the missing benches were never filled in the same way again (F3).' },
  { kind: 'figure', caption: 'F3 · The membership of the Assembly: planned 389 = 296 + 93, reconstituted 299 = 229 + 70', svg: pol6AFig3({ aria: 'Two stacked bars showing the planned membership of 389 split into 296 British India and 93 princely states, and the reconstituted membership of 299 split into 229 and 70' }) },
  { kind: 'equation', latex: '389 = 296 + 93 \\quad\\text{and}\\quad 299 = 229 + 70', note: 'The roll before partition and after it: the Assembly shrank, the mandate did not.' },
  { kind: 'para', text: 'The Assembly first sat on 9 December 1946, in the constitutional twilight before independence, with the oldest member, Sachchidananda Sinha, in the chair as temporary chairman — a device borrowed from convention for a single session only. Within days the Assembly elected Dr. Rajendra Prasad as its permanent president, and he presided over the whole making. Its first great act of substance came immediately: on 13 December 1946 Jawaharlal Nehru moved the Objectives Resolution, declaring India an independent sovereign republic whose people would be guaranteed justice — social, economic and political — equality of status and opportunity, and freedom of thought and expression, before undertaking to preserve the unity of the land. The Resolution was debated while the country burned, and it was finally adopted on 22 January 1947. When the Preamble was drafted, it was the Objectives Resolution, renamed and refined, that became its skeleton.' },
  { kind: 'para', text: 'Partition then redrew the room. The provinces that became Pakistan withdrew their members, the princely states integrated one by one, and the Assembly was reconstituted at 299 — 229 from British India and 70 from the princely states — a smaller hall carrying the same mandate. Work flowed through committees: committees on fundamental rights, on union and provincial constitutions, on minority rights, with the Drafting Committee at the end of the pipeline. The critical appointment came on 29 August 1947, when the Assembly constituted the Drafting Committee of seven members under Dr. B.R. Ambedkar as chairman, and the constitutional adviser B.N. Rau prepared the ground draft that the committee reworked. By February 1948 the first full draft was published with 315 articles, and the country was invited to read it.' },
  { kind: 'figure', caption: 'F2 · The Assembly calendar: first sitting to adoption to effect, with the 61-day wait marked', svg: pol6AFig2({ aria: 'Calendar of the Constituent Assembly from the first sitting on 9 December 1946 through the Objectives Resolution, the Drafting Committee, the February 1948 draft and adoption on 26 November 1949 to commencement on 26 January 1950, with the 61-day gap marked' }) },
  { kind: 'derivation', title: 'From 389 to 299: the membership arithmetic', statement: 'The Assembly was planned at 389 members and worked at 299. Derive both rolls from their two components.', steps: [
    { label: 'Planned roll', explanation: 'Take the Cabinet Mission design first: British India contributes 296 members and the princely states 93, so the hall was drawn for $296 + 93 = 389$.', formula: '296 + 93 = 389' },
    { label: 'The withdrawal', explanation: 'Now, let partition operate: the provinces that became Pakistan vacate their seats, and the princely-state share settles at 70 as the states integrate.', formula: '229 + 70 = 299' },
    { label: 'Reconstituted roll', explanation: 'Check the totals: the Assembly that signed the Constitution had 229 members from British India and 70 from the princely states, 299 in all.', formula: '229 + 70 = 299' },
    { label: 'Conclude', explanation: 'Hence the two rolls: 389 planned, 299 actual; the difference is the cost of partition, paid in benches, not in mandate.' },
  ], result: '389 planned (296 + 93); 299 after partition (229 + 70).' },
  { kind: 'para', text: 'The scrutiny numbers deserve their own recitation, because examinations love them and because they measure how open the making was. Amendments to the draft were tabled in profusion — 7,635 of them — and the Assembly sifted them clause by clause on the floor. Yet the sittings were spread thin: the whole making consumed 2 years 11 months 18 days from first sitting to adoption, of which only 114 were working days, the rest spent in committee rooms and the gaps between sessions. The printing, the staff and the sessions cost Rs 64 lakh, a sum the Assembly accounted for publicly. Open deliberation is slow and money costs money; the framers counted both and published the figures, which is more than most founding bodies have managed.' },
  { kind: 'para', text: 'The calendar closed in three beats. On 26 November 1949 the Assembly adopted the Constitution — the final text carried 395 articles, 22 parts and 8 schedules, the lengthiest written constitution in the world. On 24 January 1950 it met for its last session, sang the songs of the nation into their official places, and elected the President of the Republic; with that, the body that had made the Constitution dissolved itself into history. And on 26 January 1950 — Purna Swaraj Day, exactly 20 years after the independence pledge of 26 January 1930 — the Constitution came into force. The Assembly had sat on 9 December 1946; the text was adopted on 26 November 1949; the Republic waited 61 days more (F2).' },
  { kind: 'derivation', title: 'The 61-day wait, counted', statement: 'Adoption fell on 26 November 1949 and commencement on 26 January 1950. Derive the 61 days.', steps: [
    { label: 'State the pieces', explanation: 'Count the wait in three calendar blocks: the remainder of November after the 26th, the whole of December, and January up to the commencement date.', formula: '4 + 31 + 26' },
    { label: 'November block', explanation: 'Now, take November: from the 26th to the 30th leaves 4 days.', formula: '30 - 26 = 4' },
    { label: 'December and January', explanation: 'Add the whole of December, 31 days, and January counted to the 26th, another 26.', formula: '31 + 26 = 57' },
    { label: 'Sum', explanation: 'Hence $4 + 31 + 26 = 61$: the Constitution was adopted on 26 November 1949 and came into force 61 days later, on 26 January 1950.', formula: '4 + 31 + 26 = 61' },
  ], result: '61 days from adoption (26 November 1949) to effect (26 January 1950).' },
  { kind: 'para', text: 'The last word belongs to the man who steered the text. On 25 November 1949, the day before adoption, Dr. Ambedkar rose to deliver his last speech in the Assembly, and it was no victory lap. He warned of the grammar of anarchy: if constitutional methods were abandoned — if grievances were pursued by assassinations, by brigandage, by the sacrifice of the weak — the country would trade the rulebook for a blood-curdling slogan and ruin in the bargain. He warned, too, of bhakti in politics, the hero-worship that lays a nation low, and he measured the Constitution honestly: workable, but only as workable as the people who worked it. The speech is the sharpest self-portrait the makers left, and it ends the making better than any tally can.' },
  { kind: 'callout', tone: 'warn', title: 'The grammar of anarchy, read carefully', text: 'Ambedkar\u2019s warning of 25 November 1949 is often quoted in fragments, so hold the whole of it. His first charge was against unconstitutional methods: they may succeed quickly, but like a loan at a murderous rate they bankrupt the borrower, whereas constitutional methods are slower yet surer. His second charge was against hero-worship, which he called the road to degradation and eventual dictatorship. His third was candour about the text itself: a constitution is only as good as those who work it, and no parchment can substitute for the constitutional morality of citizens. Examiners reward the three-part structure; citizens should reward the honesty.' },
  { kind: 'heading', text: 'The Borrowed Frame: Ten Sources and One Act' },
  { kind: 'para', text: 'No document in modern history has been audited for borrowing more heavily than the Indian Constitution, and the framers never denied the charge — they reframed it. Ambedkar\u2019s defence was blunt: nobody holds a patent on constitutional ideas, no constitution is wholly original, and the only question worth asking is whether the borrowed machinery fits the borrower. The framers therefore kept a kind of census, and the census has an entry for almost every chamber of the hall: ten foreign sources, each credited with specific devices, plus one domestic act that out-weighs them all. The figure below sets the census out row by row, and the prose that follows walks it (F4).' },
  { kind: 'figure', caption: 'F4 · The borrowed frame: ten sources and one act, row by row', svg: pol6AFig4({ aria: 'Table figure listing the ten borrowed sources from the United Kingdom to Japan and the 1935 Act highlighted as the largest single source' }) },
  { kind: 'para', text: 'Four sources built the skeleton. From the United Kingdom came the shape of the executive: parliamentary government, the cabinet pattern, the rule of law as working doctrine and single citizenship. From the United States came the guarantees and the umpire: fundamental rights, judicial review, the impeachment of the highest officers, and the vice-president as Senate ex-officio — a device India mirrored in the chairman of the Rajya Sabha. From Canada came the theory of the federation: a federation with a strong centre, residuary powers lodged with the centre, and centrally-appointed governors, chosen precisely because Canada, like India, was a union being held together against geography. From Australia came the machinery of coexistence: the concurrent list, freedom of inter-state trade, and the joint sitting of the two houses as a deadlock-breaker.' },
  { kind: 'para', text: 'Six more sources supplied the furniture. Ireland gave the directive principles, the method of presidential election, and the nomination of 12 members to the Rajya Sabha. The USSR gave fundamental duties and the preamble\u2019s ideals of justice — social, economic, political. France gave the republic itself and the triple motto of liberty, equality, fraternity. Germany, out of the Weimar text, gave the emergency suspension of fundamental rights — borrowed, the framers hoped, for emergencies and not for convenience. South Africa gave the proportional-representation election of Rajya Sabha members and the amendment procedure; Japan, the doctrine of procedure established by law that would later be weighed against the American due process. Every device had a passport; the framers filed them all.' },
  { kind: 'para', text: 'And then the eleventh source, the one that dwarfs the rest: the Government of India Act, 1935. Its federal scheme, its offices of governor, its judiciary architecture, its public service commissions, its emergency provisions and its administrative detail — roughly 250 provisions in all — flowed into the Constitution, refined but recognisable. This is the point the borrowings census is usually deployed to make: the Constitution was not assembled from a dozen foreign gifts so much as re-domesticated from a statute the Indian political class had fought, amended and administered for a dozen years. Borrowing, in the Indian case, was often a matter of repatriation.' },
  { kind: 'table', caption: 'The borrowings census, condensed for revision', head: ['Source', 'Device borrowed'], rows: [
    ['United Kingdom', 'parliamentary government, the cabinet, the rule of law, single citizenship'],
    ['United States', 'fundamental rights, judicial review, impeachment, the vice-president as Senate ex-officio'],
    ['Ireland', 'directive principles, the method of presidential election, the nomination of 12 to the Rajya Sabha'],
    ['Canada', 'federation with a strong centre, residuary powers with the centre, centrally-appointed governors'],
    ['Australia', 'the concurrent list, freedom of inter-state trade, the joint sitting of the two houses'],
    ['USSR', 'fundamental duties; the preamble\u2019s ideals of justice — social, economic, political'],
    ['France', 'the republic; liberty, equality, fraternity'],
    ['Germany (Weimar)', 'the emergency suspension of fundamental rights'],
    ['South Africa', 'proportional-representation election of Rajya Sabha members; the amendment procedure'],
    ['Japan', 'procedure established by law'],
    ['the 1935 Act', 'roughly 250 provisions: the federal scheme, the three lists, emergency machinery'],
  ] },
  { kind: 'callout', tone: 'insight', title: 'Why borrowing was a strength, not a confession', text: 'Read the census as a design method instead of an embarrassment. The framers took machinery that had already been stress-tested in other polities, then adapted each piece to Indian conditions — a franchise made universal from the first election, a federation tilted toward the centre to hold a diverse union, directives added because rights alone could not feed a poor republic. Originality was never the standard; fit was. A constitution that borrowed nothing would have spent its founding decades reinventing wheels whose tolerances were already known, and the borrowed frame is one reason the Indian text settled into practice with so few collapses.' },
  { kind: 'list', marker: 'roman', items: [
    'Run the drill country by country: name the source, name the device, name why the framers wanted it.',
    'Pair the classics: rights and judicial review with the United States; directives and the presidential election method with Ireland.',
    'Anchor the federal four: strong centre and residuary powers with Canada; the concurrent list and joint sitting with Australia.',
    'Fix the odd pairs: fundamental duties with the USSR; procedure established by law with Japan; the amendment procedure with South Africa.',
    'Weigh the eleventh source: the 1935 Act at roughly 250 provisions, more than all the foreign sources combined.',
    'Close with the defence: no constitution is original; the question is fit, and the framers answered it deliberately.',
  ] },
  { kind: 'heading', text: 'The Preamble and Its Two Verdicts' },
  { kind: 'para', text: 'The Preamble is the Objectives Resolution grown into a doorstep. It opens with the words We, the people of India, and it promises the republic in a single sentence: a sovereign, democratic polity pledged to justice — social, economic, political — to liberty, equality, fraternity, and to the dignity of the individual and the unity of the nation. The genealogy is deliberate and worth holding: the ideals of justice — social, economic, political — echo the USSR\u2019s influence on the draft, while liberty, equality, fraternity is France\u2019s motto transplanted and re-rooted. The Preamble is thus the one place where the borrowing census and the freedom movement\u2019s own drafts meet, which is exactly why two court verdicts about its status matter so much.' },
  { kind: 'para', text: 'The first verdict denied the doorstep. In the Berubari reference of 1960, asked whether ceding territory needed a constitutional amendment routed through the Preamble, the Supreme Court held that the Preamble is not part of the Constitution: it is a key to the makers\u2019 minds, useful for reading the text, but not a source of power and not itself a provision. The second verdict reversed the door. In Kesavananda Bharati of 1973 the Court overturned the Berubari position and held that the Preamble is part of the Constitution — though it remains unenforceable, a declaration of purpose rather than a grant of rights. Between them the two cases walked the Preamble from ornament to constitutional text, and Kesavananda\u2019s basic-structure reasoning made the Preamble\u2019s ideals a yardstick for amendment itself.' },
  { kind: 'para', text: 'One amendment touched the words, and it is the only one worth remembering for this lesson. By the 42nd Amendment, made on 18 December 1976, three words were written into the Preamble: socialist, secular, integrity — so the republic now declares itself sovereign socialist secular democratic, and promises the unity and integrity of the nation. The words did not change the Preamble\u2019s status; the courts had settled that separately. What the amendment changed was the self-description: the polity declared its economic direction and its religious neutrality in the founding sentence itself, and examinations have tested the date and the three words ever since.' },
  { kind: 'callout', tone: 'theorem', title: 'The settled position on the Preamble', text: 'Hold the holding in three lines. First: the Preamble is part of the Constitution (Kesavananda, 1973, overruling Berubari, 1960). Second: it is unenforceable — no right may be claimed from it in a court, because it declares purpose rather than granting power. Third: it is amendable, and has been amended, but only within the limits of the basic structure that Kesavananda itself planted. Any examination option that says the Preamble is a source of enforceable rights, or that it is a mere non-part, fails against one of the three lines.' },
  { kind: 'example', title: 'Order the two verdicts under examination pressure', steps: [
    'Take the question in its usual form: is the Preamble part of the Constitution, and did the courts ever disagree?',
    'Now, fix the first verdict: in the Berubari reference of 1960 the Court held the Preamble is not part of the Constitution — a key to the makers\u2019 minds, not a source of power.',
    'Fix the second: in Kesavananda Bharati of 1973 the Court overruled Berubari and held the Preamble is part of the Constitution, though unenforceable.',
    'Check the sequence: 1960 denies, 1973 admits — so any option that reverses the order, or that makes either verdict enforceable, fails.',
    'Hence the settled line to write: part of the Constitution, unenforceable, amendable only within the basic structure.',
  ], answer: 'Berubari, 1960: not part of the Constitution; Kesavananda, 1973: part of it, though unenforceable' },
  { kind: 'heading', text: 'The Twelve Salient Features' },
  { kind: 'para', text: 'The final census of this lesson is the twelve salient features, and the first three describe the text itself. One: it is the lengthiest written constitution in the world — 395 articles, 22 parts and 8 schedules as adopted, longer than any rival because it undertook to run a whole polity, not merely to limit it. Two: it is drawn from many sources, the borrowed frame of the last section, ten foreign sources and one domestic act. Three: it blends rigidity and flexibility — most of the text can be amended by a special parliamentary majority, the federal provisions need the states\u2019 ratification as well, and neither a simple majority nor an impossible gauntlet governs the whole. A text that is easy enough to grow and hard enough to hold is the blend the framers chose.' },
  { kind: 'para', text: 'The next three describe the machine. Four: it is federal in form, unitary in spirit — the three lists and the provincial machinery read federal, but the strong centre, the residuary powers and the emergency levers read unitary, and Ambedkar accepted the label proudly. Five: it is parliamentary, with the executive drawn from and answerable to the legislature, the cabinet pattern inherited from the United Kingdom. Six: it achieves the synthesis of rights, duties and directives — fundamental rights justiciable against the state, fundamental duties addressed to citizens, directive principles addressed to the future — three registers that the framers refused to collapse into one. Few constitutions carry all three; India\u2019s carries them on purpose.' },
  { kind: 'para', text: 'Three features describe the citizen\u2019s standing. Seven: universal adult franchise from the first election — a choice few large democracies dared — later sharpened when the 61st Amendment of 1989 cut the voting age from 21 down to 18, adding a generation of voters with a single amendment. Eight: an independent, integrated judiciary with judicial review — one hierarchy of courts, headed by the Supreme Court, empowered to test law against the Constitution. Nine: single citizenship, one national identity instead of the double citizenship of the American model, so that no state may make a citizen of its own and a stranger of another Indian. The citizen stands everywhere as the same person before the same law.' },
  { kind: 'para', text: 'The last three describe the state\u2019s character. Ten: it is a secular state, with no established religion and religious freedom guaranteed to all — a commitment the 42nd Amendment later wrote into the Preamble\u2019s words as well. Eleven: it carries emergency provisions, and Ambedkar defended them with the formulation examinations quote: under emergency the Constitution works, in his words, both unitary as well as federal according to the requirements of time and circumstances. Twelve: after the 73rd and 74th Amendments it gained the third stratum of local government, panchayats and municipalities written into the constitutional text itself, so that the village and the ward stand on the same document as the union. Twelve features, and the figure below stacks the text they describe (F5).' },
  { kind: 'figure', caption: 'F5 · The three-storey structure: 395 articles, 22 parts, 8 schedules, under the Preamble\u2019s roof', svg: pol6AFig5({ aria: 'Three-storey building metaphor with the Preamble as the roof, 8 schedules as the top storey, 22 parts as the middle storey and 395 articles as the ground floor' }) },
  { kind: 'para', text: 'Notice how the twelve interlock rather than merely coexist. The lengthiest written constitution exists because the synthesis of rights, duties and directives needed room; the borrowed frame exists because the framers wanted tested machinery for that synthesis; the blend of rigidity and flexibility exists so the synthesis could grow without being torn. Federal in form, unitary in spirit answers the same problem the strong centre answers; single citizenship and the secular state answer the problem of diversity that universal adult franchise makes sovereign. The twelve are one design viewed from twelve angles, which is why a single figure — a building with rooms, wings and annexes — can carry them all.' },
  { kind: 'callout', tone: 'exam', title: 'The twelve as an examination instrument', text: 'Exam-style: the twelve features appear in UPSC Mains GS2 as a ten-marker, in prelims as pair-the-feature questions, and in state services as short notes. The scoring habits are fixed: name the feature with its exact house phrase — the lengthiest written constitution, federal in form unitary in spirit, the blend of rigidity and flexibility — then attach one fact to each: the tally 395, 22, 8; the 61st Amendment of 1989 for the franchise; the 73rd and 74th Amendments for the third stratum; Ambedkar\u2019s both unitary as well as federal line for the emergencies. Twelve named features with one anchored fact each is a complete answer.' },
  { kind: 'formula', name: 'The final tally', latex: '395 \\text{ articles}, \\; 22 \\text{ parts}, \\; 8 \\text{ schedules}', note: 'The adopted Constitution in three numbers; the lengthiest written constitution.' },
  { kind: 'formula', name: 'The making census', latex: '2 \\text{ y } 11 \\text{ m } 18 \\text{ d}, \\; 114 \\text{ working days}, \\; \\text{Rs } 64 \\text{ lakh}', note: 'Duration, working days and cost of the Assembly\u2019s work.' },
  { kind: 'formula', name: 'The two rolls', latex: '389 = 296 + 93 \\quad\\rightarrow\\quad 299 = 229 + 70', note: 'Planned membership and the reconstituted roll after partition.' },
  { kind: 'formula', name: 'The franchise cut', latex: '21 \\rightarrow 18, \\; \\text{the 61st Amendment (1989)}', note: 'Voting age lowered by one amendment; universal adult franchise sharpened.' },
  { kind: 'heading', text: 'The Lesson in One Look' },
  { kind: 'para', text: 'Carry the lesson as five anchors. The seven acts of 1858 to 1947 built the machine the framers renovated, with the 1935 Act as the largest single source at roughly 250 provisions. The two pairings of 1928 to 1932 — the Nehru Report and the Purna Swaraj resolution, the Communal Award and the Poona Pact — prove the drafting had already begun in Indian hands. The Assembly\u2019s census is fixed: 9 December 1946, Rajendra Prasad presiding, the Objectives Resolution adopted on 22 January 1947, a Drafting Committee of seven under Ambedkar from 29 August 1947, 7,635 amendments tabled, 114 working days, Rs 64 lakh, adoption on 26 November 1949, and 61 days to effect on 26 January 1950.' },
  { kind: 'para', text: 'The remaining anchors are interpretive. The borrowed frame is a method, not a confession: ten sources and one act, each filed and adapted. The Preamble\u2019s status walked from Berubari\u2019s denial in 1960 to Kesavananda\u2019s admission in 1973, and the 42nd Amendment of 18 December 1976 added socialist, secular and integrity to the founding sentence. And the twelve salient features are one design seen from twelve angles, from the lengthiest written constitution to the third stratum of local government. The drill below fixes the vocabulary; the quiz and the exercise ladder then test whether the numbers and the argument both hold.' },
  { kind: 'terms', items: [
    { term: 'Dyarchy', def: 'The 1919 scheme in the provinces: subjects split into a reserved half kept by the executive and a transferred half under ministers answerable to elected members — a split that satisfied nobody.' },
    { term: 'Separate electorates', def: 'Voters divided by community into compartments electing their own representatives; introduced for Muslims by the Morley-Minto reforms and extended by the Communal Award of August 1932.' },
    { term: 'Poona Pact', def: 'The settlement of September 1932 replacing the Communal Award\u2019s separate electorates for the depressed classes with reserved seats inside a joint electorate.' },
    { term: 'Objectives Resolution', def: 'Moved by Nehru on 13 December 1946 and adopted on 22 January 1947; it declared India an independent sovereign republic and became the skeleton of the Preamble.' },
    { term: 'Drafting Committee', def: 'The committee of seven members constituted on 29 August 1947 under Dr. B.R. Ambedkar as chairman, which reworked B.N. Rau\u2019s ground draft into the text adopted in 1949.' },
    { term: 'Grammar of anarchy', def: 'Ambedkar\u2019s phrase in his last speech of 25 November 1949 for abandoning constitutional methods — coercion, brigandage, hero-worship — in favour of faster, ruinous routes.' },
    { term: 'Residuary powers', def: 'Subjects left unlisted in the three lists; borrowed from Canada and lodged with the centre, a hallmark of the federation with a strong centre.' },
    { term: 'Purna Swaraj Day', def: '26 January, kept as independence day from the pledge of 26 January 1930 and chosen as commencement day for the Constitution, 20 years later, on 26 January 1950.' },
  ] },
  { kind: 'quiz', title: 'Quiz: the making and the features in five questions', items: [
    { q: 'Which single instrument supplied the largest number of provisions to the Constitution of India?', options: [
      'the Government of India Act, 1935',
      'the Government of India Act, 1858',
      'the Indian Independence Act, 1947',
      'the Objectives Resolution of 1946',
      'the Montagu-Chelmsford reforms of 1919',
    ], answer: 0, explain: 'Roughly 250 provisions of the 1935 Act were carried into the Constitution, more than from any other single source, which is why it is called the largest single source. The 1858 Act only transferred rule to the Crown; the 1947 Act was a transitional door out of empire; the Objectives Resolution became the Preamble rather than operative provisions; and the 1919 dyarchy was dismantled in the provinces by the 1935 Act itself.' },
    { q: 'The Objectives Resolution was moved in the Assembly on 13 December 1946 and finally adopted on:', options: [
      '9 December 1946',
      '22 January 1947',
      '26 November 1949',
      '26 January 1950',
      '29 August 1947',
    ], answer: 1, explain: 'The Resolution was debated while the country burned and adopted on 22 January 1947, later becoming the Preamble\u2019s skeleton. The 9 December 1946 date is the first sitting; 29 August 1947 is the Drafting Committee\u2019s constitution; 26 November 1949 is the adoption of the Constitution itself; and 26 January 1950 is commencement, not the Resolution.' },
    { q: 'The Drafting Committee constituted on 29 August 1947 had:', options: [
      'seven members, with Dr. B.R. Ambedkar as chairman',
      'nine members, with Dr. Rajendra Prasad as chairman',
      'seven members, with B.N. Rau as chairman',
      'five members, with Jawaharlal Nehru as chairman',
      'eleven members, all drawn from the princely states',
    ], answer: 0, explain: 'The committee was a body of seven and Ambedkar chaired it. Prasad presided over the Assembly, not over the committee; Rau was the constitutional adviser who prepared the ground draft outside the committee; Nehru moved the Objectives Resolution but led no drafting committee; and the committee drew on the whole house, not on the princely-state benches alone.' },
    { q: 'Which pair of source and borrowed device is correctly matched?', options: [
      'Ireland — the concurrent list',
      'the United States — residuary powers with the centre',
      'Germany — the method of presidential election',
      'Japan — fundamental duties',
      'Australia — the concurrent list and freedom of inter-state trade',
    ], answer: 4, explain: 'Australia supplies the concurrent list, the freedom of inter-state trade and the joint sitting, so the last pair holds. The concurrent list is not Irish — Ireland gave the directive principles and the presidential election method; residuary powers with the centre come from Canada, not from the United States; the presidential election method is Irish, not German; and fundamental duties come from the USSR, while Japan gave procedure established by law.' },
    { q: 'On the Preamble\u2019s status, the settled position after Kesavananda Bharati (1973) is that:', options: [
      'the Preamble is neither part of the Constitution nor a key to it',
      'the Preamble is enforceable in a court like the fundamental rights',
      'the Preamble can be amended only with the ratification of half the states',
      'the Preamble is part of the Constitution, though it is not enforceable',
      'the words socialist, secular and integrity stood in the original Preamble of 1949',
    ], answer: 3, explain: 'Kesavananda overruled Berubari: the Preamble is part of the Constitution, though unenforceable — a declaration of purpose, not a grant of rights. The first option revives the denied Berubari position; enforceability is exactly what it lacks; no special ratification route guards it, since the 42nd Amendment altered it through the ordinary amendment power; and the three words arrived only with that amendment on 18 December 1976, not in 1949.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on the making and the salient features', sets: [
    { level: 'L1', questions: [
      { q: 'Name the act that ended Company rule and placed India directly under the Crown.', solution: [
        'Split the question into its two claims: the end of Company rule, and the start of Crown rule.',
        'Take the chain: the act of 1858 did both, abolishing the Company\u2019s governance and creating the Secretary of State for India with the Viceroy as Crown representative.',
        'Hence the answer is the first link of the seven-act chain, the foundation on which the rest were built.',
      ], answer: 'the Government of India Act, 1858' },
      { q: 'State the tally of the Constitution as adopted: articles, parts and schedules.', solution: [
        'Take the three counters in order: articles carry the operative provisions, parts group them, and schedules annex the lists and codes.',
        'Now, attach the adopted numbers: 395 articles, 22 parts and 8 schedules.',
        'Hence the tally that anchors feature one of the twelve, the lengthiest written constitution.',
      ], answer: '395 articles, 22 parts, 8 schedules' },
    ] },
    { level: 'L2', questions: [
      { q: 'List the seven acts in order, with a one-line contribution for each.', solution: [
        'Run the chain from Crown rule to freedom, one act per line.',
        'Take the first three: 1858 transfers rule to the Crown; 1861 nominates Indians into law-making; 1892 brings indirect elections.',
        'Take the middle pair: 1909 brings separate electorates under Morley-Minto; 1919 brings dyarchy and a bicameral centre under Montagu-Chelmsford.',
        'Take the last pair: 1935 brings provincial autonomy, the all-India federation plan and the three lists; 1947 brings dominion freedom.',
        'Hence the sentence to memorise: Crown, association, indirect elections, separate electorates, dyarchy, autonomy, freedom.',
      ], answer: '1858 Crown rule; 1861 association; 1892 indirect elections; 1909 separate electorates; 1919 dyarchy and a bicameral centre; 1935 provincial autonomy and the three lists; 1947 dominion freedom' },
      { q: 'Who chaired the Assembly\u2019s first sitting, and who presided over the making as its elected president?', solution: [
        'Split the two roles: the first sitting needed a temporary chairman by convention; the whole making needed a permanent president elected by the house.',
        'Take the first: Sachchidananda Sinha, the oldest member, sat in the chair as temporary chairman on 9 December 1946.',
        'Take the second: Dr. Rajendra Prasad was elected president within days and presided until the Assembly dissolved itself after the Republic was born.',
        'Hence the pairing to recall: Sinha for one sitting, Prasad for the making.',
      ], answer: 'Sachchidananda Sinha as temporary chairman; Dr. Rajendra Prasad as president' },
      { q: 'What change did the 61st Amendment make, and in which year?', solution: [
        'Take the feature it touches: universal adult franchise, the seventh of the twelve salient features.',
        'Now, state the change: the voting age was cut from 21 down to 18.',
        'Check the year: the amendment was made in 1989.',
        'Hence one amendment, one generation: every Indian aged eighteen or over became a voter by a single stroke.',
      ], answer: 'the voting age cut from 21 to 18, by the 61st Amendment of 1989' },
    ] },
    { level: 'L3', questions: [
      { q: 'Show that exactly 61 days separate the adoption of the Constitution from its commencement, naming both dates. (S1)', figures: [
        { caption: 'S1 · The 61-day wait: 4 + 31 + 26', svg: pol6ASol1({ aria: 'Arithmetic strip from adoption on 26 November 1949 through four remaining November days, thirty-one December days and twenty-six January days to commencement on 26 January 1950' }) },
      ], solution: [
        'Take the endpoints first: adopted on 26 November 1949, in force on 26 January 1950.',
        'Now, split the wait into calendar blocks: the remainder of November, the whole of December, and January counted up to the 26th.',
        'Count each block: 4 days remain in November, 31 days make December, and 26 days run in January to the commencement.',
        'Sum the blocks: $4 + 31 + 26 = 61$, as the strip (S1) lays out.',
        'Hence the wait was 61 days, chosen so the Republic would commence on Purna Swaraj Day, 20 years after the pledge of 26 January 1930.',
      ], answer: '61 days: 26 November 1949 to 26 January 1950, counted as 4 + 31 + 26' },
      { q: 'Reconstruct the Assembly\u2019s membership arithmetic before and after partition. (S2)', figures: [
        { caption: 'S2 · The membership sums: 389 = 296 + 93 and 299 = 229 + 70', svg: pol6ASol2({ aria: 'Two stacked bars of Assembly membership showing 389 planned as 296 plus 93 and 299 reconstituted as 229 plus 70' }) },
      ], solution: [
        'Take the planned roll first: the Cabinet Mission drew the hall for British India and the princely states separately.',
        'Now, add the components: 296 from British India and 93 from the princely states make $296 + 93 = 389$.',
        'Let partition operate: the provinces that became Pakistan withdraw their seats, and the princely-state share settles at 70.',
        'Check the reconstituted total: $229 + 70 = 299$, the roll that finished the work, as the bars (S2) show.',
        'Hence the two numbers to recall: 389 planned, 299 actual; the mandate survived the shrinkage.',
      ], answer: '389 planned (296 + 93); 299 after partition (229 + 70)' },
      { q: 'Name the date, size and chairman of the Drafting Committee, and the adviser who prepared the ground draft.', solution: [
        'Split the question into four facts: date, size, chairman, adviser.',
        'Take the date: the committee was constituted on 29 August 1947, months before the first full draft existed.',
        'Take size and chairman: seven members, under Dr. B.R. Ambedkar.',
        'Take the adviser: B.N. Rau, whose ground draft the committee reworked; the version published in February 1948 carried 315 articles before the final text grew to 395.',
        'Hence four facts hold the whole drafting story in one line.',
      ], answer: '29 August 1947; seven members; Dr. B.R. Ambedkar chairman; B.N. Rau constitutional adviser' },
    ] },
    { level: 'L4', questions: [
      { q: 'Distinguish dyarchy under the 1919 reforms from provincial autonomy under the 1935 Act.', solution: [
        'Take dyarchy first: the Montagu-Chelmsford reforms split provincial subjects into a reserved half run by the executive and a transferred half under ministers answerable to elected members.',
        'Now, weigh the design: one government answering in two opposite directions at once, a machinery that satisfied neither officials nor nationalists.',
        'Take provincial autonomy: the 1935 Act abolished dyarchy in the provinces and handed the whole provincial field to responsible ministries, reserving the experimental split for the centre instead.',
        'Hence the contrast to write: 1919 split responsibility in two; 1935 made it whole where it could work.',
      ], answer: 'dyarchy split provincial subjects in 1919; provincial autonomy under the 1935 Act made provincial government responsible and whole' },
      { q: 'Which amendment altered the Preamble\u2019s words, when, and what did it add? (S3)', figures: [
        { caption: 'S3 · The 42nd Amendment\u2019s three words, with the two verdicts beneath', svg: pol6ASol3({ aria: 'Chip row of the three words socialist, secular and integrity added by the 42nd Amendment, with the Berubari and Kesavananda verdict strip beneath' }) },
      ], solution: [
        'Take the amendment first: the 42nd Amendment, made on 18 December 1976.',
        'Now, list what it wrote into the founding sentence: socialist, secular and integrity — the chip row (S3).',
        'Check what it did not do: the amendment changed the self-description, not the status; the status belongs to the courts, which had already spoken.',
        'Hence the exam line: three words on 18 December 1976, with Berubari and Kesavananda settling whether the sentence counts as part of the Constitution.',
      ], answer: 'the 42nd Amendment, 18 December 1976: socialist, secular, integrity' },
      { q: 'Sequence the 1932 pairing: what did the Communal Award do, and what did the Poona Pact change?', solution: [
        'Take the first move: in August 1932 the Communal Award granted separate electorates to the depressed classes, extending the compartment logic of 1909.',
        'Now, take the response: Gandhi fasted against a scheme that would split Hindu society into two voting nations.',
        'Take the settlement: in September 1932 the Poona Pact replaced separate electorates with reserved seats inside a joint electorate.',
        'Check the lineage: reserved seats within the common roll are the direct ancestor of the Constitution\u2019s reservations for the scheduled castes and tribes.',
        'Hence the order to recall: Award first, Pact second, and the Pact\u2019s logic survives inside the text itself.',
      ], answer: 'Communal Award in August 1932 (separate electorates); Poona Pact in September 1932 (reserved seats within a joint electorate)' },
    ] },
    { level: 'L5', questions: [
      { q: 'exam-style (UPSC Prelims pattern): which of the following pairs is correctly matched? (i) Ireland — the concurrent list; (ii) the USSR — residuary powers with the centre; (iii) Japan — procedure established by law; (iv) South Africa — fundamental duties.', solution: [
        'Split the pairs by their true source and test each against the borrowings census.',
        'Take (i): the concurrent list is Australian, not Irish — Ireland gave the directive principles and the method of presidential election, so the pair fails.',
        'Take (ii): residuary powers with the centre come from Canada, not the USSR, which gave the fundamental duties — the pair fails.',
        'Take (iii): procedure established by law is the Japanese entry in the census — the pair holds.',
        'Take (iv): fundamental duties belong to the USSR; South Africa gave the amendment procedure and the proportional-representation election of Rajya Sabha members — the pair fails.',
        'Hence only pair (iii) survives the census, and the elimination trail is the answer\u2019s real content.',
      ], answer: 'pair (iii) only: Japan — procedure established by law' },
      { q: 'exam-style (Mains GS2 short note): write a short note on the Objectives Resolution and its legacy in the Preamble.', solution: [
        'Open with the moment: moved by Jawaharlal Nehru on 13 December 1946, debated while partition raged, and adopted on 22 January 1947.',
        'State the substance: India declared an independent sovereign republic, with justice — social, economic, political — and equality of status and opportunity promised to all its people.',
        'Trace the legacy: the Resolution, renamed and refined, became the skeleton of the Preamble, which is why the founding sentence reads like a declaration rather than a clause.',
        'Add the status line: the Preamble was denied constitutional status in 1960 and admitted, unenforceable, in 1973 — the Resolution\u2019s words govern interpretation, not litigation.',
        'Hence the note closes where it began: the founding sentence is the freedom movement\u2019s own draft, adopted before independence and honoured after it.',
      ], answer: 'moved 13 December 1946, adopted 22 January 1947; became the Preamble\u2019s skeleton' },
    ] },
    { level: 'L6', questions: [
      { q: 'exam-style (Mains GS2 essay): "The Indian Constitution is a bag of borrowings." Critically examine.', solution: [
        'Frame the charge: the borrowings census lists ten foreign sources and one domestic act, so the descriptive half of the statement is simply true.',
        'Now, examine the method: the framers filed each device with its passport — rights and judicial review from the United States, directives from Ireland, the concurrent list from Australia — and adapted each to Indian conditions.',
        'Take the defence: Ambedkar denied that borrowing is a defect, since no constitution is wholly original and the only test is fit; the 1935 Act alone, at roughly 250 provisions, is repatriation more than borrowing.',
        'Weigh the adaptation: universal franchise from the first election, a centre-weighted federation for a diverse union, and the synthesis of rights, duties and directives are not imported wholesale from anywhere.',
        'Hence the verdict: the Constitution is a borrowed frame deliberately filed and Indian-adapted — the statement fails as criticism and succeeds as description.',
      ], answer: 'a borrowed frame, deliberately filed and adapted; the charge fails as criticism and succeeds as description' },
      { q: 'exam-style (Mains GS2 essay): "Federal in form, unitary in spirit." Examine with reference to the emergency provisions.', solution: [
        'Frame the form: the three lists, the provincial ministries and the local strata read federal, and the federation was chosen for a diverse union.',
        'Now, frame the spirit: a strong centre, residuary powers lodged with the centre and centrally-appointed governors tilt the working balance unitary.',
        'Take the emergency provisions as the decisive evidence: under emergency, Ambedkar argued, the Constitution works both unitary as well as federal according to the requirements of time and circumstances.',
        'Weigh both readings: the tilt lets the union act as one in crisis, while the federal form keeps ordinary politics close to the states — the design is a dial, not a contradiction.',
        'Hence the verdict to argue: the form is federal, the spirit is unitary, and the emergencies constitutionalise the tilt rather than break it.',
      ], answer: 'the form is federal, the spirit is unitary, and the emergency provisions make the tilt constitutional' },
    ] },
  ] },
]

export const lessonPol601: Lesson = {
  id: 'pol-constitution-making-features',
  number: '6.1',
  title: 'The Making and the Salient Features',
  concepts: [
    'the seven acts 1858-1947',
    'the Constituent Assembly',
    'Objectives Resolution',
    'the drafting committee',
    'salient features',
    'the borrowed frame',
    '395 articles 22 parts 8 schedules',
  ],
  objectives: [
    'Trace the seven acts from 1858 to 1947 and weigh what each handed to the framers.',
    'Reconstruct the Constituent Assembly: composition, calendar, committees and cost.',
    'Recite the borrowings census of ten sources and one act, and defend the borrowing method.',
    'State the two verdicts on the Preamble and the three words the 42nd Amendment added.',
    'Enumerate the twelve salient features and illustrate each with a structural example.',
  ],
  prerequisites: ['pol-constitutions-rule-of-law'],
  sources: ['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: pol6ABlocks,
}

/* ==================================================================
 * seat B — lesson 6.2 'Rights, Duties and the Directive Principles'
 * POLITICAL SCIENCE ch.6 'The Indian Constitution'
 * (EXAM-GAP LANE RUN 48, Job 555249; the chapter's four quiz keys were
 * probed FREE against the live census before the pin — this seat's key
 * is [0,2,3,0,4], library-fresh, DO NOT change).
 *
 * The pin register: docs/research/pol-ch06-wip/pin_check_pol601.py —
 * run GREEN before any prose. This part's engine is v-pol6B.ts: it
 * recomputes every pinned number in code, then text-sweeps the compiled
 * lesson (the staged-write law: engine first, prose after, run until
 * 0 failures). Sources: the run-48 ground file, the Laxmikanth scan and
 * the NCERT democratic-politics scan (source keys on the lesson).
 * STUDY-NEVER-REPRODUCE: every figure, example, quiz item and exercise
 * below is OUR OWN.
 *
 * Palette: warm vivid only — structure #16a34a, primary ink #166534,
 * mid #65a30d, teal strokes #0d9488, teal ink #0f766e, connectors
 * #d97706, accent #ea580c, refusal #dc2626, panels #fef3c7/#ffedd5,
 * separators #fcd34d, faint #5eead4, white #ffffff. No blue, no indigo,
 * no violet, no retired muted set. Every text element carries the white
 * halo; strokes stay at 1.2px or heavier; minus is U+2212 in SVG text.
 * ================================================================== */

const c6B = { struct: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', conn: '#d97706', accent: '#ea580c', red: '#dc2626', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff' }
const f6B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6B = (n: number) => Math.round(n * 100) / 100

const pol6BTxt = (x: number, y: number, s: string, size = 12.5, color: string = c6B.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6B(x)}" y="${r6B(y)}" font-family="${f6B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol6BLine = (x1: number, y1: number, x2: number, y2: number, color: string = c6B.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6B(x1)}" y1="${r6B(y1)}" x2="${r6B(x2)}" y2="${r6B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol6BDot = (x: number, y: number, color: string = c6B.ink, r = 4) =>
  `<circle cx="${r6B(x)}" cy="${r6B(y)}" r="${r}" fill="${color}"/>`

const pol6BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c6B.white, stroke: string = c6B.ink, sw = 1.8) =>
  `<rect x="${r6B(x)}" y="${r6B(y)}" width="${r6B(w)}" height="${r6B(h)}" rx="${r6B(rad)}" ry="${r6B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6BRect = (x: number, y: number, w: number, h: number, fill: string = c6B.white, stroke: string = c6B.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r6B(x)}" y="${r6B(y)}" width="${r6B(w)}" height="${r6B(h)}" rx="${r6B(rad)}" ry="${r6B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6B.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol6BLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6B(x2)},${r6B(y2)} ${r6B(bx + px)},${r6B(by + py)} ${r6B(bx - px)},${r6B(by - py)}" fill="${color}"/>`
}

const pol6BBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r6B(x)}" cy="${r6B(y)}" r="9.5" fill="${c6B.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol6BTxt(x, y + 4, n, 11, c6B.ink, 'middle', '700')

const pol6BSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the six-rights ranges ladder: articles per right
const pol6BFig1 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The six fundamental rights: the ladder of named rights in Part III', 13.5, P.ink, 'middle', '700')
  b += pol6BRrect(40, 38, 700, 30, 6, P.panel, P.struct, 1.8)
  b += pol6BTxt(390, 58, 'Part III — Articles 12-35: the range every rung occupies', 11.5, P.ink, 'middle', '700')
  const rows: [string, string, number][] = [
    ['right to equality', 'Articles 14-18', 5],
    ['right to freedom', 'Articles 19-22', 4],
    ['right against exploitation', 'Articles 23-24', 2],
    ['right to freedom of religion', 'Articles 25-28', 4],
    ['cultural and educational rights', 'Articles 29-30', 2],
    ['right to constitutional remedies', 'Article 32', 1],
  ]
  rows.forEach((row, i) => {
    const y = 84 + i * 38
    const w = row[2] * 62 + 30
    b += pol6BTxt(292, y + 19, row[0], 11, P.ink, 'end', '600')
    b += pol6BRrect(300, y, w, 30, 6, i % 2 === 0 ? P.panel : P.panel2, P.teal, 1.8)
    b += pol6BTxt(310, y + 19, row[1], 10.5, P.tealInk, 'start', '700')
    b += `<circle cx="${r6B(300 + w + 14)}" cy="${r6B(y + 15)}" r="12" fill="${P.white}" stroke="${P.struct}" stroke-width="2"/>`
    b += pol6BTxt(300 + w + 14, y + 19, String(row[2]), 11.5, P.ink, 'middle', '700')
  })
  b += pol6BTxt(390, 326, 'the rung widths are the article counts: the six named rights hold 18 of the 24 articles of Part III', 10.5, P.mid)
  return pol6BSvg(780, 340, aria, b)
}

// Figure 2 — the five writs flow: what each writ orders
const pol6BFig2 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(400, 24, 'Article 32: the citizen, the Supreme Court and the five writs', 13.5, P.ink, 'middle', '700')
  b += pol6BRrect(16, 44, 170, 46, 8, P.white, P.conn, 2)
  b += pol6BTxt(101, 62, 'the citizen whose', 10.5, P.ink)
  b += pol6BTxt(101, 78, 'right is breached', 10.5, P.ink)
  b += pol6BArrow(190, 67, 214, 67, P.conn, 2.2)
  b += pol6BRrect(218, 44, 300, 46, 8, P.panel, P.struct, 2.2)
  b += pol6BTxt(368, 62, 'Article 32: move the Supreme Court', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(368, 78, 'the right to constitutional remedies', 10.5, P.tealInk)
  const panels: { ring: string; name: string; l1: string; l2: string; l3: string; tag: string }[] = [
    { ring: P.struct, name: 'habeas corpus', l1: 'produce the body,', l2: 'then let the court test', l3: 'the detention itself', tag: 'the freedom check' },
    { ring: P.struct, name: 'mandamus', l1: 'a written order: do', l2: 'the public duty your', l3: 'office owes', tag: 'the refusal check' },
    { ring: P.teal, name: 'prohibition', l1: 'halt a lower body', l2: 'before it finishes what', l3: 'it has no power to try', tag: 'the prevention check' },
    { ring: P.teal, name: 'certiorari', l1: 'quash the order a', l2: 'body made beyond', l3: 'its jurisdiction', tag: 'the correction check' },
    { ring: P.accent, name: 'quo warranto', l1: 'by what warrant is', l2: 'this public office', l3: 'occupied?', tag: 'the title check' },
  ]
  panels.forEach((p, i) => {
    const x = 16 + i * 158
    b += pol6BArrow(368, 92, x + 74, 128, P.mid, 2)
    b += pol6BRrect(x, 132, 148, 118, 8, P.white, p.ring, 2)
    b += pol6BBadge(x + 16, 132, String(i + 1), p.ring)
    b += pol6BTxt(x + 80, 158, p.name, 12, P.tealInk, 'middle', '700')
    b += pol6BTxt(x + 74, 180, p.l1, 10, P.ink)
    b += pol6BTxt(x + 74, 196, p.l2, 10, P.ink)
    b += pol6BTxt(x + 74, 212, p.l3, 10, P.ink)
    b += pol6BTxt(x + 74, 234, p.tag, 10, P.conn, 'middle', '700')
  })
  b += pol6BTxt(400, 272, 'the five writs of Article 32: produce, do, stop, quash, explain — the Latin names are verbs of control', 10.5, P.ink)
  b += pol6BTxt(400, 290, 'the high courts hold a parallel writ power over the same guarantees', 10.5, P.mid)
  return pol6BSvg(800, 302, aria, b)
}

// Figure 3 — the FR/DPSP balance scale with Article 37 as the bridge
const pol6BFig3 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The balance: Part III against Part IV, held even by Article 37', 13.5, P.ink, 'middle', '700')
  b += pol6BRrect(300, 40, 180, 40, 8, P.panel2, P.accent, 2)
  b += pol6BTxt(390, 57, 'Article 37: the bridge', 12, P.ink, 'middle', '700')
  b += pol6BTxt(390, 73, 'non-justiciable, yet fundamental', 10, P.mid)
  b += pol6BLine(390, 80, 390, 104, P.ink, 2)
  b += pol6BLine(150, 104, 630, 104, P.struct, 3)
  b += pol6BDot(390, 104, P.ink, 6)
  b += pol6BLine(150, 104, 150, 150, P.mid, 1.8)
  b += pol6BLine(630, 104, 630, 150, P.mid, 1.8)
  b += pol6BRrect(30, 150, 240, 118, 8, P.white, P.teal, 2.2)
  b += pol6BTxt(150, 172, 'Part III — the fundamental rights', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(150, 192, 'justiciable: the courts enforce', 10.5, P.ink)
  b += pol6BTxt(150, 208, 'them through Article 32;', 10.5, P.ink)
  b += pol6BTxt(150, 224, 'the five writs are the tools', 10.5, P.ink)
  b += pol6BTxt(150, 244, 'the guarantees you can litigate', 10.5, P.tealInk, 'middle', '700')
  b += pol6BRrect(510, 150, 240, 118, 8, P.white, P.mid, 2.2)
  b += pol6BTxt(630, 172, 'Part IV — the directive principles', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(630, 192, 'non-justiciable: no court enforces', 10.5, P.ink)
  b += pol6BTxt(630, 208, 'them, yet Article 37 keeps them', 10.5, P.ink)
  b += pol6BTxt(630, 224, 'fundamental in the governance', 10.5, P.ink)
  b += pol6BTxt(630, 244, 'the directions the state must weigh', 10.5, P.conn, 'middle', '700')
  b += pol6BRrect(170, 282, 440, 40, 8, P.panel, P.struct, 2)
  b += pol6BTxt(390, 300, 'the harmony doctrine', 12, P.ink, 'middle', '700')
  b += pol6BTxt(390, 314, 'the two parts are complementary: neither defeats the other', 10.5, P.mid)
  return pol6BSvg(780, 332, aria, b)
}

// Figure 4 — the Article 51A duties: growth from ten to eleven
const pol6BFig4 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The fundamental duties: the census grows from ten to eleven', 13.5, P.ink, 'middle', '700')
  b += pol6BTxt(390, 48, 'the 42nd Amendment, 1976, wrote the Swaran Singh Committee report into Part IVA, Article 51A', 11, P.ink)
  for (let i = 0; i < 10; i++) {
    const x = 60 + i * 42
    b += pol6BRrect(x, 70, 34, 34, 5, P.panel, P.teal, 1.8)
    b += pol6BTxt(x + 17, 92, String(i + 1), 12, P.ink, 'middle', '700')
  }
  b += pol6BTxt(496, 93, '+', 17, P.ink, 'middle', '700')
  b += pol6BRrect(514, 70, 34, 34, 5, P.panel2, P.accent, 2.4)
  b += pol6BTxt(531, 92, '11', 12, P.accent, 'middle', '700')
  b += pol6BTxt(531, 122, 'the 86th', 10, P.accent, 'middle', '700')
  b += pol6BTxt(531, 137, 'Amendment, 2002', 10, P.mid)
  b += pol6BTxt(390, 166, 'the eleventh duty: parents or guardians provide opportunities for education', 11, P.ink)
  b += pol6BTxt(390, 184, 'to their child or ward between the ages 6 to 14', 11, P.ink)
  b += pol6BRrect(60, 200, 660, 46, 8, P.panel, P.struct, 1.8)
  b += pol6BTxt(390, 220, 'the duties sit in Part IVA, Article 51A — one article, one part', 11, P.ink)
  b += pol6BTxt(390, 238, 'the census runs 10 + 1 = 11 duties', 12, P.tealInk, 'middle', '700')
  b += pol6BTxt(390, 272, 'inspired by the 1946 constitution of Japan; the Verma Committee, 1999, mapped the statutes that carry the duties', 10.5, P.mid)
  return pol6BSvg(780, 290, aria, b)
}

// Figure 5 — the conflict-arc timeline, 1951 to 1980
const pol6BFig5 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(440, 24, 'The conflict arc: the rights against the directives, 1951 to 1980', 13.5, P.ink, 'middle', '700')
  b += pol6BLine(70, 210, 790, 210, P.ink, 2.4)
  const X = (yr: number) => 70 + (yr - 1951) * (720 / 29)
  for (const yr of [1951, 1967, 1976, 1980]) {
    b += pol6BLine(X(yr), 206, X(yr), 214, P.mid, 1.6)
    b += pol6BTxt(X(yr), 230, String(yr), 10.5, P.mid)
  }
  // above stations: Champakam 1951; the 25th; the 42nd 1976
  b += pol6BDot(X(1951), 210, P.teal, 5)
  b += pol6BLine(X(1951), 205, X(1951), 168, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1951), 168, 130, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(130, 168, 130, 150, P.sep, 1.4, '3 3')
  b += pol6BRrect(30, 96, 200, 52, 8, P.white, P.teal, 2)
  b += pol6BTxt(130, 116, 'Champakam Dorairajan, 1951', 11, P.ink, 'middle', '700')
  b += pol6BTxt(130, 134, 'the rights prevail over the directives', 10, P.mid)
  const x25 = X(1971)
  b += pol6BDot(x25, 210, P.conn, 5)
  b += pol6BLine(x25, 205, x25, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(x25, 168, 480, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(480, 168, 480, 150, P.sep, 1.4, '3 3')
  b += pol6BRrect(380, 96, 200, 52, 8, P.panel, P.conn, 2)
  b += pol6BTxt(480, 116, 'the 25th Amendment', 11, P.ink, 'middle', '700')
  b += pol6BTxt(480, 134, 'inserts Article 31C for the directives', 10, P.mid)
  b += pol6BDot(X(1976), 210, P.accent, 5)
  b += pol6BLine(X(1976), 205, X(1976), 168, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1976), 168, 700, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(700, 168, 700, 150, P.sep, 1.4, '3 3')
  b += pol6BRrect(600, 96, 200, 52, 8, P.panel2, P.accent, 2)
  b += pol6BTxt(700, 116, 'the 42nd Amendment, 1976', 11, P.ink, 'middle', '700')
  b += pol6BTxt(700, 134, 'tries primacy: every directive first', 10, P.mid)
  // below stations: Golaknath 1967; Kesavananda; Minerva 1980
  b += pol6BDot(X(1967), 210, P.teal, 5)
  b += pol6BLine(X(1967), 215, X(1967), 240, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1967), 240, 350, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(350, 240, 350, 256, P.sep, 1.4, '3 3')
  b += pol6BRrect(250, 258, 200, 52, 8, P.white, P.teal, 2)
  b += pol6BTxt(350, 278, 'Golaknath, 1967', 11, P.ink, 'middle', '700')
  b += pol6BTxt(350, 296, 'parliament cannot amend the rights', 10, P.mid)
  const xKes = X(1973)
  b += pol6BDot(xKes, 210, P.conn, 5)
  b += pol6BLine(xKes, 215, xKes, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(xKes, 240, 600, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(600, 240, 600, 256, P.sep, 1.4, '3 3')
  b += pol6BRrect(496, 258, 208, 52, 8, P.white, P.conn, 2)
  b += pol6BTxt(600, 278, 'Kesavananda narrows Article 31C', 11, P.ink, 'middle', '700')
  b += pol6BTxt(600, 296, 'the article survives, the width shrinks', 10, P.mid)
  b += pol6BDot(X(1980), 210, P.struct, 6)
  b += pol6BLine(X(1980), 216, X(1980), 240, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1980), 240, 785, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(785, 240, 785, 256, P.sep, 1.4, '3 3')
  b += pol6BRrect(690, 258, 190, 52, 8, P.panel, P.struct, 2.4)
  b += pol6BTxt(785, 278, 'Minerva Mills, 1980', 11, P.ink, 'middle', '700')
  b += pol6BTxt(785, 296, 'strikes the primacy clause', 10, P.mid)
  b += pol6BTxt(450, 330, 'each round tightened the balance; Minerva ends the arc in complement, not conquest — the harmony doctrine', 10.5, P.ink)
  return pol6BSvg(900, 344, aria, b)
}

// Solution figure 1 — the 24-article span arithmetic of Part III
const pol6BSol1 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(380, 24, 'The span arithmetic of Part III, Articles 12-35', 13, P.ink, 'middle', '700')
  b += pol6BTxt(310, 116, 'Articles 12-35: both endpoint articles sit inside the count', 11, P.ink)
  b += pol6BLine(60, 150, 560, 150, P.ink, 2.4)
  const X = (a: number) => 60 + (a - 12) * (500 / 23)
  for (let a = 12; a <= 35; a++) b += pol6BLine(X(a), 146, X(a), 154, P.mid, 1.6)
  for (const a of [12, 14, 19, 23, 25, 29, 32, 35]) b += pol6BTxt(X(a), 172, String(a), 10.5, P.ink)
  b += pol6BLine(X(14), 138, X(18), 138, P.teal, 5)
  b += pol6BLine(X(19), 130, X(22), 130, P.struct, 5)
  b += pol6BLine(X(23), 138, X(24), 138, P.accent, 5)
  b += pol6BLine(X(25), 130, X(28), 130, P.teal, 5)
  b += pol6BLine(X(29), 138, X(30), 138, P.struct, 5)
  b += pol6BDot(X(32), 134, P.accent, 5)
  b += pol6BRrect(596, 70, 150, 92, 8, P.panel, P.struct, 2)
  b += pol6BTxt(671, 94, '(35 − 12) + 1', 12.5, P.ink, 'middle', '700')
  b += pol6BTxt(671, 116, '= 23 + 1', 12.5, P.ink)
  b += pol6BTxt(671, 142, '= 24 articles', 13, P.tealInk, 'middle', '700')
  b += pol6BTxt(380, 240, 'the inclusive-count rule: a run from a to b holds b − a + 1 items', 11, P.mid)
  return pol6BSvg(760, 258, aria, b)
}

// Solution figure 2 — the six-rights article sum chain
const pol6BSol2 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The six-rights article sum chain', 13, P.ink, 'middle', '700')
  const boxes: [string, number, string][] = [
    ['equality', 5, '14-18'],
    ['freedom', 4, '19-22'],
    ['exploitation', 2, '23-24'],
    ['religion', 4, '25-28'],
    ['cultural', 2, '29-30'],
    ['remedies', 1, '32'],
  ]
  boxes.forEach((bx, i) => {
    const x = 40 + i * 116
    if (i > 0) b += pol6BTxt(x - 14, 108, '+', 15, P.ink, 'middle', '700')
    b += pol6BRrect(x, 66, 88, 76, 8, i % 2 === 0 ? P.panel : P.panel2, P.teal, 1.8)
    b += pol6BTxt(x + 44, 88, bx[0], 10.5, P.ink, 'middle', '700')
    b += pol6BTxt(x + 44, 110, String(bx[1]), 17, P.ink, 'middle', '700')
    b += pol6BTxt(x + 44, 130, bx[2], 9.5, P.mid)
  })
  b += pol6BTxt(722, 108, '=', 15, P.ink, 'middle', '700')
  b += `<circle cx="${r6B(756)}" cy="${r6B(103)}" r="24" fill="${P.white}" stroke="${P.accent}" stroke-width="2.4"/>`
  b += pol6BTxt(756, 109, '18', 16, P.accent, 'middle', '700')
  b += pol6BRrect(40, 168, 700, 46, 8, P.panel, P.struct, 1.8)
  b += pol6BTxt(390, 188, 'the named rights hold 18 of the 24 articles of Part III', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(390, 205, 'the rest is scaffolding: the definitions at the door, the machinery at the far end', 10.5, P.mid)
  b += pol6BTxt(390, 244, '5 + 4 + 2 + 4 + 2 + 1 = 18 — the chain the sum keeps', 12, P.tealInk, 'middle', '700')
  return pol6BSvg(780, 258, aria, b)
}

// Solution figure 3 — the duties 10 + 1 census strip
const pol6BSol3 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(380, 24, 'The duties census strip: ten plus one', 13, P.ink, 'middle', '700')
  b += pol6BTxt(286, 48, 'the 42nd Amendment, 1976: ten duties', 11, P.ink)
  b += pol6BTxt(571, 48, 'the 86th, 2002', 10, P.accent, 'middle', '700')
  for (let i = 0; i < 10; i++) {
    const x = 60 + i * 46
    b += pol6BRrect(x, 60, 38, 38, 5, P.panel, P.teal, 1.8)
    b += pol6BTxt(x + 19, 84, String(i + 1), 12, P.ink, 'middle', '700')
  }
  b += pol6BTxt(534, 85, '+', 17, P.ink, 'middle', '700')
  b += pol6BRrect(552, 60, 38, 38, 5, P.panel2, P.accent, 2.4)
  b += pol6BTxt(571, 84, '11', 12, P.accent, 'middle', '700')
  b += pol6BTxt(380, 128, 'the eleventh duty: parents or guardians provide opportunities for education', 11, P.ink)
  b += pol6BTxt(380, 146, 'to their child or ward between the ages 6 to 14', 11, P.ink)
  b += pol6BRrect(60, 170, 640, 44, 8, P.panel, P.struct, 1.8)
  b += pol6BTxt(380, 190, 'Article 51A, Part IVA: the census runs 10 + 1 = 11 duties', 12, P.ink, 'middle', '700')
  b += pol6BTxt(380, 206, 'ten from the Swaran Singh Committee report, one added by the 86th Amendment', 10.5, P.mid)
  return pol6BSvg(760, 230, aria, b)
}

const pol6BBlocks: any[] = [
  { kind: 'heading', text: 'Three Registers: Rights, Duties and Directions' },
  { kind: 'para', text: 'Every modern constitution must answer three questions about the person who lives under it. What may the citizen never be denied? What does the citizen owe the community in return? And what should the state aim to become for both? The Indian constitution keeps the three answers in three separate registers, and the genius of the design is that the registers do not pretend to be the same kind of thing. Part III holds the fundamental rights across Articles 12-35, the guarantees a citizen can carry into a courtroom. Part IVA holds Article 51A, the fundamental duties, the obligations a citizen is expected to honour. Part IV holds the directive principles across Articles 36-51, the directions telling the state what to build once the machinery of government starts to move.' },
  { kind: 'para', text: 'The three registers differ in exactly the respect that examinations test and citizens feel: enforceability. The rights are justiciable — a breach can be argued, judged and remedied, because Article 32 opens the Supreme Court to enforce them. The duties and the directives are not justiciable — no court will compel a citizen to perform a duty or a government to deliver a directive, yet Article 37 insists the directives are fundamental in the governance of the country and it is the duty of the state to apply them in making laws. Justiciable, non-justiciable, and non-justiciable-but-fundamental: hold those three labels firmly and half of this lesson organises itself.' },
  { kind: 'callout', tone: 'definition', title: 'Three registers, one citizen', text: 'Fundamental rights (Part III, Articles 12-35): justiciable guarantees against the state, enforceable through Article 32. Fundamental duties (Part IVA, Article 51A): the civic obligations of every citizen, non-enforceable by court but standing beside the rights they balance. Directive principles (Part IV, Articles 36-51): non-justiciable directions to the state that Article 37 still calls fundamental in the governance of the country. The three parts were placed apart so that each could do its own work — one guards, one obliges, one aims.' },
  { kind: 'para', text: 'This lesson walks the three registers in the order the constitution itself prints them, then ends where they meet: the long dispute about which register outranks which. Along the way it keeps one small discipline the reader should copy — whenever an article range appears, count what the span holds. Part III is the practice case: its endpoints, its six named rights and its arithmetic are all derivable from the text, and the derivation below makes the counting automatic.' },

  { kind: 'heading', text: 'Part III: The Six Fundamental Rights and Their Ranges' },
  { kind: 'para', text: 'Part III spans Articles 12-35, and inside that span the constitution names six fundamental rights, each with its own rung of articles. The right to equality runs Articles 14-18. The right to freedom runs Articles 19-22. The right against exploitation runs Articles 23-24. The right to freedom of religion runs Articles 25-28. The cultural and educational rights of minorities run Articles 29-30. And the right to constitutional remedies stands alone at Article 32, the article that arms all the others. Learn the six ranges as a ladder and the rest of Part III becomes a map you can redraw from memory.' },
  { kind: 'para', text: 'What makes these rights fundamental is not their subject matter but their remedy. An ordinary legal right exists because a statute says so and dies when the statute is repealed; a fundamental right exists because the constitution says so, ranks above ordinary statute, and carries its own enforcement article. The word fundamental is therefore a jurisdictional claim: where an ordinary law or executive act breaches the guarantee, the courts may void the breach, and the citizen moves the Supreme Court directly under Article 32. The figure and the table below fix the six ranges; the equation beneath them makes the span arithmetic explicit.' },
  { kind: 'figure', caption: 'The six-rights ladder of Part III: each rung is a named right, its article range and its article count', svg: pol6BFig1({ aria: 'Ladder of the six fundamental rights with article ranges 14-18, 19-22, 23-24, 25-28, 29-30 and 32 and per-right article counts' }) },
  { kind: 'equation', latex: '\\text{Part III} = 35 - 12 + 1 = 24 \\text{ articles}', note: 'The inclusive count, endpoint to endpoint: both the opening and the closing article sit inside the span.' },
  { kind: 'table', caption: 'The six fundamental rights: article range, core guarantee and the one-line exam hook', head: ['The right', 'Articles', 'The core guarantee', 'The exam hook'], rows: [
    ['Right to equality', '14-18', 'equality before the law and equal protection; no discrimination; equal opportunity; untouchability and titles abolished', 'the range every answer opens with'],
    ['Right to freedom', '19-22', 'six freedoms under reasonable restrictions; the three protections of Article 20; life and personal liberty; arrest safeguards; education ages 6 to 14', 'the busiest range after the 86th'],
    ['Right against exploitation', '23-24', 'trafficking and forced labour banned; no child below 14 in hazardous work', 'two articles, two prohibitions'],
    ['Right to freedom of religion', '25-28', 'conscience and free profession, practice and propagation; managed religious affairs; no taxes for religion; no forced instruction', 'the secular working articles'],
    ['Cultural and educational rights', '29-30', 'sections keep language, script and culture; minorities establish and run institutions', 'the minority-protection pair'],
    ['Right to constitutional remedies', '32', 'the Supreme Court opens with the five writs', 'the heart and soul itself'],
  ] },
  { kind: 'para', text: 'Read the table as a defence manual rather than a list. Each row names a weapon the citizen holds, and the final row names the workshop where every weapon is forged: without Article 32 the other five rights would be promises with no court attached. That is why the remedies article gets its own section below, and why Ambedkar gave it a phrase this lesson will quote more than once.' },

  { kind: 'heading', text: 'The Equality Code: Articles 14 to 18' },
  { kind: 'para', text: 'Article 14 carries a double promise that students routinely compress into one. Equality before the law is the negative half: no person stands above or below the ordinary law, whatever rank, office or wealth the person holds. Equal protection of the laws is the positive half: likes must be treated alike, and the state may not pick favourites among people similarly situated. The two halves work together — the first forbids special privilege, the second forbids arbitrary classification — and together they make Article 14 the clause every other equality article leans on.' },
  { kind: 'para', text: 'Article 15 builds the next wall: the state shall not discriminate against any citizen on grounds only of religion, race, caste, sex or place of birth. Article 16 extends the same logic to public employment, guaranteeing equality of opportunity in matters of state jobs — the provision an ambitious, diverse republic needs if public office is to look like the public it serves. The pairing matters: 14 speaks to the law in general, 15 to the state against the citizen, 16 to the state as employer.' },
  { kind: 'para', text: 'Articles 17 and 18 then abolish what no republic should tolerate. Article 17 abolishes untouchability and forbids its practice in any form — a declaration so blunt that the constitution makes its enforcement a penal matter. Article 18 abolishes titles, the inherited decorations of rank that marked some subjects above others. The two provisions show the equality code doing something unusual: not merely requiring equal treatment going forward, but striking down two entire social institutions of the past.' },
  { kind: 'callout', tone: 'warn', title: 'Do not read Article 14 alone', text: 'The commonest examination error is to recite Article 14 and stop, as if equality were a single clause. The code runs Articles 14-18: 14 states the principle, 15 and 16 apply it against discrimination and in public employment, and 17 and 18 abolish untouchability and titles. A question that names any one of the five articles is really testing whether you can place it inside the code — and a question that asks which article abolished untouchability wants 17, not 14.' },

  { kind: 'heading', text: 'The Freedoms Code: Articles 19 to 22' },
  { kind: 'para', text: 'Article 19 is the working heart of the freedom rung: it lists six freedoms every citizen holds — speech and expression, assembly, association, movement, residence, and the freedom to practise any profession, occupation, trade or business. The list was originally seven, and the seventh is the lesson inside the history: the freedom to acquire, hold and dispose of property stood in the list until the 44th Amendment removed it, rehousing property where the framers\u2019 own experience suggested it belonged — as an ordinary legal right under Article 300A rather than a fundamental right. Each of the surviving six freedoms is immediately qualified by reasonable restrictions, the clause language that lets the state limit a freedom for public order, sovereignty, decency or the like, and examiners test the pairing again and again: the freedom and its restriction clause are one provision, not two.' },
  { kind: 'para', text: 'Article 20 arms the citizen against the criminal process itself, with three protections worth memorising as a set. The first bars conviction under ex post facto criminal law: no punishment except for a breach of law in force when the deed was done, and no penalty heavier than the one then prescribed. The second bars double jeopardy: no one prosecuted and punished twice for the same offence. The third bars compelling an accused to be a witness against himself. All three are protections of process rather than of outcome — they do not say what may be criminal, they say how the state may proceed, which is why even an emergency finds them hard to displace.' },
  { kind: 'para', text: 'Article 21 holds the shortest and strongest sentence in the rung: no person shall be deprived of life or personal liberty except according to procedure established by law, and the courts have made those few words carry the dignity of the whole Part III. Article 21A then adds the newest guarantee: free and compulsory education for children of the ages 6 to 14, inserted by the 86th Amendment in 2002 — the amendment this lesson meets twice more, once rewriting a directive and once adding a duty. Article 22 completes the rung with arrest safeguards: the arrested person must be told the grounds of arrest, must be produced before the nearest magistrate without avoidable delay, must be free to consult and be defended by a lawyer of choice, and cannot be held beyond the magistrate\u2019s authority.' },
  { kind: 'callout', tone: 'insight', title: 'One window, three doors', text: 'The education promise for children of ages 6 to 14 enters the constitution through three separate registers at once. As a right, it is Article 21A, added by the 86th Amendment in 2002. As a duty, it becomes the eleventh entry of Article 51A, obliging parents and guardians to provide opportunities for education. As a directive, it survives in the rewritten Article 45, which the same 86th recast to direct early-childhood care before the school window opens. The same idea, three registers: that is the whole architecture of this lesson in one example.' },

  { kind: 'heading', text: 'The Middle Rights: Exploitation, Religion and Culture' },
  { kind: 'para', text: 'The right against exploitation holds two articles and two prohibitions. Article 23 forbids traffic in human beings and forced labour — begar and other similar forms of unpaid, compelled work — in any form; the provision attacks the bondage that survived centuries of reform because it hid inside custom and debt. Article 24 then protects the young: no child below 14 years shall be employed to work in any factory or mine or engaged in other hazardous employment. Read together, the pair draws a line around the person: the adult may not be owned or compelled, and the child may not be spent in dangerous work at all.' },
  { kind: 'para', text: 'The freedom-of-religion rung, Articles 25-28, is where a republic of many faiths does its daily housekeeping. Article 25 grants freedom of conscience and the right freely to profess, practise and propagate religion, subject to public order, morality and health. Article 26 lets every religious denomination manage its own affairs in matters of religion. Article 27 forbids compelling any person to pay taxes whose proceeds are specifically appropriated to promote any particular religion. Article 28 regulates religious instruction in state institutions, barring it where the institution is wholly maintained by state funds. The four articles read as one design: belief stays free, institutions stay self-governing, the treasury stays neutral, and the classroom stays uncoerced.' },
  { kind: 'para', text: 'The cultural and educational pair, Articles 29-30, closes the middle of the rung. Article 29 protects the right of any section of citizens to conserve its distinct language, script or culture. Article 30 gives all minorities the right to establish and administer educational institutions of their choice, with the assurance that state aid cannot be withheld for exercising it. The pair matters to the examination most often through its framing: these are rights of groups — sections and minorities — which is what makes them unlike every individual guarantee that precedes them.' },

  { kind: 'heading', text: 'Article 32: The Remedies and the Five Writs' },
  { kind: 'para', text: 'The right to constitutional remedies, Article 32, is the article that makes the other five rights worth reciting. It guarantees the right to move the Supreme Court directly for the enforcement of fundamental rights, and it empowers the court to issue directions or writs for that enforcement. The power is itself a fundamental right, not a discretionary favour: where a guarantee is breached, the citizen does not petition for access to justice but claims it. During the drafting debates Ambedkar called the provision the heart and soul of the constitution, and the date on which he said it — 9 December 1948 — matters, because the phrase was offered while the text was still wet, as an argument about design rather than a tribute to a finished document.' },
  { kind: 'para', text: 'The enforcement runs on the five writs, and each writ is a different verb of control. Habeas corpus orders the body of a detained person produced so the court can test the detention itself. Mandamus commands a public authority to perform the duty its office owes. Prohibition halts a lower body before it finishes what it has no power to try. Certiorari quashes what such a body has already done beyond its jurisdiction. Quo warranto asks by what warrant a person occupies a public office. The figure below lays the five out as a flow from the citizen through Article 32; the list after it turns the same five into an examination walk.' },
  { kind: 'figure', caption: 'The five writs of Article 32 as a flow: the citizen moves the Supreme Court, and the court answers with produce, do, stop, quash or explain', svg: pol6BFig2({ aria: 'Flow from the citizen to the Supreme Court under Article 32 fanning into the five writs habeas corpus, mandamus, prohibition, certiorari and quo warranto' }) },
  { kind: 'callout', tone: 'historical', title: 'Ambedkar, 9 December 1948', text: 'Speaking in the Constituent Assembly on 9 December 1948, Ambedkar defended the remedies article against those who thought rights could stand without a door to the courts. If he was asked to name the most important article, he said, he would without hesitation call Article 32 the heart and soul of the constitution — the very soul and the very heart. The rhetoric was precise: the rights are the body, the remedy is the circulation, and an article that guarantees the remedy is guaranteeing the life of the rest.' },
  { kind: 'list', marker: 'roman', items: [
    'Ask which right is breached: the writ follows the right, not the mood of the complainant.',
    'For detention, move habeas corpus: the body must be produced and the detention tested.',
    'For refusal, move mandamus: the public duty the office owes must be performed.',
    'For a case running beyond jurisdiction, move prohibition before judgment and certiorari after it.',
    'For an office held without lawful title, move quo warranto.',
    'Then check the door: the writs are the tools, and Article 32 is the right to reach for them.',
  ] },
  { kind: 'para', text: 'Notice the timing that separates the writs, because examiners love the pair prohibition and certiorari. Prohibition acts before judgment: it stops a body mid-course while the excess of power is still happening. Certiorari acts after: it supervenes and quashes what has already been done. One prevents, the other corrects, and between them the two writs cover the whole life of an unlawful proceeding. The other three writs answer personal situations — detention, refusal, usurpation — which is why the five together read as a complete defence manual.' },

  { kind: 'heading', text: 'Property and the Emergency: The Rights at Their Edges' },
  { kind: 'para', text: 'Property tells the cleanest story of a right changing its constitutional address. The founding text made the freedom to acquire, hold and dispose of property one of the freedoms of Article 19 — the list was originally seven, as the freedoms section above records. The 44th Amendment of 1978 removed that freedom from the list and created Article 300A instead: no person shall be deprived of property save by authority of law. The guarantee survived but changed class — property is now a legal right, protected by the ordinary courts against the executive, but no longer a fundamental right carrying the five writs of Article 32. The demotion was deliberate: a state rebuilding land reform needed property protected, not weaponised against reform.' },
  { kind: 'para', text: 'The emergency chapters test the rights from the other side. Articles 358 and 359 govern what happens to enforcement when an Emergency is proclaimed: Article 358 suspends the enforcement of the Article 19 freedoms while the emergency lasts, and Article 359 lets enforcement of specified rights be suspended for the duration. The 44th Amendment drew a line under both: however grave the emergency, the protections of Articles 20 and 21 can never be suspended — the criminal-process safeguards and the life-and-liberty guarantee stand outside the suspension power altogether. The lesson of the design is exact: an emergency may throttle speech and assembly, but it may not jail without process or take life without law.' },
  { kind: 'callout', tone: 'warn', title: 'Suspension is not surrender', text: 'Two errors repeat in examination halls. First, that an Emergency suspends Part III altogether — it does not: Article 358 touches the Article 19 freedoms, Article 359 touches whatever the order names, and Articles 20 and 21 are immune whatever happens. Second, that suspension erases the rights — it suspends their enforcement, not their existence, and the 44th Amendment fixed the immune core precisely so the darkest chapter would not repeat. Quote the pair — Articles 20 and 21 — whenever an emergency question appears.' },

  { kind: 'heading', text: 'Part IVA: The Fundamental Duties, Article 51A' },
  { kind: 'para', text: 'The duties are the constitution\u2019s youngest register, and they arrived in one article. The 42nd Amendment of 1976 wrote the report of the Swaran Singh Committee into the text as Part IVA, with Article 51A listing ten duties for every citizen — to respect the constitution and its ideals, to cherish the freedom struggle\u2019s ideals, to protect the sovereignty and integrity of the country, to defend it, to build harmony beyond religious and sectional difference, to value the composite culture, to protect the environment, to develop scientific temper, to safeguard public property and abjure violence, and to strive for excellence. None of the ten is enforceable by court; the register obliges without coercing, which is exactly the design decision the Swaran Singh Committee made when it chose a new part rather than an addition to Part III.' },
  { kind: 'para', text: 'The census then grew by exactly one. The 86th Amendment of 2002 appended the eleventh duty: parents or guardians shall provide opportunities for education to their child or ward between the ages 6 to 14 — the duty that mirrors the new Article 21A on the rights side. Behind the register stand two footnotes examiners collect. The inspiration for a duties chapter came from the 1946 constitution of Japan, which had shown that a rights charter could carry obligations in the same breath. And the Verma Committee of 1999 did the mapping exercise that made the duties usable: it traced which existing statutes already carry each duty into enforceable law, from the untouchability statute to the child-labour prohibition, so that a non-justiciable register still has a justiciable shadow.' },
  { kind: 'figure', caption: 'The duties census: ten squares from the 42nd Amendment of 1976, one accent square from the 86th of 2002', svg: pol6BFig4({ aria: 'Ten duty squares plus an eleventh accent square showing the census growth from ten to eleven duties' }) },
  { kind: 'example', title: 'The duties census by the numbers', steps: [
    'Take the founding register: the 42nd Amendment, 1976, adds Part IVA and Article 51A with ten duties from the Swaran Singh Committee report.',
    'Now, take the growth: the 86th Amendment, 2002, appends the eleventh duty — education provided at home for the school window, ages 6 to 14.',
    'Check the census arithmetic: 10 + 1 = 11 duties in one article of one part.',
    'Hence the register grew by exactly one, and the growth carried a school-age obligation into Part IVA — the duties census is the shortest arithmetic in the constitution.',
  ], answer: 'ten duties from the 42nd Amendment of 1976; the eleventh from the 86th of 2002; 10 + 1 = 11 in Article 51A' },
  { kind: 'callout', tone: 'historical', title: 'From Tokyo, by way of a committee', text: 'The route of the duties is worth one sentence of memory: a 1946 constitution in Japan showed the instrument; the Swaran Singh Committee recommended it for India; the 42nd Amendment of 1976 enacted the recommendation as Part IVA; and the Verma Committee of 1999 mapped the statutes that give each duty its enforceable shadow. Four stations, one register — and the eleventh duty in 2002 closed the loop by tying the register back to the rights side through the same school window, ages 6 to 14.' },
  { kind: 'para', text: 'Why does a non-enforceable register deserve a part of its own? Because constitutions do two jobs at once: they restrain the state and they form the citizen. The rights restrain; the duties form. A charter of rights without a charter of duties would teach that citizenship is a list of claims; the framers who resisted the duties in the founding years feared the opposite — that a duties chapter would become an excuse for the state to demand before it delivered. The compromise that emerged is the honest one: the duties stand in their own part, short, non-justiciable, and read by every court as the background against which the rights are balanced.' },

  { kind: 'heading', text: 'Part IV: The Directive Principles and Article 37' },
  { kind: 'para', text: 'Part IV runs from Article 36 to Article 51 and carries 16 articles of directions to the state: goals for policy rather than claims for the courtroom. Article 37 is the hinge, and it does two things in one breath that no other article manages. It declares that the provisions of Part IV shall not be enforceable by any court — the non-justiciable half. And it declares in the same article that the directives are nevertheless fundamental in the governance of the country and it shall be the duty of the state to apply these principles in making laws — the fundamental half. Two clauses, one article: no court compels, yet the constitution still ranks the compulsion-worthy.' },
  { kind: 'para', text: 'The instrument itself is a borrowing: the sister republic of Ireland had written the device first, and the drafters adapted it for a state that expected to spend decades on welfare construction. Read the two halves of Article 37 against each other and the design stops looking timid. A directive that the courts could order into force would transfer the whole welfare budget to the benches, and a directive with no constitutional weight at all would leave the state free to drift. What Article 37 builds instead is a standing obligation with a political forum: every ministry that drafts a law must ask what the directives require of it, every opposition can test a bill against them, and every voter can ask a government what became of the promises that Part IV renews each year. The balance figure below shows the two pans the article holds level.' },
  { kind: 'figure', caption: 'The balance: justiciable rights on one pan, non-justiciable directives on the other, Article 37 holding the beam', svg: pol6BFig3({ aria: 'Balance scale with Part III rights and Part IV directives on the pans and Article 37 as the pivot' }) },
  { kind: 'para', text: 'One cluster of the directives carries the Gandhian signature, because each names a concrete social object the freedom movement had organised around. Article 39 directs the state to secure adequate means of livelihood for all. Article 40 directs the organisation of village panchayats. Article 43 directs a living wage and decent conditions of work. Article 46 directs the educational and economic interests of the weaker sections, with protection from social injustice. Article 47 directs the raising of the level of nutrition and the standard of living. And Article 48 directs the prohibition of the slaughter of cows and calves and other milch and draught cattle. Six directives, six objects — work, village, wage, section, food, cattle — and the cluster shows the movement\u2019s economics written into the constitution as aims rather than commands.' },
  { kind: 'para', text: 'The register also records its own amendments, and three stations cover the story. The 42nd Amendment was again the great contributor, inserting Article 39A on equal justice and free legal aid, Article 43A on the participation of workers in the management of undertakings, and Article 48A on the protection of the environment — each a whole new policy frontier written into Part IV. The 97th Amendment of 2011 added Article 43B, directing the promotion of cooperative societies. And the 86th Amendment of 2002 rewrote Article 45, retiring the old schooling directive for the school-age window and directing instead early-childhood care and education for the years before that window opens — the directive that now backs Article 21A at the door.' },
  { kind: 'para', text: 'One directive generates more heat than the rest combined. Article 44 directs the state to endeavour to secure for the citizens a uniform civil code — one law of personal status across communities for marriage, inheritance and the family. It sits in Part IV precisely because the question is political rather than judicial: a court cannot be asked to deliver the code, but no government can ignore the demand indefinitely. The placement is the constitutional compromise, and the debate it continues — uniformity against pluralism, reform against consent — is the standing proof that a non-justiciable article can still set the terms of national argument.' },
  { kind: 'callout', tone: 'insight', title: 'The bridge reads both ways', text: 'Article 37 is usually taught as a one-way valve — weight without force. Read it the other way and it becomes the most stabilising clause in the constitution: because the directives are fundamental, courts interpreting the rights may take their light from Part IV; because they are non-justiciable, legislatures may experiment toward them without a veto hanging over each experiment. The bridge between Part III and Part IV carries traffic in both directions — the directives illuminate the rights, and the rights discipline how the directives are pursued.' },

  { kind: 'heading', text: 'The Conflict Arc: From Champakam Dorairajan to Minerva Mills' },
  { kind: 'para', text: 'If the three registers were always harmonious, this lesson would end at Article 37. They were not, and the dispute between the first and the fourth register is the longest-running argument in Indian constitutional law. The opening round came in Champakam Dorairajan in 1951: the court held that a directive could not override a fundamental right — in case of conflict, the rights prevail, and the classification the state had built on a directive fell. Parliament answered with the constitution\u2019s very first amendment, amending the rights themselves to protect the policy. The lesson of the round was structural: as long as the courts enforced the rights literally, the directives would always lose, and every welfare measure would live under a constitutional cloud.' },
  { kind: 'para', text: 'The rounds then tightened. In Golaknath in 1967 the court barred parliament from amending the fundamental rights at all — a wall around Part III. The 25th Amendment answered by inserting Article 31C, shielding laws carrying the directive principles of social policy from challenge on rights grounds. Kesavananda Bharati let Article 31C survive but cut its width to a sliver — the article remained, the shield narrowed. The 42nd Amendment then made the maximal claim: it widened Article 31C to give every directive primacy over fundamental rights. And in Minerva Mills in 1980 the court struck the primacy clause down and, in the same breath, stated the doctrine this lesson ends with: the fundamental rights and the directive principles are complementary, neither intended to defeat the other, and the balance between them is itself part of the constitution\u2019s basic structure.' },
  { kind: 'figure', caption: 'The conflict arc, 1951 to 1980: rights prevail, amendment barred, Article 31C inserted and narrowed, primacy attempted, the clause struck and the harmony doctrine affirmed', svg: pol6BFig5({ aria: 'Timeline from 1951 to 1980 with stations at Champakam Dorairajan, Golaknath, the 25th Amendment, Kesavananda, the 42nd Amendment and Minerva Mills' }) },
  { kind: 'callout', tone: 'theorem', title: 'The harmony doctrine, stated once', text: 'The theorem of Minerva Mills: Part III and Part IV are complementary and not opposed — the rights secure the freedom in which welfare is pursued, the directives name the welfare toward which freedom is used, and neither part may be given primacy over the other. A constitution that let directives override rights would risk liberty; one that let rights block every directive would freeze the state. The balance is the holding, and the court made the balance itself beyond the amending power.' },
  { kind: 'derivation', title: 'Deriving the Part III span from Articles 12-35', statement: 'The rights part opens at Article 12 and closes at Article 35. Derive how many articles the span holds, counted the way constitutions count: inclusively.', steps: [
    { label: 'State the rule', explanation: 'Take the inclusive-count convention: a run from a to b contains both endpoint items, so the count is (b − a) + 1.' },
    { label: 'Subtract the endpoints', explanation: 'Now, take the gap first: 35 − 12 = 23, the number of steps between the opening and the closing article.' },
    { label: 'Close the span', explanation: 'Check the rule\u2019s point: (35 − 12) + 1 = 24 — the closing article joins the count, so 24 articles carry Part III.' },
    { label: 'Reconcile with the rights', explanation: 'So the six named rights hold 5 + 4 + 2 + 4 + 2 + 1 = 18 of them, and the remaining scaffolding — the definitions at the door and the machinery at the far end — fills the span out.' },
  ], result: '24 articles in the span, of which the six named rights hold 18.' },
  { kind: 'example', title: 'The writ chooser in action', steps: [
    'Take the fact pattern: a worker is detained without being told why, and the office holding the worker refuses to say on what authority it acts.',
    'Now, sort the wrongs: detention without grounds is a liberty question; refusal to explain authority is a usurpation question.',
    'Check the writs against the wrongs: habeas corpus orders the body produced and the detention tested; quo warranto demands the warrant by which the office acts.',
    'Apply the door: both writs move in the Supreme Court under Article 32, because the wrongs touch the liberty and safeguards the rights register protects.',
    'Hence the chooser\u2019s shape: name the right first, match the verb — produce, do, stop, quash, explain — and the writ selects itself.',
  ], answer: 'habeas corpus against the detention, quo warranto against the office, both through Article 32' },
  { kind: 'para', text: 'What does the arc teach beyond the case names? Three things. First, that constitutional conflict is worked out in amendments as often as in judgments — the first amendment, the 25th and the 42nd are as much characters as the courts. Second, that maximal claims lose: primacy for either register was refused, and what survived was the balance. Third, that the harmony doctrine is not a slogan but an operative rule — courts now read Part III and Part IV together, letting each illuminate the other, which is precisely the two-way bridge Article 37 built.' },

  { kind: 'heading', text: 'The Lesson in One Walk' },
  { kind: 'para', text: 'Walk the whole lesson in one breath. Part III spans Articles 12-35 and holds six fundamental rights: equality Articles 14-18, freedom Articles 19-22, against exploitation Articles 23-24, religion Articles 25-28, cultural and educational Articles 29-30, and constitutional remedies at Article 32 — the heart and soul, whose five writs are habeas corpus, mandamus, prohibition, certiorari and quo warranto. Property left the freedom list for Article 300A by the 44th Amendment of 1978, and the same amendment made Articles 20 and 21 immune to emergency suspension under Articles 358 and 359. Part IVA holds Article 51A, the fundamental duties: ten from the Swaran Singh Committee by the 42nd Amendment of 1976, an eleventh on education ages 6 to 14 by the 86th of 2002, the register inspired by the 1946 constitution of Japan and mapped to statute by the Verma Committee of 1999. Part IV spans Articles 36-51, 16 articles of directives that Article 37 keeps non-justiciable yet fundamental in the governance of the country, with the Gandhian cluster at Articles 39, 40, 43, 46, 47 and 48, the uniform civil code at Article 44, and the additions of 39A, 43A, 48A, 43B and the rewritten 45. And the conflict arc from Champakam Dorairajan in 1951 to Minerva Mills in 1980 ends in the harmony doctrine: complement, not conquest.' },
  { kind: 'para', text: 'Examine the lesson the way examiners do. The objective papers want the ladder — ranges, writs, duties census — recited fast and without drift, and the equation and formula cards below are built for exactly that recall. The written papers want the register logic: which guarantee is justiciable and why, what Article 37\u2019s two halves do, where the uniform civil code sits and why it sits there. The essay papers want the arc — Champakam, Golaknath, Article 31C, Kesavananda, the primacy attempt, Minerva — told as a design argument about balance rather than a list of cases. One caution runs under all three: quote only the numbers the text pins, and let the ranges, not the anecdotes, carry the precision.' },
  { kind: 'terms', items: [
    { term: 'Fundamental rights', def: 'The justiciable guarantees of Part III, Articles 12-35, enforceable by the courts through Article 32.' },
    { term: 'Directive principles', def: 'The directions to the state in Part IV, Articles 36-51 — non-justiciable, yet fundamental in the governance of the country under Article 37.' },
    { term: 'Fundamental duties', def: 'The civic obligations of Part IVA, Article 51A: ten duties from the 42nd Amendment of 1976, an eleventh from the 86th of 2002.' },
    { term: 'Writ', def: 'A court\u2019s written command; Article 32 makes five available — habeas corpus, mandamus, prohibition, certiorari and quo warranto.' },
    { term: 'Reasonable restrictions', def: 'The clause logic of Article 19, by which each freedom carries its own lawful limits for public order, sovereignty, decency and the like.' },
    { term: 'Article 300A', def: 'The legal right to property created by the 44th Amendment of 1978, after the property freedom left Article 19.' },
    { term: 'Uniform civil code', def: 'The Article 44 directive that the state shall endeavour to secure one law of personal status for all citizens.' },
    { term: 'Harmony doctrine', def: 'The Minerva Mills settlement of 1980: the fundamental rights and the directive principles are complementary, and neither defeats the other.' },
    { term: 'Non-justiciable', def: 'Beyond court enforcement — the standing condition of the duties and the directives, and the reason Article 37 must carry their weight.' },
  ] },
  { kind: 'formula', name: 'The inclusive span rule', latex: 'N = b - a + 1', note: 'From a to b inclusive: Part III runs (35 − 12) + 1 = 24 articles; Part IV runs Articles 36-51 and holds 16 articles.' },
  { kind: 'formula', name: 'The six-rights article sum', latex: '5 + 4 + 2 + 4 + 2 + 1 = 18', note: 'The named rights hold 18 of the 24 articles of Part III; the rest is definitions and machinery.' },
  { kind: 'formula', name: 'The duties census', latex: 'D = 10 + 1 = 11', note: 'Ten duties from the 42nd Amendment of 1976; the eleventh from the 86th of 2002, on education at ages 6 to 14.' },
  { kind: 'callout', tone: 'exam', title: 'Where this appears in examinations', text: 'Objective papers (UPSC prelims, CUET political science, state services) run the ladder on repeat: six rights with ranges, five writs by verb, the duties census 10 + 1 = 11, the amendment lattice 42nd-44th-86th-97th. UPSC GS2 essay work wants the register logic and the conflict arc told as a design argument, with Article 37 and Minerva Mills as the anchor pair. Law entrances test the writ chooser on fact patterns — prohibition against certiorari is the classic trap. In every format, the discipline is the same: ranges exact, register labels exact, and no claim about primacy that Minerva did not make.' },
  { kind: 'quiz', title: 'Quiz: rights, duties and directions in five questions', items: [
    { q: 'Which listing of the six fundamental rights and their article ranges is correct?', options: [
      'Equality 14-18; freedom 19-22; against exploitation 23-24; religion 25-28; cultural and educational 29-30; constitutional remedies 32',
      'Equality 12-35; freedom 14-18; against exploitation 19-22; religion 23-24; cultural and educational 25-28; constitutional remedies 29-30',
      'Equality 14-18; freedom 19-22; against exploitation 25-28; religion 23-24; cultural and educational 32; constitutional remedies 29-30',
      'Equality 19-22; freedom 14-18; against exploitation 23-24; religion 25-28; cultural and educational 29-30; constitutional remedies 32',
      'Equality 14-18; freedom 19-22; against exploitation 23-24; religion 29-30; cultural and educational 25-28; constitutional remedies 32',
    ], answer: 0, explain: 'Option (0) is the ladder exactly as Part III prints it. Option (1) recites the whole span Articles 12-35 as if equality owned it and shuffles the rest; option (2) swaps exploitation with religion and strands remedies at 29-30; option (3) swaps equality with freedom; option (4) swaps the religion and cultural ranges. Only (0) keeps every right on its own rung.' },
    { q: 'A public official refuses to perform a duty that the law has clearly imposed on the office. Which writ fits the wrong?', options: [
      'habeas corpus, to test whether the official is lawfully detained',
      'prohibition, to halt the official mid-act',
      'mandamus, to command the public duty to be performed',
      'certiorari, to quash the official\u2019s past orders',
      'quo warranto, to ask by what title the office is held',
    ], answer: 2, explain: 'Mandamus is the command writ: it orders a public authority to do the duty the law makes it do, and refusal is precisely its target. Option (0) answers detention, which nobody alleges here; option (1) halts proceedings beyond jurisdiction before they finish; option (3) quashes an order already made; option (4) challenges the title to an office nobody disputes. The fit is (2) because the failure is a duty undone.' },
    { q: 'The fundamental duties entered the constitution how?', options: [
      'as Part III at commencement, enforceable like the rights',
      'as Part IV directives, non-justiciable from the beginning',
      'as Part IVA by the 86th Amendment, eleven duties at once',
      'as Part IVA added by the 42nd Amendment on the Swaran Singh Committee\u2019s advice, ten duties first',
      'as Article 300A, converted from a right by the 44th Amendment',
    ], answer: 3, explain: 'The duties are the constitution\u2019s youngest register: the 42nd Amendment, 1976, created Part IVA on the Swaran Singh Committee\u2019s report with ten duties, and the eleventh came later by the 86th. Option (0) confuses duties with rights; option (1) confuses them with the directives of Part IV; option (2) reverses the amendment order and inflates the first census; option (4) belongs to property, not duties. Hence (3).' },
    { q: 'Which sentence states Article 37\u2019s double character correctly?', options: [
      'the directives are non-justiciable, yet fundamental in the governance of the country, and the state must apply them in making laws',
      'the directives are enforceable through Article 32 like the rights',
      'the directives are mere pieties with no constitutional status at all',
      'the directives override the fundamental rights whenever they conflict',
      'the directives bind the courts alone, not the legislature or the executive',
    ], answer: 0, explain: 'Article 37 does two things in one breath: it bars courts from enforcing the directives and still calls them fundamental in governance, with a duty on the state to apply them in law-making. Option (1) erases the bar; option (2) erases the weight; option (3) is the primacy claim Minerva Mills struck down; option (4) invents an audience the article never names. The double character is exactly (0).' },
    { q: 'Which sequence traces the rights-versus-directives conflict arc in the right order?', options: [
      'Minerva Mills struck the primacy clause first, then the 42nd inserted Article 31C, then Golaknath barred amendment',
      'Golaknath put the directives first, Minerva put the rights first, the 42nd balanced them',
      'Champakam Dorairajan put the directives first; Golaknath reversed it; Minerva inserted Article 31C',
      'the 42nd inserted Article 31C; Champakam narrowed it; Kesavananda restored primacy',
      'Champakam put the rights first; the 25th Amendment inserted Article 31C; Kesavananda narrowed it; the 42nd tried primacy; Minerva struck the primacy clause and affirmed the harmony doctrine',
    ], answer: 4, explain: 'The arc opens with rights prevailing in Champakam Dorairajan, 1951, and closes with balance in Minerva Mills, 1980. Option (0) reverses the whole order; option (1) misassigns both verdicts and invents a 42nd balance; option (2) flips the Champakam result and credits Article 31C to the wrong station; option (3) scrambles authorship and outcome alike. Only (4) keeps every station in sequence.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on rights, duties and directives', sets: [
    { level: 'L1', questions: [
      { q: 'Name the three Parts of the constitution this lesson visits, and give the article span of each.', solution: [
        'Split the question by register: the rights register, the duties register and the directions register.',
        'Take the rights register first: Part III spans Articles 12-35 and holds the six fundamental rights.',
        'Now, the duties register: Part IVA holds Article 51A, the single article of the fundamental duties.',
        'Check the directions register: Part IV spans Articles 36-51 and carries the directive principles.',
        'Hence the map reads Part III Articles 12-35, Part IVA Article 51A, Part IV Articles 36-51.',
      ], answer: 'Part III Articles 12-35; Part IVA Article 51A; Part IV Articles 36-51' },
      { q: 'List the five writs of Article 32 and say in one line what each orders.', solution: [
        'State the workshop first: Article 32 opens the Supreme Court to a citizen whose fundamental right is breached.',
        'Take the writs one at a time: habeas corpus orders the detained body produced so the court can test the detention itself.',
        'Now, the order-side writs: mandamus commands a public duty to be performed, and prohibition halts a lower body before it finishes what it has no power to try.',
        'Check the remaining pair: certiorari quashes an order made without jurisdiction, and quo warranto asks by what authority a public office is occupied.',
        'Hence the five writs run habeas corpus, mandamus, prohibition, certiorari and quo warranto — produce, do, stop, quash, explain.',
      ], answer: 'habeas corpus, mandamus, prohibition, certiorari, quo warranto' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute how many articles Part III holds from Articles 12-35.', solution: [
        'State the rule: a span counted inclusively from a to b holds (b − a) + 1 items, because both endpoint items sit inside.',
        'Take the gap first: 35 − 12 = 23, the number of steps between the first and the last article.',
        'Now, close the span: (35 − 12) + 1 = 24 — the closing article joins the count.',
        'Hence Part III holds 24 articles, and the six named rights occupy 18 of them.',
      ], answer: '24 articles in the span of Part III',
        figures: [{ caption: 'The span arithmetic of Part III: the inclusive count from 12 to 35', svg: pol6BSol1({ aria: 'Number line of articles 12 to 35 with the computation 35 minus 12 plus 1 equals 24 articles' }) }] },
      { q: 'State the three protections of Article 20 and name the abuse each blocks.', solution: [
        'Split the article by abuse: the three protections answer retroactive law, repeat prosecution and forced confession.',
        'Take the first: no conviction under ex post facto criminal law — no punishment for a deed that was innocent when done, and no heavier penalty than the one then prescribed.',
        'Now, the second: no double jeopardy — the state may not prosecute and punish a person twice for the same offence.',
        'Check the third: no compelled self-incrimination — an accused cannot be made a witness against himself.',
        'Hence Article 20 protects process rather than outcome: it fixes how the state may proceed even against the guilty.',
      ], answer: 'no ex post facto conviction; no double jeopardy; no compelled self-incrimination' },
      { q: 'Recount the fundamental duties census from 1976 to 2002.', solution: [
        'State the start: the 42nd Amendment, 1976, wrote the Swaran Singh Committee report into Part IVA as Article 51A, with ten duties.',
        'Now, the addition: the 86th Amendment, 2002, appended the eleventh duty — parents or guardians provide opportunities for education to their child or ward between the ages 6 to 14.',
        'Check the census arithmetic: 10 + 1 = 11 duties in one article of one part.',
        'Hence the register grew by exactly one, and the growth carried a school-age obligation into the constitution.',
      ], answer: 'ten duties from the 42nd Amendment of 1976; the eleventh from the 86th of 2002; 11 in all',
        figures: [{ caption: 'The duties census strip: the ten squares of 1976 and the eleventh square of 2002', svg: pol6BSol3({ aria: 'Strip of ten duty squares plus an eleventh accent square showing 10 plus 1 equals 11 duties' }) }] },
    ] },
    { level: 'L3', questions: [
      { q: 'Add the articles the six named rights occupy and reconcile the total with the Part III span.', solution: [
        'Split the span into rungs and count each: equality holds 5 articles from Articles 14-18, freedom holds 4 from Articles 19-22, exploitation holds 2 from Articles 23-24.',
        'Now, the remaining rungs: religion holds 4 from Articles 25-28, the cultural and educational pair holds 2 from Articles 29-30, and remedies is the single Article 32.',
        'Check the chain: 5 + 4 + 2 + 4 + 2 + 1 = 18 articles under the six named rights.',
        'Reconcile with the span: Part III holds 24 articles, so the named rights leave the scaffolding — the definitions at the door and the machinery at the far end.',
        'Hence the sum is 18 within a span of 24, and the difference is the constitution\u2019s framing, not a shortfall.',
      ], answer: '5 + 4 + 2 + 4 + 2 + 1 = 18 of the 24 articles of Part III',
        figures: [{ caption: 'The six-rights sum chain: five, four, two, four, two and one article per right, totalling 18', svg: pol6BSol2({ aria: 'Six boxes with article counts 5, 4, 2, 4, 2 and 1 chained by plus signs to a sum of 18' }) }] },
      { q: 'Exam-style (CUET): Match each directive of the Gandhian cluster to its article: livelihood, village panchayats, living wage, weaker sections, nutrition, cow protection.', solution: [
        'Sort the cluster by its subject: each Gandhian directive names a concrete social object the freedom movement organised around.',
        'Take the first pairs: livelihood belongs to Article 39, village panchayats to Article 40, and the living wage to Article 43.',
        'Now, the remaining pairs: weaker sections to Article 46, nutrition and the standard of living to Article 47, cow protection to Article 48.',
        'Check the logic of the sort: the object comes first in each directive — work, village, wage, section, food, cattle — and the article follows the object.',
        'Hence the mapping runs Article 39 livelihood, Article 40 panchayats, Article 43 living wage, Article 46 weaker sections, Article 47 nutrition, Article 48 cow protection.',
      ], answer: 'Article 39 livelihood; Article 40 village panchayats; Article 43 living wage; Article 46 weaker sections; Article 47 nutrition; Article 48 cow protection' },
      { q: 'Reconstruct the arrest safeguards of Article 22 that protect a person taken into custody.', solution: [
        'Split the protection into what must be told, what must happen and what must be available.',
        'Take the telling: the arrested person must be informed of the grounds of arrest as soon as may be.',
        'Now, the happening: the person must be produced before the nearest magistrate without avoidable delay and cannot be detained beyond the magistrate\u2019s authority.',
        'Check the availability: consultation with, and defence by, a legal practitioner of choice must be permitted.',
        'Hence Article 22 guards the first hours of custody — the stage at which liberty is most easily lost.',
      ], answer: 'grounds told; produced before the nearest magistrate without avoidable delay; counsel of choice; no detention beyond the magistrate\u2019s authority' },
    ] },
    { level: 'L4', questions: [
      { q: 'Exam-style (UPSC GS2): The directive principles are "fundamental in the governance of the country" yet no court can enforce them. Discuss with reference to Article 37.', solution: [
        'State the paradox plainly: Article 37 gives the directives constitutional weight without judicial teeth.',
        'Take the weight: fundamental in governance makes the directives a standing test of state policy — a government that ignores them must answer politically.',
        'Now, the limit: non-justiciability means no court can order a directive into force, so the citizen cannot sue the state into building what a directive asks.',
        'Check both halves together: the rights pan of the balance can be litigated, the directives pan cannot, yet the same Article 37 bridge holds the state to account in the political arena.',
        'Hence the correct reading is complement, not hierarchy: the directives steer where the rights do not reach, and the courts police the rights, not the directives.',
      ], answer: 'Article 37 makes the directives fundamental in governance and a duty of the state, while keeping them non-justiciable — political force without judicial force' },
      { q: 'Exam-style (CUET): Place each amendment with what it did: the 42nd and the duties, the 86th and the eleventh duty, the 44th and property.', solution: [
        'Sort the three amendments by register: duties, duties again, and property.',
        'Take the first: the 42nd Amendment, 1976, created Part IVA and Article 51A with ten duties from the Swaran Singh Committee report.',
        'Now, the second: the 86th Amendment, 2002, added the eleventh duty on education between the ages 6 to 14 — and inserted Article 21A on the rights side.',
        'Check the third: the 44th Amendment, 1978, removed property from the freedoms of Article 19 and rehoused it as a legal right in Article 300A.',
        'Hence 1976 builds the duties, 2002 extends them, and 1978 demotes property — three amendments, three registers.',
      ], answer: '42nd of 1976: ten duties; 86th of 2002: the eleventh duty and Article 21A; 44th of 1978: property to Article 300A' },
      { q: 'Exam-style (UPSC GS2): Trace the conflict arc between the fundamental rights and the directive principles from Champakam Dorairajan to Minerva Mills, and state the doctrine at which it ends.', solution: [
        'Place the start: Champakam Dorairajan, 1951, put the rights first — a directive could not override a fundamental right.',
        'Now, the counter-move: Golaknath, 1967, barred parliament from amending the rights, and the 25th Amendment answered by inserting Article 31C to shield laws carrying the directives.',
        'Check the narrowing: Kesavananda let Article 31C survive but cut its width, and the 42nd Amendment tried primacy for every directive — a claim too wide to stand.',
        'Take the end: Minerva Mills, 1980, struck the primacy clause and affirmed the harmony doctrine — the rights and the directives are complementary, neither defeating the other.',
        'Hence the arc runs rights-first, amendment barred, shield inserted, shield narrowed, primacy attempted, balance affirmed.',
      ], answer: 'Champakam 1951 rights-first; Golaknath 1967; Article 31C by the 25th; Kesavananda narrowed it; the 42nd tried primacy; Minerva 1980 struck the clause and affirmed the harmony doctrine' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate the placement of the uniform civil code as a directive under Article 44 rather than a right under Part III.', solution: [
        'Split the evaluation into what the placement buys and what it costs.',
        'Take the purchase: placing the uniform civil code in Part IV lets the state pursue legal uniformity by persuasion and legislation, without a court ordering any community\u2019s personal law to change overnight.',
        'Now, the cost: non-justiciability means no citizen can sue for the code\u2019s arrival, so Article 44 waits on legislative will — Article 37\u2019s political force is the only force it has.',
        'Check the counterfactual: as a fundamental right the code would be litigable at once, but it would convert every personal-law dispute into a constitutional confrontation.',
        'Hence the placement is a deliberate price: Article 44 keeps the goal alive and the transition political.',
      ], answer: 'Article 44 in Part IV keeps the code a goal the state must move toward politically, not a claim a court can enforce today' },
      { q: 'Exam-style (CUET): Defend Ambedkar\u2019s description of Article 32 as the heart and soul of the constitution, using the five writs as your evidence.', solution: [
        'State the claim: a right without a remedy is a promise, so the enforcement article is the constitution\u2019s beating organ.',
        'Take the evidence writ by writ: habeas corpus makes liberty testable, mandamus makes refusal answerable, and prohibition with certiorari keeps subordinate bodies inside their powers.',
        'Now, the fifth: quo warranto keeps public office from being occupied without title — the writs police the state, not only the citizen\u2019s enemies.',
        'Check the date: Ambedkar said it on 9 December 1948, while the drafting was live, so the phrase was a design argument rather than a retrospective flourish.',
        'Hence the five writs are the mechanism and Article 32 is the door; without the door the rest of Part III is decoration.',
      ], answer: 'the five writs make every other right enforceable, which is why Article 32 is the heart and soul' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a one-glance revision card for this lesson: the six rights with ranges, the six freedoms, the three protections, the five writs and the duties census.', solution: [
        'Set the card in five rows, one fact family per row.',
        'Take row one: the six rights with ranges — equality Articles 14-18, freedom Articles 19-22, exploitation Articles 23-24, religion Articles 25-28, cultural and educational Articles 29-30, remedies Article 32.',
        'Now, rows two and three: the six freedoms of Article 19 under reasonable restrictions, and the three protections of Article 20 — no ex post facto conviction, no double jeopardy, no compelled self-incrimination.',
        'Check rows four and five: the five writs of Article 32 — habeas corpus, mandamus, prohibition, certiorari, quo warranto — and the duties census 10 + 1 = 11 under Article 51A.',
        'Hence the card carries the lesson\u2019s whole skeleton in five rows, and each row can be rebuilt from the one above it.',
      ], answer: 'six ranges, six freedoms, three protections, five writs, 10 + 1 = 11 duties' },
      { q: 'Reconstruct the harmony doctrine as a theorem: state it, derive it from Article 37 and Minerva Mills, and defend it against a rights-first reading.', solution: [
        'State the theorem: the fundamental rights and the directive principles are complementary — together they form the standard the courts and legislatures must both honour, and neither part is meant to defeat the other.',
        'Derive the first half from Article 37: non-justiciable yet fundamental in the governance of the country means the directives carry constitutional weight that courts must respect when reading the rights.',
        'Now, derive the second half from the case law: Minerva Mills, 1980, struck the primacy clause that would have made every directive override the rights, and affirmed the balance as the design.',
        'Defend against the rights-first reading: Champakam Dorairajan, 1951, did hold that a directive cannot override a right, but supremacy for the rights is not the converse — a state ignoring every directive would starve the very liberties it claims to protect.',
        'Hence the doctrine survives because both halves fail alone: rights without directions protect only the present, directions without rights promise only the future, and the constitution wants both.',
      ], answer: 'the harmony doctrine: the rights and the directives are complementary, and neither defeats the other' },
    ] },
  ] },
]

export const lessonPol602: Lesson = {
  id: 'pol-rights-duties-directives',
  number: '6.2',
  title: 'Rights, Duties and the Directive Principles',
  concepts: [
    'Part III the fundamental rights',
    'the six rights and their articles',
    'the writs of Article 32',
    'Part IVA the fundamental duties',
    'Part IV the directive principles',
    'Article 44 the uniform civil code',
    'the harmony doctrine',
  ],
  objectives: [
    'Recite the six fundamental rights with their article ranges and the guarantee each carries.',
    'Run the five writs of Article 32 to fact patterns and say why Ambedkar called the article the heart and soul.',
    'Track property out of the freedom list to Article 300A and the emergency exceptions of Articles 358 and 359.',
    'Recount the fundamental duties census: the 42nd Amendment ten, the 86th Amendment eleventh, the 1946 inspiration and the 1999 map.',
    'Sort the directive clusters, hold Article 37\u2019s double character, and place the uniform civil code debate.',
    'Reconstruct the conflict arc from Champakam Dorairajan to Minerva Mills and state the harmony doctrine.',
  ],
  prerequisites: ['pol-rights-and-citizenship', 'pol-constitution-making-features'],
  sources: ['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: pol6BBlocks,
}

/* ==================================================================
 * seat C — lesson 6.3 'The Basic Structure Earned'
 * POLITICAL SCIENCE ch.6 'The Indian Constitution'
 * (EXAM-GAP LANE RUN 48, RELAUNCH — part-only contract: this seat
 * authors ONLY this lesson part; the orchestrator builds the verify
 * engine. The first launch of seat C died empty; the relaunch is
 * smaller by design and staged in tranches.)
 *
 * The pin register: docs/research/pol-ch06-wip/pin_check_pol601.py.
 * Prerequisites are the two parallel-authored lessons, ids fixed:
 * pol-constitutions-rule-of-law and pol-rights-duties-directives.
 * This seat's quiz key is [0,4,1,1,2] — library-pinned, DO NOT change.
 * Sources: the run-48 ground file, the Laxmikanth scan and the Indian
 * Kanoon verdict texts (source keys on the lesson).
 * STUDY-NEVER-REPRODUCE: every figure, example, quiz item and exercise
 * below is OUR OWN.
 *
 * PINNED NUMBERS (each appears exactly; no other precise counts or
 * dates are introduced — qualitative references carry the rest):
 * the ten-case chain (Shankari Prasad 1951; Sajjan Singh 1965;
 * Golaknath 1967, 11 judges 6-5; Kesavananda Bharati 1973, 13 judges
 * 7-6, 24 April 1973; Indira Nehru Gandhi v. Raj Narain 1975; Minerva
 * Mills 1980, 31 July 1980, sections 4 and 55 struck; Waman Rao 1981,
 * the 24 April 1973 cut-off; S.R. Bommai 1994, 9 judges; IR Coelho
 * 2007, 9 judges; NJAC 2015, 16 October 2015, struck 4-1); the
 * Parliament response chain (24th 1971, 25th 1971-72, 26th 1971,
 * 42nd 1976, Minerva's strike 1980); Maneka Gandhi 1978; and the
 * fifteen named basic features.
 *
 * Palette: warm vivid only — structure #16a34a, primary ink #166534,
 * mid #65a30d, teal strokes #0d9488, teal ink #0f766e, connectors
 * #d97706, accent #ea580c, refusal #dc2626, panels #fef3c7/#ffedd5,
 * separators #fcd34d, faint #5eead4, white #ffffff. No blue, no indigo,
 * no violet, no retired muted set. Every SVG text element carries the
 * white halo; strokes stay at 1.2px or heavier; minus is U+2212 in SVG
 * text; no caret, no raw dollar signs, no LaTeX inside SVG.
 * ================================================================== */

const c6C = { struct: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', conn: '#d97706', accent: '#ea580c', red: '#dc2626', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff' }
const f6C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6C = (n: number) => Math.round(n * 100) / 100

const pol6CTxt = (x: number, y: number, s: string, size = 12.5, color: string = c6C.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6C(x)}" y="${r6C(y)}" font-family="${f6C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol6CLine = (x1: number, y1: number, x2: number, y2: number, color: string = c6C.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6C(x1)}" y1="${r6C(y1)}" x2="${r6C(x2)}" y2="${r6C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol6CDot = (x: number, y: number, color: string = c6C.ink, r = 4) =>
  `<circle cx="${r6C(x)}" cy="${r6C(y)}" r="${r}" fill="${color}"/>`

const pol6CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c6C.white, stroke: string = c6C.ink, sw = 1.8) =>
  `<rect x="${r6C(x)}" y="${r6C(y)}" width="${r6C(w)}" height="${r6C(h)}" rx="${r6C(rad)}" ry="${r6C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6CRect = (x: number, y: number, w: number, h: number, fill: string = c6C.white, stroke: string = c6C.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r6C(x)}" y="${r6C(y)}" width="${r6C(w)}" height="${r6C(h)}" rx="${r6C(rad)}" ry="${r6C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6C.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol6CLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6C(x2)},${r6C(y2)} ${r6C(bx + px)},${r6C(by + py)} ${r6C(bx - px)},${r6C(by - py)}" fill="${color}"/>`
}

const pol6CBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r6C(x)}" cy="${r6C(y)}" r="9.5" fill="${c6C.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol6CTxt(x, y + 4, n, 11, c6C.ink, 'middle', '700')

const pol6CSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the ten-case chain on one spine, 1951 to 2015
const pol6CFig1 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 26, 'The basic-structure arc: the ten-case chain, 1951 to 2015', 13.5, P.ink, 'middle', '700')
  b += pol6CLine(40, 180, 760, 180, P.ink, 2.4)
  const nodes: { yr: string, name: string, extra?: string, above: boolean, ring: string, big?: boolean }[] = [
    { yr: '1951', name: 'Shankari Prasad', above: true, ring: P.conn },
    { yr: '1965', name: 'Sajjan Singh', above: false, ring: P.conn },
    { yr: '1967', name: 'Golaknath', above: true, ring: P.conn },
    { yr: '1973', name: 'Kesavananda Bharati', extra: 'decided 24 April 1973', above: false, ring: P.accent, big: true },
    { yr: '1975', name: 'Indira Nehru Gandhi', extra: 'v. Raj Narain', above: true, ring: P.conn },
    { yr: '1980', name: 'Minerva Mills', above: false, ring: P.teal },
    { yr: '1981', name: 'Waman Rao', above: true, ring: P.teal },
    { yr: '1994', name: 'S.R. Bommai', above: false, ring: P.teal },
    { yr: '2007', name: 'IR Coelho', above: true, ring: P.teal },
    { yr: '2015', name: 'NJAC verdict', above: false, ring: P.teal },
  ]
  nodes.forEach((n, i) => {
    const x = 55 + i * 76
    b += pol6CDot(x, 180, n.ring, n.big ? 6.5 : 4.5)
    if (n.above) {
      const nameYs = n.extra ? [96, 112, 126] : [110, 126]
      b += pol6CLine(x, 134, x, 175, P.sep, 1.4)
      if (n.extra) {
        b += pol6CTxt(x, nameYs[0], n.yr, 11.5, n.ring, 'middle', '700')
        b += pol6CTxt(x, nameYs[1], n.name, 10.5, P.ink)
        b += pol6CTxt(x, nameYs[2], n.extra, 10, P.mid)
      } else {
        b += pol6CTxt(x, nameYs[0], n.yr, 11.5, n.ring, 'middle', '700')
        b += pol6CTxt(x, nameYs[1], n.name, 10.5, P.ink)
      }
    } else {
      b += pol6CLine(x, 185, x, 232, P.sep, 1.4)
      b += pol6CTxt(x, 246, n.yr, 11.5, n.ring, 'middle', '700')
      b += pol6CTxt(x, 262, n.name, 10.5, P.ink)
      if (n.extra) b += pol6CTxt(x, 278, n.extra, 10, P.mid)
    }
  })
  b += pol6CRrect(60, 292, 680, 26, 6, P.panel, P.struct, 1.6)
  b += pol6CTxt(400, 310, 'off the chain but on the arc: Maneka Gandhi 1978 widened Article 21 to the fair-just-reasonable reading', 11, P.ink, 'middle', '600')
  return pol6CSvg(800, 330, aria, b)
}

// Figure 2 — the Kesavananda bench: thirteen judges, the 7-6 line
const pol6CFig2 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 26, 'Kesavananda Bharati: thirteen judges and the 7-6 line', 13.5, P.ink, 'middle', '700')
  b += pol6CTxt(400, 46, 'decided 24 April 1973 — the largest bench the Supreme Court has ever empanelled', 10.5, P.mid)
  b += pol6CTxt(287, 88, 'the majority: seven — the basic structure bounds the amending power', 10.5, P.struct, 'middle', '700')
  b += pol6CTxt(663, 88, 'the minority: six — the amending power without limit', 10.5, P.accent, 'middle', '700')
  for (let i = 0; i < 13; i++) {
    const x = 100 + i * 50
    const ring = i < 7 ? P.struct : P.accent
    const fill = i < 7 ? P.panel : P.panel2
    b += `<circle cx="${r6C(x)}" cy="140" r="17" fill="${fill}" stroke="${ring}" stroke-width="2.2"/>`
    b += pol6CTxt(x, 145, String(i + 1), 10.5, P.ink, 'middle', '600')
  }
  b += pol6CLine(475, 104, 475, 176, P.mid, 1.6, '4 4')
  b += pol6CLine(100, 180, 350, 180, P.struct, 2)
  b += pol6CLine(100, 174, 100, 186, P.struct, 2)
  b += pol6CLine(350, 174, 350, 186, P.struct, 2)
  b += pol6CTxt(225, 202, '7', 13, P.struct, 'middle', '700')
  b += pol6CLine(450, 180, 700, 180, P.accent, 2)
  b += pol6CLine(450, 174, 450, 186, P.accent, 2)
  b += pol6CLine(700, 174, 700, 186, P.accent, 2)
  b += pol6CTxt(575, 202, '6', 13, P.accent, 'middle', '700')
  b += pol6CRrect(60, 226, 680, 54, 8, P.panel, P.struct, 1.8)
  b += pol6CTxt(400, 246, 'the margin is one vote: a single appointment could have moved the line', 11.5, P.ink, 'middle', '700')
  b += pol6CTxt(400, 264, 'and the line held: the basic structure has stood under every bench since', 10.5, P.mid)
  b += pol6CTxt(400, 296, 'upheld: the Twenty-fourth Amendment\u2019s restored amending power — bounded by the structure it serves', 10.5, P.tealInk, 'middle', '600')
  return pol6CSvg(800, 310, aria, b)
}

// Figure 3 — the amendment pendulum, Parliament against the Court, 1967 to 1980
const pol6CFig3 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 24, 'The amendment pendulum: Parliament pushes, the Court answers, 1967 to 1980', 13, P.ink, 'middle', '700')
  b += `<circle cx="400" cy="56" r="14" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/>`
  b += pol6CTxt(400, 61, '368', 11, P.ink, 'middle', '700')
  b += pol6CTxt(400, 84, 'Article 368, the pivot the whole swing hangs on', 10.5, P.mid)
  b += pol6CTxt(139, 108, 'the Court answers', 10.5, P.teal, 'middle', '700')
  b += pol6CTxt(661, 108, 'Parliament pushes', 10.5, P.conn, 'middle', '700')
  const box = (x: number, y: number, head: string, headColor: string, lines: string[]) => {
    let s = pol6CRrect(x, y, 218, 58, 7, P.white, headColor, 2)
    s += pol6CTxt(x + 109, y + 18, head, 10.5, headColor, 'middle', '700')
    lines.forEach((t, i) => { s += pol6CTxt(x + 109, y + 32 + i * 13, t, 9.5, P.ink) })
    return s
  }
  b += box(30, 120, 'Golaknath 1967', P.teal, ['amendments are law under Article 13;', 'the fundamental rights beyond abridgement'])
  b += box(552, 120, 'the 24th, 25th and 26th (1971-72)', P.conn, ['the amending power restored; Article 31C', 'inserted; the privy purses ended'])
  b += box(30, 206, 'Kesavananda 1973', P.teal, ['amend, but do not destroy:', 'the basic structure is born'])
  b += box(552, 206, 'the Forty-second (1976)', P.conn, ['Article 368(4) and (5): no limitation, no', 'court may question an amendment'])
  b += box(291, 288, 'Minerva 1980', P.accent, ['sections 4 and 55 struck; the limited', 'amending power and the balance are basic'])
  b += pol6CArrow(250, 150, 546, 150, P.conn, 2)
  b += pol6CArrow(546, 178, 254, 224, P.teal, 2)
  b += pol6CArrow(250, 238, 546, 238, P.conn, 2)
  b += pol6CArrow(546, 254, 516, 306, P.teal, 2)
  b += pol6CTxt(400, 354, 'the pendulum rests: the amending power is wide, and it stays bounded', 10.5, P.mid, 'middle', '600')
  return pol6CSvg(800, 360, aria, b)
}

// Figure 4 — the fifteen basic features as a census grid in three families
const pol6CFig4 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 24, 'The basic-feature census: fifteen named elements', 13.5, P.ink, 'middle', '700')
  b += pol6CTxt(400, 42, 'the study map this lesson works with — judicial, cumulative, not a schedule in the text', 10.5, P.mid)
  const items: { n: string, l1: string, l2?: string, fam: string }[] = [
    { n: '1', l1: 'supremacy of the', l2: 'Constitution', fam: P.struct },
    { n: '2', l1: 'sovereign', l2: 'democratic republic', fam: P.accent },
    { n: '3', l1: 'secularism', fam: P.accent },
    { n: '4', l1: 'separation', l2: 'of powers', fam: P.struct },
    { n: '5', l1: 'federalism', fam: P.struct },
    { n: '6', l1: 'unity and', l2: 'integrity', fam: P.struct },
    { n: '7', l1: 'welfare state', fam: P.accent },
    { n: '8', l1: 'judicial review', fam: P.teal },
    { n: '9', l1: 'the FR/DPSP', l2: 'harmony', fam: P.accent },
    { n: '10', l1: 'free and fair', l2: 'elections', fam: P.accent },
    { n: '11', l1: 'independence of', l2: 'the judiciary', fam: P.teal },
    { n: '12', l1: 'rule of law', fam: P.teal },
    { n: '13', l1: 'the parliamentary', l2: 'system', fam: P.struct },
    { n: '14', l1: 'limited', l2: 'amending power', fam: P.teal },
    { n: '15', l1: 'effective access', l2: 'to justice', fam: P.teal },
  ]
  items.forEach((it, i) => {
    const col = i % 5
    const row = Math.floor(i / 5)
    const x = 36 + col * 146
    const y = 60 + row * 86
    b += pol6CRrect(x, y, 136, 70, 8, P.white, it.fam, 1.8)
    b += pol6CBadge(x + 18, y + 18, it.n, it.fam)
    if (it.l2) {
      b += pol6CTxt(x + 72, y + 32, it.l1, 10, P.ink, 'middle', '600')
      b += pol6CTxt(x + 72, y + 48, it.l2, 10, P.ink, 'middle', '600')
    } else {
      b += pol6CTxt(x + 72, y + 40, it.l1, 10, P.ink, 'middle', '600')
    }
  })
  b += `<circle cx="74" cy="326" r="7" fill="${P.white}" stroke="${P.struct}" stroke-width="2"/>`
  b += pol6CTxt(88, 330, 'the frame the text builds', 10.5, P.ink, 'start', '600')
  b += `<circle cx="320" cy="326" r="7" fill="${P.white}" stroke="${P.teal}" stroke-width="2"/>`
  b += pol6CTxt(334, 330, 'the guards the courts run', 10.5, P.ink, 'start', '600')
  b += `<circle cx="580" cy="326" r="7" fill="${P.white}" stroke="${P.accent}" stroke-width="2"/>`
  b += pol6CTxt(594, 330, 'the promises the polity keeps', 10.5, P.ink, 'start', '600')
  b += pol6CTxt(400, 356, 'no article numbers them: the census is the Court\u2019s own accumulation — open at the edges, patrolled always', 10.5, P.mid, 'middle', '600')
  return pol6CSvg(800, 370, aria, b)
}

// Figure 5 — the Waman Rao cut-off on a calendar ruler
const pol6CFig5 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 24, 'The Waman Rao cut-off: the calendar ruler at 24 April 1973', 13.5, P.ink, 'middle', '700')
  b += pol6CRect(60, 64, 680, 96, P.white, P.sep, 1.2)
  b += pol6CRect(60, 64, 240, 96, P.panel, P.panel, 0, 0)
  b += pol6CTxt(180, 88, 'before 24 April 1973', 11, P.ink, 'middle', '700')
  b += pol6CTxt(180, 106, 'Ninth Schedule entries: sheltered', 10, P.mid)
  b += pol6CTxt(520, 88, 'after the cut-off', 11, P.ink, 'middle', '700')
  b += pol6CTxt(520, 106, 'entries: open to basic-structure review', 10, P.mid)
  b += pol6CLine(60, 200, 740, 200, P.ink, 2.4)
  const ticks: { yr: string, x: number, label: string, side: string, tier: number }[] = [
    { yr: '1951', x: 80, label: 'Shankari Prasad 1951', side: 'above', tier: 1 },
    { yr: '1967', x: 240, label: 'Golaknath 1967', side: 'below', tier: 1 },
    { yr: '1973', x: 300, label: 'Kesavananda 1973', side: 'above', tier: 1 },
    { yr: '1980', x: 370, label: 'Minerva 1980', side: 'above', tier: 2 },
    { yr: '1981', x: 380, label: 'Waman Rao 1981', side: 'below', tier: 1 },
    { yr: '1994', x: 630, label: 'S.R. Bommai 1994', side: 'above', tier: 2 },
    { yr: '2007', x: 640, label: 'IR Coelho 2007', side: 'below', tier: 2 },
    { yr: '2015', x: 730, label: 'NJAC 2015', side: 'above', tier: 1 },
  ]
  ticks.forEach((t) => {
    b += pol6CLine(t.x, 192, t.x, 208, P.ink, 1.6)
    const y = t.side === 'above' ? (t.tier === 1 ? 178 : 164) : (t.tier === 1 ? 222 : 238)
    const anchor = t.x >= 700 ? 'end' : (t.x <= 90 ? 'start' : 'middle')
    b += pol6CTxt(t.x, y, t.label, 10, P.tealInk, anchor, '600')
  })
  b += pol6CLine(300, 150, 300, 240, P.accent, 3)
  b += pol6CRrect(245, 252, 110, 26, 6, P.panel2, P.accent, 2)
  b += pol6CTxt(300, 270, '24 April 1973', 11, P.accent, 'middle', '700')
  b += pol6CRrect(60, 284, 680, 26, 6, P.panel, P.struct, 1.6)
  b += pol6CTxt(400, 302, 'the entry date decides the door: Waman Rao fixed the cut-off; IR Coelho made the audit real', 10.5, P.ink, 'middle', '600')
  return pol6CSvg(800, 320, aria, b)
}

// Solution figure 1 — the 6-5 and 7-6 split arithmetic side by side
const pol6CSol1 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(390, 24, 'The bench arithmetic: eleven judges split 6 \u2212 5, thirteen split 7 \u2212 6', 13, P.ink, 'middle', '700')
  b += pol6CTxt(60, 56, 'Golaknath 1967', 11, P.ink, 'start', '700')
  for (let i = 0; i < 11; i++) {
    const x = 80 + i * 26
    const ring = i < 6 ? P.teal : P.accent
    const fill = i < 6 ? P.panel : P.panel2
    b += `<circle cx="${r6C(x)}" cy="76" r="10" fill="${fill}" stroke="${ring}" stroke-width="2"/>`
  }
  b += pol6CTxt(390, 81, '11 = 6 + 5', 12, P.tealInk, 'start', '700')
  b += pol6CTxt(60, 140, 'Kesavananda 1973', 11, P.ink, 'start', '700')
  for (let i = 0; i < 13; i++) {
    const x = 80 + i * 26
    const ring = i < 7 ? P.struct : P.accent
    const fill = i < 7 ? P.panel : P.panel2
    b += `<circle cx="${r6C(x)}" cy="160" r="10" fill="${fill}" stroke="${ring}" stroke-width="2"/>`
  }
  b += pol6CTxt(430, 165, '13 = 7 + 6', 12, P.struct, 'start', '700')
  b += pol6CLine(80, 178, 210, 178, P.struct, 2)
  b += pol6CLine(80, 172, 80, 184, P.struct, 2)
  b += pol6CLine(210, 172, 210, 184, P.struct, 2)
  b += pol6CTxt(145, 198, 'the seven', 10, P.struct, 'middle', '700')
  b += pol6CLine(262, 178, 400, 178, P.accent, 2)
  b += pol6CLine(262, 172, 262, 184, P.accent, 2)
  b += pol6CLine(400, 172, 400, 184, P.accent, 2)
  b += pol6CTxt(331, 198, 'the six', 10, P.accent, 'middle', '700')
  b += pol6CRrect(60, 214, 660, 40, 8, P.panel, P.struct, 1.6)
  b += pol6CTxt(390, 232, 'both margins are a single vote: the rights bar of 1967 fell by one appointment,', 10.5, P.ink)
  b += pol6CTxt(390, 246, 'and the basic-structure limit of 1973 was carried by one \u2014 on the largest bench ever empanelled', 10.5, P.ink)
  return pol6CSvg(780, 270, aria, b)
}

// Solution figure 2 — the Forty-second writes, Minerva strikes
const pol6CSol2 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(390, 24, 'The Forty-second writes no limitation; Minerva strikes both clauses', 13, P.ink, 'middle', '700')
  b += pol6CRrect(40, 60, 330, 130, 8, P.panel, P.conn, 2)
  b += pol6CTxt(205, 82, 'the Forty-second Amendment, 1976', 11, P.conn, 'middle', '700')
  b += pol6CTxt(205, 102, 'section 4: Article 31C widened \u2014 any law', 9.5, P.ink)
  b += pol6CTxt(205, 116, 'implementing any directive, beyond', 9.5, P.ink)
  b += pol6CTxt(205, 130, 'Articles 14 and 19', 9.5, P.ink)
  b += pol6CTxt(205, 150, 'section 55: Article 368(4) and (5) \u2014 no', 9.5, P.ink)
  b += pol6CTxt(205, 164, 'amendment questioned in any court, no', 9.5, P.ink)
  b += pol6CTxt(205, 178, 'limitation on the constituent power', 9.5, P.ink)
  b += pol6CArrow(374, 125, 420, 125, P.conn, 2.4)
  b += pol6CLine(378, 92, 406, 110, P.red, 2.4)
  b += pol6CLine(378, 110, 406, 92, P.red, 2.4)
  b += pol6CRrect(430, 60, 310, 130, 8, P.white, P.red, 2.2)
  b += pol6CTxt(585, 82, 'Minerva Mills \u2014 31 July 1980', 11, P.red, 'middle', '700')
  b += pol6CTxt(585, 102, 'both sections struck as destructive', 9.5, P.ink)
  b += pol6CTxt(585, 116, 'of the basic structure', 9.5, P.ink)
  b += pol6CTxt(585, 138, 'what stands: the limited amending power,', 9.5, P.ink)
  b += pol6CTxt(585, 152, 'judicial review, the FR and DPSP harmony', 9.5, P.ink)
  b += pol6CTxt(585, 166, 'what fell: no court, no limitation', 9.5, P.ink)
  b += pol6CRrect(40, 214, 700, 60, 8, P.panel, P.struct, 1.6)
  b += pol6CTxt(390, 236, 'the shield and the gag were one move: an amendment that forbids its own audit', 10.5, P.ink, 'middle', '700')
  b += pol6CTxt(390, 254, 'falls with the structure it denies \u2014 the doctrine reads deeds, not titles', 10.5, P.mid)
  return pol6CSvg(780, 290, aria, b)
}

// Solution figure 3 — the cut-off ruler: what the entry date decides
const pol6CSol3 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(380, 24, 'The cut-off ruler: what the entry date decides', 13, P.ink, 'middle', '700')
  b += pol6CRect(60, 56, 640, 84, P.white, P.sep, 1.2)
  b += pol6CRect(60, 56, 320, 84, P.panel, P.panel, 0, 0)
  b += pol6CTxt(220, 82, 'entries before 24 April 1973', 11, P.ink, 'middle', '700')
  b += pol6CTxt(220, 100, 'sheltered by Waman Rao', 10, P.mid)
  b += pol6CTxt(540, 82, 'entries after the cut-off', 11, P.ink, 'middle', '700')
  b += pol6CTxt(540, 100, 'open to review under IR Coelho', 10, P.mid)
  b += pol6CLine(60, 170, 700, 170, P.ink, 2.4)
  for (const x of [150, 230, 300]) b += pol6CDot(x, 170, P.teal, 5)
  for (const x of [480, 560, 640]) b += `<circle cx="${r6C(x)}" cy="170" r="5" fill="${P.white}" stroke="${P.accent}" stroke-width="2.2"/>`
  b += pol6CLine(380, 140, 380, 198, P.accent, 3)
  b += pol6CRrect(325, 206, 110, 22, 5, P.panel2, P.accent, 2)
  b += pol6CTxt(380, 221, '24 April 1973', 10.5, P.accent, 'middle', '700')
  b += pol6CTxt(380, 248, 'the law\u2019s own date, not its subject, chooses its door', 10.5, P.tealInk, 'middle', '600')
  return pol6CSvg(760, 260, aria, b)
}

const pol6CBlocks: any[] = [
  { kind: 'heading', text: 'A Constitution That Refuses to Be Unmade' },
  { kind: 'para', text: 'Every constitution can be changed; what separates constitutional democracies is who decides where change must stop. The Indian constitution gave Parliament an explicit amending power in Article 368, and in the constitution’s first two decades that power read as though it had no ceiling short of the text itself. Then, across two decades of litigation and one Emergency\u2019s aftermath, the Supreme Court and Parliament fought a running duel over a single question: does the power to amend include the power to unmake? The answer the Court gave in 1973 — that Parliament may amend the constitution but may not destroy its basic structure — became the most consequential judicial invention in the republic\u2019s history, and every amendment passed since has lived under it.' },
  { kind: 'para', text: 'This lesson follows that duel case by case, because the doctrine was not announced in the abstract; it was quarried out of real amendments with real political stakes. Land reform pushed the First Amendment into existence and produced Shankari Prasad. A property dispute brought by the head of a Kerala monastery produced Kesavananda Bharati, the largest bench the Supreme Court has ever empanelled. An internal Emergency produced Minerva Mills, which completed the structure Golaknath and Kesavananda had only sketched. Read in order, the ten decisions of this lesson form a single argument, and the argument has a shape a reader should be able to reproduce from memory.' },
  { kind: 'para', text: 'Keep one distinction pinned from the start: the difference between the constituent power and ordinary legislative power. A legislature makes law under the constitution; a constituent body makes the constitution itself. Article 368 lends Parliament a measured piece of the constituent power — the power to amend — and the entire doctrine of this lesson is a judicial ruling about what that borrowed power does not include. Where an earlier lesson studied how the rule of law disciplines ordinary law, this one studies how the constitution disciplines the very power that would rewrite the constitution.' },
  { kind: 'callout', tone: 'insight', title: 'Why the basic structure matters beyond this chapter', text: 'The doctrine is the hinge between the two lessons that precede this one. The rights lesson (6.2) catalogued the promises; the basic structure is the mechanism that stops the promiser from quietly taking the promises back. If an examination asks what keeps the Indian amending power constitutional in spirit and not merely in form, the answer is not a clause of the text — it is this doctrine: judge-found, amendment-tested, and still expanding. Hold the doctrine and half of Indian constitutional politics organises itself.' },
  { kind: 'para', text: 'A word on method before the chain begins. This lesson pins a small set of numbers — the bench sizes, the dates, the sections — and treats everything else qualitatively, because precision elsewhere invites false confidence. When you revise, revise the pinned numbers cold and the reasoning warmly: know that Golaknath was eleven judges split 6-5, that Kesavananda was thirteen split 7-6 on 24 April 1973, that Minerva struck sections 4 and 55 on 31 July 1980 — and then be able to explain each in a paragraph of ordinary English. That combination of exact anchors and fluent reasoning is what every format of examination rewards.' },
  { kind: 'heading', text: 'The Amending Power Meets Its First Tests, 1951 to 1967' },
  { kind: 'para', text: 'Article 368 sets out the procedure for amendment: a bill passed by a special majority in each House of Parliament and, where the federal fabric is touched, ratification by the states. What the article does not say is equally important: it names no subject matter that Parliament may not touch. That silence is the whole drama. If the amending power reaches everything, then any majority that clears the procedure can repeal a right or abolish a court; if it reaches less than everything, someone must say where the line sits — and the text does not say who. The first three cases of this chain are the fight over who says.' },
  { kind: 'para', text: 'The first test came almost at once. The First Amendment of 1951 curtailed aspects of the right to property and, to protect land-reform laws from judicial scrutiny, added Article 31B and the Ninth Schedule — a list of laws that Article 31B shields from challenge on fundamental-rights grounds even if they violate those rights. In Shankari Prasad (1951) the Supreme Court upheld the device, and it did so by reading the word law in Article 13 narrowly: the constitutional bar on laws inconsistent with the fundamental rights, the Court held, does not reach constitutional amendments, because an amendment is an exercise of constituent power, not ordinary lawmaking. The phrase that matters for the years that follow is exactly that: law in Article 13 excludes amendments.' },
  { kind: 'para', text: 'Sajjan Singh (1965) reaffirmed the Shankari Prasad reading when an amendment widening the Ninth Schedule\u2019s protection for land reform came before the Court, and the bench let the narrow reading of law stand. But the reaffirmation carried visible unease: the judges noticed that a reading which lets amendments reach the fundamental rights sits oddly with the constitution\u2019s own rhetoric about those rights. The unease was a forecast. Within two years the same question returned, the bench was larger, and the answer flipped.' },
  { kind: 'para', text: 'What made a single word worth so much litigation is the work Article 13 does. The article is the fundamental rights\u2019 enforcement clause: it declares that any law inconsistent with the rights is void, and it defines law expansively, reaching ordinances, orders, bye-laws, rules, regulations, notifications, customs and usages. If amendments count as law within that definition, then the amending power is bounded by the rights; if they do not, the amending power stands above the rights. Shankari Prasad chose the second reading; Golaknath chose the first; Kesavananda chose a third. Every examination question on this chain is really asking which reading a case took, and why.' },
  { kind: 'callout', tone: 'historical', title: 'Why property forced the doctrine into being', text: 'The rights-versus-reform tension that built this entire doctrine began with land. Abolishing large estates and redistributing them to tillers meant taking property held under titles the constitution protects, so every reform parliament passed invited a fundamental-rights challenge. The amendments of the 1950s and 1960s that reached the courts all traced to that one agrarian need, and so did the doctrine: the basic structure was quarried from the politics of land, not from abstract constitutional theory. Remember that origin story — it explains why property cases carry so much doctrine.' },
  { kind: 'para', text: 'In Golaknath (1967) an eleven-judge bench split 6-5 and reversed course. Amendments, the majority held, are law under Article 13 after all; and because Article 13 forbids the state from making any law that abridges the fundamental rights, Parliament cannot amend the constitution so as to abridge or take those rights away. The rights were placed beyond the amending power entirely. The Court softened the blow with prospective overruling — the amendments already enacted would stand, and the bar would operate only on future attempts — but the doctrine announced was absolute: the fundamental rights are beyond abridgement by any law, including a constitutional amendment.' },
  { kind: 'para', text: 'The decision put Parliament in a position that the politics of the late 1960s made combustible: a court had just frozen a whole field of social legislation. The response came quickly and in a chain — first restore the amending power, then shield the social laws, then, after one more confrontation, declare that no court may look at an amendment at all. Each move of that chain is pinned in the next section. What to notice here is the causal order, because the basic-structure doctrine was born as a reply to the first two moves and matured against the last.' },
  { kind: 'para', text: 'Two features of Golaknath deserve a second look, because Kesavananda will reverse both. First, the absolute character of the bar: the majority did not balance the rights against social need but removed the field from amendment altogether, which is why the political reaction was so violent. Second, the prospective device: by refusing to unsettle amendments already made, the Court signalled that it wanted a rule the republic could live with, not a constitutional crisis. That instinct — announce the limit, manage the transition — is exactly the instinct Kesavananda will refine into the basic structure.' },
  { kind: 'figure', caption: 'The ten-case chain of this lesson on one spine, 1951 to 2015, with the Kesavananda Bharati turn marked at 24 April 1973 and the Maneka Gandhi widening annotated off the chain.', svg: pol6CFig1({ aria: 'Timeline spine of ten Supreme Court cases from Shankari Prasad 1951 to the NJAC verdict 2015 with the Kesavananda node enlarged and a Maneka Gandhi annotation' }) },
  { kind: 'para', text: 'Read the spine as three acts. In the first, running to 1967, the Court protects Parliament\u2019s amending power against the fundamental rights, then overprotects the rights against the power. In the second, centred on 1973, the power is restored and then bounded in the same breath. In the third, from the election case to the appointments verdict, the boundary is applied, completed, and patrolled. The three-act shape is the honest answer to the examination question that asks what the basic-structure doctrine is: it is the third act, built on the debris of the first two.' },
  { kind: 'heading', text: 'Kesavananda Bharati, 1973: Thirteen Judges Draw the Line' },
  { kind: 'para', text: 'Kesavananda Bharati reached the Court as a property case — the head of a Kerala monastery challenged the state\u2019s land reforms — but the bench of thirteen judges used it to re-decide the entire question Golaknath had answered. The hearing was the largest the Court had ever empanelled, and on 24 April 1973 it delivered a verdict so finely balanced that its shorthand is famous: seven judges to six. The Court upheld the Twenty-fourth Amendment — the amending power stands restored, and Article 13 does not reach amendments — so it formally departed from Golaknath. Yet the same verdict took back with one hand what it gave with the other.' },
  { kind: 'para', text: 'The majority agreed on a proposition narrow enough to command seven votes: Article 368 gives Parliament the power to amend, but not the power to destroy the constitution\u2019s basic structure. An amendment that damages a basic feature is not an amendment at all — it is an act of constitutional abrogation wearing the amendment\u2019s clothing, and courts may refuse it. Golaknath\u2019s absolute bar on rights-amendment was gone; in its place stood a limit that reaches further than the rights alone, because the basic structure includes arrangements — judicial review, federalism, the rule of law — that Golaknath never touched. Parliament had won the battle over the word law and lost the war over the word destroy.' },
  { kind: 'para', text: 'The margin mattered immediately. A one-vote line that any future appointment could move is a fragile fence, and everyone in 1973 knew it: the six-judge minority had read Article 368 without limit, and a single retirement would have made their reading the law. That fragility is the engine of everything that follows in this lesson — the amendment chain of the next section, the election case, the Minerva completion. When you are asked why the doctrine needed decades to settle, the honest answer begins here: it was born by the thinnest possible majority, and it had to be re-carried by later benches before it became constitutional common sense.' },
  { kind: 'para', text: 'Notice, too, what the majority did not agree on: the list. The seven judges reached the limit by different routes — some from the preamble, some from the constitution\u2019s scheme, some from the rights themselves — so the verdict bounded the power without enumerating the boundary. That open texture is not a flaw to apologise for; it is the mechanism by which the doctrine grew. Had the majority drawn a closed list, every later dispute would have turned on whether a new feature could be squeezed in. Because they drew a principle instead, the later cases of this lesson could name features — elections, secularism, federalism, judicial primacy — as the republic needed them named.' },
  { kind: 'callout', tone: 'definition', title: 'The basic-structure doctrine', text: 'An amendment under Article 368 is valid only if it preserves the constitution\u2019s basic structure. Parliament may amend any provision — add, vary, repeal — but if the effect is to damage or destroy a basic feature of the constitution, the amendment exceeds the amending power and is void. The doctrine is judge-found: the text of Article 368 names no such limit. Its content is worked out case by case against the features the Court has come to name, and the census of fifteen elements later in this lesson is the working map.' },
  { kind: 'figure', caption: 'The Kesavananda Bharati bench as thirteen seats split seven to six — the largest bench the Supreme Court has empanelled and the narrowest margin the doctrine has ever rested on.', svg: pol6CFig2({ aria: 'Row of thirteen judge circles split seven in green panel and six in orange panel with a dashed divider and bracket labels' }) },
  { kind: 'para', text: 'Note carefully what the doctrine did not do. It did not strike the Twenty-fourth Amendment; it upheld it. It did not freeze the text; amendments continued and continue today. It did not even protect everything Golaknath had tried to protect by different means. It bounded a power. The distinction between amend and destroy is the load-bearing distinction of this whole lesson, and the exercises at the end will make you run it on amendments of your own invention until the distinction is automatic.' },
  { kind: 'heading', text: 'Parliament Pushes Back: The Amendment Chain of 1971 to 1976' },
  { kind: 'para', text: 'Parliament answered Golaknath with a legislative chain while the frustration was still fresh, and the chain is the cleanest example in Indian constitutional history of each branch answering the other in kind. The Twenty-fourth Amendment (1971) restored the amending power in terms: Article 368 was recast so that Parliament, in exercise of its constituent power, may add to, vary or repeal any provision, and Article 13 was amended to say expressly that nothing in it applies to an amendment under Article 368. The Twenty-fifth Amendment (carried 1971, operative from 1972) inserted Article 31C, shielding laws that implement the directive principles from challenge under Articles 14 and 19. The Twenty-sixth Amendment (1971) ended the privy purses — the guaranteed payments and the rulers\u2019 recognition that the constitution had inherited from the merger of the princely states.' },
  { kind: 'para', text: 'The Emergency then produced the heaviest amendment of all. The Forty-second Amendment (1976) wrote the no-limitation doctrine into the text itself. Its section 55 inserted new clauses in Article 368 — clause (4) barring any amendment from being called in question in any court, and clause (5) declaring that Parliament\u2019s constituent power to amend shall suffer no limitation whatever. Its section 4 widened Article 31C\u2019s shield so that any law implementing any directive principle would stand beyond Articles 14 and 19. For two years the text of the constitution itself said, in effect, that the constitution could not protect itself. The reply to that sentence is the next section, and it is the most quoted reply in Indian constitutional law.' },
  { kind: 'para', text: 'The Forty-second\u2019s move deserves a moment of wonder, because it amended the article that authorises amendment. Article 368 was no longer just the doorway; it became a doorway asserting that no one may inspect what passes through it. That reflexivity is why Minerva\u2019s reply is so elegant: the Court did not strike the amendment from outside the constitution but from inside it, using features the amendment itself presupposed. A power that exists only because the constitution grants it cannot be used to announce that the grant has no conditions — the announcement assumes what it denies. Readers who hold this reflexivity never misstate Minerva.' },
  { kind: 'para', text: 'Set the chain beside the Court\u2019s answers and the decade reads as a pendulum. Golaknath restricts; Parliament restores with the Twenty-fourth. Kesavananda restricts again, more cleverly. The Forty-second abolishes the referee altogether. Minerva restores the referee and disciplines the players. The pendulum figure below fixes the sequence in one image; the table after it gives the legislative chain in one view. Together they should let you reconstruct the entire 1967-to-1980 exchange without notes — which is exactly what an examination demands of it.' },
  { kind: 'figure', caption: 'The amendment pendulum, 1967 to 1980: each parliamentary move answered by a judicial counter-move, until Minerva Mills brought the swing to rest.', svg: pol6CFig3({ aria: 'Pendulum diagram with Article 368 at the pivot and five alternating boxes from Golaknath to Minerva connected by arrows' }) },
  { kind: 'table', caption: 'The Parliament response chain in one view, ending with the judicial answer that undid it', head: ['Move', 'When', 'What it changed'], rows: [
    ['the Twenty-fourth Amendment', '1971', 'the amending power restored — Article 368 recast for constituent power, Article 13 exempting amendments'],
    ['the Twenty-fifth Amendment', '1971-72', 'Article 31C inserted — directive-implementing laws shielded from Articles 14 and 19'],
    ['the Twenty-sixth Amendment', '1971', 'the privy purses and the rulers\u2019 recognition ended'],
    ['the Forty-second Amendment', '1976', 'sections 4 and 55 — the 31C shield widened; Article 368(4) and (5) write no limitation and no court into the text'],
    ['Minerva Mills', '1980', 'both surviving clauses struck; the pendulum rests'],
  ] },
  { kind: 'para', text: 'Notice the grammar of the chain: each parliamentary move is textual — an amendment, passed by the procedure, printed in the statute book — while each judicial answer is interpretive, a claim about what the amendment power means. That asymmetry is why the fight was never really about land or purses. It was about whether the words of Article 368 are a licence or a loan. The Court\u2019s eventual answer — a loan, repayable in the coin of the constitution\u2019s own identity — is the doctrine you now carry into the rest of this lesson.' },
  { kind: 'heading', text: 'The Doctrine Applied and Completed, 1975 to 1981' },
  { kind: 'para', text: 'The doctrine\u2019s first working day arrived within two years of its birth, in a case the Emergency itself created. Indira Nehru Gandhi v. Raj Narain (1975) tested an amendment passed while the Prime Minister\u2019s own election petition was pending — an amendment that lifted disputes touching that election beyond judicial review and validated it against the challenge in progress. The Court struck the shield. Free and fair elections, the rule of law and judicial review were named as basic features that no amending majority can bar the courts from guarding; the doctrine born abstract in Kesavananda drew blood for the first time. The election case also taught the doctrine\u2019s most useful habit: it reads an amendment not just for what it says but for what it does to the system.' },
  { kind: 'para', text: 'The election case changed the doctrine\u2019s public standing overnight. Before it, the basic structure was a clever answer to a property dispute; after it, the doctrine had stopped a sitting government\u2019s most sensitive amendment, and every constitutional actor had to decide what that meant. The Emergency then answered the question in the worst possible way, and the aftermath — the Forty-second\u2019s no-limitation clauses, then Minerva\u2019s strike — completed the argument in public view. When an examination asks why the doctrine is called earned rather than granted, this sequence is the answer: each application cost the doctrine political capital and repaid it in constitutional trust.' },
  { kind: 'para', text: 'Maneka Gandhi (1978) sits beside the doctrine rather than inside it, but no account of the period is honest without it. Reading the right to life and personal liberty in Article 21, the Court held that the procedure the state establishes must be fair, just and reasonable — not merely enacted. The ruling widened Article 21 from a letter of protection into a source of substantive rights, and it knitted Articles 14, 19 and 21 into a single field that statutes and amendments must respect together. The basic structure guards the frame; Maneka made the frame\u2019s contents worth guarding. Keep the two lines distinct in answers: one is about the amending power, the other about what the rights themselves demand.' },
  { kind: 'para', text: 'Minerva Mills (decided 31 July 1980) then completed the structure. The case tested the Forty-second\u2019s no-limitation clauses — sections 4 and 55 — and struck them both. The clause barring any court from questioning an amendment fell, because judicial review is itself a basic feature the amendment would have destroyed; the clause claiming no limitation whatever on the constituent power fell beside it, for the reason the verdict made famous: a limited amending power is itself a basic feature, and an amendment that abolishes the limit destroys the constitution\u2019s identity by its own hand. The Court also read the balance between the fundamental rights and the directive principles as itself basic — neither part may be used to annihilate the other. With that, the doctrine had both ends of its argument: the power is bounded, and the boundary is not erasable.' },
  { kind: 'callout', tone: 'exam', title: 'The three clauses examiners quote', text: 'Objective papers return to the Minerva passage constantly: which sections of the Forty-second Amendment were struck (sections 4 and 55); what Article 368(4) and Article 368(5) had claimed (no amendment questioned in any court; no limitation whatever on the constituent power); and which features the verdict named basic (the limited amending power, judicial review, and the harmony of fundamental rights and directive principles). Quote the date as 31 July 1980 and the case as Minerva Mills, and keep the two struck clauses attached to the two basic features that killed them.' },
  { kind: 'example', title: 'The largest bench by the numbers', steps: [
    'Now, lay the two founding benches side by side: Golaknath sat eleven judges, and Kesavananda sat thirteen — the largest bench the Supreme Court has ever empanelled.',
    'So, split Golaknath first: 6 + 5 = 11, a majority of six against five — the fundamental rights placed beyond amendment by one vote.',
    'Next, split Kesavananda: 7 + 6 = 13, the basic-structure limit carried by one vote over the largest bench in the Court\u2019s history.',
    'Check what the margins share: both are single votes, so each holding hung on a single appointment, and either could have flipped with one retirement.',
    'Hence the arithmetic explains the decade that followed: a doctrine carried by the thinnest possible majority had to be re-carried by later benches, and was — which is why the 1975-to-1981 cases matter as much as the two founding splits.',
  ], answer: 'Golaknath: 11 judges, 6-5; Kesavananda: 13 judges, 7-6 — both margins a single vote.' },
  { kind: 'para', text: 'One question Kesavananda left open — what about the laws already sheltered in the Ninth Schedule? — was answered in Waman Rao (1981). The Court fixed a cut-off: laws placed in the Ninth Schedule before 24 April 1973, the day Kesavananda was decided, enjoy the schedule\u2019s protection from fundamental-rights challenge; laws placed there after that date stand exposed to the basic-structure test. The cut-off converted a courtroom question into a calendar question — the date an entry was made decides the fate of the law — and it drew the line so cleanly that the figure below can carry it alone.' },
  { kind: 'figure', caption: 'The Waman Rao cut-off on a calendar ruler: Ninth Schedule entries before 24 April 1973 sheltered, entries after open to basic-structure review.', svg: pol6CFig5({ aria: 'Calendar ruler from 1951 to 2015 with a shaded era before 24 April 1973 and tick marks for the chain cases with the cut-off flagged' }) },
  { kind: 'heading', text: 'The Doctrine at Work Since the 1980s' },
  { kind: 'para', text: 'S.R. Bommai (1994) took the doctrine out of property and amendment text and into the machinery of daily power. A nine-judge bench held that secularism and federalism are basic features, and that a proclamation under Article 356 — President\u2019s rule in a state — is reviewable by the courts. The proclamation is not a political free pass: a state government dismissed without constitutional warrant can be revived, and a claim of lost majority is tested on the floor of the assembly rather than in the reporting of it. Federalism received a working guarantee instead of a preamble greeting, and secularism received teeth that bite whenever religion is made the ground of state action.' },
  { kind: 'para', text: 'IR Coelho (2007) closed the last gap in the schedule story. Another nine-judge bench held that laws placed in the Ninth Schedule after the 24 April 1973 cut-off are open to basic-structure review after all: the schedule shelters a law from ordinary fundamental-rights scrutiny, but if the law\u2019s effects destroy or damage a basic feature, the shelter does not save it. Waman Rao had tied protection to the entry date; Coelho made the tie meaningful by patrolling it. Together the two cases give the cut-off its modern reading — the date decides, and the doctrine audits — and they explain why the schedule keeps generating litigation whenever a contested law is slipped into it.' },
  { kind: 'para', text: 'The most recent nail came from the appointments crisis. The Ninety-ninth Amendment and the law creating the National Judicial Appointments Commission sought to move judicial appointments to a commission in which the judiciary\u2019s primacy was diluted, and on 16 October 2015 a bench struck the amendment down 4-1. The primacy of the judiciary in appointments, the Court held, is not a policy choice but a component of the independence of the judiciary itself — and independence is basic. Whatever its merits as a reform, the scheme asked the amending power for something the amending power does not carry; the appointments system that the verdict protected therefore continued as it stood before the amendment.' },
  { kind: 'para', text: 'What unites the three post-1980 cases is how ordinary they feel. Bommai arose from the routine machinery of President\u2019s rule; Coelho from the unglamorous question of when a schedule entry was made; the NJAC verdict from the administrative business of appointing judges. None arrived wrapped in a crisis, and none needed one. A doctrine that once justified itself by catastrophe now justifies itself in the routine work of the courts — the surest sign that it has stopped being an innovation and become part of the constitution\u2019s grammar. Watch for that shift in essay answers: it is the difference between describing a doctrine and explaining one.' },
  { kind: 'table', caption: 'The ten-case chain: a dash marks a bench size this lesson leaves unstated; every number shown belongs to the pinned census', head: ['Case', 'Year', 'Bench', 'What it held'], rows: [
    ['Shankari Prasad', '1951', '—', 'the First Amendment\u2019s Article 31B upheld; law in Article 13 excludes amendments'],
    ['Sajjan Singh', '1965', '—', 'the Shankari Prasad reading reaffirmed'],
    ['Golaknath', '1967', '11, 6-5', 'amendments are law under Article 13; the fundamental rights beyond abridgement'],
    ['Kesavananda Bharati', '1973', '13, 7-6', 'the Twenty-fourth upheld; Parliament amends but does not destroy the basic structure'],
    ['Indira Nehru Gandhi v. Raj Narain', '1975', '—', 'the election-case shield struck; the doctrine applied for the first time'],
    ['Minerva Mills', '1980', '—', 'sections 4 and 55 struck; the balance and the limited amending power themselves basic'],
    ['Waman Rao', '1981', '—', '24 April 1973 fixed as the Ninth Schedule cut-off'],
    ['S.R. Bommai', '1994', '9', 'secularism and federalism basic; Article 356 proclamations reviewable'],
    ['IR Coelho', '2007', '9', 'post-1973 Ninth Schedule laws open to basic-structure review'],
    ['NJAC verdict', '2015', '4-1', 'the Ninety-ninth Amendment struck; judicial primacy basic to appointments'],
  ] },
  { kind: 'para', text: 'Run your eye down the bench column: eleven and thirteen in the founding fights, nine in the two maturing benches, and a 4-1 split at the most recent strike. No pattern is provable from four numbers, but the reading is honest: the doctrine stopped needing giant benches once its holdings hardened into premises. A nine-judge court can name two features basic in an afternoon precisely because Kesavananda already did the heavy lifting; that is what it means for a doctrine to be earned.' },
  { kind: 'heading', text: 'The Fifteen Basic Features: A Census and a Caution' },
  { kind: 'para', text: 'Ask what the doctrine actually protects and the honest answer is a list the Court has added to case by case. Secularism entered through President\u2019s rule, limited amending power through an amendment that claimed infinity, judicial primacy through an appointments commission. This lesson\u2019s working census names fifteen elements the courts have identified as basic features, sorted here into three families: the frame the text builds, the guards the courts run, and the promises the polity keeps. Treat the census as a study map, not a statute \u2014 the doctrine\u2019s content is the Court\u2019s own accumulation, the list is open-ended at the edges, and no judgment pretends the fifteen exhaust the idea.' },
  { kind: 'para', text: 'The grid below places all fifteen in one view, and the roman list beside it in prose order. Both carry the same names, and the names are worth memorising precisely because they are the doctrine\u2019s working vocabulary: an answer that says the basic structure protects the constitution without naming a single feature protects nothing. Notice, too, how the families interlock \u2014 the guards exist to keep the frame standing, and the promises are what the frame exists to keep.' },
  { kind: 'figure', caption: 'The fifteen basic features as this lesson\u2019s census, sorted into the frame the text builds, the guards the courts run and the promises the polity keeps.', svg: pol6CFig4({ aria: 'Grid of fifteen numbered feature boxes in three colour families with a legend of frame, guards and promises' }) },
  { kind: 'list', marker: 'roman', items: [
    'supremacy of the Constitution',
    'sovereign democratic republic',
    'secularism',
    'separation of powers',
    'federalism',
    'unity and integrity',
    'welfare state',
    'judicial review',
    'the FR/DPSP harmony \u2014 the fundamental rights and the directive principles held in balance',
    'free and fair elections',
    'independence of the judiciary',
    'rule of law',
    'the parliamentary system',
    'limited amending power',
    'effective access to justice',
  ] },
  { kind: 'para', text: 'Treat the census with two cautions. First, the list is descriptive, not deductive: the Court named features as the cases presented them \u2014 secularism arrived through the misuse of Article 356, the limited amending power through a clause claiming none \u2014 so the map grows with the docket rather than from a master definition. Second, the features do not sit in isolation. Minerva\u2019s balance is a relation, not a clause; Bommai\u2019s federalism is a working arrangement with a floor test in it; the NJAC verdict made even the mode of appointing judges basic because appointments guard independence. The census is fifteen doors into one structure, and the reasoning that opens each door matters more than the numbering.' },
  { kind: 'para', text: 'The three-family sorting in the figure is a memory device, not a doctrine of the law. Frame features answer how the polity is built; guard features answer who keeps the builders honest; promise features answer what the building is for. Any feature can be placed by asking the question it answers: separation of powers is frame, judicial review is guard, secularism is promise. Examiners rarely ask for the sorting itself, but they constantly ask for three features with their cases — and the family trick produces them on demand, each with the decision that made it basic.' },
  { kind: 'callout', tone: 'warn', title: 'The inventory fallacy', text: 'The commonest examination error is to treat the fifteen features as a closed schedule \u2014 as if some article of the constitution numbered them and any dispute could be settled by lookup. Nothing in the text lists basic features; the list is judicial, cumulative, and contestable at its edges. The reverse error is just as costly: assuming any attractive principle can be added at will. New candidates earn the name through a court\u2019s reasoned holding, not a commentator\u2019s preference \u2014 which is why the census has grown slowly and why the fifteen here are the safe core.' },
  { kind: 'example', title: 'Running the cut-off on two entries', steps: [
    'Take two hypothetical laws, each enacted to redistribute land and each placed in the Ninth Schedule to shield it from fundamental-rights challenge.',
    'Now, read the entry dates against the cut-off: the first entered the schedule before 24 April 1973; the second was placed there after the Kesavananda verdict.',
    'So, under Waman Rao the first entry rides its date into shelter: the schedule\u2019s Article 31B protection holds against an ordinary fundamental-rights attack.',
    'Next, run IR Coelho on the second: placed after the cut-off, its shelter does not close the basic-structure door, so a court may ask what the law\u2019s effects do to the structure \u2014 and if the effects damage a basic feature, the law falls.',
    'Hence the test is calendar-first and doctrine-second: the entry date chooses the door, and only then does the court ask what the law destroys.',
  ], answer: 'before the cut-off: sheltered (Waman Rao); after: open to basic-structure review (IR Coelho).' },
  { kind: 'heading', text: 'What the Doctrine Means for the Amending Power' },
  { kind: 'para', text: 'Collect the whole arc and the amending power emerges changed in kind, not merely in degree. Before 1973 the question was whether the power reaches the fundamental rights; after, the question is whether any amendment preserves the structure that makes the constitution a constitution. The power remains wide \u2014 Parliament may still touch any provision, including the rights themselves \u2014 provided the touch preserves rather than destroys. The one-sentence summary that serves every examination: the amending power is plenary but bounded; plenary over every provision, bounded by the structure that makes the provisions a constitution.' },
  { kind: 'para', text: 'A second, quieter consequence deserves its own paragraph: the doctrine moved constitutional conflict from the streets into the courtroom. Because every amendment now carries a predictable litigation risk, drafting itself changed \u2014 governments write amendments to preserve while changing, and preambles and saving clauses do work they never had to do before 1973. The Court, meanwhile, gained a last word it never wrote for itself. That is the doctrine\u2019s paradox: it is unwritten law guarding a written constitution, and the republic has lived with the paradox so long that the paradox now is the constitutional order.' },
  { kind: 'para', text: 'Set the Indian solution beside the comparative field in one qualitative stroke. Some constitutions answer the identity question by writing it into the text — an eternity clause naming the provisions no majority may touch. India’s constitution writes no such clause, and the doctrine is the answer to that absence: the identity lives in judicial holdings instead of in an enumerated list. The comparison explains both the doctrine’s strength and its exposure. A text-bound eternity clause can be read literally, while a judge-found boundary must be re-argued, and the republic has accepted that bargain because the alternative proved worse in practice.' },
  { kind: 'equation', latex: '\\text{amendment valid} \\; \\iff \\; \\text{the basic structure survives it}', note: 'The working test in one line \u2014 a judicial rule, not a clause of Article 368. The constitution guards its identity through its interpreters precisely because its amending clause names no guard at all; every case in this lesson is an instance of that line being run.' },
  { kind: 'terms', items: [
    { term: 'constituent power', def: 'The power to make or remake the constitution itself, as distinct from ordinary legislative power exercised under it. Article 368 lends Parliament a measure of it, and the basic-structure doctrine defines what the loan does not include.' },
    { term: 'abridge', def: 'To weaken or curtail a right without abolishing it. Golaknath read the constitutional ban on abridgement as barring any amendment that touches the fundamental rights; Kesavananda replaced the absolute bar with the bounded one.' },
    { term: 'Ninth Schedule', def: 'The schedule the First Amendment added, listing laws that Article 31B places beyond fundamental-rights challenge. Waman Rao attaches its protection to the 24 April 1973 cut-off; IR Coelho audits everything placed after.' },
    { term: 'Article 31C', def: 'The shield inserted by the Twenty-fifth Amendment for laws implementing the directive principles, saving them from Articles 14 and 19. Kesavananda struck its widened second limb and Minerva struck the Forty-second\u2019s expansion, leaving the original core standing.' },
    { term: 'prospective overruling', def: 'Golaknath\u2019s softening device: the new bar on rights-amendment was declared to operate only on future amendments, leaving the ones already enacted in place. It is how a bench reversed course without unravelling the past.' },
    { term: 'basic structure', def: 'The ensemble of features \u2014 supremacy of the constitution, judicial review, federalism, secularism, the limited amending power and the rest of this lesson\u2019s census \u2014 that an amendment may not destroy. Judge-found, open-textured, and the limit on Article 368.' },
    { term: 'the cut-off date', def: '24 April 1973, the day Kesavananda Bharati was decided, fixed by Waman Rao as the divide for Ninth Schedule protection and used by IR Coelho as the door to basic-structure review.' },
    { term: 'judicial primacy', def: 'The principle that the judiciary leads judicial appointments. The NJAC verdict of 16 October 2015 struck the amendment that displaced it, holding primacy a component of the independence of the judiciary \u2014 itself a basic feature.' },
  ] },
  { kind: 'formula', name: 'The Kesavananda limit', latex: '\\text{amend} \\neq \\text{destroy}', note: 'The doctrine in two words: every Article 368 majority may add, vary or repeal, and none may damage a basic feature. Kesavananda upheld the Twenty-fourth Amendment and bounded the power it restored.' },
  { kind: 'formula', name: 'The Minerva doubling', latex: '\\text{limited amending power} + \\text{the FR/DPSP balance} \\subseteq \\text{basic structure}', note: 'The two features Minerva named basic on 31 July 1980, while striking sections 4 and 55 of the Forty-second Amendment \u2014 the clauses that claimed no limitation and no court.' },
  { kind: 'formula', name: 'The Waman Rao rule', latex: 't_0 = \\text{24 April 1973}', note: 'The cut-off: Ninth Schedule entries before the date stand sheltered; entries after stand open to basic-structure review under IR Coelho.' },
  { kind: 'formula', name: 'The bench arithmetic', latex: '\\text{Golaknath } 6 + 5 = 11, \\; \\text{Kesavananda } 7 + 6 = 13', note: 'The two splits every objective paper quotes. Both margins are a single vote, and the second was carried by the largest bench the Supreme Court has ever empanelled.' },
  { kind: 'callout', tone: 'insight', title: 'A doctrine that disciplines its own guardians', text: 'The paradox deserves the last word before the quiz: the basic structure is unwritten law guarding a written constitution, enforced by the very judges whose appointments it protects from politics. That circularity was the strongest argument against the doctrine in 1973, and it remains the right reason to read the doctrine\u2019s record before judging it \u2014 an election shield struck, a no-limitation clause struck, an appointments commission struck, and otherwise decades of restraint. The record, not the rhetoric, is why the republic kept it.' },
  { kind: 'quiz', title: 'Quiz: the basic structure in five questions', items: [
    { q: 'Which case first read the word law in Article 13 so as to exclude constitutional amendments, upholding the First Amendment\u2019s Article 31B device?', options: [
      'Shankari Prasad, 1951',
      'Golaknath, 1967',
      'Kesavananda Bharati, 1973',
      'Minerva Mills, 1980',
      'S.R. Bommai, 1994',
    ], answer: 0, explain: 'Shankari Prasad in 1951 upheld the Ninth Schedule and Article 31B by holding that the word law in Article 13 does not include amendments made under Article 368, since amendment is constituent power rather than ordinary lawmaking. Golaknath later reversed the reading and made the rights immune; Kesavananda replaced both readings with the basic-structure limit; Bommai belongs to President\u2019s rule, not to Article 13.' },
    { q: 'The Kesavananda Bharati bench of 24 April 1973 was:', options: [
      'eleven judges, splitting 6-5',
      'nine judges, splitting 5-4',
      'thirteen judges, splitting 6-7',
      'seven judges, splitting 4-3',
      'thirteen judges, splitting 7-6',
    ], answer: 4, explain: 'Thirteen judges sat \u2014 still the largest bench the Supreme Court has ever empanelled \u2014 and the basic-structure holding carried 7-6. The eleven-judge 6-5 bench belongs to Golaknath of 1967, whose absolute bar on rights-amendment Kesavananda displaced; reversing the ratio reverses the doctrine, since the six were the unlimited-power minority.' },
    { q: 'What did Minerva Mills do to the Forty-second Amendment\u2019s no-limitation clauses?', options: [
      'Upheld them as valid exercises of the constituent power',
      'Struck sections 4 and 55, holding the limited amending power itself basic',
      'Read them as applying only to the Ninth Schedule',
      'Referred them onward without deciding the question',
      'Held them valid but operating prospectively only',
    ], answer: 1, explain: 'Decided 31 July 1980, Minerva struck both surviving clauses \u2014 section 4\u2019s widened shield and section 55\u2019s Article 368(4) and (5) \u2014 because judicial review and the limited amending power are themselves basic features an amendment cannot destroy. The verdict also named the harmony between fundamental rights and directive principles as basic. The other options reverse or defer what the Court plainly did.' },
    { q: 'Waman Rao fixed the cut-off for Ninth Schedule protection at:', options: [
      'the date the constitution commenced, before any amendment',
      '24 April 1973, the day Kesavananda Bharati was decided',
      '31 July 1980, the day Minerva Mills was decided',
      '16 October 2015, the day the NJAC verdict came',
      'the date of each law\u2019s own enactment',
    ], answer: 1, explain: 'The cut-off is the Kesavananda decision date, 24 April 1973: entries made before that date stand sheltered under Waman Rao, and entries after it stand open to basic-structure review under IR Coelho. The commencement date belongs to no rule of protection, and a law\u2019s own enactment date matters only through its entry into the schedule.' },
    { q: 'The NJAC verdict of 16 October 2015 held that:', options: [
      'the basic-structure doctrine itself was invalid',
      'the NJAC law fell but the constitutional amendment stood',
      'the Ninety-ninth Amendment fell 4-1, judicial primacy being basic to independence',
      'judicial primacy was a mere convention, not enforceable',
      'appointments must pass entirely to the executive',
    ], answer: 2, explain: 'A bench struck the Ninety-ninth Amendment and the NJAC law together, 4-1, holding that the primacy of the judiciary in appointments is a component of the independence of the judiciary, itself a basic feature. Splitting the law from the amendment misreads the strike \u2014 both fell \u2014 and the convention option understates a holding the Court grounded in the basic structure.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on the doctrine that bounds the amending power', sets: [
    { level: 'L1', questions: [
      { q: 'State the basic-structure doctrine in one sentence, and name the case and date that announced it.', solution: [
        'Split the sentence into a grant and a boundary: Article 368 lets Parliament add to, vary or repeal any provision of the constitution.',
        'Now, attach the boundary the same verdict drew: an amendment that damages or destroys a basic feature of the constitution exceeds the amending power.',
        'Hence one sentence does the work: Parliament may amend the constitution but may not destroy its basic structure.',
        'Pin the announcement to Kesavananda Bharati, decided 24 April 1973 by a bench of thirteen, splitting 7-6.',
      ], answer: 'Parliament may amend but not destroy the basic structure \u2014 Kesavananda Bharati, 24 April 1973, 13 judges, 7-6.' },
      { q: 'Which amendment wrote the no-limitation clauses into Article 368, which sections carried them, and which case removed them?', solution: [
        'Take the source: the Forty-second Amendment of 1976, the Emergency\u2019s constitutional overhaul.',
        'Now, name the carriers: section 55 added Article 368(4) and (5) \u2014 no amendment questioned in any court, no limitation whatever on the constituent power \u2014 and section 4 widened Article 31C\u2019s shield beside them.',
        'So, the removal: Minerva Mills, decided 31 July 1980, struck both sections as destructive of the basic structure.',
        'Hence the pair to quote in any answer: the Forty-second wrote them, Minerva unwrote them.',
      ], answer: 'the Forty-second Amendment of 1976 wrote them (sections 4 and 55); Minerva Mills, 31 July 1980, struck them.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Distinguish the constituent power from ordinary legislative power, and say why the distinction decided Kesavananda Bharati.', solution: [
        'Split the two powers by their objects: ordinary legislative power makes law under the constitution; constituent power makes or remakes the constitution itself.',
        'Now, place Article 368: it lends Parliament a measured piece of constituent power \u2014 the power to amend \u2014 under a special-majority procedure.',
        'So, Shankari Prasad could say amendments are not law under Article 13 because amendment is constituent, not legislative, work; the reading shielded the amending power from the fundamental-rights bar.',
        'Hence Kesavananda turned on the same distinction: it accepted the constituent character of amendment but held that constituent power, too, is lent for amendment, not for destruction \u2014 the loan does not include the principal.',
      ], answer: 'constituent power remakes the constitution, legislative power works under it; Article 368 lends the first for amendment only, and Kesavananda held the loan excludes destruction.' },
      { q: 'Reconstruct Shankari Prasad\u2019s narrow reading of the word law in Article 13, and connect it to the First Amendment\u2019s Ninth Schedule device.', solution: [
        'Take the device first: the First Amendment of 1951 added Article 31B and the Ninth Schedule, placing listed laws \u2014 land reform above all \u2014 beyond fundamental-rights challenge.',
        'Now, the obstacle: Article 13 voids laws inconsistent with the fundamental rights, and a curtailment of property rights looks exactly like a law inconsistent with a right.',
        'So, the Court read the word law in Article 13 to cover ordinary lawmaking \u2014 ordinances, orders, rules, customs \u2014 but not constitutional amendments, which are constituent acts under Article 368.',
        'Hence the device stood: the amendment that created the shield was itself beyond the shield\u2019s reach, and land reform rode through.',
      ], answer: 'law in Article 13 excludes amendments, so the amendment creating Article 31B and the Ninth Schedule is not itself voidable under Article 13.' },
      { q: 'List the three moves of the Twenty-fourth Amendment and match each to the holding it answered.', solution: [
        'Take move one: Article 368 was recast to declare that Parliament, in exercise of its constituent power, may add to, vary or repeal any provision \u2014 a direct answer to Golaknath\u2019s constriction of the amending power.',
        'Now, move two: Article 13 was amended so that nothing in it applies to an amendment under Article 368 \u2014 reversing Golaknath\u2019s characterisation of amendments as law.',
        'So, move three: the amendment presented itself for validation \u2014 and Kesavananda upheld it, accepting the restored power while attaching the basic-structure boundary.',
        'Hence each move answered a specific Golaknath holding: the power restored, the law-tag removed, and the whole package carried to the Court for its seal.',
      ], answer: 'restore the power in Article 368; exempt amendments from Article 13; and have the package upheld \u2014 which Kesavananda did, with its boundary attached.' },
    ] },
    { level: 'L3', questions: [
      { q: '(exam-style) Trace the doctrinal reversal: what Golaknath held in 1967, what Kesavananda displaced in 1973, and what each did to the fundamental rights.', solution: [
        'Take Golaknath first: an eleven-judge bench, 6-5, held that amendments are law under Article 13, so Parliament cannot abridge or take away the fundamental rights \u2014 an absolute bar, softened only by prospective overruling.',
        'Now, take Kesavananda: the thirteen-judge bench, 7-6, formally departed \u2014 the Twenty-fourth Amendment stood, and amendments are not law within Article 13.',
        'So, the rights changed guardians: Golaknath shielded them by freezing amendment; Kesavananda released amendment and shielded them instead inside the basic structure, together with judicial review, federalism and the rule of law.',
        'Hence the reversal is real but the protection migrated: the rights lost an absolute shield and gained a bounded guardian with a wider reach.',
      ], answer: 'Golaknath: rights beyond amendment absolutely; Kesavananda: amendment restored, rights protected through the basic structure instead.' },
      { q: 'Compute the two founding splits side by side and state what the shared margin implies about the doctrine\u2019s early fragility.', solution: [
        'Now, write the two sums: Golaknath 6 + 5 = 11; Kesavananda 7 + 6 = 13.',
        'So, reduce each: the Golaknath majority carries five against, the Kesavananda majority six against \u2014 each holding carries its minority plus one.',
        'Check the shared structure: both margins are single votes, so each holding hung on one appointment \u2014 and Kesavananda\u2019s margin sat on the largest bench ever empanelled.',
        'Hence the early doctrine was a one-vote fence around the constitution, which is why the decade after 1973 is a story of appointments, amendments and the fight to move or hold the line.',
      ], answer: '11 = 6 + 5 and 13 = 7 + 6; both margins one vote, so the doctrine\u2019s survival rested on single appointments.', figures: [{ caption: 'The bench arithmetic: eleven dots split 6 \u2212 5 and thirteen dots split 7 \u2212 6, with the majority brackets marked', svg: pol6CSol1({ aria: 'Two rows of judge dots showing eleven split six and five and thirteen split seven and six with bracket labels' }) }] },
      { q: 'Explain the harmony of fundamental rights and directive principles as Minerva Mills framed it, and why the Court called the balance itself basic.', solution: [
        'Take the two parts: Part III rights are justiciable guarantees; Part IV directives are non-justiciable directions the state must keep in view when making law.',
        'Now, the Forty-second had tried to arm the directives with an unlimited shield \u2014 any law implementing any directive, standing beyond Articles 14 and 19.',
        'So, Minerva refused the hierarchy: neither part may annihilate the other, because the constitution was designed to walk on both \u2014 rights without directives starve the promise, directives without rights devour the citizen.',
        'Hence the balance itself is basic: destroying the equilibrium destroys a feature the whole design rests on, which is how a relation, not a clause, entered the census.',
      ], answer: 'the harmony is itself a basic feature: neither the rights nor the directives may be used to annihilate the other.' },
    ] },
    { level: 'L4', questions: [
      { q: '(exam-style) A clause declares that no amendment shall be called in question in any court and that the constituent power shall have no limitation. Reconstruct the Minerva reasoning that destroys such a clause.', solution: [
        'Split the clause into its two claims: the courts are shut out, and the power is declared infinite.',
        'Now, run the first claim against the census: judicial review is a basic feature, so an amendment shutting the courts attacks the structure in its own words \u2014 the shield is the offence.',
        'So, run the second: a limited amending power is itself basic, therefore a clause declaring the power unlimited claims, in one sentence, the right to destroy a basic feature \u2014 and destroys itself.',
        'Check the mechanism: the amendment is judged by the very structure it denies, so the no-limitation claim is self-referring and self-defeating rather than merely unwise.',
        'Hence both clauses fall together \u2014 which is what Minerva did to sections 4 and 55 of the Forty-second on 31 July 1980.',
      ], answer: 'the clauses fall because judicial review and the limited amending power are themselves basic: the no-limitation claim is self-referring and self-destroying.', figures: [{ caption: 'The Forty-second\u2019s two struck sections set against Minerva\u2019s holdings, with the strike marked between them', svg: pol6CSol2({ aria: 'Left panel listing sections 4 and 55 of the Forty-second Amendment, a struck arrow to a Minerva Mills panel listing what stood and what fell' }) }] },
      { q: '(exam-style) State what the amendment in Indira Nehru Gandhi v. Raj Narain had done to the election dispute, and name the basic features the Court invoked against it.', solution: [
        'Take the situation: a petition challenging the Prime Minister\u2019s election was pending, and an amendment was passed lifting disputes over that election beyond judicial review and validating it against the challenge in progress.',
        'Now, run the doctrine on the deed: free and fair elections are basic, and the amendment wrote the referee out of the one contest that produces every other office.',
        'So, the rule of law and judicial review stand beside it: a system that removes one election from all scrutiny removes the guarantee for every other.',
        'Hence the Court struck the shield \u2014 the doctrine\u2019s first application, and the proof that it reads what an amendment does, not only what it says.',
      ], answer: 'the amendment lifted the pending election dispute beyond review; free and fair elections, the rule of law and judicial review brought it down.' },
      { q: 'Bommai and IR Coelho each sat a bench of nine. State what each fixed, and what the pair closed together.', solution: [
        'Take Bommai (1994): secularism and federalism are basic features, and a proclamation under Article 356 is reviewable \u2014 President\u2019s rule becomes a constitutional act, tested in court and on the floor of the assembly.',
        'Now, take Coelho (2007): laws placed in the Ninth Schedule after the 24 April 1973 cut-off stand open to basic-structure review \u2014 the schedule shelters, the doctrine audits.',
        'So, pair them: Bommai patrols the vertical axis, the centre against the states; Coelho patrols the schedule, legislation against the structure.',
        'Hence the pair closed the two remaining gaps \u2014 the doctrine now watches both the dismissal of governments and the hiding of laws.',
      ], answer: 'Bommai made Article 356 reviewable and named secularism and federalism basic; Coelho opened post-cut-off Ninth Schedule laws to review; together, no gap in either direction.' },
    ] },
    { level: 'L5', questions: [
      { q: '(exam-style) Run the Waman Rao cut-off on a Ninth Schedule entry: state how the entry date decides the law\u2019s fate, and where IR Coelho\u2019s review enters.', solution: [
        'Split the test into its two stages: first the calendar, then the doctrine.',
        'Now, the calendar: an entry made before 24 April 1973 rides Waman Rao into shelter \u2014 the schedule\u2019s Article 31B protection holds against an ordinary fundamental-rights attack.',
        'So, an entry made after the cut-off stands on the other side of the ruler: the shelter does not close the basic-structure door.',
        'Next, the doctrine: for post-cut-off entries, a court asks whether the law\u2019s effects damage a basic feature; if they do, IR Coelho lets the shelter fall.',
        'Hence the date chooses the door and the doctrine audits the room \u2014 calendar first, structure second.',
      ], answer: 'before 24 April 1973: sheltered; after: open to basic-structure review \u2014 the entry date decides, IR Coelho audits.', figures: [{ caption: 'The cut-off ruler: sheltered entries before 24 April 1973, exposed entries after, with the cut-off flagged', svg: pol6CSol3({ aria: 'Ruler with shaded era before the cut-off, filled dots before it, open circles after, and the cut-off date flagged' }) }] },
      { q: 'Assemble the NJAC chain: from the independence of the judiciary to judicial primacy to the strike of 16 October 2015, and say what system survived.', solution: [
        'Take the premise: independence of the judiciary is a basic feature \u2014 no bench disputes it.',
        'Now, add the structural link: judicial appointments determine the judiciary\u2019s independence, so who appoints is not machinery but guard-rail.',
        'So, the Ninety-ninth Amendment and the NJAC law, which moved appointments to a commission where the judiciary\u2019s primacy was diluted, attacked the guard-rail itself.',
        'Next, the verdict: on 16 October 2015 the amendment and the law fell together, 4-1, judicial primacy held basic.',
        'Hence what survived was the system the verdict protected \u2014 appointments through the collegium \u2014 not because it is perfect, but because the alternative asked the amending power for more than it carries.',
      ], answer: 'independence is basic; primacy guards independence; the Ninety-ninth Amendment fell 4-1 on 16 October 2015; the collegium survived.' },
    ] },
    { level: 'L6', questions: [
      { q: 'The text of Article 368 names no limit on the amending power, yet the doctrine bounds it. Argue the textualist case against the doctrine, the structural case for it, and state the settled middle position.', solution: [
        'Take the textualist case: Article 368 prescribes procedure and declares the power of amendment without subject-matter limits; a judge-found boundary amends the constitution without Article 368 \u2014 unelected interpreters rewriting the amending clause.',
        'Now, the structural case: a constitution that could be amended into its own negation would not be higher law at all, and the amending power, being itself constitutional, must stay within the constitution\u2019s identity \u2014 self-preservation is the condition of every written constitution.',
        'So, weigh them: the textualist worry is real \u2014 the doctrine is unenumerated and open-textured \u2014 but the structural answer explains the practice, and no amendment has ever needed the doctrine more than the republic needed it during the Emergency.',
        'Hence the settled middle: the doctrine stands, but its content is disciplined case by case \u2014 the census of features grows only through reasoned judgments, which keeps the unwritten limit auditable even though it is unwritten.',
      ], answer: 'the doctrine is textually unanchored yet structurally necessary; the settled position bounds it through case-by-case reasoned development.' },
      { q: '(exam-style) Evaluate the claim: the basic structure doctrine replaced the constitution\u2019s written text with judicial judgment. Give the strongest support, the strongest reply, and your own reasoned position.', solution: [
        'Now, state the claim at full strength: after 1973 the operative constitution includes features no text lists, so the final arbiter of what the constitution means is a majority of judges, not the document or the amending majority.',
        'So, give the strongest support: the doctrine struck down amendments that satisfied every formal requirement of Article 368 \u2014 texts passed by supermajorities that vanish from the operative constitution exactly as if a third chamber had vetoed them.',
        'Next, the strongest reply: the doctrine has struck few instruments and guarded the one thing every written constitution presupposes \u2014 that the amending power cannot be turned against the constitution\u2019s own existence; a written text without that guard is a lease, not a law.',
        'Check the balance against the record: the Emergency\u2019s no-limitation clauses and the election-case shield were the doctrine\u2019s actual targets \u2014 both aimed at the constitution\u2019s identity, not at policy.',
        'Hence a defensible position: the claim overstates substitution \u2014 the doctrine reads the text against its own structure rather than replacing it \u2014 but it rightly warns that the guard depends on judicial discipline, which is why every later verdict in this lesson reasons so carefully.',
      ], answer: 'the doctrine reads the text against its structure rather than replacing it; the true cost is dependence on judicial restraint, and the record of its use supports keeping it.' },
    ] },
  ] },
] as any[]

export const lessonPol603: Lesson = {
  id: 'pol-basic-structure-earned',
  number: '6.3',
  title: 'The Basic Structure Earned',
  concepts: [
    'Shankari Prasad to Golaknath',
    'Kesavananda Bharati 1973',
    'the basic-structure doctrine',
    'Minerva Mills and the balance',
    'Waman Rao cut-off',
    'the doctrine in the courts',
    'the amending power bounded',
  ],
  objectives: [
    'Recite the ten-case chain from Shankari Prasad 1951 to the NJAC verdict of 16 October 2015 and state what each decision did to the amending power.',
    'Run the word-law argument: how Article 13 read narrow in 1951, absolute in 1967, and bounded in 1973.',
    'Place the Parliament response chain — the Twenty-fourth, Twenty-fifth, Twenty-sixth and Forty-second Amendments — against the judicial answers that met them.',
    'State the Minerva doubling — the limited amending power and the FR/DPSP harmony as themselves basic — and the strike of sections 4 and 55.',
    'Apply the Waman Rao cut-off of 24 April 1973 to Ninth Schedule entries and connect it to IR Coelho\u2019s review.',
    'Work with the fifteen-feature census honestly: as a judicial, cumulative map, not a schedule in the text.',
  ],
  prerequisites: ['pol-constitutions-rule-of-law', 'pol-rights-duties-directives'],
  sources: ['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:indian-kanoon'],
  blocks: pol6CBlocks,
}

/**
 * Political Science — chapter 6 "The Indian Constitution" (EXAM-GAP LANE RUN 48,
 * RELAUNCH 2). Seat D owns lesson 6.4 'The Amendments’ Census' only.
 *
 * STAGING LAW (this relaunch): the skeleton went to disk FIRST, then the
 * blocks landed tranche by tranche — a compiling partial file beats a
 * crashed write. The orchestrator builds the verify engine; this seat
 * authors the lesson part only. TRANCHE LOG: 1 skeleton + helpers; 2 the
 * theory sections with Figures F1 and F2; 3 Figures F3-F5, the landmark
 * table, the recent register, the 106th and 107th, the formula cards;
 * 4 the quiz, the fifteen exercises with solution figures S1-S3, close.
 *
 * PALETTE LAW (seat D): warm vivid hexes only — structure green #16a34a,
 * primary ink #166534, mid #65a30d, teal strokes #0d9488, teal ink #0f766e,
 * connectors amber #d97706, accent orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separators #fcd34d, faint #5eead4, white #ffffff.
 * NO blue, indigo or violet; NONE of the retired muted set. Strokes >= 1.2px.
 * Every <text> carries the white paint-order halo. SVG text is PLAIN (no
 * $...$, no LaTeX, no caret); minus in SVG text is U+2212. Helpers carry the
 * seat-D prefix (c6D, f6D, pol6D*) so the assembler can keep them beside
 * pol5X/pol6A..C without collision.
 *
 * THE CENSUS LAW: the amendment count stands at 107 amendment acts
 * (verified 2026-12-25). No other precise count or date enters the file
 * beyond the pinned register this contract carries.
 */

const c6D = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f6D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6D = (n: number) => Math.round(n * 100) / 100

const pol6DTxt = (x: number, y: number, s: string, size = 12.5, color: string = c6D.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6D(x)}" y="${r6D(y)}" font-family="${f6D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol6DLine = (x1: number, y1: number, x2: number, y2: number, color: string = c6D.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6D(x1)}" y1="${r6D(y1)}" x2="${r6D(x2)}" y2="${r6D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol6DDot = (x: number, y: number, color: string = c6D.ink, r = 4.5) =>
  `<circle cx="${r6D(x)}" cy="${r6D(y)}" r="${r}" fill="${color}"/>`

const pol6DRect = (x: number, y: number, w: number, h: number, fill: string = c6D.white, stroke: string = c6D.ink, sw = 1.6, rad = 0) =>
  `<rect x="${r6D(x)}" y="${r6D(y)}" width="${r6D(w)}" height="${r6D(h)}" rx="${r6D(rad)}" ry="${r6D(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6D.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol6DLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6D(x2)},${r6D(y2)} ${r6D(bx + px)},${r6D(by + py)} ${r6D(bx - px)},${r6D(by - py)}" fill="${color}"/>`
}

const pol6DBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r6D(x)}" cy="${r6D(y)}" r="9.5" fill="${c6D.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol6DTxt(x, y + 4, n, 11, c6D.ink, 'middle', '700')

const pol6DSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure F1 — the three routes decision flow
const pol6DFig1 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(400, 26, 'The three routes to constitutional change', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 44, 'the first sorting question: what is being touched?', 10.5, P.mid)
  b += pol6DRect(280, 58, 240, 38, P.panelA, P.amber, 1.8, 8)
  b += pol6DTxt(400, 74, 'a proposal to change', 11.5, P.tealInk, 'middle', '700')
  b += pol6DTxt(400, 90, 'the Constitution', 11.5, P.tealInk, 'middle', '700')
  b += pol6DArrow(400, 96, 400, 112, P.amber, 2.2)
  b += pol6DLine(148, 112, 652, 112, P.mid, 1.6)
  b += pol6DArrow(148, 112, 148, 130, P.teal, 2)
  b += pol6DArrow(400, 112, 400, 130, P.green, 2)
  b += pol6DArrow(652, 112, 652, 130, P.amber, 2)
  const panels = [
    {
      x: 30, ring: P.teal, title: 'outside Article 368', tcol: P.tealInk,
      lines: ['an ordinary bill, a simple', 'majority in each House', 'new states (Articles 2 to 4),', 'citizenship, salaries and', 'allowances: the light track'],
    },
    {
      x: 282, ring: P.green, title: 'the Article 368 body', tcol: P.ink,
      lines: ['the special majority: majority', 'of total membership plus', 'two-thirds present and voting', 'then the President’s assent', 'the general run of amendments'],
    },
    {
      x: 534, ring: P.amber, title: 'the federal items', tcol: P.amber,
      lines: ['the special majority plus', 'ratification by half the', 'state legislatures: the', 'union-state balance cannot', 'move without them'],
    },
  ]
  panels.forEach((p, i) => {
    b += pol6DRect(p.x, 130, 236, 122, P.white, p.ring, 2)
    b += pol6DBadge(p.x + 22, 152, String(i + 1), p.ring)
    b += pol6DTxt(p.x + 118, 157, p.title, 10.5, p.tcol, 'middle', '700')
    p.lines.forEach((l, j) => b += pol6DTxt(p.x + 118, 176 + j * 15, l, 10, j === p.lines.length - 1 ? P.mid : P.ink))
  })
  b += pol6DTxt(400, 270, 'the federal list is short and closed: the President’s election (Articles 54 and 55), the extent of', 10, P.ink)
  b += pol6DTxt(400, 284, 'executive power (Articles 73 and 162), the judiciary chapters, the Seventh Schedule, the states’', 10, P.ink)
  b += pol6DTxt(400, 298, 'representation (Articles 80 and 81 with the Fourth Schedule) and Article 368 itself', 10, P.ink)
  return pol6DSvg(800, 306, aria, b)
}

// Figure F2 — the 107-act century strip with the landmarks seated
const pol6DFig2 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(450, 26, 'One register, 107 acts: the century strip, 1951 to 2026', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(450, 44, 'the amendment acts arrive in waves; the landmark acts are seated on the spine', 10.5, P.mid)
  const legends = [
    { x: 110, label: 'tuning the new text', c: P.panelA, ring: P.teal },
    { x: 310, label: 'the power decade', c: P.panelB, ring: P.amber },
    { x: 490, label: 'representation and the local turn', c: P.panelA, ring: P.teal },
    { x: 730, label: 'the social turn', c: P.panelB, ring: P.amber },
  ]
  legends.forEach((l) => {
    b += pol6DRect(l.x, 56, 14, 14, l.c, l.ring, 1.2, 3)
    b += pol6DTxt(l.x + 20, 67, l.label, 10, P.mid, 'start')
  })
  b += pol6DRect(60, 86, 240, 18, P.panelA, P.sep, 1.2, 4)
  b += pol6DRect(302, 86, 49, 18, P.panelB, P.sep, 1.2, 4)
  b += pol6DRect(414, 86, 176, 18, P.panelA, P.sep, 1.2, 4)
  b += pol6DRect(726, 86, 114, 18, P.panelB, P.sep, 1.2, 4)
  b += pol6DLine(50, 150, 850, 150, P.ink, 2.4)
  const marks = [
    { x: 60, ring: P.teal, act: 'the 1st', yr: '1951', above: true },
    { x: 112, ring: P.teal, act: 'the 7th', yr: '1956', above: false },
    { x: 268, ring: P.amber, act: 'the 24th, 25th, 26th', yr: '1971', above: false },
    { x: 320, ring: P.amber, act: 'the 42nd', yr: '1976', above: true },
    { x: 341, ring: P.amber, act: 'the 44th', yr: '1978', above: false },
    { x: 414, ring: P.teal, act: 'the 52nd', yr: '1985', above: true },
    { x: 455, ring: P.teal, act: 'the 61st', yr: '1989', above: false },
    { x: 486, ring: P.teal, act: 'the 73rd, 74th', yr: '1992', above: true },
    { x: 590, ring: P.teal, act: 'the 86th', yr: '2002', above: false },
    { x: 736, ring: P.amber, act: 'the 101st', yr: '2016', above: true },
    { x: 767, ring: P.amber, act: 'the 103rd', yr: '2019', above: false },
    { x: 809, ring: P.amber, act: 'the 106th', yr: '2023', above: true },
    { x: 840, ring: P.amber, act: 'the 107th', yr: '2026', above: false },
  ]
  marks.forEach((m) => {
    b += pol6DDot(m.x, 150, m.ring, 5)
    if (m.above) {
      b += pol6DLine(m.x, 145, m.x, 132, P.sep, 1.4)
      b += pol6DTxt(m.x, 108, m.yr, 10.5, P.mid)
      b += pol6DTxt(m.x, 124, m.act, 10.5, P.ink, 'middle', '700')
    } else {
      b += pol6DLine(m.x, 155, m.x, 168, P.sep, 1.4)
      b += pol6DTxt(m.x, 182, m.act, 10.5, P.ink, 'middle', '700')
      b += pol6DTxt(m.x, 196, m.yr, 10.5, P.mid)
    }
  })
  b += pol6DTxt(450, 228, 'the register stands at 107 amendment acts (verified 2026-12-25), from the 1st of 1951 to the 107th of 2026', 11, P.tealInk, 'middle', '700')
  b += pol6DTxt(450, 250, 'twenty-three landmarks are seated above; the quiet acts between them keep the text serviced', 10.5, P.mid)
  b += pol6DTxt(450, 270, 'the two ends bracket the story: the 1st’s Ninth Schedule and the 107th’s delimitation freeze', 10.5, P.mid)
  return pol6DSvg(900, 284, aria, b)
}

// Figure F3 — the 42nd-then-44th see-saw
const pol6DFig3 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(400, 26, 'The 42nd pushes, the 44th answers: the see-saw, 1976 to 1978', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 44, 'route two used in both directions — the same special majority as crowbar, then as repair kit', 10.5, P.mid)
  b += pol6DRect(40, 60, 330, 218, P.panelB, P.ink, 1.8, 8)
  b += pol6DTxt(205, 82, 'the 42nd of 1976: four pushes', 11.5, P.amber, 'middle', '700')
  const left = [
    'the Preamble gains socialist,',
    'secular and integrity',
    'Part IVA: the fundamental duties',
    'Article 31C extended far beyond',
    'the 25th’s original ground',
    'Article 368: the no-limitation',
    'clauses bolted in',
  ]
  left.forEach((l, j) => b += pol6DTxt(58, 104 + j * 15, l, 10.2, P.ink, 'start'))
  b += pol6DRect(430, 60, 330, 218, P.panelA, P.ink, 1.8, 8)
  b += pol6DTxt(595, 82, 'the 44th of 1978: the answers', 11.5, P.teal, 'middle', '700')
  const right = [
    'property: a legal right under',
    'Article 300A, no longer fundamental',
    'Articles 20 and 21: never',
    'suspendable in an Emergency',
    'the emergency safeguards: written',
    'Cabinet advice, armed rebellion,',
    'short-fuse parliamentary approval',
  ]
  right.forEach((l, j) => b += pol6DTxt(448, 104 + j * 15, l, 10.2, P.ink, 'start'))
  b += pol6DArrow(372, 170, 428, 170, P.amber, 2.4)
  b += pol6DLine(140, 320, 660, 320, P.ink, 3)
  b += `<polygon points="400,322 378,364 422,364" fill="${P.mid}" stroke="${P.ink}" stroke-width="1.4"/>`
  b += pol6DTxt(240, 342, 'the crowbar: 1976', 10.5, P.amber, 'middle', '700')
  b += pol6DTxt(560, 342, 'the repair kit: 1978', 10.5, P.teal, 'middle', '700')
  b += pol6DTxt(400, 390, 'the Preamble words and the duties stayed; the 31C extension and the no-limitation clauses did not', 10.5, P.mid)
  return pol6DSvg(800, 400, aria, b)
}

// Figure F4 — the 73rd/74th local-government architecture
const pol6DFig4 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(400, 26, 'The local-government architecture of 1992: the 73rd and the 74th', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 44, 'two parts and two schedules give the panchayats and the municipalities a constitutional floor', 10.5, P.mid)
  b += pol6DRect(60, 66, 320, 150, P.white, P.green, 2.2, 8)
  b += pol6DTxt(220, 90, 'Part IX: the panchayats', 11.5, P.ink, 'middle', '700')
  const nine = [
    'the 73rd Amendment, 1992',
    'a constitutional floor for rural',
    'local bodies: the gram sabha,',
    'direct elections, reserved seats,',
    'and devolution by law',
  ]
  nine.forEach((l, j) => b += pol6DTxt(220, 112 + j * 17, l, 10.2, j === 0 ? P.mid : P.ink))
  b += pol6DRect(420, 66, 320, 150, P.white, P.teal, 2.2, 8)
  b += pol6DTxt(580, 90, 'Part IXA: the municipalities', 11.5, P.ink, 'middle', '700')
  const nineA = [
    'the 74th Amendment, 1992',
    'a constitutional floor for urban',
    'local bodies: nagar panchayats,',
    'municipal councils, corporations,',
    'and seats decided by election',
  ]
  nineA.forEach((l, j) => b += pol6DTxt(580, 112 + j * 17, l, 10.2, j === 0 ? P.mid : P.ink))
  b += pol6DRect(90, 240, 260, 60, P.panelA, P.sep, 1.6, 8)
  b += pol6DTxt(220, 262, 'the Eleventh Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(220, 281, '29 subjects for the panchayats', 10.2, P.tealInk)
  b += pol6DRect(450, 240, 260, 60, P.panelB, P.sep, 1.6, 8)
  b += pol6DTxt(580, 262, 'the Twelfth Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(580, 281, '18 subjects for the municipalities', 10.2, P.tealInk)
  b += pol6DArrow(220, 302, 330, 318, P.green, 2)
  b += pol6DArrow(580, 302, 470, 318, P.teal, 2)
  b += pol6DRect(300, 320, 200, 44, P.panelA, P.ink, 1.8, 8)
  b += pol6DTxt(400, 340, '29 + 18 = 47', 12.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 356, 'the local-subject census', 10, P.mid)
  b += pol6DTxt(400, 390, 'one storey added to the Constitution in 1992, two schedules of subjects under it', 10.5, P.mid)
  return pol6DSvg(800, 400, aria, b)
}

// Figure F5 — the 106th-to-107th relay
const pol6DFig5 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(450, 26, 'The 106th-to-107th relay: from assent to the 2051 horizon', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(450, 44, 'the reservation is law; the delimitation sets when its one-third seats operate', 10.5, P.mid)
  b += pol6DLine(110, 100, 540, 100, P.teal, 1.4)
  b += pol6DLine(110, 100, 110, 106, P.teal, 1.4)
  b += pol6DLine(540, 100, 540, 106, P.teal, 1.4)
  b += pol6DTxt(325, 92, 'the 106th’s path', 10.5, P.teal, 'middle', '700')
  b += pol6DLine(80, 170, 820, 170, P.ink, 2.4)
  const nodes = [
    { x: 130, ring: P.teal, top: true, date: '20 Sep 2023', event: 'the Lok Sabha passes' },
    { x: 260, ring: P.teal, top: false, date: '21 Sep 2023', event: 'the Rajya Sabha passes' },
    { x: 390, ring: P.teal, top: true, date: '28 Sep 2023', event: 'presidential assent' },
    { x: 520, ring: P.teal, top: false, date: '16 Apr 2026', event: 'the act commences' },
    { x: 680, ring: P.amber, top: true, date: 'the delimitation', event: 'boundaries on the 2011 census' },
    { x: 800, ring: P.amber, top: false, date: '2051', event: 'the freeze horizon' },
  ]
  nodes.forEach((n, i) => {
    b += pol6DDot(n.x, 170, n.ring, 5.5)
    if (i < nodes.length - 1) b += pol6DArrow(n.x + 14, 170, nodes[i + 1].x - 14, 170, P.amber, 2)
    if (n.top) {
      b += pol6DLine(n.x, 164, n.x, 146, P.sep, 1.4)
      b += pol6DTxt(n.x, 136, n.date, 10.5, P.ink, 'middle', '700')
      b += pol6DTxt(n.x, 121, n.event, 9.8, P.mid)
    } else {
      b += pol6DLine(n.x, 176, n.x, 194, P.sep, 1.4)
      b += pol6DTxt(n.x, 208, n.date, 10.5, P.ink, 'middle', '700')
      b += pol6DTxt(n.x, 223, n.event, 9.8, P.mid)
    }
  })
  b += pol6DLine(660, 240, 830, 240, P.amber, 1.4)
  b += pol6DLine(660, 234, 660, 240, P.amber, 1.4)
  b += pol6DLine(830, 234, 830, 240, P.amber, 1.4)
  b += pol6DTxt(745, 256, 'the 107th’s horizon', 10.5, P.amber, 'middle', '700')
  b += pol6DTxt(450, 300, 'the one-third seats become operative after the coming delimitation — the reservation’s operational path', 10.5, P.mid)
  b += pol6DTxt(450, 320, 'the statewise seat-distribution freeze on the 1971 census runs to 2051: the 1971 freeze runs 80 years', 10.5, P.mid)
  return pol6DSvg(900, 336, aria, b)
}

// Solution figure S1 — the two-thirds arithmetic, both limbs on bars
const pol6DSol1 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(280, 24, 'Both limbs on bars: 400 total, 300 present and voting', 12, P.ink, 'middle', '700')
  b += pol6DTxt(280, 42, 'the bill must clear both; the higher limb binds', 10, P.mid)
  b += pol6DTxt(60, 66, 'the total-membership limb: 400 seats', 10, P.ink, 'start')
  b += pol6DRect(60, 72, 440, 28, P.white, P.ink, 2, 4)
  b += pol6DLine(281.1, 64, 281.1, 108, P.orange, 2.4)
  b += pol6DTxt(281.1, 118, '201 ayes needed', 10, P.orange, 'middle', '700')
  b += pol6DTxt(60, 146, 'the present-and-voting limb: 300 members voting', 10, P.ink, 'start')
  b += pol6DRect(60, 152, 330, 28, P.panelA, P.amber, 1.6, 4)
  b += pol6DLine(280, 144, 280, 188, P.teal, 2.4)
  b += pol6DTxt(280, 198, '200 ayes needed', 10, P.teal, 'middle', '700')
  b += pol6DTxt(280, 226, 'both limbs must clear: the effective floor is 201 ayes', 11, P.ink, 'middle', '700')
  b += pol6DTxt(280, 246, 'with 330 present and voting, the two-thirds limb asks for 220 and binds instead', 10, P.mid)
  return pol6DSvg(560, 258, aria, b)
}

// Solution figure S2 — the 29 + 18 = 47 census
const pol6DSol2 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(280, 24, 'The local-subject census', 12, P.ink, 'middle', '700')
  b += pol6DTxt(280, 42, 'the Eleventh Schedule plus the Twelfth Schedule, both 1992', 10, P.mid)
  b += pol6DRect(40, 70, 220, 90, P.panelA, P.green, 2, 8)
  b += pol6DTxt(150, 96, 'the Eleventh Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(150, 114, 'the panchayats — Part IX', 10.2, P.mid)
  b += pol6DTxt(150, 138, '29 subjects', 12, P.green, 'middle', '700')
  b += pol6DTxt(290, 124, '+', 18, P.amber, 'middle', '700')
  b += pol6DRect(320, 70, 220, 90, P.panelB, P.teal, 2, 8)
  b += pol6DTxt(430, 96, 'the Twelfth Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(430, 114, 'the municipalities — Part IXA', 10.2, P.mid)
  b += pol6DTxt(430, 138, '18 subjects', 12, P.teal, 'middle', '700')
  b += pol6DArrow(150, 164, 230, 190, P.green, 2)
  b += pol6DArrow(430, 164, 350, 190, P.teal, 2)
  b += pol6DRect(180, 192, 220, 40, P.white, P.ink, 1.8, 8)
  b += pol6DTxt(290, 217, '29 + 18 = 47', 12.5, P.ink, 'middle', '700')
  return pol6DSvg(560, 240, aria, b)
}

// Solution figure S3 — the 106th date chain
const pol6DSol3 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(280, 24, 'The 106th’s September chain, 2023', 12, P.ink, 'middle', '700')
  b += pol6DLine(50, 100, 510, 100, P.ink, 2.4)
  const stops = [
    { x: 90, ring: P.teal, date: '20 Sep 2023', event: 'the Lok Sabha' },
    { x: 190, ring: P.teal, date: '21 Sep 2023', event: 'the Rajya Sabha' },
    { x: 290, ring: P.teal, date: '28 Sep 2023', event: 'the assent' },
    { x: 460, ring: P.amber, date: '16 Apr 2026', event: 'commencement' },
  ]
  stops.forEach((s, i) => {
    b += pol6DDot(s.x, 100, s.ring, 5)
    if (i < stops.length - 1) {
      const long = i === stops.length - 2
      b += pol6DLine(s.x + 10, 100, stops[i + 1].x - 10, 100, long ? P.amber : P.teal, 2, long ? '4 4' : undefined)
    }
    b += pol6DTxt(s.x, 74, s.date, 10.5, P.ink, 'middle', '700')
    b += pol6DTxt(s.x, 124, s.event, 9.8, P.mid)
  })
  b += pol6DTxt(280, 156, 'assent to commencement: 2023 into 2026, with the delimitation ahead', 10, P.mid)
  return pol6DSvg(560, 170, aria, b)
}

const pol6DBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'A constitution that could never be changed would be a museum piece, and a constitution that could be changed by any afternoon’s majority would be no constitution at all. The Indian framers steered between those two rocks in Part XX of the text, where a single article — Article 368 — sets out the power of Parliament to amend the Constitution and the procedure for exercising it. Amendment is therefore not an attack on the constitution but one of its own procedures, written into the document the way the legislature and the courts are. The question this lesson keeps asking is a design question: how heavy did the framers make the door, and what have decades of pushing done to it?' },
  { kind: 'para', text: 'And it keeps a census, because the census is the headline fact. As of the verified register of 2026-12-25, the Constitution has been amended by 107 amendment acts, from the 1st Amendment Act of 1951 to the 107th of 2026. Twenty-three of those acts are landmark enough to earn a name and a one-line story in this lesson, and the rest keep the register running between them. Every number in this lesson is pinned to that verified register; nothing else is counted.' },
  { kind: 'callout', tone: 'insight', title: 'The census as a study tool', text: 'Reading 107 acts one by one would teach little; reading the twenty-three landmarks in order teaches almost everything. The acts cluster into a few plots — the early tuning of a new text, the emergency-era power struggle, the local-government architecture of 1992, and the social turn of the last decade. Learn the plots and the census holds together; learn the two-limb majority and every plot becomes checkable arithmetic.' },
  { kind: 'heading', text: 'Why the amending power is a design question' },
  { kind: 'para', text: 'Every written constitution must decide how tightly to bind its own future. Make the text too rigid and it fossilizes: the polity outgrows the document, and the document becomes an obstacle honoured in the breach. Make it too loose and it stops being higher law: each temporary majority rewrites the rules that were supposed to restrain it, and citizens can no longer rely on any guarantee for longer than one session of parliament. The amending clause is therefore the constitution’s own thermostat — the device that keeps the text neither frozen nor melting.' },
  { kind: 'para', text: 'The Indian design sits deliberately in the middle of the world’s range. It rejects the British extreme, where Parliament may remake any rule by an ordinary statute with no special procedure at all, and it rejects the American extreme, where an amendment routinely needs supermajorities at two levels of government. Article 368 instead asks for a heavier majority inside Parliament for most changes, and adds a federal gate only for the items that touch the union-state balance. The middle position is not an accident; it is the same balance the framers struck between flexibility and supremacy when they wrote the rest of the text — the making and the salient features are that story’s opening, and the basic-structure limit is its courtroom sequel, carried in the prerequisite lessons.' },
  { kind: 'para', text: 'One negative point belongs here, because examinations love it: the amending power under Article 368 is not a fresh constituent power. It is a power created and confined by the Constitution itself, exercised by ordinary institutions through a prescribed procedure. What that confinement amounts to in hard cases — whether the amending body can touch the text’s own foundations — was fought out in the case law your prerequisite lesson carried. This lesson’s census supplies the statutory record on which those cases sat: every act numbered below is a use of the power whose limits the courts were defining.' },
  { kind: 'heading', text: 'Article 368 and the special majority' },
  { kind: 'para', text: 'The engine of the article is a special majority, and it has two limbs that must both be cleared. An amendment bill may be introduced in either House of Parliament; there is no provision for a joint sitting, so each House must carry the bill on its own. To pass, the bill needs a majority of the total membership of each House — counted on the House’s full strength, whoever is absent or vacant — and, at the same division, a majority of not less than two-thirds of the members present and voting. Either limb alone is an ordinary event in parliamentary life; both together are the special majority.' },
  { kind: 'para', text: 'The two limbs pull in different directions, and that is the point of having both. The total-membership limb makes absence expensive: a faction cannot steal an amendment through a thinly attended sitting, because the absent seats still count against it. The present-and-voting limb makes abstention expensive in a different way, since the two-thirds is computed only on those who actually vote, so a party must put its members into the lobbies rather than merely keep them away from the other side. A bill that clears both has carried a real consensus of the House, not a procedural accident.' },
  { kind: 'callout', tone: 'definition', title: 'The special majority (Article 368)', text: 'An amendment bill must be passed in each House of Parliament by a majority of the total membership of that House and by a majority of not less than two-thirds of the members present and voting. Both limbs must be cleared in both Houses; where the thresholds differ, the effective floor is the higher one.' },
  { kind: 'equation', latex: '\\text{effective floor} = \\max\\left(\\left\\lfloor \\tfrac{N}{2} \\right\\rfloor + 1,\\ \\left\\lceil \\tfrac{2P}{3} \\right\\rceil\\right)', note: 'N is the total membership of the House and P the members present and voting; the bill must clear both limbs, so the binding threshold is the larger of the two.' },
  { kind: 'example', title: 'Illustration — the special majority in a hypothetical House', steps: [
    'Split the special majority into its two limbs: the total-membership limb and the present-and-voting limb.',
    'Take a hypothetical House with a total membership of 400, and suppose all 400 are present and voting.',
    'Now the total-membership limb: a majority of 400 is 201, since 200 is a tie and a tie is not a majority.',
    'So the present-and-voting limb: two-thirds of 400 present and voting is 266.67, which rounds up to 267 votes.',
    'Check which limb governs: the bill needs both, so the effective floor is the larger, 267.',
  ], answer: '267 votes in favour — the two-thirds limb governs when the House sits full' },
  { kind: 'para', text: 'Only after both Houses carry the bill does it go to the President; since the 24th Amendment of 1971 restored the amending power against the courts’ earlier narrowing, the President’s assent to a constitutional amendment bill follows the passage as part of the settled procedure rather than standing as a discretionary gate. The bill then becomes an amendment act, and the Constitution stands amended. Notice what the procedure does not contain: there is no referendum, no separate constituent assembly, and — for the general run of amendments — no consultation of the states at all. The weight sits entirely in the two-limb majority, which is why every argument about amendment in India is finally an argument about what that majority may do.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle: the two limbs', text: 'The single most-tested line of this lesson is the two-limb majority: majority of the total membership of each House plus two-thirds of the members present and voting. Write both limbs — a one-limb answer, plain two-thirds or plain half, scores half the point. The second most-tested line: an amendment bill cannot be decided at a joint sitting of the Houses; each House must pass it independently, which is why a hostile second chamber can hold up any amendment.' },
  { kind: 'heading', text: 'The three routes to change' },
  { kind: 'para', text: 'The first habit to build is that not every constitutional change runs through Article 368. The Constitution’s own text sends some changes down a lighter track, because what they alter is territorial or administrative rather than a redistribution of power. Figure F1 sorts any proposal by a single question — what is being touched? — and the answer routes it to one of three tracks. Once the sort is automatic, any act in the census can be filed in seconds.' },
  { kind: 'figure', caption: 'The three amendment routes as a decision flow: the simple-majority track outside Article 368, the special-majority body of the article, and the federal items that add ratification by half the state legislatures', svg: pol6DFig1({ aria: 'Decision flow sorting constitutional changes into three routes: simple majority outside Article 368, special majority, and special majority plus ratification by half the state legislatures' }) },
  { kind: 'list', marker: 'roman', items: [
    'Route one — the simple-majority track, outside Article 368 altogether: changes made by ordinary legislation, such as the creation of new states under Articles 2 to 4, citizenship, and salaries and allowances. These alter the text or its operation, but Article 368 does not govern them.',
    'Route two — the special-majority track of the Article 368 body: the general run of amendments, carried in each House by the two-limb majority and then assented to, with no reference to the states.',
    'Route three — the special majority plus ratification by half the state legislatures: the federal items, where the states must consent because the change would alter the union-state balance itself.',
  ] },
  { kind: 'para', text: 'The federal list of route three is worth memorising as a set, because it is short and closed. An amendment touching the election of the President (Articles 54 and 55), the extent of the executive power of the Union and the states (Articles 73 and 162), the chapters on the judiciary, the distribution of legislative power in the Seventh Schedule, the representation of states in Parliament (Articles 80 and 81, with the Fourth Schedule’s allocation), or Article 368 itself cannot pass without ratification by the legislatures of half the states. The ratification is a resolution of the state legislature, not an election; no time limit is prescribed for it. The logic is purely federal: these are the provisions on which the Union stands on the states or the states stand on the Union, and the partner in that arrangement is entitled to a voice before it is altered.' },
  { kind: 'callout', tone: 'warn', title: 'The classic error', text: 'Candidates routinely answer that every constitutional amendment needs the states’ ratification. That is wrong: the ratification limb of route three attaches only to the closed federal list. The 61st Amendment lowering the voting age, the 86th adding Article 21A and the 103rd’s economic-weakness quota all ran on route two — the special majority alone. Reserve route three for the President’s election, the extent of executive power, the judiciary chapters, the Seventh Schedule, the states’ representation and Article 368 itself.' },
  { kind: 'terms', items: [
    { term: 'special majority', def: 'The two-limb majority of Article 368: a majority of each House’s total membership plus two-thirds of the members present and voting, required in both Houses.' },
    { term: 'ratification', def: 'Route three’s federal gate: resolutions of the legislatures of half the states, required before the listed federal items can be amended.' },
    { term: 'simple-majority track', def: 'Route one: changes made by ordinary statute outside Article 368, such as new states under Articles 2 to 4, citizenship, and salaries and allowances.' },
    { term: 'the federal items', def: 'The short closed list — the President’s election, the extent of executive power, the judiciary chapters, the Seventh Schedule, the states’ representation and Article 368 itself — that cannot be amended without the states.' },
    { term: 'amendment act', def: 'The statute that results when an amendment bill has passed both Houses (and, where required, the states) and received the President’s assent; the census of this lesson counts these acts.' },
    { term: 'total membership', def: 'The full strength of a House, counted without regard to vacancies or absences; the first limb of the special majority runs on it.' },
    { term: 'present and voting', def: 'The members who actually vote on the division; the second limb’s two-thirds runs on this smaller, more honest number.' },
  ] },
  { kind: 'heading', text: 'The 42nd Amendment, 1976: the mini-constitution' },
  { kind: 'para', text: 'One act in the census is so large that commentators renamed it: the 42nd Amendment Act of 1976 is called the mini-constitution because in one stroke it remade parts of nearly every major institution. It came out of the Emergency years, when the executive wanted a text that could not be used to restrain it, and its breadth has never been matched. Reading the 42nd is reading the Constitution’s own list of its tender points, drawn up by the one actor with the votes to touch all of them at once.' },
  { kind: 'para', text: 'Four moves carry the label. The Preamble gained the words socialist, secular and integrity, tilting the text’s self-description toward the directive philosophy. A new Part IVA wrote fundamental duties for citizens into the Constitution, the mirror image of the fundamental rights. Article 31C — the 25th Amendment’s shield for legislation advancing the directive principles — was extended far beyond its original ground. And Article 368 itself was loaded with no-limitation clauses: the amending power was declared unlimited, and the validity of an amendment was withdrawn from judicial question.' },
  { kind: 'para', text: 'The scale was the message. A text that had taken a constituent assembly years of argument to agree was rewritten by a single session’s statute, by a government that could carry any division. The lesson the 42nd teaches is therefore not its content alone but its possibility: that the amendment route can be driven as a second constitution-making moment, with no partner and no gate. What happened next — in the courts and then in the 44th — is the other half of the story, and the reason this pair of acts is examined more than any other in the register.' },
  { kind: 'callout', tone: 'historical', title: 'Why “mini-constitution”', text: 'The name is the commentators’ shorthand for the act’s breadth of 1976: Preamble words, a new part for citizens’ duties, an extended shield for the directive principles, and self-protection clauses inside Article 368 — all in one statute. No other act in the register touches so many parts of the text at once. When a question names the mini-constitution, it means the 42nd.' },
  { kind: 'heading', text: 'The 44th Amendment, 1978: the correction' },
  { kind: 'para', text: 'The 44th Amendment Act of 1978 is the 42nd read backward, though not point for point. The first government after the Emergency used the same route-two majority to unwind the most dangerous of the pushes and to bolt new locks onto the text. Where the 42nd concentrated power, the 44th distributed it back — and the pair together is the strongest single demonstration that the amending power is a constitutional instrument and not a partisan weapon.' },
  { kind: 'para', text: 'The headline correction moves property down a tier. The right to property ceased to be a fundamental right and became a legal right under the new Article 300A, protected by ordinary law; the change closed the era in which property cases drove the amendment cycle. Alongside it, two articles were made non-suspendable: Articles 20 and 21 now stand even while an Emergency is in force, so the protections against conviction without law and against deprivation of life and personal liberty cannot be switched off by proclamation.' },
  { kind: 'para', text: 'The emergency architecture itself was rewired for safety. The safeguards written in 1978 include the written advice of the Cabinet before an Emergency is proclaimed, the replacement of internal disturbance by armed rebellion as the internal ground, and parliamentary approval renewed on a short fuse rather than granted for the long run. Each safeguard answers a specific abuse of the years that produced the 42nd, which is why the pair is best studied as one motion rather than two statutes. The see-saw diagram below lays the pushes against the answers.' },
  { kind: 'callout', tone: 'theorem', title: 'The pair as one motion', text: 'Study the 42nd and the 44th as a single see-saw. The Preamble’s new words and Part IVA’s duties from the 42nd stand to this day; the 31C extension was narrowed back toward the 25th’s original ground; the no-limitation clauses met the courts’ basic-structure line and the 44th’s rewiring. Figure F3 makes the exchange a single picture — a compact answer to any compare-the-two question.' },
  { kind: 'figure', caption: 'The 42nd-to-44th see-saw: the four pushes of 1976 against the corrections of 1978, with the words and duties standing and the extension and no-limitation clauses falling', svg: pol6DFig3({ aria: 'See-saw diagram with the 42nd Amendment pushes of 1976 on the left panel, the 44th Amendment answers of 1978 on the right panel, and a balance beam beneath' }) },
  { kind: 'heading', text: 'A century of amendments: the census at 107' },
  { kind: 'para', text: 'Set the register on one strip and the century becomes legible. From the 1st Amendment Act of 1951 — which added Article 31B and the Ninth Schedule and tightened the reasonable-restrictions clause — to the 107th of 2026, the acts arrive in waves rather than uniformly. The early decades tune a brand-new text; the middle decade fights over the amending power itself; the early 1990s build the local-government storey; the last years legislate social and fiscal design. Figure F2 seats the landmark acts on that spine.' },
  { kind: 'figure', caption: 'The 107-act century strip, 1951 to 2026, with the landmark acts seated on the spine and the register’s verified total of 107 amendment acts as end note', svg: pol6DFig2({ aria: 'Timeline strip of amendment acts from the 1st of 1951 to the 107th of 2026 with landmark acts seated above and below the spine and era bands' }) },
  { kind: 'para', text: 'The waves have a mechanical explanation. Amendments are expensive — a two-limb majority in both Houses, and a federal gate where the union-state balance is touched — so the cost is spent only on problems that ordinary legislation cannot solve. When a problem is constitutional in kind (the age of voting, the status of local bodies, the distribution of tax powers, the reservation of seats), an amendment appears; when it is merely political, ordinary statutes absorb it. The census at 107 is therefore not a score of instability but a record of the questions that, decade by decade, could only be answered by moving the text itself.' },
  { kind: 'para', text: 'Keep the census law in view: the register stands at 107 amendment acts as verified on 2026-12-25, and this lesson introduces no other count. Twenty-three acts earn landmark status in the table below; the remaining acts of the register are the quiet plumbing — extensions of reservation windows and schedule repairs — that keep the text serviced between the landmarks. A reader who can name the waves, the two-limb majority and the landmark twenty-three already carries most of the examinable census.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle: quoting the census', text: 'Quote the census exactly: 107 amendment acts, verified 2026-12-25, running from the 1st of 1951 to the 107th of 2026. Do not quote a different total from an older book — the register moves — and do not invent precision beyond the table’s twenty-three landmarks. If a question asks how many amendments there have been, the answer is 107 amendment acts; if it asks which matter most, answer from the landmark list in order.' },
  { kind: 'heading', text: 'The landmark acts, twenty-three in order' },
  { kind: 'para', text: 'The table below is the census’s backbone, and it rewards a particular way of reading: act, year, verb. Each row carries a number, a year and a single thing the act did, because that triple is what every examination wants and what memory actually holds. Read down the year column and the waves of Figure F2 reappear; read down the third column and the Constitution’s agenda decade by decade reappears. Twenty-three rows carry the whole story.' },
  { kind: 'table', caption: 'The landmark census: 23 amendment acts in order, from the 1st of 1951 to the 107th of 2026', head: ['Act', 'Year', 'What it did'], rows: [
    ['1st', '1951', 'Article 31B and the Ninth Schedule added; the reasonable-restrictions clause tightened'],
    ['7th', '1956', 'the states reorganised; the schedule map redrawn'],
    ['24th', '1971', 'the amending power restored after the courts’ narrowing'],
    ['25th', '1971', 'Article 31C: a shield for legislation advancing the directives'],
    ['26th', '1971', 'the privy purses and the princes’ privileges ended'],
    ['42nd', '1976', 'the mini-constitution: Preamble words, Part IVA duties, 31C extended, no-limitation clauses in Article 368'],
    ['44th', '1978', 'the correction: property a legal right under Article 300A; Articles 20 and 21 non-suspendable; the emergency safeguards'],
    ['52nd', '1985', 'the anti-defection law; the Tenth Schedule added'],
    ['61st', '1989', 'the voting age lowered from 21 to 18'],
    ['73rd', '1992', 'panchayats: Part IX and the Eleventh Schedule’s 29 subjects'],
    ['74th', '1992', 'municipalities: Part IXA and the Twelfth Schedule’s 18 subjects'],
    ['86th', '2002', 'Article 21A: free and compulsory education for ages 6 to 14'],
    ['91st', '2003', 'the Council of Ministers capped at 15% of the House'],
    ['97th', '2011', 'cooperatives: Article 43B and the right to form them'],
    ['99th', '2014', 'the NJAC for judicial appointments — struck down by the Court in 2015'],
    ['100th', '2015', 'the India-Bangladesh boundary treaty given effect'],
    ['101st', '2016', 'the GST: Articles 246A, 269A and 279A; act September 2016, regime live 1 July 2017'],
    ['102nd', '2018', 'the NCBC raised to constitutional status'],
    ['103rd', '2019', 'the 10% EWS quota: Articles 15(6) and 16(6)'],
    ['104th', '2020', 'the SC/ST reservation extended; the Anglo-Indian nominated seats ended'],
    ['105th', '2021', 'the states’ power to identify OBCs restored'],
    ['106th', '2023', 'women’s reservation: Articles 330A and 332A; commenced 16 April 2026'],
    ['107th', '2026', 'the delimitation path: the seat-distribution freeze to 2051, boundaries on the 2011 census'],
  ] },
  { kind: 'para', text: 'Three clusters organize the table for recall. The 1971 trilogy — the 24th, the 25th and the 26th — is one political argument in three statutes: the amending power restored, the directives shielded, the princes’ privileges ended. The 1976-and-1978 pair is the see-saw you have already studied. And the run from the 99th of 2014 to the 107th of 2026 is the modern register: appointments fought to the Court and back, a boundary settled with a neighbour, a nationwide tax, quotas extended and restored, and the representation questions that ended the list so far. Between the clusters sit the service acts — the 52nd’s anti-defection law, the 61st’s voting age, the 91st’s ministerial cap — each one line each, each one route.' },
  { kind: 'example', title: 'Illustration — filing three acts by route', steps: [
    'Split the three acts by what they touch: the 61st and its voting age, the 52nd and its anti-defection law, the 42nd and its sweep.',
    'Take the 61st: the voting age sits in the Article 368 body, away from the federal list, so route two — the special majority alone — carried it.',
    'Take the 52nd: the Tenth Schedule and the articles around defection likewise touch no federal item, so route two again.',
    'Take the 42nd: it amended Article 368 itself and the Seventh Schedule, both on the federal list, so route three — the special majority plus ratification by half the state legislatures — applied.',
    'Check the filing habit: act, year, then route; the route explains why the votes and the states differed.',
  ], answer: 'the 61st and the 52nd travelled route two; the 42nd travelled route three' },
  { kind: 'heading', text: 'Local government: the 73rd and the 74th, 1992' },
  { kind: 'para', text: 'Before 1992, local government in India lived at the mercy of the states. Panchayats and municipalities were created and dissolved by ordinary state statutes; their elections were held or withheld at the state government’s pleasure, and their terms collapsed with the state politics that hosted them. The 73rd and the 74th Amendment Acts of 1992 answered that fragility in the only language the Constitution speaks: they wrote the third tier directly into the text, with its own part, its own schedule and its own election discipline.' },
  { kind: 'figure', caption: 'The 73rd and 74th architecture of 1992: Part IX with the Eleventh Schedule’s 29 subjects for the panchayats, Part IXA with the Twelfth Schedule’s 18 subjects for the municipalities, and the 29 + 18 = 47 census', svg: pol6DFig4({ aria: 'Two-panel architecture of the 73rd and 74th Amendments with Part IX and the Eleventh Schedule, Part IXA and the Twelfth Schedule, and the 47-subject census' }) },
  { kind: 'para', text: 'The architecture is symmetrical, and Figure F4 draws the symmetry deliberately. Part IX gives the panchayats their constitutional floor — the gram sabha, direct elections, reserved seats, devolution by law — and the Eleventh Schedule lists 29 subjects for them. Part IXA gives the municipalities the same treatment for urban bodies, and the Twelfth Schedule lists 18 subjects for them. The local-subject census is therefore 29 + 18 = 47, a number the examination paper asks directly and often. One statute added a storey to the Constitution’s federal building; the other added the urban flat; both were needed before the tier could bear weight.' },
  { kind: 'callout', tone: 'insight', title: 'Why a schedule of subjects', text: 'A schedule, in this architecture, is the promise of work. Listing 29 subjects for the panchayats and 18 for the municipalities tells the state legislatures what the third tier is for, even where the actual transfer of power remains a matter of state law. The amendment created the frame; the schedules named the job — and the 47-subject census is the shortest honest summary of both.' },
  { kind: 'heading', text: 'The recent register: rights, taxes and representation' },
  { kind: 'para', text: 'The modern acts read as one social ledger. The 86th Amendment of 2002 made free and compulsory education for ages 6 to 14 a right under the new Article 21A, moving education from aspiration to enforceable claim. The 91st Amendment of 2003 capped the Council of Ministers at 15% of the House, closing the door on ministries grown for patronage. The 97th Amendment of 2011 wrote cooperatives into the text through Article 43B, giving that economy a constitutional hook. Each is a small statute with a large sentence behind it: what the polity decided it owed, or refused to allow.' },
  { kind: 'para', text: 'The appointments arena shows the register’s drama. The 99th Amendment of 2014 created the NJAC to replace the collegium in judicial appointments — and the Court struck it down in 2015, holding it against the independence of the judiciary. The 102nd Amendment of 2018 gave the NCBC constitutional status, and the 105th Amendment of 2021 restored the states’ power to identify OBCs after the 102nd had briefly centralised it. Amend, review, re-amend: the register here is a conversation between Parliament and the Court, conducted in the grammar your prerequisite lesson calls the basic structure.' },
  { kind: 'para', text: 'The fiscal and social cluster completes the run. The 100th Amendment of 2015 gave effect to the India-Bangladesh boundary treaty, trading enclaves with a neighbour by constitutional text. The 101st Amendment of 2016 wrote the GST into the Constitution — Articles 246A, 269A and 279A — with the act passed in September 2016 and the regime live on 1 July 2017. The 103rd Amendment of 2019 added the 10% EWS quota through Articles 15(6) and 16(6), the first reservation on economic weakness. The 104th Amendment of 2020 extended the SC/ST reservation while ending the Anglo-Indian nominated seats. Each required the special majority; each, in the census’s grammar, moved something that ordinary legislation could not.' },
  { kind: 'callout', tone: 'warn', title: 'Struck, not repealed', text: 'Keep the 99th’s fate precise: the Court struck the NJAC amendment down in 2015, which is different from Parliament repealing it. An amendment repealed by Parliament would be a new act amending the Constitution again; an amendment struck down is judicial review of the amending power itself — the prerequisite lesson’s basic-structure doctrine in action. The 99th is the register’s cleanest exhibit of that review, and the 102nd-to-105th exchange shows Parliament adjusting after the Court’s lines were drawn.' },
  { kind: 'heading', text: 'The 106th Amendment, 2023: women’s reservation' },
  { kind: 'para', text: 'The 106th Amendment Act carries the census’s most-watched dates. The Lok Sabha passed it on 20 September 2023; the Rajya Sabha passed it the next day, on 21 September 2023; the President’s assent came on 28 September 2023. Three dates in one September — and each is examinable separately, because the chain shows a bill moving through both Houses and to assent inside a single week. The special majority was on display: both limbs, in both Houses, without a federal gate.' },
  { kind: 'para', text: 'The machinery is precise. The act inserts Article 330A for seats reserved for women in the Lok Sabha and Article 332A for the state assemblies, and Article 334A gives the arrangement its span: the reservation runs for 15 years from commencement. The act commenced on 16 April 2026, so the span is now running. One third of the seats — including, within that share, seats for the SC/ST communities as the articles arrange them — is the size of the reservation the two new articles carry.' },
  { kind: 'para', text: 'The operational path is where the 107th enters. The one-third seats become operative after the coming delimitation — the redrawing of constituency boundaries and the refilling of the states’ seat shares that had been frozen since 1971. The reservation was therefore enacted in 2023, commenced in 2026, and still awaits the delimitation that turns it into filled seats. The relay is the examinable design: one act creates the right, the next act schedules its operation, and neither alone could have done both jobs.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle: the date chain, honestly dated', text: 'Chain the dates in order and label each: 20 September 2023, the Lok Sabha; 21 September 2023, the Rajya Sabha; 28 September 2023, presidential assent; 16 April 2026, commencement (all as verified for this census on 2026-12-25). The classic trap swaps assent for commencement — assent makes the act, commencement starts its span under Article 334A. Another trap assigns the act to route three; the 106th rode route two, because seat reservation in the Houses is not on the federal list.' },
  { kind: 'heading', text: 'The 107th Amendment, 2026: the delimitation path' },
  { kind: 'para', text: 'The 107th Amendment Act of 2026 is the delimitation partner the reservation was waiting for. It extends the statewise seat-distribution freeze to 2051 and puts constituency boundaries on the 2011 census; the freeze that began on the 1971 census therefore runs 80 years. The act also shows its federal credentials in its own record: the Lok Sabha passed it by 363 to 166 and the Rajya Sabha by 177 to 65, and it was ratified by half the state assemblies on 10 December 2026 before assent on 12 December 2026. Ratification by the assemblies is the route-three signature — the states’ representation in Parliament is exactly the item the freeze touches.' },
  { kind: 'figure', caption: 'The 106th-to-107th relay: the September 2023 passage and assent, the 16 April 2026 commencement, the coming delimitation on the 2011 census, and the 2051 freeze horizon', svg: pol6DFig5({ aria: 'Relay timeline from the 106th passage dates of September 2023 through the 16 April 2026 commencement to the delimitation and the 2051 freeze horizon' }) },
  { kind: 'para', text: 'Read the relay whole, as Figure F5 draws it. The 106th’s path — passage, assent, commencement — is complete; the 107th’s contribution is the horizon: a delimitation whose boundaries rest on the 2011 census, and a freeze on the states’ seat shares that now runs to 2051. Within that arrangement the one-third seats find their constituencies, and the reservation becomes arithmetic. The design question underneath is delicate — freezing seat shares protects the states from a pure population headcount, while the census’s growth makes constituencies unequal — and the 107th is the register’s answer for the next quarter-century.' },
  { kind: 'para', text: 'The census closes, for now, with the 107th: the register stands at 107 amendment acts as verified on 2026-12-25, and every new act will enter the same count. The two newest statutes together carry the register’s latest lesson — that representation is the hardest thing to amend, because it sits on the federal list, and that the hardest amendments are done by relay, one act to create, one to schedule. Hold the 107 count, the 47 local subjects, the two-limb majority and the relay dates, and this lesson’s census is yours.' },
  { kind: 'formula', name: 'The special majority, both limbs', latex: '\\max\\left(\\left\\lfloor \\tfrac{N}{2} \\right\\rfloor + 1,\\ \\left\\lceil \\tfrac{2P}{3} \\right\\rceil\\right)', note: 'N is the total membership of each House, P the members present and voting; the bill must clear both limbs in both Houses, so the binding threshold is the larger.' },
  { kind: 'formula', name: 'The ratification gate', latex: '\\text{states consenting} \\geq \\tfrac{S}{2}', note: 'Only for the federal items: the President’s election (Articles 54 and 55), executive power (Articles 73 and 162), the judiciary chapters, the Seventh Schedule, the states’ representation (Articles 80 and 81 with the Fourth Schedule) and Article 368 itself.' },
  { kind: 'formula', name: 'The local-subject census', latex: '29 + 18 = 47', note: 'The Eleventh Schedule’s 29 panchayat subjects plus the Twelfth Schedule’s 18 municipality subjects, both added by the 73rd and the 74th of 1992.' },
  { kind: 'formula', name: 'The freeze horizon', latex: '1971 + 80 = 2051', note: 'The 107th extends the statewise seat-distribution freeze on the 1971 census to 2051 — the 1971 freeze runs 80 years — while Article 334A gives the women’s reservation its 15-year span from the 16 April 2026 commencement.' },
  { kind: 'quiz', title: 'Quiz: the census in five questions', items: [
    { q: 'The Article 368 special majority requires an amendment bill to be passed in each House by:', options: [
      'a simple majority of the members present and voting',
      'a majority of the total membership of the House plus two-thirds of the members present and voting',
      'two-thirds of the total membership of the House, whoever attends',
      'a majority in a joint sitting of both Houses',
      'half the state legislatures’ consent in every case',
    ], answer: 1, explain: 'The special majority is the two-limb test: a majority of the total membership — the full strength, with absentees and vacancies still counted — plus not less than two-thirds of those present and voting, in each House separately. Option 0 is the ordinary legislative majority; option 2 mistakes the denominator of the second limb; option 3 is impossible, since no joint sitting sits for amendment bills; option 4 folds the federal gate into every amendment, when ratification attaches only to the closed federal list.' },
    { q: 'Which change must clear the federal gate — the special majority plus ratification by half the state legislatures?', options: [
      'a redistribution of the states’ seats in Parliament under Articles 80 and 81 with the Fourth Schedule',
      'the creation of a new state under Articles 2 to 4',
      'a change to the law of citizenship',
      'an adjustment of salaries and allowances',
      'a new chapter of fundamental duties in Part IVA',
    ], answer: 0, explain: 'The states’ representation in Parliament sits on the short federal list, so any amendment touching it needs resolutions of half the state legislatures — the 107th’s ratification on 10 December 2026 is the pattern. Options 1 to 3 run on route one, outside Article 368, by ordinary statute. Option 4 ran on route two when the 42nd added Part IVA in 1976; duties touch no federal item.' },
    { q: 'Which one of these belongs to the 44th Amendment of 1978 rather than to the 42nd of 1976?', options: [
      'the Preamble’s words socialist, secular and integrity',
      'the fundamental duties of Part IVA',
      'the widening of Article 31C beyond its original ground',
      'the no-limitation clauses bolted into Article 368',
      'property made a legal right under Article 300A',
    ], answer: 4, explain: 'The 44th moved property down from a fundamental right to a legal right under the new Article 300A, and made Articles 20 and 21 non-suspendable in an Emergency. Options 0 to 3 are all pushes of the 42nd’s mini-constitution — the Preamble words and the duties still stand, while the 31C widening and the no-limitation clauses were later narrowed and met the courts’ basic-structure line.' },
    { q: 'The 106th Amendment received the President’s assent on:', options: [
      '28 September 2023, after passage in both Houses on 20 and 21 September',
      '20 September 2023, the Lok Sabha’s day',
      '21 September 2023, the Rajya Sabha’s day',
      '16 April 2026, the day the act commenced',
      '12 December 2026, the 107th’s assent day',
    ], answer: 0, explain: 'The chain runs 20 September 2023 (the Lok Sabha), 21 September 2023 (the Rajya Sabha), 28 September 2023 (assent). Assent made the act; commencement came later, on 16 April 2026, starting the 15-year span of Article 334A. Option 4 is the 107th’s assent date, a different act altogether. All dates verified for this census on 2026-12-25.' },
    { q: 'As verified on 2026-12-25, the census of amendment acts stands at:', options: [
      'the 42nd of 1976, after which the mini-constitution closed the register',
      '101, because the GST was the last structural change',
      '104, because the Anglo-Indian seats ended the list',
      '107 amendment acts, the newest being the 107th delimitation-path act of 2026',
      'no fixed number, since Article 368 forbids counting the register',
    ], answer: 3, explain: 'The verified register runs from the 1st of 1951 to the 107th of 2026 and stands at 107 amendment acts. The 42nd did not close anything — the 44th followed it, and the register continued through the 101st, the 104th, the 106th and the 107th. Nothing in Article 368 forbids counting; the census is this lesson’s headline fact.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on the amendments’ census', sets: [
    { level: 'L1', questions: [
      { q: 'State the two limbs of the Article 368 special majority, and say in how many Houses each must be cleared.', solution: [
        'Split the majority into its two limbs: the full-strength limb and the voting limb.',
        'Take the first: a majority of the total membership of each House — the House’s full strength, with absentees and vacancies still counted.',
        'Take the second: not less than two-thirds of the members present and voting, computed only on those who actually vote.',
        'Check the Houses: both limbs must be cleared in each House separately, since no joint sitting sits for amendment bills.',
      ], answer: 'a majority of each House’s total membership plus two-thirds of those present and voting — both limbs, in both Houses' },
      { q: 'Name the three routes a constitutional change may take, with one example on each.', solution: [
        'Split the routes by what is touched: outside Article 368, the article’s body, and the federal items.',
        'Take route one: changes made by ordinary statute — new states under Articles 2 to 4, citizenship, salaries and allowances.',
        'Take route two: the Article 368 body, carried by the special majority — the voting age of the 61st is the clean example.',
        'Take route three: the federal items — the President’s election, executive power, the judiciary chapters, the Seventh Schedule, the states’ representation, Article 368 itself — the special majority plus ratification by half the states.',
      ], answer: 'route one: ordinary statute (new states, citizenship, salaries); route two: the special majority; route three: the special majority plus half the state legislatures' },
    ] },
    { level: 'L2', questions: [
      { q: 'Distinguish the total-membership limb from the present-and-voting limb by the trick each is built to defeat.', solution: [
        'Split the two limbs by their denominators: the House’s full strength against those who actually vote.',
        'Take the first: because the denominator is the total membership, absence cannot help a bill — the absent seats still count against it, so the thin-house trick fails.',
        'Take the second: because the denominator is the members present and voting, supporters must actually divide in the House; the two-thirds asks for breadth of conviction, not mere numbers on the rolls.',
        'Check the pair together: a bill must win over most of the House’s full strength and most of those who argued the day.',
      ], answer: 'the full-strength limb defeats the thin-house trick; the voting limb demands a real division among those present' },
      { q: 'List the federal items that require ratification by half the state legislatures, and give the act in this census whose record shows the gate at work.', solution: [
        'Split the list into its members: the President’s election (Articles 54 and 55), the extent of executive power (Articles 73 and 162), the judiciary chapters, the Seventh Schedule, the states’ representation (Articles 80 and 81 with the Fourth Schedule), and Article 368 itself.',
        'Take the procedure: ratification means resolutions of the legislatures of at least half the states, in addition to the special majority in both Houses.',
        'Take the exhibit: the 107th of 2026, which touches the states’ seat shares, was ratified by half the assemblies on 10 December 2026 before assent on 12 December 2026.',
        'Check the negative: any amendment avoiding all of those items rides route two with no reference to the states at all.',
      ], answer: 'the federal items listed above; the 107th’s ratification by half the assemblies on 10 December 2026 shows the gate at work' },
      { q: 'The 24th, the 25th and the 26th Amendments all carry the year 1971. State what each did and why they read as one argument.', solution: [
        'Split the trilogy by its three verbs: restore, shield, end.',
        'Take the 24th: the amending power was restored after the courts’ narrowing of Article 368.',
        'Take the 25th: Article 31C shielded legislation advancing the directive principles.',
        'Take the 26th: the privy purses and the princes’ privileges were ended.',
        'Check the unity: one programme — power recovered from the courts and the princes and pointed toward the directives — carried out in three statutes of one year.',
      ], answer: 'restore the amending power, shield the directives through 31C, end the privy purses — one programme in three 1971 acts' },
    ] },
    { level: 'L3', questions: [
      { q: 'Arithmetic check (hypothetical House): a House has a total membership of 400 and, at the division, 300 members are present and voting. Find the least number of aye votes that satisfies the special majority, and name the binding limb.', solution: [
        'Split the special majority into its two limbs and compute each.',
        'Take the total-membership limb: a majority of 400 is 201, since 200 ties and a tie is not a majority.',
        'Take the present-and-voting limb: two-thirds of 300 is 200.',
        'Now compare: the bill needs votes sufficient for both, so the floor is the larger, 201.',
        'Check the balance point: had 330 been present and voting, the second limb would have asked for 220 and bound instead — the binding limb is whichever is larger.',
      ], answer: '201 aye votes — the total-membership limb binds at this attendance', figures: [
        { caption: 'Both limbs drawn on bars: 201 ayes on the full-strength bar, 200 ayes on the present-and-voting bar, and the higher limb binding', svg: pol6DSol1({ aria: 'Two bars showing the total-membership limb needing 201 ayes of 400 seats and the present-and-voting limb needing 200 ayes of 300 voting members' }) },
      ] },
      { q: 'Explain the see-saw of the 42nd and the 44th as evidence that the amending power is itself a constitutional instrument.', solution: [
        'Split the pair into push and answer: what the 42nd of 1976 did, and what the 44th of 1978 did with the same special majority.',
        'Take the push: the Preamble’s words, Part IVA’s duties, the widening of Article 31C, and the no-limitation clauses in Article 368.',
        'Take the answer: property made a legal right under Article 300A, Articles 20 and 21 made non-suspendable, and the emergency safeguards rewritten.',
        'Now the evidence: one identical procedure carried both the crowbar and the repair kit, so the instrument can correct its own misuse without any actor stepping outside the text.',
        'Check what stayed: the Preamble words and the duties remain; the extension and the no-limitation clauses did not — the see-saw shows the Constitution regulating itself.',
      ], answer: 'the same route-two majority pushed in 1976 and corrected in 1978 — self-correction by amendment is the proof the power is constitutional' },
      { q: '(Exam-style, honestly dated to the verified census of 2026-12-25.) The register stands at 107 amendment acts from the 1st of 1951 to the 107th of 2026. Find the average number of amendment acts per year over that span, and give one caution about the figure.', solution: [
        'Split the task: a total, a span, and the division between them.',
        'Take the span: from 1951 to 2026 is 2026 − 1951 = 75 years.',
        'Take the division: 107 ÷ 75 ≈ 1.43 amendment acts per year.',
        'So the average is about 1.43 acts per year over the 75-year span.',
        'Check the caution: the average hides the waves — the acts arrive in bursts such as the 1971 trilogy and the 1976-and-1978 pair, and an average says nothing about which acts mattered.',
      ], answer: 'about 1.43 amendment acts per year over the 75-year span, with the wave caution attached' },
    ] },
    { level: 'L4', questions: [
      { q: '(Exam-style, honestly dated.) Chain the 106th Amendment’s dates in order — passage in both Houses, assent, commencement — and state what began at the last of them.', solution: [
        'Split the chain into its four stations: the Lok Sabha, the Rajya Sabha, the assent, the commencement.',
        'Take the first two: the Lok Sabha passed the act on 20 September 2023 and the Rajya Sabha on 21 September 2023.',
        'Take the third: the President’s assent came on 28 September 2023, making the bill an amendment act.',
        'Take the fourth: the act commenced on 16 April 2026, and at that point the 15-year span of Article 334A began to run.',
        'Check the trap: assent makes the act; commencement starts the span — do not swap them. The one-third seats await the coming delimitation, the 107th’s contribution.',
      ], answer: '20 September 2023, 21 September 2023, 28 September 2023, then 16 April 2026 — commencement, when the 334A span began', figures: [
        { caption: 'The September 2023 chain from the Lok Sabha through the Rajya Sabha to assent, then the long gap to the 16 April 2026 commencement', svg: pol6DSol3({ aria: 'Date chain of the 106th Amendment: 20 September 2023, 21 September 2023, 28 September 2023 and the 16 April 2026 commencement' }) },
      ] },
      { q: '(Exam-style.) Name the articles the 101st Amendment wrote into the Constitution, the route it took, and the two dates that separate the act from the regime.', solution: [
        'Split the question: the articles, the route, the two dates.',
        'Take the articles: the 101st wrote Articles 246A, 269A and 279A — the GST’s legislative competence, its inter-state levy and its council.',
        'Take the route: the act reached the federal balance, so it rode the special majority plus the states’ ratification — the federal gate in action.',
        'Take the dates: the act was passed in September 2016; the regime went live on 1 July 2017.',
        'Check the gap: nine months from statute to regime — the time the council and the machinery needed to stand up.',
      ], answer: 'Articles 246A, 269A and 279A; the federal gate; act September 2016, regime live 1 July 2017' },
      { q: 'Why did the 99th Amendment fall in 2015 while the 102nd stood — and what does the difference show about limits on the amending power?', solution: [
        'Split the two acts by what each reorganized: the judiciary’s appointments against a backward-classes commission.',
        'Take the 99th: the NJAC replaced the collegium, and the Court held in 2015 that it breached the independence of the judiciary — an element of the basic structure.',
        'Take the 102nd: giving the NCBC constitutional status reorganized a commission without touching that structure, so it stood.',
        'Now the principle: the amending power is wide but not unlimited; amendments that reach the Constitution’s identity can be struck by judicial review.',
        'Check the register’s pattern: Parliament adjusted afterward — the 105th of 2021 restored the states’ OBC identification, amending within the lines the Court had drawn.',
      ], answer: 'the 99th breached the basic structure’s judicial-independence element and fell; the 102nd stayed within it — the amending power is real but bounded' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate the 42nd’s no-limitation clauses: what did they claim, what met them, and what survives of the claim today?', solution: [
        'Split the clauses into their two claims: the amending power has no limitations, and an amendment’s validity cannot be questioned in any court.',
        'Take what met them: the courts’ basic-structure line — the amending power is wide but cannot destroy the Constitution’s identity — and the 44th’s wider rewiring of the text after the Emergency.',
        'Take the survival test: the Preamble’s words and Part IVA’s duties stand; the 31C extension was narrowed back toward the 25th’s ground; the no-limitation claim did not survive its collision with the basic structure.',
        'Hence the verdict: the clauses are the register’s clearest attempt to make the amendment route superior to the Constitution itself, and the system answered that the procedure and its limits are both constitutional.',
        'Check the exam use: pair this with the prerequisite lesson’s basic-structure material; this lesson supplies the statutory record — the acts on which the doctrine sat.',
      ], answer: 'the clauses claimed unlimited, unreviewable amendment; the basic-structure line and the 44th met them; the claim did not survive' },
      { q: 'Compute the local-subject census: name the two parts, the two schedules and their subject counts, and state the sum.', solution: [
        'Split the architecture by tier: the rural tier and the urban tier, both added in 1992.',
        'Take the rural tier: the 73rd wrote Part IX and added the Eleventh Schedule with 29 subjects for the panchayats.',
        'Take the urban tier: the 74th wrote Part IXA and added the Twelfth Schedule with 18 subjects for the municipalities.',
        'Now the sum: 29 + 18 = 47 subjects across the two schedules.',
        'Check the placement: the schedules are the work-lists of the third tier — the counts are asked directly, and the sum is the census’s smallest memorable number.',
      ], answer: 'Part IX with the Eleventh Schedule’s 29 subjects; Part IXA with the Twelfth Schedule’s 18; 29 + 18 = 47', figures: [
        { caption: 'The two schedules side by side with their subject counts and the 47-subject sum beneath', svg: pol6DSol2({ aria: 'Two schedule boxes, the Eleventh with 29 subjects and the Twelfth with 18, summing to 47' }) },
      ] },
    ] },
    { level: 'L6', questions: [
      { q: 'Design argument: the federal gate needs half the state legislatures, not a convention and not a referendum. Assess the gate as a federal safeguard — what it secures, and what it cannot secure.', solution: [
        'Split the assessment into securing and failing: what resolutions of half the legislatures guarantee, and what they leave open.',
        'Take what is secured: the federal items cannot move without the states’ formal consent, so the Union cannot unilaterally rewrite the President’s election, the executive reach, the courts, the Seventh Schedule, the states’ seats or Article 368 itself.',
        'Take the speed: resolutions are faster and cheaper than conventions or referendums, which fits a Constitution meant to be amendable in ordinary institutional time.',
        'Take what is not secured: half is not all — a bare majority of states can ratify a change the rest resent; party discipline can align state assemblies with the Union government; and no time limit forces a decision.',
        'Hence the balance: the gate is a consent mechanism, not a veto-proof one — strong enough to make unilateral federal rewriting impossible, light enough to have actually been used, as the 107th’s ratification of 10 December 2026 shows.',
      ], answer: 'the gate secures formal state consent at low cost but secures neither unanimity nor deliberation — a workable, used safeguard' },
      { q: '(Exam-style, honestly dated to the verified census of 2026-12-25.) The 106th created the women’s reservation and the 107th scheduled its operation. Trace the relay — passage, assent, commencement, delimitation, horizon — and argue why the design needed two acts rather than one.', solution: [
        'Split the relay into its stations: 20 and 21 September 2023 (the two Houses), 28 September 2023 (assent), 16 April 2026 (commencement), the coming delimitation on the 2011-census boundaries, and the freeze horizon of 2051.',
        'Take the 106th’s work: Articles 330A and 332A reserve one-third of the seats; Article 334A gives the arrangement a 15-year span from commencement; the act rode route two, the special majority alone.',
        'Take the 107th’s work: it extends the statewise seat-distribution freeze to 2051 and puts boundaries on the 2011 census — the states’ representation, so the federal gate applied, with ratification by half the assemblies on 10 December 2026 and assent on 12 December 2026.',
        'Now the argument: one act could not cleanly do both jobs — the reservation needed a route-two act, while the delimitation touches the federal list and demands the states; bundling them would have delayed the reservation behind ratification politics.',
        'Check the horizon: the 1971 freeze runs 80 years, to 2051 — the relay’s second leg is long by design, so the one-third seats arrive with a settled constituency map.',
      ], answer: 'two acts because two jobs: route two created the reservation, route three scheduled its delimitation — assent to horizon, 2023 to 2051' },
    ] },
  ] },
]

// LockIn Library — Political Science, chapter 6, lesson 6.4 (seat D, RUN 48 relaunch 2)
// 'The Amendments’ Census' — Article 368, the three routes, the 107-act register.

export const lessonPol604: Lesson = {
  id: 'pol-amendments-census',
  number: '6.4',
  title: 'The Amendments\u2019 Census',
  concepts: [
    'Article 368 the amendment procedure',
    'the three amendment routes',
    'the mini-constitution 42nd',
    'the 44th correction',
    'the landmark amendments',
    'the 106th women\u2019s reservation',
    'the census stands at 107',
  ],
  objectives: [
    'State the Article 368 special majority — the total-membership majority plus two-thirds of those present and voting — and why it differs from a simple majority.',
    'Sort any amendment into its route: simple majority outside Article 368, special majority, or special majority plus ratification by half the state legislatures.',
    'Recount the 42nd as the mini-constitution and the 44th as its correction, item by item.',
    'Walk the landmark census from the 1st of 1951 to the 107th of 2026 and place each act in one line.',
    'Trace the 106th women\u2019s reservation through its three September 2023 dates, Articles 330A and 332A, the 334A span and the 16 April 2026 commencement.',
    'Connect the 107th delimitation freeze to 2051 and the 2011-census boundaries as the reservation\u2019s operational path.',
  ],
  prerequisites: ['pol-constitution-making-features', 'pol-basic-structure-earned'],
  sources: ['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:gazette-106th', 'source:amendment-107th'],
  blocks: pol6DBlocks,
}

// CLOSED COMPLETE (seat D, RUN 48 relaunch 2): the skeleton first, then four
// tranches; quiz key [1, 0, 4, 0, 3]; exercise census 2/3/3/3/2/2 with three
// solution figures (S1 the two-thirds arithmetic, S2 the 29 + 18 = 47 census,
// S3 the 106th date chain) and five body figures F1 to F5; the census stands
// at 107 amendment acts, verified 2026-12-25 — no other precise counts or
// dates enter beyond the pinned register this contract carries.

export const chapter6: Chapter = {
  number: 6,
  slug: 'the-indian-constitution',
  title: 'The Indian Constitution',
  summary: 'The Indian text as politics: the historical underpinnings and evolution (the 1858-1947 acts compressed — the analytical register owned by Law and Legal Studies), the making (the Assembly’s craft), the salient features; the preamble’s keywords argued; the fundamental rights and duties with the DPSP’s balance; the basic-structure doctrine earned from Kesavananda; the amendments’ census — 107 acts, the 106th commenced 16 April 2026 and the 107th (December 2026) its delimitation path; and the working of the rights in the courts — the Laxmikanth-Basu arc with the NCERT Constitution-at-Work pedagogy.',
  status: 'complete',
  lessons: [lessonPol601, lessonPol602, lessonPol603, lessonPol604],
}
