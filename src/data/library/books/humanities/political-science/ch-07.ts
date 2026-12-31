import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 7 "The Indian State at Work" (CLOSED COMPLETE by the
 * EXAM-GAP LANE RUN 62, 2026-12-31 — the ALL-SUBJECTS rotation slot 6:
 * humanities, the political-science book's seventh exam-gap chapter, on the
 * RUN-61 bank; seat A staged whole by the swarm (134/134), seats B-E
 * DIRECT-WRITTEN by the orchestrator per the empty-death ladder after two
 * full swarm waves returned empty with nothing staged (78/78, 93/93, 77/77,
 * 87/87)).
 *
 * The five lessons: 7.1 'The State and Its Theories' (pol701 — 134/134,
 * 7,782 words, the six families liberal/neo-liberal/Marxist/pluralist/
 * post-colonial/feminist on the one-axis derivation, the 3+4=7 function
 * ladder, the 42nd Amendment's 18 December 1976, key [1,0,4,1,2]);
 * 7.2 'The Federal Structure and Its Challenges' (pol702 — 78/78, the three
 * lists 97->100/66->61/47->52 with the 210->213 sums, the FC register to the
 * 16th (Panagariya, 41%, set up 31 December 2023, tabled 1 February 2026),
 * the GST Council's 1/3+2/3 with the 3/4 threshold, the 73rd/74th pair, the
 * Rs-100 walk 41+59, key [2,4,3,0,4]); 7.3 'The Union Executive and the
 * Parliament' (pol703 — 93/93, the 2022 ECI tally 4,803 = 771 + 4,032 with
 * Murmu 676,803 over quota 528,491 and margin 296,626, the three vetoes with
 * Zail Singh's 1986 pocket, the ordinance's six-week clock, the 15% cap ->
 * 81, the committee census 24x31=744, key [4,3,2,1,1]); 7.4 'The Judiciary
 * and Judicial Review' (pol704 — 77/77, the bench 1+33=34 by the 2019
 * amendment, the collegium born 1993 sized 1998 defended 16 October 2015,
 * the five doors + the curative attic (Rupa Ashok Hurra 2002), 25 High
 * Courts with the wider Article 226, Chandra Kumar 1997, the PIL doorway,
 * key [3,3,1,4,0]); 7.5 'The Bodies' Census and the RPA' (pol705 — 87/87,
 * the three drawers, the ECI's four-station appointment story to the 2023
 * Act, NOTA 27 September 2013, the Section 8 ruler with Lily Thomas 10 July
 * 2013, the CAG audit loop, the 338 family to the 105th, the CBI/NITI
 * executive traps, key [0,4,2,2,3]).
 *
 * THE PIN REGISTER: docs/research/pol-ch07-wip/pin_check_pol7.py
 * (196/196 ALL GREEN before any prose, RUN 62) pins every number the chapter
 * prints and the five quiz keys as pairwise distinct against the 24 banked
 * pol keys and the live census (1,203 lessons / 851 distinct keys, dumped
 * 2026-12-30T23:24Z). Engine law held: verify-first, all five engines green
 * before assembly. The assembler keeps each seat's prefixed helpers
 * (pol7A..pol7E); the shipped lesson objects are byte-pass-through from the
 * parts.
 */

/**
 * SEAT A — lesson 7.1 'The State and Its Theories'
 * POLITICAL SCIENCE ch.7 'The Indian State at Work' (exam-gap lane RUN 62)
 * Part file: exports lessonPol701 exactly once; helpers carry the pol7A prefix.
 * Engine: v-pol701.ts (same folder) asserts the pinned register, the format
 * census, the SVG law and the string-escape law.
 * STUDY-NEVER-REPRODUCE: every paragraph, figure, quiz item and exercise below
 * is OUR OWN, built only on the pinned register of spec-pol701.md.
 *
 * Voice: born-ELI5 (tiny sentences, home-first analogies, name-and-gloss,
 * warm coach) with the Cengage anchors kept: the formal definition callout
 * carries the 'In five-year-old words:' gloss inside it, and every solution
 * chain walks the Sol./Now,/So,/Hence staircase with no step numbers.
 *
 * Palette: warm vivid only — green #16a34a, ink-green #166534, lime #65a30d,
 * teal #0d9488, teal-ink #0f766e, amber #d97706, orange #ea580c, red #dc2626,
 * panels #fef3c7 / #ffedd5, separator #fcd34d, faint #5eead4, white #ffffff,
 * ink #1c1917. Every SVG <text> wears the white halo; strokes >= 1.2px; no
 * '$' and no caret inside <text>; minus and quotes are Unicode, not entities.
 */


/* ------------------------------------------------------------------ */
/* pol7A svg helpers — warm palette, halo text, 760-wide plates        */
/* ------------------------------------------------------------------ */

const pol7Ac = {
  green: '#16a34a',
  ink: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  ink2: '#1c1917',
}
const pol7Af = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pol7Ar2 = (n: number): number => Math.round(n * 100) / 100

const pol7At = (x: number, y: number, s: string, size = 12.5, color: string = pol7Ac.ink2, anchor = 'middle', weight = '600'): string =>
  `<text stroke="${pol7Ac.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${pol7Ar2(x)}" y="${pol7Ar2(y)}" font-family="${pol7Af}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol7Al = (x1: number, y1: number, x2: number, y2: number, color: string = pol7Ac.ink2, w = 2.4, dash?: string): string =>
  `<line x1="${pol7Ar2(x1)}" y1="${pol7Ar2(y1)}" x2="${pol7Ar2(x2)}" y2="${pol7Ar2(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol7Ar = (x: number, y: number, w: number, h: number, fill: string = pol7Ac.white, stroke: string = pol7Ac.ink2, sw = 1.8, rad = 0): string =>
  `<rect x="${pol7Ar2(x)}" y="${pol7Ar2(y)}" width="${pol7Ar2(w)}" height="${pol7Ar2(h)}" rx="${pol7Ar2(rad)}" ry="${pol7Ar2(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol7Ao = (cx: number, cy: number, r: number, fill: string, stroke: string, sw = 1.8): string =>
  `<circle cx="${pol7Ar2(cx)}" cy="${pol7Ar2(cy)}" r="${pol7Ar2(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol7Aw = (w: number, h: number, label: string, body: string): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

/* Figure 1 — the one-axis derivation board: question left, six answers fanning right */
const pol7AAxesSvg = ({ aria }: { aria: string }): string => {
  const P = pol7Ac
  let b = ''
  b += pol7At(380, 26, 'The one-axis derivation board: whose interest does state power serve?', 13.5, P.ink, 'middle', '700')
  b += pol7Ar(30, 190, 220, 96, P.panel, P.green, 2, 8)
  b += pol7At(140, 222, 'THE AXIS QUESTION', 12, P.ink, 'middle', '700')
  b += pol7At(140, 246, 'whose interest does', 11.5, P.ink2)
  b += pol7At(140, 268, 'state power serve?', 11.5, P.ink2)
  const rows: [string, string][] = [
    ['liberal', 'anchored in 1689'],
    ['neo-liberal', 'anchored in 1944'],
    ['Marxist', 'anchored in 1848'],
    ['pluralist', 'anchored in 1908'],
    ['post-colonial', 'anchored in 1961'],
    ['feminist', 'anchored in 1988'],
  ]
  rows.forEach((row, i) => {
    const y = 36 + i * 66
    b += pol7Al(250, 238, 460, y + 28, P.teal, 1.8)
    b += pol7Ao(250, 238, 4, P.amber, P.amber, 1)
    b += pol7Ao(460, y + 28, 3.5, P.teal, P.teal, 1)
    b += pol7Ar(460, y, 270, 56, i % 2 === 0 ? P.panel2 : P.white, P.teal, 1.8, 8)
    b += pol7At(595, y + 24, row[0], 12.5, P.ink, 'middle', '700')
    b += pol7At(595, y + 43, row[1], 11, P.orange, 'middle', '700')
  })
  b += pol7At(140, 330, 'one question', 10.5, P.lime, 'middle', '700')
  b += pol7At(140, 354, 'six answers', 10.5, P.lime, 'middle', '700')
  b += pol7At(380, 446, 'pick an answer and you have named a family: six answers give six families', 11, P.lime, 'middle', '700')
  return pol7Aw(760, 470, aria, b)
}

/* Figure 2 — the six-lens wheel: centre question, one spoke per family + anchor year */
const pol7AWheelSvg = ({ aria }: { aria: string }): string => {
  const P = pol7Ac
  let b = ''
  b += pol7At(380, 26, 'The six-lens wheel: each spoke names a family and its anchor year', 13.5, P.ink, 'middle', '700')
  const sats: [string, string, number, number][] = [
    ['liberal', '1689', 380, 96],
    ['neo-liberal', '1944', 536, 168],
    ['Marxist', '1848', 536, 352],
    ['pluralist', '1908', 380, 424],
    ['post-colonial', '1961', 224, 352],
    ['feminist', '1988', 224, 168],
  ]
  sats.forEach((s) => { b += pol7Al(380, 268, s[2], s[3], P.teal, 2) })
  b += pol7Ao(380, 268, 70, P.panel, P.green, 2.4)
  b += pol7At(380, 260, 'THE STATE', 14, P.ink, 'middle', '700')
  b += pol7At(380, 284, 'whose interest?', 11.5, P.tealInk, 'middle', '700')
  sats.forEach((s, i) => {
    b += pol7Ar(s[2] - 90, s[3] - 28, 180, 56, i % 2 === 0 ? P.panel2 : P.white, P.teal, 1.8, 10)
    b += pol7At(s[2], s[3] - 5, s[0], 12.5, P.ink, 'middle', '700')
    b += pol7At(s[2], s[3] + 16, s[1], 11.5, P.orange, 'middle', '700')
  })
  b += pol7At(380, 486, 'spin the wheel: one centre question, six family answers', 11, P.lime, 'middle', '700')
  return pol7Aw(760, 512, aria, b)
}

/* Figure 3 — the function ladder staircase: 3 guard steps + 4 welfare steps = 7 */
const pol7ALadderSvg = ({ aria }: { aria: string }): string => {
  const P = pol7Ac
  let b = ''
  b += pol7At(380, 26, 'The function ladder: the night-watchman three, then the welfare four', 13.5, P.ink, 'middle', '700')
  const names = ['defence', 'police', 'courts', 'education', 'health', 'social security', 'infrastructure']
  names.forEach((name, i) => {
    const x = 90 + i * 88
    const top = 364 - (i + 1) * 42
    const h = (i + 1) * 42
    b += pol7Ar(x, top, 86, h, i < 3 ? P.panel : P.panel2, i < 3 ? P.green : P.amber, 1.8)
    b += pol7At(x + 43, top + 22, name, 10, i < 3 ? P.tealInk : P.orange, 'middle', '700')
  })
  b += pol7Al(353, 60, 353, 364, P.sep, 2, '7 5')
  b += pol7Al(80, 364, 720, 364, P.ink2, 3)
  b += pol7At(221, 390, 'the night-watchman three', 11, P.ink, 'middle', '700')
  b += pol7At(529, 390, 'the welfare four', 11, P.amber, 'middle', '700')
  b += pol7At(380, 414, '3 + 4 = 7 — the ladder of state functions', 12.5, P.ink, 'middle', '700')
  return pol7Aw(760, 440, aria, b)
}

/* Figure 4 — the Indian mixed bridge: DPSP pier, Preamble pier, ladder in the span */
const pol7AIndiaSvg = ({ aria }: { aria: string }): string => {
  const P = pol7Ac
  let b = ''
  b += pol7At(380, 26, 'The Indian mixed bridge: two piers, one ladder between them', 13.5, P.ink, 'middle', '700')
  b += `<path d="M 145 150 Q 380 58 615 150" fill="none" stroke="${P.sep}" stroke-width="3.5"/>`
  b += pol7At(380, 96, 'the welfare ladder rides the arch', 11, P.tealInk, 'middle', '700')
  b += pol7Al(310, 118, 310, 190, P.teal, 1.6)
  b += pol7Al(450, 118, 450, 190, P.teal, 1.6)
  b += pol7Ar(250, 190, 260, 56, P.white, P.teal, 2, 10)
  b += pol7At(380, 212, 'the function ladder', 11.5, P.tealInk, 'middle', '700')
  b += pol7At(380, 234, '3 + 4 = 7', 13, P.orange, 'middle', '700')
  b += pol7Ar(40, 150, 210, 140, P.panel, P.green, 2, 8)
  b += pol7At(145, 169, 'PIER ONE: THE DPSP', 11, P.ink, 'middle', '700')
  b += pol7At(145, 191, 'Article 39(b)', 11.5, P.tealInk, 'middle', '700')
  b += pol7At(145, 213, 'material resources', 10.5, P.ink2)
  b += pol7At(145, 235, 'for the common good', 10.5, P.ink2)
  b += pol7At(145, 257, 'Article 39(c): no', 11.5, P.tealInk, 'middle', '700')
  b += pol7At(145, 279, 'concentration of wealth', 10.5, P.ink2)
  b += pol7Ar(510, 150, 210, 140, P.panel2, P.amber, 2, 8)
  b += pol7At(615, 169, 'PIER TWO: THE PREAMBLE', 11, P.ink, 'middle', '700')
  b += pol7At(615, 191, 'the word socialist', 11.5, P.orange, 'middle', '700')
  b += pol7At(615, 213, 'arrived by the 42nd', 10.5, P.ink2)
  b += pol7At(615, 235, 'Amendment on', 10.5, P.ink2)
  b += pol7At(615, 257, '18 December 1976', 11.5, P.orange, 'middle', '700')
  b += pol7Al(30, 330, 730, 330, P.ink2, 3)
  b += pol7Al(145, 290, 145, 330, P.ink2, 2.2)
  b += pol7Al(615, 290, 615, 330, P.ink2, 2.2)
  b += pol7At(380, 354, 'the DPSP pier and the Preamble pier carry one ladder: the mixed register', 11, P.lime, 'middle', '700')
  return pol7Aw(760, 380, aria, b)
}

/* Solution figure S1 — the veil-of-ignorance curtain sketch (example figure) */
const pol7AVeilSvg = ({ aria }: { aria: string }): string => {
  const P = pol7Ac
  let b = ''
  b += pol7At(380, 26, 'The veil of ignorance: write the rules before anyone knows their seat', 13, P.ink, 'middle', '700')
  b += pol7Ar(30, 60, 300, 210, P.white, P.green, 2, 8)
  b += pol7At(180, 88, 'the choosers', 11.5, P.ink, 'middle', '700')
  const heads: [number, number][] = [[110, 120], [180, 120], [250, 120], [110, 168], [180, 168], [250, 168]]
  heads.forEach((h) => { b += pol7Ao(h[0], h[1], 13, P.faint, P.green, 1.8) })
  b += pol7At(180, 214, 'they write the rules', 10.5, P.ink2)
  b += pol7At(180, 236, 'before knowing any seat', 10.5, P.ink2)
  b += pol7Ar(360, 60, 370, 210, P.panel, P.orange, 2.4, 6)
  for (let x = 400; x <= 680; x += 40) { b += pol7Al(x, 64, x, 266, P.sep, 2) }
  b += pol7At(545, 92, 'behind the veil', 11.5, P.tealInk, 'middle', '700')
  b += pol7At(545, 116, 'every seat hidden:', 10.5, P.ink2)
  b += pol7At(545, 138, 'rich or poor, majority', 10.5, P.ink2)
  b += pol7At(545, 160, 'or minority, any talent', 10.5, P.ink2)
  b += pol7Al(330, 165, 356, 165, P.teal, 2.4)
  b += `<polygon points="360,165 350,160.5 350,169.5" fill="${P.teal}"/>`
  b += pol7At(380, 300, 'rules written blind must be fair enough for the seat you might draw', 11, P.ink2, 'middle', '700')
  return pol7Aw(760, 330, aria, b)
}

/* Solution figure S2 — the base-superstructure two-floor house (exercise figure) */
const pol7AHouseSvg = ({ aria }: { aria: string }): string => {
  const P = pol7Ac
  let b = ''
  b += pol7At(380, 26, 'The two-floor house: the base below, the superstructure above', 13, P.ink, 'middle', '700')
  b += `<polygon points="380,32 200,88 560,88" fill="${P.panel2}" stroke="${P.amber}" stroke-width="2.2"/>`
  b += pol7At(380, 74, 'the state sits on top', 10.5, P.orange, 'middle', '700')
  b += pol7Ar(200, 88, 360, 96, P.panel, P.green, 2)
  b += pol7At(380, 114, 'THE SUPERSTRUCTURE', 11.5, P.ink, 'middle', '700')
  b += pol7At(380, 136, 'law, courts, government,', 10.5, P.ink2)
  b += pol7At(380, 158, 'ideas, schools, religion', 10.5, P.ink2)
  b += pol7Al(200, 184, 560, 184, P.sep, 3)
  b += pol7Ar(200, 184, 360, 100, P.panel2, P.amber, 2)
  b += pol7At(380, 210, 'THE BASE', 11.5, P.ink, 'middle', '700')
  b += pol7At(380, 232, 'who owns the land and', 10.5, P.ink2)
  b += pol7At(380, 254, 'factories, who works', 10.5, P.ink2)
  b += pol7At(380, 276, 'for wages', 10.5, P.ink2)
  b += pol7Al(150, 128, 150, 244, P.teal, 2.2)
  b += `<polygon points="150,118 146,130 154,130" fill="${P.teal}"/>`
  b += `<polygon points="150,254 146,242 154,242" fill="${P.teal}"/>`
  b += pol7At(118, 176, 'shapes', 10, P.tealInk, 'middle', '700')
  b += pol7At(118, 198, 'supports', 10, P.tealInk, 'middle', '700')
  b += pol7At(648, 176, 'the upper floor', 10.5, P.ink2, 'middle', '600')
  b += pol7At(648, 198, 'justifies the', 10.5, P.ink2, 'middle', '600')
  b += pol7At(648, 220, 'ground floor', 10.5, P.ink2, 'middle', '600')
  b += pol7At(380, 318, 'Marx and Engels, 1848: the base holds the floors, and the state upstairs guards the owners', 11, P.ink2, 'middle', '700')
  return pol7Aw(760, 345, aria, b)
}

/* Solution figure S3 — the six-family classification card (exercise figure) */
const pol7AFamilySvg = ({ aria }: { aria: string }): string => {
  const P = pol7Ac
  let b = ''
  b += pol7At(380, 26, 'The six-family classification card: the answer that names the family', 13, P.ink, 'middle', '700')
  b += pol7Ar(30, 44, 700, 32, P.panel, P.green, 2, 6)
  b += pol7At(135, 65, 'family', 11.5, P.ink, 'middle', '700')
  b += pol7At(360, 65, 'the axis answer', 11.5, P.ink, 'middle', '700')
  b += pol7At(600, 65, 'anchor thinkers and years', 11.5, P.ink, 'middle', '700')
  const rows: [string, string, string, string][] = [
    ['liberal', 'power serves individual rights, by consent', 'Locke, 1689', 'Mill, 1859; Rawls, 1971'],
    ['neo-liberal', 'power serves choice; keep the state minimal', 'Hayek, 1944', 'Nozick, 1974'],
    ['Marxist', 'power serves the owners: class rule', 'Marx and Engels, 1848', 'Lenin, 1917'],
    ['pluralist', 'no single interest rules; groups compete', 'Bentley, 1908', 'Dahl, 1961 and 1971'],
    ['post-colonial', 'power carries the colonial twin face', 'Fanon, 1961', 'Said, 1978'],
    ['feminist', 'power hides in the public/private split', 'Pateman, 1988', 'MacKinnon, 1989'],
  ]
  rows.forEach((row, i) => {
    const y = 78 + i * 52
    b += pol7Ar(30, y, 700, 52, i % 2 === 0 ? P.white : P.panel2, P.teal, 1.6, 6)
    b += pol7At(135, y + 31, row[0], 12, P.ink, 'middle', '700')
    b += pol7At(360, y + 31, row[1], 10, P.ink2, 'middle', '600')
    b += pol7At(600, y + 20, row[2], 10.5, P.tealInk, 'middle', '700')
    b += pol7At(600, y + 42, row[3], 10.5, P.tealInk, 'middle', '700')
  })
  b += pol7At(380, 418, 'read the card row by row, then rebuild it from memory', 11, P.ink2, 'middle', '700')
  return pol7Aw(760, 445, aria, b)
}

/* ------------------------------------------------------------------ */
/* the lesson blocks                                                   */
/* ------------------------------------------------------------------ */

const pol7ABlocks: Block[] = [
  /* ---------------- opening: what is a state? ---------------- */
  { kind: 'heading', text: 'The Big Question: What Is a State?' },
  { kind: 'para', text: 'Picture a big housing society. It has homes, a gate, a garden and a water tank. People share all of it. Sharing needs rules. Rules need a committee. And rules need someone who can make them stick. So the society writes its rulebook, elects its committee and hires a guard. Now stretch that picture across a whole country. Millions of homes, one rulebook, one final say. That grown-up picture is what political scientists call the state. Hold the housing society in your head. It will carry you through the whole lesson.' },
  { kind: 'para', text: 'Here is the first surprise. The state is not the parliament building. It is not the prime minister. It is not even the police force. The state is the whole arrangement: the people, the land, the rule-makers and the final say. Take one piece away and the thing falls apart. People without land make a crowd. Land without a final say makes a colony. Keep all four pieces together and you hold a state. Every theory in this lesson builds on those four pieces, so we name them slowly before we run.' },
  { kind: 'callout', tone: 'definition', title: 'The state, formal and in five-year-old words', text: 'A state is a political organisation that holds a permanent population, a defined territory, a government, and sovereignty — the supreme authority to make and enforce rules within its borders. In five-year-old words: a state is a housing society grown to the size of a country. It has people, a plot of land, a committee that runs things, and the final say over its own rules. No landlord sits above it. No neighbour can overrule it.' },
  { kind: 'para', text: 'Walk the four elements slowly, and give each one its name. The people who belong are the population. Population means the people who live on the land and call it home, not visitors passing through. The plot with borders is the territory. Territory means the land and waters the state controls, within lines most neighbours accept. The committee that runs daily life is the government. Government means the people and offices that make, apply and settle the rules for now. And the final say is sovereignty. Sovereignty means the last word stays inside the state: no outside boss and no inside rival outranks it. Tiny check before you read on. Can you recite all four from memory? Population, territory, government, sovereignty — say them twice and they are yours.' },
  { kind: 'terms', items: [
    { term: 'state', def: 'the permanent arrangement of population, territory, government and sovereignty; it outlives every election and every ruler.' },
    { term: 'population', def: 'the people who permanently belong to the state; the first element, because rules need people to bind.' },
    { term: 'territory', def: 'the defined land and waters under the state\u2019s control; the second element, because rules need a floor to land on.' },
    { term: 'government', def: 'the machinery that makes, applies and settles rules at a given time; the third element, and the one that changes hands most often.' },
    { term: 'sovereignty', def: 'the supreme and final authority to rule inside the borders; the fourth element, and the deepest — chapter 1 carries its full story.' },
    { term: 'consent', def: 'the people\u2019s agreement to be ruled; the liberal family builds its whole picture of the state on it.' },
  ] },
  { kind: 'formula', name: 'The state in four elements', latex: '\\text{state} = \\text{population} + \\text{territory} + \\text{government} + \\text{sovereignty}', note: 'The four-element census. Miss any one and the thing is not a state: a people without land is a nation in exile; land without a final say is a colony.' },
  { kind: 'para', text: 'You have met the deepest of the four words before. Chapter 1, in the lesson pol-state-and-sovereignty, gave sovereignty its full treatment: its kinds, its debates, its limits. We will not re-teach it here. Keep only the short version for this lesson. The final say lives inside the state. Every theory below argues about what that final say is for. None of them denies that it exists. That is your bridge from the last lesson to this one.' },

  /* ---------------- why theories: the one axis ---------------- */
  { kind: 'heading', text: 'Why Six Theories? One Question, Six Answers' },
  { kind: 'para', text: 'Now the fun begins. Ask a simple question about the housing society. Who is the rulebook really for? Is it for every resident equally? For the committee members themselves? For the guards? For the loudest club in the compound? Watch what happens. Each answer tells a different story about the same society. Political science plays exactly this game with the state. It asks one sharp question of every state ever built, and the answers sort every thinker into a family.' },
  { kind: 'para', text: 'The question is this: whose interest does state power serve? Name-and-gloss it, as always. Interest means benefit — who gains when the state acts. State power means the final say in action: laws, taxes, police, courts. Put every state on one axis, and the only thing that changes is the answer. Six great answers dominate the story. Each answer grew into a family of thinkers, with its own anchor books and its own years. Six lenses, one state, six truths. The board below fans them out.' },
  { kind: 'figure', caption: 'The one-axis derivation board: one question on the left, six family answers fanning right, each pinned to its anchor year.', svg: pol7AAxesSvg({ aria: 'Derivation board with the axis question whose interest does state power serve on the left and six boxes naming the liberal, neo-liberal, Marxist, pluralist, post-colonial and feminist families with anchor years 1689, 1944, 1848, 1908, 1961 and 1988' }) },
  { kind: 'derivation', title: 'Deriving the six-family taxonomy from one axis', statement: 'Hold one axis: whose interest does state power serve? Six answers cover the classic field, and each answer names a family.', steps: [
    { label: 'Ask the axis question', explanation: 'Place every state on a single line. The line asks only this: whose interest does state power serve? Nothing else is scored.', formula: '\\text{families} = \\text{answers(axis question)}' },
    { label: 'Answer: the individual, by consent', explanation: 'Say power serves the rights of individuals, and government rests on their consent. The answer names the liberal family — Locke\u2019s Two Treatises of Government, 1689.' },
    { label: 'Answer: the individual, with the state shrunk', explanation: 'Now, shrink the state itself: keep defence, police and courts, and stop there. The answer names the neo-liberal family — Hayek\u2019s The Road to Serfdom, 1944, and Nozick\u2019s Anarchy, State, and Utopia, 1974.' },
    { label: 'Answer: the ruling class', explanation: 'Say power serves the owners of production, and the state is their committee. The answer names the Marxist family — the Manifesto of 1848.' },
    { label: 'Answer: the competing groups', explanation: 'Say no single interest rules, and power spreads across groups that bargain. The answer names the pluralist family — Bentley\u2019s The Process of Government, 1908.' },
    { label: 'Answer: the colonial inheritance', explanation: 'Say the state still carries the twin face it was born with under empire. The answer names the post-colonial family — Fanon\u2019s The Wretched of the Earth, 1961.' },
    { label: 'Answer: the half the map skips', explanation: 'Say power also hides in the home, behind the public/private split. The answer names the feminist family — Pateman\u2019s The Sexual Contract, 1988.' },
  ], result: 'Six answers, six families: liberal, neo-liberal, Marxist, pluralist, post-colonial, feminist — the taxonomy the whole lesson walks.' },
  { kind: 'callout', tone: 'insight', title: 'One axis, six answers', text: 'Keep the axis question in your pocket: whose interest does state power serve? Every theory of the state in this lesson is one answer to it. Liberal says the individual. Neo-liberal says the individual too, but with a tiny state. Marxist says the owning class. Pluralist says no one — many groups at once. Post-colonial says the colonial inheritance. Feminist says male power hiding in the private half. When a question hands you a thinker, find the answer first. The family name follows by itself.' },
  { kind: 'figure', caption: 'The six-lens wheel: the state sits at the centre question, and each spoke names a family with the year of its anchor book.', svg: pol7AWheelSvg({ aria: 'Wheel with THE STATE whose interest at the centre and six spokes to boxes naming liberal 1689, neo-liberal 1944, Marxist 1848, pluralist 1908, post-colonial 1961 and feminist 1988' }) },
  { kind: 'para', text: 'Read the wheel like a clock face. The centre never moves: the state, and the question of whose interest it serves. Each spoke is a family. Each spoke carries a year — 1689, 1848, 1908, 1944, 1961, 1988. The years are not decoration. They are the publication years of the anchor books, and examiners love them. Try it now. Cover the wheel. Recite the six names with their years. Three tries and the wheel is yours for good.' },
  { kind: 'callout', tone: 'warn', title: 'Government is not the state', text: 'The commonest confusion in this whole chapter is also the cheapest to fix. Government is the committee for today: it is elected, it changes, it can be voted out. The state is the whole housing society — population, territory, government and sovereignty together — and it outlives every committee. A government falls; the state stands. So write the government lost power, never the state lost power. In objective papers this trap arrives as a true-or-false line. The safe habit is to ask which of the four elements the sentence is really about.' },

  /* ---------------- family one: liberal ---------------- */
  { kind: 'heading', text: 'Family One: The Liberal State — The Neutral Umpire' },
  { kind: 'para', text: 'Home first. Two teams meet for a game, and neither trusts the other to referee. So both teams pick a referee together, agree on the whistle\u2019s powers in writing, and promise to accept the calls. The referee owns nothing except the borrowed whistle. That is the liberal state. John Locke drew exactly this picture in Two Treatises of Government, published in 1689. For Locke, people lived free and equal before any state existed. They agreed, by consent, to form one — not because they had to, but because life without a referee was insecure. The state\u2019s power is therefore borrowed power. It comes with a job description and a return date.' },
  { kind: 'para', text: 'Two words do the heavy lifting here, so take them slowly. Consent means the people\u2019s agreement to be ruled; without it, power is theft. Limited government means the state may do only what the agreement allowed — guard rights, settle disputes, protect property — and no more. A referee who starts scoring goals for one team has broken his job description. A state that invades the rights it was made to guard has done the same. The liberal family keeps this umpire picture for everything. The state is not your coach. It is not your team\u2019s owner. It is the neutral umpire, guarding the rules that let every player live their own life.' },
  { kind: 'para', text: 'Fast-forward a century and a half. John Stuart Mill\u2019s On Liberty arrived in 1859 and sharpened the umpire\u2019s job description. Mill asked a question you can test at home. When may the referee blow the whistle on you? His answer: only to stop you harming others. Your food, your faith, your opinions, your odd hobbies — while they stay yours alone, the umpire stays silent. The moment your action hits another person, the whistle may sound. One idea, one book, one year: 1859. Mill pushed the liberal state to guard a space around each person that no majority may enter.' },
  { kind: 'para', text: 'Now the modern masterpiece. John Rawls, A Theory of Justice, 1971. Rawls asked how free people would design the rulebook if they wanted to be fair. His answer is a game. Write the rules before you know your seat in society. You might be rich or poor, majority or minority, talented or struggling. You do not know which. Rawls called that ignorance the veil of ignorance. Behind it, self-interest turns into fairness: you write rules kind to every seat, because your own seat is hidden. The liberal state, for Rawls, is the umpire who holds the rules written from behind that veil.' },
  { kind: 'example', title: 'The veil of ignorance: a fair-rules game', steps: [
    'Take the game: six friends must write the housing society\u2019s rulebook, and each will be assigned a flat only after the rules are fixed.',
    'Now, impose the veil: no friend may know the assigned flat while writing — corner or terrace, big or small, all hidden.',
    'Check what self-interest does: a rule that squeezes corner flats might squeeze the writer, so every rule gets tested against every seat.',
    'So, the rulebook that survives is one every seat can accept: fair notice, fair hearings, fair shares of the water tank.',
    'Hence the game shows Rawls\u2019s 1971 point: fairness is what self-interest looks like from behind the veil of ignorance.',
  ], figures: [
    { caption: 'S1 · The veil of ignorance: the choosers write the rules while every seat behind the curtain stays hidden.', svg: pol7AVeilSvg({ aria: 'Sketch of choosers writing rules on the left and a curtain on the right hiding every possible seat in society behind the veil of ignorance' }) },
  ], answer: 'rules written from behind the veil of ignorance are fair to every seat, because the writer\u2019s own seat is hidden' },
  { kind: 'para', text: 'Stand back and watch the liberal family grow. Locke, 1689, built the umpire on consent and limited government. Mill, 1859, told the umpire when to blow the whistle: at harm to others. Rawls, 1971, showed the umpire which rules to hold: the ones written behind the veil of ignorance. Three books, three centuries, one job description. The state guards rights and stays neutral between ways of life. Now ask the next question, the one a hungry family asks at dinner. Who feeds us? The liberal umpire guards the game. It does not promise to cook. That complaint opens the next family.' },

  /* ---------------- family two: neo-liberal ---------------- */
  { kind: 'heading', text: 'Family Two: The Neo-Liberal State — The Night Watchman' },
  { kind: 'para', text: 'Home first again. Some societies hire a full staff: guard, cook, cleaner, tutor. Others hire only a night watchman. He guards the gate at night. He stops thieves. He calls the doctor in an emergency. But he does not cook, clean or teach. What you earn and how you live stays yours. That minimal hire is the neo-liberal state, and examiners call it by a nickname you must know: the night-watchman state. Its whole menu holds exactly three items. Defence against outside attack. Police against inside crime. Courts to settle disputes. Defence, police, courts — and nothing else on the plate.' },
  { kind: 'para', text: 'Friedrich Hayek fired the family\u2019s starting gun. The Road to Serfdom, 1944. His claim, in tiny steps: each new power the state grabs feels kind at first. Planning prices. Then planning jobs. Then planning lives. But every plan needs planners, every planner needs power, and the road from kindness to control is short. Step by step, Hayek argued, a fully planned economy walks a road that ends where freedom dies. Hence his warning title. The state should guard the rules of the road, Hayek said. It should not drive every car.' },
  { kind: 'para', text: 'Robert Nozick made the menu strict. Anarchy, State, and Utopia, 1974. His claim: anything beyond defence, police and courts violates someone\u2019s rights. Even a good cause does not unlock the till. Nozick pressed the hardest question in this lesson: is taxation beyond the watchman\u2019s wage a form of forced labour? He answered yes, in substance. Take a slice of a worker\u2019s hours by threat, and part of the week is worked for someone else. Paraphrase him carefully in exams: for Nozick, redistributive taxation treats a person\u2019s time as public property. The minimal state, he concluded, is as large as any state may be.' },
  { kind: 'para', text: 'Compare the two families you have met, and the axis question lights up. Both answer: the individual. But look at the menu. The liberal umpire still runs the league: rights, elections, and often schools and safety nets. The night watchman guards the gate and stops: three functions, no more. Keep the pairing in one line for the exam. Liberalism limits the state for rights\u2019 sake. Neo-liberalism shrinks it further, for choice\u2019s sake. Everything the state adds beyond defence, police and courts is, to Nozick, one step past the job description.' },

  /* ---------------- family three: Marxist ---------------- */
  { kind: 'heading', text: 'Family Three: The Marxist State — The Committee of the Owners' },
  { kind: 'para', text: 'Home first. Imagine the housing society where the owners\u2019 committee writes every rule. Tenants vote, on paper. But the committee always seems to pass its rules about parking, water and fines in ways that suit the flat-owners first. Now stretch that society to a whole country. That is the Marxist state. Karl Marx and Friedrich Engels announced it in the Manifesto in 1848. Their line, paraphrased: the modern executive works as a committee of the bourgeoisie. Name-and-gloss: the bourgeoisie means the class that owns the factories, the land and the money. The state looks neutral. Look closer, the family says, and the umpire plays for one team.' },
  { kind: 'para', text: 'Marxists draw the state as a house with two floors, and the picture is worth memorising. The ground floor is the base. The base is economic life: who owns, who works, who gets what. The upper floor is the superstructure. The superstructure holds law, courts, government, schools, religion and ideas. Here is the punchline. The base shapes the superstructure, not the other way round. Rules written upstairs look universal. But they justify the ownership going on downstairs. The state stands in the upper floor, guarding the stairs — which is why an exercise below draws the whole house.' },
  { kind: 'para', text: 'Vladimir Lenin carried the argument into revolution. State and Revolution, 1917. For Lenin the state is not a neutral house at all. It is a machine — a machine for one class to hold another down. So workers should not simply capture the machine and drive it gently. They should smash the machine and build arrangements of their own. Paraphrase with care in exams: Lenin, in 1917, argued that the working class must break the existing state machinery rather than take it over. One book, one year, one verb. Smash.' },
  { kind: 'para', text: 'Notice what this family does to the umpire metaphor. Where liberalism sees a neutral referee, Marxism sees a hired one. Where liberalism sees limited government, Marxism sees government limited to the owners\u2019 interests. The disagreement is not about facts. It is about the axis answer. Whose interest does state power serve? For Marxists, the answer is always a class — the class that owns the base. Keep the contrast crisp. It is a favourite essay prompt: is the state an umpire or a committee? Your lesson now holds both answers.' },

  /* ---------------- family four: pluralist ---------------- */
  { kind: 'heading', text: 'Family Four: The Pluralist State — One Club Among Many' },
  { kind: 'para', text: 'Home first, and a friendlier picture. A school has one headmaster but many clubs. Cricket, debate, drama, science. No club runs the school alone. Decisions come from clubs bargaining, competing and taking turns. Arthur Bentley wrote the state like that school. The Process of Government, 1908. His claim, paraphrased: government is not one will above society. It is groups in motion — pressing, pushing, balancing. Name-and-gloss: a pressure group is an organised body of people pushing one shared interest, farmers or unions or industry. The state, in this lens, is one association among many.' },
  { kind: 'para', text: 'Harold Laski gave the picture its grammar. A Grammar of Politics, 1925. Laski stressed that the state does not own the whole soul of a person. You belong to many associations at once: family, union, faith, club, municipality. Each claims a loyalty, and none claims all of you. So the state\u2019s authority, while real, is one authority among several, and it must justify itself like the rest. Paraphrase Laski in exams as: the individual owes allegiance to the state, but to other associations too. The pluralist state is powerful — but it is not the only voice in the choir.' },
  { kind: 'para', text: 'Robert Dahl took pluralism into the field and gave it its modern dictionary word. Who Governs? asked the question in its very title, in 1961. Dahl studied a real city\u2019s decisions and found no single ruling elite. Different groups won on different issues: mayors here, activists there, business somewhere else. Power was spread, not stacked. Then Dahl sharpened the word itself: Polyarchy, 1971. Polyarchy means rule by the many, carried by elections and open participation. Dahl\u2019s Polyarchy (1971) is the honest name for what a big modern democracy can be. Hence the pluralist answer on our axis: no single interest — the bargaining of many.' },

  /* ---------------- family five: post-colonial ---------------- */
  { kind: 'heading', text: 'Family Five: The Post-Colonial State — The Twin Face You Inherit' },
  { kind: 'para', text: 'Home first, and a harder picture this time. Imagine moving into a house built by someone else, planned for someone else\u2019s comfort. The kitchen sits where their cook worked. The doors lock from the side their guards watched. You own the house now. Its layout still whispers someone else\u2019s plan. Frantz Fanon wrote the state inside that house. The Wretched of the Earth, 1961. His claim, paraphrased: the colonial world is a world cut in two — the settlers\u2019 well-served quarter and the native\u2019s crowded one — and independence changes the flag faster than it changes the layout.' },
  { kind: 'para', text: 'The colonial state had a twin face, and the new state inherits both. Face one: the extractor. It pulled out resources, taxes and labour for the empire\u2019s benefit. Face two: the rule-keeper. It counted, registered, policed and ordered everything it touched. Now hand the keys to the independence generation. The extractor\u2019s files become the planning ministry\u2019s files. The rule-keeper\u2019s registers become the new republic\u2019s registers. The machinery stays; the management changes. Name-and-gloss: the post-colonial state is the state that carries this inherited machinery after independence. Its questions are not just whose interest but whose design — and can the design be rebuilt?' },
  { kind: 'para', text: 'Edward Said added the lens of the picture itself. Orientalism, 1978. His claim, paraphrased: the West did not only rule the East. It also drew a picture of the East — exotic, timeless, needing guidance — and ruled through that picture. Name-and-gloss: Orientalism is the style of thought that treats Asian and African societies as an outsider\u2019s object rather than a maker\u2019s subject. Why does a book about pictures belong in a lesson about states? Because the picture justified the machine. An inheritance of images and an inheritance of offices arrived together, and both had to be unpacked.' },
  { kind: 'para', text: 'Put the family\u2019s ledger on one line. Inherited: borders drawn by others, services built to extract, laws built to order. Claimed at independence: constitutions, parliaments, development plans. The post-colonial state lives at the joint of the two lists. It plans with the extractor\u2019s files and rules with the rule-keeper\u2019s registers, while trying to serve its own people. India is this family\u2019s grand example, and the lesson returns to it soon. Keep Fanon\u2019s 1961 and Said\u2019s 1978 as the family\u2019s two anchor years.' },

  /* ---------------- family six: feminist ---------------- */
  { kind: 'heading', text: 'Family Six: The Feminist State — The Half the Map Skips' },
  { kind: 'para', text: 'Home first. Picture a family where the hall is called public and the kitchen is called private. Rules are made for the hall: who enters, who speaks, who leads. The kitchen gets no rules at all — and so no protection either. Now watch who owns which room. If the hall is his and the kitchen is hers, the rulebook covers his world and shrugs at hers. The feminist family says the classic state drew exactly that map. It ruled the public hall and called the rest private, invisible, unruled. Half the map was missing, and the missing half was where women\u2019s lives mostly happened.' },
  { kind: 'para', text: 'Carole Pateman named the hidden deal. The Sexual Contract, 1988. Her claim, paraphrased: the famous social contract — Locke\u2019s consent story of 1689 — carried a sibling clause. Men agreed to govern themselves; women were assigned to men through marriage. The sexual contract made subordination at home the price of freedom outside. So the liberal umpire\u2019s neutrality was written on a tilted field. Read the two dates as a ladder of discovery: 1689 wrote the contract, 1988 exposed its twin. The lesson\u2019s habit holds: place the book, place the year, place the family.' },
  { kind: 'para', text: 'Catharine MacKinnon made the state itself the defendant. Toward a Feminist Theory of the State, 1989. Her claim, paraphrased: the state sees through male eyes. Its laws, its courts, its idea of normal — all arrive coded male, treating the male half of life as standard and the rest as exception. Name-and-gloss the family\u2019s key phrase, the public/private split: the division that marks workplaces, parliaments and streets as public, and home as private. Feminists argue the split hid the home from scrutiny, so power inside it stayed beyond the law\u2019s reach. The family\u2019s axis answer: the state serves interests already organised male — unless the split itself is named and contested.' },
  { kind: 'para', text: 'One recap before India. Six families now stand on the board. Liberal: the individual\u2019s rights, by consent, 1689. Neo-liberal: the individual\u2019s choices, with a three-function state, 1944 and 1974. Marxist: the owners\u2019 class, 1848 and 1917. Pluralist: the bargaining groups, 1908, 1925, 1961, 1971. Post-colonial: the inherited twin face, 1961 and 1978. Feminist: the public/private split, 1988 and 1989. Feel the axis under all six. One question. Six answers. Now watch India refuse to pick just one.' },

  /* ---------------- the indian reading ---------------- */
  { kind: 'heading', text: 'The Indian Reading: One State, a Mixed Register' },
  { kind: 'para', text: 'India\u2019s Constitution sounds like several families at once, and that is the point. It is liberal: rights, courts, elections, limited by the text itself. It carries pluralist habits: parties, pressure groups, bargaining. It admits the post-colonial inheritance: borders, services and registers handed over at independence. And from its birth it promised a welfare role that no night watchman would recognise. Political scientists call this the mixed register. The exam insight is simple: India does not sit in one family. It borrows the ladder from several and climbs it in its own order.' },
  { kind: 'para', text: 'Take the Preamble first. The word socialist arrived there by amendment, not by the original draft. The date is pinned, and examiners adore it: 18 December 1976. On that day the 42nd Amendment inserted the word socialist into the Preamble. Say the two facts in one breath: the word socialist, added to the Preamble by the 42nd Amendment, on 18 December 1976. Before that date the Preamble promised justice, liberty, equality and fraternity without the word. After it, the state\u2019s aims carried an explicit welfare direction. One word, one amendment, one date: the cleanest recall line in this lesson.' },
  { kind: 'para', text: 'Now the Directive Principles — name-and-gloss: directions to the state in Part IV of the Constitution, goals for policy rather than courtroom claims. Article 39(b) directs the state to distribute the material resources of the community for the common good. Article 39(c) directs it to prevent the concentration of wealth in a few hands. Read the pair against the axis. This is the Marxist question asked in liberal grammar. Whose interest? The community\u2019s — by constitutional direction. No revolution required; a directive instead, standing in the text, waiting for policy to climb.' },
  { kind: 'figure', caption: 'The function ladder: the night-watchman three on the left, the welfare four on the right, and the sum 3 + 4 = 7 across the base.', svg: pol7ALadderSvg({ aria: 'Staircase of seven steps with defence, police and courts as the night-watchman three and education, health, social security and infrastructure as the welfare four, summing 3 + 4 = 7' }) },
  { kind: 'para', text: 'Read the ladder from the bottom step. The first family of steps is the night-watchman three: defence, police, courts — the neo-liberal menu, the minimum any state must do. The upper steps are the welfare additions: education, health, social security, infrastructure. Count the whole flight. Three guard steps plus four welfare steps, and the arithmetic is the lesson\u2019s little formula: 3 + 4 = 7. Every state stands somewhere on this staircase. The night watchman stands on step three and stops. India\u2019s directives point the state up the remaining flight.' },
  { kind: 'derivation', title: 'The function ladder: deriving 3 + 4 = 7', statement: 'Every state function sits on one staircase. Derive the seven steps from their two groups.', steps: [
    { label: 'Count the guard steps', explanation: 'The night-watchman minimum holds three functions: defence against external attack, police against internal crime, courts to settle disputes. Count them: 3.', formula: '3' },
    { label: 'Count the welfare steps', explanation: 'Now, add the welfare additions a welfare state takes on: education, health, social security, infrastructure. Count them: 4.', formula: '4' },
    { label: 'Add the two groups', explanation: 'So, sum the guard steps and the welfare steps: the full function ladder of a modern welfare state holds seven steps.', formula: '3 + 4 = 7' },
    { label: 'Place the families on it', explanation: 'The neo-liberal family stops at step 3. The liberal umpire usually adds part of the flight. The Indian directives — Article 39(b) and Article 39(c) — aim the state at the top.' },
  ], result: '3 + 4 = 7: three night-watchman functions plus four welfare functions give the seven-step function ladder.' },
  { kind: 'formula', name: 'The function ladder', latex: '3 + 4 = 7', note: 'The night-watchman three (defence, police, courts) plus the welfare four (education, health, social security, infrastructure). India\u2019s state aims above step 3 by constitutional direction.' },
  { kind: 'para', text: 'Place India on the staircase honestly. At independence it took the guard steps as its own: defence, police, courts. Then it kept climbing. Schools for a population the empire left mostly unschooled — education. Hospitals and public health campaigns — health. Pensions and safety nets — social security. Dams, roads and railways — infrastructure. The climb was slow, uneven, argued over. But the direction was written into the text itself: the socialist word of 18 December 1976 above, Articles 39(b) and 39(c) below, both pointing up the flight.' },
  { kind: 'figure', caption: 'The Indian mixed bridge: the DPSP pier at Articles 39(b) and 39(c), the Preamble pier at the 42nd Amendment of 18 December 1976, and the welfare ladder riding the arch between them.', svg: pol7AIndiaSvg({ aria: 'Bridge with a DPSP pier naming Article 39(b) material resources and Article 39(c) concentration of wealth, a Preamble pier naming the socialist word of the 42nd Amendment on 18 December 1976, and a span carrying the function ladder 3 + 4 = 7' }) },
  { kind: 'para', text: 'Read the bridge like an engineer. Pier one stands in Part IV: Article 39(b) on material resources, Article 39(c) on concentration of wealth. Pier two stands in the Preamble: the word socialist, inserted by the 42nd Amendment on 18 December 1976. The span between them carries the function ladder — 3 + 4 = 7 — because the two piers hold it up together. Remove a pier and the ladder sags. Directives without the pledge drift. A pledge without directives is decoration. India\u2019s state, in one picture, is the bridge: liberal pillars, a welfare deck, a mixed register all the way across.' },
  { kind: 'table', caption: 'The six families at a glance: the axis answer, the anchor books and the anchor years.', head: ['family', 'the state is\u2026', 'anchor books', 'anchor years'], rows: [
    ['liberal', 'a neutral umpire guarding rights by consent', 'Two Treatises of Government; On Liberty; A Theory of Justice', '1689; 1859; 1971'],
    ['neo-liberal', 'a night watchman: defence, police, courts — nothing more', 'The Road to Serfdom; Anarchy, State, and Utopia', '1944; 1974'],
    ['Marxist', 'class rule: the committee of the owners', 'the Manifesto; State and Revolution', '1848; 1917'],
    ['pluralist', 'one association among many; power spread across groups', 'The Process of Government; A Grammar of Politics; Who Governs?; Polyarchy', '1908; 1925; 1961; 1971'],
    ['post-colonial', 'the inherited twin face: extractor and rule-keeper', 'The Wretched of the Earth; Orientalism', '1961; 1978'],
    ['feminist', 'coded male: the public/private split ignored', 'The Sexual Contract; Toward a Feminist Theory of the State', '1988; 1989'],
  ] },
  { kind: 'table', caption: 'The four elements of the state, each with the home picture that carries it.', head: ['element', 'what it is', 'the home picture'], rows: [
    ['population', 'the people who permanently belong', 'the residents of the society'],
    ['territory', 'the defined land and waters under its control', 'the society\u2019s plot inside the boundary wall'],
    ['government', 'the machinery that makes and applies rules now', 'the elected committee'],
    ['sovereignty', 'the final say over its own rules', 'no landlord above the society'],
  ] },
  { kind: 'terms', items: [
    { term: 'night-watchman state', def: 'the neo-liberal minimal state that keeps defence, police and courts and nothing else; Nozick\u2019s 1974 menu.' },
    { term: 'veil of ignorance', def: 'Rawls\u2019s 1971 device: choose society\u2019s rules before knowing your own seat, so the rules must be fair to every seat.' },
    { term: 'bourgeoisie', def: 'the owners of production — land, factories, money; the class the Manifesto of 1848 says the executive serves.' },
    { term: 'base and superstructure', def: 'the Marxist two-floor picture: the economic base shapes the legal and ideological superstructure standing on it.' },
    { term: 'pressure group', def: 'an organised body pushing one shared interest; the pluralist unit of power, from Bentley\u2019s 1908 lens onward.' },
    { term: 'Polyarchy', def: 'Dahl\u2019s 1971 word for modern mass democracy: rule by the many, carried by elections and participation.' },
    { term: 'post-colonial state', def: 'the state that inherits the colonial machinery — the extractor\u2019s files and the rule-keeper\u2019s registers — after independence.' },
    { term: 'public/private split', def: 'the division that marks workplaces and parliaments as public and the home as private; the feminist family\u2019s target.' },
    { term: 'material resources', def: 'the community\u2019s natural and economic wealth, which Article 39(b) directs the state to distribute for the common good.' },
    { term: 'welfare ladder', def: 'the function ladder: the night-watchman three plus the welfare four, 3 + 4 = 7, that a welfare state climbs.' },
  ] },

  /* ---------------- exam corner ---------------- */
  { kind: 'heading', text: 'Exam Corner: Where the Questions Come From' },
  { kind: 'para', text: 'Know the map of the examiners before you revise. This lesson sits in unit 1, Political Theory, of the UGC-NET Political Science syllabus — the six families, their anchor books and their years are exactly the unit\u2019s register. UPSC General Studies 2 asks the applied half: the functions and responsibilities of the Union and the States, which is the function ladder in government clothing. CUET political science tests the definitions and the thinkers at recall level. State PSCs recycle the same bank: match the thinker to the year, place the idea in the family, recite the ladder.' },
  { kind: 'callout', tone: 'exam', title: 'The three recall lines examiners pay for', text: 'Exam-style, three lines carry most of the marks. Line one, the thinkers with years: Locke 1689, Mill 1859, Bentley 1908, Marx and Engels 1848, Lenin 1917, Hayek 1944, Laski 1925, Dahl 1961 and 1971, Fanon 1961, Said 1978, Pateman 1988, MacKinnon 1989, Rawls 1971, Nozick 1974. Line two, the Indian register: the word socialist entered the Preamble by the 42nd Amendment on 18 December 1976, and Articles 39(b) and 39(c) target material resources and the concentration of wealth. Line three, the ladder: defence, police, courts, then education, health, social security, infrastructure — 3 + 4 = 7. Drill the three lines and the objective section is yours.' },
  { kind: 'para', text: 'One habit separates the topper from the crowd in written answers. Examiners reward the axis move. Open any theory answer by naming the question — whose interest does state power serve? Then place the thinker on it, and quote the anchor book with its year. A paragraph built that way answers more than was asked, in fewer words, with every token in its place. And when a question hands you a made-up country, as the exercises below do, classify by the menu. Count the functions. Look at the ownership. Check who is missing from the map. The families will name themselves.' },

  /* ---------------- the walk ---------------- */
  { kind: 'heading', text: 'The Lesson in One Walk' },
  { kind: 'para', text: 'Walk the whole lesson in one breath. A state is four elements: population, territory, government, sovereignty. One axis sorts six families: whose interest does state power serve? Liberal — the individual by consent, 1689. Neo-liberal — the individual with a night-watchman three, 1944 and 1974. Marxist — the owners\u2019 committee, 1848 and 1917. Pluralist — the bargaining groups, 1908, 1925, 1961, 1971. Post-colonial — the inherited twin face, 1961 and 1978. Feminist — the public/private split, 1988 and 1989. India answers on a bridge: the socialist word of 18 December 1976 on one pier, Articles 39(b) and 39(c) on the other, and the function ladder riding the span, 3 + 4 = 7. Now prove it. Quiz first, exercises after.' },

  /* ---------------- quiz ---------------- */
  { kind: 'quiz', title: 'Quiz: the state and its theories in five questions', items: [
    { q: 'Who wrote A Theory of Justice (1971), the book behind the veil of ignorance?', options: ['Robert Nozick', 'John Rawls', 'John Stuart Mill', 'John Locke', 'Friedrich Hayek'], answer: 1, explain: 'John Rawls published A Theory of Justice in 1971 and built fairness from behind the veil of ignorance. Nozick wrote Anarchy, State, and Utopia in 1974, on the other side of the argument. Mill wrote On Liberty in 1859. Locke wrote Two Treatises of Government in 1689. Hayek wrote The Road to Serfdom in 1944 — liberal or neo-liberal anchors all, but none of them is Rawls\u2019s book.' },
    { q: 'The night-watchman state keeps exactly which three functions?', options: ['defence, police and courts', 'defence, police and schools', 'courts, taxation and welfare', 'police, elections and pensions', 'defence, health and courts'], answer: 0, explain: 'The neo-liberal menu is defence, police, courts — and nothing beyond. Each distractor smuggles in a welfare function: schools and pensions belong to the welfare ladder\u2019s upper steps, and taxation for redistribution is exactly what Nozick refused. The test is simple. If an option names a fourth function, it has left the night-watchman family.' },
    { q: 'In which year did Marx and Engels publish the Manifesto?', options: ['1859', '1689', '1917', '1944', '1848'], answer: 4, explain: 'The Manifesto appeared in 1848, the year of revolutions in Europe. The distractors are the other pinned years doing other jobs: 1859 is Mill\u2019s On Liberty, 1689 is Locke\u2019s Two Treatises, 1917 is Lenin\u2019s State and Revolution, and 1944 is Hayek\u2019s The Road to Serfdom.' },
    { q: 'How did the Preamble of the Indian Constitution acquire the word socialist?', options: ['it was there in the original draft of 1950', 'by the 42nd Amendment, on 18 December 1976', 'by the 44th Amendment of 1978', 'by a Supreme Court ruling in 1973', 'by the 61st Amendment of 1989'], answer: 1, explain: 'The 42nd Amendment inserted the word socialist into the Preamble on 18 December 1976. The original Preamble did not carry the word, so option one reverses the history. The 44th Amendment of 1978 came later and undid other changes, not this one. No court ruling added the word, and the 61st Amendment of 1989 lowered the voting age — a different register altogether.' },
    { q: 'Article 39(c) of the Directive Principles targets which of these?', options: ['equal wages for every kind of work', 'free uniforms for schoolchildren', 'no concentration of wealth in a few hands', 'compulsory voting in every election', 'a single language for the whole country'], answer: 2, explain: 'Article 39(c) directs the state to prevent the concentration of wealth in a few hands; its neighbour Article 39(b) directs the distribution of material resources for the common good. The distractors describe other registers — wages, schools, elections, language — none of which Article 39(c) addresses. Pair the two articles and neither can be confused again.' },
  ] },

  /* ---------------- exercises ---------------- */
  { kind: 'exercises', title: 'Fifteen questions on the state and its theories', sets: [
    { level: 'L1', questions: [
      { q: 'Name the family whose anchor book is The Road to Serfdom (1944), and give the thinker.', solution: [
        'Take the book first: The Road to Serfdom, 1944, is Friedrich Hayek\u2019s warning that state planning walks a road to lost freedom.',
        'Now, match the warning to the menu: the small-state answer places Hayek beside the family that keeps defence, police and courts only.',
        'So, the family is the neo-liberal family, the house of the night-watchman state.',
        'Hence the answer: the neo-liberal family, anchored by Friedrich Hayek\u2019s The Road to Serfdom of 1944.',
      ], answer: 'the neo-liberal family — Friedrich Hayek, The Road to Serfdom, 1944' },
      { q: 'Match each thinker to his anchor year: Rawls, Marx and Engels, Bentley.', solution: [
        'Take the three thinkers one at a time, and let each carry one book.',
        'Now, pair them: Rawls wrote A Theory of Justice in 1971; Marx and Engels published the Manifesto in 1848; Bentley wrote The Process of Government in 1908.',
        'Check the spread: the three years run 1848, 1908, 1971 — more than a century of theory-making on one axis.',
        'Hence the matches stand: Rawls 1971, Marx and Engels 1848, Bentley 1908.',
      ], answer: 'Rawls 1971; Marx and Engels 1848; Bentley 1908' },
    ] },
    { level: 'L2', questions: [
      { q: 'A thinker writes: the modern executive is, in effect, a committee for running the affairs of the owners. Place the idea on its family, and name the book and year it paraphrases.', solution: [
        'Take the clue first: a committee running affairs for the owners points at a ruling class.',
        'Now, place it: the Manifesto of 1848 described the executive as a committee of the bourgeoisie — the owning class.',
        'So, the family is the Marxist family, whose axis answer is class rule.',
        'Hence the placement: the Marxist family, paraphrasing Marx and Engels\u2019s Manifesto of 1848.',
      ], answer: 'the Marxist family — the Manifesto, 1848 (the committee of the bourgeoisie)' },
      { q: 'A thinker argues: taking a worker\u2019s earnings by threat, beyond the guard\u2019s wage, treats the worker\u2019s time as public property. Name the family, the thinker and the year.', solution: [
        'Split the idea: it attacks taxation that funds anything beyond the minimal state.',
        'Take the family that shrinks the state to defence, police and courts: the neo-liberal family.',
        'Now, name the thinker: Nozick, Anarchy, State, and Utopia, 1974, whose taxation-as-forced-labour paraphrase this line echoes.',
        'Hence the answer: the neo-liberal family — Nozick, 1974.',
      ], answer: 'the neo-liberal family — Nozick, Anarchy, State, and Utopia, 1974' },
      { q: 'A thinker argues: the social contract had a hidden twin — a sexual contract that assigned women to men through marriage. Place the idea, and name the book and year.', solution: [
        'Take the clue: a hidden twin beneath a famous founding contract points at the feminist critique of the liberal consent story.',
        'Now, name the book: The Sexual Contract, 1988, by Carole Pateman.',
        'So, the family is the feminist family, which reads the state through the public/private split.',
        'Hence the placement: the feminist family — Pateman\u2019s The Sexual Contract, 1988.',
      ], answer: 'the feminist family — Pateman, The Sexual Contract, 1988' },
    ] },
    { level: 'L3', questions: [
      { q: 'The word socialist entered the Preamble on 18 December 1976. Name the amendment, and state what the original Preamble did not carry.', solution: [
        'Take the pinned date: 18 December 1976, the day the 42nd Amendment was enacted.',
        'Now, run the small arithmetic the date forces: a word added in 1976 cannot have been written in 1950.',
        'Check the conclusion: the original Preamble carried no word socialist.',
        'Hence the amendment is the 42nd, and the date proves the socialist pledge is an addition of 1976, not a founding word.',
      ], answer: 'the 42nd Amendment; the original 1950 Preamble carried no word socialist' },
      { q: 'State what Article 39(b) and Article 39(c) each direct, and place the pair on the axis question.', solution: [
        'Take the register first: Part IV of the Constitution, the Directive Principles.',
        'Take the first pin: Article 39(b) directs the state over the material resources of the community, for the common good.',
        'Take the second pin: Article 39(c) directs the state to prevent the concentration of wealth in a few hands.',
        'So, place the pair on the axis: both articles answer the community\u2019s interest — the welfare ladder written into the text.',
        'Hence the pair: Article 39(b) for material resources, Article 39(c) against concentration of wealth.',
      ], answer: 'Article 39(b): material resources for the common good; Article 39(c): no concentration of wealth' },
      { q: 'Dahl gave modern mass democracy a Greek-flavoured name in a 1971 book. Name the word and the book, and say what the word means.', solution: [
        'Take the thinker and year: Dahl, 1971, the book Polyarchy.',
        'Take the word: polyarchy, built on Greek roots for many and rule.',
        'Now, take the meaning: rule by the many, carried by elections and open participation.',
        'Hence the answer: Polyarchy — Dahl\u2019s 1971 name for a modern democracy where the many hold power through elections.',
      ], answer: 'Polyarchy (1971) — rule by the many, through elections and participation' },
    ] },
    { level: 'L4', questions: [
      { q: 'Classify the made-up country Zanubia: its government funds one army, one police force and one court system, and taxes almost nothing beyond that. Which family fits best, and what is its menu called?', solution: [
        'Count the functions Zanubia funds: defence, police, courts.',
        'Now, match to the ladder: that is exactly the night-watchman three, with no welfare steps above.',
        'Take the family that approves of the shrinkage: the neo-liberal family of Hayek and Nozick.',
        'Hence Zanubia is a night-watchman state, and the neo-liberal lens fits it best.',
      ], answer: 'the neo-liberal family — Zanubia keeps only the night-watchman three (defence, police, courts)' },
      { q: 'Classify Meridia: a country whose tax registers were built by an empire to extract wealth, and whose ministries still run on those files. Which family\u2019s lens fits best, and which twin face does the state show?', solution: [
        'Take the inheritance first: the registers and the habits were built under colonial rule.',
        'Take the two jobs the files still do: extracting wealth outward, and keeping the rules that protect the extracting.',
        'Now, take the lens: the post-colonial family — Fanon\u2019s The Wretched of the Earth, 1961 — reads exactly this inheritance.',
        'Hence Meridia fits the post-colonial lens, and the state shows the twin face: extractor plus rule-keeper.',
      ], answer: 'the post-colonial family — the twin face of extractor and rule-keeper' },
      { q: 'A state\u2019s budget funds defence, police and courts, and adds two welfare functions: education and health. Write its ladder as a sum, and state how many of the seven steps it climbs.', solution: [
        'Split the menu first: defence, police and courts are the night-watchman three.',
        'Now, add the welfare functions named: education and health are two of the four welfare steps.',
        'Sum the steps: 3 + 2 = 5 of the full ladder\u2019s 7.',
        'Hence the state stands five steps up: the guard three plus education and health, still short of social security and infrastructure.',
      ], answer: '3 + 2 = 5 — five of the seven steps (social security and infrastructure remain)' },
    ] },
    { level: 'L5', questions: [
      { q: 'A second made-up country, Kolovia, funds all seven functions on the ladder. Write the full sum, and name each group of steps.', solution: [
        'Take the guard block: defence, police and courts — the night-watchman three.',
        'Now, take the welfare block: education, health, social security and infrastructure — the welfare four.',
        'Sum the blocks: 3 + 4 = 7.',
        'Hence Kolovia stands on all seven steps of the welfare ladder — the climb the Indian reading asks of its state.',
      ], answer: '3 + 4 = 7 — the night-watchman three (defence, police, courts) plus the welfare four (education, health, social security, infrastructure)' },
      { q: 'Draw the Marxist two-floor house in words: where does the state stand, which floor does it guard, and which book and year anchor the picture? (S2)', figures: [
        { caption: 'S2 · The two-floor house: the base below, the superstructure above, the state on top guarding the owners.', svg: pol7AHouseSvg({ aria: 'Two-floor house diagram with the economic base on the ground floor, law and state in the superstructure above, and the roof labelled the state sits on top' }) },
      ], solution: [
        'Take the house: the ground floor is the base — who owns, who works; the upper floor is the superstructure — law, courts, government, ideas.',
        'Now, place the state: it stands upstairs, in the superstructure, under the roof of its own authority.',
        'Take the guard duty: the state watches over the owners downstairs — class rule from above.',
        'Name the anchor: the Manifesto of 1848, whose committee-of-the-bourgeoisie line the house paraphrases.',
        'Hence the picture: in the Marxist reading the state is upstairs furniture for the base, superstructure guarding the owners.',
      ], answer: 'the state stands in the superstructure and guards the base\u2019s owners — the Manifesto, 1848' },
    ] },
    { level: 'L6', questions: [
      { q: 'Defend or attack: \u2018India should shrink to Nozick\u2019s minimal state.\u2019 Use the function ladder and the Indian register — the 42nd Amendment of 18 December 1976 and Articles 39(b) and 39(c) — in your answer.', solution: [
        'State the proposal first: Nozick, 1974, limits the state to defence, police and courts — the night-watchman three.',
        'Now, run the ladder: Article 39(b) on material resources and Article 39(c) on concentration of wealth aim the state past step 3, at the welfare four.',
        'Add the pledge: the word socialist, inserted into the Preamble by the 42nd Amendment on 18 December 1976, makes the climb a stated constitutional aim.',
        'Weigh both sides honestly: a defender of Nozick answers that liberty and efficiency shrink less; the constitutional text answers that the ladder was chosen deliberately.',
        'So, judge: the minimal state sits at step 3, while India\u2019s own text aims above it — the mixed register refuses the night watchman.',
        'Hence the attack stands stronger in India\u2019s frame: the ladder 3 + 4 = 7, the 1976 pledge and the two directives all outrun the minimal state.',
      ], answer: 'attack, on the constitutional evidence — Articles 39(b) and 39(c) and the socialist pledge of 18 December 1976 aim India above the night-watchman three' },
      { q: 'Build the six-family comparison from memory: for each family, give the axis answer and one anchor thinker with a year. Support with the classification card. (S3)', figures: [
        { caption: 'S3 · The six-family classification card: the axis answer and anchor thinkers with years, family by family.', svg: pol7AFamilySvg({ aria: 'Classification card with six rows for the liberal, neo-liberal, Marxist, pluralist, post-colonial and feminist families, each with its axis answer and anchor thinkers and years' }) },
      ], solution: [
        'Run the axis question down the six rows: whose interest does state power serve?',
        'Now, fill the answer column: liberal — the individual by consent; neo-liberal — the individual with a minimal state; Marxist — the owners\u2019 class; pluralist — no single interest, the groups; post-colonial — the inherited twin face; feminist — the male-coded public/private split.',
        'Pin one anchor per row: Locke 1689, Hayek 1944, Marx and Engels 1848, Bentley 1908, Fanon 1961, Pateman 1988.',
        'Check the card: six answers, six anchors, every family pinned to its year, as (S3) lays out.',
        'Hence the card rebuilt from memory is the whole lesson in six lines: the answer names the family, and the year pins the book.',
      ], answer: 'six rows — liberal/Locke 1689, neo-liberal/Hayek 1944, Marxist/Marx and Engels 1848, pluralist/Bentley 1908, post-colonial/Fanon 1961, feminist/Pateman 1988' },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson object — exported exactly once                           */
/* ------------------------------------------------------------------ */


/**
 * political-science — chapter 7 — lesson 7.2 "The Federal Structure and Its
 * Challenges" (SEAT B of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-B — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the Indian federation: Article 1's Union of States, the
 * Seventh Schedule's three lists, the money between the floors (Article 270,
 * the Finance Commission register 1951-2026, the Rs-100 divisible-pool walk),
 * the GST Council's weighted voting, the third stratum (73rd/74th), the
 * challenges (Article 356 and Bommai, the statehood demands), and the
 * talking machines (262, 263, the zonal councils, Sarkaria, Punchhi).
 *
 * Prefix law: every helper carries the pol7B prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Bc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const pol7Bhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7BListsSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The Seventh Schedule three lists side by side: the Union List grown from 97 to 100 entries, the State List shrunk from 66 to 61, the Concurrent List grown from 47 to 52, with the sum badges 210 original and 213 now">`
    + `<rect x="8" y="8" width="744" height="324" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the three lists of the Seventh Schedule (Article 246)</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>same rulebook, three shelves — the centre keeps the biggest shelf</text>`
    + `<rect x="40" y="84" width="210" height="180" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="145" y="112" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>UNION LIST</text>`
    + `<text x="145" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.ink}" ${pol7Bhalo}>100</text>`
    + `<text x="145" y="166" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>was 97 at the start</text>`
    + `<text x="145" y="190" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>defence, foreign affairs,</text>`
    + `<text x="145" y="210" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>banking, railways, citizenship</text>`
    + `<rect x="275" y="84" width="210" height="180" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="112" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>STATE LIST</text>`
    + `<text x="380" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.ink}" ${pol7Bhalo}>61</text>`
    + `<text x="380" y="166" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>was 66 at the start</text>`
    + `<text x="380" y="190" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>police, public health,</text>`
    + `<text x="380" y="210" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>agriculture, local government</text>`
    + `<rect x="510" y="84" width="210" height="180" fill="${pol7Bc.panel2}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="615" y="112" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>CONCURRENT LIST</text>`
    + `<text x="615" y="140" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.ink}" ${pol7Bhalo}>52</text>`
    + `<text x="615" y="166" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>was 47 at the start</text>`
    + `<text x="615" y="190" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>education, forests,</text>`
    + `<text x="615" y="210" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>marriage, bankruptcy</text>`
    + `<rect x="40" y="284" width="340" height="36" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="210" y="307" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>at the start: 97 + 66 + 47 = 210 entries</text>`
    + `<rect x="410" y="284" width="310" height="36" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="565" y="307" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>today: 100 + 61 + 52 = 213 entries</text>`
    + `</svg>`
}

function pol7BMoneySvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The Rs-100 divisible pool walk: gross central taxes of 100, minus cesses and surcharges that stay outside, leaving the divisible pool, then split 41 to the states and 59 retained by the Union">`
    + `<rect x="8" y="8" width="744" height="304" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the Rs-100 walk: Article 270 and the divisible pool</text>`
    + `<rect x="40" y="66" width="300" height="54" fill="${pol7Bc.panel}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="190" y="90" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>gross central taxes: Rs 100</text>`
    + `<text x="190" y="110" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>every rupee the Union collects</text>`
    + `<defs><marker id="pol7Bar1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Bc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="340" y1="93" x2="398" y2="93" stroke="${pol7Bc.green}" stroke-width="2.2" marker-end="url(#pol7Bar1)"/>`
    + `<text x="368" y="82" text-anchor="middle" font-size="11" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>minus cesses</text>`
    + `<rect x="400" y="66" width="320" height="54" fill="${pol7Bc.white}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="90" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>the DIVISIBLE POOL</text>`
    + `<text x="560" y="110" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>cesses and surcharges stay OUT</text>`
    + `<line x1="560" y1="120" x2="300" y2="180" stroke="${pol7Bc.amber}" stroke-width="2.4" marker-end="url(#pol7Bar1)"/>`
    + `<line x1="560" y1="120" x2="600" y2="180" stroke="${pol7Bc.amber}" stroke-width="2.4" marker-end="url(#pol7Bar1)"/>`
    + `<rect x="150" y="184" width="300" height="64" fill="${pol7Bc.panel2}" stroke="${pol7Bc.amber}" stroke-width="2.4" rx="8"/>`
    + `<text x="300" y="212" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>41 to the STATES</text>`
    + `<text x="300" y="234" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the Finance Commission's share (Article 280)</text>`
    + `<rect x="470" y="184" width="250" height="64" fill="${pol7Bc.white}" stroke="${pol7Bc.deep}" stroke-width="2.4" rx="8"/>`
    + `<text x="595" y="212" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>59 the UNION keeps</text>`
    + `<text x="595" y="234" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>41 + 59 = 100, always</text>`
    + `<rect x="40" y="262" width="680" height="36" fill="${pol7Bc.panel}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="285" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>the 16th Commission kept the state share at 41% for 2026-31, exactly as the 15th did</text>`
    + `</svg>`
}

function pol7BTierSvg(): string {
  return `<svg viewBox="0 0 760 360" role="img" aria-label="The three-tier panchayat ladder beside the urban ladder: the gram sabha at the base, then the village panchayat, the optional intermediate tier below twenty lakh population, then the district, and beside it the municipalities, with the 29 and 18 subject badges">`
    + `<rect x="8" y="8" width="744" height="344" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the third stratum: 73rd and 74th Amendments (1993)</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>villages on the left, towns on the right — both got a constitutional floor</text>`
    + `<rect x="40" y="270" width="340" height="54" fill="${pol7Bc.panel}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="294" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>gram sabha (Article 243A)</text>`
    + `<text x="210" y="314" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the whole village — the base of everything</text>`
    + `<rect x="40" y="200" width="340" height="54" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="224" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>village panchayat</text>`
    + `<text x="210" y="244" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>five-year term, direct election</text>`
    + `<rect x="40" y="130" width="340" height="54" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="154" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>intermediate tier (243B)</text>`
    + `<text x="210" y="174" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>optional when the state has under 20 lakh people</text>`
    + `<rect x="40" y="72" width="340" height="52" fill="${pol7Bc.panel2}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="210" y="94" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>zilla parishad — the district</text>`
    + `<text x="210" y="114" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the top of the panchayat ladder</text>`
    + `<rect x="420" y="206" width="320" height="118" fill="${pol7Bc.panel}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="580" y="234" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>municipalities (74th)</text>`
    + `<text x="580" y="258" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>nagar panchayats, councils,</text>`
    + `<text x="580" y="278" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>corporations — Part IXA,</text>`
    + `<text x="580" y="298" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>Articles 243P to 243ZG</text>`
    + `<rect x="420" y="72" width="320" height="124" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="580" y="100" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>the subject badges</text>`
    + `<text x="580" y="124" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>11th Schedule: 29 subjects for panchayats</text>`
    + `<text x="580" y="144" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>12th Schedule: 18 subjects for municipalities</text>`
    + `<text x="580" y="168" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>in force 24 April and 1 June 1993</text>`
    + `</svg>`
}

function pol7BTimelineSvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The federal timeline from 1951 to 2026: the first Finance Commission and Punjab President's Rule, the zonal councils, the North-Eastern Council, Sarkaria, the Inter-State Council, the 73rd and 74th Amendments, Bommai, Punchhi, Telangana, GST, and the 16th Finance Commission">`
    + `<rect x="8" y="8" width="744" height="304" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the federal timeline, 1951 to 2026</text>`
    + `<line x1="60" y1="70" x2="60" y2="286" stroke="${pol7Bc.sep}" stroke-width="5"/>`
    + `<circle cx="60" cy="84" r="6" fill="${pol7Bc.orange}"/>`
    + `<text x="80" y="82" font-size="12.5" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>1951 — first Finance Commission (K.C. Neogy); Punjab, the first President's Rule</text>`
    + `<circle cx="60" cy="112" r="6" fill="${pol7Bc.green}"/>`
    + `<text x="80" y="110" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>1956 — five zonal councils (States Reorganisation Act); 1971 — the North-Eastern Council</text>`
    + `<circle cx="60" cy="140" r="6" fill="${pol7Bc.amber}"/>`
    + `<text x="80" y="138" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>1983 — the Sarkaria Commission appointed; its 1988 report carries 247 recommendations</text>`
    + `<circle cx="60" cy="168" r="6" fill="${pol7Bc.teal}"/>`
    + `<text x="80" y="166" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>28 May 1990 — the Inter-State Council (Article 263, on Sarkaria's advice)</text>`
    + `<circle cx="60" cy="196" r="6" fill="${pol7Bc.orange}"/>`
    + `<text x="80" y="194" font-size="12.5" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>24 April and 1 June 1993 — the 73rd and 74th Amendments in force</text>`
    + `<circle cx="60" cy="224" r="6" fill="${pol7Bc.red}"/>`
    + `<text x="80" y="222" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>1994 — S.R. Bommai: President's Rule gets its judicial discipline</text>`
    + `<circle cx="60" cy="252" r="6" fill="${pol7Bc.green}"/>`
    + `<text x="80" y="250" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>2007-10 — Punchhi; 2 June 2014 — Telangana, the 29th state; 2016 — GST (101st)</text>`
    + `<circle cx="60" cy="280" r="6" fill="${pol7Bc.amber}"/>`
    + `<text x="80" y="278" font-size="12.5" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>31 Dec 2023 — the 16th Commission set up; 1 Feb 2026 — its report tabled</text>`
    + `</svg>`
}

function pol7BPoolWalkSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution ruler for a toy divisible pool: gross 90, cesses 10, pool 80, state share 41 percent gives 32.8 and the Union keeps 47.2">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the toy pool walk: gross 90, cesses 10, pool 80</text>`
    + `<line x1="80" y1="150" x2="680" y2="150" stroke="${pol7Bc.sep}" stroke-width="6"/>`
    + `<rect x="80" y="120" width="328" height="30" fill="${pol7Bc.panel2}" stroke="${pol7Bc.amber}" stroke-width="2"/>`
    + `<text x="244" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>states: 41% of 80 = 32.8</text>`
    + `<rect x="408" y="120" width="272" height="30" fill="${pol7Bc.panel}" stroke="${pol7Bc.green}" stroke-width="2"/>`
    + `<text x="544" y="140" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>Union: 59% of 80 = 47.2</text>`
    + `<text x="380" y="192" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>check: 32.8 + 47.2 = 80 — the whole pool, always</text>`
    + `</svg>`
}

function pol7BRepugnancySvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution flow for Article 254 repugnancy: a clash between a Union law and a State law on the Concurrent List ends with the Union law winning, unless the state law took the President's assent door">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the repugnancy path (Article 254)</text>`
    + `<rect x="40" y="66" width="200" height="80" fill="${pol7Bc.panel}" stroke="${pol7Bc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="140" y="98" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.amber}" ${pol7Bhalo}>Union law says A</text>`
    + `<text x="140" y="122" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>state law says B</text>`
    + `<text x="140" y="140" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>same Concurrent subject</text>`
    + `<defs><marker id="pol7Bar2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Bc.teal}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="240" y1="106" x2="300" y2="106" stroke="${pol7Bc.teal}" stroke-width="2.2" marker-end="url(#pol7Bar2)"/>`
    + `<rect x="304" y="46" width="420" height="56" fill="${pol7Bc.panel2}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="514" y="70" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>no presidential assent: the Union law wins</text>`
    + `<text x="514" y="92" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>the state law is void to the extent of the clash</text>`
    + `<rect x="304" y="122" width="420" height="56" fill="${pol7Bc.white}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="514" y="146" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>presidential assent given: the state law lives</text>`
    + `<text x="514" y="168" text-anchor="middle" font-size="12" fill="${pol7Bc.ink}" ${pol7Bhalo}>but any later Union law can still override it</text>`
    + `</svg>`
}

function pol7BCouncilSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution board for the GST Council weighted vote: the Union holds one third, the states two thirds, and a decision needs three quarters of the weighted votes">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>the GST Council's weighted vote (Article 279A)</text>`
    + `<rect x="60" y="70" width="240" height="110" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="180" y="104" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.orange}" ${pol7Bhalo}>1/3</text>`
    + `<text x="180" y="132" text-anchor="middle" font-size="13" fill="${pol7Bc.ink}" ${pol7Bhalo}>the Union's weight</text>`
    + `<text x="180" y="154" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>the Finance Minister chairs</text>`
    + `<rect x="460" y="70" width="240" height="110" fill="${pol7Bc.panel2}" stroke="${pol7Bc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="580" y="104" text-anchor="middle" font-size="26" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>2/3</text>`
    + `<text x="580" y="132" text-anchor="middle" font-size="13" fill="${pol7Bc.ink}" ${pol7Bhalo}>the states' weight, shared equally</text>`
    + `<text x="580" y="154" text-anchor="middle" font-size="12" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>each state minister votes inside it</text>`
    + `<rect x="60" y="192" width="640" height="34" fill="${pol7Bc.white}" stroke="${pol7Bc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="214" text-anchor="middle" font-size="13" fill="${pol7Bc.tealInk}" ${pol7Bhalo}>a decision needs 3/4 of the weighted votes — neither side can walk alone</text>`
    + `</svg>`
}

function pol7BBommaiSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution checklist for President's Rule after Bommai: the Governor's report is not gospel, the majority is tested on the house floor, the proclamation needs parliamentary approval in two months, and judicial review is open">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Bc.white}" stroke="${pol7Bc.red}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Bc.deep}" ${pol7Bhalo}>President's Rule with the Bommai brakes (1994)</text>`
    + `<rect x="40" y="60" width="340" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="210" y="87" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>the Governor's report is advice, not proof</text>`
    + `<rect x="400" y="60" width="320" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="560" y="87" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>the majority test happens on the floor</text>`
    + `<rect x="40" y="120" width="340" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="210" y="147" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>Parliament must approve within two months</text>`
    + `<rect x="400" y="120" width="320" height="44" fill="${pol7Bc.panel}" stroke="${pol7Bc.orange}" stroke-width="2" rx="8"/>`
    + `<text x="560" y="147" text-anchor="middle" font-size="12.5" fill="${pol7Bc.ink}" ${pol7Bhalo}>courts can review the proclamation</text>`
    + `<rect x="40" y="180" width="680" height="34" fill="${pol7Bc.white}" stroke="${pol7Bc.red}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="202" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Bc.red}" ${pol7Bhalo}>Article 356 is the last door, not the first one</text>`
    + `</svg>`
}


/**
 * political-science — chapter 7 — lesson 7.3 "The Union Executive and the
 * Parliament" (SEAT C of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-C — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the two hands of the republic: the President (Articles
 * 52-62, the 2022 electoral-college tally from the ECI result sheet, the
 * three vetoes, the pocket veto of 1986, the ordinance clock) and the two
 * houses (552/543, 250=238+12/245, the quorum, the money-bill track, the
 * three joint sittings, the Tenth Schedule, and the committee census
 * 22+30+22+24x31=744).
 *
 * Prefix law: every helper carries the pol7C prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Cc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const pol7Chalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7CCollegeSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The presidential electoral college: elected members of Parliament and elected members of the state assemblies walk in through two doors, nominated members are kept out, and the 2022 badges read 4803 electors, 771 MPs and 4032 MLAs">`
    + `<rect x="8" y="8" width="744" height="314" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the electoral college (Article 55)</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Cc.tealInk}" ${pol7Chalo}>two doors in, one crowd kept out — the 2022 badges below</text>`
    + `<rect x="40" y="84" width="330" height="92" fill="${pol7Cc.panel}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="205" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>DOOR 1 — elected MPs</text>`
    + `<text x="205" y="140" text-anchor="middle" font-size="13" fill="${pol7Cc.ink}" ${pol7Chalo}>Lok Sabha + Rajya Sabha, elected only</text>`
    + `<text x="205" y="162" text-anchor="middle" font-size="12" fill="${pol7Cc.tealInk}" ${pol7Chalo}>2022: 771 such electors</text>`
    + `<rect x="390" y="84" width="330" height="92" fill="${pol7Cc.panel2}" stroke="${pol7Cc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="555" y="116" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>DOOR 2 — elected MLAs</text>`
    + `<text x="555" y="140" text-anchor="middle" font-size="13" fill="${pol7Cc.ink}" ${pol7Chalo}>the states, plus Delhi and Puducherry</text>`
    + `<text x="555" y="162" text-anchor="middle" font-size="12" fill="${pol7Cc.tealInk}" ${pol7Chalo}>2022: 4,032 such electors</text>`
    + `<rect x="40" y="192" width="680" height="44" fill="${pol7Cc.panel}" stroke="${pol7Cc.red}" stroke-width="2" rx="8"/>`
    + `<text x="380" y="210" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.red}" ${pol7Chalo}>KEPT OUT: nominated members, and MLCs — only ELECTED votes count</text>`
    + `<text x="380" y="228" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>single transferable vote, by secret ballot, proportional representation</text>`
    + `<rect x="40" y="252" width="680" height="52" fill="${pol7Cc.white}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="274" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>the 2022 badge: 4,803 electors = 771 + 4,032</text>`
    + `<text x="380" y="294" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>Murmu 676,803 · Sinha 380,177 · total 1,056,980 · quota 528,491 · margin 296,626</text>`
    + `</svg>`
}

function pol7CVetoSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The veto decision tree: a bill reaches the President, who may assent, return a non-money bill once for reconsideration, sit on it indefinitely which is the pocket veto as Zail Singh did in 1986, or reserve a state bill; money bills face deemed assent after 14 days">`
    + `<rect x="8" y="8" width="744" height="324" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the President\u2019s three vetoes (Article 111)</text>`
    + `<rect x="290" y="56" width="180" height="44" fill="${pol7Cc.panel}" stroke="${pol7Cc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="78" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>a bill arrives</text>`
    + `<text x="380" y="94" text-anchor="middle" font-size="11" fill="${pol7Cc.ink}" ${pol7Chalo}>passed by both houses</text>`
    + `<defs><marker id="pol7Car1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Cc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="380" y1="100" x2="120" y2="140" stroke="${pol7Cc.green}" stroke-width="2" marker-end="url(#pol7Car1)"/>`
    + `<line x1="380" y1="100" x2="380" y2="140" stroke="${pol7Cc.green}" stroke-width="2" marker-end="url(#pol7Car1)"/>`
    + `<line x1="380" y1="100" x2="640" y2="140" stroke="${pol7Cc.green}" stroke-width="2" marker-end="url(#pol7Car1)"/>`
    + `<rect x="30" y="144" width="200" height="72" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="130" y="168" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>ASSENT</text>`
    + `<text x="130" y="190" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>the bill becomes law</text>`
    + `<rect x="270" y="144" width="220" height="72" fill="${pol7Cc.panel2}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="166" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>RETURN ONCE</text>`
    + `<text x="380" y="186" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>the suspensive veto: one reconsideration</text>`
    + `<text x="380" y="204" text-anchor="middle" font-size="11.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>repassed? the President must assent</text>`
    + `<rect x="530" y="144" width="200" height="72" fill="${pol7Cc.panel}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="630" y="166" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>SIT ON IT</text>`
    + `<text x="630" y="186" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>the POCKET veto — no time limit</text>`
    + `<text x="630" y="204" text-anchor="middle" font-size="11.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>Zail Singh, 1986, the Post Office Bill</text>`
    + `<rect x="30" y="240" width="700" height="52" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2" rx="8"/>`
    + `<text x="380" y="262" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Cc.tealInk}" ${pol7Chalo}>the money-bill branch (Article 108(4)): no return — deemed assent after 14 days</text>`
    + `<text x="380" y="282" text-anchor="middle" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>and state bills reserved under Article 201: the President\u2019s veto there is ABSOLUTE</text>`
    + `<rect x="30" y="300" width="700" height="26" fill="${pol7Cc.panel}" stroke="${pol7Cc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="318" text-anchor="middle" font-size="11.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>absolute = reserve or keep · suspensive = return once · pocket = sit forever</text>`
    + `</svg>`
}

function pol7CBillSvg(): string {
  return `<svg viewBox="0 0 760 360" role="img" aria-label="The two-track bill journey: an ordinary bill travels both houses with a joint sitting after a deadlock, three joint sittings in history, while a money bill travels the Lok Sabha only with the Speaker certifying and the Rajya Sabha holding it 14 days with recommendations">`
    + `<rect x="8" y="8" width="744" height="344" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>how a bill becomes law: the two tracks</text>`
    + `<rect x="40" y="66" width="320" height="64" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="92" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>TRACK A — ordinary bill</text>`
    + `<text x="200" y="114" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>both houses, any house may start it</text>`
    + `<rect x="40" y="150" width="320" height="64" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>deadlock? the joint sitting (108)</text>`
    + `<text x="200" y="198" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>EXACTLY 3 in history: Dowry 1961,</text>`
    + `<rect x="40" y="216" width="320" height="30" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="1.8"/>`
    + `<text x="200" y="236" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>Banking Repeal 1978, POTA 2002</text>`
    + `<rect x="40" y="266" width="320" height="56" fill="${pol7Cc.white}" stroke="${pol7Cc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="290" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>then the President\u2019s assent</text>`
    + `<text x="200" y="310" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>absolute / suspensive / pocket apply</text>`
    + `<rect x="400" y="66" width="320" height="64" fill="${pol7Cc.panel2}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="92" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>TRACK B — money bill (110)</text>`
    + `<text x="560" y="114" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>Lok Sabha ONLY — no upper-house start</text>`
    + `<rect x="400" y="150" width="320" height="64" fill="${pol7Cc.white}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="176" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>the SPEAKER certifies</text>`
    + `<text x="560" y="198" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>the certificate is final — 110(3)</text>`
    + `<rect x="400" y="234" width="320" height="64" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="560" y="258" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.tealInk}" ${pol7Chalo}>the Rajya Sabha holds it 14 DAYS</text>`
    + `<text x="560" y="278" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>recommendations only — the LS may reject</text>`
    + `<rect x="400" y="312" width="320" height="30" fill="${pol7Cc.panel2}" stroke="${pol7Cc.amber}" stroke-width="1.8"/>`
    + `<text x="560" y="332" text-anchor="middle" font-size="12" fill="${pol7Cc.ink}" ${pol7Chalo}>then deemed assent after 14 days (108(4))</text>`
    + `</svg>`
}

function pol7CCommitteeSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The committee census bar chart: Public Accounts 22 seats of 15 plus 7, Estimates 30 all Lok Sabha, Public Undertakings 22 of 15 plus 7, and 24 department related standing committees of 31 each, 744 seats in total">`
    + `<rect x="8" y="8" width="744" height="314" fill="${pol7Cc.white}" stroke="${pol7Cc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the committee census — who audits, who estimates</text>`
    + `<text x="380" y="60" text-anchor="middle" font-size="13" fill="${pol7Cc.tealInk}" ${pol7Chalo}>seat bars: Lok Sabha share dark, Rajya Sabha share light</text>`
    + `<rect x="70" y="90" width="120" height="34" fill="${pol7Cc.deep}" stroke="${pol7Cc.deep}" stroke-width="1.5"/>`
    + `<text x="200" y="112" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>PAC — 22 (15 + 7), opposition chair, CAG reports</text>`
    + `<rect x="70" y="132" width="164" height="34" fill="${pol7Cc.deep}"/>`
    + `<text x="244" y="154" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>Estimates — 30, ALL Lok Sabha</text>`
    + `<rect x="70" y="174" width="120" height="34" fill="${pol7Cc.deep}"/>`
    + `<rect x="190" y="174" width="28" height="34" fill="${pol7Cc.sep}"/>`
    + `<text x="228" y="196" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>Committee on Public Undertakings — 22 (15 + 7)</text>`
    + `<rect x="70" y="216" width="128" height="34" fill="${pol7Cc.deep}"/>`
    + `<rect x="198" y="216" width="61" height="34" fill="${pol7Cc.sep}"/>`
    + `<text x="270" y="238" font-size="12.5" fill="${pol7Cc.ink}" ${pol7Chalo}>24 DRSCs x 31 (21 + 10), set up 1993</text>`
    + `<rect x="70" y="266" width="560" height="34" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="2" rx="6"/>`
    + `<text x="350" y="288" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>the DRSC arithmetic: 24 x 31 = 744 committee seats</text>`
    + `</svg>`
}

function pol7CQuotaSvg(): string {
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Solution ruler for the 2022 quota arithmetic: total valid value 1056980, half is 528490, plus one gives the quota 528491, and Murmu with 676803 crosses it while Sinha with 380177 does not">`
    + `<rect x="8" y="8" width="744" height="224" fill="${pol7Cc.white}" stroke="${pol7Cc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the 2022 quota walk, one ruler</text>`
    + `<line x1="60" y1="150" x2="700" y2="150" stroke="${pol7Cc.sep}" stroke-width="6"/>`
    + `<circle cx="200" cy="150" r="7" fill="${pol7Cc.teal}"/>`
    + `<text x="200" y="132" text-anchor="middle" font-size="12.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>total 1,056,980</text>`
    + `<circle cx="380" cy="150" r="7" fill="${pol7Cc.green}"/>`
    + `<text x="380" y="132" text-anchor="middle" font-size="12.5" fill="${pol7Cc.deep}" ${pol7Chalo}>half = 528,490</text>`
    + `<circle cx="480" cy="150" r="7" fill="${pol7Cc.orange}"/>`
    + `<text x="490" y="132" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>quota = +1 = 528,491</text>`
    + `<rect x="120" y="170" width="300" height="36" fill="${pol7Cc.panel2}" stroke="${pol7Cc.orange}" stroke-width="2"/>`
    + `<text x="270" y="193" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>Murmu 676,803 — CROSSED, elected</text>`
    + `<rect x="440" y="170" width="240" height="36" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2"/>`
    + `<text x="560" y="193" text-anchor="middle" font-size="13" fill="${pol7Cc.tealInk}" ${pol7Chalo}>Sinha 380,177 — below quota</text>`
    + `</svg>`
}

function pol7CClockSvg(): string {
  return `<svg viewBox="0 0 760 220" role="img" aria-label="Solution clock for an ordinance: promulgated while Parliament is not sitting, must be laid before both houses, and approved within six weeks of reassembly or it dies, with the 44th Amendment rule that advice must be written">`
    + `<rect x="8" y="8" width="744" height="204" fill="${pol7Cc.white}" stroke="${pol7Cc.teal}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Cc.deep}" ${pol7Chalo}>the ordinance clock (Article 123 + the 44th Amendment)</text>`
    + `<rect x="40" y="60" width="200" height="70" fill="${pol7Cc.panel}" stroke="${pol7Cc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="140" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.amber}" ${pol7Chalo}>1. house not sitting</text>`
    + `<text x="140" y="114" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>advice must be WRITTEN (44th, 1978)</text>`
    + `<rect x="280" y="60" width="200" height="70" fill="${pol7Cc.white}" stroke="${pol7Cc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.orange}" ${pol7Chalo}>2. ordinance promulgated</text>`
    + `<text x="380" y="114" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>same force as an Act</text>`
    + `<rect x="520" y="60" width="200" height="70" fill="${pol7Cc.panel2}" stroke="${pol7Cc.red}" stroke-width="2.2" rx="8"/>`
    + `<text x="620" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Cc.red}" ${pol7Chalo}>3. 6 weeks after reassembly</text>`
    + `<text x="620" y="114" text-anchor="middle" font-size="11.5" fill="${pol7Cc.ink}" ${pol7Chalo}>approved, or it DIES</text>`
    + `<defs><marker id="pol7Car2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Cc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="240" y1="95" x2="276" y2="95" stroke="${pol7Cc.green}" stroke-width="2.2" marker-end="url(#pol7Car2)"/>`
    + `<line x1="480" y1="95" x2="516" y2="95" stroke="${pol7Cc.green}" stroke-width="2.2" marker-end="url(#pol7Car2)"/>`
    + `<rect x="40" y="150" width="680" height="34" fill="${pol7Cc.panel}" stroke="${pol7Cc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="172" text-anchor="middle" font-size="12.5" fill="${pol7Cc.tealInk}" ${pol7Chalo}>the exam pair: 6 weeks (approval window) vs 14 days (RS money-bill window) vs 14 days (deemed assent)</text>`
    + `</svg>`
}


/**
 * political-science — chapter 7 — lesson 7.4 "The Judiciary and Judicial
 * Review" (SEAT D of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-D — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the republic's referee: the Supreme Court's bench and
 * collegium (1+33=34, the two Judges Cases, the NJAC strike of 16 October
 * 2015), the five jurisdiction doors plus the curative attic, the 25 High
 * Courts and Article 226's wider door, the tribunals with Chandra Kumar's
 * guard-rail, the PIL doorway, and the separation reading.
 *
 * Prefix law: every helper carries the pol7D prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Dc = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const pol7Dhalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7DPyramidSvg(): string {
  return `<svg viewBox="0 0 760 330" role="img" aria-label="The court pyramid: 25 High Courts at the base with their 62-year retirements, the Supreme Court of 34 judges at the top with its 65-year retirements, and the two writ doors 32 and 226 marked on the side">`
    + `<rect x="8" y="8" width="744" height="314" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the court pyramid</text>`
    + `<rect x="230" y="70" width="300" height="72" fill="${pol7Dc.panel2}" stroke="${pol7Dc.orange}" stroke-width="2.4" rx="8"/>`
    + `<text x="380" y="100" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>SUPREME COURT (Articles 124-147)</text>`
    + `<text x="380" y="124" text-anchor="middle" font-size="13" fill="${pol7Dc.ink}" ${pol7Dhalo}>1 Chief Justice + 33 judges = 34</text>`
    + `<rect x="170" y="166" width="420" height="72" fill="${pol7Dc.white}" stroke="${pol7Dc.teal}" stroke-width="2.4" rx="8"/>`
    + `<text x="380" y="196" text-anchor="middle" font-size="15" font-weight="bold" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>25 HIGH COURTS (Articles 214-231)</text>`
    + `<text x="380" y="220" text-anchor="middle" font-size="13" fill="${pol7Dc.ink}" ${pol7Dhalo}>Amaravati the 25th, 1 January 2019</text>`
    + `<rect x="110" y="262" width="540" height="44" fill="${pol7Dc.panel}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="284" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>the writ doors: Article 32 (SC) and Article 226 (HC)</text>`
    + `<text x="380" y="298" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>retirements: 65 at the top, 62 in the middle</text>`
    + `</svg>`
}

function pol7DLadderSvg(): string {
  return `<svg viewBox="0 0 760 360" role="img" aria-label="The five jurisdiction doors of the Supreme Court as a ladder: original Article 131, writ Article 32, appellate Articles 132 to 136, advisory Article 143, review Article 137, and the curative attic from Rupa Ashok Hurra 2002 above the ladder">`
    + `<rect x="8" y="8" width="744" height="344" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the five doors + one attic</text>`
    + `<rect x="60" y="240" width="400" height="56" fill="${pol7Dc.panel}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="264" font-size="13.5" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>DOOR 1 — ORIGINAL (Article 131)</text>`
    + `<text x="80" y="284" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>centre vs state disputes start HERE</text>`
    + `<rect x="60" y="176" width="400" height="56" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="200" font-size="13.5" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>DOOR 2 — WRIT (Article 32)</text>`
    + `<text x="80" y="220" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>fundamental rights go straight to the top</text>`
    + `<rect x="60" y="112" width="400" height="56" fill="${pol7Dc.panel2}" stroke="${pol7Dc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="136" font-size="13.5" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>DOOR 3 — APPELLATE (132-136)</text>`
    + `<text x="80" y="156" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>constitutional 132 · civil 133 · criminal 134 · SLP 136</text>`
    + `<rect x="60" y="48" width="400" height="56" fill="${pol7Dc.white}" stroke="${pol7Dc.teal}" stroke-width="2.2" rx="8"/>`
    + `<text x="80" y="72" font-size="13.5" font-weight="bold" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>DOOR 4 — ADVISORY (Article 143)</text>`
    + `<text x="80" y="92" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>the President may ask; the court may answer</text>`
    + `<rect x="500" y="176" width="220" height="120" fill="${pol7Dc.white}" stroke="${pol7Dc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="610" y="204" text-anchor="middle" font-size="13.5" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>DOOR 5 — REVIEW (137)</text>`
    + `<text x="610" y="228" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>re-read its own judgment</text>`
    + `<text x="610" y="250" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>and the curative attic</text>`
    + `<text x="610" y="270" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>Rupa Ashok Hurra, 2002</text>`
    + `<rect x="60" y="312" width="660" height="32" fill="${pol7Dc.panel}" stroke="${pol7Dc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="333" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>five doors to walk through, one attic for the rarest rehearing</text>`
    + `</svg>`
}

function pol7DCollegiumSvg(): string {
  return `<svg viewBox="0 0 760 300" role="img" aria-label="The appointment flow: the collegium of the Chief Justice and four senior judges recommends, the government may return names once, and the appointment lands with the President, with milestone badges 1993 Second Judges Case, 1998 Third Judges Case, and 16 October 2015 the NJAC struck down 4 to 1">`
    + `<rect x="8" y="8" width="744" height="284" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>how judges are appointed now</text>`
    + `<rect x="60" y="66" width="280" height="70" fill="${pol7Dc.panel2}" stroke="${pol7Dc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="200" y="94" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>the COLLEGIUM</text>`
    + `<text x="200" y="118" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>CJI + 4 senior most judges (1998)</text>`
    + `<defs><marker id="pol7Dar1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Dc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="340" y1="101" x2="430" y2="101" stroke="${pol7Dc.green}" stroke-width="2.2" marker-end="url(#pol7Dar1)"/>`
    + `<text x="385" y="88" text-anchor="middle" font-size="11" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>recommends</text>`
    + `<rect x="434" y="66" width="270" height="70" fill="${pol7Dc.white}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="569" y="94" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>the GOVERNMENT</text>`
    + `<text x="569" y="118" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>may return a name once; must accept on reiteration</text>`
    + `<line x1="569" y1="136" x2="380" y2="176" stroke="${pol7Dc.green}" stroke-width="2.2" marker-end="url(#pol7Dar1)"/>`
    + `<rect x="230" y="180" width="300" height="56" fill="${pol7Dc.panel}" stroke="${pol7Dc.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="204" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the PRESIDENT appoints</text>`
    + `<text x="380" y="226" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>Article 124 — after the collegium route</text>`
    + `<rect x="60" y="246" width="660" height="34" fill="${pol7Dc.white}" stroke="${pol7Dc.red}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="268" text-anchor="middle" font-size="12" font-weight="bold" fill="${pol7Dc.red}" ${pol7Dhalo}>milestones: 1993 the collegium born · 1998 sized at CJI + 4 · 16 Oct 2015 the NJAC struck down (4:1)</text>`
    + `</svg>`
}

function pol7DReviewSvg(): string {
  return `<svg viewBox="0 0 760 300" role="img" aria-label="The four-station review timeline: Shankari Prasad 1951, Golak Nath 1967, Kesavananda Bharati 1973, Minerva Mills 1980, with the pointer to lesson 6.3 where the basic structure story lives in full">`
    + `<rect x="8" y="8" width="744" height="284" fill="${pol7Dc.white}" stroke="${pol7Dc.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>judicial review in four stations</text>`
    + `<line x1="80" y1="150" x2="680" y2="150" stroke="${pol7Dc.sep}" stroke-width="6"/>`
    + `<circle cx="140" cy="150" r="8" fill="${pol7Dc.amber}"/>`
    + `<text x="140" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>1951</text>`
    + `<text x="140" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Shankari Prasad</text>`
    + `<text x="140" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>amendments escape Part III review</text>`
    + `<circle cx="300" cy="150" r="8" fill="${pol7Dc.orange}"/>`
    + `<text x="300" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>1967</text>`
    + `<text x="300" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Golak Nath</text>`
    + `<text x="300" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>amendments ARE reviewable</text>`
    + `<circle cx="460" cy="150" r="8" fill="${pol7Dc.red}"/>`
    + `<text x="460" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.red}" ${pol7Dhalo}>1973</text>`
    + `<text x="460" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Kesavananda</text>`
    + `<text x="460" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>basic structure limits amending power</text>`
    + `<circle cx="620" cy="150" r="8" fill="${pol7Dc.deep}"/>`
    + `<text x="620" y="120" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>1980</text>`
    + `<text x="620" y="184" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>Minerva Mills</text>`
    + `<text x="620" y="202" text-anchor="middle" font-size="11.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>the balance itself is basic</text>`
    + `<rect x="80" y="234" width="600" height="44" fill="${pol7Dc.panel}" stroke="${pol7Dc.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="252" text-anchor="middle" font-size="12.5" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>the full basic-structure story lives in lesson 6.3 (pol-basic-structure-earned)</text>`
    + `<text x="380" y="270" text-anchor="middle" font-size="12.5" fill="${pol7Dc.ink}" ${pol7Dhalo}>this lesson owns the MACHINERY: which court, which door, which ladder</text>`
    + `</svg>`
}

function pol7DPilSvg(): string {
  return `<svg viewBox="0 0 760 220" role="img" aria-label="Solution sketch of the PIL doorway: an affected person or a public-spirited citizen writes to the court, the court relaxes locus standi, and the door opened through SP Gupta 1981 and Hussainara Khatoon 1979 on the Article 39A legal-aid floor">`
    + `<rect x="8" y="8" width="744" height="204" fill="${pol7Dc.white}" stroke="${pol7Dc.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Dc.deep}" ${pol7Dhalo}>the PIL doorway, drawn</text>`
    + `<rect x="50" y="66" width="230" height="86" fill="${pol7Dc.panel}" stroke="${pol7Dc.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="165" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.amber}" ${pol7Dhalo}>WHO may knock?</text>`
    + `<text x="165" y="120" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>the affected person,</text>`
    + `<text x="165" y="138" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>or any public-spirited citizen</text>`
    + `<rect x="330" y="66" width="180" height="86" fill="${pol7Dc.white}" stroke="${pol7Dc.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="420" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.orange}" ${pol7Dhalo}>the relaxation</text>`
    + `<text x="420" y="120" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>locus standi loosened</text>`
    + `<text x="420" y="138" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>S.P. Gupta 1981</text>`
    + `<rect x="560" y="66" width="170" height="86" fill="${pol7Dc.panel2}" stroke="${pol7Dc.red}" stroke-width="2.2" rx="8"/>`
    + `<text x="645" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="${pol7Dc.red}" ${pol7Dhalo}>the witness</text>`
    + `<text x="645" y="120" text-anchor="middle" font-size="12" fill="${pol7Dc.ink}" ${pol7Dhalo}>Hussainara Khatoon</text>`
    + `<text x="645" y="138" text-anchor="middle" font-size="12" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>1979, the undertrials</text>`
    + `<defs><marker id="pol7Dar2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Dc.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="280" y1="109" x2="326" y2="109" stroke="${pol7Dc.green}" stroke-width="2" marker-end="url(#pol7Dar2)"/>`
    + `<line x1="510" y1="109" x2="556" y2="109" stroke="${pol7Dc.green}" stroke-width="2" marker-end="url(#pol7Dar2)"/>`
    + `<rect x="50" y="164" width="680" height="34" fill="${pol7Dc.panel}" stroke="${pol7Dc.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="186" text-anchor="middle" font-size="12.5" fill="${pol7Dc.tealInk}" ${pol7Dhalo}>the floor under the door: Article 39A legal aid (42nd Amendment) and the Lok Adalats (1987 Act)</text>`
    + `</svg>`
}


/**
 * political-science — chapter 7 — lesson 7.5 "The Bodies' Census and the
 * RPA" (SEAT E of the pol-ch07 authoring swarm; exam-gap lane RUN 62,
 * task 4-E — direct-written by the orchestrator per the empty-death ladder:
 * two full swarm waves returned empty with nothing staged, so the banked
 * spec was ridden by the orchestrator itself, the run-56/57/58/61 shape).
 *
 * The lesson walks the republic's helpers in three drawers — constitutional,
 * statutory, executive — with the ECI's appointment story (1991, 1993,
 * Anoop Baranwal March 2023, the 2023 Act), the ECI's toolkit (delimitation
 * freeze, MCC, NOTA, VVPAT), the RPA's two acts and its Section 8 arithmetic
 * (Lily Thomas 10 July 2013), and the counting, recruiting and lawyering
 * helpers (CAG, UPSC, AG) plus the commissions shelf and the statutory
 * census.
 *
 * Prefix law: every helper carries the pol7E prefix. Palette: BOOK_FORMAT
 * vivid warm hues only (no blue/indigo, no retired hexes).
 */

const pol7Ec = {
  ink: '#1c1917',
  deep: '#166534',
  green: '#16a34a',
  lime: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
} as const

const pol7Ehalo = `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`

function pol7EDrawersSvg(): string {
  return `<svg viewBox="0 0 760 340" role="img" aria-label="The three drawers of public bodies: constitutional bodies created by an article such as the CAG and the Election Commission, statutory bodies created by an act such as SEBI and the NHRC, and executive bodies created by a resolution such as NITI Aayog and the early CVC, each drawer with its defining question">`
    + `<rect x="8" y="8" width="744" height="324" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the three drawers of public bodies</text>`
    + `<rect x="30" y="70" width="228" height="200" fill="${pol7Ec.panel2}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="144" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>CONSTITUTIONAL</text>`
    + `<text x="144" y="120" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>which article creates it?</text>`
    + `<text x="144" y="150" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CAG (148) · ECI (324)</text>`
    + `<text x="144" y="172" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>UPSC (315-323)</text>`
    + `<text x="144" y="194" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>Finance Commission (280)</text>`
    + `<text x="144" y="216" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>AG (76) · NCSC/NCST/NCBC (338)</text>`
    + `<text x="144" y="244" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>born with the Constitution itself</text>`
    + `<rect x="266" y="70" width="228" height="200" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="380" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>STATUTORY</text>`
    + `<text x="380" y="120" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>which act creates it?</text>`
    + `<text x="380" y="150" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>SEBI (1992) · TRAI (1997)</text>`
    + `<text x="380" y="172" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NHRC (1993) · CVC (2003)</text>`
    + `<text x="380" y="194" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CIC (RTI 2005) · NGT (2010)</text>`
    + `<text x="380" y="216" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>Lokpal (2013)</text>`
    + `<text x="380" y="244" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>born from a law Parliament passed</text>`
    + `<rect x="502" y="70" width="228" height="200" fill="${pol7Ec.panel}" stroke="${pol7Ec.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="616" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>EXECUTIVE</text>`
    + `<text x="616" y="120" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>which resolution creates it?</text>`
    + `<text x="616" y="150" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NITI Aayog (1 Jan 2015)</text>`
    + `<text x="616" y="172" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>the CBI (1963 resolution)</text>`
    + `<text x="616" y="194" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>early CVC (February 1964)</text>`
    + `<text x="616" y="216" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>early SEBI (1988)</text>`
    + `<text x="616" y="244" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>born from a government decision</text>`
    + `<rect x="30" y="286" width="700" height="34" fill="${pol7Ec.white}" stroke="${pol7Ec.teal}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="308" text-anchor="middle" font-size="12.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>the sorter question: which instrument created it — an article, an act, or a resolution?</text>`
    + `</svg>`
}

function pol7EEciSvg(): string {
  return `<svg viewBox="0 0 760 310" role="img" aria-label="The ECI appointment timeline: the 1991 Act with salaries of a Supreme Court judge, the three-member Commission from 1 October 1993, the Anoop Baranwal interim committee of March 2023 with the Chief Justice, and the 2023 Act of December with a Cabinet Minister in the CJI's place, the swap highlighted">`
    + `<rect x="8" y="8" width="744" height="294" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>who picks the referees of elections?</text>`
    + `<line x1="80" y1="230" x2="680" y2="230" stroke="${pol7Ec.sep}" stroke-width="6"/>`
    + `<circle cx="150" cy="230" r="8" fill="${pol7Ec.teal}"/>`
    + `<text x="150" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>1991</text>`
    + `<text x="150" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the 1991 Act: pay</text>`
    + `<text x="150" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>= a Supreme Court judge</text>`
    + `<circle cx="310" cy="230" r="8" fill="${pol7Ec.green}"/>`
    + `<text x="310" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>1 Oct 1993</text>`
    + `<text x="310" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the three-member</text>`
    + `<text x="310" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>Commission (CEC + 2)</text>`
    + `<circle cx="470" cy="230" r="8" fill="${pol7Ec.amber}"/>`
    + `<text x="470" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>1 Mar 2023</text>`
    + `<text x="470" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>Anoop Baranwal interim:</text>`
    + `<text x="470" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>PM + CJI + LoP</text>`
    + `<circle cx="630" cy="230" r="8" fill="${pol7Ec.red}"/>`
    + `<text x="630" y="196" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>28 Dec 2023</text>`
    + `<text x="630" y="258" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the 2023 Act:</text>`
    + `<text x="630" y="274" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>PM + LoP + a Minister</text>`
    + `<rect x="470" y="80" width="240" height="76" fill="${pol7Ec.panel}" stroke="${pol7Ec.red}" stroke-width="2.2" rx="8"/>`
    + `<text x="590" y="106" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>THE SWAP: the CJI out,</text>`
    + `<text x="590" y="128" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>a PM-nominated Cabinet</text>`
    + `<text x="590" y="150" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>Minister in</text>`
    + `<rect x="50" y="80" width="380" height="76" fill="${pol7Ec.white}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="240" y="106" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>the 2023 Act's other terms: 6 years or 65,</text>`
    + `<text x="240" y="128" text-anchor="middle" font-size="12.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>no re-appointment · pay = Cabinet Secretary ·</text>`
    + `<text x="240" y="150" text-anchor="middle" font-size="12.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>CEC removed like a judge; ECs on the CEC's say</text>`
    + `</svg>`
}

function pol7EDisqualifySvg(): string {
  return `<svg viewBox="0 0 760 250" role="img" aria-label="Solution ruler for the Section 8 arithmetic: a sentence of two years or more disqualifies from the conviction day and for six more years after release, with the Lily Thomas badge of 10 July 2013 removing the old Section 8(4) shelter for sitting members">`
    + `<rect x="8" y="8" width="744" height="234" fill="${pol7Ec.white}" stroke="${pol7Ec.amber}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the Section 8 ruler (RPA 1951)</text>`
    + `<line x1="70" y1="140" x2="690" y2="140" stroke="${pol7Ec.sep}" stroke-width="6"/>`
    + `<circle cx="160" cy="140" r="8" fill="${pol7Ec.red}"/>`
    + `<text x="160" y="112" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>CONVICTION</text>`
    + `<text x="160" y="172" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>sentence of 2 years or more</text>`
    + `<rect x="220" y="120" width="180" height="40" fill="${pol7Ec.panel}" stroke="${pol7Ec.orange}" stroke-width="2"/>`
    + `<text x="310" y="145" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>disqualified from day one</text>`
    + `<circle cx="480" cy="140" r="8" fill="${pol7Ec.amber}"/>`
    + `<text x="480" y="112" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>RELEASE</text>`
    + `<rect x="530" y="120" width="180" height="40" fill="${pol7Ec.panel2}" stroke="${pol7Ec.amber}" stroke-width="2"/>`
    + `<text x="620" y="145" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>+ 6 MORE years</text>`
    + `<rect x="70" y="196" width="660" height="34" fill="${pol7Ec.white}" stroke="${pol7Ec.red}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="218" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.red}" ${pol7Ehalo}>Lily Thomas, 10 July 2013: the old 8(4) shelter for sitting members is GONE</text>`
    + `</svg>`
}

function pol7ECensusSvg(): string {
  return `<svg viewBox="0 0 760 320" role="img" aria-label="The commissions and statutory census board: the constitutional column with the commissions and their articles, the statutory column with the regulators and their acts, and the executive footnote with NITI Aayog">`
    + `<rect x="8" y="8" width="744" height="304" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2"/>`
    + `<text x="380" y="38" text-anchor="middle" font-size="18" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the census board: articles on the left, acts on the right</text>`
    + `<rect x="40" y="64" width="330" height="206" fill="${pol7Ec.panel2}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="205" y="90" text-anchor="middle" font-size="13.5" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>CONSTITUTIONAL SHELF</text>`
    + `<text x="205" y="116" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CAG — Article 148 — 6 years or 65</text>`
    + `<text x="205" y="138" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>UPSC — Articles 315-323 — 6 or 65</text>`
    + `<text x="205" y="160" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>AG — Article 76 — speaks, never votes</text>`
    + `<text x="205" y="182" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NCSC 338 · NCST 338A (89th, 2003)</text>`
    + `<text x="205" y="204" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NCBC 338B (102nd, 2018; 105th, 2021)</text>`
    + `<text x="205" y="226" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>linguistic minorities 350B · language 344</text>`
    + `<text x="205" y="252" text-anchor="middle" font-size="11.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>each born by article; terms mostly 6 or 65</text>`
    + `<rect x="390" y="64" width="330" height="206" fill="${pol7Ec.white}" stroke="${pol7Ec.green}" stroke-width="2.2" rx="8"/>`
    + `<text x="555" y="90" text-anchor="middle" font-size="13.5" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>STATUTORY SHELF</text>`
    + `<text x="555" y="116" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>SEBI — Act 1992 (body from 1988)</text>`
    + `<text x="555" y="138" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>TRAI — Act 1997 (TDSAT 2000)</text>`
    + `<text x="555" y="160" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>CIC — RTI Act 2005 (12 Oct 2005)</text>`
    + `<text x="555" y="182" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NHRC — PHRA 1993 (12 Oct 1993)</text>`
    + `<text x="555" y="204" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>Lokpal — Act 2013 (16 Jan 2014)</text>`
    + `<text x="555" y="226" text-anchor="middle" font-size="12" fill="${pol7Ec.ink}" ${pol7Ehalo}>NGT — Act 2010 (18 Oct 2010)</text>`
    + `<text x="555" y="252" text-anchor="middle" font-size="11.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>each born by act; some grew from executive seeds</text>`
    + `<rect x="40" y="278" width="680" height="30" fill="${pol7Ec.panel}" stroke="${pol7Ec.amber}" stroke-width="2" rx="6"/>`
    + `<text x="380" y="298" text-anchor="middle" font-size="12" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>executive footnote: NITI Aayog (1 Jan 2015) — the Planning Commission's successor, no act, no article</text>`
    + `</svg>`
}

function pol7EAuditLoopSvg(): string {
  return `<svg viewBox="0 0 760 230" role="img" aria-label="Solution sketch of the audit loop: the CAG audits accounts, reports to the President under Article 151, the report is tabled in Parliament, and the Public Accounts Committee examines it, closing the loop with the 7.3 committee census">`
    + `<rect x="8" y="8" width="744" height="214" fill="${pol7Ec.white}" stroke="${pol7Ec.teal}" stroke-width="2"/>`
    + `<text x="380" y="36" text-anchor="middle" font-size="16" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>the audit loop, drawn closed</text>`
    + `<rect x="50" y="66" width="170" height="76" fill="${pol7Ec.panel2}" stroke="${pol7Ec.orange}" stroke-width="2.2" rx="8"/>`
    + `<text x="135" y="96" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.orange}" ${pol7Ehalo}>the CAG audits</text>`
    + `<text x="135" y="120" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>every account of</text>`
    + `<text x="135" y="136" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>the Union and states</text>`
    + `<rect x="290" y="66" width="170" height="76" fill="${pol7Ec.white}" stroke="${pol7Ec.deep}" stroke-width="2.2" rx="8"/>`
    + `<text x="375" y="96" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.deep}" ${pol7Ehalo}>reports to the President</text>`
    + `<text x="375" y="120" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>Article 151</text>`
    + `<text x="375" y="136" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>then tabled in Parliament</text>`
    + `<rect x="530" y="66" width="180" height="76" fill="${pol7Ec.panel}" stroke="${pol7Ec.amber}" stroke-width="2.2" rx="8"/>`
    + `<text x="620" y="96" text-anchor="middle" font-size="12.5" font-weight="bold" fill="${pol7Ec.amber}" ${pol7Ehalo}>the PAC examines</text>`
    + `<text x="620" y="120" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>22 members, opposition</text>`
    + `<text x="620" y="136" text-anchor="middle" font-size="11.5" fill="${pol7Ec.ink}" ${pol7Ehalo}>chair (lesson 7.3)</text>`
    + `<defs><marker id="pol7Ear1" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6" fill="none" stroke="${pol7Ec.green}" stroke-width="1.8"/></marker></defs>`
    + `<line x1="220" y1="104" x2="286" y2="104" stroke="${pol7Ec.green}" stroke-width="2" marker-end="url(#pol7Ear1)"/>`
    + `<line x1="460" y1="104" x2="526" y2="104" stroke="${pol7Ec.green}" stroke-width="2" marker-end="url(#pol7Ear1)"/>`
    + `<rect x="50" y="164" width="680" height="34" fill="${pol7Ec.panel}" stroke="${pol7Ec.sep}" stroke-width="1.6" rx="6"/>`
    + `<text x="380" y="186" text-anchor="middle" font-size="12.5" fill="${pol7Ec.tealInk}" ${pol7Ehalo}>the loop closes: the DPC Act 1971 gives the CAG its audit duties; the PAC gives the report its follow-up</text>`
    + `</svg>`
}

export const lessonPol701: Lesson = {
  id: 'pol-theories-of-the-state',
  number: '7.1',
  title: 'The State and Its Theories',
  concepts: [
    'the four elements of the state',
    'the one-axis question',
    'the six families of state theory',
    'the night-watchman state',
    'base and superstructure',
    'the veil of ignorance',
    'the welfare ladder 3 + 4 = 7',
  ],
  objectives: [
    'Define the state through its four elements and say what each element contributes.',
    'Ask the axis question — whose interest does state power serve? — and use it to sort any thinker into a family.',
    'Pin each family to its anchor books and years, from Locke 1689 to MacKinnon 1989.',
    'Reproduce the Indian mixed register: the 42nd Amendment of 18 December 1976 and Articles 39(b) and 39(c).',
    'Derive the function ladder 3 + 4 = 7 and place any state on its staircase.',
  ],
  prerequisites: ['pol-amendments-census'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: pol7ABlocks,
}

export const lessonPol702: Lesson = {
  id: 'pol-federal-structure-challenges',
  number: '7.2',
  title: 'The Federal Structure and Its Challenges',
  concepts: [
    'Article 1 the Union of States',
    'the three lists of the Seventh Schedule',
    'the divisible pool and the Finance Commission',
    'the GST Council 1/3 and 2/3',
    'the 73rd and 74th Amendments',
    'Article 356 and Bommai',
    'the Inter-State Council and the zonal councils',
  ],
  objectives: [
    'you can name the three lists and count their entries',
    'you can walk Rs 100 of central taxes through the divisible pool',
    'you can explain the GST Council\u2019s weighted vote',
    'you can draw the three-tier panchayat ladder from the 73rd Amendment',
    'you can state the Bommai discipline on President\u2019s Rule',
    'you can match each federal machine to its article and year',
  ],
  prerequisites: ['pol-theories-of-the-state'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'One big house. Many floors. The family shares one kitchen, one front gate, one name plate. But each floor keeps its own cupboard, and the ground floor writes the rules for the gate. That is a federation in one picture. India copied that picture into its Constitution. This lesson reads the picture closely. It asks three things: who makes which rule, who sends which money, and what happens when the floors quarrel.' },
    { kind: 'heading', text: 'What a Federation Is' },
    { kind: 'para', text: 'A **federation** is a country made of two levels of government. Both levels are real. Both can act without asking the other first. Each has its own list of jobs, its own money and its own courts. The word sounds heavy. The idea is not. Think of a school fair. One committee handles the whole fair. Each class handles its own stall. The fair committee cannot run the stalls. The classes cannot change the fair\u2019s timing. Two levels, two lists of work, one shared name plate.' },
    { kind: 'callout', tone: 'definition', title: 'Federation and federalism', text: 'A federation is a state in which power is divided, by the constitution itself, between a central government and regional governments, and neither level can destroy the other. Federalism is the principle behind that division. In five-year-old words: the big house and its floors are both real homes, and the rulebook says so, so nobody can pretend a floor is only a rented room.' },
    { kind: 'terms', items: [
      { term: 'Federation', def: 'A union of states in which authority is divided between the centre and the units by a written constitution, and each level is protected in its own sphere.' },
      { term: 'Federalism', def: 'The division-of-work idea: the constitution itself fixes what the centre does, what the states do, and what they do together.' },
      { term: 'Divisible pool', def: 'The share of central taxes that is handed on to the states under Article 270, after cesses and surcharges are kept out.' },
      { term: 'President\u2019s Rule', def: 'Article 356\u2019s emergency brake: the Union takes over a state\u2019s government when its constitutional machinery fails.' },
    ] },
    { kind: 'heading', text: 'Article 1: the Union of States' },
    { kind: 'para', text: 'Open the Constitution at Article 1. It says: "India, that is Bharat, shall be a Union of States." Read the word **Union**. Not federation. Not confederation. Union. Why? The framers explained it in the Assembly. The country was not made by states that sat at a table and signed a deal. The states are parts of one whole. The whole came first. So the word federation appears nowhere in the text. The picture still behaves like a federation. But the name plate says Union, on purpose.' },
    { kind: 'para', text: 'That one word carries three consequences. First, no state can walk out. The Union is not a club you can quit. Second, the country\u2019s map and names can be changed by Parliament, under Articles 2 to 4, by a simple law. Third, the Union is permanent; the states\u2019 borders are not. A family picture again: the house cannot be un-built by one floor, but the walls between floors can be redrawn by the family\u2019s own rules.' },
    { kind: 'callout', tone: 'insight', title: 'Why the name plate matters', text: 'Examiners love the name-plate question because the answer is a design choice, not a vocabulary item. The framers wanted two things at once: a real division of work (the federal side) and an unbreakable country (the union side). Article 1 does the second job in one word. The Seventh Schedule, which this lesson walks next, does the first job in three lists. Hold both and the whole design snaps into focus.' },
    { kind: 'heading', text: 'The Three Lists' },
    { kind: 'para', text: 'The Seventh Schedule is the chore list. Article 246 points at it. Three lists divide every subject of government. The **Union List** holds what only the centre may legislate: defence, foreign affairs, banking, railways, citizenship. The **State List** holds what only states may legislate: police, public health, agriculture, local government. The **Concurrent List** holds what both may legislate: education, forests, marriage, bankruptcy. When both legislate and the laws clash, Article 254 breaks the tie: the Union law wins.' },
    { kind: 'figure', caption: 'The three shelves of the Seventh Schedule, with the entry counts at the start and today — 97 to 100, 66 to 61, 47 to 52, and the sums 210 to 213.', svg: pol7BListsSvg() },
    { kind: 'para', text: 'Count the shelves with the figure. At the start, the Union List carried 97 entries, the State List 66, the Concurrent List 47. Today the counts are 100, 61 and 52. Two shelves grew and one shrank. Five major subjects were moved from the State List into the Concurrent List over the years — education, forests, weights and measures among them — which is why the State List lost five entries while the other two gained. The sums are pinned in this lesson\u2019s derivation below.' },
    { kind: 'para', text: 'One more door sits in the design: the residuary door. Subjects nobody listed go to the centre. Article 248 says so, and Union List entry 97 spells it out — any other matter not named in any list, including taxes on such matters. The toy-box rule: if a new subject falls out of the sky, the centre keeps it until the lists are amended.' },
    { kind: 'para', text: 'How do you read a concurrent subject in an exam, then? With the ladder. Ask three questions in order. Question one: does only the centre legislate here? Then it is a Union List subject and you stop. Question two: only the state? Then it is a State List subject and you stop. Question three: both? Then it is concurrent, and you add the referee\u2019s name — Article 254, Union law wins on a clash. The ladder works in reverse too: given an article number, name the shelf. Given a shelf, name the referee. That habit answers a decade of prelims questions.' },
    { kind: 'para', text: 'And the lists were built to bend, not to break. Article 246\u2019s three shelves sit inside a Schedule, and Schedules can be amended by Parliament like any constitutional provision — that is how education and forests walked from the State shelf to the shared shelf. The tilt towards the centre is structural: the biggest shelf, the residuary door and the tie-break all face the same way. The framers wanted a working union for a newly joined country, and the design shows its birthday everywhere. Knowing the tilt\u2019s reason is what separates a topper\u2019s answer from a list-recital.' },
    { kind: 'callout', tone: 'warn', title: 'Do not read Article 254 as a tie', text: 'The commonest error is to say the Concurrent List is a "shared shelf" where laws simply coexist. Read Article 254 with its two clauses. If a Union law and a State law clash on a concurrent subject, the Union law prevails and the State law fails to the extent of the repugnancy. The only door out is paragraph (2): a State law reserved for the President\u2019s assent can survive — but any later Union law on the same subject still overrides it. The shelf is shared; the referee is not.' },
    { kind: 'derivation', title: 'Deriving the entry sums, 210 to 213', statement: 'Derive the Seventh Schedule\u2019s total entries at the start and today, and the net change.', steps: [
      { label: 'The start sum', explanation: 'Add the three original counts: Union 97, State 66, Concurrent 47.', formula: '97 + 66 + 47 = 210' },
      { label: 'The today sum', explanation: 'Add the current counts: Union 100, State 61, Concurrent 52.', formula: '100 + 61 + 52 = 213' },
      { label: 'The net change', explanation: 'Subtract: 213 minus 210 equals 3. The Union gained 3, the State lost 5, the Concurrent gained 5 — and 3 = 5 - 5 + 3 checks the shelf arithmetic line by line.', formula: '213 - 210 = 3' },
      { label: 'Read the shift', explanation: 'The State List\u2019s five lost entries moved to the Concurrent List; the Union List\u2019s three new entries are additions such as new taxes and security subjects. The chore book did not shrink; it was re-shelved.' },
    ], result: '213 - 210 = 3' },
    { kind: 'table', caption: 'The three lists in one view: the article that routes them, the entry counts at the start and today, and who wins a clash.', head: ['List', 'Entry counts (start to now)', 'Example subjects', 'Who wins a clash'], rows: [
      ['Union List', '97 to 100', 'defence, foreign affairs, banking, railways, citizenship', 'only the centre legislates'],
      ['State List', '66 to 61', 'police, public health, agriculture, local government', 'only the state legislates'],
      ['Concurrent List', '47 to 52', 'education, forests, marriage, bankruptcy', 'both may legislate; Article 254: the Union law wins'],
    ] },
    { kind: 'heading', text: 'Reading Federal Practice: Five Compact Cases' },
    { kind: 'para', text: 'Rules read better with small stories. Here are five, each one line of history and one line of design. Keep them as your own quick register. Every case lands on an article this lesson already pinned.' },
    { kind: 'para', text: 'Case one: education moved shelves. It sat on the State List until the 42nd Amendment (1976) carried it to the Concurrent List. So a school syllabus is now a shared subject — the centre sets a national frame, states run their own boards inside it. The move is one reason the State List lost five entries and the Concurrent List gained five, the shift this lesson\u2019s derivation counted.' },
    { kind: 'para', text: 'Case two: GST went live on 1 July 2017. The 101st Amendment had built the Council in 2016; the Council then negotiated the rate slabs — the see-saw of one third and two thirds at work, in the open. Every later rate meeting repeats the same arithmetic, which is why this lesson calls the design a lock, not a vote.' },
    { kind: 'para', text: 'Case three: Bommai\u2019s brakes became a working habit. After 1994, no ministry could be dismissed on a Governor\u2019s letter alone; the floor test became the standard evidence. The brake did not end President\u2019s Rule — it ended its free use. Exams ask the difference; now you can say it in one line.' },
    { kind: 'para', text: 'Case four: Telangana walked the ordinary door. The Andhra Pradesh Reorganisation Act, 2014, a simple Union law under Articles 2 to 4, created the state with effect from 2 June 2014. No constitutional amendment, no state veto — the courtesy hearings happened, then Parliament decided. The 29th name plate arrived by the same mechanism the framers wrote in 1950.' },
    { kind: 'para', text: 'Case five: the Cauvery tribunal shows Article 262 at work. Parliament\u2019s Inter-State Water Disputes Act, 1956 let a tribunal be constituted for the river quarrels (the Cauvery tribunal was set up in 1990 and gave its final award in 2007). The design point: rivers are Union-listed for regulation, but the disputes between states run on tribunals of their own — a deliberate bypass of the ordinary courts.' },
    { kind: 'callout', tone: 'insight', title: 'Five cases, one lesson each', text: 'Read the five cases as five answers to one question: how does a federation actually move? Education moved by amendment (case one). GST moved by amendment plus negotiation (case two). President\u2019s Rule moved by a judgment (case three). A new state moved by ordinary law (case four). A river quarrel moved to a tribunal (case five). Amendment, negotiation, judgment, ordinary law, tribunal — the five instruments of federal change, and this chapter\u2019s whole toolkit.' },
    { kind: 'heading', text: 'The Money Quarrels in Detail' },
    { kind: 'para', text: 'Why do the money quarrels repeat every year? Because the design has one soft spot, and it is deliberate. The Union collects most big taxes — income tax, corporate tax, the big indirect taxes. The states collect the smaller ones and the biggest workload: schools, hospitals, police, roads. So money must flow downhill, and Article 270 is the pipe. Any narrowing of the pipe — a new cess, a surcharge — is felt instantly in state budgets. The pipe\u2019s width is renegotiated every five years, and the referee between the renegotiations is the Finance Commission\u2019s award.' },
    { kind: 'para', text: 'The states\u2019 counterweight is the Council. After 2016 the two biggest indirect taxes merged under the GST, so the states gave up a tax base and got a chair at the rate-setting table. That is why the GST Council matters beyond tax: it is the one standing room where the Union and every state sit as equals in law — one minister, one seat each — with weights that stop either side from walking out. Federalism\u2019s money quarrel got a permanent negotiation table.' },
    { kind: 'para', text: 'And the borrowing lane completes the picture. Article 293 lets states borrow within India, but a state that already owes the centre needs the centre\u2019s consent for more. The design says: debts between the floors need both floors\u2019 eyes. Add Article 293 to Articles 270, 280 and 279A and you have the whole money map — pipe, referee, table, loan rule — pinned in four numbers.' },
    { kind: 'heading', text: 'Money Between the Floors' },
    { kind: 'para', text: 'Rules need money. In a family, one wallet and many pockets cause fights. The Constitution wrote a money rule in advance. Article 270 creates the **divisible pool**: a fixed slice of central taxes is handed to the states every year. Article 280 appoints the referee who fixes the slice\u2019s size: the **Finance Commission**, a constitutional body the President sets up every fifth year, or earlier if needed.' },
    { kind: 'para', text: 'The register of referees is short and worth memorising. The first Commission sat in 1951 under K.C. Neogy. The fourteenth, under Y.V. Reddy, handed the states 42 percent of the pool for 2015-20. The fifteenth, under N.K. Singh, set 41 percent for 2021-26. The sixteenth, under Dr. Arvind Panagariya, was set up on 31 December 2023, tabled its report on 1 February 2026, and kept the state share at 41 percent for 2026-31. One number moved once and then held.' },
    { kind: 'figure', caption: 'The Rs-100 walk: gross central taxes minus cesses and surcharges leave the divisible pool, split 41 to the states and 59 kept by the Union.', svg: pol7BMoneySvg() },
    { kind: 'para', text: 'Walk the figure slowly. Start with Rs 100 of gross central taxes. First, the cesses and surcharges step OFF the table — they never enter the pool. What remains is the divisible pool. The Finance Commission\u2019s percent applies to that pool only. At 41 percent, the states get Rs 41 and the Union keeps Rs 59. The walk is the whole of vertical devolution in one sum, and the exam asks it every few years in one disguise or another.' },
    { kind: 'formula', name: 'The divisible-pool walk', latex: `\\text{states' share} = 41\\% \\times \\text{pool},\\quad 41\\% + 59\\% = 100\\%`, note: 'the pool is gross central taxes MINUS cesses and surcharges; the percentages are the Finance Commission\u2019s award' },
    { kind: 'derivation', title: 'The Rs-100 walk, done on a toy pool', statement: 'Gross central taxes are Rs 90 and cesses and surcharges are Rs 10. The Commission\u2019s award is 41 percent. Derive the states\u2019 share and check it.', steps: [
      { label: 'Form the pool', explanation: 'Take the gross and step off the cesses: 90 minus 10.', formula: '90 - 10 = 80' },
      { label: 'Apply the award', explanation: 'Take 41 percent of the pool: 0.41 times 80.', formula: '0.41 \\times 80 = 32.8' },
      { label: 'The Union\u2019s residue', explanation: 'What the Union keeps is 59 percent of the pool: 0.59 times 80.', formula: '0.59 \\times 80 = 47.2' },
      { label: 'Check', explanation: 'Add the two shares: 32.8 plus 47.2 equals 80, the whole pool. Nothing leaked, and the cesses never entered.', formula: '32.8 + 47.2 = 80' },
    ], result: '32.8 + 47.2 = 80' },
    { kind: 'example', title: 'Read a Finance Commission row from a newspaper line', steps: [
      'Sol. — The line reads: "the sixteenth award keeps the states at 41 percent of the divisible pool for 2026-31".',
      'Now, — split the row into its four tokens: which Commission, which percent, which base, which years.',
      'Then, — the Commission token: the sixteenth, chaired by Dr. Arvind Panagariya.',
      'So, — the base token is the divisible pool — gross taxes minus cesses and surcharges — never the gross itself.',
      'Then, — the year token: 2026-31, the award window tabled on 1 February 2026.',
      'Hence, — the row decodes as: Panagariya\u2019s sixteenth award, 41 percent OF THE POOL, for 2026-31.',
    ], answer: 'the sixteenth award (Panagariya), 41 percent of the divisible pool, for 2026-31' },
    { kind: 'callout', tone: 'exam', title: 'The FC row in one breath', text: 'Exam-style, the Commission register is asked three ways. As a pair: which Commission set 42 percent (the fourteenth, Y.V. Reddy) and which held 41 (the fifteenth and the sixteenth). As a date pair: the sixteenth was set up 31 December 2023 and tabled 1 February 2026, for the 2026-31 window. As the trap: the percent applies to the POOL, not to gross taxes — cesses and surcharges are the escape hatch, and that is the clause questions love.' },
    { kind: 'heading', text: 'The GST Council' },
    { kind: 'para', text: 'One tax changed the money map in 2016. The 101st Amendment created the Goods and Services Tax. Two new articles arrived with it. Article 246A gives BOTH the centre and the states power to legislate on GST — a new concurrent space built just for this tax. Article 279A creates the **GST Council**: the Union Finance Minister chairs it, and the states\u2019 ministers sit in it. The Council decides the tax\u2019s rates together.' },
    { kind: 'para', text: 'The Council votes with weights. The Union holds one third of the weighted votes. The states together hold two thirds, divided equally among them. A decision needs three quarters of the weighted votes. The design is a see-saw with a lock: neither side can walk alone. The centre alone has a third — not enough. The states alone have two thirds — not enough either, because three quarters is needed. Every rate is a negotiated answer.' },
    { kind: 'formula', name: 'The Council\u2019s voting arithmetic', latex: `\\text{Union} = \\frac{1}{3},\\quad \\text{states} = \\frac{2}{3},\\quad \\text{decision threshold} = \\frac{3}{4}`, note: 'weighted votes under Article 279A(9); 1/3 + 2/3 = 1' },
    { kind: 'heading', text: 'The Third Stratum: Panchayats and Municipalities' },
    { kind: 'para', text: 'Until 1992 the Constitution had two floors: the Union and the states. Village government lived on the state floor by charity, not by right. Two amendments built the third floor. The **73rd Amendment** took effect on 24 April 1993. It added Part IX, Articles 243 to 243O, for the panchayats, and the Eleventh Schedule, which lists 29 subjects the panchayats may run. The **74th Amendment** took effect on 1 June 1993. It added Part IXA, Articles 243P to 243ZG, for the municipalities, and the Twelfth Schedule, which lists 18 subjects for them.' },
    { kind: 'figure', caption: 'The third stratum: the panchayat ladder from the gram sabha up to the district, the municipal ladder beside it, and the 29-and-18 subject badges.', svg: pol7BTierSvg() },
    { kind: 'para', text: 'Read the village ladder from its base. The **gram sabha** — Article 243A — is the whole village meeting: every registered voter is a member, and it is the base of everything above. Above it sits the village panchayat, elected directly for five years. Then the intermediate tier — Article 243B lets small states skip it: a state with a population under 20 lakh need not create it. At the top sits the district body, the zilla parishad. The urban side runs its own ladder of nagar panchayats, municipal councils and corporations.' },
    { kind: 'para', text: 'Two officers keep the floor honest. The **State Election Commission** — Article 243K — runs the panchayat and municipal elections, so the state government cannot pick its own voters\u2019 lists. The **State Finance Commission** — Article 243-I — must be set up every five years to share state money with the local bodies, the same rhythm the Finance Commission keeps at the top. The design repeats itself: election officer and money referee, one floor down.' },
    { kind: 'para', text: 'The ladder also carries a fairness rule. Article 243D reserves seats in the panchayats for the Scheduled Castes and the Scheduled Tribes in proportion to their population, and it reserves not less than one third of every tier\u2019s seats — including the chairperson posts — for women. Many states went further and made it half. The point to hold: the third stratum was born with fairness built in, not bolted on later. The urban side (Article 243T) repeats the same rule for the municipalities, and Article 243S asks the bigger municipal bodies to keep **ward committees** — small tables inside the city, so the third stratum stays close to the street.' },
    { kind: 'para', text: 'Read the gram sabha once more, because exams under-rate it. In a parliament you elect someone to speak for you. In a gram sabha, every registered voter of the village IS the assembly — no speaker between you and the budget. It is the one place in the constitutional design where direct democracy does the work. The five-year ladder above it exists to carry the sabha\u2019s decisions upward, not to replace them.' },
    { kind: 'callout', tone: 'insight', title: 'The design rhyme', text: 'Notice the rhyme and you will never misfile these articles. At the Union floor: the Finance Commission under Article 280. At the state floor: the State Finance Commission under Article 243-I. Both every five years. Both referee money between the floor above and the floor below. And at both floors an election commission stands apart — Article 324 at the top, Article 243K one floor down. Federalism, repeated downward, is the whole third stratum in one rhyme.' },
    { kind: 'heading', text: 'The Challenges' },
    { kind: 'para', text: 'Now the quarrels. Three kinds repeat. The legislative kind: the lists are tilted — the centre holds the biggest shelf, the residuary door and the tie-break of Article 254. The administrative kind: the **All-India Services** — Article 312 — place IAS and IPS officers in state jobs with Union rules, so the state\u2019s own staff answers partly to Delhi. The financial kind: cesses and surcharges stay outside the pool, so the centre can raise money the states never share; and states borrow under Article 293 with the centre\u2019s consent needed when they owe the centre already.' },
    { kind: 'para', text: 'Behind every one of those quarrels sits one officer: the Governor. The states\u2019 own head is not elected — Article 155 has the President appoint the Governor, and Article 156 keeps the Governor in office during the President\u2019s pleasure. So the same constitution that gives states real floors also places, on each floor, an officer of the centre. Bommai\u2019s brakes were written for exactly this officer: the Governor\u2019s report starts the Article 356 engine, so the report must carry evidence, and the floor must decide. Keep the three together — 155, 156, 356 — and the challenge chapter reads itself.' },
    { kind: 'para', text: 'The sharpest challenge is Article 356, **President\u2019s Rule**. When a state\u2019s constitutional machinery fails, the Union takes over. The brake was used more than 100 times after its first use in Punjab in 1951, and every use carried a political smell. The Supreme Court stopped the free ride in **S.R. Bommai v Union of India (1994)**. The Governor\u2019s report is advice, not proof. The majority test belongs on the floor of the house, not in a letter. Parliament must approve within two months. And the courts can review the whole proclamation. Article 365 adds the follow-through: defy Union directions and Article 356 becomes available.' },
    { kind: 'para', text: 'The map itself is a challenge, and its answer is procedure. New states are made by Parliament under Articles 2 to 4 — a simple law, no constitutional amendment. The newest name plate: **Telangana**, carved from Andhra Pradesh on 2 June 2014, the 29th state. Demands keep coming because language, development and identity rarely settle. The mechanism stays the same; only the map changes.' },
    { kind: 'callout', tone: 'warn', title: 'Two 356 errors that cost marks', text: 'Error one: "President\u2019s Rule needs Parliament\u2019s approval within six months." Wrong window — approval is due within two months, or the proclamation lapses. Error two: "the Governor\u2019s report is conclusive." Bommai says the opposite: the floor test is the real evidence. And keep the pair apart — Article 356 is the brake, Article 365 is the trigger tied to disobeyed Union directions. Examiners swap them on purpose.' },
    { kind: 'heading', text: 'The Talking Machines' },
    { kind: 'para', text: 'Federations need rooms where floors talk. The Constitution built several. Article 262 lets Parliament keep inter-state **water disputes** out of the ordinary courts: the Inter-State Water Disputes Act, 1956, sets up tribunals for river quarrels. Article 263 allows the President to establish an **Inter-State Council** — a room for centre-state questions — and it finally was established on 28 May 1990, on the Sarkaria Commission\u2019s advice. Five **zonal councils** — the northern, central, eastern, western and southern, from the States Reorganisation Act, 1956 — plus the North-Eastern Council of 1971 give the regions their own standing tables.' },
    { kind: 'para', text: 'Two commissions mapped the quarrels themselves. The **Sarkaria Commission** was appointed in 1983 and reported in 1988 with 247 recommendations on centre-state relations — the Inter-State Council is its most-cited child. The **Punchhi Commission** (2007, reported 2010) updated the map for the next generation, from Governor\u2019s conduct to local devolution. In exams, Sarkaria is the father of the ISC; Punchhi is the refresher.' },
    { kind: 'figure', caption: 'The federal timeline from the first Finance Commission to the sixteenth\u2019s tabled report, with the amendment and commission milestones in order.', svg: pol7BTimelineSvg() },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A short answer skeleton, because Mains rewards shape as much as fact. Open with the design: Article 1\u2019s Union of States and Article 246\u2019s three lists, one line each. Then the money: Article 270\u2019s pool, the Finance Commission\u2019s award, the current 41 percent, and the cesses caveat. Then the third stratum: the 73rd and 74th, the ladders, the two officers. Then the challenges, one per kind: the legislative tilt, the All-India Services, the money pipe, Article 356 with Bommai. Close with the talking machines and a line on cooperative federalism. Ten marks live in that skeleton; this lesson is every bone in it.' },
    { kind: 'para', text: 'The comparative glance, because exams love one. Most federations are born from states agreeing to join — the United States, Australia. India\u2019s Union was born the other way: one country, holding itself, dividing work downwards. That is why no Indian state can secede, why the residuary power sits with the centre, and why the map can be redrawn by a simple law. If an answer ever needs to say why India is called a Union rather than a federation, this is the sentence: the parts did not make the whole; the whole divided itself into parts.' },
    { kind: 'callout', tone: 'exam', title: 'Reading this lesson as GS2', text: 'The UPSC GS2 line reads: "issues and challenges pertaining to the federal structure, devolution of powers and finances up to local levels and challenges therein" — this lesson is that line, walked. CUET political science asks the three lists and the 73rd/74th pair as straight recall. UGC-NET Political Science prices the Bommai discipline and the Finance Commission register in its Indian Government unit. The scoring habit: article + number + year, always together — 41 percent, the pool, 2026-31; 29 and 18 subjects; 24 April and 1 June 1993; 2 June 2014.' },
    { kind: 'quiz', title: 'Quiz: the federation in five questions', items: [
      { q: 'Which article of the Constitution declares that India "shall be a Union of States"?', options: ['Article 356', 'Article 280', 'Article 1', 'Article 246', 'Article 263'], answer: 2, explain: 'Article 1 carries the declaration, and deliberately says Union, not federation — the whole was not formed by an agreement among states. Article 246 routes legislation to the three lists; 280 is the Finance Commission; 263 is the Inter-State Council; 356 is President\u2019s Rule.' },
      { q: 'The 16th Finance Commission\u2019s award for 2026-31 keeps the states\u2019 share of the divisible pool at:', options: ['42 percent', '45 percent', '38 percent', '32 percent', '41 percent'], answer: 4, explain: 'The sixteenth award (set up 31 December 2023, tabled 1 February 2026) holds 41 percent, the same as the fifteenth. The 42 percent figure belongs to the fourteenth award for 2015-20; the others are pure distractors.' },
      { q: 'The 73rd Amendment gave the panchayats which Schedule and how many subjects?', options: ['the Tenth Schedule, 18 subjects', 'the Twelfth Schedule, 29 subjects', 'the Ninth Schedule, 14 subjects', 'the Eleventh Schedule, 29 subjects', 'the Seventh Schedule, 52 subjects'], answer: 3, explain: 'The Eleventh Schedule lists 29 subjects for the panchayats; the Twelfth\u2019s 18 subjects belong to the municipalities (74th Amendment). The Seventh is the three lists; the Ninth is the protection schedule; the Tenth is anti-defection.' },
      { q: 'A Union law and a State law clash on a Concurrent List subject, and the State law was NOT reserved for the President\u2019s assent. Under Article 254, what happens?', options: ['the Union law prevails and the State law fails to the extent of the clash', 'the State law prevails within that state', 'both laws stand side by side', 'the matter goes to a water-disputes tribunal', 'the Supreme Court must rewrite one of the two laws'], answer: 0, explain: 'Article 254(1) is explicit: when a Union law and a State law clash on a concurrent subject, the Union law prevails and the State law fails to the extent of the repugnancy. The State-law-prevails option describes the reserved-assent door of clause (2), which needs the President\u2019s assent — absent here. Coexistence ignores the clash; tribunals belong to Article 262 water disputes; no court rewrites laws.' },
      { q: 'Under Article 279A, a GST Council decision requires:', options: ['a simple majority of members present', 'unanimity of all members', 'two thirds of the weighted votes', 'the Union\u2019s consent alone', 'three fourths of the weighted votes, with the Union holding one third and the states two thirds'], answer: 4, explain: 'The threshold is 3/4 of the weighted votes; the Union\u2019s 1/3 and the states\u2019 2/3 make a walk-out impossible for either side. Unanimity and simple majority are not the rule, and the Union\u2019s consent alone would break the see-saw the article built.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the federal structure', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three lists of the Seventh Schedule in order.', solution: [
          'Sol. — Take Article 246 and read the shelf labels.',
          'Now, — shelf one: the Union List — centre-only subjects.',
          'Then, — shelf two: the State List — state-only subjects.',
          'So, — shelf three: the Concurrent List — both may legislate.',
          'Hence, — Union, State, Concurrent — the three shelves in order.',
        ], answer: 'the Union List, the State List, the Concurrent List' },
        { q: 'Which amendment built the municipalities\u2019 constitutional floor, and when did it take effect?', solution: [
          'Sol. — Split the question: which amendment, which date.',
          'Now, — the municipalities sit in Part IXA, Articles 243P to 243ZG.',
          'Then, — Part IXA arrived with the 74th Amendment.',
          'So, — the 74th took effect on 1 June 1993.',
          'Hence, — the 74th Amendment, 1 June 1993.',
        ], answer: 'the 74th Amendment, in force 1 June 1993' },
      ] },
      { level: 'L2', questions: [
        { q: 'At the start the lists carried 97, 66 and 47 entries. Add them, and give the total.', solution: [
          'Sol. — Add shelf by shelf.',
          'Now, — 97 plus 66 is 163.',
          'Then, — 163 plus 47 is 210.',
          'Hence, — 210 entries at the start.',
        ], answer: '210' },
        { q: 'Today the lists carry 100, 61 and 52 entries. Give the total and the change from the start.', solution: [
          'Sol. — Add the current counts first.',
          'Now, — 100 plus 61 is 161; 161 plus 52 is 213.',
          'Then, — the change: 213 minus 210 equals 3.',
          'So, — the State List lost 5, the Concurrent gained 5, the Union gained 3.',
          'Hence, — 213 today, a net gain of 3.',
        ], answer: '213, a net gain of 3 entries' },
        { q: 'Match each machine to its article: the Finance Commission, President\u2019s Rule, the Inter-State Council, water-dispute tribunals.', solution: [
          'Sol. — Take the four machines one by one.',
          'Now, — money referee: Article 280, the Finance Commission.',
          'Then, — the emergency brake: Article 356, President\u2019s Rule.',
          'So, — the talking room: Article 263, the Inter-State Council; and the river room: Article 262\u2019s tribunals.',
          'Hence, — 280, 356, 263, 262 — in the question\u2019s order.',
        ], answer: 'Finance Commission 280; President\u2019s Rule 356; Inter-State Council 263; water tribunals under 262' },
      ] },
      { level: 'L3', questions: [
        { q: 'Gross central taxes are Rs 120; cesses and surcharges are Rs 20; the award is 41 percent. Compute the states\u2019 share.', solution: [
          'Sol. — Walk the pool first.',
          'Now, — the pool: 120 minus 20 equals 100.',
          'Then, — the states\u2019 share: 0.41 times 100.',
          'So, — 41.0 — the cesses never entered the pool.',
          'Hence, — Rs 41 to the states.',
        ], answer: 'Rs 41', figures: [{ caption: 'The walk on this row: gross 120, cesses 20, pool 100, the 41 percent slice shaded.', svg: pol7BPoolWalkSvg().replace('gross 90, cesses 10, pool 80', 'gross 120, cesses 20, pool 100').replace('gross 90, cesses 10, pool 80', 'gross 120, cesses 20, pool 100') }] },
        { q: 'A small state has a population of 12 lakh. Must it create the intermediate panchayat tier? Cite the article.', solution: [
          'Sol. — Find the threshold rule.',
          'Now, — Article 243B: the intermediate tier is optional below 20 lakh population.',
          'Then, — 12 lakh is under 20 lakh.',
          'So, — the state may skip the middle rung.',
          'Hence, — optional, by Article 243B.',
        ], answer: 'no — optional for states under 20 lakh (Article 243B)' },
        { q: 'Two state laws and one Union law cover the same Concurrent subject; the state laws took no presidential assent. Rank the laws.', solution: [
          'Sol. — Apply Article 254 clause by clause.',
          'Now, — no assent: the Union law prevails.',
          'Then, — both state laws fail to the extent of the clash.',
          'So, — the Union law stands alone on the overlap.',
          'Hence, — Union law first; the two state laws void on the clash.',
        ], answer: 'the Union law prevails; both state laws fail to the extent of repugnancy' },
      ] },
      { level: 'L4', questions: [
        { q: 'In a GST Council vote the Union weighs 1/3 and the states together 2/3. Can the Union pass a rate change against every state? Show the arithmetic.', solution: [
          'Sol. — Test the Union alone.',
          'Now, — the Union holds 1/3 of the weighted votes.',
          'Then, — the threshold is 3/4.',
          'So, — 1/3 is about 0.333, and 0.333 is less than 0.75.',
          'Hence, — no: the Union cannot walk alone.',
        ], answer: 'no — 1/3 < 3/4' },
        { q: 'The same Council: can the states pass a rate change against the Union? Show the arithmetic.', solution: [
          'Sol. — Test the states alone.',
          'Now, — the states hold 2/3 of the weighted votes.',
          'Then, — the threshold is 3/4.',
          'So, — 2/3 is about 0.667, and 0.667 is less than 0.75.',
          'Hence, — no: the states cannot walk alone either — the see-saw locks both sides in.',
        ], answer: 'no — 2/3 < 3/4; every rate is negotiated' },
        { q: 'A state\u2019s gross central-tax take in a toy year is Rs 500 crore; cesses are Rs 100 crore; the award is 41 percent. Give the states\u2019 devolution and the Union\u2019s residue.', solution: [
          'Sol. — Walk the pool.',
          'Now, — pool: 500 minus 100 equals 400.',
          'Then, — states: 0.41 times 400 equals 164.',
          'So, — Union residue: 400 minus 164 equals 236.',
          'Hence, — Rs 164 crore to the states; Rs 236 crore kept; 164 + 236 = 400 checks.',
        ], answer: 'Rs 164 crore and Rs 236 crore (of the Rs 400 crore pool)' },
      ] },
      { level: 'L5', questions: [
        { q: 'After Bommai, a Governor recommends President\u2019s Rule because the ministry "lost confidence" — no floor test was held. State the two Bommai brakes this recommendation trips.', solution: [
          'Sol. — Recall the Bommai checklist.',
          'Now, — brake one: the Governor\u2019s report is advice, not conclusive proof.',
          'Then, — brake two: the majority must be tested on the floor of the house.',
          'So, — a recommendation with no floor test is exactly the pattern Bommai outlawed.',
          'Hence, — both brakes trip: no proof, no floor test.',
        ], answer: 'the report is not proof; the majority test belongs on the floor (S.R. Bommai, 1994)' },
        { q: 'A state argues its cess-heavy Union budget starves the divisible pool. State the constitutional ground it stands on and the clause that works against it.', solution: [
          'Sol. — Split the argument into shield and sword.',
          'Now, — the shield: Article 270 devolves only the divisible pool, so cesses outside the pool shrink the states\u2019 base.',
          'Then, — the sword against it: the Constitution itself keeps cesses and surcharges outside Article 270\u2019s pool.',
          'So, — the state\u2019s complaint is real in money but lawful in text.',
          'Hence, — the grievance rides Article 270\u2019s own carve-out; the fix must be political or by amendment, not judicial.',
        ], answer: 'Article 270\u2019s pool excludes cesses and surcharges — the grievance is lawful text, so the remedy is political, not judicial', figures: [{ caption: 'The Bommai checklist walked: four brakes, the floor test central.', svg: pol7BBommaiSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the constitutional path for a new state called "Vindhyanchal" carved from two states: name each door, the majority needed, and the one body that can refuse.', solution: [
          'Sol. — Walk Articles 2 to 4 in order.',
          'Now, — door one: Parliament makes a law under Articles 2 to 4 re-drawing the map.',
          'Then, — door two: a simple majority in both houses — no constitutional amendment is needed.',
          'So, — courtesy doors: the state legislatures\u2019 views on the boundary and the name are sought, but they do not bind.',
          'Then, — the one body that can refuse is Parliament itself; no state holds a veto.',
          'Hence, — a simple-majority Union law under Articles 2-4; only Parliament can refuse (the Telangana pattern, 2 June 2014).',
        ], answer: 'a simple-majority Union law under Articles 2-4; the states are heard but cannot veto' },
        { q: 'Synthesis with a figure: place Sarkaria, the Inter-State Council, the zonal councils and the Finance Commission on one map of "who talks to whom", and defend each placement in one line.', solution: [
          'Sol. — Build the map before the defence.',
          'Now, — Sarkaria (1983, report 1988, 247 recommendations) is the architect: it proposed the ISC.',
          'Then, — the Inter-State Council (Article 263, 28 May 1990) is the centre-state talking room Sarkaria asked for.',
          'So, — the zonal councils (1956 Act, five of them, plus the NEC 1971) are the regional tables — older, standing, zonal.',
          'Then, — the Finance Commission (Article 280, every fifth year) is not a talking room at all: it is the money referee between the floors.',
          'So, — the map has one architect, one centre-state room, five regional rooms, and one money referee.',
          'Hence, — placement defended: Sarkaria -> ISC (263); zonal councils (1956) regional; FC (280) the money lane.',
        ], answer: 'Sarkaria the architect; ISC (263) the centre-state room; five zonal councils the regional tables; the FC (280) the money referee', figures: [{ caption: 'Who talks to whom: the architect, the centre-state room, the five zonal tables, and the money referee.', svg: pol7BCouncilSvg() }] },
      ] },
    ] },
  ],
}

export const lessonPol703: Lesson = {
  id: 'pol-union-executive-parliament',
  number: '7.3',
  title: 'The Union Executive and the Parliament',
  concepts: [
    'the electoral college and the 2022 tally',
    'the three vetoes and the pocket veto',
    'Article 123 the ordinance clock',
    'the money bill and the Speaker\u2019s certificate',
    'the three joint sittings',
    'the Tenth Schedule and Kihoto Hollohan',
    'the committee census 744',
  ],
  objectives: [
    'you can compute the winning quota from the 2022 tally',
    'you can name the three vetoes and place the 1986 pocket veto',
    'you can walk an ordinary bill and a money bill on their two tracks',
    'you can size the Council of Ministers under the 15 percent cap',
    'you can count the committee census to 744 seats',
    'you can state the anti-defection timeline with its cases',
  ],
  prerequisites: ['pol-federal-structure-challenges'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'Two hands run a house. One hand decides what to do. The other hand checks the decision book and pays the bills. A republic works the same way. The deciding hand is the **executive**. The checking hand is the **legislature** — here, the Parliament. This lesson walks both hands: how the head of the deciding hand is chosen (with a real tally from 2022), what the deciding hand may do alone, and how the checking hand turns words into law.' },
    { kind: 'heading', text: 'The President: How the Head Is Chosen' },
    { kind: 'para', text: 'Articles 52 to 62 build the President. The office is one person, the first citizen, and the Constitution is exact about how that person arrives. Article 55 writes the rule: an **electoral college** votes. Who sits in it? Every ELECTED member of Parliament, and every ELECTED member of the state legislative assemblies — the states\u2019 houses, plus Delhi and Puducherry\u2019s assemblies. Who sits out? Nominated members of both houses, and members of legislative councils. Only elected votes count.' },
    { kind: 'figure', caption: 'The electoral college\u2019s two doors and the 2022 badges: 4,803 electors made of 771 MPs and 4,032 MLAs, with the full tally line.', svg: pol7CCollegeSvg() },
    { kind: 'para', text: 'The vote is by **single transferable vote**, by secret ballot, on the proportional-representation principle. Every voter\u2019s vote carries a value. An MLA\u2019s vote value = the state\u2019s 1971-census population, divided by its elected MLAs, times one thousand. An MP\u2019s vote value = the total MLA vote value, divided by the number of elected MPs — it was 700 in the 2022 election. The formula keeps the states\u2019 and the Union\u2019s weights balanced by population, using the 1971 census as the frozen yardstick.' },
    { kind: 'formula', name: 'The vote-value formulas', latex: `\\text{MLA value} = \\frac{\\text{population}_{1971}}{\\text{elected MLAs} \\times 1000},\\quad \\text{MP value} = \\frac{\\text{total MLA value}}{\\text{elected MPs}}`, note: 'Article 55; the 1971 census is the frozen yardstick' },
    { kind: 'para', text: 'Now the real tally. In July 2022 the college had 4,803 electors — 771 MPs and 4,032 MLAs. The Election Commission\u2019s result sheet reads: Droupadi Murmu 676,803, Yashwant Sinha 380,177, total valid value 1,056,980. The winning line is a quota: total valid votes, halved, plus one. Derivation below. Murmu\u2019s margin: 296,626. Her share: 64.03 percent. One arithmetic, four exam numbers.' },
    { kind: 'derivation', title: 'Deriving the 2022 winning quota', statement: 'From the 2022 result sheet, derive the quota and show the winner crossed it.', steps: [
      { label: 'The total', explanation: 'Add the two candidates\u2019 vote values: 676,803 plus 380,177.', formula: '676803 + 380177 = 1056980' },
      { label: 'Halve it', explanation: 'The quota rule takes half the total valid votes: 1,056,980 divided by 2.', formula: '1056980 \\div 2 = 528490' },
      { label: 'Add one', explanation: 'The rule says plus one: 528,490 plus 1.', formula: '528490 + 1 = 528491' },
      { label: 'Cross the line', explanation: 'Murmu holds 676,803, which is above 528,491; Sinha holds 380,177, below. The margin is 676,803 minus 380,177.', formula: '676803 - 380177 = 296626' },
    ], result: '676803 - 380177 = 296626' },
    { kind: 'figure', caption: 'The quota ruler: total, half, plus one, and the two candidates placed on either side of the line.', svg: pol7CQuotaSvg() },
    { kind: 'example', title: 'Order the 2022 numbers under examination pressure', steps: [
      'Sol. — The question hands you four numbers and one blank: quota, total, margin, share.',
      'Now, — lay them smallest-first on a scratch line: 296,626; 528,491; 676,803; 1,056,980.',
      'Then, — identify each: the margin is the difference of the two candidates; the quota is half the total plus one; the winner\u2019s value crosses the quota; the total is the sum.',
      'So, — check one pair by subtraction: 676,803 minus 380,177 gives 296,626 — the margin\u2019s identity holds.',
      'Then, — check the other pair: 1,056,980 halved plus 1 gives 528,491 — the quota\u2019s identity holds.',
      'Hence, — under pressure: total first, quota second, winner third, margin last — the four numbers sort themselves.',
    ], answer: 'total 1,056,980 -> quota 528,491 -> Murmu 676,803 -> margin 296,626', figures: [{ caption: 'The scratch-line order of the four 2022 numbers, smallest first, each labelled with its identity.', svg: pol7CQuotaSvg() }] },
    { kind: 'para', text: 'The exit door: impeachment. Article 61 lets Parliament remove a President for violation of the Constitution. The bar is high — a charge with a 14-day notice, then a two-thirds majority of the TOTAL membership of BOTH houses. It has never once been used. The bar is meant to be heavy.' },
    { kind: 'heading', text: 'The President\u2019s Hands: Powers, Vetoes, Ordinances' },
    { kind: 'para', text: 'What may the President do? Appoint: the Prime Minister and, on the PM\u2019s advice, the other ministers (Article 75); the Attorney General (Article 76); governors, judges and constitutional officers. Convene: Articles 85 and 86 — summon the houses, prorogue them, dissolve the Lok Sabha, and address either house. And one dramatic lever: Article 108 lets the President call a **joint sitting** of both houses when an ordinary bill is deadlocked. How often? Exactly three times in the republic\u2019s history: the Dowry Prohibition Bill in 1961, the Banking Service Commission (Repeal) Bill in 1978, and POTA in 2002.' },
    { kind: 'figure', caption: 'The veto decision tree: assent, one return, the pocket, and the two special branches — the money bill\u2019s deemed assent and the reserved state bill\u2019s absolute veto.', svg: pol7CVetoSvg() },
    { kind: 'para', text: 'Every ordinary bill ends at the President\u2019s desk, and Article 111 gives three moves. Assent. Return it ONCE for reconsideration — the **suspensive veto**; if both houses pass it again, assent is compelled. Or sit on it — the **pocket veto**, no time limit at all. The pocket veto is real, and it has a real face: in 1986 President Zail Singh sat on the Indian Post Office (Amendment) Bill until the bill quietly died. Two special branches complete the tree: a money bill cannot be returned — Article 108(4) deems it assented after 14 days; and a state bill reserved under Article 201 meets an ABSOLUTE veto — the President may refuse for good.' },
    { kind: 'para', text: 'State bills travel one step further and meet a fourth kind of choice. A state bill — especially one touching the Concurrent List or the states\u2019 own shape — may be RESERVED by the Governor for the President (Article 201). The President then may assent, withhold, or (for a non-money bill) direct the state to reconsider once. Withholding here is FINAL — no house can pass the bill again over the President\u2019s refusal. That is why the tree\u2019s absolute-veto branch belongs to reserved state bills: the ordinary veto tree never carries a final no, but Article 201\u2019s branch does. The exam pair — Article 111\u2019s suspensive moves vs Article 201\u2019s final one — is a classic prelims split.' },
    { kind: 'para', text: 'One power looks like lawmaking: the **ordinance**. Article 123 lets the President promulgate an ordinance when neither house is sitting — law by emergency shortcut, with the same force as an Act. The 44th Amendment (1978) wrote two brakes into the design: the advice to promulgate must be in WRITING, and the ordinance must be laid before the houses and approved within SIX WEEKS of reassembly, or it dies. The clock is the exam question.' },
    { kind: 'figure', caption: 'The ordinance clock: written advice, promulgation, then the six-week approval window after reassembly.', svg: pol7CClockSvg() },
    { kind: 'para', text: 'The veto\u2019s history is short but instructive. The pocket veto of 1986 was never repeated — a President who sits on a bill forever invites a constitutional row, and every successor has preferred the visible moves. The suspensive veto has been exercised a handful of times; each return forced Parliament to pass the bill again in the open. The ordinary discipline, in practice, is assent: the President\u2019s regular power is the prompt one, and the vetoes are the emergency brakes. Exams ask for the TREE, not the frequency — draw all three branches, name the 1986 use, and move on.' },
    { kind: 'para', text: 'The ordinance\u2019s record is the more debated one. The device exists for emergencies — Parliament is simply not sitting. In practice, ordinances have sometimes been promulgated for convenience, re-promulgated when the six-week window closed, and only later converted into Acts. The Supreme Court has frowned on re-promulgation as fraud on the constitutional power (the D.C. Wadhwa line of cases, where a court warned against ruling by ordinance in a state where assemblies sat rarely). Hold the honest summary: lawful in design, debatable in practice, and judged by the same standard each time — was there a real emergency, and did the houses get their say within six weeks?' },

    { kind: 'callout', tone: 'warn', title: 'Three clocks that swap themselves in exams', text: 'Six weeks: the ordinance\u2019s approval window after reassembly. Fourteen days: the Rajya Sabha\u2019s window on a money bill. Fourteen days again: the deemed assent of Article 108(4). And the 14-day impeachment notice belongs to Article 61. Four clocks, three numbers — write each next to its article, or the options will read plausibly and grade zero.' },
    { kind: 'heading', text: 'The Prime Minister and the Council' },
    { kind: 'para', text: 'The President\u2019s advice comes from the **Council of Ministers**, and the Constitution wires the relation tight. Article 74: there SHALL be a Council with the Prime Minister at its head to aid and advise the President — the 42nd Amendment (1976) made the advice binding, and the 44th (1978) let the President send ONE reconsideration back, after which the advice binds. Article 75: the ministers are appointed by the President, hold office during the President\u2019s pleasure, and the Council is **collectively responsible** to the Lok Sabha — one vote of no confidence brings the whole team down.' },
    { kind: 'para', text: 'How big may the team be? The 91st Amendment (2003) fixed the cap: the Council\u2019s size shall not exceed FIFTEEN PERCENT of the Lok Sabha\u2019s strength. Walk it: 543 seats, times 0.15, is 81.45; the floor is 81. So the biggest cabinet India can carry is 81 ministers. The cap exists because the 1990s saw ministry lists swell; the amendment clipped them for good.' },
    { kind: 'formula', name: 'The 15 percent cap', latex: `\\lfloor 543 \\times 0.15 \\rfloor = \\lfloor 81.45 \\rfloor = 81`, note: 'the 91st Amendment (2003) cap on the Council of Ministers' },
    { kind: 'para', text: 'Inside the team, the **ministries and departments** do the daily work: a ministry is a minister\u2019s charge, a department is its civil-service engine, and the cabinet is the inner table where the big calls are made. This book touches the machinery here and stops — the administrative depth belongs to the Public Administration shelf, which this lesson cross-references. What the exam wants from THIS lesson is the constitutional frame: appointment (75), responsibility (75), the cap (91st), and the advice chain (74).' },
    { kind: 'terms', items: [
      { term: 'Executive', def: 'The hand of government that decides and applies the laws — the President, the Council of Ministers, and the civil service beneath them.' },
      { term: 'Electoral college', def: 'The body that elects the President: every elected member of Parliament plus every elected member of the state assemblies (including Delhi and Puducherry), voting by single transferable vote.' },
      { term: 'Ordinance', def: 'A temporary law the President promulgates under Article 123 while Parliament is not sitting; it must be approved within six weeks of reassembly or it dies.' },
      { term: 'Collective responsibility', def: 'Article 75\u2019s rule that the whole Council of Ministers stands or falls together before the Lok Sabha — one vote of no confidence dismisses every minister.' },
      { term: 'Money bill', def: 'A bill under Article 110 that deals only with taxes, borrowing or money from the Consolidated Fund; it starts in the Lok Sabha, and the Speaker\u2019s certificate that it is one is final.' },
      { term: 'Quorum', def: 'The minimum members needed to transact business: one tenth of a house\u2019s total membership under Article 100 — 55 in a 543-seat Lok Sabha, 25 in a 245-seat Rajya Sabha.' },
    ] },
    { kind: 'heading', text: 'The Sessions Clock and the Officers' },
    { kind: 'para', text: 'Parliament\u2019s year has a rhythm, and Article 85 writes it. The President summons each house from time to time, prorogues it when a sitting closes, and dissolves only the Lok Sabha when its term or its politics end. Six months is the longest legal gap between one sitting and the next — a house cannot be left silent for half a year. Three sessions give the rhythm its names: the budget session from late winter, the monsoon session from mid-year, the winter session from late autumn. The names are custom; the six-month ceiling is law.' },
    { kind: 'para', text: 'The officers of the two houses deserve one clean paragraph each. The Lok Sabha elects a Speaker and a Deputy Speaker (Article 93). The Speaker is the house\u2019s referee and the Constitution\u2019s one final voice on a money bill\u2019s identity; a Deputy stands by, and in the Speaker\u2019s absence the Deputy — or a member panel — takes the chair. The Rajya Sabha\u2019s chair is different in kind: the Vice-President of India presides over it EX officio (Article 64), and a Deputy Chairman elected from the house stands in. One chair is elected by the house it chairs; the other arrives with a constitutional office. The asymmetry is deliberate — the lower house picks its own referee; the upper house is chaired by the federal republic\u2019s second citizen.' },
    { kind: 'para', text: 'Inside each sitting, the day itself has a clock. The first hour is Question Hour — ministers answer the house face to face, and starred questions get oral answers with supplements. The hour after the Question Hour grew into the Zero Hour — Indian Parliament\u2019s own invention, no rulebook, no notice: members raise matters of urgent public importance straight away. Then the legislative business runs through its readings. Exams rarely go deeper than the two hours\u2019 names, but the names carry design: one hour is the government\u2019s answer time; the other is the opposition\u2019s raise-the-alarm time.' },
    { kind: 'callout', tone: 'definition', title: 'The money bill, defined once', text: 'A money bill is a bill that contains ONLY provisions dealing with all or any of Article 110\u2019s list — the imposition, abolition, remission, alteration or regulation of any tax; borrowing by the government; custody of the Consolidated Fund; appropriations; and the like. If a bill carries any clause beyond that list, it is not a money bill. In five-year-old words: a money bill is a bill that only moves, keeps or raises the republic\u2019s money — anything else riding along disqualifies it, and the Speaker\u2019s certificate is the last word on the question.' },
    { kind: 'heading', text: 'The Impeachment, the Oath and the Second Look' },
    { kind: 'para', text: 'Read Article 61 once slowly, because every word is a bar. The charge: violation of the Constitution — not misconduct in a ministry, not an unpopular decision. The move: the charge must sit for FOURTEEN DAYS before either house can take it up — cooling time, so a majority\u2019s anger cannot pass for impeachment. The vote: a two-thirds majority of the TOTAL membership of EACH house, present or absent — the heaviest ordinary vote the Constitution asks for. And the sequel: the President stops being President from the day the second house passes the charge. In seven decades, not one President has crossed that bar.' },
    { kind: 'para', text: 'The oath is the smaller ceremony with the bigger meaning. Article 60 has the President swear to preserve, protect and defend the Constitution and the law — before the Chief Justice of India. Read the verbs in order: preserve what exists, protect it when attacked, defend it when it matters most. The whole constitutional order fits in one sentence, and the sentence is spoken to the judiciary\u2019s head — a quiet design hint about who guards the referees.' },
    { kind: 'para', text: 'And a second look at the college\u2019s arithmetic, because two questions hide in it. First: why the 1971 census and not the latest count? Because the framers froze the yardstick so that states\u2019 populations moving apart would not change the President\u2019s election arithmetic every decade — the same freeze that governs delimitation, for the same reason. Second: why do the states outweigh the Union in the college — 4,032 MLAs to 771 MPs? Because the republic is a Union of states; its head is elected with the states\u2019 voice at its loudest. Both questions are one-line answers, and both have appeared in exams.' },
    { kind: 'para', text: 'Article 79 names the three parts of Parliament: the President and two houses. The **Lok Sabha** may hold 552 members; today it seats 543. The **Rajya Sabha** may hold 250 — 238 elected by the state assemblies plus 12 nominated for letters, art, science and social service; today it seats 245. The two houses are built differently on purpose. The Lok Sabha\u2019s term is five years, dissolvable. The Rajya Sabha never dissolves — it is the permanent house; one third of its members retire every two years, each serving six years. The states\u2019 voice sits in the second chair on purpose: the Rajya Sabha is the federal second chamber.' },
    { kind: 'table', caption: 'The two houses in one view: sizes, terms, and the special powers that mark the difference.', head: ['House', 'Max and current strength', 'Term', 'Special power'], rows: [
      ['Lok Sabha', '552 max; 543 now', '5 years, dissolvable', 'money bills start and finish here; it can unmake the government'],
      ['Rajya Sabha', '250 max (238 + 12); 245 now', 'permanent; 6-year terms, one third retiring every 2 years', 'the federal second chamber; it can let an ordinary bill pass over a LS refusal via Article 108\u2019s joint sitting'],
    ] },
    { kind: 'para', text: 'The officers and the floor rules. The Speaker and a Deputy Speaker — Article 93 — chair the Lok Sabha; the Vice-President chairs the Rajya Sabha (Article 64). Business needs a **quorum**: one tenth of each house\u2019s total membership (Article 100) — for 543 seats, 55 members make a house. Privileges live in Article 105: free speech inside, and no court process over anything said or any vote given. The houses meet in three sessions a year under Article 85 — the budget session, the monsoon session, the winter session — and the gaps between them may not exceed six months.' },
    { kind: 'callout', tone: 'insight', title: 'Why two houses at all?', text: 'One house could pass anything twice, fast. The second house exists to slow legislation down and to speak for the states. Its permanence is the design: when the Lok Sabha dissolves mid-crisis, the Rajya Sabha still sits — the republic never loses a legislative voice. And its 12 nominated seats give scholars and artists a vote without an election. Slow, federal, continuous: the Rajya Sabha\u2019s three reasons, one line each.' },
    { kind: 'heading', text: 'How a Bill Becomes Law' },
    { kind: 'para', text: 'Who may introduce a bill? Any member — a minister\u2019s bill (government business) or a private member\u2019s bill, moved by any MP who is not a minister. The distinction matters more than it sounds: the great majority of laws that pass are government bills, because the majority\u2019s votes decide; but private members\u2019 bills are the house\u2019s own idea-box — some landmark laws began there, and one private member\u2019s bill (the Muslim Women (Protection of Rights on Divorce) line of legislation aside) still gets asked in quizzes as the earliest private member\u2019s law. The exam-level summary: both kinds ride the SAME two tracks; only their introducers differ.' },
    { kind: 'para', text: 'And a word on the readings, because the vocabulary repeats in every paper. First reading: the bill is introduced, its title read, its outline printed — no vote on substance. Second reading: the heart — the general discussion, then a committee stage where clauses are walked and amendments moved, then the clause-by-clause consideration. Third reading: the house votes on the bill as a whole. The second house repeats the same three readings. A joint sitting, when it comes, hears the DEADLOCKED bill once more as a single body. Six readings, two houses, one possible joint sitting — that is the whole journey\u2019s skeleton.' },

    { kind: 'para', text: 'Two tracks, one destination. TRACK A — the ordinary bill: it may start in either house, must pass both in the same form, and a deadlock sends it to a joint sitting (Article 108) where the Lok Sabha\u2019s larger numbers usually decide. TRACK B — the money bill: Article 110 defines it (taxes, borrowing, the Consolidated Fund), it starts in the Lok Sabha only, the SPEAKER certifies it and the certificate is final, and the Rajya Sabha may only hold it 14 days and recommend — the lower house may accept or refuse. Track A protects deliberation; Track B protects the purse\u2019s accountability to the directly elected house.' },
    { kind: 'figure', caption: 'The two tracks side by side: the ordinary bill\u2019s joint-sitting door with its three uses, and the money bill\u2019s Speaker certificate and 14-day window.', svg: pol7CBillSvg() },
    { kind: 'para', text: 'One more law of the floor: the **Tenth Schedule** on defection. The 52nd Amendment (1985) wrote it: an MP or MLA who defects from the party\u2019s whip loses the seat, with the presiding officer deciding. The 91st Amendment (2003) closed the bulk-defection door: no splitting into a smaller group to keep seats. And Kihoto Hollohan (1992) placed a check: the presiding officer\u2019s decision is judicially reviewable. Recall, defect, review — the three beats exams ask.' },
    { kind: 'heading', text: 'The Committees: Where the Real Reading Happens' },
    { kind: 'para', text: 'Plenary sittings debate; committees read. The census: the **Public Accounts Committee** — 22 members, 15 from the Lok Sabha and 7 from the Rajya Sabha — walks the CAG\u2019s audit reports, and by convention an opposition member chairs it. The **Estimates Committee** — 30 members, ALL from the Lok Sabha — studies budget estimates before the money moves. The **Committee on Public Undertakings** — 22 again, 15 plus 7 — audits the government\u2019s companies. And the modern layer: 24 **department-related standing committees**, 31 members each (21 plus 10), set up in 1993, examining every ministry\u2019s demands year-round.' },
    { kind: 'figure', caption: 'The committee census as bars: PAC 22 (15+7), Estimates 30 (all LS), CPU 22 (15+7), and the 24 DRSCs of 31 each — 744 seats in total.', svg: pol7CCommitteeSvg() },
    { kind: 'para', text: 'Why did 1993 matter so much? Before the department-related standing committees, each ministry\u2019s spending plans were examined only during the thin budget window — weeks of loud sittings, no deep reading. The 17 DRSCs that began in 1993 (now 24) gave every ministry a PERMANENT room where its demands for grants are examined year-round, where experts and documents appear, and where members of both houses sit side by side. The committee layer quietly became the hardest-working part of Parliament: most of the scrutiny, almost none of the headlines. Exams price 1993 as a date; the design reason is the half that scores.' },
    { kind: 'para', text: 'One more custom rides the committee layer: the chair of the Public Accounts Committee goes to the opposition by CONVENTION, not by rule. No article says it; every House has honoured it for decades. The pair to remember: the CAG audits (constitutional), the PAC reads the audits (convention-led), and the Estimates Committee (all-Lok Sabha) works the other end of the same money — before it is spent, not after. Three committees, two ends of the money\u2019s journey, one opposition chair by custom.' },

    { kind: 'derivation', title: 'Deriving the DRSC seat total', statement: 'Derive the department-related standing committees\u2019 total seats and the Lok Sabha\u2019s share.', steps: [
      { label: 'One committee', explanation: 'Each DRSC seats 31: 21 from the Lok Sabha and 10 from the Rajya Sabha.', formula: '21 + 10 = 31' },
      { label: 'All 24', explanation: 'Multiply by the committee count.', formula: '24 \\times 31 = 744' },
      { label: 'The LS share', explanation: 'Lok Sabha members across the DRSCs: 24 times 21.', formula: '24 \\times 21 = 504' },
      { label: 'Read it', explanation: '504 of 744 seats — roughly two thirds — belong to the directly elected house, echoing the money track\u2019s tilt. The committee layer carries the same design logic as the plenary.', formula: '504 \\div 744 \\approx 0.677' },
    ], result: '504 \\div 744 \\approx 0.677' },
    { kind: 'heading', text: 'The Design Reading: Why These Two Hands Move Together' },
    { kind: 'para', text: 'Step back and look at the whole machine once. The President is chosen by an ELECTED college but is not answerable to any house; the Council is chosen from the majority\u2019s side and IS answerable to the Lok Sabha every single day. The two houses split the work by kind: money and confidence belong to the directly elected chamber; review, continuity and the states\u2019 voice belong to the permanent one. The committees carry the detailed reading away from the loud plenary floor. And the assent tree, the ordinance clock and the joint sitting sit at the joints, each with its own brake. Nothing in the frame is decorative; every piece answers one question: who may decide what, and who checks it.' },
    { kind: 'para', text: 'Now look at the seams for the favourite exam questions. The money-bill track concentrates power in the Speaker\u2019s certificate — a deliberate tie between the purse and the majority\u2019s house. The anti-defection law concentrates discipline in the presiding officer\u2019s chair — with Kihoto\u2019s judicial-review leash on it. The 15 percent cap concentrates the government\u2019s size into arithmetic — no discretion to appoint at will. Three seams, three reforms, one pattern: the republic keeps tightening its own screws where practice loosened them.' },
    { kind: 'para', text: 'Where does this lesson sit in the book? Chapter 6 built the Constitution\u2019s making and its rights. This lesson built the working machinery — the hands. The next lesson (7.4) walks the referee: the courts and judicial review. And the bodies that keep the machine honest — the auditors, the commissioners, the election machinery — get their own census in 7.5. If you can name every article this lesson pinned, you hold the middle chapter of the whole GS2 polity arc.' },
    { kind: 'para', text: 'One habit to carry into the exam hall: answer by article, then by number, then by year. Article 55 for the college; the 2022 tally for its arithmetic; Article 111 for the vetoes; 1986 for the pocket; Article 123 plus six weeks for the ordinance; Article 110 plus 14 days for the money track; the 91st Amendment plus 81 for the cap; the 52nd, the 91st and Kihoto for defection; 22, 30, 22 and 744 for the committees. Ten anchors, ten answers — and every one of them is a number you have now derived, not memorised.' },
    { kind: 'callout', tone: 'insight', title: 'The two hands in five-year-old words', text: 'One hand writes the plans and counts the money. The other hand says whether the plans follow the family\u2019s rulebook and whether the money was spent on what the plans said. The President is the family\u2019s eldest — chosen by the whole extended family, allowed to say not-yet, never allowed to rule alone. The Parliament is the big family meeting — the room where money questions are decided by the members everyone elected, and the older members (the states\u2019 house) keep meeting even when the younger ones go home to campaign. When the two hands work together, the house runs. When they quarrel, the rulebook says who wins. That rulebook is the next lesson.' },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A Mains skeleton for the GS2 line \u201cParliament and State legislatures — structure, functioning, conduct of business, powers and privileges\u201d. Open with the two houses\u2019 design (sizes, terms, why permanent). Then the tracks: ordinary vs money, the three joint sittings, the Speaker\u2019s certificate. Then privileges (105) and the Tenth Schedule with its two amendments and one case. Then the committee census as the working answer: 22, 30, 22, and 24 x 31 = 744. Close on the executive\u2019s frame: 74\u2019s binding advice, 75\u2019s collective responsibility, the 15 percent cap.' },
    { kind: 'callout', tone: 'exam', title: 'The repeat questions, in one box', text: 'Prelims asks the tally (4,803 = 771 + 4,032; 676,803; 528,491; margin 296,626), the three joint sittings by name and year, the 1986 pocket veto, the two 14-day windows, the 15 percent cap, and the committee census. Mains asks the money-bill track\u2019s design defence and the Rajya Sabha\u2019s permanence. Every answer carries its article number — the numbers ARE the answer.' },
    { kind: 'quiz', title: 'Quiz: the two hands in five questions', items: [
      { q: 'In the 2022 presidential election, the winner\u2019s total vote value was:', options: ['380,177', '528,491', '1,056,980', '296,626', '676,803'], answer: 4, explain: 'Droupadi Murmu\u2019s final value was 676,803 of the 1,056,980 total valid value; 528,491 was the quota, 380,177 was Sinha\u2019s tally, and 296,626 was the margin. The ECI\u2019s result sheet is the pin.' },
      { q: 'Which President exercised the pocket veto, and on which bill?', options: ['R. Venkataraman on a finance bill, 1989', 'Fakhruddin Ali Ahmed on an ordinance bill, 1977', 'V.V. Giri on a states bill, 1969', 'Zail Singh on the Indian Post Office (Amendment) Bill, 1986', 'K.R. Narayanan on a patent bill, 1995'], answer: 3, explain: 'Zail Singh sat on the Indian Post Office (Amendment) Bill in 1986 with no time limit running — the pocket veto\u2019s one classic Indian use. The other pairings are invented; the exam tests the one real face.' },
      { q: 'On a money bill, the Rajya Sabha may:', options: ['reject it outright', 'amend it clause by clause', 'hold it 14 days and recommend; the Lok Sabha may refuse the recommendations', 'return it to the President for reconsideration', 'refer it to a joint sitting'], answer: 2, explain: 'Article 109\u2019s window: two weeks (14 days) with recommendations only, and the Lok Sabha is free to accept or refuse them. Rejection, amendment and the joint sitting belong to ordinary bills; the President\u2019s reconsideration is the veto tree\u2019s business.' },
      { q: 'The maximum size of the Council of Ministers, under the 91st Amendment, for a Lok Sabha of 543 is:', options: ['90', '81', '85', '79', '75'], answer: 1, explain: 'The cap is 15 percent: 543 x 0.15 = 81.45, floored to 81 — which sits at index 1 here. The other figures are round-number distractors; the exam wants the arithmetic, not a guess.' },
      { q: 'The Rajya Sabha\u2019s retirement rhythm is:', options: ['all members retire together every 5 years', 'one third every two years, each member serving six years', 'one quarter every year', 'one half every 3 years', 'it dissolves with the Lok Sabha'], answer: 1, explain: 'The second chamber is permanent: one third retires every two years and each member serves six years, so the house never dissolves. The 5-year rhythm belongs to the Lok Sabha; the other fractions are distractors.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the executive and the Parliament', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two houses of Parliament and give each one\u2019s current strength.', solution: [
          'Sol. — Take the two houses in order.',
          'Now, — the Lok Sabha: 543 members today (552 is the ceiling).',
          'Then, — the Rajya Sabha: 245 today (250 is the ceiling, 238 elected + 12 nominated).',
          'Hence, — Lok Sabha 543; Rajya Sabha 245.',
        ], answer: 'Lok Sabha 543 of 552; Rajya Sabha 245 of 250' },
        { q: 'How many times has a joint sitting been called, and name the bills.', solution: [
          'Sol. — The joint sitting of Article 108, counted.',
          'Now, — exactly three times in the republic\u2019s history.',
          'Then, — the Dowry Prohibition Bill, 1961.',
          'So, — the Banking Service Commission (Repeal) Bill, 1978.',
          'Then, — POTA, 2002.',
          'Hence, — three: Dowry 1961, Banking Repeal 1978, POTA 2002.',
        ], answer: 'three — the Dowry Prohibition Bill (1961), the Banking Service Commission (Repeal) Bill (1978), POTA (2002)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the total valid value of the 2022 presidential election from its two candidates\u2019 tallies.', solution: [
          'Sol. — Add the two tallies.',
          'Now, — Murmu 676,803 plus Sinha 380,177.',
          'Then, — 676,803 + 380,177 = 1,056,980.',
          'Hence, — 1,056,980 total valid value.',
        ], answer: '1,056,980' },
        { q: 'State the 91st Amendment\u2019s cap and compute it for 543 seats.', solution: [
          'Sol. — State the rule, then the arithmetic.',
          'Now, — the Council shall not exceed 15 percent of the Lok Sabha\u2019s strength (2003).',
          'Then, — 543 x 0.15 = 81.45.',
          'So, — floor it: 81.',
          'Hence, — 81 ministers maximum.',
        ], answer: '81 ministers (15 percent of 543, floored)' },
        { q: 'Who certifies a money bill, and is the certificate challengeable in the house?', solution: [
          'Sol. — Find the certifier.',
          'Now, — Article 110(3): the Speaker of the Lok Sabha certifies a money bill.',
          'Then, — the certificate is final — the house does not re-vote it.',
          'So, — the RS\u2019s 14-day recommendations are the only upper-house room.',
          'Hence, — the Speaker certifies; the certificate is final.',
        ], answer: 'the Speaker of the Lok Sabha; the certificate is final under Article 110(3)' },
      ] },
      { level: 'L3', questions: [
        { q: 'A toy state has a 1971 population of 3,20,00,000 and 80 elected MLAs. Compute the MLA vote value.', solution: [
          'Sol. — Apply the MLA formula.',
          'Now, — denominator: 80 x 1,000 = 80,000.',
          'Then, — value: 3,20,00,000 divided by 80,000.',
          'So, — 400.',
          'Hence, — each MLA\u2019s vote carries value 400.',
        ], answer: '400' },
        { q: 'In the same toy election, the total MLA value is 80,000 across 400 elected MPs. Compute the MP value.', solution: [
          'Sol. — Apply the MP formula.',
          'Now, — total MLA value: 80,000.',
          'Then, — divide by the elected MPs: 400.',
          'So, — 80,000 / 400 = 200.',
          'Hence, — each MP\u2019s vote carries value 200 in the toy election.',
        ], answer: '200' },
        { q: 'An ordinance was promulgated on 1 March; Parliament reassembled on 10 March. By what date must it be approved?', solution: [
          'Sol. — Run the ordinance clock.',
          'Now, — the 44th Amendment\u2019s window: six weeks from reassembly.',
          'Then, — six weeks from 10 March is 21 April.',
          'So, — approval or death on that clock.',
          'Hence, — 21 April (six weeks after reassembly).',
        ], answer: 'six weeks after reassembly — 21 April in this case' },
      ] },
      { level: 'L4', questions: [
        { q: 'From the 2022 tally, verify Murmu\u2019s share to two decimal places.', solution: [
          'Sol. — Take the share ratio.',
          'Now, — 676,803 over 1,056,980.',
          'Then, — 676803 / 1056980 = 0.6403...',
          'So, — as a percentage: 64.03 (two decimal places).',
          'Hence, — 64.03 percent.',
        ], answer: '64.03 percent' },
        { q: 'Derive the quorum for the Lok Sabha of 543 and for a house of 245.', solution: [
          'Sol. — Quorum is one tenth (Article 100).',
          'Now, — 543 / 10 = 54.3; a sitting needs a whole member above it.',
          'Then, — 55 members for the Lok Sabha.',
          'So, — for the Rajya Sabha: 245 / 10 = 24.5, so 25.',
          'Hence, — 55 and 25.',
        ], answer: '55 in the Lok Sabha; 25 in the Rajya Sabha' },
        { q: 'A party holds 300 of 543 seats. What is the largest Council of Ministers it may appoint?', solution: [
          'Sol. — Apply the cap to the house, not the party.',
          'Now, — the cap reads on the Lok Sabha\u2019s strength: 543.',
          'Then, — 543 x 0.15 = 81.45, floored to 81.',
          'So, — the party\u2019s 300 seats do not raise the cap; they only guarantee the votes.',
          'Hence, — 81 — the cap rides the house size, not the majority\u2019s size.',
        ], answer: '81 — the cap reads on the Lok Sabha\u2019s strength, not the majority\u2019s' },
      ] },
      { level: 'L5', questions: [
        { q: 'A money bill is returned by the President. Is the return valid? Walk the branch and answer.', solution: [
          'Sol. — Find the money-bill branch of the veto tree.',
          'Now, — Article 111\u2019s suspensive veto belongs to ordinary bills.',
          'Then, — Article 108(4) closes the door: a money bill is deemed assented after 14 days if not assented earlier.',
          'So, — the return is NOT valid; the bill\u2019s only clock is the 14-day deemed assent.',
          'Hence, — invalid: money bills cannot be returned — deemed assent after 14 days.',
        ], answer: 'no — Article 108(4): deemed assent after 14 days; no return exists for a money bill', figures: [{ caption: 'The veto tree with the money-bill branch highlighted: no return, deemed assent after 14 days.', svg: pol7CVetoSvg() }] },
        { q: 'Defend or attack in one paragraph: the Speaker\u2019s final certification of money bills concentrates power in one office. Use the 14-day window and Kihoto\u2019s review principle in the defence.', solution: [
          'Sol. — State the charge, then test it.',
          'Now, — the charge: one office decides which track a bill rides, and Track B sidelines the upper house.',
          'Then, — the defence line one: the Constitution\u2019s design ties the purse to the directly elected house, so a fast track is deliberate.',
          'So, — the defence line two: the 14-day window is not silence — the RS may still recommend, and the LS votes on record.',
          'Then, — the defence line three: Kihoto\u2019s principle shows the house of review habit — decisions of presiding officers have been made judicially reviewable before, so the charge is a question for design, not for doctrine.',
          'Hence, — the certification is powerful but deliberate; the design question is real, the unconstitutionality charge is not.',
        ], answer: 'the design ties the purse to the elected house; the 14-day recommendations and the reviewability habit answer the charge' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design, with a figure, the full journey of an ordinary bill that both houses pass in different forms — name every door from introduction to assent.', solution: [
          'Sol. — Walk the track door by door.',
          'Now, — door one: introduction in either house (a minister\u2019s bill or a private member\u2019s).',
          'Then, — door two: first reading, publication, second reading committee stage, third reading — in the first house.',
          'So, — door three: the second house passes it WITH amendments — the forms now differ.',
          'Then, — door four: the first house refuses the amendments — a deadlock on a non-money bill.',
          'So, — door five: the PRESIDENT may summon a joint sitting (Article 108) — both houses sit as one body.',
          'Then, — door six: the joint sitting decides by majority of members present and voting; the Lok Sabha\u2019s numbers usually carry it.',
          'So, — door seven: the President\u2019s assent tree — assent, one return, or the pocket.',
          'Hence, — seven doors, and the joint sitting has answered exactly three deadlocks in history.',
        ], answer: 'introduction, readings in house one, the second house\u2019s amendments, deadlock, the joint sitting, the vote, then the assent tree', figures: [{ caption: 'The ordinary bill\u2019s seven doors from introduction to assent, with the joint-sitting door fourth from the end.', svg: pol7CBillSvg() }] },
        { q: 'Synthesis: the 2022 college sat at 4,803 electors. Explain in four short lines why nominated members and MLCs are excluded, and compute what fraction of the college the MPs were.', solution: [
          'Sol. — Two exclusions, one fraction.',
          'Now, — line one: nominated members hold no mandate from any voter, so their votes would dilute the college\u2019s electoral character.',
          'Then, — line two: MLCs sit in legislative councils, not assemblies — Article 55 reads on the state\u2019s ELECTED assembly members.',
          'So, — line three: the design keeps the college purely elected, states plus Union.',
          'Then, — line four, the fraction: 771 / 4,803 = 0.1605, about 16 percent — the states\u2019 assemblies carry the college\u2019s weight.',
          'Hence, — exclusion defends the electoral principle; the MPs are about 16 percent of the 2022 college.',
        ], answer: 'nominated members and MLCs are excluded to keep the college purely elected; 771 / 4,803 is about 16 percent' },
      ] },
    ] },
  ],
}

export const lessonPol704: Lesson = {
  id: 'pol-judiciary-judicial-review',
  number: '7.4',
  title: 'The Judiciary and Judicial Review',
  concepts: [
    'judicial review and the Constitution as the rulebook',
    'the Supreme Court bench 1 plus 33',
    'the collegium and the NJAC strike-down',
    'the five jurisdiction doors',
    'Article 226 the wider writ door',
    'tribunals and Chandra Kumar 1997',
    'the PIL doorway',
  ],
  objectives: [
    'you can draw the court pyramid and place both writ doors',
    'you can name the five jurisdiction doors with their articles',
    'you can walk the collegium timeline 1993, 1998, 2015',
    'you can route a dispute to its door and defend the routing',
    'you can state Chandra Kumar\u2019s guard-rail on tribunals',
    'you can explain the PIL doorway with its two witnesses',
  ],
  prerequisites: ['pol-union-executive-parliament'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'Two players disagree. One says the rule means this. The other says it means that. They do not shout longer — they call the referee. The referee reads the rulebook and points. That is the whole idea in a playground. A republic does the same thing with bigger words: when any arm of government disagrees with any other — or with a citizen — the courts read the Constitution and point. This lesson names the referees, counts them, and walks every door a case can enter.' },
    { kind: 'heading', text: 'The Referee\u2019s Job: What Judicial Review Is' },
    { kind: 'para', text: '**Judicial review** is the courts\u2019 power to test any law or government act against the Constitution, and to strike down what fails. The rulebook sits above every player — including the players who wrote the rules. Parliament\u2019s laws, the executive\u2019s orders, even a constitutional amendment: all of them must answer to the text. That is the meaning of the phrase \u201cwe, the people\u201d — the referee\u2019s rulebook is the people\u2019s own, and no player may overrule it.' },
    { kind: 'terms', items: [
      { term: 'Judicial review', def: 'The constitutional courts\u2019 power to test any law or government act against the Constitution and declare void what fails.' },
      { term: 'Collegium', def: 'The judges\u2019 panel — the Chief Justice of India and the four senior-most colleagues for Supreme Court appointments — that recommends judicial appointments.' },
      { term: 'Special leave petition', def: 'Article 136\u2019s widest appellate gate: the Supreme Court may grant leave to appeal from any court or tribunal in any matter it deems fit.' },
      { term: 'Advisory jurisdiction', def: 'Article 143\u2019s consultation channel: the President may refer a question of law or public importance, and the Court may answer with advice, not a judgment.' },
      { term: 'Curative petition', def: 'The attic above review: after a review petition fails, the rarest chamber rehearing born from Rupa Ashok Hurra (2002).' },
      { term: 'Public interest litigation', def: 'Litigation moved by any public-spirited person for those who cannot approach the court themselves — standing relaxed, letters treated as petitions.' },
    ] },
    { kind: 'formula', name: 'The doors census', latex: `\\text{doors} = 131 + 32 + 132\\text{-}136 + 143 + 137 = 5,\\quad +1\\ \\text{curative attic (2002)}`, note: 'the jurisdiction ladder in one line — five doors to walk through, one attic above' },
    { kind: 'formula', name: 'The bench and the retirements', latex: `1 + 33 = 34\\ \\text{(SC bench)},\\quad \\text{retire} = 65\\ (\\text{SC})\\ /\\ 62\\ (\\text{HC})`, note: 'the 2019 amendment fixed the bench; the retirement pair sits three years apart' },
    { kind: 'callout', tone: 'definition', title: 'Judicial review', text: 'Judicial review is the power of the constitutional courts to examine the actions of the legislature, the executive and (where the text permits) the constitution-amending body itself, and to declare void anything that violates the Constitution. In five-year-old words: the referee may blow the whistle on ANY player — even the captain — when the player breaks the family rulebook. Lesson 6.3 already told the basic-structure story in full; this lesson owns the machinery: which court, which door, which ladder.' },
    { kind: 'para', text: 'Where does the power live in the text? In several rooms at once. Article 13 says laws inconsistent with fundamental rights are void. Article 32 gives the Supreme Court its rights-enforcement writ door. Articles 226 gives the High Courts a wider writ door. Articles 131 to 136 build the appellate ladder. Article 137 lets the Court re-read its own judgments. Article 254 keeps union-state clashes consistent. The power is not one clause; it is the whole joinery. The exam question is never \u201cis there review?\u201d — it is \u201cwhich door?\u201d.' },
    { kind: 'heading', text: 'The Supreme Court: The Bench and the Gatekeepers' },
    { kind: 'para', text: 'Articles 124 to 147 build the top court. The bench began small: one Chief Justice of India plus seven other judges — 1 + 7 = 8. Parliament grew it as the docket grew, and the current count is 1 + 33 = 34, fixed by the 2019 amendment to the Supreme Court (Number of Judges) Act. Thirty-four referees for a country of 1.4 billion — which is why the Court works in benches of two, three, five and more, and why the chief justice\u2019s roster matters.' },
    { kind: 'para', text: 'Who becomes a judge? Article 124\u2019s qualifications: a citizen who has been a High Court judge for FIVE years, or a High Court advocate for TEN years, or — the rarest gate — a distinguished jurist in the President\u2019s eyes. Retirement at 65 at the Supreme Court; 62 in the High Court below. Removal: Article 124(4) — proved misbehaviour or incapacity, by a SPECIAL majority of both houses. No judge has ever been removed; the one near-miss, the Justice V. Ramaswami motion of 1993, failed in the Lok Sabha. The exit door is real but heavy.' },
    { kind: 'para', text: 'Now the gate itself — who chooses? The Constitution said only \u201cafter consultation\u201d, and for decades the executive filled the bench. The Supreme Court rewrote the custom: the Second Judges Case (1993) created the **collegium** — the Chief Justice and the senior judges recommending names, with the judges\u2019 collective view given primacy. The Third Judges Case (1998) sized it: the CJI plus FOUR senior-most colleagues for Supreme Court appointments. In 2014 Parliament tried to replace the whole system: the 99th Amendment created the NJAC — a commission with politicians on it. The Court struck the amendment and the NJAC Act down on 16 October 2015, four judges to one: the collegium survived as the law of appointment.' },
    { kind: 'figure', caption: 'The appointment flow as it now stands: the CJI-plus-four collegium recommends, the government may return a name once, the President appoints — with the three milestone badges.', svg: pol7DCollegiumSvg() },
    { kind: 'callout', tone: 'warn', title: 'The collegium in five-year-old words — and its two neighbours', text: 'The collegium is the referees picking their own new teammates, with the government allowed one look but not the final call. Do not mix its three neighbours: the Second Judges Case (1993) BUILT it, the Third (1998) SIZED it at CJI + 4, and the 99th Amendment + NJAC Act tried to REPLACE it and died on 16 October 2015 by 4:1. Three dates, three verbs — born, sized, buried. That is the whole appointment story in one breath.' },
    { kind: 'para', text: 'Before the doors, a routing habit. Every dispute has three keys: WHO is fighting (a government against a government? a citizen against the state? two private parties?), WHAT is claimed (a fundamental right? an ordinary legal right? a service matter?), and WHERE the matter already sits (nowhere yet, or lost in a lower court?). Hold the three keys and the doors sort themselves: government-vs-government walks to 131; a rights claim walks to 32 or 226; an exhausted appeal climbs 132 to 136; an early heavy question rides the President\u2019s 143 reference; a delivered judgment returns through 137. The habit answers half the jurisdiction questions before you read the options.' },
    { kind: 'heading', text: 'The Five Doors: The Jurisdiction Ladder' },
    { kind: 'para', text: 'A case reaches the Supreme Court through a door, and there are five. DOOR ONE — the **original** jurisdiction (Article 131): the Court is the FIRST and only court for centre-versus-state disputes — one government suing another starts and ends at the top. DOOR TWO — the **writ** door (Article 32): any person whose fundamental right is violated may walk straight to the Supreme Court; Ambedkar called it the heart and soul of the Constitution, and lesson 6.2 already walked its five writs.' },
    { kind: 'para', text: 'DOOR THREE — the **appellate** doors (Articles 132 to 136): appeals climb from the High Courts — constitutional cases by Article 132, civil by 133, criminal by 134, and the widest of all, the **special leave petition** of Article 136, which lets the Court hear ANY substantial question of law it chooses to grant. DOOR FOUR — the **advisory** door (Article 143): the President may refer a question of law or public importance, and the Court MAY answer — advice, not a judgment. DOOR FIVE — the **review** door (Article 137): the Court may re-read its own judgment on petition. And above the ladder sits the curative ATTIC — Rupa Ashok Hurra (2002) let the Court, in the rarest cases after review fails, hear a curative petition in chamber. Five doors, one attic — the whole ladder.' },
    { kind: 'figure', caption: 'The jurisdiction ladder: original 131, writ 32, appellate 132-136, advisory 143, review 137 — and the curative attic of 2002 above.', svg: pol7DLadderSvg() },
    { kind: 'derivation', title: 'Deriving the doors census', statement: 'Derive the count of ordinary doors and their articles, and the place of the curative attic.', steps: [
      { label: 'The doors', explanation: 'Count the ordinary doors: original, writ, appellate, advisory, review.', formula: '5 \\text{ doors}' },
      { label: 'Their articles', explanation: 'Pair each door with its article: original 131, writ 32, appellate 132-136, advisory 143, review 137.', formula: '131, 32, 132\\text{-}136, 143, 137' },
      { label: 'The attic', explanation: 'The curative jurisdiction is not a door: it opens after the review door has failed, in chamber, from Rupa Ashok Hurra (2002).', formula: '5 + 1 \\text{ attic}' },
      { label: 'Read it', explanation: 'Five doors to walk through and one attic for the rarest rehearing — the census the exam asks is five, with 136 the widest appellate gate and 32 the rights\u2019 direct door.' },
    ], result: '5 + 1 \\text{ attic}' },
    { kind: 'heading', text: 'The High Courts: The Wider Door' },
    { kind: 'para', text: 'Articles 214 to 231 build the middle of the pyramid: the High Courts. There are 25 today — Amaravati, the Andhra Pradesh High Court, became the 25th on 1 January 2019. Judges qualify like their seniors (a decade in the bar or five on the bench, with ten years\u2019 judicial office counting below) and retire at 62. Two jobs make them special: they are the top of their states\u2019 court systems, and they hold the WIDER writ door — Article 226 lets them issue writs not only for fundamental rights but for ANY other purpose. Read that again: Article 32\u2019s door opens for fundamental rights only; Article 226\u2019s door opens for any legal right. The High Court door is wider; the Supreme Court door is higher.' },
    { kind: 'callout', tone: 'warn', title: 'The width-versus-height trap', text: 'Examiners swap the two writ doors constantly. The High Court door (Article 226) is WIDER — it opens for fundamental rights AND any other legal right. The Supreme Court door (Article 32) is HIGHER — it opens only for fundamental rights, but it sits directly in the Constitution and cannot be suspended lightly. So: wider at 226, higher at 32. And remember the filing habit that follows: for an ordinary legal right you go to the High Court first; for a fundamental right you may choose either, and only Article 32 can take you straight to the top.' },
    { kind: 'heading', text: 'The Tribunals: The Side Doors with a Guard-Rail' },
    { kind: 'para', text: 'Not every dispute needs the full pyramid. The 42nd Amendment (1976) added two articles for specialised courts. Article 323A lets Parliament create administrative tribunals for service matters — the Central Administrative Tribunal, born from the Act of 1985. Article 323B lets legislatures create tribunals for other subjects — tax, land reforms, industrial disputes. The idea: experts deciding technical disputes, faster than the pyramid. Then the guard-rail: L. Chandra Kumar (1997) held that judicial review over tribunal decisions SURVIVES — the High Courts and the Supreme Court keep their supervisory say, because review is part of the basic structure. Side doors, then — but each one still opens toward the referee.' },
    { kind: 'para', text: 'The High Courts also carry the daily weight of the appellate world: every district court\u2019s civil and criminal work can climb to them, every state\u2019s writ traffic passes their doors, and their supervisory eye (Articles 227 and 235) keeps the district judiciary aligned. Superintendence is the middle court\u2019s quiet job: rules for the subordinate courts, calls on their records, discipline over their registry — the pyramid\u2019s middle rung is also its manager. One line in an answer, but the line explains why a state\u2019s judicial life truly runs through its High Court.' },
    { kind: 'heading', text: 'The People\u2019s Door: Public Interest Litigation' },
    { kind: 'para', text: 'For most of legal history, only the injured person could knock on the court\u2019s door. India loosened that in the 1980s. **S.P. Gupta (1981)** relaxed the standing rule: a public-spirited person may move the court for another who cannot. **Hussainara Khatoon (1979)** showed the power: a letter about undertrial prisoners languishing past their sentences opened nationwide hearings and freed thousands. The **PIL** doorway was built — litigation in the public interest, where the court treats a letter, even a newspaper clipping, as a petition. Article 39A (the 42nd Amendment\u2019s legal-aid directive) funds the idea, and the Legal Services Authorities Act, 1987 gives it a parallel settlement bench: the Lok Adalats, where disputes end in compromise, and the result binds like a decree.' },
    { kind: 'figure', caption: 'The PIL doorway: who may knock, the relaxation of standing, and its two witnesses — with the Article 39A floor beneath.', svg: pol7DPilSvg() },
    { kind: 'para', text: 'Walk one real route to make the doors muscular. A factory pollutes a river that feeds a village. Step one: the villagers, or any public-spirited citizen on their behalf, may knock through the PIL doorway — a letter will do. Step two: the High Court\u2019s wider writ door (Article 226) takes the case, because the right invoked (a healthy environment, read inside Article 21) is a fundamental right, and 226\u2019s width covers it. Step three: if the question outgrows the state — an inter-state river, a Union law\u2019s validity — the matter climbs the appellate doors, and Article 136\u2019s special leave takes any substantial question the Court grants. Step four: if the judgment needs re-reading after a later statute, Article 137\u2019s review door opens. One village\u2019s grievance, four doors in sequence — the ladder is not decoration; it is the route.' },
    { kind: 'callout', tone: 'insight', title: 'Why an advisory door exists at all', text: 'Courts decide cases; why would the President ever ask for an opinion? Because some questions are too heavy to wait for a dispute. A treaty\u2019s meaning, a boundary\u2019s effect, a law\u2019s validity before a storm breaks — Article 143 lets the republic ask early. The Court MAY refuse — and has, sparingly. The answer is advice, not a binding judgment; but in practice the republic follows it. A referee consulted before the game, not only during it — that is the advisory door\u2019s quiet design.' },
    { kind: 'para', text: 'The tribunals\u2019 side rooms deserve their fuller map, because exams walk it clause by clause. Article 323A is narrow: ONLY Parliament may create administrative tribunals, and ONLY for service matters — recruitment and conditions of service in public employment. Article 323B is wide: Parliament AND the state legislatures may create tribunals for a named shelf of subjects — land reforms, tax, industrial relations, elections, food, and the like. The differences repeat as exam pairs: one article, one legislature, one subject-family (323A); several legislatures, a shelf of subjects (323B). The CAT is 323A\u2019s child (the 1985 Act); the tax and consumer panels are 323B\u2019s children. And the guard-rail rides above both: Chandra Kumar (1997) kept judicial review alive over every room, because review belongs to the basic structure.' },
    { kind: 'heading', text: 'The Separation Reading' },
    { kind: 'para', text: 'The referee\u2019s independence needs walls. Article 50 — a directive principle — tells the state to separate the judiciary from the executive in the public services, so the same officer never prosecutes and judges. Ram Jawaya Kapur (1955) drew the executive\u2019s wall: the government may not trespass the legislature\u2019s function, and the courts policed the line. The judges\u2019 own walls are the heavy ones: fixed salaries charged on the Consolidated Fund, removal only by the special majority of Article 124(4), and conduct that cannot be questioned in Parliament outside the impeachment frame. Independence is not a mood; it is a set of walls, each with its article.' },
    { kind: 'para', text: 'And the review chain itself, in one line with the pointer: Shankari Prasad (1951) let amendments escape Part III review; Golak Nath (1967) reversed that; Kesavananda Bharati (1973) planted the basic structure; Minerva Mills (1980) protected the balance itself. Lesson 6.3 tells that story whole. Here the line matters for one reason: it shows the referee\u2019s rulebook authority growing over twenty-nine years — from reading the text to guarding the text\u2019s own identity.' },
    { kind: 'figure', caption: 'The four review stations 1951, 1967, 1973, 1980, with the pointer to lesson 6.3 for the full story.', svg: pol7DReviewSvg() },
    { kind: 'example', title: 'Route three fact-patterns to their doors', steps: [
      'Sol. — Three disputes, three doors. Pattern one: Karnataka and Telangana quarrel over river water and file against each other.',
      'Now, — pattern one is centre-versus-state in substance: two governments disputing — the ORIGINAL door, Article 131, and its tribunals under Article 262 beside it.',
      'Then, — pattern two: a citizen\u2019s right to move freely is violated by a state order — a fundamental right, so the WRIT door: Article 32 to the Supreme Court, or the wider Article 226 at the High Court.',
      'So, — pattern three: a civil appeal fails in the High Court and the party seeks the top court\u2019s leave without a named constitutional ground — the appellate door, by the special leave petition of Article 136.',
      'Hence, — 131 for government-vs-government, 32/226 for rights, 136 for the widest climb — three patterns, three doors.',
    ], answer: 'river dispute: 131 (with the 262 tribunals); rights violation: 32 or 226; appeal without ground: 136 SLP', figures: [{ caption: 'The three fact-patterns routed on the ladder: government disputes to 131, rights to 32/226, appeals to 136.', svg: pol7DLadderSvg() }] },
    { kind: 'table', caption: 'The jurisdiction ladder in one view: each door, its article, what walks through it, and the case or fact that pins it.', head: ['Door', 'Article', 'Who walks through', 'Pinned by'], rows: [
      ['Original', '131', 'centre vs state disputes', 'one government suing another starts at the top'],
      ['Writ', '32', 'fundamental-rights violations', 'Ambedkar: the heart and soul (lesson 6.2\u2019s five writs)'],
      ['Appellate', '132-136', 'appeals from the High Courts', '136 the special leave petition — the widest gate'],
      ['Advisory', '143', 'the President\u2019s references', 'the Court MAY answer — advice, not a judgment'],
      ['Review', '137', 'the Court re-reading itself', 'plus the curative attic, Rupa Ashok Hurra (2002)'],
    ] },
    { kind: 'para', text: 'One more machine inside the top court deserves a paragraph: the escalation ladder among benches. When a two-judge bench meets a holding of a larger bench it must follow it; when two benches of equal size disagree, the matter is placed before a larger bench — three becomes five, five becomes nine. That is how Kesavananda grew to thirteen judges: the question was too big for the table it reached. The ladder is the system\u2019s own humility — no small table may overturn a big one, and no disagreement dies unresolved. In one line: disagreements grow upward until a big enough table settles them.' },
    { kind: 'heading', text: 'Inside the Court: Benches, the Roster and the Registry' },
    { kind: 'para', text: 'Thirty-four judges cannot sit as one body — the country\u2019s docket would drown them all. So the Court works in panels called benches. A bench of TWO or THREE judges hears most everyday matters. A bench of FIVE judges — called a Constitution Bench — hears the big questions: the meaning of a constitutional clause, the validity of an amendment, anything Article 145(3) says must go to five. Larger benches still — nine, eleven, thirteen — sit for the rarest questions; Kesavananda was heard by thirteen. The chief justice assigns matters by the ROSTER — a public list of which bench hears which kind of case — and the registry screens every filing before it reaches a bench. The pyramid inside the pyramid: benches, roster, registry, three words that explain how thirty-four judges hear lakhs of cases a year.' },
    { kind: 'para', text: 'Two words ride every bench decision. Binding precedent: a larger bench\u2019s holding binds smaller ones, so the thirteen-judge answer stands over the three-judge draft until a bench at least as large revisits it. And the curative-attic discipline you already met: even after review and curative petitions, the door closes — finality is itself a value, or no dispute would ever end. The design tension of the whole court system is exactly this pair: openness to correction, closure to endlessness. Every procedural rule you met today — leave, admission, review limits, the attic\u2019s rarity — walks that line.' },
    { kind: 'para', text: 'Now widen the lens to the whole system\u2019s load. Beneath the top court sit the 25 High Courts, their district courts, and the tribunals\u2019 side rooms. Pendency — the mountain of undecided cases — is the system\u2019s standing exam question: tens of lakhs of cases wait across the country, and the vacancy seats in the benches make it worse. The answers discussed in public life — more judges, more tribunals, faster procedures, the Lok Adalat settlement benches — all touch this lesson\u2019s machinery somewhere. When a Mains paper asks \u201cjudicial reforms\u201d, it is asking you to walk today\u2019s ladder again and say where each rung could widen.' },
    { kind: 'callout', tone: 'insight', title: 'The pyramid in five-year-old words', text: 'The Supreme Court is the school\u2019s head referee — chosen carefully, thirty-four of them, each reading the same rulebook. Most days the referees sit in small tables of two or three; when the question is really big about the rulebook itself, five or more sit together. Under them, the section referees (the High Courts) handle the whole school\u2019s daily games, with doors even wider than the head referees\u2019. The side rooms (tribunals) handle one sport each, but any player can still walk to a referee afterwards. And anyone the rules forget — the child who cannot speak for himself — may send a letter (PIL) that the referees will read. That is the whole system a five-year-old can hold.' },
    { kind: 'heading', text: 'The Independence Walls, Itemised' },
    { kind: 'para', text: 'Count the walls once, item by item, because the Mains answer is a checklist. Wall one — appointment: the collegium route, insulated from the executive\u2019s hand since 1993 and defended against the NJAC in 2015. Wall two — tenure: a judge holds office until 65 (Supreme Court) or 62 (High Court) and cannot be moved about at the government\u2019s pleasure; transfer of a High Court judge needs the collegium\u2019s say, not a ministry\u2019s note. Wall three — salary: charged on the Consolidated Fund, so the purse cannot squeeze the bench. Wall four — removal: only proved misbehaviour or incapacity, only by the special majority of Article 124(4), never yet used in seven decades. Wall five — conduct protection: no discussion in a state legislature of a judge\u2019s conduct (Article 211), and in Parliament only within the impeachment frame (Article 121). Five walls, five articles, one purpose: the referee must be free to blow the whistle on the strongest player.' },
    { kind: 'para', text: 'And one honest footnote the examiners reward: independence is not isolation. The collegium debate, the tribunals\u2019 supervision, the pendency pressure, and the PIL\u2019s own overreach criticism all show a living system being argued about in the open. A referee the republic can discuss — but not direct — is the design\u2019s sweet spot. Hold both halves: the walls are real, and the arguments about them are part of the design working, not failing.' },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A Mains skeleton for the GS2 line \u201cStructure, organization and functioning of the Judiciary\u201d. Open with the referee\u2019s job: review against the Constitution, one line. Then the bench: 1 + 33 = 34, the qualifications, the 65/62 retirements, the never-used removal. Then the appointment story: collegium born 1993, sized 1998, the NJAC struck 16 October 2015 by 4:1. Then the five doors with their articles and the curative attic. Then the High Courts\u2019 wider door (226) and the tribunals with Chandra Kumar\u2019s guard-rail. Close on the PIL doorway and the walls of independence. Ten marks live in that walk.' },
    { kind: 'callout', tone: 'exam', title: 'The repeat questions, in one box', text: 'Prelims asks: the bench count 34 and its 2019 amendment; the collegium\u2019s two cases and the NJAC strike-down (date and margin); Article 136\u2019s special leave petition; the advisory door\u2019s article and its \u201cmay\u201d; the 25th High Court (Amaravati, 1 January 2019); Chandra Kumar 1997; the two PIL witnesses (1981 and 1979). Mains asks the appointment debate and the tribunals\u2019 constitutional plumbing. Every answer carries its article or its year — this lesson\u2019s numbers are the answer.' },
    { kind: 'para', text: 'The comparative glance, one line deep. Many constitutions let their legislatures name judges; the United States Senate confirms the President\u2019s nominees in open hearings. India\u2019s design chose the opposite wall: judges recommend judges, and the government gets one look. Neither wall is perfect — the American route politicises confirmation; the collegium route trades transparency for independence. The exam answer is the DESIGN, not a verdict: Article 124\u2019s original text said consultation; 1993 gave it primacy; 2015 defended it. Say the three beats and you have answered the comparative question too.' },
    { kind: 'para', text: 'And the humble arithmetic of access, because reforms are measured in it. One Article 32 writ or one Article 136 petition costs the state its arguments; thousands arrive every month. The system\u2019s answer has been tiers: the SLP\u2019s discretionary filter (the Court refuses most), the PIL\u2019s public-interest filter (the door opens for causes, not for personal quarrels), the Lok Adalat\u2019s settlement filter (disputes end before they climb), and the tribunals\u2019 expertise filter (technical matters decided in side rooms). Four filters between a quarrel and the Constitution\u2019s highest bench — and every filter exists so that what reaches the top is what the top alone can decide.' },
    { kind: 'para', text: 'The closing habit, as always in this book: name the machine, then trust the count. The bench is 34. The doors are five, with one attic. The High Courts are 25, with the wider door. The tribunals are two articles with one guard-rail. The people\u2019s door is one relaxation with two witnesses. The walls are five, each with its article. Nine numbers, one pyramid — and every one of them is an exam answer you can now derive, not just recite.' },
    { kind: 'quiz', title: 'Quiz: the referee in five questions', items: [
      { q: 'The current sanctioned strength of the Supreme Court of India is:', options: ['1 + 30 = 31 judges', '1 + 32 = 33 judges', '1 + 34 = 35 judges', '1 + 33 = 34 judges', '1 + 7 = 8 judges'], answer: 3, explain: 'The 2019 amendment fixed the bench at one Chief Justice plus 33 others — 34. The 8-judge figure was the ORIGINAL 1950 bench; the rest are distractors one step off the real count.' },
      { q: 'The special leave petition, the widest appellate gate, sits in:', options: ['Article 132', 'Article 133', 'Article 134', 'Article 136', 'Article 137'], answer: 3, explain: 'Article 136 lets the Court grant special leave to appeal from any court or tribunal — the widest appellate door. 132, 133 and 134 are the named constitutional, civil and criminal appeal routes; 137 is the review door.' },
      { q: 'The NJAC amendment and Act were struck down on:', options: ['9 November 1993', '16 October 2015', '31 July 1998', '1 January 2019', '10 July 2013'], answer: 1, explain: 'The 99th Amendment and the NJAC Act fell on 16 October 2015, four judges to one. 1993 and 1998 are the collegium\u2019s birth and sizing dates; 1 January 2019 is Amaravati High Court\u2019s opening; 10 July 2013 is Lily Thomas.' },
      { q: 'The High Court\u2019s writ door under Article 226 differs from Article 32 because it opens:', options: ['only for fundamental rights, like Article 32', 'only against the Union government', 'only in revenue matters', 'only when the Supreme Court certifies the case', 'for fundamental rights AND any other legal right'], answer: 4, explain: 'Article 226 is the WIDER door — writs for fundamental rights and for any other purpose. Article 32 opens only for fundamental rights but sits higher in the pyramid. The width-versus-height pair is the exam\u2019s favourite swap.' },
      { q: 'The advisory jurisdiction of the Supreme Court means:', options: ['the President may refer a question of law or public importance and the Court MAY answer it', 'the Court must answer any question Parliament puts', 'the Court may advise the states on their bills', 'the Attorney General must advise the Court', 'the Court advises the Election Commission during polls'], answer: 0, explain: 'Article 143: the President MAY refer, the Court MAY answer — advice, not a judgment, and the Court has refused sparingly. No clause compels the Court, no state-advice channel exists, and the AG advises the government, not the Court.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the judiciary and judicial review', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two constitutional courts that can issue writs, with their articles.', solution: [
          'Sol. — Take the pyramid\u2019s two writ doors.',
          'Now, — the Supreme Court: Article 32.',
          'Then, — the High Courts: Article 226.',
          'Hence, — Article 32 at the top; Article 226 in the middle.',
        ], answer: 'Article 32 (Supreme Court) and Article 226 (High Courts)' },
        { q: 'How many High Courts exist today, and which is the newest?', solution: [
          'Sol. — Count the middle of the pyramid.',
          'Now, — 25 High Courts today.',
          'Then, — the newest: Amaravati, for Andhra Pradesh, opened 1 January 2019.',
          'Hence, — 25 High Courts; Amaravati the 25th (1 January 2019).',
        ], answer: '25; Amaravati (1 January 2019)' },
      ] },
      { level: 'L2', questions: [
        { q: 'Give the Supreme Court\u2019s bench arithmetic and the act that set it.', solution: [
          'Sol. — Walk the bench count.',
          'Now, — one Chief Justice plus 33 other judges.',
          'Then, — 1 + 33 = 34.',
          'So, — the 2019 amendment to the Supreme Court (Number of Judges) Act fixed it.',
          'Hence, — 34 judges, by the 2019 amendment.',
        ], answer: '1 + 33 = 34, set by the 2019 amendment' },
        { q: 'Match each case to its year: the collegium\u2019s birth, its sizing, the NJAC strike.', solution: [
          'Sol. — Take the three milestones in order.',
          'Now, — the Second Judges Case, 1993: the collegium born.',
          'Then, — the Third Judges Case, 1998: sized at CJI + 4.',
          'So, — the NJAC strike-down, 16 October 2015: the replacement buried, 4:1.',
          'Hence, — 1993 born, 1998 sized, 2015 buried.',
        ], answer: 'Second (1993) born; Third (1998) sized; NJAC struck 16 October 2015' },
        { q: 'State the two qualifications routes most judges take, with the year counts.', solution: [
          'Sol. — Read Article 124\u2019s two common gates.',
          'Now, — five years as a High Court JUDGE.',
          'Then, — ten years as a High Court ADVOCATE.',
          'So, — the third gate (distinguished jurist) is the rare exception.',
          'Hence, — 5 years on the bench or 10 years at the bar.',
        ], answer: '5 years as a High Court judge, or 10 years as a High Court advocate' },
      ] },
      { level: 'L3', questions: [
        { q: 'A service dispute between a government employee and a department goes to a tribunal. Name the articles that make the tribunal possible and the case that keeps review alive above it.', solution: [
          'Sol. — Find the tribunal\u2019s plumbing.',
          'Now, — Article 323A lets Parliament create administrative tribunals; the CAT came from the 1985 Act.',
          'Then, — the guard-rail: L. Chandra Kumar (1997).',
          'So, — judicial review survives above the tribunal — the High Courts and the Supreme Court keep supervisory say.',
          'Hence, — 323A (and 323B) build it; Chandra Kumar 1997 keeps review above it.',
        ], answer: 'Articles 323A/323B build the tribunals; L. Chandra Kumar (1997) keeps judicial review alive above them' },
        { q: 'Two states fight over a boundary\u2019s river arrangement. Which door opens, and which parallel machinery might also run?', solution: [
          'Sol. — Identify the parties first.',
          'Now, — state versus state: an inter-governmental dispute.',
          'Then, — the ORIGINAL jurisdiction: Article 131.',
          'So, — and for RIVER waters specifically, Article 262\u2019s tribunal machinery runs parallel.',
          'Hence, — Article 131 at the Court; the Article 262 tribunal beside it.',
        ], answer: 'Article 131 (original jurisdiction); the Article 262 water-disputes tribunal may run in parallel' },
        { q: 'The President wants the Court\u2019s view on a treaty question before any dispute exists. Can the Court be made to answer?', solution: [
          'Sol. — Find the early-consultation door.',
          'Now, — Article 143: the President MAY refer a question of law or public importance.',
          'Then, — the Court MAY answer — it is not compelled.',
          'So, — a refusal is lawful; an answer is advisory, not a binding judgment.',
          'Hence, — the advisory door: referral possible, answer optional.',
        ], answer: 'the President may refer under Article 143; the Court may answer — advice, not compulsion' },
      ] },
      { level: 'L4', questions: [
        { q: 'A party\u2019s civil appeal has failed in the High Court and no constitutional ground is pleaded. Can the Supreme Court still hear it? Name the gate and its width.', solution: [
          'Sol. — Look for the residual gate.',
          'Now, — Articles 132 to 134 need named grounds (constitutional, civil, criminal).',
          'Then, — Article 136: the special leave petition — the Court MAY grant leave in any case the Court deems fit.',
          'So, — no named ground needed; discretion alone, and the gate is the widest.',
          'Hence, — yes: by special leave under Article 136.',
        ], answer: 'yes — the Article 136 special leave petition, the widest appellate gate' },
        { q: 'A citizen\u2019s contractual claim against a state firm (not a fundamental right) is refused. Which writ door opens for the claim, and why not the other?', solution: [
          'Sol. — Test both doors for width.',
          'Now, — the claim is an ordinary legal right, not a fundamental right.',
          'Then, — Article 32 opens ONLY for fundamental rights — closed here.',
          'So, — Article 226 opens for any legal right — the High Court door.',
          'Hence, — the High Court under Article 226; Article 32 is the wrong width for this claim.',
        ], answer: 'the High Court\u2019s Article 226 door — Article 32 opens for fundamental rights only' },
        { q: 'Derive the retirement pair and the bench count as one arithmetic line.', solution: [
          'Sol. — Take the three numbers together.',
          'Now, — bench: 1 + 33 = 34 at the top court.',
          'Then, — retirements: 65 at the Supreme Court, 62 in the High Courts.',
          'So, — the gap between the two retirements is 3 years, and the bench\u2019s arithmetic is a simple sum.',
          'Hence, — 34 judges; retire 65 (SC) and 62 (HC) — three years apart.',
        ], answer: '1 + 33 = 34; retire at 65 (SC) and 62 (HC) — a 3-year gap' },
      ] },
      { level: 'L5', questions: [
        { q: 'After a review petition fails, a party seeks a further hearing. Name the attic, its case, and the chamber in which it is heard.', solution: [
          'Sol. — Climb above the review door.',
          'Now, — the attic: the curative petition.',
          'Then, — its case: Rupa Ashok Hurra (2002).',
          'So, — heard in CHAMBER by a small bench, only where review failed and a grave error remains.',
          'Hence, — the curative petition, Rupa Ashok Hurra 2002, in chamber.', 
        ], answer: 'the curative petition (Rupa Ashok Hurra, 2002), heard in chamber after review fails', figures: [{ caption: 'The ladder with the curative attic above door five: review 137, then the 2002 chamber rehearing.', svg: pol7DLadderSvg() }] },
        { q: 'Defend or attack: \u201cThe collegium lets judges appoint judges — a closed shop.\u201d One paragraph, using the 1993/1998/2015 record and Chandra Kumar\u2019s principle.', solution: [
          'Sol. — State the charge, then test it against the record.',
          'Now, — the charge: no outsider sits in the appointment room, so the bench is self-replicating.',
          'Then, — the defence: 1993 and 1998 built and sized the system to keep the executive\u2019s hand off appointments; 2015\u2019s 4:1 NJAC strike showed the Court will defend that wall even against a unanimous Parliament.',
          'So, — the attack line: the wall exists to guard independence, the very value Article 50 and Ram Jawaya Kapur protect.',
          'Then, — the honest cost: transparency and accountability concerns are real — which is why the debate returns every few years.',
          'Hence, — the closed shop charge confuses the design\u2019s purpose (independence) with its cost (opacity); the record 1993-1998-2015 supports the design.', 
        ], answer: 'the collegium\u2019s wall guards judicial independence (1993, 1998, NJAC struck 2015); the honest cost is transparency, not constitutional defect', figures: [{ caption: 'The appointment flow with the three milestones that define the debate: born 1993, sized 1998, defended 2015.', svg: pol7DCollegiumSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Design the constitutional plumbing for a new national tax tribunal: articles, guard-rail, and the review path above it. Walk every joint.', solution: [
          'Sol. — Build from the tribunals\u2019 text.',
          'Now, — a tax tribunal is subject-matter legislation, so it sits under Article 323B (legislatures may create tribunals for tax and other matters), not 323A (service matters).',
          'Then, — the parent Act fixes qualifications, procedure and the appeal\u2019s shape.',
          'So, — the guard-rail: L. Chandra Kumar (1997) — the tribunal\u2019s decisions remain reviewable; review is basic structure.',
          'Then, — the review path above: writs and supervision at the High Court (Article 226), and appeals/SLP to the Supreme Court (Article 136).',
          'So, — the plumbing: 323B statute -> expert bench -> 226 supervision -> 136 climb.',
          'Hence, — a new tribunal is lawful plumbing, provided the Chandra Kumar review path stays open.', 
        ], answer: 'Article 323B legislation; qualifications and procedure by Act; Article 226 supervision above; Article 136 climb to the top — Chandra Kumar\u2019s review path is the guard-rail', figures: [{ caption: 'The tribunal\u2019s plumbing: the 323B statute, the expert bench, the 226 supervision, and the 136 climb — with Chandra Kumar at every joint.', svg: pol7DPilSvg() }] },
        { q: 'Synthesis with a figure: place S.P. Gupta, Hussainara Khatoon, Article 39A and the Lok Adalats on one map of the people\u2019s door, and defend each placement in one line.', solution: [
          'Sol. — Build the map before the defence.',
          'Now, — Hussainara Khatoon (1979) is the WITNESS: the undertrial letters that showed the door was needed.',
          'Then, — S.P. Gupta (1981) is the ARCHITECT: the standing rule relaxed so a citizen may knock for another.',
          'So, — Article 39A is the FLOOR: the 42nd Amendment\u2019s legal-aid directive that funds access.',
          'Then, — the Lok Adalats (1987 Act) are the SIDE BENCH: settlement outside the adversarial door, binding like a decree.',
          'So, — witness 1979, architect 1981, floor 39A, side bench 1987 — the people\u2019s door in four placements.',
          'Hence, — each placement defended: the door\u2019s story is a need, a rule change, a floor, and a parallel path.', 
        ], answer: 'Hussainara Khatoon the witness (1979); S.P. Gupta the architect (1981); Article 39A the floor; the Lok Adalats (1987) the side bench', figures: [{ caption: 'The people\u2019s door: the 1979 witness, the 1981 architect, the Article 39A floor, and the 1987 Lok Adalat side bench.', svg: pol7DPilSvg() }] },
      ] },
    ] },
  ],
}

export const lessonPol705: Lesson = {
  id: 'pol-bodies-census-rpa',
  number: '7.5',
  title: 'The Bodies\u2019 Census and the RPA',
  concepts: [
    'constitutional vs statutory vs executive bodies',
    'the ECI and the 2023 appointment act',
    'the RPA 1950 and 1951',
    'Section 8 and Lily Thomas 2013',
    'the CAG audit loop',
    'the commissions shelf 338, 338A, 338B',
    'NOTA and the model code of conduct',
  ],
  objectives: [
    'you can sort any body into its drawer with the sorter question',
    'you can walk the ECI appointment timeline 1991 to 2023',
    'you can compute a Section 8 disqualification window',
    'you can name each commission with its article and amendment',
    'you can draw the CAG audit loop closed',
    'you can place NOTA, MCC and the delimitation freeze in the ECI toolkit',
  ],
  prerequisites: ['pol-judiciary-judicial-review'],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [
    { kind: 'para', text: 'A school runs on helpers. The accountant counts the fees. The invigilator keeps the test fair. The office clerk keeps the records. Nobody would let one person do all three jobs, and nobody would let any helper write their own job description. A republic needs the same helpers — and the same rule: each helper\u2019s job, term and boss must be fixed in writing BEFORE the helper starts. This lesson counts the republic\u2019s helpers and reads their job descriptions.' },
    { kind: 'heading', text: 'The Three Drawers' },
    { kind: 'para', text: 'Every public body answers one sorter question: which instrument created it? If an ARTICLE of the Constitution created it, the body is **constitutional** — it was born with the republic itself, and only amendment can remake it. If an ACT of Parliament created it, the body is **statutory** — born from a law, remakable by law. If a government RESOLUTION created it, the body is **executive** — born from a decision, changeable by decision. Three drawers, one question, and every body in this lesson slides into exactly one.' },
    { kind: 'figure', caption: 'The three drawers with their defining questions and example bodies — constitutional by article, statutory by act, executive by resolution.', svg: pol7EDrawersSvg() },
    { kind: 'terms', items: [
      { term: 'Constitutional body', def: 'A public body created directly by a Constitution article — armoured by amendment-level protection (CAG, ECI, UPSC, AG, the 338 commissions).' },
      { term: 'Statutory body', def: 'A public body created by an Act of Parliament — remakable by ordinary law (SEBI, TRAI, CIC, NHRC, Lokpal, NGT).' },
      { term: 'Executive body', def: 'A public body created by a government resolution — instant, flexible, and dissolvable by the same hand (NITI Aayog, the CBI, the early CVC and SEBI).' },
      { term: 'Model Code of Conduct', def: 'The ECI\u2019s conduct rulebook for parties and governments once polls are announced — 1960\u2019s Kerala start, nationwide since 1991.' },
      { term: 'NOTA', def: 'None of the above — the ballot\u2019s public frown, seated by PUCL (27 September 2013); it counts but changes no result.' },
      { term: 'VVPAT', def: 'The voter-verified paper audit trail — a printed slip beside the electronic vote, universal since 2019.' },
    ] },
    { kind: 'formula', name: 'The Section 8 ruler', latex: `\\text{sentence} \\geq 2\\ \\text{years} \\Rightarrow \\text{bar from conviction} + 6\\ \\text{years post-release}`, note: 'RPA 1951, Section 8 as Lily Thomas (10 July 2013) left it — no shelter for sitting members' },
    { kind: 'formula', name: 'The service-tenure pair', latex: `6\\ \\text{years or } 65\\ \\text{years of age}`, note: 'the shared tenure of the CAG, UPSC members and the election commissioners — the census\u2019s common clock' },
    { kind: 'callout', tone: 'definition', title: 'Constitutional body', text: 'A constitutional body is a public body created directly by a provision of the Constitution, so its existence, membership and removal carry the Constitution\u2019s own protection and only a constitutional amendment can change its frame. In five-year-old words: a constitutional body\u2019s job description is written in the family rulebook itself — no ordinary hand can rewrite it. Statutory bodies live one drawer down (an act), executive bodies two drawers down (a resolution).' },
    { kind: 'para', text: 'Why do drawers matter? Because protection is the point. A constitutional body\u2019s term, salary and removal route are armoured; a statutory body\u2019s can be re-written by a simple majority; an executive body\u2019s can be dissolved by a cabinet note. When an exam asks \u201cwhich body can Parliament restructure by ordinary law?\u201d, it is asking for the drawer. The sorter question is the answer machine.' },
    { kind: 'para', text: 'Why does the fair test matter so much? Because every other helper\u2019s boss is chosen BY it. The ECI runs the elections that pick the parliament that makes the acts that create the statutory bodies. Fairness at the fair test flows downstream to every drawer: a tilted election tilts the parliament, tilts the acts, tilts the regulators. That is why the Constitution armours the ECI\u2019s referee more heavily than any regulator\u2019s, and why the selection-committee debate of 2023 is not a technicality — the referee\u2019s own referees decide the shape of every drawer below. Hold that chain once and the whole census reads as one connected machine, not fifty separate offices.' },
    { kind: 'heading', text: 'The Fair-Test Helper: The Election Commission' },
    { kind: 'para', text: 'Article 324 creates the supervisor of the republic\u2019s biggest test: the **Election Commission of India**, with superintendence, direction and control of elections (324(1)) — every parliamentary and state assembly election, and the offices of President and Vice-President. Since 1 October 1993 the Commission has been a three-member body: the Chief Election Commissioner and two Election Commissioners. Before that date it had run single-member (with one famous two-month exception). The 1991 Act had fixed the commissioners\u2019 pay at a Supreme Court judge\u2019s level and left appointments to the executive.' },
    { kind: 'para', text: 'The appointment story has four stations, and the last one is the exam\u2019s favourite. Station one: the 1991 Act — pay as a judge, appointment by executive choice. Station two: 1 October 1993 — the three-member Commission takes its modern shape. Station three: **Anoop Baranwal (1 March 2023)** — the Supreme Court, weighing a 2015 petition about executive-only selection, orders an interim committee: the Prime Minister, the Chief Justice of India and the Leader of the Opposition, to serve until Parliament makes a law. Station four: the law arrived — the **CEC and Other Election Commissioners Act, 2023**, gazetted 28 December 2023: the selection committee sits as the Prime Minister (chair), the Leader of the Opposition in the Lok Sabha, and one Union Cabinet Minister nominated by the Prime Minister; a search committee under the Cabinet Secretary suggests five names; the term is six years or age 65, whichever first, with no re-appointment; pay moves to Cabinet-Secretary level; the CEC is removable like a Supreme Court judge, and the other commissioners only on the CEC\u2019s recommendation.' },
    { kind: 'figure', caption: 'The four-station appointment timeline — 1991, 1 October 1993, March 2023, December 2023 — with the CJI-to-Minister swap highlighted.', svg: pol7EEciSvg() },
    { kind: 'callout', tone: 'warn', title: 'The swap that exams test', text: 'March 2023\u2019s interim committee read: PM + CJI + LoP. December 2023\u2019s Act reads: PM + LoP + a Cabinet Minister. The Chief Justice left the chair; a government-nominated minister took the seat. Every question on the 2023 Act turns on that swap — and its honest gloss: critics said the government now holds a two-of-three majority in its own referees\u2019 selection; the Act\u2019s defenders said Parliament\u2019s power under Article 324(2) lets it legislate the procedure. Name the swap, name both readings, and the answer scores.' },
    { kind: 'heading', text: 'The ECI\u2019s Toolkit' },
    { kind: 'para', text: 'Four tools make the fair test work. Tool one — the **delimitation freeze**: the boundaries of constituencies were last redrawn by the 2002 Delimitation Commission, and the 84th Amendment (2001) froze readjustment until the FIRST census after 2026 — so seat shares do not chase population between states while family-planning progress is honoured. Tool two — the **Model Code of Conduct**: a conduct rulebook for parties and governments once elections are announced, first used in 1960 for the Kerala assembly, and applied nationwide since 1991. It is the ECI\u2019s own code — no statute — yet governments obey it, because the ECI can defer or reschedule polls.' },
    { kind: 'para', text: 'Tool three — **NOTA**: none of the above, seated on the ballot by the Supreme Court\u2019s PUCL judgment of 27 September 2013; the vote counts but changes no result — it is the electorate\u2019s public frown. Tool four — **VVPAT**: the voter-verified paper audit trail, printed slip by slip beside the electronic vote, universal since 2019 after Supreme Court prodding — a receipt the voter can see, an audit trail the recount can hold. Freeze, code, frown, receipt: four tools, and each answers one fear — old maps, hot campaigns, wasted votes, silent machines.' },
    { kind: 'para', text: 'Two more RPA sections complete the conduct walk. Section 29A is the parties\u2019 door: every political party that wants the common symbol\u2019s benefits must REGISTER with the ECI, and the registration carries the Constitution\u2019s own loyalty rider — no party may secede from India or merely promise to. The Symbols Order of 1968 then runs the symbol registry: reserved symbols for recognised parties, free symbols for the rest, and the famous disputes when a party splits and two factions claim one arrow or one lamp. And Section 123 lists the corrupt practices — bribery, undue influence, appeals on religion — the ground on which an elected member\u2019s election petition can unseat the win itself. Register (29A), symbol (1968), corrupt practice (123): three doors of the RPA\u2019s conduct side, each with its own trap.' },
    { kind: 'heading', text: 'The Rulebook: The RPA Pair' },
    { kind: 'para', text: 'The Constitution names the machinery; two ordinary acts run it. The **Representation of the People Act, 1950** builds the voter side: allocation of seats, electoral rolls, the machinery of who votes where. The **Representation of the People Act, 1951** builds the conduct side: how elections are conducted, how disputes are decided, what counts as a corrupt practice, and — the part exams price — who is DISQUALIFIED from standing. Office of profit, the disqualifier that sits in the Constitution itself, lives in Articles 102(1)(a) and 191.' },
    { kind: 'para', text: 'Section 8 of the 1951 Act is the disqualification ruler. A person convicted of an offence with a sentence of TWO YEARS OR MORE is disqualified from the conviction day, and then for six MORE years after release. For smaller sentences, the bar runs six years from conviction. The old rule gave sitting legislators a shelter — Section 8(4) let them keep seats for three months while appealing. The Supreme Court struck that shelter in **Lily Thomas (10 July 2013)**: an MP or MLA convicted of a qualifying offence loses the seat AT ONCE. Two other sections complete the walk: Section 62(5) — a person in lawful custody (pre-trial detention aside) cannot vote; Section 126 — the 48-hour silence period before polls close, when no campaigning may run.' },
    { kind: 'figure', caption: 'The Section 8 ruler: conviction, the immediate disqualification, release, then six more years — with the Lily Thomas badge ending the sitting-member shelter.', svg: pol7EDisqualifySvg() },
    { kind: 'derivation', title: 'Deriving a Section 8 window on a toy case', statement: 'A candidate is convicted on 1 March 2026 with a 3-year sentence, released on 1 March 2029. Derive the disqualification window.', steps: [
      { label: 'The trigger', explanation: 'The sentence is 3 years — above the Section 8 threshold of 2 years, so the ruler runs.', formula: '3 \\geq 2' },
      { label: 'From conviction', explanation: 'Disqualification begins at once, on 1 March 2026 — no shelter for a candidate who is not a sitting member.', formula: '\\text{from } 2026' },
      { label: 'After release', explanation: 'The ruler adds six years from release: 1 March 2029 plus 6 years.', formula: '2029 + 6 = 2035' },
      { label: 'The window', explanation: 'Disqualified from 1 March 2026 to 1 March 2035 — the whole span the courts will hold against any nomination paper in that window.', formula: '2026 \\to 2035' },
    ], result: '2026 \\to 2035' },
    { kind: 'heading', text: 'The Counting and Recruiting Helpers' },
    { kind: 'para', text: 'Two constitutional helpers keep the republic\u2019s accounts and its appointments. The **CAG** — the Comptroller and Auditor General, Article 148 — audits every account of the Union and the states; six years or 65; the Duties, Powers and Conditions of Service Act, 1971, is its toolkit statute; its reports go to the President (Article 151), are tabled in Parliament, and then the Public Accounts Committee (lesson 7.3\u2019s 22-member committee, opposition-chaired) walks them line by line. The **UPSC** — Articles 315 to 323 — recruits the civil services; its members serve six years or 65. One body counts what was spent; the other picks who may spend it.' },
    { kind: 'para', text: 'The **Attorney General** is the republic\u2019s lawyer: appointed under Article 76, qualified like a Supreme Court judge, with the RIGHT to speak and take part in either house (Article 88) — but NO vote. The pair to remember: the AG speaks in Parliament without being a member, and votes nowhere. Below the AG, the Solicitor General and additional solicitors general carry the courtroom load — but they are NOT constitutional; the AG alone has the article.' },
    { kind: 'figure', caption: 'The audit loop closed: CAG audits, reports under Article 151, Parliament tables, the PAC examines — with the 1971 DPC Act as the toolkit.', svg: pol7EAuditLoopSvg() },
    { kind: 'para', text: 'The AG\u2019s odd seat deserves its second look. Article 76\u2019s lawyer is not a member of either house, yet Article 88 gives the right to SPEAK and take part in both. Why? Because the republic\u2019s hardest legal questions often break inside Parliament — a bill\u2019s constitutionality, a privilege dispute — and the house should hear the republic\u2019s chief lawyer while it argues. The safety valve is the missing right to VOTE: the lawyer informs the debate without becoming part of the majority. Speak, never vote — the AG\u2019s two-clause design, and a favourite prelims pair.' },
    { kind: 'callout', tone: 'insight', title: 'Why the CAG is called the auditor of democracy', text: 'Money enters the republic through Parliament\u2019s vote and leaves through ministries\u2019 hands. The CAG stands between the two: every rupee\u2019s journey is checked, reported and tabled. The CAG does not spend, does not collect, does not punish — it TELLS. The PAC reads the telling; Parliament owns the consequence. An auditor that only tells, whose telling no house can silence, is the design\u2019s quiet genius — and the reason the phrase auditor of democracy sticks.' },
    { kind: 'para', text: 'Before the shelf, one paragraph on how the helpers are protected while serving, because the pattern repeats. Almost every constitutional helper in this lesson carries the same service armour: a fixed term of six years or age 65 (the CAG, the UPSC\u2019s members, the election commissioners), removal only through a heavyweight route (the CEC like a Supreme Court judge; the CAG and the UPSC chairman like one too — by Parliament on proved misbehaviour), and salaries charged on the Consolidated Fund so the purse cannot squeeze the work. When a new commission is proposed anywhere in the papers, check its term, its removal route and its purse against this armour — three checks, and you know its drawer before anyone names it.' },
    { kind: 'heading', text: 'The Commissions Shelf' },
    { kind: 'para', text: 'Article 338 began as one commission for the Scheduled Castes and Scheduled Tribes. Two amendments split and added. The 89th Amendment (2003) split the office: NCSC stays in Article 338; the new **NCST** took Article 338A. The 102nd Amendment (2018) added **NCBC** — the backward classes commission — in Article 338B, and the 105th Amendment (2021) handed the identification of state backward classes back to the STATES after the 102nd had centralised it. Three commissions, three articles, three amendment years: 338, 338A (2003), 338B (2018), with 2021 restoring the states\u2019 lists. Beside them: the Special Officer for linguistic minorities (Article 350B) and the Official Language Commission (Article 344) — the language shelf.' },
    { kind: 'table', caption: 'The commissions shelf in one view: each commission, its article, its amendment year, and its one-line job.', head: ['Commission', 'Article', 'Constitutional moment', 'Job in one line'], rows: [
      ['NCSC', '338', 'the original text', 'safeguards for Scheduled Castes (and, since 2003\u2019s split, others the law names)'],
      ['NCST', '338A', '89th Amendment, 2003', 'safeguards for Scheduled Tribes'],
      ['NCBC', '338B', '102nd Amendment, 2018', 'safeguards for backward classes; the 105th (2021) restored the states\u2019 identification lists'],
      ['Special Officer (linguistic minorities)', '350B', 'the original text', 'investigating safeguards for language minorities'],
      ['Official Language Commission', '344', 'the original text', 'the language policy\u2019s review commission'],
    ] },
    { kind: 'para', text: 'The election machinery deserves one more walk-through before the toolkit, because exams love its census. Under the ECI sit the Chief Electoral Officers of the states (one per state, appointed by the Commission in consultation), the district election officers, the returning officers for every constituency, and the presiding officers for every polling station. The Commission also keeps the electoral rolls — the 1950 Act\u2019s side of the work — through an intensive revision cycle every year, and it enforces the RPA\u2019s conduct rules on polling day. One commission at the top, four layers beneath it, and every layer borrows staff from the ordinary administration: elections in India are run by the republic\u2019s regular officers wearing their ECI hats. That is why Article 324(1)\u2019s three verbs — superintendence, direction, control — are written so wide.' },
    { kind: 'heading', text: 'The Statutory and Executive Drawer' },
    { kind: 'para', text: 'The statutory drawer holds the regulators. **SEBI** — the securities market\u2019s referee — began as an executive body in 1988 and became statutory by the Act of 1992. **TRAI** — the telecom referee — came by the Act of 1997, with the TDSAT tribunal added in 2000 to hear its disputes. The **CIC** — the information referee — came with the Right to Information Act, 2005, in force 12 October 2005: every citizen\u2019s question about government paper, answered in thirty days. The **CVC** — the integrity referee — began in February 1964 on the Santhanam committee\u2019s advice as an executive body and became statutory by the CVC Act, 2003. The **NHRC** — the rights referee — arrived 12 October 1993 under the Protection of Human Rights Act, 1993. **Lokpal** — the anti-corruption referee at the Union level — took the Act of 2013, in force 16 January 2014, with its first chair P.C. Ghose in 2014.' },
    { kind: 'para', text: 'The quasi-judicial and executive footnotes complete the census. The **NGT** — the green referee — came by the Act of 2010, in force 18 October 2010, deciding environmental disputes with expertise and speed. The **CAT** — the service referee — came from the Act of 1985, set up 1 November 1985 (lesson 7.4 walked its Chandra Kumar guard-rail). The **CBI** is the census\u2019s favourite trap: its parent statute is the Delhi Special Police Establishment Act, 1946, but the CBI itself was CREATED by a government resolution of 1963 — an executive body on a statutory base. And **NITI Aayog** — 1 January 2015 — replaced the Planning Commission as a pure executive body: no article, no act, only a cabinet resolution, which is exactly why a later cabinet could reshape it.' },
    { kind: 'figure', caption: 'The census board: the constitutional shelf with articles and terms, the statutory shelf with acts and dates, and the executive footnote — NITI Aayog.', svg: pol7ECensusSvg() },
    { kind: 'example', title: 'Sort six bodies into their drawers in one pass', steps: [
      'Sol. — Six bodies, one sorter question each.',
      'Now, — the Finance Commission: born of Article 280 — constitutional drawer.',
      'Then, — SEBI: born of the Act of 1992 — statutory drawer (its 1988 seed was executive, the 1992 act is the frame).',
      'So, — the CBI: created by the 1963 resolution on the 1946 Act\u2019s base — executive drawer, the classic trap.',
      'Then, — the NHRC: born of the 1993 Act — statutory drawer.',
      'So, — the NCST: born of Article 338A (89th, 2003) — constitutional drawer.',
      'Then, — NITI Aayog: born of the 1 January 2015 resolution — executive drawer.',
      'Hence, — three constitutional, two statutory, one executive — sorted by one question each.',
    ], answer: 'FC constitutional; SEBI statutory; CBI executive; NHRC statutory; NCST constitutional; NITI executive' },
    { kind: 'para', text: 'The bodies also fail in known ways, and the failures are themselves syllabus. Overreach: a regulator reading powers into its act that the act never wrote — courts have pruned such readings. Vacancy: a constitutional body left short-handed so its full bench cannot act — the pendency question wearing a uniform. Delay: the Lokpal\u2019s own start took years after the Act, and every delayed appointment is a weaker referee. Capture: an executive body used against the very opposition it should serve — the CBI\u2019s federalism debates live here. Name the failure modes once — overreach, vacancy, delay, capture — and every news story about a body becomes an exam answer with a label.' },
    { kind: 'heading', text: 'The Delimitation Story, Told Whole' },
    { kind: 'para', text: 'Seat lines need to follow people, but seat lines also carry politics — redraw them carelessly and states lose voice. The republic has walked four delimitation laws (1952, 1962, 1972, 2002) and one constitutional brake. The first three commissions redrew lines after each census, and each round frightened the small states: fast-growing states gained seats, steady ones lost. So the 84th Amendment (2001) wrote a pause: the CURRENT boundaries — the 2002 Commission\u2019s lines — stay frozen until the FIRST census after 2026. Within states, the freeze is partial: constituencies INSIDE a state were readjusted to population, but the share of seats BETWEEN states was not touched. The design rhyme with lesson 7.3 is exact: the 1971 census freeze governs the President\u2019s college; the 2026-after freeze governs the parliamentary map. Two freezes, one family-planning logic — no state is punished for fewer babies.' },
    { kind: 'para', text: 'The freeze has an honest shadow, and exams ask it: between-states shares are now far from proportional — a fast-growing northern state is under-represented relative to a slower southern one — and the post-2026 readjustment will be one of the republic\u2019s heaviest federal negotiations. Hold the design and the shadow together: the freeze bought stability for two decades, and the bill arrives after the next census. That is the level of answer a Mains question wants — instrument, date, reason, shadow.' },
    { kind: 'heading', text: 'NOTA and the Ballot\u2019s Honest Line' },
    { kind: 'para', text: 'NOTA deserves its second paragraph, because its design is subtle. The PUCL judgment (27 September 2013) said the voter\u2019s secrecy and the voter\u2019s right to reject must both exist — so the button sits at the ballot\u2019s end. But the Court also left the first-past-the-post arithmetic untouched: NOTA votes are COUNTED and REPORTED, yet they never affect who wins. The winning candidate needs only the largest tally among the contesting candidates, not a majority including NOTA. States and parties have from time to time asked for more teeth — fresh elections when NOTA leads — and the ECI and the Court have kept the line where the judgment drew it: a frown, recorded publicly, that unseats no one. The exam pair: NOTA counts, but the arithmetic it does not touch.' },
    { kind: 'para', text: 'The drawers also read as a politics-vs-administration map, and the statutory drawer\u2019s regulators show why. A regulator\u2019s strength is independence WITH expertise: SEBI\u2019s members read markets, TRAI\u2019s read networks, the NGT\u2019s judges and scientists read pollution. Their weakness is the appointment tap: whoever picks the members picks the referee\u2019s temper. That is why every regulator\u2019s act writes the same three clauses — a selection committee, a fixed term, a removal route — and why the strongest Mains answers about regulators are always term-and-removal answers, not power answers. The pattern generalises: in this whole census, the durability of a body is written in its tenure clause more than in its powers clause.' },
    { kind: 'heading', text: 'The Accountability Reading' },
    { kind: 'para', text: 'Now set the three drawers side by side and read them as protection levels. A constitutional body answers to the amendment procedure — the hardest protection, and the slowest to change. A statutory body answers to Parliament\u2019s ordinary majority — the working protection: a regulator\u2019s frame can be tightened or loosened as markets move. An executive body answers to the cabinet of the day — the lightest protection, justified only where speed or confidentiality matter more than independence. Every independence debate in this chapter\u2019s bodies — the ECI\u2019s selection committee, the CBI\u2019s Director\u2019s selection, the Lokpal\u2019s delay, NITI\u2019s reshaping — is at bottom one question: which drawer does this body sit in, and should it move?' },
    { kind: 'para', text: 'The honest pattern across the census: bodies GROW upward through drawers. SEBI walked from executive (1988) to statutory (1992). The CVC walked from executive (1964) to statutory (2003). The election commissioners\u2019 selection walked from pure executive to a legislated committee (2023) — a step sideways in protection, whichever way one reads it. Growth through drawers is the republic\u2019s own habit: start fast, armour later. When a new body appears in the news, the first exam question is always the same — which drawer today, and which drawer should it reach?' },
    { kind: 'para', text: 'The closing habit, as every lesson in this chapter ends: the numbers, one line each. Three drawers, one sorter question. The ECI\u2019s four stations: 1991, 1 October 1993, 1 March 2023, 28 December 2023. The toolkit\u2019s four dates: 2002 freeze lines, the 84th\u2019s 2001, NOTA\u2019s 27 September 2013, VVPAT\u2019s 2019. The RPA pair: 1950 the rolls, 1951 the conduct. Section 8\u2019s arithmetic: two years, then six. Lily Thomas: 10 July 2013. The 338 family: 338, 338A (2003), 338B (2018), the 105th (2021). The audit loop: DPC 1971, Article 151, the PAC\u2019s 22. The tenure clock: 6-or-65. Sixteen numbers, one census — and every one of them is an answer you can now sort, walk and defend.' },
    { kind: 'heading', text: 'Where This Appears in Examinations' },
    { kind: 'para', text: 'A Mains skeleton for the GS2 lines on bodies and the RPA. Open with the three drawers and the sorter question. Then the ECI: 324(1), the 1993 three-member shape, the 2023 Act\u2019s committee and its honest gloss. Then the toolkit: the delimitation freeze, the MCC\u2019s 1960-1991 arc, NOTA 2013, VVPAT 2019. Then the RPA pair with the Section 8 arithmetic and Lily Thomas. Then the census: CAG and the loop, UPSC, the AG\u2019s speak-without-vote, the commissions\u2019 338 family, the regulators with their acts and dates, and the CBI-NITI executive traps. Close on the design line: every drawer is a different level of protection, and the exam question is always which level a body holds.' },
    { kind: 'callout', tone: 'exam', title: 'The repeat questions, in one box', text: 'Prelims asks the drawers (CBI by resolution, NITI by resolution, SEBI by act, ECI by article); the 2023 Act\u2019s committee and term (six years or 65, no re-appointment); NOTA\u2019s date (27 September 2013); the MCC\u2019s arc (1960 Kerala, pan-India 1991); the Section 8 arithmetic and Lily Thomas (10 July 2013); the 338 family\u2019s amendment years; the CAG\u2019s 6-or-65 and Article 151. Mains asks the ECI independence debate and the delimitation freeze\u2019s design. Every answer is a drawer plus a date.' },
    { kind: 'quiz', title: 'Quiz: the helpers in five questions', items: [
      { q: 'The Election Commission of India is created by:', options: ['Article 324', 'Article 280', 'Article 76', 'Article 148', 'Article 315'], answer: 0, explain: 'Article 324 is the ECI\u2019s article — with 324(1) carrying superintendence, direction and control. 280 is the Finance Commission, 76 the Attorney General, 148 the CAG, 315 the UPSC. The drawers begin with the article.' },
      { q: 'Under the CEC and Other Election Commissioners Act, 2023, the selection committee consists of:', options: ['the PM, the CJI and the LoP', 'the CJI, the LoP and a Cabinet Minister', 'the President, the PM and the CJI', 'the PM and two senior-most Election Commissioners', 'the PM, the LoP and a PM-nominated Union Cabinet Minister'], answer: 4, explain: 'The Act\u2019s committee: the Prime Minister chairs, the Leader of the Opposition sits, and one Union Cabinet Minister nominated by the PM completes it — the CJI of the March 2023 interim order did NOT survive into the Act. The other options mix the interim committee\u2019s members with invented panels.' },
      { q: 'Which provision did Lily Thomas (10 July 2013) strike down?', options: ['Section 126 of the RPA 1951', 'Section 62(5) of the RPA 1951', 'Section 8(4) of the RPA 1951', 'Article 102(1)(a) of the Constitution', 'Section 29A of the RPA 1951'], answer: 2, explain: 'Lily Thomas ended Section 8(4) — the three-month appeal shelter that let sitting MPs and MLAs keep seats after conviction. Section 62(5) (custody bars voting) and Section 126 (the 48-hour silence) stand; Article 102(1)(a) is the Constitution\u2019s own office-of-profit clause; 29A is party registration.' },
      { q: 'The Comptroller and Auditor General serves for:', options: ['five years, renewable once', 'six years or age 62, whichever earlier', 'six years or age 65, whichever earlier', 'until the President\u2019s pleasure', 'ten years or age 70'], answer: 2, explain: 'The CAG\u2019s term is six years or 65 — the same pair as UPSC members and election commissioners. The 62 figure belongs to High Court judges; pleasure-tenure belongs to ministers and governors, not the auditor.' },
      { q: 'NITI Aayog, created 1 January 2015, is best classified as:', options: ['a constitutional body under Article 280', 'a statutory body under the NITI Act, 2014', 'a quasi-judicial body', 'an executive body created by a government resolution', 'a constitutional body under Article 338B'], answer: 3, explain: 'NITI Aayog has no article and no act — a cabinet resolution created it as the Planning Commission\u2019s successor, which is precisely why a later resolution could reshape it. The distractors borrow real articles (280, 338B) that belong to other bodies.' },
    ] },
    { kind: 'exercises', title: 'Fifteen questions on the bodies and the RPA', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three drawers and the instrument that fills each.', solution: [
          'Sol. — The sorter question asks one thing: which instrument created the body?',
          'Now, — an article of the Constitution: the constitutional drawer.',
          'Then, — an act of Parliament: the statutory drawer.',
          'So, — a government resolution: the executive drawer.',
          'Hence, — article, act, resolution — the three drawers in order.',
        ], answer: 'constitutional (article), statutory (act), executive (resolution)' },
        { q: 'Since which date has the Election Commission been a three-member body?', solution: [
          'Sol. — Find the modern shape\u2019s date.',
          'Now, — the Commission ran single-member for decades after 1950.',
          'Then, — 1 October 1993: the three-member form (CEC + two ECs).',
          'Hence, — 1 October 1993.',
        ], answer: '1 October 1993' },
      ] },
      { level: 'L2', questions: [
        { q: 'Give the 2023 Act\u2019s term and pay provisions in one line each.', solution: [
          'Sol. — Take the Act\u2019s two service conditions.',
          'Now, — term: six years or age 65, whichever earlier, with no re-appointment.',
          'Then, — pay: at Cabinet Secretary level — down from the 1991 Act\u2019s Supreme Court judge level.',
          'Hence, — 6-or-65 no re-appointment; Cabinet Secretary pay.',
        ], answer: 'six years or 65 (no re-appointment); pay at Cabinet Secretary level' },
        { q: 'State the two houses of the RPA pair in one line each.', solution: [
          'Sol. — Split the pair by its side of the work.',
          'Now, — the 1950 Act: seats and electoral rolls — who votes where.',
          'Then, — the 1951 Act: conduct, disputes, corrupt practices, disqualifications — how the contest runs.',
          'Hence, — 1950 the voter side; 1951 the conduct side.',
        ], answer: 'RPA 1950 rolls and seats; RPA 1951 conduct, disputes and disqualifications' },
        { q: 'Who audits the CAG\u2019s reports after tabling, and how many sit there?', solution: [
          'Sol. — Follow the report after Article 151.',
          'Now, — tabled in Parliament, the report goes to the Public Accounts Committee.',
          'Then, — the PAC seats 22: 15 from the Lok Sabha, 7 from the Rajya Sabha.',
          'So, — an opposition member chairs it by convention (lesson 7.3).',
          'Hence, — the PAC, 22 members, opposition chair.',
        ], answer: 'the Public Accounts Committee — 22 members (15 + 7), opposition-chaired' },
      ] },
      { level: 'L3', questions: [
        { q: 'A candidate is convicted on 1 May 2027 with a 4-year sentence and released 1 May 2031. Compute the disqualification window.', solution: [
          'Sol. — Run the Section 8 ruler.',
          'Now, — 4 years is at least 2: the ruler runs.',
          'Then, — disqualified from 1 May 2027 (conviction day).',
          'So, — plus six years after release: 1 May 2031 + 6 = 1 May 2037.',
          'Hence, — disqualified 1 May 2027 to 1 May 2037.',
        ], answer: '1 May 2027 to 1 May 2037', figures: [{ caption: 'The ruler walked on this case: conviction 2027, release 2031, the bar running to 2037.', svg: pol7EDisqualifySvg() }] },
        { q: 'Match each commission to its article and amendment: NCSC, NCST, NCBC.', solution: [
          'Sol. — Take the 338 family one at a time.',
          'Now, — NCSC: Article 338, the original text.',
          'Then, — NCST: Article 338A, born by the 89th Amendment (2003).',
          'So, — NCBC: Article 338B, born by the 102nd (2018), with the 105th (2021) returning the state lists.',
          'Hence, — 338, 338A (2003), 338B (2018) — with 2021 the restoration.',
        ], answer: 'NCSC 338; NCST 338A (89th, 2003); NCBC 338B (102nd, 2018; 105th, 2021)' },
        { q: 'Why does the CBI sit in the executive drawer despite a parent act? Name both instruments.', solution: [
          'Sol. — Separate the base from the body.',
          'Now, — the base: the Delhi Special Police Establishment Act, 1946.',
          'Then, — the body: the CBI itself was created by a government RESOLUTION of 1963.',
          'So, — the instrument that created the CBI as we know it is a resolution — the executive drawer.',
          'Hence, — 1946 Act the base; 1963 resolution the body — executive.',
        ], answer: 'the 1946 DSPE Act is the base; the 1963 resolution created the CBI — executive' },
      ] },
      { level: 'L4', questions: [
        { q: 'A sitting MLA is convicted in a graft case with a 3-year sentence on 10 June 2026. Can the seat be kept pending appeal? Walk Lily Thomas.', solution: [
          'Sol. — Apply the post-2013 rule.',
          'Now, — before 10 July 2013, Section 8(4) gave sitting members a three-month appeal shelter.',
          'Then, — Lily Thomas struck the shelter: conviction ends the seat AT ONCE.',
          'So, — no shelter; the seat is vacated on conviction.',
          'Hence, — the seat cannot be kept pending appeal (Lily Thomas, 2013).',
        ], answer: 'no — since Lily Thomas (10 July 2013) conviction of a qualifying offence vacates the seat at once' },
        { q: 'The delimitation freeze runs until the first census after 2026. Which amendment froze it, which commission drew the current lines, and why was it frozen?', solution: [
          'Sol. — Name instrument, drawer, reason.',
          'Now, — the 84th Amendment (2001) froze the readjustment.',
          'Then, — the current boundaries: the 2002 Delimitation Commission\u2019s lines.',
          'So, — the reason: seat shares should not chase population between states — the freeze honours family-planning progress and keeps federal balance.',
          'Hence, — 84th (2001) froze; 2002 Commission drew; the reason is balance plus planning.',
        ], answer: 'the 84th Amendment (2001); the 2002 Delimitation Commission; frozen to keep federal balance while population stabilises' },
        { q: 'Sort in one pass: the Finance Commission, the NGT, the early SEBI of 1988, and the Attorney General.', solution: [
          'Sol. — The sorter question, four times.',
          'Now, — Finance Commission: Article 280 — constitutional.',
          'Then, — NGT: the Act of 2010 — statutory.',
          'So, — the 1988 SEBI: an executive body (its 1992 Act later made the modern SEBI statutory).',
          'Then, — the AG: Article 76 — constitutional.',
          'Hence, — constitutional, statutory, executive, constitutional.',
        ], answer: 'FC constitutional; NGT statutory; SEBI-1988 executive; AG constitutional' },
      ] },
      { level: 'L5', questions: [
        { q: 'Defend or attack: \u201cThe 2023 Act made the ECI\u2019s referees the government\u2019s own picks.\u201d One paragraph, using the committee arithmetic and the Article 324(2) defence.', solution: [
          'Sol. — State the charge, then test it.',
          'Now, — the charge: the committee is PM + LoP + a PM-nominated minister — the government\u2019s side holds two of three seats.',
          'Then, — the defence: Article 324(2) lets Parliament legislate the appointment procedure, and the Act is that legislation.',
          'So, — the design reading: lawful by text, contested by structure — the interim committee\u2019s CJI seat would have balanced the panel differently.',
          'Then, — the honest close: name both readings; the debate is about independence design, not validity.',
          'Hence, — the charge is structurally fair, the Act is textually lawful — say both and score.', 
        ], answer: 'two-of-three government-side seats is structurally fair to note; Article 324(2) makes the Act textually lawful — the honest answer holds both', figures: [{ caption: 'The swap at the heart of the debate: the March 2023 interim committee vs the December 2023 Act\u2019s panel.', svg: pol7EEciSvg() }] },
        { q: 'Walk the full audit loop for a ministry\u2019s spending year, naming every instrument from the DPC Act to the PAC.', solution: [
          'Sol. — Walk the rupee\u2019s audit journey.',
          'Now, — instrument one: the DPC Act 1971 gives the CAG its audit duties; the CAG audits the ministry\u2019s accounts.',
          'Then, — instrument two: Article 151 — reports to the President.',
          'So, — instrument three: tabling in Parliament — the report becomes public.',
          'Then, — instrument four: the PAC (22, opposition chair) examines and reports.',
          'So, — the ministry answers; Parliament owns the consequence.',
          'Hence, — CAG (DPC 1971) -> President (151) -> Parliament -> PAC -> accountability.', 
        ], answer: 'the DPC Act 1971 audit -> Article 151 report -> tabling -> the PAC\u2019s examination -> accountability', figures: [{ caption: 'The loop closed on one ministry\u2019s year: audit, report, tabling, PAC examination.', svg: pol7EAuditLoopSvg() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Design a new federal referee for groundwater disputes: choose its drawer with reasons, name its term and removal route, and defend the choice against the two rival drawers.', solution: [
          'Sol. — Build the body, then defend the drawer.',
          'Now, — the job: quasi-judicial dispute resolution between states — expertise plus speed.',
          'Then, — drawer choice: statutory — an Act of Parliament under the constitutional water machinery (Article 262\u2019s space) gives it law-backed powers and procedure while staying flexible enough to amend.',
          'So, — term and removal: six years or 65, removal like a judge on proved misbehaviour — borrowing the constitutional bodies\u2019 service armour through statute.',
          'Then, — rival drawer one: constitutional (a new article) — maximum armour, but amendment-heavy for a specialised body and crowded shelf.',
          'So, — rival drawer two: executive (resolution) — instant to create, but no independence: a referee that the quarrelling governments can dissolve is no referee.',
          'Hence, — statutory drawer, 6-or-65 term, judge-like removal — armour where it matters, flexibility where it helps.', 
        ], answer: 'statutory by Act (Article 262\u2019s space), term 6-or-65, removal judge-like; constitutional is amendment-heavy, executive is dissolvable — statutory wins', figures: [{ caption: 'The design walk: job, drawer, term, rivals — the groundwater referee\u2019s plumbing on one board.', svg: pol7EDrawersSvg() }] },
        { q: 'Synthesis with a figure: place the 2023 Act, NOTA, the MCC and the delimitation freeze on one map of the ECI\u2019s toolkit, with one fear each tool answers.', solution: [
          'Sol. — Four tools, four fears.',
          'Now, — the 2023 Act answers the WHO fear: who picks the referees.',
          'Then, — NOTA (27 September 2013) answers the SILENT-VOTER fear: a public frown on the ballot.',
          'So, — the MCC (1960 Kerala, pan-India 1991) answers the DIRTY-CAMPAIGN fear: conduct rules when polls are announced.',
          'Then, — the delimitation freeze (84th, 2001; until the first census after 2026) answers the MOVING-MAP fear: seats chasing population between states.',
          'So, — who picks, silent voter, dirty campaign, moving map — four fears, four tools.',
          'Hence, — the toolkit mapped: the Act, NOTA, the MCC, the freeze — each pinned to its year and its fear.', 
        ], answer: 'the 2023 Act (who picks), NOTA 2013 (silent voter), the MCC 1960/1991 (dirty campaign), the freeze 2001 (moving map)', figures: [{ caption: 'The ECI toolkit mapped to its four fears: referees, silent votes, hot campaigns, moving maps.', svg: pol7ECensusSvg() }] },
      ] },
    ] },
  ],
}


export const chapter7: Chapter = {
  number: 7,
  slug: 'the-indian-state-working',
  title: 'The Indian State at Work',
  summary:
    'The machinery in action: the union and the states\u2019 functions and responsibilities, the federal structure\u2019s issues and challenges (the GS2 line — fiscal federalism\u2019s devolution priced), the panchayati and municipal devolution; the parliament and state legislatures\u2019 conduct of business; the executive and the judiciary\u2019s structure and functioning; the Representation of People\u2019s Act\u2019s salient features; the constitutional posts and the statutory, regulatory and quasi-judicial bodies\u2019 census.',
  status: 'complete',
  lessons: [lessonPol701, lessonPol702, lessonPol703, lessonPol704, lessonPol705],
}
