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

import type { Block, Lesson } from '../../../src/data/library/types'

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
