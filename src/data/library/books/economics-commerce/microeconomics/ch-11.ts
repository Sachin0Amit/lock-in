import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 11: Applications and the Doorway
 *
 * LESSONS WRITTEN: 11.1 The Minimum-Wage Registers, 11.2 Price Supports, 11.3 The Auction Registers, 11.4 The Behavioural Doorway
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-minimum-wage-registers',
  number: '11.1',
  title: 'The Minimum-Wage Registers',
  concepts: [
    'minimum wage as a binding price floor',
    'competitive floor: employment loss and deadweight triangle',
    'monopsony: the flat supply segment',
    'two-regime result',
    'the min-rule under a binding floor',
    'difference-in-differences',
    'Code on Wages, 2019 and the floor wage',
    'e-Shram and the unorganized register',
  ],
  objectives: [
    'Compute the effect of a wage floor in a competitive labour market: new employment, unemployment and the deadweight triangle from linear demand and supply.',
    'Compute the monopsony optimum and show how a floor at or below the competitive wage raises both the wage and employment.',
    'State the two-regime result carefully and apply the min-rule for employment under a binding floor.',
    'Summarize the empirical literature on minimum wages qualitatively, separating the debated magnitude from the settled structure lesson.',
    'Describe the Indian minimum-wage architecture — the Code on Wages, 2019, state rates and e-Shram — factually, without invented statistics.',
  ],
  prerequisites: ['micro-the-benchmarks-distance', 'micro-the-monopsony-named'],
  blocks: [
    { kind: 'para', text: 'Few numbers in an economy are argued over like the minimum wage. A legal floor on the price of labour is at once the simplest policy in this book — one line of legislation — and the sharpest test of whether the speaker is using the right model. This lesson takes a single fast-food labour market and reads it twice: once through the competitive model the foundation book built in its Chapter 3, and once through the monopsony model of Lesson 8.4. The two readings disagree about jobs, and the disagreement is the point.' },
    { kind: 'para', text: 'The policy itself is one sentence: no employer may pay a wage below the statutory floor, written $\\bar w$. Everything else — who keeps a job, who queues, what happens to the wage bill, whether total surplus survives — depends on the structure of the labour market the floor lands in. That is why this closing chapter exists: applications are where the book\'s models stop being diagrams and start being checkable predictions.' },
    { kind: 'callout', tone: 'definition', title: 'Minimum wage (a binding price floor)', text: 'A **minimum wage** is a legally mandated lower bound on the wage an employer may pay for labour. The floor is said to be **binding** if it exceeds the wage at which the market would otherwise clear; only a binding floor changes behaviour, and its effects are read off the curves, never off intentions.' },
    { kind: 'para', text: 'Thus, a floor $\\bar w$ binds if and only if $\\bar w > w^{*}$, the competitive clearing wage. A floor at or below $w^{*}$ is inert: the market simply clears above it. Both registers of this lesson grow out of that one inequality.' },
    { kind: 'terms', items: [
      { term: 'Minimum wage', def: 'A legally mandated lower bound w̄ on the wage an employer may pay for labour; a price floor applied to the labour market.' },
      { term: 'Binding floor', def: 'A floor set above the market-clearing wage, so that it actually constrains the price; employment falls to the quantity demanded at the floor.' },
      { term: 'Surplus labour at the floor', def: 'The gap between labour supplied and labour demanded at a binding wage floor — workers willing to work at the floor who cannot find a job there.' },
      { term: 'Transfer at the floor', def: 'The extra pay, (w̄ − w*) × Lf, that moves from employers to the workers who keep their jobs under a binding floor; a redistribution of surplus, not a destruction of it.' },
      { term: 'Deadweight loss of a floor', def: 'The value of the worker–employer matches between floor employment and free-market employment that never happen; the triangle between the demand and supply curves over the lost jobs.' },
    ] },
    { kind: 'heading', text: 'The Competitive Register, Worked' },
    { kind: 'para', text: 'Take a fast-food labour market in one town — counter and kitchen staff across many independent outlets. Labour demand is $w = 120 - 2L$ and labour supply is $w = 20 + 2L$, the wage $w$ in ₹ thousands a month and employment $L$ in workers. Keep these two curves in view: the monopsony section reuses them exactly, so every number in the lesson comes from one small family of arithmetic.' },
    { kind: 'para', text: 'Each outlet takes the wage as given and hires until the value of the last worker equals that wage — the demand curve; this is the foundation book\'s Chapter 3 floor analysis with the wage in place of the rent. Equate demand to supply, $120 - 2L = 20 + 2L$, and the town clears at $L^{*} = 25$ workers and $w^{*} = 70$. Now the state floors the wage at $\\bar w = 90$, above the clearing wage. At 90 the outlets want only 15 workers while 35 would-be workers queue; the gap of 20 is unemployment created by the floor. And the 10 matches between $L = 15$ and $L = 25$ are jobs the town loses outright: on each, the outlet\'s value of the worker exceeded her reservation wage, and the floor made the hire illegal.' },
    { kind: 'equation', latex: 'L_{d}(\\bar w) = 60 - \\frac{\\bar w}{2}, \\qquad L_{s}(\\bar w) = \\frac{\\bar w - 20}{2}', note: 'the fast-food market inverted: employment demanded and labour supplied at any floor; at a floor of 90 the two read 15 and 35.' },
    { kind: 'derivation', title: 'The Competitive Floor in Numbers', statement: 'The free-market outcome of the fast-food town, and everything a floor of 90 does to it.', steps: [
      { label: 'Equate demand and supply', formula: '120 - 2L = 20 + 2L', explanation: 'the town clears where outlets want to hire exactly as many workers as offer themselves.' },
      { label: 'Solve for employment', formula: '100 = 4L \;\\Rightarrow\; L^{*} = 25', explanation: 'collect the $L$ terms and divide by four.' },
      { label: 'Recover the wage', formula: 'w^{*} = 120 - 2(25) = 70', explanation: 'read off the demand curve; supply returns the same 70, as it must.' },
      { label: 'Impose the floor', formula: '\\bar w = 90 > 70 = w^{*}', explanation: 'the floor exceeds the clearing wage, so it binds and the wage paid becomes 90.' },
      { label: 'Read quantity demanded', formula: '90 = 120 - 2L \;\\Rightarrow\; L_{d} = 15', explanation: 'outlets hire along their demand curve at the floored wage.' },
      { label: 'Read quantity supplied', formula: '90 = 20 + 2L \;\\Rightarrow\; L_{s} = 35', explanation: 'the higher wage pulls extra would-be workers into the queue.' },
      { label: 'Count the unemployment', formula: 'L_{s} - L_{d} = 35 - 15 = 20', explanation: 'twenty workers willing to work at 90 whom no outlet will hire at 90.' },
      { label: 'Close the triangle', formula: 'DWL = \\frac{1}{2} \\times 10 \\times 40 = 200', explanation: 'the lost matches run from $L = 15$ to $L = 25$; at $L = 15$ demand stands at 90 and supply at 50, so the triangle\'s legs are 10 jobs and 40 of wage.' },
    ], result: 'Free market: $L^{*} = 25$, $w^{*} = 70$. At the floor of 90: 15 employed, 35 willing, 20 unemployed, 10 matches destroyed, and a deadweight loss of 200 ₹-thousand a month.' },
    { kind: 'para', text: 'Notice what the floor does and does not do. It redistributes before it destroys: the 15 job-keepers now earn 20 more each, so 300 ₹-thousand a month moves from employers to their workers. Against that transfer stands the 200 ₹-thousand-a-month triangle — matches whose value exceeded their cost, made illegal. Workers can still gain on net in this example, because the transfer is larger than their share of the triangle; the full accounting is Example 1.' },
    { kind: 'example', title: 'The competitive floor, fully accounted', steps: [
      'Set up: demand $w = 120 - 2L$, supply $w = 20 + 2L$, free market $(25, 70)$, floor 90, employment 15.',
      'Count the transfer: each of the 15 job-keepers gains $90 - 70 = 20$, so $15 \\times 20 = 300$ ₹-thousand a month leaves employers.',
      'Price the lost worker surplus: between $L = 15$ and $L = 25$ the old wage 70 sat above a supply curve rising from 50 to 70, area $\\frac{1}{2} \\times 10 \\times 20 = 100$.',
      'Price the lost employer surplus: over the same range demand ran from 90 down to 70 above that wage, area $\\frac{1}{2} \\times 10 \\times 20 = 100$.',
      'Check against the direct triangle: at $L = 15$ the curves stand $90 - 50 = 40$ apart, and $\\frac{1}{2} \\times 10 \\times 40 = 200 = 100 + 100$.',
      'Net each side: workers $+300 - 100 = +200$; employers $-300 - 100 = -400$.',
      'Hence the floor raises each surviving monthly wage by 20, destroys 10 jobs, idles 20 workers, and burns 200 ₹-thousand of surplus.',
    ], answer: 'Employers −400, workers +200, net −200 ₹-thousand a month; the net is exactly the deadweight triangle.' },
    { kind: 'callout', tone: 'warn', title: 'The rectangle is not the loss', text: 'The 300 that moves from employers to job-keepers is a **transfer**, not a deadweight loss — the town still has that value, it has merely moved. The loss is only the triangle between the curves over the destroyed jobs. An answer that calls the transfer inefficiency has confused redistribution with destruction, and examiners deduct for exactly that.' },
    { kind: 'heading', text: 'The Monopsony Register, Worked' },
    { kind: 'para', text: 'Now change nothing about the curves and everything about the town. Lesson 8.4 named this market a monopsony: one mill, one employer, the whole labour supply curve to itself. The mill cannot hire one more worker at the old wage — attracting the 17th worker means raising the pay of all 16 before her — so the cost of the marginal hire runs above the supply curve. With supply $w = 20 + 2L$ the wage bill is $20L + 2L^{2}$, and the marginal factor cost is $MFC = 20 + 4L$, twice as steep.' },
    { kind: 'para', text: 'The mill hires where the demand curve meets MFC, not where it meets supply. Solve $20 + 4L = 120 - 2L$ to get $L \\approx 16.7$ — fewer than the competitive 25 — while paying the supply-curve wage $w \\approx 53.3$, far below the 86.7 that worker is worth to the mill. That mark-down is exactly the wedge a minimum wage can attack, and the derivation below shows what happens when it does.' },
    { kind: 'derivation', title: 'The Mill Town Under a Floor of 70', statement: 'The monopsony optimum of Lesson 8.4, and the effect of flooring the mill town at 70.', steps: [
      { label: 'State the curves', formula: 'w = 20 + 2L \;\\Rightarrow\; MFC = 20 + 4L', explanation: 'one employer faces the whole supply, so the marginal hire bids up everyone on the payroll.' },
      { label: 'Hire where demand meets MFC', formula: '20 + 4L = 120 - 2L \;\\Rightarrow\; L_{m} \\approx 16.7', explanation: 'the monopsony condition: the value of the last worker equals her marginal factor cost, not her wage.' },
      { label: 'Pay the supply wage', formula: 'w_{m} = 20 + 2(16.7) \\approx 53.3', explanation: 'the mill pays only what hiring 16.7 workers requires, not the 86.7 the last of them is worth.' },
      { label: 'Floor the town at 70', formula: 'MFC = 70 \\quad \\text{for} \\quad L \\le 25', explanation: 'the mill can hire any number up to the 25 supplied at 70 without bidding anyone up — its supply is flat at 70.' },
      { label: 'Hire along the flat segment', formula: '120 - 2L = 70 \;\\Rightarrow\; L = 25', explanation: 'with marginal cost fixed at 70, the mill equates the value of a worker to 70 and stops at the competitive employment.' },
      { label: 'Check for a queue', formula: 'L_{s}(70) = 25 = L_{f}', explanation: 'exactly 25 workers offer themselves at 70, so the floor creates no unemployment here.' },
    ], result: 'Monopsony alone: $L \\approx 16.7$, $w \\approx 53.3$. Under the floor of 70: $L = 25$, $w = 70$ — wage and employment rise together, landing exactly on the competitive point.' },
    { kind: 'para', text: 'Read that result slowly, because it is the most counter-intuitive line in the book. The floor of 70 sits exactly at the competitive wage and would therefore leave the competitive town untouched — yet in the mill town it raises the wage from 53.3 to 70 and employment from 16.7 to 25. Nothing is taken from workers; the mill\'s mark-down is squeezed from above, and the town lands on the efficient point. Here the minimum wage does not distort a competitive market — it repairs a distorted one.' },
    { kind: 'example', title: 'The mill town under a floor of 70', steps: [
      'Set up: with no floor the mill solves $20 + 4L = 120 - 2L$, so $L_{m} \\approx 16.7$ at $w_{m} \\approx 53.3$.',
      'Flatten: under the floor of 70 the marginal cost of every hire up to $L_{s}(70) = 25$ is a constant 70.',
      'Compare at the old hire point: at $L = 16.7$ a worker is worth 86.7 but costs 70, so the mill keeps hiring.',
      'Stop where worth equals cost: $120 - 2L = 70$ gives $L = 25$, all hired at 70.',
      'Compare baselines: employment rises from 16.7 to 25 and the wage from 53.3 to 70 — both move up together.',
      'Check the competitive town: the same floor of 70 equals its equilibrium wage, so it changes nothing there.',
      'Hence one policy number is a job-destroyer in one register and a job-repairer in the other.',
    ], answer: 'The floor of 70 lifts the mill town from (16.7, 53.3) to (25, 70) and leaves the competitive town at (25, 70) unchanged.' },
    { kind: 'formula', name: 'Monopsony under a wage floor', latex: 'MFC = \\bar w \\quad \\text{for} \\quad L \\le L_{s}(\\bar w)', note: 'a floor flattens the supply the monopsonist faces: hire out to where demand equals the floor, never past the quantity supplied at the floor.' },
    { kind: 'terms', items: [
      { term: 'Monopsony', def: 'A market with a single buyer; in a labour market, one employer facing the whole upward-sloping supply curve of a company town (Lesson 8.4).' },
      { term: 'Marginal factor cost (MFC)', def: 'The addition to the total wage bill from hiring one more worker; with supply w = a + bL, MFC = a + 2bL rises twice as fast as the wage.' },
      { term: 'Flat supply segment', def: 'Under a binding floor, the horizontal stretch of supply the monopsonist faces: any hiring up to the quantity supplied at the floor leaves the wage at the floor.' },
      { term: 'Two-regime result', def: 'The same statutory floor can cut employment in a competitive labour market and raise it under monopsony; the effect of a floor depends on market structure, not on the floor alone.' },
    ] },
    { kind: 'heading', text: 'The Two-Regime Result, Stated Carefully' },
    { kind: 'para', text: 'Put the two readings side by side, as the two-panel figure below does. In the competitive register, a floor at 90 walks the town down its demand curve from 25 workers at a wage of 70 to 15 at 90: fewer jobs at a higher wage, twenty in the queue. In the monopsony register, a floor at 70 turns the mill\'s supply curve into a flat segment and the mill rides out along its demand curve from 16.7 at 53.3 to 25 at 70: more jobs at a higher wage, nobody queuing. Same instrument, opposite signs on employment — that is the two-regime result.' },
    { kind: 'para', text: 'Stated carefully, it has three parts. First, in a competitive labour market any floor above the equilibrium wage cuts employment, and any floor at or below it is inert. Second, under monopsony a floor anywhere between the monopsony wage and the competitive wage raises both wage and employment, with the gain largest at the top of the corridor: employment peaks, at 25 here, exactly at the competitive wage. Third, a floor above the competitive wage cuts employment under monopsony too, because the flat segment then ends short of the demand curve\'s crossing and the demand curve governs again — the floor of 90 would take the mill town from 16.7 down to 15.' },
    { kind: 'para', text: 'For example, walk one floor level at a time through the two towns:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      'A floor of 50 sits below the mill\'s own wage of 53.3 — inert in both towns: the competitive town clears at 70, and the mill was already paying more than 50.',
      'A floor of 60 still sits below the competitive wage — the competitive town ignores it; the mill\'s employment rises from 16.7 to 20, the whole quantity supplied at 60.',
      'A floor of 70 equals the competitive wage — the competitive town is untouched; the mill town reaches the full competitive point, 25 workers at 70.',
      'A floor of 90 sits above it — both towns fall to 15, the quantity demanded at 90, and both carry a queue of 20.',
    ] },
    { kind: 'derivation', title: 'One Rule for Both Structures', statement: 'For any floor at or above the monopsony wage, employment under a binding floor is the same expression in either structure.', steps: [
      { label: 'State the competitive rule', formula: 'L_{f} = \\min\{ L_{d}(\\bar w), L_{s}(\\bar w) \}', explanation: 'at a floor above the clearing wage, outlets hire the quantity demanded and the queue supplies the difference.' },
      { label: 'Flatten the monopsonist\'s supply', formula: 'MFC = \\bar w \\quad \\text{for} \\quad L \\le L_{s}(\\bar w)', explanation: 'the single employer can hire any number up to the quantity supplied at the floor without bidding the wage up.' },
      { label: 'Hire inside the flat segment', formula: 'L = L_{d}(\\bar w) \\quad \\text{if} \\quad L_{d}(\\bar w) \\le L_{s}(\\bar w)', explanation: 'the mill equates the value of a worker with the flat marginal cost — the case of floors at or above the competitive wage, such as 90 here.' },
      { label: 'Or take the whole segment', formula: 'L = L_{s}(\\bar w) \\quad \\text{if} \\quad L_{d}(\\bar w) > L_{s}(\\bar w)', explanation: 'if workers are still worth more than the floor when the segment runs out, the mill hires all it can at the floor — the corridor between the monopsony and competitive wages, such as 60 here.' },
      { label: 'Combine the branches', formula: 'L_{f} = \\min\{ L_{d}(\\bar w), L_{s}(\\bar w) \}', explanation: 'the two monopsony branches assemble into the competitive rule; below the monopsony wage a floor is simply inert.' },
    ], result: 'Under any floor at or above the monopsony wage, employment is $L_{f} = \\min\{L_{d}(\\bar w), L_{s}(\\bar w)\}$ in either structure — at 90 both towns get $\\min\{15, 35\} = 15$. The regimes differ in their baselines, not in the rule.' },
    { kind: 'figure', caption: 'The two registers of one wage floor. Panel (a): the competitive fast-food market — demand crosses supply at E (25, 70); a floor of 90 cuts employment to 15 at A, on the demand curve, while 35 workers queue at B, on the supply curve: 20 unemployed and a deadweight triangle of 200 between the curves over the 10 lost jobs. Panel (b): the same curves read as a mill town\'s monopsony — the mill hires 16.7 at M, on demand, but pays only 53.3, the square on supply; a floor of 70 flattens supply up to 25 workers, and the mill rides its demand curve out to M′ — employment rises. Note the floor segment ends where it meets the supply curve: beyond 25 workers the mill would have to bid wages up again.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 400" role="img" aria-label="Two-panel comparison: a wage floor cuts employment in a competitive labour market and raises employment in a monopsony" style="width:100%;height:auto"><g font-family="system-ui, sans-serif"><text x="100" y="26" font-size="13" font-weight="600" fill="#059669">(a) Competitive market — floor 90</text><text x="8" y="46" font-size="10.5" fill="#1e293b">w (₹ thousand / month)</text><line x1="100" y1="55" x2="100" y2="320" stroke="#2563eb" stroke-width="1.6"/><line x1="100" y1="320" x2="410" y2="320" stroke="#2563eb" stroke-width="1.6"/><text x="255" y="354" font-size="10.5" fill="#1e293b" text-anchor="middle">L (workers)</text><line x1="100" y1="80" x2="400" y2="240" stroke="#dc2626" stroke-width="2.4"/><line x1="100" y1="280" x2="400" y2="120" stroke="#2563eb" stroke-width="2.4"/><text x="106" y="73" font-size="10.5" fill="#dc2626">D: w = 120 − 2L</text><text x="106" y="310" font-size="10.5" fill="#1e293b">S: w = 20 + 2L</text><line x1="100" y1="140" x2="400" y2="140" stroke="#d97706" stroke-width="2" stroke-dasharray="7 4"/><text x="104" y="132" font-size="11" font-weight="600" fill="#d97706">floor = 90</text><polygon points="212.5,140 212.5,220 287.5,180" fill="#e2e8f0" fill-opacity="0.85" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 3"/><text x="237" y="196" font-size="11" font-weight="600" fill="#7c3aed" text-anchor="middle">DWL</text><line x1="212.5" y1="140" x2="352.5" y2="140" stroke="#7c3aed" stroke-width="4" opacity="0.85"/><text x="296" y="131" font-size="11" font-weight="600" fill="#7c3aed">20 unemployed</text><line x1="212.5" y1="224" x2="212.5" y2="317" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="287.5" y1="186" x2="287.5" y2="317" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="352.5" y1="146" x2="352.5" y2="317" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="108" y1="180" x2="206" y2="180" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="100" y1="180" x2="107" y2="180" stroke="#2563eb" stroke-width="1.4"/><circle cx="287.5" cy="180" r="4" fill="#1e293b"/><text x="287.5" y="168" font-size="11" font-weight="600" fill="#1e293b" text-anchor="middle">E</text><circle cx="212.5" cy="140" r="4" fill="#7c3aed"/><circle cx="352.5" cy="140" r="4" fill="#7c3aed"/><line x1="212.5" y1="320" x2="212.5" y2="326" stroke="#2563eb" stroke-width="1.4"/><line x1="287.5" y1="320" x2="287.5" y2="326" stroke="#2563eb" stroke-width="1.4"/><line x1="352.5" y1="320" x2="352.5" y2="326" stroke="#2563eb" stroke-width="1.4"/><text x="212.5" y="338" font-size="10.5" fill="#1e293b" text-anchor="middle">15</text><text x="287.5" y="338" font-size="10.5" fill="#1e293b" text-anchor="middle">25</text><text x="352.5" y="338" font-size="10.5" fill="#1e293b" text-anchor="middle">35</text><text x="94" y="144" font-size="10.5" fill="#1e293b" text-anchor="end">90</text><text x="94" y="184" font-size="10.5" fill="#1e293b" text-anchor="end">70</text><text x="480" y="26" font-size="13" font-weight="600" fill="#059669">(b) Monopsony — floor 70</text><text x="478" y="46" font-size="10.5" fill="#1e293b" text-anchor="end">w (₹ thousand / month)</text><line x1="480" y1="55" x2="480" y2="320" stroke="#2563eb" stroke-width="1.6"/><line x1="480" y1="320" x2="790" y2="320" stroke="#2563eb" stroke-width="1.6"/><text x="635" y="354" font-size="10.5" fill="#1e293b" text-anchor="middle">L (workers)</text><line x1="480" y1="80" x2="780" y2="240" stroke="#dc2626" stroke-width="2.4"/><line x1="480" y1="280" x2="780" y2="120" stroke="#2563eb" stroke-width="2.4"/><line x1="480" y1="280" x2="686.25" y2="60" stroke="#7c3aed" stroke-width="2.4"/><text x="486" y="73" font-size="10.5" fill="#dc2626">D: w = 120 − 2L</text><text x="486" y="310" font-size="10.5" fill="#1e293b">S: w = 20 + 2L</text><text x="694" y="100" font-size="10.5" fill="#7c3aed">MFC: w = 20 + 4L</text><line x1="480" y1="180" x2="667.5" y2="180" stroke="#d97706" stroke-width="2" stroke-dasharray="7 4"/><text x="486" y="197" font-size="11" font-weight="600" fill="#d97706">floor = 70</text><rect x="605" y="240" width="62.5" height="77" fill="#e2e8f0" opacity="0.55"/><line x1="605" y1="152" x2="605" y2="205" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="488" y1="213.3" x2="601" y2="213.3" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="480" y1="213.3" x2="486" y2="213.3" stroke="#2563eb" stroke-width="1.4"/><line x1="605" y1="218" x2="605" y2="317" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="667.5" y1="186" x2="667.5" y2="317" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="605" cy="146.7" r="4" fill="#1e293b"/><text x="605" y="136" font-size="11" font-weight="600" fill="#1e293b" text-anchor="middle">M</text><rect x="601" y="209.3" width="8" height="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><circle cx="667.5" cy="180" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.4"/><text x="690" y="216" font-size="11" font-weight="600" fill="#1e293b">M′ (25, 70)</text><line x1="612" y1="304" x2="653" y2="304" stroke="#334155" stroke-width="1.8"/><path d="M653,300 L664,304 L653,308 Z" fill="#334155"/><line x1="605" y1="320" x2="605" y2="326" stroke="#2563eb" stroke-width="1.4"/><line x1="667.5" y1="320" x2="667.5" y2="326" stroke="#2563eb" stroke-width="1.4"/><text x="605" y="338" font-size="10.5" fill="#1e293b" text-anchor="middle">16.7</text><text x="667.5" y="338" font-size="10.5" fill="#1e293b" text-anchor="middle">25</text><text x="474" y="184" font-size="10.5" fill="#1e293b" text-anchor="end">70</text><text x="474" y="217" font-size="10.5" fill="#1e293b" text-anchor="end">53.3</text></g></svg>' },
    { kind: 'figure', caption: 'The wage–employment ledger: four readings of one set of curves. Read the employment column — 25, 15, 16.7, 25 — and the two-regime result needs no theory: the floor of 90 takes the competitive town down 10 jobs and burns a 200 triangle, while the floor of 70 takes the mill town up 8.3 jobs to exactly the competitive point, with nobody queuing. The wage column tells the same story: 90 paid to fewer workers, 53.3 marked down by power, 70 restored by the floor.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 310" role="img" aria-label="Ledger table comparing four readings: competitive market with and without a floor, monopsony with and without a floor" style="width:100%;height:auto"><g font-family="system-ui, sans-serif"><text x="8" y="30" font-size="12.5" font-weight="600" fill="#059669">The wage–employment ledger (workers; wage in ₹ thousand per month)</text><rect x="8" y="40" width="824" height="50" fill="#334155"/><rect x="8" y="90" width="824" height="50" fill="#ffffff"/><rect x="8" y="140" width="824" height="50" fill="#e2e8f0"/><rect x="8" y="190" width="824" height="50" fill="#ffffff"/><rect x="8" y="240" width="824" height="50" fill="#e2e8f0"/><rect x="8" y="40" width="824" height="250" fill="none" stroke="#334155" stroke-width="1.8"/><g stroke="#94a3b8" stroke-width="1.4"><line x1="8" y1="90" x2="832" y2="90"/><line x1="8" y1="140" x2="832" y2="140"/><line x1="8" y1="190" x2="832" y2="190"/><line x1="8" y1="240" x2="832" y2="240"/><line x1="300" y1="40" x2="300" y2="290"/><line x1="400" y1="40" x2="400" y2="290"/><line x1="500" y1="40" x2="500" y2="290"/><line x1="620" y1="40" x2="620" y2="290"/></g><g font-size="12" font-weight="600" fill="#ffffff" text-anchor="middle"><text x="154" y="69">Reading</text><text x="350" y="69">Employment L</text><text x="450" y="69">Wage w</text><text x="560" y="69">Unemployed</text><text x="726" y="69">What changes</text></g><g font-size="12.5" fill="#1e293b"><text x="20" y="119">Competitive market, no floor</text><text x="350" y="119" text-anchor="middle">25</text><text x="450" y="119" text-anchor="middle">70</text><text x="560" y="119" text-anchor="middle">—</text><text x="726" y="119" text-anchor="middle">the benchmark</text><text x="20" y="169">Competitive market, floor 90</text><text x="350" y="169" text-anchor="middle" fill="#dc2626" font-weight="700">15</text><text x="450" y="169" text-anchor="middle">90</text><text x="560" y="169" text-anchor="middle">20</text><text x="726" y="169" text-anchor="middle">10 jobs lost, DWL 200</text><text x="20" y="219">Monopsony, no floor</text><text x="350" y="219" text-anchor="middle">16.7</text><text x="450" y="219" text-anchor="middle">53.3</text><text x="560" y="219" text-anchor="middle">—</text><text x="726" y="219" text-anchor="middle">wage and jobs below benchmark</text><text x="20" y="269">Monopsony, floor 70</text><text x="350" y="269" text-anchor="middle" fill="#2563eb" font-weight="700">25</text><text x="450" y="269" text-anchor="middle">70</text><text x="560" y="269" text-anchor="middle">0</text><text x="726" y="269" text-anchor="middle">jobs rise by 8.3</text></g></g></svg>' },
    { kind: 'para', text: 'The ledger above fixes the four numbers a complete answer should quote. Notice, too, that the floor of 90 really is paid — floors bind on wages — but to fewer workers; and that the mill\'s 53.3 is a mark-down of power, restored to 70 by the very instrument that damages the competitive town once it is set above 70.' },
    { kind: 'formula', name: 'Employment under a wage floor (the min-rule)', latex: 'L_{f} = \\min\{ L_{d}(\\bar w),\; L_{s}(\\bar w) \}', note: 'valid for a binding floor in a competitive market and for any floor at or above the monopsony wage in a monopsony; the structures differ in their baselines.' },
    { kind: 'formula', name: 'Deadweight loss of a binding wage floor', latex: 'DWL = \\frac{1}{2} \\times (L^{*} - L_{f}) \\times \\left( w_{d}(L_{f}) - w_{s}(L_{f}) \\right)', note: 'the triangle between the demand and supply curves over the destroyed jobs; here half of 10 jobs times the 40 wage gap at L = 15.' },
    { kind: 'callout', tone: 'insight', title: 'The structure lesson', text: 'The minimum wage is not a policy with one effect. In the competitive register it is a job-destroyer whose honest defence is redistribution; in the monopsony register it is a correction that can raise wage and employment together, up to the competitive point. When a debater asserts the effect of a minimum wage, the complete reply is a question: which structure is this labour market in?' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style: the two-panel answer', text: 'University and UGC-NET-style questions hand you one pair of curves and ask for the floor effect under competition and under monopsony. The full-mark answer carries four numbers — both baselines, both floor outcomes — states the two-regime result in one sentence, and names where the corridor of usefulness ends: at the competitive wage. The ledger above is the shape to copy under exam pressure.' },
    { kind: 'heading', text: 'The Empirical Register, Named Honestly' },
    { kind: 'para', text: 'If the theory gives two answers, only data can say which register a labour market is in — and the minimum wage became the most studied question in empirical economics precisely because the answer was in doubt. The famous opening move came in 1994, when David Card and Alan Krueger studied fast-food restaurants in New Jersey, where the minimum wage had risen in 1992, against similar restaurants just across the river in Pennsylvania, where it had not. Compare the change on the treated side with the change on the control side — the difference-in-differences idea — and their finding was, against the simplest competitive reading, that employment in the treated restaurants did not fall.' },
    { kind: 'para', text: 'That finding started the modern argument rather than ending it. Re-examinations with payroll data challenged the original numbers; studies of floors pushed far above prevailing local wages found clearer negative effects; and the measured magnitude of employment effects for moderate floors is debated to this day. What is no longer debated is the structure lesson just derived: the competitive prediction of automatic job loss is not a universal fact, and employer wage-setting power — monopsony in the loose, modern sense of Lesson 8.4 — is a live explanation for why moderate floors often cost few jobs.' },
    { kind: 'callout', tone: 'historical', title: 'The burger benchmark', text: 'The 1994 Card–Krueger study of fast-food restaurants in New Jersey and eastern Pennsylvania made a telephone survey of burger outlets the most argued-about dataset of a generation, and it moved the monopsony explanation of low-wage labour markets from heresy toward textbook. The episode became a founding story of the shift toward research designs — difference-in-differences among them — that let observational data answer causal questions.' },
    { kind: 'table', caption: 'The empirical register, summarized honestly', head: ['Strand of evidence', 'What it does', 'What it supports'], rows: [
      ['Border designs on low-wage outlets, from 1994 onward', 'Compare a state that raises its floor with a neighbour that does not', 'Employment effects of moderate floors are often small, sometimes near zero — not the large losses the pure competitive model predicts'],
      ['Studies of high floors', 'Track cities and states that set floors far above prevailing local wages', 'Clearer negative employment effects when the floor is high relative to the local wage level'],
      ['Monopsony-based explanations', 'Ask whether employers face upward-sloping labour supply and set wages below the value of the marginal worker', 'Where wage-setting power is real, moderate floors can raise employment — the two-regime result in the field'],
      ['The overall verdict', 'Many studies, many countries, many methods', 'Magnitudes are debated; the structure lesson — that the answer depends on market structure — is not'],
    ] },
    { kind: 'terms', items: [
      { term: 'Difference-in-differences', def: 'An empirical design that compares the change in a treated group with the change in an untreated control group over the same period, attributing the difference to the treatment.' },
      { term: 'Floor wage (India)', def: 'The national floor on minimum wages provided for by the Code on Wages, 2019, notified by the central government; no state may fix its minimum wages below it.' },
      { term: 'e-Shram', def: 'India\'s national register of unorganised-sector workers, seeded in 2021 by the Ministry of Labour and Employment, connecting each worker to a universal account number for welfare delivery.' },
    ] },
    { kind: 'heading', text: 'The Indian Register' },
    { kind: 'para', text: 'India has floor legislation as old as the Republic\'s labour law and as new as a phone in a worker\'s pocket. The Minimum Wages Act of 1948 allowed both the Union and the states to fix minimum wages for listed employments; the Code on Wages, 2019 consolidates that Act with three other wage laws and writes a national architecture into statute: the central government notifies a **floor wage**, and no state may fix its minimum wages below it. Above the floor the states set their own rates — Kerala\'s notified minimum is among the higher ones, and rates are revised by notification — so there is no single number called the Indian minimum wage, but a family of state rates above a national floor.' },
    { kind: 'para', text: 'The harder question is reach. A large majority of Indian workers are in the unorganized sector — farm labour, construction crews, home-based work, street vending — where there is no payroll to inspect and no payslip against which a rate can be enforced. The e-Shram portal, seeded by the Ministry of Labour and Employment in 2021, registers unorganised-sector workers in a national database and issues each a universal account number meant to connect them to welfare schemes. The debate it feeds is exactly the gap this lesson\'s diagrams abstract away: a floor is only as real as the register that can see the worker it claims to protect. In the language of the lesson, India contains both registers side by side — formal markets where a floor behaves like panel (a), and towns and trades where one employer\'s power makes it behave like panel (b).' },
    { kind: 'para', text: 'That is the honest close of the arithmetic. The numbers in this lesson are computed; which register a given worker stands in is an empirical and administrative question. The theory\'s job — done — was to prove that the answer depends on structure. The data\'s job — unfinished, actively argued — is to say which structure, where, and for whom.' },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'In the competitive fast-food market of the lesson (demand w = 120 − 2L, supply w = 20 + 2L), a floor at 80 leaves how many workers employed?', options: ['15', '20', '25', '35'], answer: 1, explain: 'Outlets hire along the demand curve at the floor: 120 − 2L = 80 gives L = 20. Supply at 80 is 30, so 10 queue, but employment is demand-determined. 15 is the employment at a floor of 90; 25 is the no-floor level; 35 is the quantity supplied at a floor of 90, not 80.' },
      { q: 'The mill-town monopsony of the lesson (supply w = 20 + 2L, so MFC = 20 + 4L; demand w = 120 − 2L) faces a floor of 60. Employment is:', options: ['16.7 workers', '20 workers', '25 workers', '30 workers'], answer: 1, explain: 'The flat supply at 60 runs out when the quantity supplied reaches 20; at that kink a worker is still worth 120 − 40 = 80, above 60, so the mill hires the entire flat segment: 20 workers. 16.7 is the no-floor monopsony; 25 needs a floor of 70; 30 is where demand equals 60, but only 20 workers offer themselves at 60.' },
      { q: 'A minimum wage set exactly at the competitive equilibrium wage of a competitive labour market will:', options: ['raise employment by attracting new workers', 'cut employment to the quantity demanded at the floor', 'leave the market at its equilibrium', 'create unemployment equal to the quantity supplied at the floor'], answer: 2, explain: 'A floor equal to the clearing wage does not bind: the equilibrium already satisfies it, so the wage, employment and the queue are all unchanged. The other options describe a floor set above the equilibrium; a floor below it would be equally inert.' },
      { q: 'In the lesson\'s competitive fast-food market, which statement about the floor at 90 is honest?', options: ['The transfer of 300 is itself the deadweight loss', 'The transfer is 300 and the deadweight loss is a further 200', 'The deadweight loss is 100, all of it borne by workers', 'The deadweight loss is 400, the employers\' entire loss'], answer: 1, explain: 'The 15 job-keepers gain 15 × (90 − 70) = 300, which moves from employers to workers — redistribution, not loss. On top of that, the floor destroys the triangle between the curves over the 10 lost jobs: half of 10 times the wage gap 90 − 50, which is 200. 100 is each side\'s share of the destroyed surplus; 400 is the employers\' total loss, of which 300 is only a transfer.' },
      { q: 'What is the honest summary of the empirical literature on minimum wages and employment?', options: ['Large negative employment effects are firmly established for every floor', 'Employment always rises when a floor rises, proving monopsony everywhere', 'For moderate floors measured effects are often small — challenging the simplest competitive reading — and the magnitude remains debated', 'The question is settled and no longer studied'], answer: 2, explain: 'Border-style studies from 1994 onward often found small or no employment losses for moderate floors, against the naive competitive prediction, while floors set far above local wages show clearer losses. Always rises overstates the evidence exactly as much as always falls; and the question remains among the most studied in economics.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'A town laundry market has labour demand $w = 90 - L$ and labour supply $w = 30 + L$ (wage in ₹ thousands a month, $L$ in workers). Find the competitive equilibrium. What does a floor at 70 do to employment, unemployment and the deadweight loss? Would a floor at 55 change anything?', solution: [
          'Equate the curves: $90 - L = 30 + L$, so $2L = 60$ and $L^{*} = 30$ at $w^{*} = 60$.',
          'Impose the floor 70: outlets demand $90 - L = 70$, so $L_{d} = 20$; workers supply $30 + L = 70$, so $L_{s} = 40$.',
          'Compare: employment falls from 30 to 20 and $40 - 20 = 20$ workers queue at the floor.',
          'Now, take the triangle: the lost matches run from $L = 20$ to $L = 30$; at $L = 20$ demand reads 70 and supply reads 50, a gap of 20.',
          'So, $DWL = \\frac{1}{2} \\times 10 \\times 20 = 100$ ₹-thousand a month.',
          'Check the floor of 55: it sits below $w^{*} = 60$, so it does not bind and nothing changes.',
          'Hence the floor at 70 destroys 10 jobs, idles 20 workers and wastes 100; the floor at 55 is inert.',
        ], answer: 'Equilibrium (30, 60); floor 70 → 20 employed, 20 unemployed, DWL 100; a floor of 55 is non-binding.' },
        { q: 'The same laundry market is served by a single large hospital that behaves as a monopsonist, so its $MFC = 30 + 2L$ against demand $w = 90 - L$. Find the hospital\'s wage and employment. What happens under a floor at 60, and what under a floor at 75?', solution: [
          'Set up the monopsony condition: $30 + 2L = 90 - L$, so $3L = 60$ and $L_{m} = 20$, paying $w_{m} = 30 + 20 = 50$.',
          'Compare with competition: $30 + L = 90 - L$ gives $L^{*} = 30$ at $w^{*} = 60$ — the hospital hires 10 fewer and pays 10 less.',
          'Take the floor at 60: it equals the competitive wage, and the hospital can hire up to the $L_{s}(60) = 30$ supplied at 60 at a flat marginal cost of 60.',
          'So, hire where demand meets 60: $90 - L = 60$ gives $L = 30$, inside the flat segment — the competitive outcome is restored.',
          'Now, try the floor at 75: the quantity supplied at 75 is $L_{s} = 45$, while demand gives $90 - L = 75$, so $L_{d} = 15$, inside the flat segment.',
          'So under 75 the hospital hires only 15, below even its no-floor 20: a floor above the competitive wage destroys jobs under monopsony too.',
          'Hence 60 repairs the monopsony exactly to (30, 60); 75 overshoots and cuts employment to 15.',
        ], answer: 'Monopsony (20, 50); floor 60 → (30, 60); floor 75 → 15 employed.' },
        { q: 'Return to the lesson\'s fast-food curves (demand $w = 120 - 2L$, supply $w = 20 + 2L$). A legislator proposes a floor of 90 for both the competitive town and the mill town. Using the min-rule, show that both towns end at the same employment, and find it.', solution: [
          'Write the rule: for a binding floor at or above the monopsony wage, $L_{f} = \\min\{L_{d}(\\bar w), L_{s}(\\bar w)\}$ in either structure.',
          'Compute both legs at $\\bar w = 90$: $L_{d}(90) = 60 - 45 = 15$ and $L_{s}(90) = (90 - 20)/2 = 35$.',
          'Competitive town: employment is the quantity demanded, $\\min\{15, 35\} = 15$, with $35 - 15 = 20$ workers queuing.',
          'Mill town: the mill faces a flat supply at 90 up to 35 workers and hires where demand equals 90, which is $L = 15$, inside the flat segment.',
          'Compare: both employ 15 — a binding floor above the competitive wage pins employment on the demand curve regardless of structure.',
          'Hence the floor takes the competitive town from 25 to 15 and the mill town from 16.7 to 15: the same 15, from different baselines.',
        ], answer: 'Both towns employ 15 workers at the floor of 90.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A single large employer faces labour supply $w = 10 + L$ (so $MFC = 10 + 2L$) and labour demand $w = 100 - 3L$ (wage in ₹ thousands a month, $L$ in workers). Find the monopsony outcome, the competitive outcome, the floor that delivers the competitive outcome, and the floor that would cut employment to 16.', solution: [
          'Split the two readings. Monopsony: $10 + 2L = 100 - 3L$ gives $5L = 90$, so $L_{m} = 18$ paying $w_{m} = 10 + 18 = 28$.',
          'Competition: $10 + L = 100 - 3L$ gives $4L = 90$, so $L^{*} = 22.5$ at $w^{*} = 10 + 22.5 = 32.5$.',
          'Take the floor at the competitive wage, 32.5: the quantity supplied at 32.5 is $L_{s} = 22.5$, so the flat segment reaches exactly the competitive quantity.',
          'So, hire where demand meets the floor: $100 - 3L = 32.5$ gives $L = 22.5$, inside the flat segment — the competitive outcome is restored.',
          'Now, solve for the cutting floor: put demand at 16, so $\\bar w = 100 - 3(16) = 52$.',
          'Check the segment: the quantity supplied at 52 is $L_{s}(52) = 42$, and $16 \\le 42$, so the hire point lies inside the flat segment.',
          'Hence monopsony (18, 28), competition (22.5, 32.5), the restoring floor 32.5, and the cutting floor 52.',
        ], answer: 'Monopsony (18, 28); competitive (22.5, 32.5); floor 32.5 restores; floor 52 cuts employment to 16.' },
        { q: 'For the competitive fast-food market of the lesson with the floor of 90 standing, compute the transfer from employers to job-keepers, the worker and employer shares of the destroyed surplus, and the net change in each side\'s surplus. Verify that the shares sum to the deadweight triangle.', solution: [
          'Set up: free market (25, 70); at the floor, 15 employed at 90; the destroyed matches run from $L = 15$ to $L = 25$.',
          'Count the transfer: each job-keeper gains $90 - 70 = 20$, so $15 \\times 20 = 300$ ₹-thousand a month moves from employers to workers.',
          'Workers\' share of the destroyed surplus: the old wage 70 sat above a supply curve rising from 50 to 70 over the range, area $\\frac{1}{2} \\times 10 \\times 20 = 100$.',
          'Employers\' share: demand ran from 90 down to 70 above that wage over the same range, area $\\frac{1}{2} \\times 10 \\times 20 = 100$.',
          'Net each side: workers $+300 - 100 = +200$; employers $-300 - 100 = -400$.',
          'Check: the shares sum to $200$, which equals the direct triangle $\\frac{1}{2} \\times 10 \\times (90 - 50) = 200$, and the town\'s net $+200 - 400 = -200$ matches it.',
          'Hence the floor redistributes 300 and destroys 200, the destruction splitting evenly between the sides.',
        ], answer: 'Transfer 300; each side loses 100 on the destroyed matches; workers +200, employers −400, total −200 ₹-thousand a month.' },
        { q: 'Two towns share the labour curves $w = 120 - 2L$ (demand) and $w = 20 + 2L$ (supply), wages in ₹ thousands a month. Town A\'s restaurants hire competitively; Town B has a single mill, so $MFC = 20 + 4L$. Both impose a floor of 65. Explain what happens to employment and the wage in each town, and why the same floor is inert in one and corrective in the other.', solution: [
          'Town A baseline: the market clears where $120 - 2L = 20 + 2L$, at $L^{*} = 25$ and $w^{*} = 70$.',
          'Read the floor in Town A: 65 sits below the clearing wage 70, so it does not bind — employment stays 25 and the wage stays 70.',
          'Town B baseline: the mill solves $20 + 4L = 120 - 2L$, so $L_{m} \\approx 16.7$ at $w_{m} \\approx 53.3$.',
          'Read the floor in Town B: the mill can hire up to $L_{s}(65) = 22.5$ workers at a flat 65; at that kink a worker is worth $120 - 2(22.5) = 75$, still above 65.',
          'So, the mill takes the whole flat segment: employment 22.5 at wage 65, up from (16.7, 53.3), though short of the competitive 25.',
          'Compare: the same floor is inert in the competitive town because it sits below the clearing wage, and corrective in the mill town because it sits above the monopsony wage — the corridor of usefulness runs from the monopsony wage up to the competitive wage.',
          'Hence Town A: (25, 70) unchanged; Town B: (16.7, 53.3) → (22.5, 65).',
        ], answer: 'Town A unchanged at 25 workers and wage 70; Town B rises to 22.5 workers at wage 65.', figures: [
          { caption: '(a) Town A: the floor of 65 sits below the 70 equilibrium and changes nothing. (b) Town B: the same 65 flattens the mill\'s supply up to 22.5 workers and lifts employment from 16.7 to 22.5 — short of the competitive 25.', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 260" role="img" aria-label="Mini panels: a floor of 65 is inert in a competitive town and corrective in a monopsony town" style="width:100%;height:auto"><g font-family="system-ui, sans-serif"><text x="30" y="16" font-size="12" font-weight="600" fill="#059669">(a) Town A: competitive — floor 65 inert</text><text x="420" y="16" font-size="12" font-weight="600" fill="#059669">(b) Town B: monopsony — floor 65 lifts jobs</text><line x1="50" y1="26" x2="50" y2="230" stroke="#2563eb" stroke-width="1.4"/><line x1="50" y1="230" x2="300" y2="230" stroke="#2563eb" stroke-width="1.4"/><text x="40" y="38" font-size="10.5" fill="#1e293b" text-anchor="end">w</text><text x="175" y="250" font-size="10.5" fill="#1e293b" text-anchor="middle">L</text><line x1="50" y1="38" x2="290" y2="166" stroke="#dc2626" stroke-width="2.2"/><line x1="50" y1="198" x2="290" y2="70" stroke="#2563eb" stroke-width="2.2"/><text x="56" y="32" font-size="10.5" fill="#dc2626">D</text><text x="56" y="212" font-size="10.5" fill="#1e293b">S</text><line x1="50" y1="126" x2="290" y2="126" stroke="#d97706" stroke-width="2" stroke-dasharray="6 3"/><text x="54" y="141" font-size="10.5" font-weight="600" fill="#d97706">floor 65</text><line x1="53" y1="118" x2="196" y2="118" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="200" cy="118" r="3.5" fill="#1e293b"/><text x="200" y="107" font-size="10.5" font-weight="600" fill="#1e293b" text-anchor="middle">E</text><line x1="200" y1="230" x2="200" y2="236" stroke="#2563eb" stroke-width="1.2"/><text x="200" y="248" font-size="10.5" fill="#1e293b" text-anchor="middle">25</text><text x="44" y="121" font-size="10.5" fill="#1e293b" text-anchor="end">70</text><line x1="440" y1="26" x2="440" y2="230" stroke="#2563eb" stroke-width="1.4"/><line x1="440" y1="230" x2="690" y2="230" stroke="#2563eb" stroke-width="1.4"/><text x="430" y="38" font-size="10.5" fill="#1e293b" text-anchor="end">w</text><text x="640" y="250" font-size="10.5" fill="#1e293b" text-anchor="middle">L</text><line x1="440" y1="38" x2="680" y2="166" stroke="#dc2626" stroke-width="2.2"/><line x1="440" y1="198" x2="680" y2="70" stroke="#2563eb" stroke-width="2.2"/><line x1="440" y1="198" x2="602" y2="25.2" stroke="#7c3aed" stroke-width="2.2"/><text x="446" y="32" font-size="10.5" fill="#dc2626">D</text><text x="446" y="212" font-size="10.5" fill="#1e293b">S</text><text x="610" y="42" font-size="10.5" fill="#7c3aed">MFC</text><line x1="440" y1="126" x2="575" y2="126" stroke="#d97706" stroke-width="2" stroke-dasharray="6 3"/><text x="444" y="119" font-size="10.5" font-weight="600" fill="#d97706">floor 65</text><rect x="540" y="180" width="35" height="48" fill="#e2e8f0" opacity="0.55"/><line x1="540" y1="95" x2="540" y2="140.7" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="446" y1="144.7" x2="536" y2="144.7" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="440" y1="144.7" x2="445" y2="144.7" stroke="#2563eb" stroke-width="1.2"/><line x1="540" y1="149" x2="540" y2="227" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="575" y1="130" x2="575" y2="227" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="540" cy="91.3" r="3.5" fill="#1e293b"/><text x="540" y="80" font-size="10.5" font-weight="600" fill="#1e293b" text-anchor="middle">M</text><rect x="536" y="140.7" width="8" height="8" fill="#ffffff" stroke="#1e293b" stroke-width="1.2"/><circle cx="575" cy="126" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><text x="575" y="143" font-size="10.5" font-weight="600" fill="#1e293b" text-anchor="middle">N</text><line x1="547" y1="204" x2="561" y2="204" stroke="#334155" stroke-width="1.8"/><path d="M561,200 L571,204 L561,208 Z" fill="#334155"/><line x1="540" y1="230" x2="540" y2="236" stroke="#2563eb" stroke-width="1.2"/><line x1="575" y1="230" x2="575" y2="236" stroke="#2563eb" stroke-width="1.2"/><text x="540" y="248" font-size="10.5" fill="#1e293b" text-anchor="middle">16.7</text><text x="575" y="248" font-size="10.5" fill="#1e293b" text-anchor="middle">22.5</text><text x="434" y="148" font-size="10.5" fill="#1e293b" text-anchor="end">53.3</text><text x="434" y="130" font-size="10.5" fill="#1e293b" text-anchor="end">65</text></g></svg>' },
        ] },
      ] },
    ] },
  ],
}

const lesson2: Lesson = {
  id: 'micro-price-supports',
  number: '11.2',
  title: 'Price Supports',
  concepts: [
    'support price and the buyer of last resort',
    'government procurement outlay',
    'welfare ledger of a price support',
    'binding and non-binding floors',
    'inelastic demand and the bumper-harvest paradox',
    'minimum support price and buffer stocks',
    'price support versus income support',
    'crop insurance',
  ],
  objectives: [
    'Compute the quantities traded, the government purchase and the procurement outlay under a support price with linear demand and supply',
    'Build the full welfare ledger of a support: consumer surplus, producer surplus, taxpayer cost and the honest net',
    'Explain why inelastic crop demand makes free-market farm revenue unstable, and state the cases for and against supports fairly',
    'Describe the Indian MSP, procurement and buffer-stock register factually, without invented statistics',
    'Contrast price support with direct income support and with crop insurance',
  ],
  prerequisites: ['micro-the-benchmarks-distance', 'micro-elasticity-and-its-applications'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 11.1 priced a minimum wage: a floor with no buyer behind it. Firms did not have to hire at the floor, so the surplus labour went unsold as unemployment. Farm price supports open with the same sentence — the government announces a minimum price — and add one clause that changes every number in the ledger: **the government buys what nobody else will.**',
    },
    {
      kind: 'para',
      text: 'That clause turns a floor into a machine. A wage floor holds only if employers choose to pay it; a support price holds because the state stands behind it as a **buyer of last resort**, chequebook open, for any quantity the market refuses at the floor. The surplus does not disappear — it becomes grain in government godowns, paid for by taxpayers. This lesson prices that machine end to end.',
    },
    {
      kind: 'heading',
      text: 'The Instrument: A Floor with a Buyer of Last Resort',
    },
    {
      kind: 'para',
      text: 'A price support is a policy under which the government announces a minimum price — the support price — and commits its agencies to buy any quantity private buyers do not take at that price. A support price is said to bind if it sits above the free-market price; only then do purchases occur. Thus, if $\\bar{P}$ is the support price and $P^*$ the free-market price, the government buys only when $\\bar{P} > P^*$.',
    },
    {
      kind: 'para',
      text: 'Compare the two floors carefully. Under the minimum wage, the floor opened a gap between the quantity of labour supplied and the quantity demanded, and nobody bought the gap — it became unemployment. Under a price support the same gap opens, but the government steps into it and buys the difference. The price holds at $\\bar{P}$ not because growers hope it will, but because government demand replaces the missing private demand.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Support Price',
      text: 'A support price $\\bar{P}$ is a minimum price for a crop that the government guarantees by standing ready to buy any quantity private buyers refuse at that price. It binds — that is, it changes outcomes — only when $\\bar{P}$ exceeds the free-market price $P^*$.',
    },
    {
      kind: 'para',
      text: 'For example, where the floor sits relative to the free market decides everything the government ends up doing:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'above the free price: quantity supplied exceeds quantity demanded, and the government buys a surplus;',
        'at the free price: the market already clears there, and nothing is bought;',
        'below the free price: private buyers outbid the agency, and the announcement is ignored.',
      ],
    },
    {
      kind: 'para',
      text: 'A real support system has three moving parts, and you should check for all three: an announced price, usually before sowing so growers can plan; a purchase commitment, agencies buying whatever is offered at that price; and a disposal problem — the bought crop must be stored, exported, sold later or given away, and every route costs money.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Support price',
          def: 'The minimum price $\\bar{P}$ at which a government agency guarantees to buy a crop — a floor with a buyer behind it.',
        },
        {
          term: 'Price support',
          def: 'The full policy around a support price: announcement, purchase of the surplus, and its storage, export or distribution.',
        },
        {
          term: 'Buyer of last resort',
          def: 'The agent that stands ready to buy any quantity the market refuses at the floor price — here, the government.',
        },
        {
          term: 'Binding price floor',
          def: 'A floor set above the free-market price, so quantity supplied exceeds quantity demanded.',
        },
        {
          term: 'Government procurement outlay',
          def: 'The taxpayer bill for buying the surplus, $G = \\bar{P} \\times (Q_s - Q_d)$.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Crop Market at a Support Price of 80',
    },
    {
      kind: 'para',
      text: 'Now the numbers. Take a crop — call it wheat — with demand $P = 100 - Q$ and supply $P = 20 + Q$, price in rupees per unit. The free market clears where the curves cross: $100 - Q = 20 + Q$ gives $Q = 40$ and $P = 60$. The surplus benchmarks price that equilibrium: consumer surplus is $\\frac{1}{2} \\times (100 - 60) \\times 40 = 800$ and producer surplus is $\\frac{1}{2} \\times (60 - 20) \\times 40 = 800$ — a pie of ₹1,600. Hold those four numbers; every one is about to move.',
    },
    {
      kind: 'para',
      text: 'The government announces a support price of ₹80 and sends its agencies in with one instruction: buy every unit offered at ₹80. Private buyers stop where ₹80 equals their willingness to pay: $80 = 100 - Q_d$ gives $Q_d = 20$. Growers expand until marginal cost reaches ₹80: $80 = 20 + Q_s$ gives $Q_s = 60$. The gap of $60 - 20 = 40$ units is the surplus, and the government buys all of it at ₹80 — a cheque of ₹3,200. The figure below shows the machine.',
    },
    {
      kind: 'figure',
      caption:
        'The support price at ₹80 with demand P = 100 − Q and supply P = 20 + Q. The free market clears at E (40, 60). At the floor of ₹80 buyers take 20 units while growers supply 60; the shaded band is the government purchase of the 40-unit surplus for ₹3,200. Notice that the purchase, not the announcement, holds the price up.',
      svg: '<svg viewBox="0 0 780 500" font-family="sans-serif" width="100%" role="img" aria-label="A crop market with demand P equals 100 minus Q and supply P equals 20 plus Q: a support price of 80 rupees leaves buyers taking 20 units, growers supplying 60, and the government buying the 40-unit surplus"><g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 5"><line x1="90" y1="360" x2="730" y2="360"/><line x1="90" y1="80" x2="730" y2="80"/></g><rect x="250" y="150" width="320" height="50" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="5 4"/><g stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"><line x1="410" y1="220" x2="410" y2="430"/><line x1="410" y1="220" x2="90" y2="220"/><line x1="250" y1="150" x2="250" y2="430"/><line x1="570" y1="150" x2="570" y2="430"/></g><line x1="90" y1="80" x2="710" y2="351" stroke="#334155" stroke-width="2.5"/><line x1="90" y1="360" x2="710" y2="89" stroke="#2563eb" stroke-width="2.5"/><line x1="90" y1="430" x2="740" y2="430" stroke="#1e293b" stroke-width="2"/><polygon points="740,425 754,430 740,435" fill="#1e293b"/><line x1="90" y1="430" x2="90" y2="45" stroke="#1e293b" stroke-width="2"/><polygon points="85,45 90,32 95,45" fill="#1e293b"/><line x1="90" y1="150" x2="730" y2="150" stroke="#7c3aed" stroke-width="2.6"/><g stroke="#1e293b" stroke-width="1.4"><line x1="250" y1="430" x2="250" y2="436"/><line x1="410" y1="430" x2="410" y2="436"/><line x1="570" y1="430" x2="570" y2="436"/><line x1="84" y1="360" x2="90" y2="360"/><line x1="84" y1="220" x2="90" y2="220"/><line x1="84" y1="150" x2="90" y2="150"/><line x1="84" y1="80" x2="90" y2="80"/></g><g fill="#1e293b" font-size="11.5"><text x="250" y="450" text-anchor="middle">20</text><text x="410" y="450" text-anchor="middle">40</text><text x="570" y="450" text-anchor="middle">60</text><text x="82" y="364" text-anchor="end">20</text><text x="82" y="224" text-anchor="end">60</text><text x="82" y="154" text-anchor="end">80</text><text x="82" y="84" text-anchor="end">100</text><text x="84" y="450" text-anchor="end">0</text></g><circle cx="410" cy="220" r="4.2" fill="#1e293b"/><circle cx="250" cy="150" r="4.2" fill="#334155"/><circle cx="570" cy="150" r="4.2" fill="#2563eb"/><line x1="250" y1="405" x2="570" y2="405" stroke="#dc2626" stroke-width="1.6"/><polygon points="250,405 259,401 259,409" fill="#dc2626"/><polygon points="570,405 561,401 561,409" fill="#dc2626"/><text x="330" y="396" text-anchor="middle" font-size="12" fill="#dc2626" font-weight="600">surplus = 40 units</text><text x="96" y="168" font-size="12" fill="#7c3aed" font-weight="600">support price = ₹80</text><text x="410" y="168" text-anchor="middle" font-size="11.5" fill="#1e293b">govt. purchase: 40 units</text><text x="410" y="186" text-anchor="middle" font-size="11.5" fill="#1e293b">at ₹80 = ₹3,200</text><text x="400" y="205" text-anchor="end" font-size="12.5" fill="#1e293b" font-weight="600">E</text><text x="242" y="124" text-anchor="end" font-size="12.5" fill="#334155" font-weight="600">Q<tspan font-size="9.5" dy="2.5">d</tspan><tspan dy="-2.5"> = 20</tspan></text><text x="578" y="118" font-size="12.5" fill="#2563eb" font-weight="600">Q<tspan font-size="9.5" dy="2.5">s</tspan><tspan dy="-2.5"> = 60</tspan></text><text x="622" y="76" font-size="12.5" fill="#2563eb" font-weight="600">S (supply)</text><text x="622" y="372" font-size="12.5" fill="#334155" font-weight="600">D (demand)</text><text x="410" y="478" text-anchor="middle" font-size="13.5" fill="#1e293b" font-weight="600">Q (units of the crop)</text><text transform="rotate(-90 36 240)" x="36" y="240" text-anchor="middle" font-size="13.5" fill="#1e293b" font-weight="600">P (₹ per unit)</text></svg>',
    },
    {
      kind: 'example',
      title:
        'A crop market has demand $P = 100 - Q$ and supply $P = 20 + Q$, with a support price of ₹80 and government purchase of all unsold output. Find the free equilibrium and the purchase bill.',
      steps: [
        'Set demand equal to supply: $100 - Q = 20 + Q$, so $Q = 40$ and $P = 60$.',
        'At the floor, private buyers take $Q_d$: from $80 = 100 - Q_d$, $Q_d = 20$.',
        'Growers supply $Q_s$: from $80 = 20 + Q_s$, $Q_s = 60$.',
        'So the government buys the surplus: $Q_s - Q_d = 60 - 20 = 40$ units.',
        'Hence the bill: $40 \\times 80 = 3200$ rupees — ₹3,200, before any storage cost.',
      ],
      answer: 'Free market (40, ₹60); at ₹80, $Q_d = 20$ and $Q_s = 60$; the government buys 40 units for ₹3,200.',
    },
    {
      kind: 'para',
      text: 'The free market sits at E, the pair (40, 60). The floor at ₹80 pushes buyers up the demand curve to 20 units and pulls growers out along the supply curve to 60. The shaded band is the government purchase — 40 units of wheat taxpayers now own. And notice what holds the price at 80: not the announcement, but the purchase. Were the agencies to leave, 60 units chasing 20 buyers would drive the price straight back through 60. The floor is the buyer.',
    },
    {
      kind: 'derivation',
      title: 'The Surplus and the Outlay in General',
      statement:
        'For a linear market with demand $P = a - bQ$ and supply $P = c + dQ$, derive the government purchase and its outlay at a support price $\\bar{P}$.',
      steps: [
        {
          label: 'Quantities at the floor',
          formula: 'Q_d = \\frac{a - \\bar{P}}{b}, \\quad Q_s = \\frac{\\bar{P} - c}{d}',
          explanation:
            'Invert each curve at the floor: buyers stop where willingness to pay equals it, growers where marginal cost equals it.',
        },
        {
          label: 'The surplus',
          formula: 'Q_s - Q_d = \\frac{\\bar{P} - c}{d} - \\frac{a - \\bar{P}}{b}',
          explanation: 'The gap widens as the floor rises, because supply expands while demand retreats.',
        },
        {
          label: 'The outlay',
          formula: 'G = \\bar{P} \\times (Q_s - Q_d)',
          explanation: 'The government pays the floor price for every unit of the gap — the taxpayer row of the ledger.',
        },
        {
          label: 'Check with the lesson numbers',
          formula: 'G = 80 \\times \\left(\\frac{80 - 20}{1} - \\frac{100 - 80}{1}\\right) = 80 \\times 40 = 3200',
          explanation: 'With $a = 100$, $b = 1$, $c = 20$ and $d = 1$, this reproduces the ₹3,200 bill.',
        },
      ],
      result:
        'At a binding floor the government buys $\\frac{\\bar{P} - c}{d} - \\frac{a - \\bar{P}}{b}$ units and pays $G = \\bar{P} \\times (Q_s - Q_d)$.',
    },
    {
      kind: 'equation',
      latex: 'G = \\bar{P} \\times (Q_s - Q_d) = 80 \\times (60 - 20) = 3200',
      note: 'The procurement outlay in the worked example; storage, spoilage and interest come on top and are left out of the arithmetic.',
    },
    {
      kind: 'formula',
      name: 'Government procurement outlay',
      latex: 'G = \\bar{P} \\times (Q_s - Q_d)',
      note: 'Support price times the surplus bought at it — the taxpayer bill before storage.',
    },
    {
      kind: 'example',
      title: 'Compute the full welfare ledger of the ₹80 support in the same crop market.',
      steps: [
        'Take the free benchmark: $CS_0 = \\frac{1}{2} \\times (100 - 60) \\times 40 = 800$ and $PS_0 = \\frac{1}{2} \\times (60 - 20) \\times 40 = 800$.',
        'Now, consumers after the support: $CS_1 = \\frac{1}{2} \\times (100 - 80) \\times 20 = 200$, a loss of ₹600.',
        'And growers: $PS_1 = \\frac{1}{2} \\times (80 - 20) \\times 60 = 1800$, a gain of ₹1,000.',
        'And taxpayers: $G = 80 \\times 40 = 3200$, a brand-new cost of ₹3,200.',
        'Hence the net: $-600 + 1000 - 3200 = -2800$ rupees.',
      ],
      answer: 'CS −₹600; PS +₹1,000; taxpayers −₹3,200; net −₹2,800.',
    },
    {
      kind: 'formula',
      name: 'Net welfare change of a support',
      latex: '\\Delta W = \\Delta CS + \\Delta PS - G',
      note: 'Count the taxpayer row G before declaring anyone better off.',
    },
    {
      kind: 'para',
      text: 'Read the ledger row by row. Consumers lose ₹600: ₹20 more on each of the 20 units they still buy, and the units between 20 and 40 that used to reach their tables. Growers gain ₹1,000 — the higher price on every unit, plus the government business. Taxpayers appear with a ₹3,200 bill where no row existed. Add the changes: $-600 + 1000 - 3200 = -2800$. Society outside the farm gate gives up ₹3,800, of which ₹1,000 reaches growers — and ₹2,800 vanishes, on the honest assumption, made precise below, that stored grain yields no one any value.',
    },
    {
      kind: 'table',
      caption: 'The welfare ledger of the ₹80 support (rupees)',
      head: ['Row', 'Before', 'After', 'Change'],
      rows: [
        ['Consumer surplus', '800', '200', '−600'],
        ['Producer surplus', '800', '1,800', '+1,000'],
        ['Taxpayer cost', '0', '3,200', '−3,200'],
        ['Net (CS + PS − cost)', '1,600', '−1,200', '−2,800'],
      ],
    },
    {
      kind: 'figure',
      caption:
        'The welfare ledger as bars: consumer surplus falls from ₹800 to ₹200, producer surplus rises from ₹800 to ₹1,800, and a taxpayer cost of ₹3,200 appears. The net bar tells the story — the free market generated ₹1,600 of surplus, while CS + PS − taxpayer cost now equals ₹200 + ₹1,800 − ₹3,200 = −₹1,200, a net fall of ₹2,800 before any storage bill.',
      svg: '<svg viewBox="0 0 780 470" font-family="sans-serif" width="100%" role="img" aria-label="Bar chart of the welfare ledger before and after the support price of 80 rupees: consumer surplus 800 to 200, producer surplus 800 to 1800, taxpayer cost 0 to 3200, and the net total 1600 to minus 1200"><g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 5"><line x1="100" y1="150" x2="768" y2="150"/><line x1="100" y1="190" x2="768" y2="190"/><line x1="100" y1="230" x2="768" y2="230"/><line x1="100" y1="270" x2="768" y2="270"/></g><line x1="100" y1="60" x2="100" y2="400" stroke="#1e293b" stroke-width="2"/><polygon points="95,60 100,48 105,60" fill="#1e293b"/><line x1="100" y1="310" x2="770" y2="310" stroke="#1e293b" stroke-width="1.8"/><g stroke="#1e293b" stroke-width="1.4"><line x1="95" y1="150" x2="100" y2="150"/><line x1="95" y1="190" x2="100" y2="190"/><line x1="95" y1="230" x2="100" y2="230"/><line x1="95" y1="270" x2="100" y2="270"/><line x1="95" y1="310" x2="100" y2="310"/><line x1="95" y1="370" x2="100" y2="370"/></g><g fill="#1e293b" font-size="11.5"><text x="92" y="154" text-anchor="end">3,200</text><text x="92" y="194" text-anchor="end">2,400</text><text x="92" y="234" text-anchor="end">1,600</text><text x="92" y="274" text-anchor="end">800</text><text x="92" y="314" text-anchor="end">0</text><text x="92" y="374" text-anchor="end">−1,200</text></g><rect x="110" y="76" width="16" height="12" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="132" y="86" font-size="12.5" fill="#1e293b">before support (free market)</text><rect x="336" y="76" width="16" height="12" fill="#334155"/><text x="358" y="86" font-size="12.5" fill="#1e293b">after support (₹80 floor)</text><rect x="148" y="270" width="48" height="40" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="204" y="300" width="48" height="10" fill="#334155"/><rect x="308" y="270" width="48" height="40" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="364" y="220" width="48" height="90" fill="#334155"/><line x1="468" y1="310" x2="516" y2="310" stroke="#d97706" stroke-width="3.2"/><rect x="524" y="150" width="48" height="160" fill="#7c3aed"/><rect x="648" y="230" width="48" height="80" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="704" y="310" width="48" height="60" fill="#dc2626"/><g fill="#1e293b" font-size="12.5" text-anchor="middle"><text x="172" y="262">800</text><text x="228" y="292">200</text><text x="332" y="262">800</text><text x="388" y="212">1,800</text><text x="492" y="300">0</text><text x="548" y="142">3,200</text><text x="672" y="222">1,600</text><text x="728" y="384">−1,200</text></g><g fill="#1e293b" font-size="12.5" text-anchor="middle" font-weight="600"><text x="200" y="400">Consumer</text><text x="200" y="415">surplus</text><text x="360" y="400">Producer</text><text x="360" y="415">surplus</text><text x="520" y="400">Taxpayer</text><text x="520" y="415">cost</text><text x="700" y="400">Net</text><text x="700" y="415">CS + PS − cost</text></g><text x="560" y="352" text-anchor="middle" font-size="12.5" fill="#dc2626" font-weight="600">net fall of ₹2,800</text><line x1="616" y1="348" x2="694" y2="342" stroke="#dc2626" stroke-width="1.4"/><polygon points="701,342 692,337.5 692,346.5" fill="#dc2626"/><text transform="rotate(-90 42 235)" x="42" y="235" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="600">₹ (ledger value)</text></svg>',
    },
    {
      kind: 'para',
      text: 'The bars make the asymmetry impossible to miss. The two surplus bars merely shuffle — consumer surplus shrinks to a quarter of its size, producer surplus more than doubles — but the taxpayer bar is new, and the tallest object in the picture. The net bar dips below zero, from ₹1,600 of surplus to −₹1,200, and that fall of ₹2,800 is counted before any storage bill is paid.',
    },
    {
      kind: 'derivation',
      title: 'Where the 2,800 Lives',
      statement:
        'The net loss of ₹2,800 splits into two equal pieces: the 20 units between $Q_d = 20$ and the free quantity of 40, and the 20 units between 40 and $Q_s = 60$.',
      steps: [
        {
          label: 'Units 20 to 40, before',
          formula: '1400 - 1000 = 400',
          explanation:
            'Grown and eaten: value to buyers $\\frac{1}{2}(80 + 60) \\times 20 = 1400$, cost to grow $\\frac{1}{2}(40 + 60) \\times 20 = 1000$.',
        },
        {
          label: 'Units 20 to 40, after',
          formula: '0 - 1000 = -1000',
          explanation: 'Still grown, but now stored; stored grain is counted as worth nothing.',
        },
        {
          label: 'Change on those units',
          formula: '-1000 - 400 = -1400',
          explanation: 'Food moves from plates to godowns, and its surplus is destroyed.',
        },
        {
          label: 'Units 40 to 60, after',
          formula: '0 - 1400 = -1400',
          explanation:
            'Never grown in the free market; now grown at a cost of $\\frac{1}{2}(60 + 80) \\times 20 = 1400$ purely for storage.',
        },
        {
          label: 'Add the pieces',
          formula: '-1400 - 1400 = -2800',
          explanation: 'The two equal losses reproduce the net loss from the ledger table.',
        },
      ],
      result:
        '₹1,400 of eating crowded out by storage plus ₹1,400 of growing for storage: the ₹2,800 net loss, to which storage costs would add.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Price every transfer',
      text: 'Each rupee of the ₹1,000 gain to growers comes from somewhere: ₹600 from consumers, ₹3,200 from taxpayers, with ₹2,800 destroyed along the way. Whenever a policy is defended with the words "farmers gain", the question is constant — how many rupees did society pay for each rupee delivered? Here ₹3,800 outside the farm gate bought ₹1,000 inside it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three classic mistakes',
      text: 'First, forgetting the taxpayer row: at ₹3,200 it is the largest number in the ledger, and without it the table shows a ₹400 net gain instead of a ₹2,800 net loss. Second, calling the whole ₹3,200 deadweight: it is a payment for real grain, some of it later distributed or exported, so the deadweight part is what the ledger nets to. Third, assuming every floor binds, which the next section corrects.',
    },
    {
      kind: 'heading',
      text: 'Binding and Non-Binding Floors',
    },
    {
      kind: 'para',
      text: 'Nothing forces the government to set the floor above the market. Suppose the announced price is ₹50, while the free price is ₹60. At ₹50 buyers would want 50 units and growers would offer only 30 — a shortage, not a surplus — and no grower queues at the agency gate while the open market pays ₹60. The government buys nothing; the market clears where it always did: $Q = 40$, $P = 60$.',
    },
    {
      kind: 'para',
      text: 'Write the general rule first in any answer about floors: a support price changes outcomes only if it is set above the free-market equilibrium price. A floor at or below the free price is a statement of sympathy, not an instrument — the same binding condition we met for the minimum wage in Lesson 11.1. The arithmetic of floors does not care whether the good is labour or wheat.',
    },
    {
      kind: 'example',
      title:
        'A support price of ₹50 is announced for the crop market above, whose free price is ₹60. What does the government buy, and at what cost?',
      steps: [
        'Compare the floor with the free price first: ₹50 sits below ₹60, so it cannot bind.',
        'Check the quantities at ₹50: $Q_d = 50$ and $Q_s = 30$ — a shortage, so no surplus forms.',
        'So no grower sells to the agency, which pays less than the market: purchases are zero.',
        'Hence the market stays at $(40, 60)$ and the outlay is ₹0.',
      ],
      answer: 'Nothing is bought and nothing is spent: the market stays at (40, ₹60).',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The binding check comes first',
      text: 'Exam-style answers on price supports are marked for order. State the free-market price and quantity first, compare $\\bar{P}$ with $P^*$ second, and only then compute a surplus. If the floor does not bind, every later number is zero, and a page of computation earns nothing.',
    },
    {
      kind: 'heading',
      text: 'Why Crops? Inelastic Demand and the Bumper Harvest',
    },
    {
      kind: 'para',
      text: 'Why build this machine for crops and not for shoes? Politics is part of the answer; the economics is elasticity. Recall the bumper-harvest paradox from Lesson 4.6: when demand for food is inelastic, a large harvest drives price down by more than it raises quantity sold, so total revenue falls. A splendid monsoon can leave the farm sector with less cash than a mediocre one, and no grower can plan against a rule like that.',
    },
    {
      kind: 'para',
      text: 'The mechanism is one line of calculus. Revenue is $TR = P \\times Q$ along the demand curve, and differentiating gives the slope below: $\\frac{d(TR)}{dQ} = P(1 + 1/E_d)$. When demand is inelastic — $|E_d| < 1$ — the bracket is negative: sell one more unit and total revenue falls. Farm income swings with the weather rather than with effort, good seasons cutting revenue and bad seasons raising it.',
    },
    {
      kind: 'formula',
      name: 'Revenue slope under inelastic demand',
      latex: '\\frac{d(TR)}{dQ} = P\\left(1 + \\frac{1}{E_d}\\right)',
      note: 'Negative when demand is inelastic — the arithmetic behind the bumper-harvest paradox.',
    },
    {
      kind: 'derivation',
      title: 'Why a Bumper Harvest Cuts Revenue',
      statement:
        'Show that when demand is inelastic, selling additional units lowers total revenue $TR = P \\times Q$.',
      steps: [
        {
          label: 'Revenue',
          formula: 'TR = P(Q) \\times Q',
          explanation: 'Total revenue is price times quantity, with the price depending on how much comes to market.',
        },
        {
          label: 'Differentiate',
          formula: '\\frac{d(TR)}{dQ} = P + Q\\frac{dP}{dQ}',
          explanation: 'The product rule: one direct rupee per extra unit, minus the price cut on every existing unit.',
        },
        {
          label: 'Recognise elasticity',
          formula: 'E_d = \\frac{dQ}{dP} \\times \\frac{P}{Q} \\Rightarrow \\frac{Q}{P}\\frac{dP}{dQ} = \\frac{1}{E_d}',
          explanation: 'Rearrange the elasticity formula into the second term of the derivative.',
        },
        {
          label: 'Conclude',
          formula: '\\frac{d(TR)}{dQ} = P\\left(1 + \\frac{1}{E_d}\\right)',
          explanation: 'For inelastic demand the bracket is negative, so revenue falls as quantity grows.',
        },
      ],
      result:
        'When demand is inelastic, $\\frac{d(TR)}{dQ} < 0$: extra units cut total revenue — the bumper-harvest paradox of Lesson 4.6, and the economic root of the demand for price supports.',
    },
    {
      kind: 'para',
      text: 'Defenders start from exactly this instability. A small grower cannot buy insurance against a monsoon at any price the household can pay; a guaranteed price converts an erratic revenue stream into a plannable one, and lets the household commit to seeds, fertiliser and credit without fearing a collapse on harvest day. On this view the support buys a public good: a food-growing sector that does not fold whenever the weather is generous.',
    },
    {
      kind: 'para',
      text: 'Critics answer with the ledger you have just built. Consumers pay ₹80 for what the free market priced at ₹60. Taxpayers carry ₹3,200 — plus storage. And because the floor pays by the unit, it buys overproduction: the last 20 units in our example are grown only because the government promises to take them. Both cases are fair: the support is a real answer to a real instability, priced in rupees by everyone who is not a grower.',
    },
    {
      kind: 'heading',
      text: 'The Indian Register: MSP, Procurement and Buffer Stocks',
    },
    {
      kind: 'para',
      text: 'India runs the largest version of this machine in the world, and the vocabulary of this lesson is the vocabulary of the evening news. Each season the government announces **minimum support prices** for a range of crops — cereals such as paddy, wheat, maize and the millets, along with pulses, oilseeds, sugarcane, cotton and jute — as recommended by the **Commission for Agricultural Costs and Prices** and decided by the government, timed before sowing so growers can plan. We deliberately quote no numbers: the method is the point, not any announcement of any particular season.',
    },
    {
      kind: 'para',
      text: 'Behind the announcement stands the purchase machinery. Public agencies procure the crop at MSP from farmers — in practice mainly rice and wheat — at designated centres. The grain flows into buffer stocks held by the public food system, released through the public distribution system or into the open market to calm prices. This is the buyer of last resort at national scale: the support price holds because procurement agencies stand behind it with a budget, exactly as in the figure above.',
    },
    {
      kind: 'para',
      text: 'A standing debate is attached to the register, usually called the rice-wheat bias: procurement and stocks concentrate in rice and wheat, so the effective guarantee is strongest for exactly those crops. Critics argue this nudges growers — and water tables — toward rice and wheat and away from pulses, oilseeds and regionally suited crops. Defenders reply that rice and wheat are what the distribution system must supply, and that the answer is to widen procurement, not abandon the machine. The numbers change yearly; the forces at work are the ones this lesson has already priced.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From APC to CACP',
      text: 'The Agricultural Prices Commission was set up in 1966, as India built its food-grain system around the new high-yielding varieties; it was renamed the Commission for Agricultural Costs and Prices in 1985. The new name is the policy history in one word: from announcing prices to costing them.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Minimum support price (MSP)',
          def: 'The support price announced each season for a range of crops in India, on the recommendation of the CACP.',
        },
        {
          term: 'Commission for Agricultural Costs and Prices (CACP)',
          def: 'The body that recommends minimum support prices to the government; the Agricultural Prices Commission before 1985.',
        },
        {
          term: 'Public procurement',
          def: 'Purchase of the crop by public agencies at the announced support price when private buyers pay less.',
        },
        {
          term: 'Buffer stock',
          def: 'The grain built from procurement and held to smooth prices and supplies between seasons.',
        },
        {
          term: 'Public distribution system (PDS)',
          def: 'The network through which grain from public stocks reaches consumers at subsidised prices.',
        },
        {
          term: 'Rice-wheat bias',
          def: 'The criticism that support and procurement concentrate on rice and wheat, nudging farmers away from other crops.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Beyond the Floor: Income Support and Crop Insurance',
    },
    {
      kind: 'para',
      text: 'The ledger suggests the modern question: if the goal is farm income, why pay through the price? A price support subsidises every unit sold — the more a farmer grows, the more the policy pays — which is what drags quantity above what buyers value and destroys the ₹2,800. **Direct income support** is the alternative: a fixed transfer to the farm household, decoupled from current output — it does not rise with what is grown and does not reward the twentieth stored unit. Compare: a transfer of ₹1,000 raises farm income by the same ₹1,000, costs taxpayers ₹1,000 rather than ₹3,200, costs consumers nothing, and destroys no surplus. This is the modern policy direction: India runs PM-KISAN, an income-transfer scheme of exactly this decoupled type, paying fixed instalments to farm households regardless of what they grow.',
    },
    {
      kind: 'para',
      text: 'Crop insurance attacks the same weather risk from the other side. Instead of guaranteeing the price, it compensates the grower when yield or revenue falls below a threshold — the bad monsoon itself is insured, not the price of its output. Because it pays on outcomes rather than units, insurance does not push quantity above demand the way a support does. Its costs are of another kind: premiums payable every year, moral hazard once the worst outcomes are covered, and basis risk when the trigger that pays out is not exactly the loss the farmer suffered. The price support remains the one instrument whose every cost this lesson has taught you to compute.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The distinction that earns marks',
      text: 'Price support pays per unit and so changes what is grown; income support pays the household and changes nothing at the margin. One reaches the farmer by distorting the market, the other through the market at its own price. Asked to evaluate the shift from price to income support, this sentence is the spine of the answer.',
    },
    {
      kind: 'table',
      caption: 'Three instruments compared',
      head: ['Instrument', 'What it guarantees', 'Who pays', 'Effect on output'],
      rows: [
        [
          'Price support (MSP plus procurement)',
          'A minimum price per unit, government buys the surplus',
          'Consumers and taxpayers',
          'Encourages overproduction',
        ],
        [
          'Direct income support',
          'A fixed transfer, independent of output',
          'Taxpayers',
          'None at the margin — decoupled',
        ],
        [
          'Crop insurance',
          'Compensation when yield or revenue falls below a threshold',
          'Farmers through premiums, often publicly subsidised',
          'Moral hazard if cover is mispriced',
        ],
      ],
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Direct income support',
          def: 'A fixed transfer to farm households, independent of current output or prices — support for income, not for price.',
        },
        {
          term: 'Crop insurance',
          def: 'Compensation when yield or revenue falls below a threshold — insuring the risk rather than the price.',
        },
        {
          term: 'Bumper-harvest paradox',
          def: 'With inelastic demand, a bigger harvest lowers farm revenue: price falls by more than quantity rises (Lesson 4.6).',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In the crop market with demand $P = 100 - Q$ and supply $P = 20 + Q$, the government sets a support price of ₹80 and buys all unsold output. How many units does it buy?',
          options: ['20 units', '40 units', '60 units', '80 units'],
          answer: 1,
          explain:
            'At ₹80 buyers take $Q_d = 20$ and growers supply $Q_s = 60$, so the purchase is $60 - 20 = 40$ units. 20 is quantity demanded alone, 60 quantity supplied alone, and 80 is the price, not a quantity.',
        },
        {
          q: 'A support price changes the market outcome only if',
          options: [
            'it is set above the free-market equilibrium price',
            'it is set below the free-market equilibrium price',
            'crop demand is elastic',
            'the government also subsidises storage',
          ],
          answer: 0,
          explain:
            'Only a floor above the free price binds; at or below it the market clears on its own. Elasticity shapes the size of the effects, not whether the floor binds, and storage is a separate disposal decision.',
        },
        {
          q: 'With the support at ₹80 in the same market, consumer surplus after the policy is',
          options: ['₹200', '₹600', '₹800', '₹1,800'],
          answer: 0,
          explain:
            'After the support, $CS = \\frac{1}{2} \\times (100 - 80) \\times 20 = 200$. ₹600 is the loss, ₹800 the free-market level, and ₹1,800 producer surplus after the support — check which triangle is asked for.',
        },
        {
          q: 'Crop demand is typically inelastic, so a bumper harvest tends to',
          options: [
            'raise farm revenue, because more units are sold',
            'lower farm revenue, because price falls by more than quantity rises',
            'leave farm revenue unchanged',
            'raise the market price of the crop',
          ],
          answer: 1,
          explain:
            'With inelastic demand the revenue slope $P(1 + 1/E_d)$ is negative: the price fall outweighs the extra units — the bumper-harvest paradox of Lesson 4.6. Revenue is constant only under unit elasticity, and price cannot rise when supply expands.',
        },
        {
          q: 'Which alternative to price support is decoupled from current output?',
          options: [
            'Procurement at the support price',
            'Direct income support to farm households',
            'Buffer-stock releases',
            'Public distribution of grain',
          ],
          answer: 1,
          explain:
            'Direct income support is a fixed transfer independent of output — the definition of decoupled. The other three are parts of the price-support machine itself: the guarantee, the stocks it builds, and the channel that sells the grain.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'A crop market has demand $P = 150 - 2Q$ and supply $P = 30 + Q$ (₹ per unit) and clears at $Q = 40$, $P = 70$. With a support price of ₹100 and government purchase of all unsold output, find the quantities, the purchase, the outlay and the new producer surplus.',
              solution: [
                'Take the benchmark: $PS_0 = \\frac{1}{2} \\times (70 - 30) \\times 40 = 800$.',
                'At ₹100, buyers take $Q_d$: $100 = 150 - 2Q_d$, so $Q_d = 25$.',
                'And growers supply $Q_s$: $100 = 30 + Q_s$, so $Q_s = 70$.',
                'So the government buys $70 - 25 = 45$ units at ₹100, an outlay of $45 \\times 100 = 4500$.',
                'Check producer surplus: $PS_1 = \\frac{1}{2} \\times (100 - 30) \\times 70 = 2450$, a gain of ₹1,650.',
              ],
              answer:
                'At ₹100: $Q_d = 25$, $Q_s = 70$; the government buys 45 units for ₹4,500; producer surplus rises from ₹800 to ₹2,450.',
              figures: [
                {
                  caption:
                    'The ₹100 support in the market with demand P = 150 − 2Q and supply P = 30 + Q: buyers take 25 units, growers supply 70, and the government buys the 45-unit surplus for ₹4,500.',
                  svg: '<svg viewBox="0 0 560 330" font-family="sans-serif" width="100%" role="img" aria-label="Support price of 100 rupees in a crop market with demand P equals 150 minus 2Q and supply P equals 30 plus Q: buyers take 25 units, growers supply 70, and the government buys 45 units"><rect x="185" y="120" width="225" height="32" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="5 4"/><g stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"><line x1="185" y1="120" x2="185" y2="280"/><line x1="410" y1="120" x2="410" y2="280"/><line x1="260" y1="168" x2="260" y2="280"/><line x1="260" y1="168" x2="60" y2="168"/></g><line x1="60" y1="40" x2="410" y2="264" stroke="#334155" stroke-width="2.4"/><line x1="60" y1="232" x2="420" y2="117" stroke="#2563eb" stroke-width="2.4"/><line x1="60" y1="120" x2="430" y2="120" stroke="#7c3aed" stroke-width="2.5"/><line x1="60" y1="280" x2="540" y2="280" stroke="#1e293b" stroke-width="2"/><polygon points="538,276 548,280 538,284" fill="#1e293b"/><line x1="60" y1="280" x2="60" y2="36" stroke="#1e293b" stroke-width="2"/><polygon points="56,36 60,24 64,36" fill="#1e293b"/><g stroke="#1e293b" stroke-width="1.4"><line x1="185" y1="280" x2="185" y2="286"/><line x1="260" y1="280" x2="260" y2="286"/><line x1="410" y1="280" x2="410" y2="286"/><line x1="54" y1="44" x2="60" y2="44"/><line x1="54" y1="124" x2="60" y2="124"/><line x1="54" y1="172" x2="60" y2="172"/><line x1="54" y1="236" x2="60" y2="236"/></g><g fill="#1e293b" font-size="11.5"><text x="185" y="298" text-anchor="middle">25</text><text x="260" y="298" text-anchor="middle">40</text><text x="410" y="298" text-anchor="middle">70</text><text x="52" y="48" text-anchor="end">150</text><text x="52" y="128" text-anchor="end">100</text><text x="52" y="176" text-anchor="end">70</text><text x="52" y="240" text-anchor="end">30</text></g><circle cx="260" cy="168" r="3.8" fill="#1e293b"/><circle cx="185" cy="120" r="3.8" fill="#334155"/><circle cx="410" cy="120" r="3.8" fill="#2563eb"/><text x="297" y="141" text-anchor="middle" font-size="11.5" fill="#1e293b">surplus</text><text x="66" y="138" font-size="11.5" fill="#7c3aed" font-weight="600">support price = ₹100</text><text x="268" y="192" font-size="12" fill="#1e293b" font-weight="600">E</text><text x="414" y="268" font-size="12.5" fill="#334155" font-weight="600">D</text><text x="424" y="112" font-size="12.5" fill="#2563eb" font-weight="600">S</text><line x1="413" y1="140" x2="452" y2="216" stroke="#dc2626" stroke-width="1.4"/><g fill="#1e293b" font-size="11.5" text-anchor="middle"><text x="490" y="230">govt. buys</text><text x="490" y="245">45 units at ₹100</text><text x="490" y="260">= ₹4,500</text></g><text x="280" y="316" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="600">Q (units)</text><text transform="rotate(-90 20 160)" x="20" y="160" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="600">P (₹)</text></svg>',
                },
              ],
            },
            {
              q: 'For the same market, the support price is instead ₹80. Compute the outlay and the full ledger: changes in consumer and producer surplus, the taxpayer cost, and the net.',
              solution: [
                'At ₹80: $Q_d = \\frac{150 - 80}{2} = 35$ and $Q_s = 80 - 30 = 50$.',
                'So the government buys $50 - 35 = 15$ units at ₹80, an outlay of $15 \\times 80 = 1200$.',
                'Now, the benchmark: $CS_0 = 1600$ and $PS_0 = 800$ at (40, 70).',
                'Take consumers: $CS_1 = \\frac{1}{2} \\times (150 - 80) \\times 35 = 1225$, a loss of ₹375.',
                'And growers: $PS_1 = \\frac{1}{2} \\times (80 - 30) \\times 50 = 1250$, a gain of ₹450.',
                'Hence the net: $-375 + 450 - 1200 = -1125$.',
              ],
              answer: 'Outlay ₹1,200; CS −₹375, PS +₹450, taxpayers −₹1,200; net −₹1,125.',
            },
            {
              q: 'A crop faces demand $P = 200 - Q$ (₹ per unit). A good monsoon lifts the harvest from 110 to 130 units. Show that total farm revenue falls, and check the elasticity of demand at the initial point.',
              solution: [
                'Take revenue at 110 units: $P = 200 - 110 = 90$, so $TR_0 = 90 \\times 110 = 9900$.',
                'Now, at 130 units: $P = 200 - 130 = 70$, so $TR_1 = 70 \\times 130 = 9100$.',
                'So revenue falls by ₹800 — a bumper harvest that cuts farm income.',
                'Check elasticity at the start: $E_d = -1 \\times \\frac{90}{110} \\approx -0.82$.',
                'Since $|E_d| = 0.82 < 1$, demand is inelastic where the harvest expanded — extra units lower revenue.',
              ],
              answer: 'Revenue falls from ₹9,900 to ₹9,100 (−₹800); $E_d \\approx -0.82$, inelastic.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Return to the lesson market (demand $P = 100 - Q$, supply $P = 20 + Q$) and raise the support price to ₹90. Compute the outlay, the changes in consumer and producer surplus, and the net; compare with ₹80.',
              solution: [
                'At ₹90: $Q_d = 100 - 90 = 10$ and $Q_s = 90 - 20 = 70$.',
                'So the government buys $70 - 10 = 60$ units at ₹90: $60 \\times 90 = 5400$.',
                'Take consumers: $CS_1 = \\frac{1}{2} \\times (100 - 90) \\times 10 = 50$, a loss of ₹750.',
                'And growers: $PS_1 = \\frac{1}{2} \\times (90 - 20) \\times 70 = 2450$, a gain of ₹1,650.',
                'Hence the net: $-750 + 1650 - 5400 = -4500$, against −₹2,800 at the ₹80 support.',
              ],
              answer: 'Outlay ₹5,400; CS −₹750; PS +₹1,650; net −₹4,500 — worse than −₹2,800 at ₹80.',
            },
            {
              q: 'Exam-style: a support price is announced exactly at the free-market price of ₹60 in the lesson market. What does the government buy, and why?',
              solution: [
                'Take the floor at ₹60: $Q_d = 40$ and $Q_s = 40$.',
                'Check the gap: $Q_s - Q_d = 0$, so no surplus ever reaches the government.',
                'So the floor sits exactly where the market already clears; the guarantee is never used.',
                'Hence purchases are zero and the outlay is ₹0 — a floor at the equilibrium price is non-binding.',
              ],
              answer: 'Nothing: at ₹60, $Q_d = Q_s = 40$, so purchases and outlay are both zero.',
            },
            {
              q: 'Evaluate: "Since the ₹80 support raises producer surplus by ₹1,000, a direct income transfer of ₹1,000 to growers would leave society exactly as well off."',
              solution: [
                'Split the support ledger: consumers −₹600, taxpayers −₹3,200, growers +₹1,000; the net is $-2800$.',
                'Now, under the transfer: growers +₹1,000, taxpayers −₹1,000, consumers unaffected.',
                'Check the net: $0 + 1000 - 1000 = 0$ — a pure transfer, ignoring administrative cost.',
                'So the two policies deliver the same gain to growers, but the support destroys ₹2,800 and pulls quantity above what buyers value.',
                'Hence the claim is false: equally good for growers is not equally good for society.',
              ],
              answer:
                'False: the transfer costs society ₹1,000 for ₹1,000 of farm gain; the support costs ₹3,800 for the same gain.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-the-auction-registers',
  number: '11.3',
  title: 'The Auction Registers',
  concepts: [
    'auction as price discovery',
    'English ascending auction',
    'Dutch descending-clock auction',
    'first-price sealed-bid auction',
    'second-price (Vickrey) auction',
    'weakly dominant strategy',
    'winner\'s curse',
    'India\'s e-auction registers',
  ],
  objectives: [
    'State the rules of the four classic auction formats and name a real register for each.',
    'Show on a numeric example, and then in general, that truthful bidding is weakly dominant in a second-price auction.',
    'Explain the winner\'s curse in common-value auctions and why rational bidders shade.',
    'Describe India\'s spectrum, mineral and mandi e-auction registers qualitatively.',
  ],
  prerequisites: ['micro-the-price-takers-condition', 'micro-nash-introduced'],
  blocks: [
    { kind: 'para', text: 'Lessons 11.1 and 11.2 watched an authority fix a price — a minimum wage above the market, a support price above the clearing level — and traced the shortages and surpluses that follow. This lesson turns the question around: where does a price come from when there is no market yet — no curve, no history, no posted number — only one seller and a handful of buyers who each know their own minds?' },
    { kind: 'para', text: 'The answer is the oldest price-setting machine in commerce: the auction. When the seller does not know what buyers will pay, or a buyer does not know what sellers will accept, an auction discovers the price — the market mechanism compressed into a room. We define the four classic formats, prove the central result — truth-telling is weakly dominant in a second-price auction — with the tools of Lesson 7.4, name the winner\'s curse, and close with India\'s registers.' },

    { kind: 'heading', text: 'Why Auctions Exist' },
    { kind: 'para', text: 'A shopkeeper posts ₹40 a kilogram because years of Tuesday mornings taught her what buyers will pay — a posted price is knowledge, and for everyday goods it is cheap. But consider a unique lot: a painting, a rare stamp, the morning\'s first consignment of flowers, the right to drill one block of a coalfield. No history prices such lots; nobody, least of all the seller, knows the highest willingness to pay in the room.' },
    { kind: 'para', text: 'An auction manufactures this knowledge on the spot. It stages controlled competition among buyers — or among sellers, in procurement — under rules that extract bids, and the bids reveal willingness to pay. The demand side is not here a summary of past behaviour: it is present in the room, and the auctioneer calls it into existence, one increment at a time.' },
    { kind: 'callout', tone: 'definition', title: 'Auction, Defined', text: '**An auction** is said to be a market institution in which a good or a right is allocated by competitive bids under pre-announced rules, the price emerging as an output of those rules. Thus, $p^*$ is discovered, not posted.' },
    { kind: 'para', text: 'For example, the discovery problem wears a different face in each register:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      '(i) an estate sale — one painting, no history, a room of collectors;',
      '(ii) a spectrum sale — one band, a few firms, a national stake in an honest price;',
      '(iii) a mandi morning — one lot of tomatoes, perishable by noon.',
    ] },
    { kind: 'terms', items: [
      { term: 'auction', def: 'A market institution that allocates a good or right by competitive bids under fixed, pre-announced rules.' },
      { term: 'bid', def: 'A stated willingness to pay a specific price, aloud or sealed according to the format.' },
      { term: 'price discovery', def: 'Eliciting the highest available willingness to pay and converting it into the transaction price.' },
      { term: 'reserve price', def: 'A seller-set minimum below which the lot will not be sold.' },
    ] },
    { kind: 'para', text: 'Two features complete the anatomy. The seller may set a reserve price — a floor below which the lot will not be sold, whatever the bidding. The format may be open, every bid public as it happens, or sealed, every bid private until the envelopes open together; how much bidders see while they bid drives everything strategic that follows. For the policymaker, the auction is rationing with the price left free: the quantity is fixed, the price does the rationing, and the lot goes to whoever values it most — where Lesson 11.1\'s queues would have rationed badly.' },
    { kind: 'callout', tone: 'insight', title: 'The Missing-Market Fix', text: 'Price controls push a price away from a known equilibrium; an auction finds a price when no equilibrium has ever been observed. Where the good is unique and the bidders are in the room, the auction compresses the whole market mechanism into an afternoon.' },

    { kind: 'heading', text: 'The Four Classic Formats' },
    { kind: 'para', text: 'Auctions differ along one design axis: how the price moves, and what each bidder sees while it moves. Two formats let the price travel aloud — upward in one, downward in the other — and two lock the bids in envelopes. The map below gathers the four institutions that result.' },
    { kind: 'para', text: '**The English auction** is the ascending oral format: the auctioneer opens low, bidders top one another in public — ₹500, 520, 540 — until nobody raises again, and the last one standing takes the lot at the final price. It is the format of the art-house and the antiques trade, and its pulse is discipline: stay in while the price is below your value, drop out the moment it passes it.' },
    { kind: 'para', text: '**The Dutch auction** is the descending clock: the price opens high and falls with a steady tick until some buyer stops the clock and claims the lot at the price showing. Waiting is a gamble — every tick a better bargain, every tick a bigger risk that a rival catches the price first. Built for speed and perishability in the Netherlands, it moves vast volumes of blooms and fish before the day warms.' },
    { kind: 'para', text: '**The first-price sealed-bid auction** removes the room: each bidder submits one sealed envelope, the envelopes open together, and the highest bid wins and pays its own number. Tenders and sales of mineral and drilling rights run this way — sealed tenders are its twin. The burden falls on your own figure: bid full value and every win earns exactly zero surplus; bid too low and you win nothing. So serious bidders shade — bidding below value to leave surplus.' },
    { kind: 'para', text: '**The second-price sealed-bid auction** keeps the envelopes but changes the bill: the highest bid wins, yet the winner pays the second-highest bid, not her own. The format lives in stamp auctions, where dealers and collectors have long trusted the rule. It carries the name of William Vickrey, whose 1961 analysis explained why it works — recognised in the 1996 Nobel memorial prize. Why stamp rooms adopted the rule is the strategic core of this lesson.' },
    { kind: 'figure', caption: 'The four classic auction formats as a map: rules, home register and one strategic note per panel. Notice who sets the price the winner pays — the closest rival in the English and second-price rooms, your own hand in the Dutch and first-price rooms.', svg: '<svg viewBox="0 0 960 504" width="100%" role="img" aria-label="Map of the four classic auction formats: English, Dutch, first-price sealed and second-price, each with rules, register and strategy note"><rect x="0" y="0" width="960" height="504" fill="#ffffff"/><rect x="12" y="12" width="452" height="228" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="26" y="42" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e293b">ENGLISH — ASCENDING ORAL</text><text x="26" y="60" font-family="Georgia, serif" font-size="11" fill="#64748b">open outcry · the price rises</text><line x1="398" y1="54" x2="440" y2="27" stroke="#7c3aed" stroke-width="2"/><line x1="440" y1="27" x2="431" y2="28" stroke="#7c3aed" stroke-width="2"/><line x1="440" y1="27" x2="438" y2="36" stroke="#7c3aed" stroke-width="2"/><line x1="26" y1="72" x2="450" y2="72" stroke="#d97706" stroke-width="1.2"/><text x="26" y="92" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">RULES</text><text x="26" y="109" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Auctioneer opens low; bidders top one another aloud;</text><text x="26" y="125" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">the last one standing wins at the final price.</text><text x="26" y="149" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">REGISTER</text><text x="26" y="166" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Art and antiques — the evening sale room.</text><text x="26" y="190" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">STRATEGY</text><text x="26" y="207" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Stay in while the price is below your value;</text><text x="26" y="223" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">drop out the moment it passes it.</text><rect x="496" y="12" width="452" height="228" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="510" y="42" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e293b">DUTCH — DESCENDING CLOCK</text><text x="510" y="60" font-family="Georgia, serif" font-size="11" fill="#64748b">open clock · the price falls</text><line x1="866" y1="27" x2="928" y2="53" stroke="#334155" stroke-width="2"/><line x1="928" y1="53" x2="919" y2="53" stroke="#334155" stroke-width="2"/><line x1="928" y1="53" x2="925" y2="44" stroke="#334155" stroke-width="2"/><line x1="510" y1="72" x2="934" y2="72" stroke="#d97706" stroke-width="1.2"/><text x="510" y="92" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">RULES</text><text x="510" y="109" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Clock opens high; the price ticks down; the first</text><text x="510" y="125" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">buyer to stop it claims the lot at that price.</text><text x="510" y="149" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">REGISTER</text><text x="510" y="166" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Flowers and fish in the Netherlands — Aalsmeer.</text><text x="510" y="190" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">STRATEGY</text><text x="510" y="207" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Choose your catch-price: wait for a bargain,</text><text x="510" y="223" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">risk a rival catching the clock first.</text><rect x="12" y="264" width="452" height="228" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="26" y="294" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e293b">FIRST-PRICE SEALED BID</text><text x="26" y="312" font-family="Georgia, serif" font-size="11" fill="#64748b">envelopes open together</text><rect x="386" y="282" width="26" height="18" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><polyline points="386,282 399,293 412,282" fill="none" stroke="#1e293b" stroke-width="1.5"/><rect x="406" y="290" width="26" height="18" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><polyline points="406,290 419,301 432,290" fill="none" stroke="#1e293b" stroke-width="1.5"/><line x1="26" y1="324" x2="450" y2="324" stroke="#d97706" stroke-width="1.2"/><text x="26" y="344" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">RULES</text><text x="26" y="361" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">One sealed bid each; envelopes open together;</text><text x="26" y="377" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">highest bid wins and pays its own number.</text><text x="26" y="401" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">REGISTER</text><text x="26" y="418" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Tenders and mineral rights — the tender room.</text><text x="26" y="442" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">STRATEGY</text><text x="26" y="459" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Shade below your value: paying your own bid</text><text x="26" y="475" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">at full value leaves no surplus on any win.</text><rect x="496" y="264" width="452" height="228" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="510" y="294" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e293b">SECOND-PRICE (VICKREY)</text><text x="510" y="312" font-family="Georgia, serif" font-size="11" fill="#64748b">envelopes open together</text><rect x="864" y="274" width="34" height="22" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><polyline points="864,274 881,288 898,274" fill="none" stroke="#1e293b" stroke-width="1.5"/><text x="881" y="312" font-family="Georgia, serif" font-size="10.5" fill="#64748b" text-anchor="middle">pays 2nd</text><line x1="510" y1="324" x2="934" y2="324" stroke="#d97706" stroke-width="1.2"/><text x="510" y="344" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">RULES</text><text x="510" y="361" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Highest bid wins — but pays the second-highest</text><text x="510" y="377" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">bid, not its own number.</text><text x="510" y="401" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">REGISTER</text><text x="510" y="418" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Stamps — the room Vickrey analysed in 1961.</text><text x="510" y="442" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#334155">STRATEGY</text><text x="510" y="459" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Bid your true value: truth-telling is</text><text x="510" y="475" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">weakly dominant (proved below).</text></svg>' },
    { kind: 'table', caption: 'The four formats at a glance.', head: ['Format', 'How the price moves', 'The winner pays', 'Home register'], rows: [
      ['English', 'rises by open outcry', 'the final standing bid', 'art and antiques'],
      ['Dutch', 'falls on a clock until stopped', 'the price at the stop', 'flowers and fish, Netherlands'],
      ['First-price sealed', 'locked in envelopes', 'her own bid', 'tenders and mineral rights'],
      ['Second-price (Vickrey)', 'locked in envelopes', 'the second-highest bid', 'stamps'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'Vickrey and the Stamp Rooms', text: 'The second-price rule was not invented in a seminar. Postage-stamp auctions were using it before William Vickrey\'s 1961 paper, \'Counterspeculation, Auctions, and Competitive Sealed Tenders\', asked why bidders could safely tell the truth in that room and no other.' },
    { kind: 'para', text: 'One quiet mapping will do heavy lifting. The English and second-price auctions are strategic cousins: in both, the price you pay is set by someone else\'s bid — the last rival standing, or the second envelope — and your action merely decides whether you are there when the price is called. The Dutch and first-price auctions are the other pair: the price you pay is your own chosen number.' },
    { kind: 'terms', items: [
      { term: 'English auction', def: 'Ascending open format: bidders top one another aloud until one remains; the winner pays the final bid. Register: art and antiques.' },
      { term: 'Dutch auction', def: 'Descending clock: the price falls until a buyer stops it and takes the lot at that price. Register: Dutch flower and fish markets.' },
      { term: 'first-price sealed-bid auction', def: 'Sealed format: the highest bid wins and pays its own number, so bidders shade. Register: tenders and mineral rights.' },
      { term: 'second-price (Vickrey) auction', def: 'Sealed format: the highest bid wins but pays the second-highest bid, making truth-telling weakly dominant. Register: stamps.' },
    ] },

    { kind: 'heading', text: 'Truth-Telling in the Second-Price Auction' },
    { kind: 'para', text: 'Fix the setting first. A bidder\'s value is private when it is her own number, known to her and untouched by anyone else\'s information — a collector bidding for a stamp she intends to keep is the canonical case. The second-price auction asks each bidder one question — what is the most you would ever pay? — and charges the winner not her answer but her closest rival\'s.' },
    { kind: 'callout', tone: 'definition', title: 'Dominant Strategy, Defined', text: '**A strategy** is said to be dominant for a player if it yields at least as high a payoff as any other available strategy against every possible play of her rivals. Thus, $u(s^{*}, s_{-i}) \\ge u(s, s_{-i})$ for every rival play $s_{-i}$ and every alternative $s$. If the inequality is strict for at least one $s_{-i}$, the strategy is weakly dominant.' },
    { kind: 'para', text: 'Lesson 7.4 introduced this as the strongest statement game theory can make about a player: a dominant strategy demands no beliefs about rivals and no equilibrium reasoning — it is the move that cannot be beaten. Very few games grant one; the second-price auction is the celebrated exception.' },
    { kind: 'example', title: 'A lot worth ₹500 under the second-price rule: compare bids of 500, 550 and 480.', steps: [
      'Set up: you win whenever your bid beats the rival\'s bid $r$; on winning you pay $r$ — the second price.',
      'Bid truthfully, 500: you win and pay $r$ whenever $r < 500$, banking $500 - r > 0$; you lose whenever $r > 500$, which is right, since winning there would mean overpaying.',
      'Overbid, 550: against $r = 520$ you win and pay 520 for a lot worth 500 — surplus $500 - 520 = -20$; the overbid only creates losses in the band $500 < r < 550$.',
      'Underbid, 480: against $r = 490$ you lose a lot worth 500 that truth would have won at 490 — a gain of $500 - 490 = 10$ forgone; the underbid only destroys gains in $480 < r < 500$.',
      'Hence the truthful bid is never worse than either lie and strictly better against some rival bids — the table below arrays all three — truth-telling is weakly dominant.',
    ], answer: 'Bidding the true value, 500, is weakly dominant.' },
    { kind: 'figure', caption: 'The second-price payoff table at a true value of 500: rows are your bid, columns the rival\'s bid. The red cell — the overbid 550 wins at 530 and posts −30; the amber cell — the underbid 480 loses to 490 and forgoes +10; the truthful row is never worse in any column and strictly better in those two. Ties are set aside.', svg: '<svg viewBox="0 0 840 470" width="100%" role="img" aria-label="Payoff table for the bids 550, 500 and 480 against rival bids of 460, 490 and 530 in a second-price auction"><rect x="0" y="0" width="840" height="470" fill="#ffffff"/><text x="16" y="28" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#1e293b">SECOND-PRICE SURPLUS AT A TRUE VALUE OF 500</text><text x="16" y="46" font-family="Georgia, serif" font-size="10.5" fill="#64748b">win if your bid beats the rival bid; on a win pay the rival bid; surplus = 500 − price</text><text x="124" y="62" font-family="Georgia, serif" font-size="11" fill="#64748b">YOUR BID ↓</text><text x="530" y="62" font-family="Georgia, serif" font-size="11" fill="#64748b" text-anchor="middle">RIVAL BIDS →</text><rect x="612" y="182" width="156" height="66" rx="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><rect x="452" y="252" width="156" height="66" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="120" y="70" width="650" height="250" fill="none" stroke="#2563eb" stroke-width="1.6"/><line x1="120" y1="110" x2="770" y2="110" stroke="#2563eb" stroke-width="1.6"/><line x1="120" y1="180" x2="770" y2="180" stroke="#94a3b8" stroke-width="1.4"/><line x1="120" y1="250" x2="770" y2="250" stroke="#94a3b8" stroke-width="1.4"/><line x1="290" y1="70" x2="290" y2="320" stroke="#94a3b8" stroke-width="1.4"/><line x1="450" y1="70" x2="450" y2="320" stroke="#94a3b8" stroke-width="1.4"/><line x1="610" y1="70" x2="610" y2="320" stroke="#94a3b8" stroke-width="1.4"/><text x="370" y="96" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">460</text><text x="530" y="96" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">490</text><text x="690" y="96" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">530</text><text x="282" y="149" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="end">OVER-BID 550</text><text x="282" y="219" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="end">TRUE BID 500</text><text x="282" y="289" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="end">UNDER-BID 480</text><rect x="126" y="186" width="160" height="56" rx="8" fill="none" stroke="#7c3aed" stroke-width="1.6"/><text x="370" y="138" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">win · pay 460</text><text x="370" y="162" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#2563eb" text-anchor="middle">+40</text><text x="530" y="138" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">win · pay 490</text><text x="530" y="162" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#2563eb" text-anchor="middle">+10</text><text x="690" y="138" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">win · pay 530</text><text x="690" y="162" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#dc2626" text-anchor="middle">−30</text><text x="370" y="208" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">win · pay 460</text><text x="370" y="232" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#2563eb" text-anchor="middle">+40</text><text x="530" y="208" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">win · pay 490</text><text x="530" y="232" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#2563eb" text-anchor="middle">+10</text><text x="690" y="208" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">lose</text><text x="690" y="232" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#334155" text-anchor="middle">0</text><text x="370" y="278" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">win · pay 460</text><text x="370" y="302" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#2563eb" text-anchor="middle">+40</text><text x="530" y="278" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">lose (could pay 490)</text><text x="530" y="302" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#d97706" text-anchor="middle">0, forgo 10</text><text x="690" y="278" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">lose</text><text x="690" y="302" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#334155" text-anchor="middle">0</text><rect x="124" y="346" width="14" height="14" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4"/><text x="146" y="357" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">the overbid 550 wins at 530 — pays 30 above value</text><rect x="124" y="368" width="14" height="14" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><text x="146" y="379" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">the underbid 480 loses to 490 and forgoes a gain of 10</text><rect x="124" y="390" width="14" height="14" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="146" y="401" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">truth (500) never does worse in any column — and strictly better in those two</text><text x="140" y="436" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e293b">Truth-telling is weakly dominant: never worse, sometimes strictly better.</text></svg>' },
    { kind: 'derivation', title: 'Truth-Telling Is Weakly Dominant', statement: 'In a private-value second-price auction, bidding one\'s value weakly dominates every other bid.', steps: [
      { label: 'Write the payoff', formula: 'u(b, r) = v - r \\ \\text{if}\\ b > r, \\qquad u(b, r) = 0 \\ \\text{if}\\ b < r', explanation: 'Your bid decides only whether you win; the price you pay on winning is the rival\'s bid.' },
      { label: 'Raise the bid', formula: 'b > v', explanation: 'The extra bid matters only in the band $v < r < b$, where it turns a harmless loss into a win paying $r > v$.' },
      { label: 'Lower the bid', formula: 'b < v', explanation: 'The missing bid matters only in the band $b < r < v$, where it turns a profitable win worth $v - r$ into a loss.' },
      { label: 'Compare', formula: 'u(v, r) \\ge u(b, r)\\ \\text{for all } r, \\ \\text{strictly for some } r', explanation: 'Truth never hurts and sometimes helps, against every possible rival bid.' },
    ], result: 'Bidding one\'s true value $v$ is weakly dominant: never worse than any alternative $b$, strictly better whenever the rival\'s bid falls between them.' },
    { kind: 'formula', name: 'Second-price payoff', latex: 'u(b, r) = v - r \\ \\text{if } b > r, \\qquad u(b, r) = 0 \\ \\text{if } b < r', note: 'the bid decides the win; the rival\'s bid sets the price' },
    { kind: 'formula', name: 'Vickrey truth rule', latex: 'b^{*} = v', note: 'in a private-value second-price auction the weakly dominant bid is your true value' },
    { kind: 'callout', tone: 'insight', title: 'Why the Second Price Is the Trick', text: 'Your bid in any auction is a claim — this is the most I would ever pay. In a first-price auction the claim is also the bill, so you understate it; in a second-price auction the bill is set by the market, so the honest claim costs nothing. The rule separates claim from price, and honesty follows.' },
    { kind: 'para', text: 'The English auction inherits the property in a softer form: with the price rising in the open, a bidder can stay in until the price touches her value, and no rival\'s play can punish that discipline. The two sealed formats are not symmetric: the second-price envelope imitates the open room; the first-price envelope does not. Where a first-price rule governs — tenders, mineral rights, the rooms below — shading returns, and with it the most expensive mistake in auction theory.' },
    { kind: 'terms', items: [
      { term: 'private value', def: 'A bidder\'s personal valuation, known to her alone and independent of rivals\' information.' },
      { term: 'dominant strategy', def: 'A strategy at least as good as any alternative against every possible play of the rivals.' },
      { term: 'weakly dominant strategy', def: 'Never worse than any alternative and strictly better against at least one rival play.' },
    ] },

    { kind: 'heading', text: 'The Winner\'s Curse' },
    { kind: 'para', text: 'Now change one word of the setting and the result inverts. In an oil-tract auction the lot\'s value is common: the same oil sits under the same ground, worth the same number to every bidder — a number nobody knows; each firm holds only an estimate, centred on the truth and noisy around it. When the envelopes open, the highest estimate wins — that is, the bidder who overestimated the most. Winning is not good news here: it is the loudest possible signal that your number was the most optimistic in the room. This is the winner\'s curse.' },
    { kind: 'para', text: 'The rational bidder therefore never bids her estimate. She shades below it — by how much depends on the noise and the number of rivals — because she must bid not as if her estimate were the truth, but as if it were the highest of many. The discipline is easy to state and easy to forget: condition on winning. Ask what the tract is worth given that every rival\'s number came in below yours. Bidders who skip this step lose on average, systematically, whenever they win: the auction finds the optimist and sends the optimist the bill.' },
    { kind: 'callout', tone: 'warn', title: 'The Curse in One Line', text: 'In a common-value auction, the fact that you won is evidence that you bid too high. Bid as if you knew you had the highest estimate — because if you win, you did.' },
    { kind: 'example', title: 'Four firms estimate an oil tract whose true value is ₹120 crore (an assumed figure); each bids its estimate in a first-price sealed auction. Who wins, at what cost?', steps: [
      'Take the estimates as assumed values — 105, 118, 120 and 132 crore — four noisy readings of one truth of 120.',
      'Bid-as-estimate: the bids are 105, 118, 120 and 132; the highest wins and pays 132 for a tract worth 120.',
      'Check the winner\'s arithmetic: surplus $= 120 - 132 = -12$ crore — overpayment exactly equal to the estimation error.',
      'Now shade: if every firm trims 10, the bids become 95, 108, 110 and 122; the same firm still wins, paying $122 - 120 = 2$ crore too much.',
      'Hence mild shading is not enough — the required discount grows with the noise and the number of rivals.',
    ], answer: 'The 132-estimate firm wins and overpays by ₹12 crore; shading by 10 still pays ₹122 for a tract worth ₹120.' },
    { kind: 'derivation', title: 'Why The Winner Overpays', statement: 'With several unbiased estimates of one common value, the expected highest estimate exceeds the value itself.', steps: [
      { label: 'Model each estimate', formula: 'e_i = v + \\epsilon_i, \\qquad E[\\epsilon_i] = 0', explanation: 'Each of the $n$ bidders observes the same value $v$ through private, honest noise.' },
      { label: 'Order the estimates', formula: '\\max_i e_i = v + \\max_i \\epsilon_i', explanation: 'The highest estimate belongs to the bidder who drew the largest error term.' },
      { label: 'Take expectations', formula: 'E[\\max_i e_i] = v + E[\\max_i \\epsilon_i] > v', explanation: 'The largest of several zero-mean errors is positive on average.' },
      { label: 'Read the bid', formula: '\\text{bid} = \\max_i e_i \\ \\Rightarrow\\ E[\\text{overpayment}] = E[\\max_i \\epsilon_i]', explanation: 'A bidder who bids her estimate wins exactly when her error is the maximum — and pays for it in full.' },
    ], result: 'The highest estimate overstates the common value on average, $E[\\max_i e_i] > v$, so bidding it overpays on average — the winner\'s curse.' },
    { kind: 'terms', items: [
      { term: 'common value', def: 'A lot worth the same number to every bidder, though none knows it — oil tracts, spectrum, lots resold into one market.' },
      { term: 'winner\'s curse', def: 'The tendency of a common-value winner to be the bidder who most overestimated the lot.' },
      { term: 'bid shading', def: 'Bidding below one\'s value — or one\'s estimate, in a common-value room — to leave surplus or allow for winning\'s optimism.' },
    ] },

    { kind: 'heading', text: 'The Indian Register' },
    { kind: 'para', text: 'India runs some of the world\'s largest auctions, and the register is worth naming because examinations ask for it qualitatively. Telecom spectrum is allocated by auction: the Department of Telecommunications conducts electronic, multi-round, ascending sales in which operators bid for frequency bands. No posted price for a band can be known in advance; the auction discovers what the room will pay — and the transparency is itself policy, for the courts insisted that scarce national resources be allotted by public rules rather than discretion.' },
    { kind: 'para', text: 'Minerals took the same road. After the Supreme Court cancelled the earlier coal-block allocations in 2014, the Coal Mines (Special Provisions) Act, 2015 moved allocation to electronic auctions — blocks offered under published rules, bids arriving in timed, auditable rounds. Mining rights are a common-value register: the same coal under the same hill for every bidder, so the winner\'s curse is a live hazard here, and rational bidders shade.' },
    { kind: 'para', text: 'The third register is agricultural. The mandi, the regulated wholesale market, has always sold produce by open outcry; the National Agriculture Market platform, e-NAM, launched in 2016, wires mandis into one electronic marketplace where distant buyers bid and the price is discovered by e-auction. For a farmer\'s morning lot there is no posted price; the e-auction is price discovery at the speed of the internet, and its transparent record is a quiet policy against under-payment.' },
    { kind: 'para', text: 'Notice which formats these registers chose: ascending, electronic, open-information rooms — where honest discovery matters most — while sealed tenders survive where a government department weighs offers in private. Format choice is policy: the rules of the room decide who tells the truth, who shades, and who can be audited.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-Style Note', text: 'UGC NET and competitive examinations test auctions at three depths: identify the format from its rules; state the Vickrey truth-telling result with its numeric logic; name the winner\'s curse with the oil-tract register. India\'s spectrum, coal and e-NAM registers are the standard examples for questions on price discovery.' },

    { kind: 'heading', text: 'The Doorway' },
    { kind: 'para', text: 'This lesson priced the intuition; the deep structure belongs to game theory\'s advanced registers: equilibrium bidding in first-price auctions, the revenue-equivalence theorem linking all four formats, and mechanism design — auctions built to order, from spectrum to internet advertising. The 2020 Nobel memorial prize to Paul Milgrom and Robert Wilson was awarded for exactly this field.' },
    { kind: 'para', text: 'What to carry out of the room is short:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      '(i) an auction is price discovery — the market mechanism compressed into a room;',
      '(ii) four formats — English, Dutch, first-price sealed, second-price (Vickrey) — each with rules and register;',
      '(iii) in a private-value second-price auction, bidding your value is weakly dominant;',
      '(iv) in a common-value room the winner is the leading overestimator, so bidders shade;',
      '(v) India\'s spectrum, mineral and mandi registers are price discovery as public policy.',
    ] },
    { kind: 'para', text: 'The next time you meet a price in the wild — a wage, a fare, a crop, a band of spectrum — ask who ran the room. Somebody set the rules by which that number was discovered, and the rules decide who tells the truth, who shades, and who pays too much. Auctions are the market with its plumbing exposed; game theory is the room beyond the door.' },

    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'In which auction format does the price fall until a buyer stops it and claims the lot?', options: ['English (ascending oral)', 'Dutch (descending clock)', 'First-price sealed-bid', 'Second-price sealed-bid (Vickrey)'], answer: 1, explain: 'The Dutch clock opens high and ticks down until the first catch; the English format rises aloud, and the two sealed formats keep bids private until the envelopes open together.' },
      { q: 'You value a stamp at ₹500 in a second-price sealed-bid auction. Bidding ₹500 is best described as…', options: ['strictly dominant — always better', 'weakly dominant — never worse, sometimes strictly better', 'sound only if rivals bid truthfully', 'dominated — a 480 bid earns more'], answer: 1, explain: 'Truth never loses, and it strictly beats the overbid in the band 500 to 550 and the underbid in 480 to 500 — so it is weak, not strictly, dominant, whatever the rivals do.' },
      { q: 'In a second-price auction you bid ₹550 for a lot you value at ₹500; the rival bids ₹530. Your surplus is…', options: ['+50', '+30', '0', '−30'], answer: 3, explain: 'Your 550 beats 530, so you win and pay the second price, 530, for a lot worth 500: surplus $500 - 530 = -30$. The positive options credit the gap between the bids; 0 would require losing, which the overbid prevents.' },
      { q: 'The winner\'s curse bites hardest in auctions where…', options: ['the lot\'s value is private to each bidder', 'the lot\'s value is common but unknown, as with oil tracts', 'the auctioneer sets a reserve price', 'the format is second-price sealed-bid'], answer: 1, explain: 'With private values, winning means the lot suited your taste, not that you overestimated; with a common value the winner is systematically the most optimistic estimate. A reserve or second-price rule shapes strategy but creates no curse.' },
      { q: 'Why do rational bidders shade below value in a first-price sealed-bid auction?', options: ['Because the winner pays her own bid, leaving no surplus at full value', 'Because shading raises the probability of winning', 'Because sealed bids at full value are not permitted', 'Because the second-highest bid must be covered'], answer: 0, explain: 'The winner pays her own number, so a full-value bid guarantees zero surplus on every win; shading trades some chance of winning for surplus when you win. It lowers that chance, and the second price is irrelevant here.' },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'In a second-price auction you value the lot at ₹800. Find your surplus if (a) you bid 900 against a rival bid of 860; (b) you bid 750 against 790; (c) you bid 800 against 790 and against 830.', solution: [
          'Set up: you win whenever your bid beats the rival\'s; on winning you pay the rival\'s bid.',
          '(a) Bid 900 against 860: you win and pay 860, so the surplus is $800 - 860 = -60$.',
          '(b) Bid 750 against 790: you lose; truth at 800 would have won and paid 790, banking $800 - 790 = +10$.',
          '(c) Bid 800: against 790 you bank $800 - 790 = +10$; against 830 you lose, correctly, since paying 830 for 800 would cost 30.',
          'Hence 800 is never worse than either lie and strictly better in (a) and (b): weakly dominant.',
        ], answer: 'The overbid loses 60, the underbid forgoes 10; the truthful bid banks +10 when it wins.' },
        { q: 'A collector values a print at ₹400 in a second-price auction; the rival bids either 380 or 420. Tabulate her surplus for bids of 400, 460 and 350, and identify where each lie strictly hurts.', solution: [
          'Split by rival bid: on a win the surplus is $400 - r$, on a loss 0.',
          'Rival 380: bid 400 wins at 380 → +20; bid 460 also wins at 380 → +20; bid 350 loses → 0.',
          'Rival 420: bid 400 loses → 0; bid 460 wins at 420 → $400 - 420 = -20$; bid 350 loses → 0.',
          'So, the overbid strictly hurts only against 420, the underbid only against 380; truth matches or beats both everywhere.',
        ], answer: 'Truth (400) weakly dominates: the overbid turns a 0 into −20 against 420, the underbid turns +20 into 0 against 380.' },
        { q: 'A consignment of fish you value at ₹1,000 is sold on a Dutch clock. Why is choosing your catch-price the same as choosing your bid in a first-price sealed auction, and why catch below ₹1,000?', solution: [
          'Take the rule: the clock falls until some buyer stops it, paying the price then showing.',
          'Now, your catch-price is fixed in advance on your own information, unseen by rivals — exactly a sealed bid.',
          'If it wins, you pay it in full: the bill is your own chosen price, as in a first-price auction.',
          'Check the extremes: catching at 1,000 always wins but pays full value — zero surplus; catching low leaves margin but often loses the lot.',
          'Hence catch below 1,000, trading some probability of winning for surplus when you do win.',
        ], answer: 'The catch-price is a first-price bid: set it below ₹1,000, since paying your own full value guarantees zero surplus.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Four firms estimate one mineral block whose true value is ₹120 crore (an assumed figure); the estimates are 105, 118, 120 and 132 crore. (a) If each bids its estimate in a first-price sealed auction, who wins and by how much does the winner overpay? (b) What if every firm shades by 10? (c) What shading just neutralises the curse?', solution: [
          'Take the estimates as readings around the common truth of 120; the highest in the room is 132.',
          '(a) Bidding the estimates: the bids are 105, 118, 120 and 132, so the 132 firm wins and pays 132 for a block worth 120 — overpaying $132 - 120 = 12$ crore.',
          '(b) Shading by 10: bids 95, 108, 110 and 122; the same firm wins at 122, still overpaying $122 - 120 = 2$ crore.',
          '(c) Shading by 12: bids 93, 106, 108 and 120; the winner pays exactly 120 and breaks even.',
          'Hence the required shading equals the optimism of holding the highest estimate, as the number line shows.',
        ], answer: 'Overpays ₹12 crore at truthful bidding; shading 10 still overpays ₹2 crore; shading 12 breaks even.', figures: [
          { caption: 'Four noisy estimates of one tract worth 120 crore (assumed); the highest, 132, is circled as the winning bid — the room\'s leading optimist pays for the room\'s noise.', svg: '<svg viewBox="0 0 560 210" width="100%" role="img" aria-label="Number line showing four estimates of a tract valued at 120 crore, with the highest estimate, 132, circled as the winning overestimate"><rect x="0" y="0" width="560" height="210" fill="#ffffff"/><text x="16" y="26" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e293b">FOUR ESTIMATES OF ONE TRACT — TRUE VALUE 120 (ASSUMED)</text><line x1="60" y1="120" x2="534" y2="120" stroke="#1e293b" stroke-width="1.6"/><line x1="534" y1="120" x2="524" y2="116" stroke="#1e293b" stroke-width="1.6"/><line x1="534" y1="120" x2="524" y2="124" stroke="#1e293b" stroke-width="1.6"/><line x1="290" y1="62" x2="290" y2="130" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/><text x="290" y="56" font-family="Georgia, serif" font-size="11" fill="#dc2626" text-anchor="middle">true value 120</text><circle cx="118" cy="120" r="5" fill="#334155"/><circle cx="267" cy="120" r="5" fill="#334155"/><circle cx="290" cy="120" r="5" fill="#334155"/><circle cx="428" cy="120" r="6" fill="#dc2626"/><circle cx="428" cy="120" r="11" fill="none" stroke="#dc2626" stroke-width="1.6"/><text x="118" y="99" font-family="Georgia, serif" font-size="10.5" fill="#334155" text-anchor="middle">105</text><text x="267" y="99" font-family="Georgia, serif" font-size="10.5" fill="#334155" text-anchor="middle">118</text><text x="306" y="96" font-family="Georgia, serif" font-size="10.5" fill="#334155">120</text><text x="428" y="99" font-family="Georgia, serif" font-size="10.5" font-weight="bold" fill="#dc2626" text-anchor="middle">132 — wins</text><text x="60" y="140" font-family="Georgia, serif" font-size="10.5" fill="#1e293b" text-anchor="middle">100</text><text x="175" y="140" font-family="Georgia, serif" font-size="10.5" fill="#1e293b" text-anchor="middle">110</text><text x="290" y="140" font-family="Georgia, serif" font-size="10.5" fill="#1e293b" text-anchor="middle">120</text><text x="405" y="140" font-family="Georgia, serif" font-size="10.5" fill="#1e293b" text-anchor="middle">130</text><text x="520" y="140" font-family="Georgia, serif" font-size="10.5" fill="#1e293b" text-anchor="middle">140</text><text x="290" y="158" font-family="Georgia, serif" font-size="10.5" fill="#64748b" text-anchor="middle">estimates and true value, ₹ crore</text><text x="280" y="178" font-family="Georgia, serif" font-size="11.5" fill="#1e293b" text-anchor="middle">the highest estimate wins the block and pays 132 for 120 — overpays 12</text><text x="280" y="196" font-family="Georgia, serif" font-size="11" fill="#64748b" text-anchor="middle">after uniform shading of 10 the winner still pays 122</text></svg>' },
        ] },
        { q: 'Three bidders with values 600, 500 and 400 meet in an English (ascending oral) auction with no reserve. Who wins, at roughly what price, and what is the connection to the second-price result?', solution: [
          'Set up behaviour: each bidder stays in while the price is below her value.',
          'The price climbs; the 400-bidder drops out first, then the 500-bidder drops out just above 500.',
          'So, the 600-bidder wins at a price marginally above 500 — the second-highest value — not at 600.',
          'Now, the winner pays the point where the closest rival quit, that rival\'s value — the open-room cousin of the second price.',
          'Hence the ascending format delivers the second-price outcome: the highest-value bidder wins and pays roughly the second-highest value.',
        ], answer: 'The 600-bidder wins at roughly ₹500 — the second-highest value — the open-room cousin of the Vickrey outcome.' },
        { q: 'Classify each lot as closer to a private-value or a common-value register, with one line of reason: postage stamps for collectors; an oil-exploration tract; a morning consignment of cut flowers bought by wholesalers; a painting at an evening sale.', solution: [
          'Ask the sorting question: is the lot worth the same number to every bidder (common), or a different number by taste (private)?',
          'Oil tract: the same oil under the ground for every firm — common value, home of the winner\'s curse.',
          'Stamps: each collector\'s pleasure is her own, and the lot is mostly kept, not resold — private value.',
          'Painting: tastes and walls differ — closer to private value, with a common element only for pure dealers.',
          'Cut flowers: wholesalers resell into one shared market price yet differ in local demand — a mixed register leaning common.',
        ], answer: 'Common: the oil tract and, leaning common, the flowers; private: the stamps and, mostly, the painting.' },
      ] },
    ] },
  ],
}

const lesson4: Lesson = {
  id: 'micro-the-behavioural-doorway',
  number: '11.4',
  title: 'The Behavioural Doorway',
  concepts: [
    'framing effect',
    'anchoring',
    'loss aversion and prospect theory',
    'sunk-cost fallacy',
    'hyperbolic discounting and present bias',
    'ultimatum game and social preferences',
    'nudges and choice architecture',
  ],
  objectives: [
    'State the standard model\'s portrait of the consumer, the firm and the market, and defend it fairly as a benchmark',
    'Name five wobbles of the standard model, give the register of evidence for each, and say which axiom or lesson each challenges',
    'Compute the expected value of a small gamble and show why loss aversion with a coefficient near 2 refuses it',
    'Demonstrate time inconsistency with a quasi-hyperbolic calculation',
    'Distinguish the repairs reading of the wobbles from the deeper challenge, and explain the nudge register in policy',
  ],
  prerequisites: ['micro-the-axioms-read', 'micro-the-welfare-theorems'],
  blocks: [
    {
      kind: 'para',
      text: 'This is the last lesson, and it changes register. We put the whole machine on the table and ask, honestly, where it wobbles. Each wobble is a register — a repeatable observation, usually experimental, in which people choose in a direction the standard model forbids. Naming them is the programme of behavioural economics.',
    },
    {
      kind: 'heading',
      text: 'The Portrait Recalled, Honestly',
    },
    {
      kind: 'para',
      text: 'Recall the portrait. The consumer arrives with complete, transitive, more-is-better preferences and maximizes utility on a budget line until the marginal rate of substitution equals the price ratio. The firm maximizes profit on its cost curves until marginal cost meets marginal revenue. Supply meets demand; markets clear.',
    },
    {
      kind: 'para',
      text: 'The machine has four moving parts: preferences given and stable, scarcity as a constraint, optimization as the discipline of choice, equilibrium as the clearing condition. The welfare theorems then certify the result: every competitive equilibrium is Pareto efficient, and with convexity every efficient allocation can be decentralized.',
    },
    {
      kind: 'para',
      text: 'Before the wobbles, the defence, stated fairly. The model predicts aggregates well: demand curves slope down, firms enter when price exceeds average cost, quantities move with prices as the calculus says. The test of a model is the accuracy of its predictions, not the realism of its assumptions — Friedman\'s billiards player plays as if solving the physics without knowing any. And the model is a benchmark, not a portrait.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Benchmark, Not a Portrait',
      text: 'Read the standard model as a null hypothesis: it predicts aggregates and supplies the yardstick against which every wobble below is measured.',
    },
    {
      kind: 'para',
      text: 'The portrait rests on five commitments, and every wobble below attacks one of them.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        '(i) preferences are given and stable — they exist before any question is asked;',
        '(ii) value attaches to final outcomes, not to changes from a reference point;',
        '(iii) only marginal costs count — money already spent is ignored;',
        '(iv) the maximizer is patient and time-consistent — today\'s plan survives to execution;',
        '(v) agents are self-regarding — each maximizes material payoff.',
      ],
    },
    {
      kind: 'heading',
      text: 'The Wobble Map',
    },
    {
      kind: 'para',
      text: 'The figure below organizes the lesson. The standard model sits at the left; five branches grow out of it. Each carries a one-line register — the observation that makes the wobble real — and a tag naming the axiom, rule or theorem it challenges.',
    },
    {
      kind: 'para',
      text: 'The wobbles are systematic: they point the same way, person after person, replication after replication — evidence, not anecdote. And each attacks a specific joint, not the whole machine; the map names the joints and sets the route.',
    },
    {
      kind: 'figure',
      caption: 'The wobble map. Five branches grow from the standard model, each carrying its one-line register and a tag naming the axiom, rule or theorem it challenges. Notice the joints: givenness of preferences, stability over money, the marginal-cost rule, patience, self-interest.',
      svg: '<svg viewBox="0 0 940 640" width="100%" role="img" aria-label="Five behavioural wobbles branching from the standard model, each tagged with the assumption it challenges" font-family="Georgia, serif"><defs><marker id="bd-arw-1" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 Z" fill="#d97706"/></marker></defs><rect x="24" y="200" width="252" height="240" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="150" y="228" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">THE STANDARD MODEL</text><text x="150" y="254" text-anchor="middle" font-size="11" fill="#1e293b">consumer: complete, transitive,</text><text x="150" y="274" text-anchor="middle" font-size="11" fill="#1e293b">more-is-better preferences</text><text x="150" y="294" text-anchor="middle" font-size="11" fill="#1e293b">utility maxed on the budget line</text><text x="150" y="314" text-anchor="middle" font-size="11" fill="#1e293b">firm: profit maxed on cost curves</text><text x="150" y="334" text-anchor="middle" font-size="11" fill="#1e293b">markets clear at equilibrium</text><text x="150" y="354" text-anchor="middle" font-size="11" fill="#1e293b">welfare theorems certify</text><text x="150" y="392" text-anchor="middle" font-size="11" font-style="italic" fill="#059669">a benchmark, not a portrait</text><path d="M 276 320 C 350 320, 358 72, 426 72" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#bd-arw-1)"/><path d="M 276 320 C 350 320, 358 196, 426 196" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#bd-arw-1)"/><path d="M 276 320 C 352 320, 356 320, 426 320" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#bd-arw-1)"/><path d="M 276 320 C 350 320, 358 444, 426 444" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#bd-arw-1)"/><path d="M 276 320 C 350 320, 358 568, 426 568" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#bd-arw-1)"/><rect x="430" y="20" width="486" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="446" y="46" font-size="13" font-weight="700" fill="#1e293b">1 · FRAMING AND ANCHORING</text><text x="446" y="70" font-size="11" fill="#1e293b">90% survival is signed; 10% mortality is refused — the same operation</text><text x="446" y="96" font-size="11"><tspan fill="#7c3aed" font-weight="700">challenges: </tspan><tspan fill="#334155">preferences given before the question — the axioms</tspan></text><rect x="430" y="144" width="486" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="446" y="170" font-size="13" font-weight="700" fill="#1e293b">2 · LOSS AVERSION</text><text x="446" y="194" font-size="11" fill="#1e293b">a 50-50 win ₹1,100 / lose ₹1,000 toss is refused though E = +50</text><text x="446" y="220" font-size="11"><tspan fill="#7c3aed" font-weight="700">challenges: </tspan><tspan fill="#334155">stable preferences — the expected-utility machine</tspan></text><rect x="430" y="268" width="486" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="446" y="294" font-size="13" font-weight="700" fill="#1e293b">3 · SUNK-COST EFFECT</text><text x="446" y="318" font-size="11" fill="#1e293b">the bad film is sat through because the ticket is already paid</text><text x="446" y="344" font-size="11"><tspan fill="#7c3aed" font-weight="700">challenges: </tspan><tspan fill="#334155">Lesson 2.3 — only marginal costs count</tspan></text><rect x="430" y="392" width="486" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="446" y="418" font-size="13" font-weight="700" fill="#1e293b">4 · HYPERBOLIC DISCOUNTING</text><text x="446" y="442" font-size="11" fill="#1e293b">the January gym membership stands unused by March</text><text x="446" y="468" font-size="11"><tspan fill="#7c3aed" font-weight="700">challenges: </tspan><tspan fill="#334155">the patient, time-consistent maximizer</tspan></text><rect x="430" y="516" width="486" height="104" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="446" y="542" font-size="13" font-weight="700" fill="#1e293b">5 · COOPERATION PUZZLES</text><text x="446" y="566" font-size="11" fill="#1e293b">₹10 of ₹100 is refused in the ultimatum game — both take nothing</text><text x="446" y="592" font-size="11"><tspan fill="#7c3aed" font-weight="700">challenges: </tspan><tspan fill="#334155">pure self-interest beneath the welfare theorems</tspan></text></svg>',
    },
    {
      kind: 'table',
      caption: 'The six wobbles at a glance',
      head: ['Wobble', 'The register', 'What it challenges'],
      rows: [
        ['Framing', '90% survival is accepted; 10% mortality is refused', 'preferences given before the question'],
        ['Anchoring', 'a random number shown first pulls later valuations toward it', 'givenness of preferences, as with framing'],
        ['Loss aversion', 'a 50-50 win ₹1,100 / lose ₹1,000 toss is refused though E = +₹50', 'stable, context-free preferences'],
        ['Sunk-cost effect', 'the bad film is sat through because the ticket is paid', 'Lesson 2.3: only marginal costs count'],
        ['Hyperbolic discounting', 'the January gym membership stands unused by March', 'the patient, time-consistent maximizer'],
        ['Cooperation puzzles', '₹10 of ₹100 is refused in the ultimatum game', 'pure self-interest under the welfare theorems'],
      ],
    },
    {
      kind: 'heading',
      text: 'Framing and Anchoring: Do Preferences Exist Before the Question?',
    },
    {
      kind: 'para',
      text: 'Begin with framing. A surgeon describes an operation: of one hundred patients, ninety survive. A colleague describes it: of one hundred, ten die. The sentences carry identical information, yet stated choices differ — the survival frame fills the consent form while the mortality frame sends patients elsewhere.',
    },
    {
      kind: 'para',
      text: 'For example, consider these paired registers.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        '(i) an operation framed as 90% survival is accepted; framed as 10% mortality it is deferred;',
        '(ii) a payment framed as a small daily charge is agreed where the yearly total is refused;',
        '(iii) in each pair only the words differ, so the model must predict identical choices.',
      ],
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — Framing Effect',
      text: 'A choice is said to be frame-sensitive when two logically equivalent descriptions of the same options produce different choices. Thus, if framing is present, the choice is a function of the description, not of the choice set alone.',
    },
    {
      kind: 'para',
      text: 'Anchoring is framing\'s cousin. Show people a number — even one spun on a wheel, plainly random — before asking for an estimate or a willingness to pay, and answers are pulled toward it. An irrelevant number cannot enter a preference in the standard model; in the register it demonstrably does. The two wobbles together attack the deepest commitment: preferences given before the question.',
    },
    {
      kind: 'heading',
      text: 'Loss Aversion: The Coin Toss You Refuse',
    },
    {
      kind: 'para',
      text: 'Now the sharpest wobble. Offer a coin toss: heads wins ₹1,100, tails loses ₹1,000. Most people refuse it. That refusal is a puzzle, because the toss is a good bet on the standard calculation — the expected-value machine accepts without hesitation.',
    },
    {
      kind: 'para',
      text: 'Run the calculator: each outcome weighted by its probability, refusing yields ₹0 — so a positive expected value says take the toss. The register refuses its conclusion.',
    },
    {
      kind: 'equation',
      latex: 'E = 0.5 \\times 1100 + 0.5 \\times (-1000) = 550 - 500 = +50',
      note: 'expected rupee value of the 50-50 toss; refusing yields ₹0',
    },
    {
      kind: 'derivation',
      title: 'The Expected Value of the Toss',
      statement: 'The expected rupee value of a 50-50 toss paying ₹1,100 on heads and −₹1,000 on tails.',
      steps: [
        {
          label: 'Write the expectation',
          formula: 'E = 0.5 \\times 1100 + 0.5 \\times (-1000)',
          explanation: 'Each outcome weighted by its probability; the coin is fair.',
        },
        {
          label: 'Compute each leg',
          formula: '0.5 \\times 1100 = 550 \\quad \\text{and} \\quad 0.5 \\times (-1000) = -500',
          explanation: 'Half of each prize.',
        },
        {
          label: 'Add',
          formula: 'E = 550 - 500 = 50',
          explanation: 'The toss is worth ₹50 in expectation.',
        },
        {
          label: 'Compare with refusing',
          formula: 'E = 50 > 0',
          explanation: 'Refusing yields ₹0, so the calculator accepts.',
        },
      ],
      result: 'The toss is worth $E = +50$, so the calculator accepts — yet the register refuses.',
    },
    {
      kind: 'para',
      text: 'One classical patch will not fit. Risk aversion — concave utility over wealth — can refuse gambles, but curvature strong enough to refuse stakes of a few hundred rupees would refuse hugely favourable gambles later; Matthew Rabin formalized the argument in 2000. The register\'s reading is simpler: losses loom larger than gains.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — Loss Aversion',
      text: 'A decision-maker is said to be loss averse when the pain of losing a sum exceeds the pleasure of gaining it. Thus, $v(-1000) < -v(1000)$: the loss side of the value function is steeper than the gain side.',
    },
    {
      kind: 'example',
      title: 'A loss-averse valuation of the toss (assumed $\\lambda = 2$)',
      steps: [
        'Take $\\lambda = 2$, an assumed value: losing ₹1,000 hurts twice as much as gaining it pleases.',
        'Value the gain side one-for-one: $v(1100) = 1100$.',
        'Value the loss side magnified: $v(-1000) = -2 \\times 1000 = -2000$.',
        'Average with the probabilities: $0.5 \\times 1100 + 0.5 \\times (-2000) = -450$.',
        'Hence the toss is worth −₹450 of psychological value, and it is refused.',
      ],
      answer: 'Psychological value −₹450, so the toss is refused.',
    },
    {
      kind: 'derivation',
      title: 'When the Steeper Loss Side Refuses the Toss',
      statement: 'With losses magnified by a coefficient $\\lambda$ and gains one-for-one, find when the toss is refused.',
      steps: [
        {
          label: 'Set up the value function',
          formula: 'v(x) = x \\text{ for } x \\ge 0; \\quad v(x) = -\\lambda(-x) \\text{ for } x < 0',
          explanation: 'Gains enter one-for-one; losses are magnified.',
        },
        {
          label: 'Write the toss value',
          formula: 'V = 0.5\\,v(1100) + 0.5\\,v(-1000)',
          explanation: 'The probability-weighted sum of the two sides.',
        },
        {
          label: 'Substitute',
          formula: 'V = 550 - 500\\,\\lambda',
          explanation: 'Use both branches; amounts are in rupees.',
        },
        {
          label: 'Find the refusal condition',
          formula: 'V < 0 \\Rightarrow \\lambda > 1.1',
          explanation: 'Refused whenever the coefficient exceeds the ratio of prizes.',
        },
      ],
      result: 'Any $\\lambda > 1.1$ refuses the toss; the classic estimates put $\\lambda \\approx 2.25$.',
    },
    {
      kind: 'para',
      text: 'The full repair is prospect theory, published by Kahneman and Tversky in Econometrica in 1979. Value attaches to gains and losses from a reference point, not to final wealth; both sides flatten outward, and the loss side is roughly twice as steep. The figure below draws the shape.',
    },
    {
      kind: 'figure',
      caption: 'Loss aversion and the refused toss. The value function runs over gains and losses from the reference point: the gain side concave and shallow, the loss side about twice as steep. The toss is worth +₹50 in expected rupees, yet the ₹1,000 loss cuts deeper than the ₹1,100 gain rises.',
      svg: '<svg viewBox="0 0 920 560" width="100%" role="img" aria-label="A qualitative prospect-theory value function with a steeper loss side, showing why the coin toss of ₹1,100 gain and ₹1,000 loss is refused" font-family="Georgia, serif"><defs><marker id="bd-arw-2" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 Z" fill="#1e293b"/></marker></defs><line x1="70" y1="280" x2="866" y2="280" stroke="#1e293b" stroke-width="1.6" marker-end="url(#bd-arw-2)"/><line x1="420" y1="506" x2="420" y2="52" stroke="#1e293b" stroke-width="1.6" marker-end="url(#bd-arw-2)"/><path d="M 420 280 C 570 210, 700 172, 852 158" fill="none" stroke="#2563eb" stroke-width="3"/><path d="M 420 280 C 372 400, 328 470, 232 500" fill="none" stroke="#dc2626" stroke-width="3"/><circle cx="420" cy="280" r="4.5" fill="#1e293b"/><text x="434" y="300" font-size="11.5" fill="#1e293b">reference point (status quo)</text><line x1="270" y1="274" x2="270" y2="286" stroke="#1e293b" stroke-width="1.4"/><line x1="677" y1="274" x2="677" y2="286" stroke="#1e293b" stroke-width="1.4"/><text x="256" y="268" text-anchor="end" font-size="11.5" fill="#1e293b">−1,000</text><text x="690" y="268" font-size="11.5" fill="#1e293b">+1,100</text><path d="M 677 280 L 677 187" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4" fill="none"/><path d="M 677 187 L 424 187" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4" fill="none"/><path d="M 270 280 L 270 484" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 4" fill="none"/><path d="M 270 484 L 424 484" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4 4" fill="none"/><circle cx="677" cy="187" r="5" fill="#2563eb"/><circle cx="270" cy="484" r="5" fill="#dc2626"/><text x="414" y="191" text-anchor="end" font-size="11.5" font-weight="700" fill="#2563eb">v(+1,100)</text><text x="414" y="502" text-anchor="end" font-size="11.5" font-weight="700" fill="#dc2626">v(−1,000)</text><text x="852" y="142" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">gains side — concave</text><text x="236" y="524" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">losses side — steeper (loss aversion)</text><text x="866" y="538" text-anchor="end" font-size="11.5" fill="#1e293b">rupee change from the reference point (₹)</text><text x="430" y="44" font-size="11.5" fill="#1e293b">psychological value v</text><rect x="36" y="56" width="330" height="132" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="52" y="80" font-size="11.5" fill="#1e293b">The toss: win ₹1,100 or lose ₹1,000, 50-50.</text><text x="52" y="102" font-size="11.5" font-weight="700" fill="#1e293b">E = 0.5 × 1,100 + 0.5 × (−1,000) = +50 &gt; 0</text><text x="52" y="124" font-size="11.5" fill="#1e293b">The calculator accepts — people refuse.</text><text x="52" y="146" font-size="11.5" fill="#334155">the ₹1,000 loss bites about twice as hard</text><text x="52" y="168" font-size="11.5" fill="#334155">as the ₹1,100 gain pleases</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the figure in two acts. In rupees the toss is worth +₹50. In psychological value the ₹1,100 gain lands on the shallow side while the ₹1,000 loss lands on the steeper side and cuts twice as deep. What counts is not final wealth but the change from a reference point.',
    },
    {
      kind: 'formula',
      name: 'Expected rupee value of a gamble',
      latex: 'E = \\sum_i p_i x_i',
      note: 'the probability-weighted rupee value; accept when E > 0',
    },
    {
      kind: 'formula',
      name: 'Prospect-theory value function',
      latex: 'v(x) = x^{\\alpha} \\text{ for } x \\ge 0; \\quad v(x) = -\\lambda\\,(-x)^{\\alpha} \\text{ for } x < 0',
      note: 'α ≈ 0.88 and λ ≈ 2.25 in the classic estimates; the loss side is steeper',
    },
    {
      kind: 'heading',
      text: 'Sunk Costs: The Ticket Is Paid',
    },
    {
      kind: 'para',
      text: 'The third wobble attacks a rule Lesson 2.3 taught: only marginal costs and benefits count, so money already spent must not weigh on a forward-looking choice. The register is familiar: an hour into a bad film, the viewer stays to the end — the ticket is paid. But the price is sunk: spent in every continuation, unable to make one evening better than another.',
    },
    {
      kind: 'para',
      text: 'Work the register as the rule demands: compare the remaining evening inside the hall with the alternative outside it — the price paid belongs to neither side.',
    },
    {
      kind: 'example',
      title: 'Leaving the bad film (assumed values)',
      steps: [
        'Take the ticket as ₹400, paid whether the viewer stays or leaves.',
        'Value the rest of the film at ₹100 of enjoyment if the viewer stays.',
        'Value the alternative evening, on leaving, at ₹350.',
        'Compare forward-looking payoffs: staying yields ₹100; leaving yields ₹350.',
        'Hence the ₹400 counts on neither side, and leaving is better by ₹250.',
      ],
      answer: 'Leave: the comparison is ₹100 against ₹350, and the sunk ₹400 counts on neither side.',
    },
    {
      kind: 'para',
      text: 'Why do people stay? Because waste hurts, and loss aversion names the hurt: staying converts a certain waste of ₹400 into the same waste plus a ruined evening. Firms do it too — projects are kept alive because the budget is spent, a persistence named after the Concorde programme.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Rule Survives as a Discipline',
      text: 'The sunk-cost wobble does not make the marginal rule wrong — it says people break it. In an exam, list the continuation payoffs and ignore the rest.',
    },
    {
      kind: 'heading',
      text: 'Hyperbolic Discounting: The Gym Register',
    },
    {
      kind: 'para',
      text: 'The fourth wobble attacks patience. Gyms sell annual memberships in January at rates March attendance cannot explain: the self that buys is not the self meant to use it. The standard model fits awkwardly: its maximizer discounts exponentially at a constant rate, and exponential discounting is time-consistent — the January plan is still best in March.',
    },
    {
      kind: 'para',
      text: 'Under hyperbolic discounting the rate is steeper near the present, so the valuation of a dated reward changes as it comes close, and choices ranked one way at a distance are ranked the other way on arrival. The workhorse is the quasi-hyperbolic, beta-delta model: every future period carries an extra factor $\\beta < 1$ that the present does not.',
    },
    {
      kind: 'derivation',
      title: 'A Time-Inconsistent Reversal (Assumed Values)',
      statement: 'With $\\beta = 0.8$ and $\\delta = 0.99$ per week, compare ₹100 today with ₹110 in one week, and ₹100 in week 52 with ₹110 in week 53.',
      steps: [
        {
          label: 'Value the choice faced today',
          formula: '100 \\quad \\text{vs} \\quad \\beta\\,\\delta \\times 110 = 0.8 \\times 0.99 \\times 110 = 87.12',
          explanation: 'The ₹110 is future and loses β as well as δ.',
        },
        {
          label: 'Conclude the choice today',
          formula: '100 > 87.12',
          explanation: 'The ₹100 wins — impatience now.',
        },
        {
          label: 'Value the choice made a year ahead',
          formula: '\\beta\\,\\delta^{52} \\times 100 \\quad \\text{vs} \\quad \\beta\\,\\delta^{53} \\times 110',
          explanation: 'Both options are future and carry β.',
        },
        {
          label: 'Cancel the common factor',
          formula: '100 \\quad \\text{vs} \\quad \\delta \\times 110 = 0.99 \\times 110 = 108.9',
          explanation: 'It multiplies both sides and drops out.',
        },
        {
          label: 'Conclude the future choice',
          formula: '108.9 > 100',
          explanation: 'The ₹110 wins — patience later.',
        },
      ],
      result: 'The same person takes ₹100 today but ₹110 in week 53 — a preference reversal: time inconsistency.',
    },
    {
      kind: 'para',
      text: 'Now the gym reads cleanly. On the first of January the March workout is a future pleasure, cheap to promise, for the future is shrunk by β. When March arrives the effort is now — undiscounted — and the promise evaporates. The January self knows this, and buys the membership as a commitment device: a bet against its future self, paid in advance.',
    },
    {
      kind: 'formula',
      name: 'Quasi-hyperbolic (beta-delta) discounting',
      latex: 'U^{t} = u(c_{t}) + \\beta \\sum_{s > t} \\delta^{s-t} u(c_{s})',
      note: 'β < 1 multiplies every future period and never now — the source of present bias',
    },
    {
      kind: 'heading',
      text: 'Cooperation: The Ultimatum Refusal',
    },
    {
      kind: 'para',
      text: 'The fifth wobble attacks self-interest. In the ultimatum game a proposer offers a split of ₹100 to a responder, who accepts — both are paid as proposed — or refuses, and both take nothing. In the money-only model, any positive offer beats ₹0, so the responder accepts anything and the proposer offers the minimum. The register, first run by Werner Güth and coauthors in the early 1980s, says otherwise: offers cluster near half, and ₹10 of ₹100 is refused.',
    },
    {
      kind: 'para',
      text: 'Work the responder\'s reckoning, first in money alone, then with a fairness term added to the preference.',
    },
    {
      kind: 'example',
      title: 'The responder\'s reckoning at ₹10 of ₹100',
      steps: [
        'If the responder accepts, the payoff is ₹10 and the proposer keeps ₹90.',
        'If the responder refuses, both take ₹0 — a money-only responder accepts.',
        'Take the insult of a ₹10 offer to cost ₹40, an assumed value.',
        'Accepting then yields $10 - 40 = -30$, worse than refusing for ₹0.',
        'Hence the refusal is optimal once fairness enters the preference.',
      ],
      answer: 'Accepting pays ₹10 − ₹40 = −₹30, so refusing for ₹0 is optimal once fairness counts.',
    },
    {
      kind: 'para',
      text: 'Notice what the refusal challenges and what it does not. It challenges pure self-interest: the responder gives up ₹10 to punish a stranger. It does not challenge optimization — with fairness in the preference, the refusal is consistent maximization. The same social preferences organize public-good games, where free-riding is the prediction and contributions the register.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Ultimatum Game in History',
      text: 'The game was first run experimentally by Werner Güth, Rolf Schmittberger and Bernd Schwarze in 1982; rejections of low offers have since been replicated across many countries and stake sizes.',
    },
    {
      kind: 'heading',
      text: 'Repairs or Deeper Challenge?',
    },
    {
      kind: 'para',
      text: 'The mainstream reading is as repairs. Keep the apparatus — constraint, optimization, equilibrium — and patch the preferences: reference-dependent preferences for loss aversion and framing, social preferences for cooperation, present-biased preferences for the gym, mental accounting for the ticket. This is the prospect-theory programme: the maximizer survives; the objective is rebuilt.',
    },
    {
      kind: 'para',
      text: 'The deeper reading takes framing as a warning. If the preference is constructed by the question, there may be nothing stable to maximize — the target of the optimization moves with the description. The standard reply is the aggregates defence: markets discipline the wobbles, arbitrage drains them, and the benchmark holds where it matters most.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Wobbles Are Not Irrationality',
      text: 'A common misreading says behavioural economics proves people irrational. It shows departures from the benchmark are systematic and predictable — possible only because the benchmark exists. The programme refines the model; it does not burn it.',
    },
    {
      kind: 'para',
      text: 'Where does the field stand in policy? Under its own flag: the nudge. Thaler and Sunstein\'s 2008 book of that name argued that small changes in choice architecture — above all, the default — move behaviour without forbidding options or changing prices. The pension register is the flagship: when workers must opt in, many never do; with automatic enrolment and freedom to opt out, participation rises sharply. No tax, no subsidy, no mandate — only the default moved.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Sightings',
      text: 'UGC NET and university papers ask the wobbles in a fixed style: name the register — a refused toss, an unused membership, a refused ₹10 — and identify the effect and the assumption attacked.',
    },
    {
      kind: 'heading',
      text: 'The Doorway Itself',
    },
    {
      kind: 'para',
      text: 'This book ends here on purpose. Each wobble is the opening move of a programme the shelf\'s Behavioural Economics book owns in full; this lesson names them, and the next book deepens each one where it lives.',
    },
    {
      kind: 'para',
      text: 'The routes follow the branches of the map.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        '(i) framing and anchoring deepen into preference construction — how questions write preferences;',
        '(ii) loss aversion deepens into full prospect theory: probability weighting and the fourfold pattern;',
        '(iii) the sunk cost deepens into mental accounting — labelled envelopes in the head;',
        '(iv) hyperbolic discounting deepens into commitment devices and the economics of self-control;',
        '(v) cooperation deepens into social preferences, trust and public-good games.',
      ],
    },
    {
      kind: 'para',
      text: 'The standard model you now command was never a portrait of a person. It is a rig for thinking clearly about scarcity, and rigs have joints. The wobbles mark them, and the joints are where the next book begins. A reader who can run the machine and name its wobbles is ready for behavioural economics. The doorway is open; walk through.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Framing effect',
          def: 'Logically equivalent descriptions of the same options producing different choices.',
        },
        {
          term: 'Anchoring',
          def: 'The pull of an arbitrary reference number on later estimates and valuations.',
        },
        {
          term: 'Loss aversion',
          def: 'The pain of a loss exceeding the pleasure of an equal gain.',
        },
        {
          term: 'Reference dependence',
          def: 'Value attaching to gains and losses from a reference point, not to final wealth.',
        },
        {
          term: 'Prospect theory',
          def: 'Kahneman and Tversky\'s 1979 model: a value function over gains and losses, steeper on losses, plus probability weighting.',
        },
        {
          term: 'Sunk-cost fallacy',
          def: 'Letting money already spent influence a forward-looking decision.',
        },
        {
          term: 'Hyperbolic discounting',
          def: 'Discount rates steeper near the present; valuations of dated rewards reverse as they approach.',
        },
        {
          term: 'Present bias',
          def: 'The extra weight on now, modelled by a factor β < 1 on every future period.',
        },
        {
          term: 'Ultimatum game',
          def: 'A proposer splits a sum; the responder accepts (both paid) or refuses (both take nothing).',
        },
        {
          term: 'Nudge',
          def: 'A change in choice architecture — order, wording, defaults — that shifts behaviour without bans or big incentive changes.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A coin toss pays ₹1,100 on heads and −₹1,000 on tails. Its expected value is +₹50, yet most people refuse it. The cleanest explanation is',
          options: [
            'the expected value is actually negative',
            'loss aversion: the loss hurts more than the gain pleases',
            'the sunk-cost fallacy: the stake is already paid',
            'hyperbolic discounting: the winnings arrive too late',
          ],
          answer: 1,
          explain: 'The expectation is $0.5 \\times 1100 + 0.5 \\times (-1000) = +50$, so the first option miscomputes. Nothing is sunk before a toss — this is loss aversion: with $\\lambda = 2$ the value is $-450$.',
        },
        {
          q: 'A viewer sits through a bad film because the ticket is paid. Which rule does this challenge?',
          options: [
            'Lesson 2.3 — only marginal costs count',
            'the completeness axiom',
            'the transitivity axiom',
            'the welfare theorems',
          ],
          answer: 0,
          explain: 'The ticket is spent in every continuation, so the marginal rule says ignore it and compare the remaining evening with its alternative. The axioms and the theorems are untouched. The register attacks Lesson 2.3\'s rule.',
        },
        {
          q: 'In the ultimatum game over ₹100, an offer of ₹10 is refused, so both take ₹0. The refusal most directly challenges',
          options: [
            'transitivity of preferences',
            'pure, money-only self-interest',
            'the existence of budget lines',
            'the law of demand',
          ],
          answer: 1,
          explain: 'A money-only responder takes ₹10 over ₹0, so the refusal shows rupees are not all that count — fairness enters the preference. It is still an optimizing choice, so transitivity survives; budget lines and the demand law are not engaged.',
        },
        {
          q: 'Take β = 0.8 and δ = 0.99 per week (assumed). A person takes ₹100 today over ₹110 in one week, but ₹110 in week 53 over ₹100 in week 52 — because',
          options: [
            'δ shrinks as calendar time passes',
            'β < 1 applies to every future period but never to now',
            'the person is risk averse',
            '₹110 is anchored to ₹100',
          ],
          answer: 1,
          explain: 'Today the ₹110 is future and loses β: $0.8 \\times 0.99 \\times 110 = 87.12 < 100$. A year ahead both options are future, β cancels, and $0.99 \\times 110 = 108.9 > 100$. δ is constant, so option one is wrong; risk and anchoring are other wobbles.',
        },
        {
          q: 'Automatic enrolment of workers into pension saving, with the freedom to opt out, is best described as',
          options: [
            'a tax on saving',
            'a price control',
            'a nudge: the default is moved',
            'a ban on not saving',
          ],
          answer: 2,
          explain: 'No option is forbidden and no price is changed — the menu stands as it was; only the default moves. That is the definition of a nudge; the first two options change incentives, the fourth removes the option.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'A coin toss pays ₹600 on heads and −₹500 on tails, 50-50. (a) Compute its expected value. (b) With $\\lambda = 2$ (assumed), compute its psychological value and say whether a loss-averse person takes it.',
              solution: [
                'Split the toss into its legs: ₹600 and −₹500, each with probability 0.5.',
                'Take the expected value: $0.5 \\times 600 + 0.5 \\times (-500) = 300 - 250 = 50$.',
                'Value the loss leg magnified: $v(-500) = -2 \\times 500 = -1000$.',
                'Average: $V = 0.5 \\times 600 + 0.5 \\times (-1000) = -200$.',
                'Hence the toss is worth +₹50 in rupees but −₹200 in value, and is refused.',
              ],
              answer: 'Expected value +₹50; psychological value −₹200, so the toss is refused.',
            },
            {
              q: 'A fan pays ₹300 for a concert ticket and is disappointed twenty minutes into a two-hour show. Staying is worth ₹80 of enjoyment; leaving permits an evening valued at ₹220 (assumed values). What should the fan do?',
              solution: [
                'Split the choice into its continuations: stay, or leave now.',
                'Check what is sunk: the ₹300 is paid either way, so it enters neither side.',
                'Compare forward payoffs: staying yields ₹80, leaving ₹220.',
                'Since ₹220 > ₹80, leaving is better by ₹140.',
                'Hence the fan should leave.',
              ],
              answer: 'Leave — ₹220 beats ₹80; the ₹300 is irrelevant to both sides.',
            },
            {
              q: 'In an ultimatum game over ₹100, accepting ₹x pays $x - 40$ when $x < 40$ and $x$ when $x \\ge 40$ (assumed insult cost); refusing pays ₹0. Find the minimum acceptable offer and the offer a maximizing proposer makes.',
              solution: [
                'Split offers into the low range $x < 40$ and the upper range $x \\ge 40$.',
                'Check a low offer: accepting yields $x - 40 < 0$, worse than refusing, so anything below ₹40 is refused.',
                'Check ₹40: accepting yields ₹40, which beats ₹0.',
                'Now take the proposer: keep $100 - x$ subject to acceptance, so the cheapest acceptable offer is ₹40.',
                'Hence the minimum is ₹40; the proposer offers ₹40 and keeps ₹60.',
              ],
              answer: 'Minimum acceptable offer ₹40; the proposer offers ₹40, keeping ₹60.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Anchoring and framing share a target. State what a framing register and an anchoring register show, and name the single commitment both attack.',
              solution: [
                'Take framing: logically identical descriptions — 90% survival against 10% mortality — produce different choices.',
                'So the choice is a function of the description, not of the choice set alone.',
                'Now anchoring: an arbitrary number shown first pulls later estimates and valuations toward itself.',
                'So a number with no economic content enters the expressed preference.',
                'Hence both attack the same commitment — preferences given and stable before the question.',
              ],
              answer: 'Framing: identical descriptions choose differently; anchoring: irrelevant numbers move valuations; both attack the givenness of preferences.',
            },
            {
              q: 'Take $\\beta = 0.8$ and $\\delta = 0.99$ per week (assumed). (a) Today: ₹100 now or ₹110 in one week — show which the person takes. (b) A year ahead: ₹100 in week 52 or ₹110 in week 53 — show which the person takes. (c) Name the wobble and the commitment it challenges.',
              solution: [
                'Split the problem into the two dated comparisons.',
                'Take (a): the ₹110 lies one week ahead, worth $\\beta\\,\\delta \\times 110 = 87.12 < 100$, so the person takes the ₹100 now.',
                'Take (b): both options are future, so both carry the common factor $\\beta\\,\\delta^{52}$.',
                'Cancel it and compare 100 with $\\delta \\times 110 = 108.9 > 100$, so the person takes the ₹110 later.',
                'Hence the same person is impatient now and patient later: present bias, challenging the patient, time-consistent maximizer.',
              ],
              answer: '(a) ₹100 now, since 87.12 < 100; (b) ₹110 in week 53, since 108.9 > 100; (c) present bias.',
              figures: [
                {
                  caption: 'The two dated comparisons: today the ₹110 loses the factor β and loses; a year ahead both carry β, and the larger sum wins.',
                  svg: '<svg viewBox="0 0 640 250" width="100%" role="img" aria-label="Two timelines showing present bias: the person takes ₹100 today over ₹110 in a week, but ₹110 in week 53 over ₹100 in week 52" font-family="Georgia, serif"><text x="24" y="44" font-size="11.5" font-weight="700" fill="#1e293b">Choice faced today</text><line x1="30" y1="80" x2="470" y2="80" stroke="#64748b" stroke-width="1.6"/><line x1="60" y1="74" x2="60" y2="86" stroke="#1e293b" stroke-width="1.4"/><line x1="400" y1="74" x2="400" y2="86" stroke="#1e293b" stroke-width="1.4"/><circle cx="60" cy="80" r="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><circle cx="400" cy="80" r="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><text x="60" y="62" text-anchor="middle" font-size="11" fill="#1e293b">₹100 now</text><text x="400" y="62" text-anchor="middle" font-size="11" fill="#1e293b">₹110 in week 1</text><text x="60" y="102" text-anchor="middle" font-size="11" fill="#1e293b">value 100</text><text x="400" y="102" text-anchor="middle" font-size="11" fill="#1e293b">value 87.12</text><text x="484" y="84" font-size="11.5" font-weight="700" fill="#2563eb">take ₹100 now</text><text x="24" y="150" font-size="11.5" font-weight="700" fill="#1e293b">Choice made a year ahead</text><line x1="30" y1="186" x2="470" y2="186" stroke="#64748b" stroke-width="1.6"/><line x1="60" y1="180" x2="60" y2="192" stroke="#1e293b" stroke-width="1.4"/><line x1="400" y1="180" x2="400" y2="192" stroke="#1e293b" stroke-width="1.4"/><circle cx="60" cy="186" r="6" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><circle cx="400" cy="186" r="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="60" y="168" text-anchor="middle" font-size="11" fill="#1e293b">₹100 in week 52</text><text x="400" y="168" text-anchor="middle" font-size="11" fill="#1e293b">₹110 in week 53</text><text x="60" y="208" text-anchor="middle" font-size="11" fill="#1e293b">β δ⁵² × 100</text><text x="400" y="208" text-anchor="middle" font-size="11" fill="#1e293b">β δ⁵³ × 110</text><text x="484" y="190" font-size="11.5" font-weight="700" fill="#2563eb">take ₹110 later</text><text x="320" y="234" text-anchor="middle" font-size="11" fill="#334155">the same person ranks the same gap differently — time inconsistency</text></svg>',
                },
              ],
            },
            {
              q: 'With $v(x) = x$ for gains and $v(x) = -\\lambda(-x)$ for losses, and $\\lambda = 2$ (assumed), find the smallest win W for which a 50-50 toss of winning ₹W against losing ₹1,000 is accepted, and compare with the calculator\'s requirement.',
              solution: [
                'Split the toss into its legs: +W and −₹1,000, each with probability 0.5.',
                'Take the value: $V = 0.5\\,W - 0.5 \\times 2 \\times 1000 = 0.5\\,W - 1000$.',
                'Set acceptance at $V \\ge 0$, so $0.5\\,W \\ge 1000$ and $W \\ge 2000$.',
                'Check at $W = 2000$: $V = 0$, exactly indifferent.',
                'Compare with expected value: acceptance needs $0.5\\,W > 500$, that is $W > 1000$.',
              ],
              answer: 'The smallest acceptable win is ₹2,000; the calculator needs only W > ₹1,000.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter11: Chapter = {
  number: 11,
  slug: 'applications-and-doorway',
  title: 'Applications and the Doorway',
  summary:
    'The theory applied: the labour-market and the minimum-wage register priced honestly by both the classical and monopsony readings; agriculture’s price-support arithmetic; the modern auction registers named; and the doorway to the behavioural book’s critique of this whole arc.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
