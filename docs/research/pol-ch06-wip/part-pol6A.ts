import type { Lesson } from '../../../src/data/library/types'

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
