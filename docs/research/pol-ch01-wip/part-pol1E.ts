import type { Lesson } from '../../../src/data/library/types'

const c1E = {
  ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706',
  orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5',
  sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5',
}
const f1E = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1E = (v: number): number => Math.round(v * 10) / 10

const pol1ETxt = (x: number, y: number, s: string, size = 12.5, color = c1E.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1E(x)}" y="${r1E(y)}" font-family="${f1E}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1ELine = (x1: number, y1: number, x2: number, y2: number, color = c1E.ink, w = 2.4, dash = ''): string =>
  `<line x1="${r1E(x1)}" y1="${r1E(y1)}" x2="${r1E(x2)}" y2="${r1E(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1ERrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1E(x)}" y="${r1E(y)}" width="${r1E(w)}" height="${r1E(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1ERect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1E(x)}" y="${r1E(y)}" width="${r1E(w)}" height="${r1E(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1EBar = pol1ERect

const pol1EDot = (x: number, y: number, color = c1E.ink, r = 4): string =>
  `<circle cx="${r1E(x)}" cy="${r1E(y)}" r="${r}" fill="${color}"/>`

const pol1ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — the research cycle */
const pol1EFig1 = (o: { aria: string }): string => {
  const W = 860, H = 380
  const p: string[] = []
  p.push(pol1ETxt(430, 30, 'the research cycle: five moves, one loop', 13.5, c1E.ink, 'middle', '700'))
  const stages: Array<[number, string, string]> = [
    [110, '1. QUESTION', 'from puzzle to answerable form'],
    [290, '2. FRAME', 'concepts defined, hypotheses stated'],
    [470, '3. DESIGN', 'cases, sample, instruments'],
    [650, '4. EVIDENCE', 'collection and analysis'],
    [430, '5. VERDICT', 'claim graded, limits named'],
  ]
  for (const [x, big, small] of stages.slice(0, 4)) {
    p.push(pol1ERrect(x - 75, 80, 150, 80, 12, c1E.panel, c1E.green, 1.8))
    p.push(pol1ETxt(x, 108, big, 11.5, c1E.ink, 'middle', '700'))
    p.push(pol1ETxt(x, 130, small.slice(0, 26), 9, c1E.tealInk, 'middle'))
    p.push(pol1ETxt(x, 146, small.slice(26, 52), 9, c1E.tealInk, 'middle'))
  }
  p.push(pol1ERrect(295, 220, 270, 70, 12, c1E.panel2, c1E.orange, 1.8))
  p.push(pol1ETxt(430, 250, '5. VERDICT', 11.5, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(430, 272, 'claim graded, limits named', 9.5, c1E.tealInk, 'middle'))
  p.push(pol1ELine(185, 160, 185, 200, c1E.faint, 1.6, '6 4'))
  p.push(pol1ELine(185, 200, 675, 200, c1E.faint, 1.6, '6 4'))
  p.push(pol1ELine(675, 200, 675, 160, c1E.faint, 1.6, '6 4'))
  p.push(pol1ELine(545, 200, 430, 218, c1E.amber, 1.8))
  p.push(pol1ETxt(430, 330, 'the loop\u2019s law: the verdict\u2019s grade is fixed by the WEAKEST of the five moves', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(430, 356, '\u2014 which is why design, not statistics, is where research wins or loses', 12, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* B2 — the survey census worked */
const pol1EFig2 = (o: { aria: string }): string => {
  const W = 820, H = 420
  const p: string[] = []
  p.push(pol1ETxt(410, 30, 'the survey census: 800 population, 100 sampled, 85 usable', 13.5, c1E.ink, 'middle', '700'))
  const base = 280, scale = 2.2
  p.push(pol1ELine(90, base, 730, base, c1E.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [130, 800, 'population', c1E.panel, c1E.green],
    [360, 100, 'sample', c1E.teal],
    [560, 85, 'usable', c1E.orange],
  ]
  for (const [x, v, name, col, stroke] of bars) {
    const h = Math.max(v * scale, 8)
    p.push(pol1EBar(x, base - h, 120, h, col, stroke, 1.8))
    p.push(pol1ETxt(x + 60, base - h - 10, String(v), 12.5, c1E.ink, 'middle', '700'))
    p.push(pol1ETxt(x + 60, base + 22, name, 11.5, c1E.tealInk, 'middle'))
  }
  p.push(pol1ETxt(410, 340, 'sampling fraction = 100/800 = 12.5% \u00b7 response rate = 85/100 = 85%', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(410, 372, '100 − 85 = 15 non-respondents: the two numbers price DIFFERENT risks — coverage and silence', 12, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(410, 396, '\u2014 and the exam\u2019s honesty question asks which risk the claim forgot', 11.5, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* B3 — reliability vs validity */
const pol1EFig3 = (o: { aria: string }): string => {
  const W = 820, H = 400
  const p: string[] = []
  p.push(pol1ETxt(410, 30, 'reliability against validity: the target diagram', 13.5, c1E.ink, 'middle', '700'))
  const targets: Array<[number, string, string, string]> = [
    [180, 'RELIABLE, VALID', 'tight cluster on the bull', c1E.green],
    [410, 'RELIABLE, INVALID', 'tight cluster off the bull \u2014 agreement 0.9, wrong construct', c1E.amber],
    [640, 'NEITHER', 'scattered \u2014 noise as data', c1E.red],
  ]
  for (const [cx, big, small, col] of targets) {
    p.push(`<circle cx="${r1E(cx)}" cy="150" r="52" fill="none" stroke="${c1E.sep}" stroke-width="2"/>`)
    p.push(`<circle cx="${r1E(cx)}" cy="150" r="30" fill="none" stroke="${c1E.teal}" stroke-width="2"/>`)
    p.push(`<circle cx="${r1E(cx)}" cy="150" r="9" fill="${c1E.orange}"/>`)
    p.push(pol1ETxt(cx, 228, big, 11.5, col, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 26) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 3).forEach((l, k) => p.push(pol1ETxt(cx, 250 + k * 15, l, 9.5, c1E.tealInk, 'middle')))
  }
  p.push(pol1ETxt(410, 330, 'the exam\u2019s one-line law: reliability is CONSISTENCY; validity is TRUTH \u2014 and consistency', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(410, 354, 'toward the wrong target is precisely how bad measures look good', 12, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(410, 384, 'seat A\u2019s third face is the standing example: a consistent measure of reported', 11.5, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(410, 402, 'satisfaction may be reliably measuring the shaped want, not the real one', 11.5, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* B4 — the methods portfolio */
const pol1EFig4 = (o: { aria: string }): string => {
  const W = 860, H = 450
  const p: string[] = []
  p.push(pol1ETxt(430, 30, 'the methods portfolio: four instruments, four questions they answer', 13.5, c1E.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['SURVEY', 'what do many people say and do?', 'coverage; costs depth'],
    ['CASE STUDY', 'how does it work in THIS instance?', 'depth; costs breadth'],
    ['COMPARATIVE', 'what varies ACROSS cases?', 'pattern-finding; costs control'],
    ['FORMAL MODEL', 'what follows from the premises?', 'clarity; costs realism'],
  ]
  let ry = 70
  for (const [big, q, trade] of rows) {
    p.push(pol1ERrect(50, ry, 760, 70, 12, c1E.paper, c1E.green, 1.6))
    p.push(pol1ETxt(95, ry + 28, big, 12, c1E.ink, 'start', '700'))
    p.push(pol1ETxt(260, ry + 28, q, 11, c1E.tealInk, 'start'))
    p.push(pol1ETxt(620, ry + 28, trade, 10.5, c1E.orange, 'start', '700'))
    ry += 82
  }
  p.push(pol1ETxt(430, 420, 'the portfolio\u2019s law: no instrument answers every question \u2014 the design names which', 12.5, c1E.orange, 'middle', '700'))
  return pol1ESvg(W, H, o.aria, p)
}

/* S1 — the survey census arithmetic */
const pol1ESol1 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(pol1ETxt(390, 30, 'the survey census, priced: two fractions, two risks', 13.5, c1E.ink, 'middle', '700'))
  p.push(pol1ERrect(70, 70, 300, 170, 12, c1E.panel, c1E.green, 1.8))
  p.push(pol1ETxt(220, 100, 'COVERAGE', 12, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(220, 128, 'fraction = 100/800 = 12.5%', 11.5, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(220, 150, 'the risk: sampling bias \u2014', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(220, 168, 'WHO was left out of the 100?', 10.5, c1E.orange, 'middle'))
  p.push(pol1ERrect(410, 70, 300, 170, 12, c1E.panel2, c1E.amber, 1.8))
  p.push(pol1ETxt(560, 100, 'NON-RESPONSE', 12, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(560, 128, 'response rate = 85/100 = 85%', 11.5, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(560, 150, 'the risk: response bias \u2014', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(560, 168, 'WHO among the 100 stayed silent?', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(390, 290, 'the two biases compose: the claim\u2019s grade is the WORSE of the two \u2014', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(390, 314, 'and only the design memo can name which one bit', 12, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* S2 — the reliability/validity grid */
const pol1ESol2 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(pol1ETxt(400, 30, 'the measure audit: three instruments against the two keys', 13.5, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(180, 64, 'reliable?', 11, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(360, 64, 'valid?', 11, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(560, 64, 'verdict', 11, c1E.ink, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['re-test agreement 0.9, measures the intended construct', 'yes', 'yes', 'the good measure'],
    ['re-test agreement 0.9, measures the shaped want', 'yes', 'no', 'seat A\u2019s third-face trap'],
    ['interviewer\u2019s free-form notes, re-read differently', 'no', '?', 'no audit trail \u2014 unusable'],
  ]
  let ry = 90
  for (const [name, a, b, verdict] of rows) {
    p.push(pol1ERrect(50, ry, 700, 62, 10, c1E.paper, c1E.sep, 1.6))
    p.push(pol1ETxt(75, ry + 26, name, 10.5, c1E.ink, 'start'))
    p.push(pol1ETxt(180, ry + 48, a, 11.5, a === 'yes' ? c1E.green : c1E.red, 'middle', '700'))
    p.push(pol1ETxt(360, ry + 48, b, 11.5, b === 'yes' ? c1E.green : c1E.red, 'middle', '700'))
    p.push(pol1ETxt(560, ry + 40, verdict, 10.5, c1E.orange, 'middle', '700'))
    ry += 70
  }
  p.push(pol1ETxt(400, 330, 'the audit\u2019s law: the two keys are independent, and BOTH must be green', 12.5, c1E.orange, 'middle', '700'))
  return pol1ESvg(W, H, o.aria, p)
}

export const lessonPol1E: Lesson = {
  id: 'pol-research-methods',
  number: '1.5',
  title: 'Unit 2: Research Methodology and Methods',
  concepts: [
    'the research cycle',
    'hypothesis and variable',
    'survey method',
    'case study and comparative method',
    'reliability and validity',
    'sampling fraction and response rate',
    'quantitative-qualitative portfolio',
    'the design-first law',
  ],
  objectives: [
    'Walk the five-move research cycle and state the design-first law\u2019s reason',
    'Define hypothesis and variable, and build a 2\u00d72\u00d72 contingency frame',
    'Compute sampling fractions and response rates, and name the bias each prices',
    'Distinguish reliability from validity on the target diagram and audit instruments against both keys',
    'Match the survey, case study, comparative and formal methods to the questions each answers',
  ],
  prerequisites: ['pol-approaches-census', 'stat-populations-samples-data-types'],
  sources: ['ugc-net-ps-unit2', 'heywood-politics'],
  blocks: [
    { kind: 'heading', text: 'Why the methods lesson closes this chapter' },
    {
      kind: 'para',
      text: 'The chapter\u2019s four lessons have run the discipline\u2019s content \u2014 power\u2019s faces, authority\u2019s ground, the state\u2019s form, the approaches\u2019 census \u2014 and every one of them ended at the same door: the evidence question. Which face does a case exhibit? Which conversion failed? Which approach licenses the claim? The UGC-NET Political Science unit 2 answers by naming the craft itself: research methodology and methods \u2014 the design discipline that turns political questions into answerable ones. This lesson carries that unit\u2019s register as the chapter\u2019s closing instrument.',
    },
    {
      kind: 'para',
      text: 'The lesson\u2019s standing worked example is the chapter\u2019s own: the three faces of power are at bottom a METHODS dispute (the evidence each face demands), and the methods taught here price that dispute formally. The lesson also honours the shelf cross-reference: the statistical craft\u2019s deeper ground lives in the Mathematics shelf\u2019s statistics book \u2014 the prerequisite chip above names its first lesson \u2014 and this lesson stays at the political-method level: design, instruments, and the honesty standards.',
    },
    { kind: 'heading', text: 'The research cycle\u2019s five moves' },
    {
      kind: 'para',
      text: 'Every empirical study, however sophisticated, walks the same five moves. MOVE ONE \u2014 the question: a puzzle converted into an ANSWERABLE form (not \u201cis power bad?\u201d but \u201cdoes agency X shift council agendas?\u201d). MOVE TWO \u2014 the frame: concepts defined (what counts as \u201cshift\u201d?), hypotheses stated, variables named. MOVE THREE \u2014 the design: which cases, which sample, which instruments, measured how. MOVE FOUR \u2014 the evidence: collection and analysis. MOVE FIVE \u2014 the verdict: the claim stated with its GRADE and its limits. Figure 1 draws the cycle; its law is the lesson\u2019s spine.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The design-first law',
      text: 'The verdict\u2019s grade is fixed by the WEAKEST of the five moves. Thus, $\\text{claim grade} = \\min(\\text{question}, \\text{frame}, \\text{design}, \\text{evidence}, \\text{verdict honesty})$. No volume of statistics repairs a broken design \u2014 which is why design, not analysis, is where research wins or loses.',
    },
    {
      kind: 'figure',
      caption: 'The research cycle\u2019s five moves: question, frame, design, evidence, verdict \u2014 a loop, not a line. The cycle\u2019s law: the verdict\u2019s grade is the weakest move\u2019s.',
      svg: pol1EFig1({ aria: 'Five stage boxes in a loop: question, frame, design, evidence, verdict; footnote: the verdict\u2019s grade is fixed by the weakest of the five moves.' }),
    },
    { kind: 'heading', text: 'Hypotheses and variables' },
    {
      kind: 'para',
      text: 'The frame move\u2019s grammar is the hypothesis-and-variable pair, and the exam papers test both. A HYPOTHESIS is a stated, testable expectation \u2014 \u201ccouncils with open calendar rules table more motions\u201d \u2014 never a vibe. A VARIABLE is the concept made measurable: the calendar rule\u2019s openness (coded by the rule\u2019s published criteria), the motion count (the year\u2019s tabled motions). The variables\u2019 GRAMMAR: the independent variable is the presumed cause, the dependent the presumed effect, and the control variables are the rivals held constant or measured out.',
    },
    {
      kind: 'para',
      text: 'The contingency frame is the grammar\u2019s simplest instrument: variables crossed, cells counted. Our own instance: three binary variables \u2014 calendar openness (open/closed), committee gatekeeping (strong/weak), motion rate (high/low) \u2014 cross into a 2\u00d72\u00d72 design of EIGHT cells. Each cell is a COMBINATION the design must either observe or explain the absence of. The exam\u2019s favourite error: reading cell counts as causal proof without the frame\u2019s controls.',
    },
    { kind: 'heading', text: 'The survey census: two fractions, two risks' },
    {
      kind: 'para',
      text: 'The survey is the behavioural era\u2019s workhorse, and its arithmetic prices its two characteristic risks. The SAMPLING FRACTION \u2014 the sample over the population \u2014 prices COVERAGE: our census samples 100 from 800, a fraction of 12.5%; the risk is sampling BIAS (who was left out of the frame?). The RESPONSE RATE \u2014 the usable responses over the sample \u2014 prices NON-RESPONSE: our 85 usable from 100 is an 85% rate; the risk is response BIAS (who among the sampled stayed silent, and do they differ from those who answered?). Figure 2 draws both bars; the two fractions price DIFFERENT risks, and a claim that quotes one fraction while ignoring the other has skipped its own audit.',
    },
    {
      kind: 'figure',
      caption: 'The survey census: 800 population, 100 sampled, 85 usable \u2014 the fraction (12.5%) prices coverage, the rate (85%) prices non-response. The two numbers price DIFFERENT risks.',
      svg: pol1EFig2({ aria: 'Three bars: population 800, sample 100, usable 85; footnote: the fraction prices coverage and the rate prices non-response.' }),
    },
    { kind: 'heading', text: 'Reliability against validity' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two measure keys',
      text: 'A measure is RELIABLE when repeated applications agree (the consistency key) and VALID when it measures the construct it CLAIMS to measure (the truth key). Thus, $\\text{reliability} \\equiv \\text{consistency across repetitions} \\quad \\text{and} \\quad \\text{validity} \\equiv \\text{measuring the intended construct}$. The keys are independent: agreement can be perfect and the target wrong.',
    },
    {
      kind: 'para',
      text: 'The target diagram makes the distinction visible in one glance: a tight cluster on the bull is both; a tight cluster OFF the bull is reliable and invalid \u2014 agreement 0.9 aimed at the wrong construct; a scattered spray is neither. The lesson\u2019s standing example closes here: seat A\u2019s third face warned that a consistent measure of REPORTED satisfaction may reliably measure the shaped want rather than the real one \u2014 reliable, possibly invalid, exactly as the diagram\u2019s middle target shows. The instrument audit (Figure S2) runs three instruments against both keys.',
    },
    {
      kind: 'figure',
      caption: 'Reliability against validity on three targets: tight-on-bull (both keys green), tight-off-bull (reliable, invalid \u2014 the dangerous middle), and scattered (neither). Consistency toward the wrong target is how bad measures look good.',
      svg: pol1EFig3({ aria: 'Three target diagrams: a tight cluster on the bull, a tight cluster off the bull, and a scattered spray, with their verdicts beneath; footnote: reliability is consistency, validity is truth.' }),
    },
    { kind: 'heading', text: 'The methods portfolio' },
    {
      kind: 'para',
      text: 'The survey is one instrument among four the unit\u2019s register names. The SURVEY answers what many people say and do \u2014 coverage bought at depth\u2019s expense. The CASE STUDY answers how a thing works in THIS instance \u2014 depth bought at breadth\u2019s expense. The COMPARATIVE METHOD answers what varies ACROSS cases \u2014 pattern-finding bought at control\u2019s expense (comparing is not experimenting). The FORMAL MODEL answers what follows from stated premises \u2014 clarity bought at realism\u2019s expense. Figure 4 lays the portfolio; the design-first law applies to every row.',
    },
    {
      kind: 'para',
      text: 'The portfolio\u2019s law explains why the discipline\u2019s best work MIXES instruments by question, never by fashion. Seat A\u2019s three faces are the demonstration: the first face\u2019s roll-calls are survey-and-archive work; the second face\u2019s gate-tracing is case-study and comparative work; the third face\u2019s counterfactual wants need the converging-inference design that mixes all three. One instrument cannot price three layers \u2014 the design names which layer each instrument will price, and the verdict\u2019s grade is the weakest link\u2019s.',
    },
    {
      kind: 'derivation',
      title: 'Why design beats statistics in the grade race',
      statement: 'Claim: no analysis repairs a design\u2019s defect; the claim\u2019s grade is capped at the design\u2019s.',
      steps: [
        { label: 'The bias enters early', explanation: 'A sampling or measurement bias enters at the DESIGN move \u2014 before any data exist \u2014 and the collected numbers carry it invisibly.' },
        { label: 'Analysis cannot subtract bias', explanation: 'Statistical technique assumes the design\u2019s inputs are what they claim; no re-analysis un-biases a sample that missed the population.' },
        { label: 'The grade rule', explanation: 'Hence the claim\u2019s grade is capped at the weakest move: $\\text{grade} = \\min(\\text{all five})$ \\u2014 and the design is the move most biases enter.' },
      ],
      result: 'Hence design beats statistics in the grade race: the analysis multiplies the design\u2019s quality, never divides its defects. For example, the exam\u2019s one-line answer to \u201ccan a bigger sample fix a biased frame?\u201d is no \u2014 the bias scales with the sample.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the unit-2 register',
      text: 'UGC NET Political Science unit 2 (Research Methodology and Methods) asks the survey/case-study/comparative trio, hypothesis-variable grammar, the reliability-validity pair, and sampling arithmetic as standard numerics; CUET-UG asks the instruments as one-liners; UPSC case questions implicitly test the design-first law. The traps: treating reliability as sufficient (the middle target\u2019s trap), reading high response rates as bias immunity, and calling the comparative method experimental (comparing is not controlling).',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the research cycle\u2019s five moves \u2014 question, frame, design, evidence, verdict \u2014 loop, and the verdict\u2019s grade is the weakest move\u2019s. (ii) Hypotheses are stated, testable expectations; variables are the concepts made measurable; the 2\u00d72\u00d72 frame holds eight cells. (iii) The sampling fraction prices coverage; the response rate prices non-response \u2014 two fractions, two different biases. (iv) Reliability is consistency, validity is truth, and the keys are independent. (v) The portfolio: survey, case study, comparative method, formal model \u2014 each answering its own question at its own cost. (vi) Design beats statistics in the grade race. (vii) The faces\u2019 dispute was the methods dispute \u2014 the chapter\u2019s first lesson is its last lesson\u2019s standing example.',
    },
    {
      kind: 'example',
      title: 'The instrument audit, one line per row',
      statement: 'Audit three instruments against the two keys: (a) a re-test agreement of 0.9 measuring the intended construct; (b) the same agreement measuring the shaped want; (c) free-form interview notes re-read differently each time.',
      steps: [
        '(a) Reliable \u2713, valid \u2713 \u2014 the good measure.',
        '(b) Reliable \u2713, valid \u2715 \u2014 seat A\u2019s third-face trap: consistently measuring the wrong thing.',
        '(c) Neither \u2014 no audit trail: the free-form read cannot be repeated, so the keys cannot even be tested.',
        'The audit\u2019s law: both keys green, or the measure\u2019s verdict is downgraded.',
      ],
    },
    {
      kind: 'quiz',
      
    kind: 'quiz',
    title: 'Unit 2: Research Methodology and Methods \u2014 five questions',
    items: [
{
        q: 'The design-first law states that the verdict\u2019s grade is',
        options: [
'fixed by the WEAKEST of the five moves \u2014 question, frame, design, evidence, verdict honesty',
'raised by larger samples',
'the maximum of the five moves\u2019 grades',
'determined by the statistical software used',
'set by the funder\u2019s requirements',
      ],
        answer: 0,
        explain: 'The weakest-move rule: no analysis repairs a broken design, so the claim\u2019s grade is the minimum across the moves. Bigger samples (0) scale the design\u2019s bias, never divide it.',
      },
{
        q: 'A survey samples 100 from a population of 800 and obtains 85 usable responses. The sampling fraction and the response rate are, respectively',
        options: [
'8% and 85%',
'12.5% and 85%',
'12.5% and 15%',
'85% and 12.5%',
'100% and 85%',
      ],
        answer: 1,
        explain: 'Fraction = 100/800 = 12.5% (coverage); rate = 85/100 = 85% (non-response). Option (2) mistakes the non-response share (15%) for the rate; (3) swaps the two; (1) divides wrongly.',
      },
{
        q: 'An instrument whose repeated applications agree perfectly but measure the WRONG construct is',
        options: [
'both reliable and valid',
'valid but unreliable',
'reliable but invalid \u2014 the dangerous middle target',
'neither reliable nor valid',
'automatically valid by agreement',
      ],
        answer: 2,
        explain: 'Reliability is consistency; validity is truth \u2014 and the keys are independent. The tight-cluster-off-the-bull is exactly the case: agreement 0.9, wrong construct.',
      },
{
        q: 'The comparative method\u2019s honest trade-off is',
        options: [
'breadth at depth\u2019s expense',
'clarity at realism\u2019s expense',
'depth at breadth\u2019s expense',
'pattern-finding at control\u2019s expense \u2014 comparing is not experimenting',
'consistency at truth\u2019s expense',
      ],
        answer: 3,
        explain: 'Comparing cases finds patterns but cannot hold conditions fixed the way an experiment does. Breadth-at-depth (0) is the survey\u2019s trade; clarity-at-realism (2) is the formal model\u2019s; depth-at-breadth (3) is the case study\u2019s.',
      },
{
        q: 'In the 2\u00d72\u00d72 contingency frame (calendar openness \u00d7 gatekeeping \u00d7 motion rate), the number of cells is',
        options: [
'6 (the three variables added)',
'2 (the frame\u2019s two sides)',
'12 \u2014 three variables at four levels',
'undefined until the data arrive',
'8 \u2014 each variable\u2019s two levels multiply',
      ],
        answer: 4,
        explain: 'Binary variables MULTIPLY: 2 \u00d7 2 \u00d7 2 = 8 cells, each a combination the design must observe or explain the absence of. Adding (0) confuses the frame\u2019s grammar.',
      }
  ],
    },
    {
      kind: 'exercises',
    title: 'Unit 2: Research Methodology and Methods \u2014 exercise set',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Name the research cycle\u2019s five moves in order.',
            solution: [
              'Sol. The cycle\u2019s spine.',
              'Question \u2192 frame \u2192 design \u2192 evidence \u2192 verdict \u2014 a loop, not a line.',
              'The verdict feeds the next cycle\u2019s question.',
            ],
            answer: 'Question, frame, design, evidence, verdict.',
          },
          {
            q: 'Define reliability and validity in one line each, and state whether they are independent.',
            solution: [
              'Sol. The two measure keys.',
              'Reliability: repeated applications agree (consistency).',
              'Validity: the measure captures the construct it claims (truth).',
              'They are independent \u2014 agreement can aim at the wrong target.',
            ],
            answer: 'Consistency; truth; independent.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A hypothesis says \u201copen calendar rules raise motion counts\u201d. Name the independent variable, the dependent variable, and one control variable worth measuring.',
            solution: [
              'Sol. The frame\u2019s grammar.',
              'Independent: the calendar rule\u2019s openness (the presumed cause).',
              'Dependent: the year\u2019s tabled motion count (the presumed effect).',
              'Control candidates: council size, issue salience, committee resources \u2014 the rivals that could mimic the effect.',
            ],
            answer: 'Openness (IV); motion count (DV); size/salience as controls.',
          },
          {
            q: 'Compute the sampling fraction for a survey of 120 drawn from 960, and the response rate if 102 respond.',
            solution: [
              'Sol. Two fractions.',
              'Fraction: $120 \\div 960 = 12.5\\%$.',
              'Response rate: $102 \\div 120 = 85\\%$.',
              'Same numbers as the chapter\u2019s census \u2014 the fractions, not the totals, price the risks.',
            ],
            answer: '12.5%; 85%.',
          },
          {
            q: 'Match each to its instrument: (a) \u201chow does this committee actually gatekeep?\u201d; (b) \u201cwhat follows from the premises of rational choice?\u201d; (c) \u201cwhat do 1,200 respondents report?\u201d; (d) \u201cwhat varies across four councils?\u201d',
            solution: [
              'Sol. The portfolio\u2019s four rows.',
              '(a) Case study \u2014 depth in one instance.',
              '(b) Formal model \u2014 consequences of premises.',
              '(c) Survey \u2014 what many report.',
              '(d) Comparative method \u2014 variation across cases.',
            ],
            answer: '(a) case study; (b) formal model; (c) survey; (d) comparative.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A claim rests on an 85% response rate, but the 15% non-respondents were disproportionately from one district. Name the risk, the fraction that did NOT price it, and the repair.',
            solution: [
              'Sol. The response-bias diagnosis.',
              'The risk: RESPONSE BIAS \u2014 the silent district\u2019s voice is missing.',
              'The fraction that did not price it: the SAMPLING fraction (12.5% coverage) \u2014 coverage was fine; the silence came later.',
              'The repair: compare respondent and non-respondent profiles; re-weight or re-collect in the silent district.',
            ],
            answer: 'Response bias; the sampling fraction did not price it; profile-compare and re-collect.',
          },
          {
            q: 'Build the 2\u00d72\u00d72 frame\u2019s eight cells by naming one combination per cell (openness \u00d7 gatekeeping \u00d7 rate) for at least four cells.',
            solution: [
              'Sol. The grammar\u2019s cells.',
              'Cell (open, weak, high): the design\u2019s predicted high-rate cell.',
              'Cell (open, strong, low): the puzzle cell \u2014 openness defeated by gatekeeping.',
              'Cell (closed, weak, low): the no-demand cell \u2014 neither gate ever opened.',
              'Cell (closed, strong, high): the anomaly cell \u2014 motions arriving despite both gates.',
              'Each cell is a combination to observe or explain \u2014 the frame\u2019s full grammar.',
            ],
            answer: 'Eight cells; at least the predicted, puzzle, no-demand and anomaly cells named.',
          },
          {
            q: 'Why does the comparative method NOT establish causation the way an experiment does? State the missing element.',
            solution: [
              'Sol. The control gap.',
              'An experiment HOLDS everything constant except the manipulated variable.',
              'The comparative method observes cases that differ in many ways at once \u2014 the variation is found, not imposed.',
              'The missing element is CONTROL: rival explanations travel with the comparison unless the design explicitly prices them.',
            ],
            answer: 'Control \u2014 comparing is not controlling.',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Audit three instruments against both keys (as in the chapter\u2019s table) and state the verdict for each.',
            solution: [
              'Sol. The audit table.',
              'Agreement 0.9 on the intended construct: reliable \u2713, valid \u2713 \u2014 the good measure.',
              'Agreement 0.9 on the shaped want: reliable \u2713, valid \u2715 \u2014 seat A\u2019s trap; downgrade.',
              'Free-form notes re-read differently: neither test possible \u2014 no audit trail; unusable.',
              'Both keys green, or the verdict is downgraded \u2014 the audit\u2019s law.',
            ],
            answer: 'Green/green; green/cross; untestable \u2014 downgraded accordingly.',
            figures: [
              {
                caption: 'The measure audit: three instruments against reliability and validity, with the third-face trap in the middle row.',
                svg: pol1ESol2({ aria: 'An audit table: three instruments against the two keys with verdicts; footnote: both keys must be green.' }),
              },
            ],
          },
          {
            q: 'The chapter\u2019s three faces as a design problem: which INSTRUMENT from the portfolio would you pair with each face, and why is one instrument insufficient?',
            solution: [
              'Sol. The portfolio against the layers.',
              'First face: the survey and the archive \u2014 the decisions are countable.',
              'Second face: the case study and the comparative trace \u2014 the gates are institutional narratives.',
              'Third face: no single instrument \u2014 the counterfactual want needs converging inference (surveys, texts, natural experiments).',
              'One instrument is insufficient because the faces\u2019 evidence sits on three different layers \u2014 the portfolio\u2019s law.',
            ],
            answer: 'Survey-archive, case-comparative, converging mix \u2014 one instrument cannot price three layers.',
          },
          {
            q: 'A colleague says \u201cthe sample was random, so the finding is valid\u201d. Name the two keys the sentence conflates and the missing third question.',
            solution: [
              'Sol. The conflation.',
              'Randomness supports RELIABILITY\u2019s cousin (representative sampling) \u2014 not VALIDITY (measuring the right construct).',
              'The two keys conflated: consistency-of-selection versus truth-of-measurement.',
              'The missing third question: does the INSTRUMENT (the question wording, the coding) capture the construct? Random selection cannot fix a bad instrument.',
            ],
            answer: 'Sampling randomness is not validity; the instrument\u2019s truth is a separate audit.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Design the mixed-instrument study of council agenda bias: name two instruments, the layer each prices, and the design\u2019s weakest link.',
            solution: [
              'Sol. The design and its honest cap.',
              'Instrument one: the committee-calendar archive (a second-face case trace \u2014 which filings died).',
              'Instrument two: the resident survey with the unprompted-agenda question (pricing what concerns are ever FORMULATED \u2014 the third face\u2019s converging probe).',
              'The layers priced: the second face directly, the third face inferentially.',
              'The weakest link: the third face\u2019s inference \u2014 so the verdict\u2019s grade is C-grade on the third-face claim, honestly stated.',
            ],
            answer: 'Archive + survey; the third-face inference caps the grade \u2014 stated honestly.',
          },
          {
            q: 'Reconstruct how the chapter\u2019s five lessons each CONTRIBUTED a move to the research cycle \u2014 one sentence per lesson.',
            solution: [
              'Sol. The chapter as a methods course.',
              'Seat A\u2019s faces supplied the QUESTION grammar: what evidence each layer demands.',
              'Seat B\u2019s chain supplied the FRAME: authority and legitimacy as measurable beliefs.',
              'Seat C\u2019s quartet supplied the CASE definition: the state as the unit of analysis.',
              'Seat D\u2019s census supplied the PORTFOLIO: which approach licenses which question.',
              'This lesson supplies the DESIGN discipline that binds all four \u2014 the cycle\u2019s grammar, now owned.',
            ],
            answer: 'Question, frame, case, portfolio, design \u2014 five lessons, five moves.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'A team reports: \u201cour 90%-response survey of a random sample proves citizens are satisfied.\u201d Write the full audit: the two keys, the third-face caveat, and the verdict\u2019s grade with its reason.',
            solution: [
              'Sol. The full audit.',
              'Key one (reliability/coverage): a random sample with 90% response prices coverage and non-response well \u2014 the sampling ledger is green.',
              'Key two (validity): what INSTRUMENT measured \u201csatisfaction\u201d? If the instrument records reported satisfaction, it may reliably measure the SHAPED want \u2014 seat A\u2019s third-face caveat \u2014 so validity is unproven, not disproven.',
              'The caveat: the third face makes \u201creported satisfaction\u201d a contested proxy for the real want.',
              'The verdict\u2019s grade: B on the coverage claim, C on the satisfaction claim \u2014 the weakest link governs, and the honest report states both grades.',
            ],
            answer: 'Coverage green; satisfaction C-grade pending the validity audit \u2014 both grades stated.',
          },
          {
            q: 'Prove that the design-first law and seat A\u2019s three faces are the same principle at two levels, and state the principle\u2019s one-sentence name.',
            solution: [
              'Sol. The same principle, two levels.',
              'Seat A\u2019s lesson: each face\u2019s claim is only as strong as its evidence \u2014 the roll-call, the calendar, the counterfactual.',
              'This lesson\u2019s law: the verdict is only as strong as the weakest move.',
              'Both are the same rule \u2014 CLAIMS INHERIT THE GRADE OF THEIR WEAKEST EVIDENCE \u2014 applied to layers of theory (faces) and stages of method (moves).',
              'The name: the weakest-evidence principle \u2014 the discipline\u2019s honesty in one sentence.',
            ],
            answer: 'The weakest-evidence principle \u2014 one rule over faces and moves alike.',
          },
        ],
      },
    ],
    },
  ],
}
