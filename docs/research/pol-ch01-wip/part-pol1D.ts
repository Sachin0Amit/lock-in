import type { Lesson } from '../../../src/data/library/types'

const c1D = {
  ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706',
  orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5',
  sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5',
}
const f1D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1D = (v: number): number => Math.round(v * 10) / 10

const pol1DTxt = (x: number, y: number, s: string, size = 12.5, color = c1D.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1D(x)}" y="${r1D(y)}" font-family="${f1D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1DLine = (x1: number, y1: number, x2: number, y2: number, color = c1D.ink, w = 2.4, dash = ''): string =>
  `<line x1="${r1D(x1)}" y1="${r1D(y1)}" x2="${r1D(x2)}" y2="${r1D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1DDot = (x: number, y: number, color = c1D.ink, r = 4): string =>
  `<circle cx="${r1D(x)}" cy="${r1D(y)}" r="${r}" fill="${color}"/>`

const pol1DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1DBar = pol1DRect

const pol1DArrow = (x1: number, y1: number, x2: number, y2: number, color = c1D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol1DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1D(x2)},${r1D(y2)} ${r1D(bx + px * 4.5)},${r1D(by + py * 4.5)} ${r1D(bx - px * 4.5)},${r1D(by - py * 4.5)}" fill="${color}"/>`
}

const pol1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — the approaches timeline */
const pol1DFig1 = (o: { aria: string }): string => {
  const W = 880, H = 400
  const p: string[] = []
  p.push(pol1DTxt(440, 30, 'the approaches\u2019 census on one line: philosophy \u2192 institutions \u2192 behaviour \u2192 the post-behavioural turn', 13.5, c1D.ink, 'middle', '700'))
  const y = 170
  p.push(pol1DLine(50, y, 830, y, c1D.ink, 2))
  const marks: Array<[number, string, string, string]> = [
    [130, 'classical', 'normative philosophy:', 'what OUGHT the state be?', c1D.green],
    [330, 'institutional', 'structures and constitutions:', 'how IS the machinery built?', c1D.teal],
    [530, 'behavioural', 'the individual\u2019s measured act:', 'what DO political actors do?', c1D.amber],
    [730, 'post-behavioural', 'the 1969 turn:', 'what should we ASK, and for whom?', c1D.orange],
  ]
  for (const [x, big, mid, small, col] of marks) {
    p.push(pol1DDot(x, y, col, 8))
    p.push(pol1DTxt(x, y - 56, big, 12.5, col, 'middle', '700'))
    p.push(pol1DTxt(x, y - 36, mid, 10, c1D.tealInk, 'middle'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 20) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 3).forEach((l, k) => p.push(pol1DTxt(x, y + 26 + k * 15, l, 9.5, c1D.tealInk, 'middle')))
  }
  p.push(pol1DTxt(440, 260, 'Lasswell\u2019s 1936 formula \u2014 who gets what, when, how \u2014 is the behavioural era\u2019s charter question', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(440, 292, 'Easton\u2019s 1965 systems frame \u2014 \u201cthe authoritative allocation of values\u201d \u2014 prices what the', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(440, 312, 'discipline measures; Easton\u2019s 1969 post-behavioural address prices what it is FOR', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(440, 366, 'the approaches are CUMULATIVE: each keeps the previous layer\u2019s tools and adds a question', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* B2 — the four-approach grid */
const pol1DFig2 = (o: { aria: string }): string => {
  const W = 880, H = 480
  const p: string[] = []
  p.push(pol1DTxt(440, 30, 'the four-approach grid: object, method, and the question each asks', 13.5, c1D.ink, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['NORMATIVE', 'values and ideals', 'conceptual argument', 'what SHOULD the state be?'],
    ['INSTITUTIONAL', 'constitutions and structures', 'description and comparison', 'how IS the machinery arranged?'],
    ['BEHAVIOURAL', 'measured individual acts', 'survey, statistics, sampling', 'what DO actors actually do?'],
    ['POST-BEHAVIOURAL', 'acts AND their stakes', 'everything, plus the purpose question', 'what is the work FOR?'],
  ]
  let ry = 70
  for (const [big, obj, method, question] of rows) {
    p.push(pol1DRrect(50, ry, 780, 74, 12, c1D.paper, c1D.green, 1.6))
    p.push(pol1DTxt(90, ry + 30, big, 12, c1D.ink, 'start', '700'))
    p.push(pol1DTxt(300, ry + 30, obj, 11, c1D.tealInk, 'start'))
    p.push(pol1DTxt(560, ry + 30, method, 11, c1D.tealInk, 'start'))
    p.push(pol1DTxt(110, ry + 56, question, 10.5, c1D.orange, 'start', '700'))
    ry += 86
  }
  p.push(pol1DTxt(440, 440, 'the grid\u2019s reading rule: an approach is defined by the QUESTION it licenses \u2014 and', 12.5, c1D.orange, 'middle', '700'))
  p.push(pol1DTxt(440, 462, 'each later approach inherits the earlier ones\u2019 tools rather than replacing them', 12, c1D.tealInk, 'middle'))
  return pol1DSvg(W, H, o.aria, p)
}

/* B3 — Easton's systems frame */
const pol1DFig3 = (o: { aria: string }): string => {
  const W = 860, H = 420
  const p: string[] = []
  p.push(pol1DTxt(430, 30, 'Easton\u2019s systems frame (1965): the political system as the allocation machine', 13.5, c1D.ink, 'middle', '700'))
  p.push(pol1DRrect(300, 90, 260, 90, 12, c1D.panel2, c1D.amber, 2))
  p.push(pol1DTxt(430, 128, 'THE POLITICAL SYSTEM', 12.5, c1D.ink, 'middle', '700'))
  p.push(pol1DTxt(430, 150, 'allocates values AUTHORITATIVELY', 11, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(160, 135, 295, 135, c1D.green, 2.4))
  p.push(pol1DTxt(215, 120, 'inputs', 11.5, c1D.green, 'middle', '700'))
  p.push(pol1DTxt(215, 152, 'demands + supports', 10.5, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(565, 135, 700, 135, c1D.orange, 2.4))
  p.push(pol1DTxt(640, 120, 'outputs', 11.5, c1D.orange, 'middle', '700'))
  p.push(pol1DTxt(640, 152, 'decisions, policies, rules', 10.5, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(700, 170, 700, 320, c1D.amber, 2))
  p.push(pol1DArrow(160, 320, 160, 170, c1D.amber, 2))
  p.push(pol1DLine(160, 320, 700, 320, c1D.faint, 1.6, '8 5'))
  p.push(pol1DTxt(430, 340, 'the feedback loop: outputs become tomorrow\u2019s environment,', 11.5, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(430, 360, 'and tomorrow\u2019s inputs judge today\u2019s allocation', 11.5, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(430, 400, 'the frame\u2019s exam value: any policy case can be placed on one of the four arrows', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* B4 — the shelf census */
const pol1DFig4 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(pol1DTxt(400, 30, 'the shelf census: 40 studies = 22 quantitative + 13 qualitative + 5 formal', 13.5, c1D.ink, 'middle', '700'))
  const base = 290, scale = 5.5
  p.push(pol1DLine(90, base, 710, base, c1D.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [140, 22, 'quantitative', c1D.orange],
    [370, 13, 'qualitative', c1D.teal],
    [580, 5, 'formal', c1D.green],
  ]
  for (const [x, v, name, col] of bars) {
    const h = v * scale
    p.push(pol1DBar(x, base - h, 130, h, col, c1D.amber, 1.8))
    p.push(pol1DTxt(x + 65, base - h - 10, String(v), 12.5, c1D.ink, 'middle', '700'))
    p.push(pol1DTxt(x + 65, base + 22, name, 11.5, c1D.tealInk, 'middle'))
  }
  p.push(pol1DTxt(400, 348, 'the quantitative share = 22/40 = 55% \u2014 the behavioural turn\u2019s long shadow on methods', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* S1 — the allocation case */
const pol1DSol1 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(pol1DTxt(400, 30, 'the allocation case: a metro fare hike on Easton\u2019s four arrows', 13.5, c1D.ink, 'middle', '700'))
  p.push(pol1DRrect(60, 70, 160, 100, 12, c1D.paper, c1D.green, 1.8))
  p.push(pol1DTxt(140, 100, 'INPUT', 11.5, c1D.green, 'middle', '700'))
  p.push(pol1DTxt(140, 124, 'commuters demand', 10, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(140, 140, 'no fare rise', 10, c1D.tealInk, 'middle'))
  p.push(pol1DRrect(320, 70, 160, 100, 12, c1D.panel2, c1D.amber, 1.8))
  p.push(pol1DTxt(400, 100, 'SYSTEM', 11.5, c1D.amber, 'middle', '700'))
  p.push(pol1DTxt(400, 124, 'the transit authority', 10, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(400, 140, 'weighs and allocates', 10, c1D.tealInk, 'middle'))
  p.push(pol1DRrect(580, 70, 160, 100, 12, c1D.paper, c1D.orange, 1.8))
  p.push(pol1DTxt(660, 100, 'OUTPUT', 11.5, c1D.orange, 'middle', '700'))
  p.push(pol1DTxt(660, 124, 'the revised fare', 10, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(660, 140, 'notified as a rule', 10, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(225, 120, 315, 120, c1D.amber, 2))
  p.push(pol1DArrow(485, 120, 575, 120, c1D.amber, 2))
  p.push(pol1DArrow(660, 180, 660, 300, c1D.faint, 1.8, '7 5'))
  p.push(pol1DArrow(140, 300, 140, 180, c1D.faint, 1.8, '7 5'))
  p.push(pol1DLine(140, 300, 660, 300, c1D.faint, 1.6, '8 5'))
  p.push(pol1DTxt(400, 322, 'feedback: the rise feeds the next quarter\u2019s demands \u2014 the loop closes', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(400, 348, 'the exam\u2019s placement question: WHICH arrow does a protest, a budget, or a court order live on?', 11.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* S2 — the approach-identification drill */
const pol1DSol2 = (o: { aria: string }): string => {
  const W = 800, H = 380
  const p: string[] = []
  p.push(pol1DTxt(400, 30, 'the approach-identification drill: four studies, four approaches', 13.5, c1D.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['\u201cJustice requires the veil of ignorance\u201d', 'NORMATIVE', 'conceptual argument from premises'],
    ['\u201cThe 1976 statute\u2019s section 3 vests the board\u201d', 'INSTITUTIONAL', 'structural reading of the text'],
    ['\u201c62% of surveyed voters split their tickets\u201d', 'BEHAVIOURAL', 'a measured sample statistic'],
    ['\u201cPolling\u2019s narrowness warps what politics asks\u201d', 'POST-BEHAVIOURAL', 'the purpose question posed at the method'],
  ]
  let ry = 70
  for (const [study, approach, why] of rows) {
    p.push(pol1DRrect(50, ry, 700, 64, 10, c1D.paper, c1D.sep, 1.6))
    p.push(pol1DTxt(80, ry + 26, study, 11, c1D.ink, 'start'))
    p.push(pol1DTxt(80, ry + 48, approach + ' \u2014 ' + why, 10.5, c1D.orange, 'start', '700'))
    ry += 74
  }
  p.push(pol1DTxt(400, 356, 'the drill\u2019s rule: the APPROACH is named by the question asked, not by the data used', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

export const lessonPol1D: Lesson = {
  id: 'pol-approaches-census',
  number: '1.4',
  title: 'The Approaches\u2019 Census',
  concepts: [
    'normative approach',
    'institutional approach',
    'behavioural approach',
    'post-behavioural turn 1969',
    'Lasswell\u2019s formula',
    'Easton\u2019s systems frame',
    'authoritative allocation of values',
    'approaches as cumulative',
  ],
  objectives: [
    'Census the discipline\u2019s four approaches with the object and method each licenses',
    'State Lasswell\u2019s 1936 formula and Easton\u2019s 1965 allocation frame as the behavioural era\u2019s charter questions',
    'Explain the 1969 post-behavioural turn as a question about purpose, not a rejection of method',
    'Place any policy case on Easton\u2019s inputs-system-outputs-feedback frame',
    'Identify which approach a given study exhibits from its question, not its data',
  ],
  prerequisites: ['pol-state-and-sovereignty'],
  sources: ['heywood-politics', 'ncert-political-theory'],
  blocks: [
    { kind: 'heading', text: 'The discipline\u2019s four moods' },
    {
      kind: 'para',
      text: 'Seats A through C priced power, authority and the state. This lesson steps back and asks the meta-question every exam paper on the discipline\u2019s foundations asks: HOW have political scientists gone about studying all this? The answer is a CENSUS of approaches \u2014 four broad moods, each defined by the QUESTION it licenses and the METHOD it trusts. The census is not a museum: every approach is alive, the papers test the sequence and its dates, and the post-behavioural turn is this discipline\u2019s standing lesson in methodological honesty.',
    },
    {
      kind: 'para',
      text: 'The census\u2019s historical spine runs: NORMATIVE political philosophy (the oldest mood \u2014 Plato to Rawls, asking what OUGHT the state be); the INSTITUTIONAL approach (the late-nineteenth and early-twentieth century\u2019s descriptive science of constitutions, legislatures and legal structures); the BEHAVIOURAL approach (the 1950s-60s high tide \u2014 measure the individual\u2019s actual political act); and the POST-BEHAVIOURAL turn (Easton\u2019s 1969 address \u2014 keep the instruments, re-ask the purpose). Figure 1 draws the line.',
    },
    {
      kind: 'figure',
      caption: 'The approaches\u2019 census on one line: philosophy asks what ought to be, the institutional approach asks how the machinery is built, the behavioural approach asks what actors actually do, and the 1969 turn asks what the work is for. Cumulative, not successive.',
      svg: pol1DFig1({ aria: 'A timeline with four marks: classical normative, institutional, behavioural and post-behavioural, each with its question; footnote: the approaches are cumulative.' }),
    },
    { kind: 'heading', text: 'The normative approach: the question of ought' },
    {
      kind: 'para',
      text: 'The oldest approach asks the question that refuses to die: what SHOULD the state be? From Plato\u2019s republic through the social contract\u2019s three answers to the modern theory of justice, normative political theory reasons about VALUES \u2014 justice, freedom, equality, rights \u2014 with the methods of conceptual argument: define the concept, expose its ambiguities, derive what follows. The approach produces no datasets; it produces clarifications and arguments, and the exam papers test it as exactly that: the definition-craft and the argument-craft that the concepts chapter (the book\u2019s chapter 2) carries forward.',
    },
    {
      kind: 'para',
      text: 'The normative mood\u2019s exam form is the CONCEPT DISTINCTION: negative versus positive freedom, formal versus substantive equality, the state versus the nation. These distinctions are not pedantry \u2014 they are the discipline\u2019s instruments for keeping arguments honest, and this chapter has already used them (seat B\u2019s legitimacy versus legality, seat C\u2019s state versus nation). The approach\u2019s honest limit: it argues about what ought to be with little direct evidence about what is \u2014 which is precisely the gap the next two approaches filled.',
    },
    { kind: 'heading', text: 'The institutional approach: the machinery described' },
    {
      kind: 'para',
      text: 'The nineteenth century\u2019s universities built political science as the study of CONSTITUTIONS \u2014 the comparative description of legislatures, executives, judiciaries and their legal powers. The institutional approach\u2019s method is descriptive and legal: read the text, compare the structures, classify the forms (unitary against federal, parliamentary against presidential). Its legacy is the entire comparative-government register \u2014 and this book\u2019s own constitutional chapters live in its tradition.',
    },
    {
      kind: 'para',
      text: 'Its honest limits drove the next turn: the approach described the FORMAL machinery while missing the informal forces that moved it \u2014 the party machine behind the parliament, the interest group behind the statute, the psychology behind the vote. A constitution\u2019s text, the institutionalists learned, tells you what the machine LOOKS like, not what it DOES. That gap \u2014 between the formal and the actual \u2014 is exactly where the behavioural approach drove its wedge.',
    },
    { kind: 'heading', text: 'The behavioural approach: the measured act' },
    {
      kind: 'para',
      text: 'The behavioural approach (the 1950s-60s high tide) declared that political science\u2019s object is the OBSERVABLE POLITICAL BEHAVIOUR of individuals \u2014 votes, attitudes, memberships, communications \u2014 measured with the era\u2019s new instruments: the sample survey, the statistical analysis, the quantitative archive. Harold Lasswell\u2019s 1936 formula \u2014 politics as \u201cwho gets what, when, how\u201d \u2014 supplied the charter question, and the survey supplied the instrument. The approach industrialised the discipline: datasets, journals, and the comparative study of actual political conduct at scale.',
    },
    {
      kind: 'para',
      text: 'David Easton\u2019s systems frame (A Framework for Political Analysis, 1965) gave the approach its grandest schematic: the political system as the machinery that takes INPUTS (demands and supports from society), converts them into OUTPUTS (authoritative decisions \u2014 the \u201callocation of values\u201d), and sits in a FEEDBACK loop where today\u2019s outputs become tomorrow\u2019s environment and tomorrow\u2019s inputs. Figure 3 draws the frame. Its exam value is placement: any policy case \u2014 a fare hike, a budget, a court order \u2014 lives on one of the four arrows, and naming the arrow is the analysis.',
    },
    {
      kind: 'figure',
      caption: 'Easton\u2019s systems frame: demands and supports flow in, authoritative allocations flow out, and the feedback loop closes the circle. The frame\u2019s exam value: any policy case can be placed on one of the four arrows.',
      svg: pol1DFig3({ aria: 'The systems frame: inputs of demands and supports entering the political system, outputs of decisions leaving it, and a feedback loop returning outputs to the environment; footnote: the loop closes.' }),
    },
    { kind: 'heading', text: 'The post-behavioural turn: the purpose question' },
    {
      kind: 'para',
      text: 'In 1969, David Easton \u2014 the same theorist who had systematised the behavioural frame \u2014 stood before the American Political Science Association and called for a POST-BEHAVIOURAL turn: the discipline\u2019s future work should be driven by the URGENCE of the problems of the day, and relevance to human purposes should weigh alongside methodological rigour. The turn\u2019s slogan \u2014 relevance \u2014 was not a rejection of the survey or the statistic; it was a demand that the instruments serve the big questions rather than the tractable ones.',
    },
    {
      kind: 'para',
      text: 'The exam\u2019s honest reading of the turn: it is a QUESTION about purpose, not a method. The post-behavioural political scientist uses the same surveys, archives and statistics \u2014 but chooses problems for their human stakes and states the stakes openly. The turn also reopened the normative mood\u2019s questions inside empirical work: values re-entered the discipline\u2019s front door. That is why the census\u2019s correct reading is CUMULATIVE: each approach keeps the previous ones\u2019 tools and adds a question. Figure 2\u2019s grid is the exam\u2019s one-glance form.',
    },
    {
      kind: 'figure',
      caption: 'The four-approach grid: object, method and the question each approach licenses. The reading rule: an approach is defined by its question \u2014 and each later approach inherits the earlier ones\u2019 tools.',
      svg: pol1DFig2({ aria: 'A four-row grid: normative, institutional, behavioural and post-behavioural, each with its object, method and question; footnote: the approaches are cumulative.' }),
    },
    {
      kind: 'example',
      title: 'The approach-identification drill',
      statement: 'Name the approach each study exhibits: (a) \u201cjustice requires the veil of ignorance\u201d; (b) \u201cthe 1976 statute\u2019s section 3 vests the board\u201d; (c) \u201c62% of surveyed voters split their tickets\u201d; (d) \u201cpolling\u2019s narrowness warps what politics asks\u201d.',
      steps: [
        '(a) NORMATIVE \u2014 a conceptual argument from premises.',
        '(b) INSTITUTIONAL \u2014 a structural reading of the legal text.',
        '(c) BEHAVIOURAL \u2014 a measured sample statistic.',
        '(d) POST-BEHAVIOURAL \u2014 the purpose question posed at the method itself.',
        'The drill\u2019s rule: the approach is named by the QUESTION, not by the data.',
      ],
    },
    { kind: 'heading', text: 'The shelf census: what the mix looks like' },
    {
      kind: 'para',
      text: 'The census\u2019s arithmetic on OUR OWN constructed shelf of 40 studies: 22 quantitative, 13 qualitative, 5 formal \u2014 a 55% quantitative share that the behavioural turn\u2019s instruments still command. The exam\u2019s interpretation question: does the majority share mean the OTHER approaches died? The answer is the census\u2019s cumulative law: the qualitative studies price the normative and institutional questions the statistics cannot; the formal studies price the logic the samples cannot. The mix is the discipline\u2019s portfolio \u2014 and the honest analyst knows which question each instrument can and cannot answer.',
    },
    {
      kind: 'figure',
      caption: 'The shelf census: 40 studies split 22 quantitative, 13 qualitative, 5 formal \u2014 a 55% quantitative share, the behavioural turn\u2019s long shadow on methods.',
      svg: pol1DFig4({ aria: 'Three bars: 22 quantitative, 13 qualitative, 5 formal studies; footnote: the quantitative share is 55 percent.' }),
    },
    {
      kind: 'derivation',
      title: 'Why the approaches are cumulative rather than successive',
      statement: 'Claim: each approach inherits the previous ones\u2019 tools and adds a question.',
      steps: [
        { label: 'The normative base', explanation: 'Conceptual distinctions (legitimacy, authority, the state) remain the vocabulary EVERY later approach uses \u2014 measurement presupposes definition.' },
        { label: 'The institutional addition', explanation: 'The behavioural survey asks about individuals, but its sampling frames are the institutional structures the earlier approach described \u2014 the machinery defines where behaviour happens.' },
        { label: 'The behavioural addition', explanation: 'The post-behavioural purpose question presupposes the behavioural instruments \\u2014 relevance needs method to be relevant WITH.' },
        { label: 'Composition', explanation: 'No approach\u2019s questions are answerable without the previous layers\u2019 tools \\u2014 hence cumulative: a stack of questions, not a queue of fashions.' },
      ],
      result: 'Hence the approaches are cumulative: a stack of questions, each answered with all the layers beneath it. For example, the exam\u2019s one-line refutation of \u201cthe behavioural approach replaced the institutional\u201d is that the survey\u2019s frames ARE institutions.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the foundations register',
      text: 'UGC NET Political Science unit 1 names the approaches (traditional, behavioural, post-behavioural) with Lasswell\u2019s formula and Easton\u2019s frame as standard questions; CUET-UG asks the approaches as match-the-following; UPSC essays use the 1969 turn as the relevance-versus-rigour frame. The traps: dating the institutional approach\u2019s END (it persists in the comparative register), calling the post-behavioural turn anti-science (it is a purpose question), and confusing Lasswell\u2019s formula (1936) with Easton\u2019s frame (1965).',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) four approaches \u2014 normative, institutional, behavioural, post-behavioural \u2014 each defined by its question. (ii) The normative mood argues ought with conceptual craft. (iii) The institutional mood describes machinery and misses the informal. (iv) The behavioural mood measures the act \u2014 Lasswell 1936\u2019s formula as charter, the survey as instrument. (v) Easton\u2019s 1965 frame allocates values authoritatively and closes the loop. (vi) The 1969 post-behavioural turn asks what the work is FOR. (vii) The approaches are cumulative \u2014 a stack of questions, not a queue of fashions. (viii) The shelf\u2019s 55% quantitative share is the behavioural turn\u2019s long shadow. The next lesson (the unit\u2019s last) prices the methods themselves \u2014 the research craft the UGC-NET unit 2 registers.',
    },
    {
      kind: 'example',
      title: 'The allocation case, placed',
      statement: 'A metro fare hike is notified. Place the protest, the authority\u2019s weighing, the notification, and the next quarter\u2019s ridership on Easton\u2019s four arrows.',
      steps: [
        'The protest: an INPUT \u2014 a demand (with its supports: the commuters\u2019 continuing ridership).',
        'The authority\u2019s weighing: the SYSTEM \u2014 the transit authority\u2019s conversion.',
        'The notification: the OUTPUT \u2014 the authoritative allocation (a binding fare rule).',
        'The next quarter\u2019s ridership: FEEDBACK \u2014 the output becomes tomorrow\u2019s environment and inputs.',
      ],
    },
    {
      kind: 'quiz',
      
    kind: 'quiz',
    title: 'The Approaches\u2019 Census \u2014 five questions',
    items: [
{
        q: 'The behavioural approach\u2019s charter question is Lasswell\u2019s (1936)',
        options: [
'\u201cwhat ought the state be?\u201d',
'\u201chow is the machinery arranged?\u201d',
'\u201cwhat is the work for?\u201d',
'\u201cwho gets what, when, how?\u201d',
'\u201cwhy do institutions persist?\u201d',
      ],
        answer: 3,
        explain: 'Lasswell\u2019s 1936 formula is the behavioural era\u2019s charter \u2014 the distribution question measured at scale. Option (0) is the normative mood; (2) the institutional; (3) the 1969 post-behavioural turn.',
      },
{
        q: 'Easton\u2019s systems frame (1965) defines the political system as the machinery that',
        options: [
'administers justice through courts',
'counts votes accurately',
'makes the authoritative allocation of values',
'enforces contracts between firms',
'balances budgets across years',
      ],
        answer: 2,
        explain: 'Easton\u2019s phrase verbatim: the political system allocates values AUTHORITATIVELY for society \u2014 inputs, outputs, feedback. The distractors name other institutions\u2019 jobs.',
      },
{
        q: 'The 1969 post-behavioural turn, announced by Easton himself, demanded',
        options: [
'that relevance to the urgent problems of the day weigh alongside methodological rigour',
'the abandonment of statistics for philosophy',
'the end of survey research',
'a return to constitutional description only',
'that political science merge with economics',
      ],
        answer: 0,
        explain: 'The turn is a PURPOSE question, not a method ban: keep the instruments, re-ask what the work is for. Option (0) misreads it as anti-science; (2) and (3) misread it as a retreat.',
      },
{
        q: 'The approaches\u2019 correct relationship is',
        options: [
'strictly successive \u2014 each replaced the last',
'cumulative \u2014 each inherits the previous layers\u2019 tools and adds a question',
'strictly parallel \u2014 they never share tools',
'hierarchical \u2014 the normative approach governs the rest',
'arbitrary \u2014 the labels have no content',
      ],
        answer: 1,
        explain: 'The census\u2019s cumulative law: definitions remain the vocabulary, institutions define where behaviour happens, methods serve the purpose question. The evidence: the survey\u2019s sampling frames ARE institutions.',
      },
{
        q: 'A study reports \u201c62% of surveyed voters split their tickets\u201d. The approach it exhibits is',
        options: [
'normative',
'institutional',
'post-behavioural',
'formal-deductive',
'behavioural',
      ],
        answer: 4,
        explain: 'A measured sample statistic of individual political behaviour \u2014 the behavioural approach\u2019s signature. The rule: name the approach by the QUESTION, not by guessing from the topic.',
      }
  ],
    },
    {
      kind: 'exercises',
    title: 'The Approaches\u2019 Census \u2014 exercise set',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Name the four approaches in historical order, with the question each licenses.',
            solution: [
              'Sol. The census\u2019s spine.',
              'Normative \u2014 what ought the state be?',
              'Institutional \u2014 how is the machinery arranged?',
              'Behavioural \u2014 what do actors actually do?',
              'Post-behavioural \u2014 what is the work for?',
            ],
            answer: 'Normative, institutional, behavioural, post-behavioural.',
          },
          {
            q: 'Quote Lasswell\u2019s 1936 formula and Easton\u2019s 1965 definition of the political system.',
            solution: [
              'Sol. The two charter texts.',
              'Lasswell 1936: \u201cwho gets what, when, how?\u201d',
              'Easton 1965: the political system makes \u201cthe authoritative allocation of values\u201d for a society.',
            ],
            answer: '\u201cWho gets what, when, how\u201d; \u201cthe authoritative allocation of values\u201d.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Match each study to its approach: (a) a conceptual argument about equality; (b) a comparative table of 40 constitutions\u2019 amendment rules; (c) a survey of 1,000 voters\u2019 attitudes; (d) an essay on what political science owes the displaced.',
            solution: [
              'Sol. The question decides.',
              '(a) Normative \u2014 conceptual argument.',
              '(b) Institutional \u2014 structural comparison.',
              '(c) Behavioural \u2014 the measured sample.',
              '(d) Post-behavioural \u2014 the purpose question.',
            ],
            answer: '(a) normative; (b) institutional; (c) behavioural; (d) post-behavioural.',
          },
          {
            q: 'Name the institutional approach\u2019s one honest limit and the gap the behavioural approach drove through it.',
            solution: [
              'Sol. The limit and the wedge.',
              'The limit: it described the FORMAL machinery \u2014 the text of the machine.',
              'The gap: the informal forces \u2014 parties, groups, psychology \u2014 that moved the machinery.',
              'The wedge: measure the ACTUAL behaviour, not the formal arrangement.',
            ],
            answer: 'Formal description; the informal forces missing \u2014 behaviour filled the gap.',
          },
          {
            q: 'State Easton\u2019s four arrows and place ONE policy case on each.',
            solution: [
              'Sol. The frame\u2019s placement drill.',
              'Inputs: demands and supports. System: the authoritative conversion. Outputs: decisions and rules. Feedback: outputs return as tomorrow\u2019s environment.',
              'Case (a metro fare hike): the protest is the input; the authority\u2019s weighing the system; the notification the output; the next quarter\u2019s ridership the feedback.',
            ],
            answer: 'Inputs, system, outputs, feedback \u2014 placed.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Explain why the approaches are CUMULATIVE with one concrete inheritance for each transition.',
            solution: [
              'Sol. Three inheritances.',
              'Normative \u2192 institutional: the concepts (authority, legitimacy) remain the vocabulary the structures are described with.',
              'Institutional \u2192 behavioural: the sampling frames ARE the institutional structures \u2014 the machinery defines where behaviour happens.',
              'Behavioural \u2192 post-behavioural: relevance needs the instruments to be relevant WITH \u2014 the purpose question presupposes the method.',
            ],
            answer: 'Vocabulary, frames, instruments \u2014 three inheritances.',
          },
          {
            q: 'Compute the shelf census\u2019s shares (40 studies: 22 quantitative, 13 qualitative, 5 formal) and state what the majority share does NOT imply.',
            solution: [
              'Sol. The arithmetic and its honest limit.',
              'Quantitative share: $22 \\div 40 = 55\\%$; qualitative 32.5%; formal 12.5%.',
              'The majority does NOT imply the others are obsolete: the census\u2019s cumulative law means each instrument answers the questions IT can \u2014 the mix is a portfolio.',
              'The exam answer: shares describe the mix, never the validity of the questions.',
            ],
            answer: '55% / 32.5% / 12.5%; the majority licenses nothing about the others.',
            figures: [
              {
                caption: 'The shelf census: 40 studies split 22, 13 and 5 \u2014 the quantitative share 55% is the behavioural turn\u2019s long shadow.',
                svg: pol1DFig4({ aria: 'Three bars: 22 quantitative, 13 qualitative, 5 formal; footnote: the quantitative share is 55 percent.' }),
              },
            ],
          },
          {
            q: 'A dissertation measures split-ticket voting AND argues polling\u2019s narrowness warps democratic theory. Name the two approaches cohabiting and the sentence that reconciles them.',
            solution: [
              'Sol. The cohabitation.',
              'The measurement chapter is BEHAVIOURAL; the theory critique is POST-BEHAVIOURAL.',
              'The reconciling sentence: the post-behavioural turn keeps the instruments and re-asks their purpose \u2014 so one work can measure (behaviourally) and interrogate the measurement\u2019s purpose (post-behaviourally).',
            ],
            answer: 'Behavioural + post-behavioural; measure and interrogate the measuring.',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Build the four-approach grid\u2019s filled row for the study of vote-buying in an island election: object, method, question, and the approach\u2019s honest limit.',
            solution: [
              'Sol. The grid\u2019s row, filled.',
              'Object: the island\u2019s voters\u2019 actual exchange behaviour.',
              'Method: the survey plus the observed transaction record.',
              'Question: what do actors actually do (the behavioural charter).',
              'The limit: the measured exchange prices the ACT, not the norm the voters would endorse \u2014 the normative question survives outside the survey.',
            ],
            answer: 'Voters\u2019 exchanges; survey + record; the behavioural charter; the norm survives.',
          },
          {
            q: 'Easton\u2019s frame: place a SUPREME COURT ruling striking down a statute on the four arrows, and name the arrow most exam answers miss.',
            solution: [
              'Sol. The placement with the trap.',
              'The petition and the litigation pressure: INPUTS (demands).',
              'The court\u2019s adjudication: the SYSTEM\u2019S conversion.',
              'The striking-down order: the OUTPUT \u2014 an authoritative allocation.',
              'The TRAP arrow: the feedback \u2014 the ruling reshapes the statute-book environment and the legislature\u2019s next drafting demands. Most answers stop at the output.',
            ],
            answer: 'Petition, adjudication, order, feedback \u2014 the feedback arrow is the miss.',
            figures: [
              {
                caption: 'The allocation case on Easton\u2019s four arrows: the fare hike\u2019s demand, conversion, notification and feedback.',
                svg: pol1DSol1({ aria: 'Three boxes joined by arrows: input demand, system weighing, output rule, with the feedback loop beneath; footnote: which arrow does each event live on.' }),
              },
            ],
          },
          {
            q: 'State the 1969 turn\u2019s one-sentence charter and explain why it is NOT a rejection of the behavioural programme.',
            solution: [
              'Sol. The charter and the non-rejection.',
              'The charter: relevance to the urgent problems of the day weighs alongside rigour \u2014 the discipline\u2019s work should serve human purposes.',
              'The non-rejection: the turn keeps every behavioural instrument; what changes is the SELECTION of problems and the openness about stakes.',
              'Hence post-behavioural work still measures \u2014 it measures what MATTERS and says why.',
            ],
            answer: 'Relevance alongside rigour; the instruments stay, the problem-choice turns.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'A minister dismisses a survey finding with \u201cthat\u2019s just the behavioural approach \u2014 it cannot say what we SHOULD do\u201d. Write the two-sentence reply that grants the limit and defends the finding\u2019s use.',
            solution: [
              'Sol. Grant the limit, defend the use.',
              'Granted: the survey cannot settle the SHOULD \u2014 that is the normative approach\u2019s territory.',
              'But the finding prices the IS: what voters actually do constrains which SHOULD is achievable \u2014 every ought-answer that ignores the measured is a wish, and the census\u2019s cumulative law makes the two approaches colleagues, not rivals.',
            ],
            answer: 'The survey prices the is; the ought needs it as a constraint, not a rival.',
          },
          {
            q: 'Reconstruct the discipline\u2019s development as three questions added to one another, dating each addition and naming its charter text.',
            solution: [
              'Sol. The stack, dated.',
              'Question one (the oldest): what ought the state be? \u2014 the normative base, from Plato onward, no single charter.',
              'Question two (the late 1800s onward): how is the machinery arranged? \u2014 the institutional comparative register.',
              'Question three (1936/1950s): who gets what, when, how? \u2014 Lasswell\u2019s formula, the survey\u2019s instrument.',
              'Question four (1969): what is the work for? \u2014 Easton\u2019s post-behavioural address, the purpose question.',
              'The stack\u2019s law: each question is answered WITH the layers beneath.',
            ],
            answer: 'Four questions, dated and chartered; answered together.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'A critic claims the post-behavioural turn failed because the discipline\u2019s journals grew more quantitative after 1969. Write the assessment that uses the shelf census (55% quantitative) honestly.',
            solution: [
              'Sol. The census is the assessment\u2019s data.',
              'Concede the observation: the quantitative share (55% on our census) shows the instruments did not retreat.',
              'Reframe the criterion: the turn never promised fewer statistics \u2014 it promised problem-selection and stakes-openness.',
              'The honest test: whether the discipline\u2019s AGENDA since 1969 prices displacement, legitimacy crises and welfare questions as first-class problems \u2014 and it does.',
              'Hence the turn\u2019s success is measured in the QUESTION mix, not the METHOD mix \u2014 and the two mixes are different ledgers.',
            ],
            answer: 'Method mix and question mix are different ledgers; the turn succeeded in the latter.',
          },
          {
            q: 'Prove from the allocation case that Easton\u2019s frame is approach-NEUTRAL: the same four arrows carry a normative study, an institutional study and a behavioural study of the same fare hike.',
            solution: [
              'Sol. The frame is a map, not a method.',
              'The normative study lives on the arrows\u2019 VALUES: which allocation is just, and what the authority owes.',
              'The institutional study lives on the SYSTEM box: the transit authority\u2019s statutory powers and procedure.',
              'The behavioural study lives on the INPUTS and FEEDBACK: the measured demands, the measured ridership response.',
              'Hence the frame carries all three \u2014 it is the discipline\u2019s shared map, which is exactly why the 1965 text became the census\u2019s common furniture.',
            ],
            answer: 'Values, structure, behaviour \u2014 the arrows carry all three; the frame is the shared map.',
          },
        ],
      },
    ],
    },
  ],
}
