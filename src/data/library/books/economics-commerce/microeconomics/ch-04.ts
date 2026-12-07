import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 4: Production and Costs
 *
 * LESSONS WRITTEN: 4.1 The Product Curves, 4.2 Isoquants and Scale, 4.3 The Seven Cost Curves, 4.4 The Envelope Honesty
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-product-curves',
  number: '4.1',
  title: 'The Product Curves',
  concepts: [
    'Production function',
    'Short run with one variable input',
    'Total, average and marginal product',
    'Law of diminishing marginal returns',
    'Three stages of production',
    'MPL crosses APL at the APL peak',
    'Inflection of total product',
  ],
  objectives: [
    'Define the production function and read its short-run form $Q = f(L, \\bar{K})$ with capital fixed',
    'Compute APL and MPL from a schedule, showing every division and subtraction',
    'Identify the three stages of production from the behaviour of MPL alone',
    'State the marginal-average rule and verify it row by row on a table',
    'State the law of diminishing marginal returns as a technological claim, separate from claims about prices and motivation',
  ],
  prerequisites: ['micro-the-model-craft'],
  blocks: [
    { kind: 'para', text: 'Everything so far has happened on the consumer side: preferences, budget lines, demand curves. Now we cross the counter. A firm chooses what to produce and with what inputs, and modelling them starts from what is technically possible — the production function, read here in the short run: capital fixed, labour the only variable input.' },
    { kind: 'para', text: 'One warning before we begin: nothing here involves money. No wage, price or profit appears in any table below; those price tags are the business of the next lesson, which turns products into costs. The product curves are pure technology.' },

    { kind: 'heading', text: 'The Production Function and the Short Run' },
    { kind: 'para', text: 'A **production function** records the *maximum* output obtainable from each combination of inputs, technical knowledge held constant. Maximum carries the weight: not what a sleepy shift produces, but the best current engineering allows. Labour $L$ and capital $K$ are the two broad input categories; the function assigns an output level to every mix.' },
    { kind: 'callout', tone: 'definition', title: 'Production function', text: 'The **production function** is said to be the rule that gives the maximum output obtainable from each combination of inputs, technical knowledge held constant. Thus, $Q = f(L, K)$.' },
    { kind: 'para', text: 'Time enters through the fixity of inputs: a bakery can hire a second baker this week but cannot add a second oven. The **short run** is the horizon over which at least one input is fixed; the **long run**, the horizon over which all can be varied. Pinning capital at $\\bar{K}$, the short-run production function becomes a function of labour alone.' },
    { kind: 'equation', latex: 'Q = f(L, \\bar{K})', note: 'The short-run production function: labour $L$ varies while capital is fixed at $\\bar{K}$; every product concept below is a reading of this function.' },
    { kind: 'para', text: 'Fixing capital makes the picture drawable: with one variable input, output is tabulated against labour in one column and drawn as one curve. When both inputs vary the geometry needs isoquants — a later lesson. Here the question is single: how does output respond as workers are added?' },
    { kind: 'callout', tone: 'insight', title: 'A horizon, not a calendar', text: 'Short run and long run are defined by which inputs the firm can change, not by clock time. A food cart can double its equipment within a month; a steel plant may need a decade to add a furnace. Ask of any input: can the firm change it within the horizon?' },
    { kind: 'terms', items: [
      { term: 'Production function', def: 'The rule giving the maximum output obtainable from each combination of inputs, given technical knowledge; $Q = f(L, K)$.' },
      { term: 'Short run', def: 'The horizon over which at least one input is fixed; output changes only through the variable inputs.' },
      { term: 'Long run', def: 'The horizon over which every input can be varied.' },
      { term: 'Fixed input', def: 'An input whose quantity cannot be changed within the horizon considered, such as the leased bay.' },
      { term: 'Variable input', def: 'An input whose quantity can be changed within the horizon considered, such as weekly labour.' },
    ] },

    { kind: 'heading', text: 'Three Products From One Schedule' },
    { kind: 'para', text: 'Set up a workshop: one bay with fixed benches, tools and machines is our capital $\\bar{K}$, and workers are hired one at a time. The first two columns of the table below are the schedule; the last two are derived, and computed openly in the examples below.' },
    { kind: 'table', caption: 'The worked schedule: one fixed bay, workers added one at a time, output in units. Every division and subtraction behind the APL and MPL columns is shown below.', head: ['Workers L', 'Output Q = TPL (units)', 'APL = Q/L (units per worker)', 'MPL = ΔQ/ΔL (units)'], rows: [
      ['0', '0', '—', '—'],
      ['1', '10', '10.0', '10'],
      ['2', '24', '12.0', '14'],
      ['3', '39', '13.0', '15'],
      ['4', '52', '13.0', '13'],
      ['5', '60', '12.0', '8'],
      ['6', '66', '11.0', '6'],
      ['7', '70', '10.0', '4'],
      ['8', '72', '9.0', '2'],
      ['9', '72', '8.0', '0'],
      ['10', '70', '7.0', '−2'],
    ] },
    { kind: 'para', text: 'Three questions can be asked of this schedule, each defining a product concept. How much does a crew produce in total? Its **total product**. How much per worker? The **average product**. How much does the last worker add? The **marginal product**.' },
    { kind: 'callout', tone: 'definition', title: 'The three product concepts', text: 'The **total product of labour** (TPL) with $L$ workers is the output $Q$ that crew produces. The **average product of labour** is output per worker; the **marginal product of labour** is the change in output when one more worker is hired. Thus, $APL = Q/L$ and $MPL = \\Delta Q/\\Delta L$.' },
    { kind: 'formula', name: 'Average product of labour', latex: 'APL = \\frac{Q}{L}', note: 'Output per worker; also the slope of the ray from the origin to the TPL point.' },
    { kind: 'formula', name: 'Marginal product of labour', latex: 'MPL = \\frac{\\Delta Q}{\\Delta L}', note: 'Extra output from one more worker; also the slope of the TPL curve.' },
    { kind: 'para', text: 'For example, read three entries straight off the schedule:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      'with 2 workers output is 24 units, so $APL = 24/2 = 12.0$ units per worker;',
      'the 3rd worker raises output from 24 to 39, so $MPL = 39 - 24 = 15$ units;',
      'at 7 workers $APL = 70/7 = 10.0$, yet the 7th worker added only $70 - 66 = 4$ units;',
      'the 10th worker lowers output from 72 to 70, so $MPL = 70 - 72 = -2$, the only negative entry.',
    ] },
    { kind: 'example', title: 'Compute the APL column, entry by entry.', steps: [
      'Divide each output Q by its worker count L.',
      'At L = 1: $10/1 = 10.0$.',
      'At L = 2: $24/2 = 12.0$.',
      'At L = 3: $39/3 = 13.0$.',
      'At L = 4: $52/4 = 13.0$.',
      'At L = 5: $60/5 = 12.0$.',
      'At L = 6: $66/6 = 11.0$.',
      'At L = 7: $70/7 = 10.0$.',
      'At L = 8: $72/8 = 9.0$.',
      'At L = 9: $72/9 = 8.0$.',
      'At L = 10: $70/10 = 7.0$.',
      'Hence APL peaks at 13.0 over L = 3 to 4, then falls to 7.0.',
    ], answer: 'APL column: 10.0, 12.0, 13.0, 13.0, 12.0, 11.0, 10.0, 9.0, 8.0, 7.0 units per worker.' },
    { kind: 'example', title: 'Compute the MPL column, entry by entry.', steps: [
      'Subtract each output from the output of the crew one worker smaller.',
      '1st worker: $10 - 0 = 10$.',
      '2nd: $24 - 10 = 14$.',
      '3rd: $39 - 24 = 15$.',
      '4th: $52 - 39 = 13$.',
      '5th: $60 - 52 = 8$.',
      '6th: $66 - 60 = 6$.',
      '7th: $70 - 66 = 4$.',
      '8th: $72 - 70 = 2$.',
      '9th: $72 - 72 = 0$.',
      '10th: $70 - 72 = -2$.',
      'Hence MPL peaks at 15 (3rd worker), hits zero at the 9th and turns negative at the 10th.',
    ], answer: 'MPL column: 10, 14, 15, 13, 8, 6, 4, 2, 0, −2 units.' },
    { kind: 'para', text: 'The figure below reprints the completed schedule, the crossing rows highlighted. Between them — the 3rd and 4th workers — the falling marginal product meets the average exactly at its maximum.' },
    { kind: 'figure', caption: 'The worked schedule as a picture, the crossing rows highlighted. Between them — the 3rd and 4th workers — the falling marginal product meets the average at its maximum of 13.0 units per worker; from the 5th worker on, MPL sits below APL and drags it down.', svg: '<svg viewBox="0 0 640 466" width="100%" role="img" aria-label="The worked schedule as a table from zero to ten workers showing total, average and marginal product; the third and fourth worker rows are highlighted where marginal product equals average product at its maximum of 13.0."><g font-family="sans-serif"><rect x="36" y="154" width="576" height="30" fill="#fef3c7"/><rect x="36" y="184" width="576" height="30" fill="#fef3c7"/><rect x="36" y="30" width="576" height="364" fill="none" stroke="#16a34a" stroke-width="1.6"/><rect x="36" y="30" width="576" height="34" fill="#16a34a"/><rect x="36" y="154" width="5" height="60" fill="#ea580c"/><line x1="110" y1="64" x2="110" y2="394" stroke="#5eead4" stroke-width="1" opacity="0.6"/><line x1="208" y1="64" x2="208" y2="394" stroke="#5eead4" stroke-width="1" opacity="0.6"/><line x1="320" y1="64" x2="320" y2="394" stroke="#5eead4" stroke-width="1" opacity="0.6"/><line x1="436" y1="64" x2="436" y2="394" stroke="#5eead4" stroke-width="1" opacity="0.6"/><line x1="36" y1="94" x2="612" y2="94" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="124" x2="612" y2="124" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="154" x2="612" y2="154" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="184" x2="612" y2="184" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="214" x2="612" y2="214" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="244" x2="612" y2="244" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="274" x2="612" y2="274" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="304" x2="612" y2="304" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="334" x2="612" y2="334" stroke="#5eead4" stroke-width="1" opacity="0.4"/><line x1="36" y1="364" x2="612" y2="364" stroke="#5eead4" stroke-width="1" opacity="0.4"/><text x="73" y="52" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Workers L</text><text x="159" y="52" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Output Q = TPL</text><text x="264" y="52" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">APL = Q/L</text><text x="378" y="52" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">MPL = ΔQ/ΔL</text><text x="524" y="52" font-size="11.5" font-weight="bold" fill="#ffffff" text-anchor="middle">How to read the row</text><text x="73" y="84" font-size="11.5" fill="#1c1917" text-anchor="middle">0</text><text x="159" y="84" font-size="11.5" fill="#1c1917" text-anchor="middle">0</text><text x="264" y="84" font-size="11.5" fill="#1c1917" text-anchor="middle">—</text><text x="378" y="84" font-size="11.5" fill="#1c1917" text-anchor="middle">—</text><text x="444" y="84" font-size="11" fill="#166534">no workers: output zero</text><text x="73" y="114" font-size="11.5" fill="#1c1917" text-anchor="middle">1</text><text x="159" y="114" font-size="11.5" fill="#1c1917" text-anchor="middle">10</text><text x="264" y="114" font-size="11.5" fill="#1c1917" text-anchor="middle">10.0</text><text x="378" y="114" font-size="11.5" fill="#1c1917" text-anchor="middle">10</text><text x="444" y="114" font-size="11" fill="#166534">first worker: MPL = APL</text><text x="73" y="144" font-size="11.5" fill="#1c1917" text-anchor="middle">2</text><text x="159" y="144" font-size="11.5" fill="#1c1917" text-anchor="middle">24</text><text x="264" y="144" font-size="11.5" fill="#1c1917" text-anchor="middle">12.0</text><text x="378" y="144" font-size="11.5" fill="#1c1917" text-anchor="middle">14</text><text x="444" y="144" font-size="11" fill="#166534">MPL above APL: APL rising</text><text x="73" y="174" font-size="11.5" fill="#1c1917" text-anchor="middle">3</text><text x="159" y="174" font-size="11.5" fill="#1c1917" text-anchor="middle">39</text><text x="264" y="174" font-size="11.5" fill="#1c1917" text-anchor="middle">13.0</text><text x="378" y="174" font-size="11.5" fill="#1c1917" text-anchor="middle">15</text><text x="444" y="174" font-size="11" fill="#166534">MPL peaks at 15</text><text x="73" y="204" font-size="11.5" fill="#1c1917" text-anchor="middle">4</text><text x="159" y="204" font-size="11.5" fill="#1c1917" text-anchor="middle">52</text><text x="264" y="204" font-size="11.5" fill="#1c1917" text-anchor="middle">13.0</text><text x="378" y="204" font-size="11.5" fill="#1c1917" text-anchor="middle">13</text><text x="444" y="204" font-size="11" fill="#166534">MPL = APL = 13.0: APL peak</text><text x="73" y="234" font-size="11.5" fill="#1c1917" text-anchor="middle">5</text><text x="159" y="234" font-size="11.5" fill="#1c1917" text-anchor="middle">60</text><text x="264" y="234" font-size="11.5" fill="#1c1917" text-anchor="middle">12.0</text><text x="378" y="234" font-size="11.5" fill="#1c1917" text-anchor="middle">8</text><text x="444" y="234" font-size="11" fill="#166534">MPL below APL: APL falling</text><text x="73" y="264" font-size="11.5" fill="#1c1917" text-anchor="middle">6</text><text x="159" y="264" font-size="11.5" fill="#1c1917" text-anchor="middle">66</text><text x="264" y="264" font-size="11.5" fill="#1c1917" text-anchor="middle">11.0</text><text x="378" y="264" font-size="11.5" fill="#1c1917" text-anchor="middle">6</text><text x="444" y="264" font-size="11" fill="#166534">fixed bay spreads thinner</text><text x="73" y="294" font-size="11.5" fill="#1c1917" text-anchor="middle">7</text><text x="159" y="294" font-size="11.5" fill="#1c1917" text-anchor="middle">70</text><text x="264" y="294" font-size="11.5" fill="#1c1917" text-anchor="middle">10.0</text><text x="378" y="294" font-size="11.5" fill="#1c1917" text-anchor="middle">4</text><text x="444" y="294" font-size="11" fill="#166534">output growth slows</text><text x="73" y="324" font-size="11.5" fill="#1c1917" text-anchor="middle">8</text><text x="159" y="324" font-size="11.5" fill="#1c1917" text-anchor="middle">72</text><text x="264" y="324" font-size="11.5" fill="#1c1917" text-anchor="middle">9.0</text><text x="378" y="324" font-size="11.5" fill="#1c1917" text-anchor="middle">2</text><text x="444" y="324" font-size="11" fill="#166534">output at its 72-unit peak</text><text x="73" y="354" font-size="11.5" fill="#1c1917" text-anchor="middle">9</text><text x="159" y="354" font-size="11.5" fill="#1c1917" text-anchor="middle">72</text><text x="264" y="354" font-size="11.5" fill="#1c1917" text-anchor="middle">8.0</text><text x="378" y="354" font-size="11.5" fill="#1c1917" text-anchor="middle">0</text><text x="444" y="354" font-size="11" fill="#166534">MPL = 0: TPL peaks at 72</text><text x="73" y="384" font-size="11.5" fill="#1c1917" text-anchor="middle">10</text><text x="159" y="384" font-size="11.5" fill="#1c1917" text-anchor="middle">70</text><text x="264" y="384" font-size="11.5" fill="#1c1917" text-anchor="middle">7.0</text><text x="378" y="384" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle">−2</text><text x="444" y="384" font-size="11" fill="#166534">MPL negative: Stage III</text><text x="36" y="424" font-size="11.5" fill="#0d9488">Highlighted rows: between them the falling marginal product meets the average product at its maximum — 13.0 units per worker.</text><text x="36" y="444" font-size="11.5" fill="#0d9488">Output in units; APL in units per worker; MPL in units added by the last worker hired.</text></g></svg>' },
    { kind: 'terms', items: [
      { term: 'Total product of labour (TPL)', def: 'The output of a crew of $L$ workers with the fixed capital; the Q column of the schedule.' },
      { term: 'Average product of labour (APL)', def: 'Output per worker, $APL = Q/L$; the slope of the ray from the origin to the TPL point.' },
      { term: 'Marginal product of labour (MPL)', def: 'Extra output of one more worker, $MPL = \\Delta Q/\\Delta L$; the slope of TPL between two crew sizes.' },
    ] },

    { kind: 'heading', text: 'The Three Stages Read From the Table' },
    { kind: 'para', text: 'Read the MPL column from the top. The first three entries — 10, 14, 15 — rise: each worker adds more than the one before. This is **increasing marginal returns**, and its engine is specialization: one worker must mind the machine, fetch parts and pack output; a second lets the pair split the tasks.' },
    { kind: 'para', text: 'With the 4th worker the pattern turns: 13 units, less than the 15 the 3rd added, and smaller with every later hire — 8, 6, 4, 2, then 0. The fixed bay is spreading thinner: tools, floor space and machines that served three must now be shared among four, five, six, and extra workers add ever less. Output still rises, but each addition shrinks: diminishing marginal returns, stated as a law below.' },
    { kind: 'callout', tone: 'theorem', title: 'Law of diminishing marginal returns', text: 'As successive units of a variable input are combined with a fixed quantity of other inputs, beyond some point the marginal product of the variable input declines. The law is technological: constant technology, identical units of labour, physical quantities only. Thus, with $\\bar{K}$ fixed, MPL must eventually fall as L rises.' },
    { kind: 'para', text: 'At the 10th worker the column turns negative: −2 units. Output does not merely grow slowly — it falls, from 72 to 70. The bay is congested: workers wait and bump into one another. The 9th worker, with MPL exactly zero, marks the boundary.' },
    { kind: 'list', items: [
      'Stage I — MPL rising: increasing returns from specialization; workers 1 to 3 here; TPL grows steeper.',
      'Stage II — MPL falling but positive: diminishing returns; workers 4 to 9 here; TPL still rises but flattens.',
      'Stage III — MPL negative: congestion; the 10th worker here; TPL falls.',
    ] },
    { kind: 'para', text: 'The boundaries follow from the MPL column alone: Stage I ends where MPL peaks (the 3rd worker, 15 units), Stage II where MPL reaches zero (the 9th). A firm would never knowingly operate in Stage III — nine workers make 72 units, ten make 70, so the tenth hire is dominated — no wages needed. Where in Stage II it settles needs prices — next lesson.' },
    { kind: 'callout', tone: 'exam', title: 'Stages are exam favourites', text: 'Exam-style questions hand you a schedule and ask for stage boundaries: locate the peak of MPL — that ends Stage I — and its zero — that ends Stage II. Beware the trap: diminishing returns set in when MPL starts falling (the 4th worker here), not when it turns negative (the 10th).' },
    { kind: 'terms', items: [
      { term: 'Law of diminishing marginal returns', def: 'As successive units of a variable input are added to fixed inputs, beyond some point the marginal product of the variable input declines; a technological statement, not one about prices.' },
      { term: 'Three stages of production', def: 'The short run partitioned by MPL behaviour: rising (Stage I), falling but positive (Stage II), negative (Stage III).' },
      { term: 'Inflection point', def: 'The point on the TPL curve where its slope stops rising and starts falling; MPL is maximal there.' },
    ] },

    { kind: 'heading', text: 'Where Marginal Cuts Average' },
    { kind: 'para', text: 'Why are the two curves tied together at all? Think of a batting average: an innings above your average lifts it, one below drags it down, an equal one leaves it flat. The newest score is the marginal one.' },
    { kind: 'para', text: 'Verify: at the 2nd and 3rd workers MPL (14, 15) sits above APL (12.0, 13.0), and APL rises: 10.0, 12.0, 13.0. At the 4th, MPL 13 equals APL 13.0 — APL flat at its maximum. From the 5th on, MPL (8, 6, 4, 2, 0, −2) lies below APL (12.0, 11.0, 10.0, 9.0, 8.0, 7.0): APL falls in every row.' },
    { kind: 'example', title: 'Verify the marginal-average rule on every row.', steps: [
      'Compare MPL with APL in the same row, then check how APL moved from the row above.',
      'L = 1: MPL = APL = 10.0 — with one worker, the marginal is the average.',
      'L = 2 and 3: MPL 14 and 15 above APL 12.0 and 13.0; APL rising.',
      'L = 4: MPL 13 equals APL 13.0, and APL held 13.0 — its maximum.',
      'L = 5 and 6: MPL 8 and 6 below APL 12.0 and 11.0; APL falling.',
      'L = 7 to 10: MPL 4, 2, 0 and −2 all below APL 10.0, 9.0, 8.0 and 7.0; APL falls throughout.',
      'Hence all ten rows obey the rule, the switch at the 4th worker where MPL = APL = 13.0.',
    ], answer: 'The rule holds in every row; APL is at its maximum, 13.0 units per worker, exactly where MPL crosses it.' },
    { kind: 'derivation', title: 'Why the marginal governs the average', statement: 'Show that the average product of the next worker rises exactly when that worker\'s marginal product exceeds the standing average.', steps: [
      { label: 'Write the new average', formula: 'APL_{L+1} = \\frac{L \\cdot APL_L + MPL_{L+1}}{L+1}', explanation: 'The new total is the old total $L \\cdot APL_L$ plus the newcomer\'s product, divided by the new headcount.' },
      { label: 'Subtract the old average', formula: 'APL_{L+1} - APL_L = \\frac{MPL_{L+1} - APL_L}{L+1}', explanation: 'Over the common denominator $L+1$ the old-average terms cancel, leaving a sign set by $MPL_{L+1} - APL_L$.' },
      { label: 'Read off the sign', formula: 'MPL_{L+1} > APL_L \\quad \\Rightarrow \\quad APL_{L+1} > APL_L', explanation: 'A newcomer above the average lifts it; below, drags it down; equal leaves it flat.' },
      { label: 'Check on the schedule', formula: '\\frac{3 \\times 13.0 + 13}{4} = \\frac{52}{4} = 13.0', explanation: 'The 4th worker\'s MPL equals the standing APL of 13.0, so the average does not move.' },
    ], result: 'APL rises while MPL lies above it and is flat at its maximum where MPL equals it; MPL cuts APL from above at the APL peak.' },
    { kind: 'para', text: 'The rule has a geometric face: MPL cuts APL from above at the top of the average\'s hump — between the 3rd and 4th workers here. And the average stays positive long after the marginal turns negative: at the 10th worker MPL is −2 yet APL is 7.0.' },
    { kind: 'formula', name: 'Marginal-average rule', latex: 'MPL > APL \\Rightarrow APL \\text{ rising}; \\quad MPL = APL \\Rightarrow APL \\text{ at its peak}; \\quad MPL < APL \\Rightarrow APL \\text{ falling}', note: 'Check on any row by comparing the last two columns.' },
    { kind: 'callout', tone: 'warn', title: 'The law is not about money or morale', text: 'Diminishing returns is sometimes explained by lazy workers or rising wages. Neither is the point: workers are identical by assumption, and no wage or price appears in the schedule. The law is a technological statement about a fixed input spreading thinner — it would hold even if labour were free.' },

    { kind: 'heading', text: 'The Geometry of the Three Curves' },
    { kind: 'para', text: 'The figure below draws all three curves from one table: total product on top, average and marginal below, stages shaded. TPL steepens to the 3rd worker (its inflection), climbs ever more slowly, plateaus at 72 units at the 8th and 9th workers, and falls at the 10th. Below, MPL peaks at 15, crosses APL at the average maximum of 13.0, and ends below the axis.' },
    { kind: 'figure', caption: 'The three product curves from the worked table, with the three stages shaded. Top: TPL steepens until L = 3 — the inflection, where MPL peaks at 15 — then flattens, peaks at 72 units where MPL is zero, and falls at the 10th worker. Bottom: MPL cuts APL from above at the APL maximum (MPL = APL = 13.0 at the 4th worker) and ends below the axis at −2.', svg: '<svg viewBox="0 0 780 650" width="100%" role="img" aria-label="Three product curves from the worked schedule: total product rises to a maximum of 72 units then falls; marginal product peaks at 15, cuts average product at its maximum of 13.0, and turns negative at the tenth worker; the three stages of production are shaded."><g font-family="sans-serif"><rect x="70" y="44" width="198" height="256" fill="#fef3c7" opacity="0.55"/><rect x="268" y="44" width="396" height="256" fill="#ffedd5" opacity="0.5"/><rect x="664" y="44" width="80" height="256" fill="#fef3c7" opacity="0.55"/><rect x="70" y="366" width="198" height="230" fill="#fef3c7" opacity="0.55"/><rect x="268" y="366" width="396" height="230" fill="#ffedd5" opacity="0.5"/><rect x="664" y="366" width="80" height="230" fill="#fef3c7" opacity="0.55"/><text x="169" y="20" font-size="11.5" font-weight="bold" fill="#166534" text-anchor="middle">Stage I · MPL rising</text><text x="466" y="20" font-size="11.5" font-weight="bold" fill="#166534" text-anchor="middle">Stage II · MPL falling, positive</text><text x="700" y="20" font-size="11.5" font-weight="bold" fill="#166534" text-anchor="middle">Stage III · MPL negative</text><line x1="70" y1="236" x2="744" y2="236" stroke="#5eead4" stroke-width="1" opacity="0.5"/><line x1="70" y1="172" x2="744" y2="172" stroke="#5eead4" stroke-width="1" opacity="0.5"/><line x1="70" y1="108" x2="744" y2="108" stroke="#5eead4" stroke-width="1" opacity="0.5"/><text x="58" y="48" font-size="11" fill="#166534" text-anchor="end">80</text><text x="58" y="112" font-size="11" fill="#166534" text-anchor="end">60</text><text x="58" y="176" font-size="11" fill="#166534" text-anchor="end">40</text><text x="58" y="240" font-size="11" fill="#166534" text-anchor="end">20</text><text x="58" y="304" font-size="11" fill="#166534" text-anchor="end">0</text><line x1="70" y1="44" x2="70" y2="300" stroke="#1c1917" stroke-width="1.6"/><line x1="70" y1="300" x2="744" y2="300" stroke="#1c1917" stroke-width="1.6"/><text x="24" y="172" font-size="11.5" fill="#166534" text-anchor="middle" transform="rotate(-90 24 172)">Output Q (units)</text><line x1="268" y1="44" x2="268" y2="300" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="664" y1="44" x2="664" y2="300" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="70,300 136,268 202,223.2 268,175.2 334,133.6 400,108 466,88.8 532,76 598,69.6 664,69.6 730,76" fill="none" stroke="#0f766e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="268" cy="175.2" r="4" fill="#ea580c"/><line x1="273" y1="179" x2="322" y2="196" stroke="#d97706" stroke-width="1.4"/><text x="328" y="200" font-size="11" fill="#166534">Inflection: MPL peaks (15)</text><circle cx="631" cy="69.6" r="4" fill="#ea580c"/><text x="588" y="56" font-size="11" fill="#166534">TPL max = 72</text><text x="736" y="80" font-size="12" font-weight="bold" fill="#0f766e">TPL</text><text x="70" y="316" font-size="11" fill="#166534" text-anchor="middle">0</text><text x="136" y="316" font-size="11" fill="#166534" text-anchor="middle">1</text><text x="202" y="316" font-size="11" fill="#166534" text-anchor="middle">2</text><text x="268" y="316" font-size="11" fill="#166534" text-anchor="middle">3</text><text x="334" y="316" font-size="11" fill="#166534" text-anchor="middle">4</text><text x="400" y="316" font-size="11" fill="#166534" text-anchor="middle">5</text><text x="466" y="316" font-size="11" fill="#166534" text-anchor="middle">6</text><text x="532" y="316" font-size="11" fill="#166534" text-anchor="middle">7</text><text x="598" y="316" font-size="11" fill="#166534" text-anchor="middle">8</text><text x="664" y="316" font-size="11" fill="#166534" text-anchor="middle">9</text><text x="730" y="316" font-size="11" fill="#166534" text-anchor="middle">10</text><text x="407" y="336" font-size="11.5" fill="#166534" text-anchor="middle">Labour L (workers)</text><line x1="70" y1="412" x2="744" y2="412" stroke="#5eead4" stroke-width="1" opacity="0.5"/><line x1="70" y1="458" x2="744" y2="458" stroke="#5eead4" stroke-width="1" opacity="0.5"/><line x1="70" y1="504" x2="744" y2="504" stroke="#5eead4" stroke-width="1" opacity="0.5"/><text x="58" y="370" font-size="11" fill="#166534" text-anchor="end">16</text><text x="58" y="416" font-size="11" fill="#166534" text-anchor="end">12</text><text x="58" y="462" font-size="11" fill="#166534" text-anchor="end">8</text><text x="58" y="508" font-size="11" fill="#166534" text-anchor="end">4</text><text x="58" y="554" font-size="11" fill="#166534" text-anchor="end">0</text><text x="58" y="600" font-size="11" fill="#166534" text-anchor="end">−4</text><line x1="70" y1="366" x2="70" y2="596" stroke="#1c1917" stroke-width="1.6"/><line x1="70" y1="550" x2="744" y2="550" stroke="#1c1917" stroke-width="1.6"/><text x="24" y="481" font-size="11.5" fill="#166534" text-anchor="middle" transform="rotate(-90 24 481)">Output per worker (units per worker)</text><line x1="268" y1="366" x2="268" y2="596" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="664" y1="366" x2="664" y2="596" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><polyline points="136,434.5 202,411.5 268,400 334,400 400,411.5 466,423.5 532,434.5 598,446.5 664,458 730,469.5" fill="none" stroke="#16a34a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><polyline points="136,434.5 202,389 268,377.5 334,400 400,458 466,481 532,504 598,527 664,550 730,573" fill="none" stroke="#ea580c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="268" cy="377.5" r="4" fill="#ea580c"/><circle cx="334" cy="400" r="4.5" fill="#ea580c"/><line x1="334" y1="393" x2="334" y2="386" stroke="#d97706" stroke-width="1.4"/><line x1="334" y1="386" x2="470" y2="386" stroke="#d97706" stroke-width="1.4"/><text x="476" y="389" font-size="11" fill="#166534">MPL = APL = 13.0 — APL peak</text><text x="612" y="524" font-size="12" font-weight="bold" fill="#ea580c">MPL</text><text x="736" y="476" font-size="12" font-weight="bold" fill="#16a34a">APL</text><circle cx="730" cy="573" r="3.5" fill="#ea580c"/><text x="736" y="577" font-size="11" fill="#dc2626">−2</text><text x="76" y="566" font-size="11" fill="#166534" text-anchor="middle">0</text><text x="136" y="566" font-size="11" fill="#166534" text-anchor="middle">1</text><text x="202" y="566" font-size="11" fill="#166534" text-anchor="middle">2</text><text x="268" y="566" font-size="11" fill="#166534" text-anchor="middle">3</text><text x="334" y="566" font-size="11" fill="#166534" text-anchor="middle">4</text><text x="400" y="566" font-size="11" fill="#166534" text-anchor="middle">5</text><text x="466" y="566" font-size="11" fill="#166534" text-anchor="middle">6</text><text x="532" y="566" font-size="11" fill="#166534" text-anchor="middle">7</text><text x="598" y="566" font-size="11" fill="#166534" text-anchor="middle">8</text><text x="664" y="566" font-size="11" fill="#166534" text-anchor="middle">9</text><text x="730" y="566" font-size="11" fill="#166534" text-anchor="middle">10</text><text x="407" y="622" font-size="11.5" fill="#166534" text-anchor="middle">Labour L (workers)</text></g></svg>' },
    { kind: 'para', text: 'Every bottom-curve feature is a slope feature of the top curve. Between the 2nd and 3rd workers TPL climbs 15 units per worker — its steepest stretch, the peak of MPL. Where MPL rises, TPL steepens; where MPL falls, TPL flattens; where MPL is zero, TPL is flat at its 72-unit maximum; where negative, TPL declines.' },
    { kind: 'derivation', title: 'The marginal product is the slope of the total curve', statement: 'Show that the slope of TPL between two crew sizes equals the MPL of the added worker.', steps: [
      { label: 'Slope between two points', formula: '\\text{slope} = \\frac{\\Delta Q}{\\Delta L}', explanation: 'Slope is the change in height divided by the change across.' },
      { label: 'Substitute the schedule', formula: '\\frac{39 - 24}{3 - 2} = 15', explanation: 'Between the 2nd and 3rd workers output rises 15 units — the steepest stretch in the table.' },
      { label: 'Recognize the definition', formula: '\\frac{\\Delta Q}{\\Delta L} = MPL', explanation: 'That difference quotient is the definition of the 3rd worker\'s marginal product.' },
    ], result: 'The slope of TPL between two crew sizes equals the MPL of the added worker; TPL steepens while MPL rises, flattens once MPL falls, peaks where MPL is zero.' },
    { kind: 'para', text: 'For the reader continuing to the mathematics shelf: the smooth version of MPL is the derivative of total product with respect to labour, written $dQ/dL$, and the peak of APL is then the condition $dQ/dL = Q/L$. The next lesson bolts prices onto the same table, and the product curves become cost curves.' },
    { kind: 'callout', tone: 'insight', title: 'Level, ratio, difference', text: 'The three curves are three readings of one schedule: TPL the level, APL the ratio of output to labour, MPL the difference as labour changes. Priced next lesson, the same triple reappears as total, average and marginal cost.' },

    { kind: 'heading', text: 'What the Law Is and Is Not' },
    { kind: 'para', text: 'The law deserves one honest statement. With at least one input fixed and technology constant, beyond some point successive units of the variable input add ever less to output — a statement about physical proportions between inputs. Not about prices: no wage or output price enters it. Not about motivation: identical, equally diligent workers exhibit it.' },
    { kind: 'para', text: 'Two checks. The law does not say output falls — that is Stage III alone. Nor does the average fall as soon as the law sets in: APL keeps rising through the 4th worker because MPL, though falling, still exceeds it.' },

    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'In the production-function sense, the short run is the horizon over which', options: ['less than one year passes', 'at least one input cannot be varied', 'every input is fixed', 'output is fixed'], answer: 1, explain: 'The short run is defined by input fixity: at least one input, capital here, cannot be changed. A year is a calendar answer; every input fixed is too strong — labour varies — and output still changes through the variable input.' },
      { q: 'In the worked schedule, the marginal product of the 6th worker is', options: ['11.0 units', '66 units', '6 units', '10.0 units'], answer: 2, explain: 'The 6th worker raises output from 60 to 66, so MPL = 66 − 60 = 6. The 11.0 is APL (66 ÷ 6); the 66 is the total after the hire; the 10.0 is APL at 7 workers.' },
      { q: 'If MPL is 9 while APL is 12.0, then APL is', options: ['rising', 'at its maximum', 'falling', 'exactly zero'], answer: 2, explain: 'A marginal below the average drags the average down, so APL is falling. It would rise only if MPL exceeded APL, and be flat at its maximum only if MPL equalled APL; APL is given as 12.0.' },
      { q: 'The law of diminishing marginal returns is a statement about', options: ['rising wages as more labour is hired', 'a fixed input spreading thinner as variable input is added', 'declining worker motivation', 'falling output prices'], answer: 1, explain: 'The law is technological: physical quantities and input proportions, technology constant, workers identical. Wages and output prices belong to the next lesson; motivation is ruled out by the identical-workers assumption.' },
      { q: 'A firm would never knowingly operate in Stage III because', options: ['wages are always highest there', 'the last workers subtract from output, so dismissing them raises output', 'MPL is at its maximum there', 'APL is negative there'], answer: 1, explain: 'In Stage III MPL is negative: the 10th worker lowers output from 72 to 70, so fewer workers produce more — no prices needed. MPL is not maximal there (its maximum was in Stage I), and APL is still positive at 7.0.' },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      {
        level: 'L2',
        questions: [
          { q: 'A workshop with fixed capital produces Q = 0, 8, 20, 33, 44, 50 for workers L = 0 to 5. Compute the APL and MPL columns; where do diminishing returns set in?', solution: [
            'Take differences: 1st $8 - 0 = 8$; 2nd $20 - 8 = 12$; 3rd $33 - 20 = 13$; 4th $44 - 33 = 11$; 5th $50 - 44 = 6$.',
            'So MPL rises (8, 12, 13) then falls (11, 6): diminishing returns begin with the 4th worker.',
            'Take quotients: $8/1 = 8.0$; $20/2 = 10.0$; $33/3 = 11.0$; $44/4 = 11.0$; $50/5 = 10.0$.',
            'Check the rule: MPL above APL at L = 2 and 3 (APL rising); MPL 11 = APL 11.0 at L = 4, the peak; MPL 6 below APL 10.0 at L = 5.',
            'Hence diminishing returns begin with the 4th worker and APL peaks at 11.0 over L = 3 to 4.',
          ], answer: 'MPL: 8, 12, 13, 11, 6; APL: 8.0, 10.0, 11.0, 11.0, 10.0; diminishing returns from the 4th worker.' },
          { q: 'APL is 10.0 units per worker with 4 workers, and the 5th worker adds 4 units. Find output at 5 workers and the new average.', solution: [
            'Convert the average into a total: Q at 4 $= 10.0 \\times 4 = 40$ units.',
            'Add the newcomer: Q at 5 $= 40 + 4 = 44$ units.',
            'Take the new average: $44/5 = 8.8$ units per worker.',
            'Check: the marginal of 4 is below the standing average of 10.0, so the average must fall — and 8.8 is below 10.0.',
          ], answer: 'Output is 44 units; APL falls from 10.0 to 8.8 units per worker.' },
          { q: 'Decide with reasons: (a) if total product is rising, must marginal product be positive? (b) if average product is falling, must marginal product be negative?', solution: [
            'Claim (a): MPL is the change in output per extra worker, so a rising TPL means a positive change — MPL > 0. The schedule confirms: TPL rises through the 8th worker with MPL positive. True.',
            'Claim (b): APL falls as soon as MPL is below APL — MPL need not be negative: at the 6th worker MPL is 6, positive, yet APL falls from 12.0 to 11.0. False.',
            'Hence (a) is true and (b) is false.',
          ], answer: 'Claim (a) true; claim (b) false — a positive MPL below APL still drags the average down.' },
        ],
      },
      {
        level: 'L4',
        questions: [
          { q: 'Exam-style: APL is at its maximum of 12.0 units per worker at L = 5, and the 6th worker has MPL = 9. Find output at 5 and 6 workers, APL at 6; has the firm passed the crossing?', solution: [
            'At the APL maximum the marginal equals the average, so the 5th worker has MPL = 12.',
            'Totals: Q at 5 $= 12.0 \\times 5 = 60$; Q at 6 $= 60 + 9 = 69$ units.',
            'New average: APL at 6 $= 69/6 = 11.5$ units per worker.',
            'Check: the marginal of 9 is below the old average of 12.0, and APL falls to 11.5 — past the crossing, at L = 5.',
          ], answer: 'Q rises from 60 to 69; APL falls from 12.0 to 11.5; the crossing was at L = 5.', figures: [
            { caption: 'Sketch: APL peaks at 12.0 units per worker at L = 5, where MPL crosses it from above; at L = 6 the marginal of 9 lies below the average of 11.5.', svg: '<svg viewBox="0 0 360 214" width="100%" role="img" aria-label="Sketch: average product peaks at 12.0 units per worker at five workers where marginal product crosses it from above; at six workers marginal product is 9 and average product falls to 11.5."><g font-family="sans-serif"><line x1="240" y1="44" x2="240" y2="170" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="40" y1="170" x2="320" y2="170" stroke="#1c1917" stroke-width="1.5"/><line x1="40" y1="30" x2="40" y2="170" stroke="#1c1917" stroke-width="1.5"/><text x="34" y="174" font-size="10.5" fill="#166534" text-anchor="end">0</text><text x="34" y="134" font-size="10.5" fill="#166534" text-anchor="end">4</text><text x="34" y="94" font-size="10.5" fill="#166534" text-anchor="end">8</text><text x="34" y="54" font-size="10.5" fill="#166534" text-anchor="end">12</text><text x="40" y="186" font-size="10.5" fill="#166534" text-anchor="middle">0</text><text x="80" y="186" font-size="10.5" fill="#166534" text-anchor="middle">1</text><text x="120" y="186" font-size="10.5" fill="#166534" text-anchor="middle">2</text><text x="160" y="186" font-size="10.5" fill="#166534" text-anchor="middle">3</text><text x="200" y="186" font-size="10.5" fill="#166534" text-anchor="middle">4</text><text x="240" y="186" font-size="10.5" fill="#166534" text-anchor="middle">5</text><text x="280" y="186" font-size="10.5" fill="#166534" text-anchor="middle">6</text><text x="180" y="202" font-size="11" fill="#166534" text-anchor="middle">L (workers)</text><text x="14" y="100" font-size="11" fill="#166534" text-anchor="middle" transform="rotate(-90 14 100)">units per worker</text><polyline points="80,100 120,75 160,58 200,52 240,50 280,55" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><polyline points="80,42 120,34 160,38 200,44 240,50 280,80" fill="none" stroke="#ea580c" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="240" cy="50" r="3.5" fill="#ea580c"/><text x="150" y="28" font-size="10.5" fill="#166534">MPL = APL = 12.0 at the peak</text><text x="288" y="60" font-size="10.5" fill="#16a34a">APL 11.5</text><text x="288" y="86" font-size="10.5" fill="#ea580c">MPL = 9</text></g></svg>' },
          ] },
          { q: 'The marginal products of the first eight workers are 12, 14, 15, 10, 6, 2, 0, −1, from zero output. Build the TPL column, mark the stage boundaries, and give APL at L = 3.', solution: [
            'Build TPL by cumulative addition: $12$; $12 + 14 = 26$; $26 + 15 = 41$; $41 + 10 = 51$; $51 + 6 = 57$; $57 + 2 = 59$; $59 + 0 = 59$; $59 - 1 = 58$.',
            'Stage I ends where MPL peaks: the 3rd worker (15 units).',
            'Stage II ends where MPL is zero: the 7th, with TPL at its maximum of 59.',
            'Stage III follows: the 8th worker has MPL = −1 and TPL falls to 58.',
            'Take APL at 3: $41/3 \\approx 13.7$ units per worker, with MPL 15 above it — APL still rising.',
          ], answer: 'TPL: 12, 26, 41, 51, 57, 59, 59, 58; Stage I ends at the 3rd worker, Stage II at the 7th; APL at 3 is about 13.7.' },
          { q: 'Output is 72 units with 8 workers and the 9th adds nothing. Find APL at 8 and at 9; what must MPL at 9 exceed for APL to keep rising? Identify the stage at L = 9.', solution: [
            'Average at 8: APL $= 72/8 = 9.0$ units per worker.',
            'Add the 9th: Q at 9 $= 72 + 0 = 72$, so APL at 9 $= 72/9 = 8.0$.',
            'So APL falls from 9.0 to 8.0, consistent with MPL 0 below APL 9.0.',
            'For APL to keep rising, the 9th worker\'s MPL would have to exceed the standing average of 9.0.',
            'With MPL = 0 the firm sits on the Stage II–III boundary: TPL at its peak, the next worker would tip it into Stage III.',
          ], answer: 'APL falls from 9.0 to 8.0; MPL must exceed 9.0; L = 9 is the Stage II–III boundary.' },
        ],
      },
    ] },
  ],
}

const lesson2: Lesson = {
  id: 'micro-isoquants-and-scale',
  number: '4.2',
  title: 'Isoquants and Scale',
  concepts: [
    'Isoquant',
    'Marginal rate of technical substitution',
    'Isoquant map',
    'Cardinal output',
    'Returns to scale',
    'Exponent-sum rule',
    'Replication',
    'Scale versus diminishing returns',
  ],
  objectives: [
    'Define the isoquant and compute the MRTS between successive bundles from a worked table',
    'State two honest differences between isoquants and indifference curves, and explain why output is cardinal',
    'Classify any Cobb-Douglas technology as constant, increasing or decreasing returns to scale using the exponent-sum rule',
    'Distinguish returns to scale from diminishing returns, and show with arithmetic that one technology can display both',
  ],
  prerequisites: ['micro-the-product-curves'],
  blocks: [
    {
      kind: 'para',
      text: 'In Lesson 4.1 the bakery ran a one-variable experiment: bakers varied, ovens never did. Every product curve was a short-run slice of a richer technology. This lesson unlocks the rest of it. When the lease expires and the ovens can be reordered, the firm enters the **long run**, where every input is a choice variable. Two new tools live there: the **isoquant**, the map of equal-output input combinations, and **returns to scale**, the response of output when every input is multiplied at once.',
    },
    { kind: 'heading', text: 'From the Short Run to the Long Run' },
    {
      kind: 'para',
      text: 'The names mislead: the long run is not a long time, and the short run is not a short one. The **short run** is any horizon on which at least one input is locked—a lease, a delivery lag, a contract. The long run is the horizon on which every input can be varied, capital as freely as labour. A food cart gets there in a month; a steel plant may need a decade: the boundary is flexibility, not the calendar.',
    },
    {
      kind: 'para',
      text: 'Why does the boundary matter? In the short run only one question makes sense: how output responds to more of the variable input—that was Lesson 4.1. In the long run two deeper questions open. First, can the firm swap one input for another at fixed output, and at what rate? Second, if every input scales in the same proportion, does output double, more than double, or less? The first question produces the isoquant; the second produces returns to scale.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Long Run',
      text: 'The **long run** is said to be the planning horizon over which the firm can vary every input, including those fixed in the short run. Thus, in the long run there are no fixed inputs—only chosen ones. No firm is permanently \'in\' it; every firm plans toward it as each lock expires.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Long run',
          def: 'The horizon over which every input can be varied, unlike the short run with at least one input locked.',
        },
      ],
    },
    { kind: 'heading', text: 'The Isoquant: Bundles That Bake the Same Output' },
    {
      kind: 'para',
      text: 'Fix the output target at 100 loaves a day and ask the engineers for options. They report several recipes: one baker running ten ovens, two bakers with five, three bakers with 3.3, four bakers with 2.5. Every listed combination—every **input bundle** $(L, K)$—delivers exactly 100 loaves. Plot them with labour on the horizontal axis and capital on the vertical, and a curve emerges.',
    },
    {
      kind: 'para',
      text: 'That curve is the **isoquant**: \'iso\' (equal) plus \'quant\' (quantity). It is the set of all input combinations producing one common output level—the producer\'s twin of the indifference curve, with counted loaves where the consumer\'s curve had unobservable utility.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Isoquant',
      text: 'An **isoquant** is said to be the set of all input bundles $(L, K)$ that yield the same output level $\\bar{Q}$. Thus, $Q(L, K) = \\bar{Q}$ for every bundle on the curve. The curve through the bakery\'s four bundles is the 100-loaf isoquant, so its level is $\\bar{Q} = 100$.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Isoquant',
          def: 'The set of all input bundles (L, K) producing one common output level.',
        },
        {
          term: 'Marginal rate of technical substitution (MRTS)',
          def: 'Capital given up per extra unit of labour at constant output; the absolute slope of the isoquant.',
        },
        {
          term: 'Isoquant map',
          def: 'The family of isoquants, one per output level, in the same (L, K) plane.',
        },
        {
          term: 'Cardinal measure',
          def: 'A quantity measured in real units, so differences and ratios are meaningful; output is, utility is not.',
        },
      ],
    },
    {
      kind: 'para',
      text: 'How fast can the bakery swap ovens for bakers? Move along the 100-loaf isoquant from the first bundle to the second: labour rises by one baker, capital falls from 10 ovens to 5. One extra baker has replaced five ovens at unchanged output. That trade-off is the **marginal rate of technical substitution** of labour for capital. The table computes it on every move; the figure traces the same bundles.',
    },
    {
      kind: 'table',
      caption: 'Four ways to bake 100 loaves a day; the MRTS falls with each move.',
      head: ['Bundle', 'Bakers L', 'Ovens K', 'Move', 'MRTS (ovens per baker)'],
      rows: [
        ['A', '1', '10', '—', '—'],
        ['B', '2', '5', 'A to B', '(10 − 5)/(2 − 1) = 5.0'],
        ['C', '3', '3.3', 'B to C', '(5 − 3.3)/(3 − 2) = 1.7'],
        ['D', '4', '2.5', 'C to D', '(3.3 − 2.5)/(4 − 3) = 0.8'],
      ],
    },
    {
      kind: 'para',
      text: 'The last column is the whole story of the curve\'s shape: each successive baker replaces fewer ovens—5.0, then 1.7, then 0.8. The isoquant flattens as labour becomes abundant and capital scarce. This diminishing marginal rate of technical substitution is what makes the curve convex to the origin.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Marginal Rate of Technical Substitution',
      text: 'The **marginal rate of technical substitution of labour for capital** is said to be the capital the firm can give up when it hires one more unit of labour, output constant. Thus, $\\text{MRTS}_{LK} = -\\Delta K / \\Delta L$ between two bundles, and $\\text{MRTS}_{LK} = MP_L / MP_K$ at a single bundle.',
    },
    {
      kind: 'equation',
      latex: 'Q(L, K) = \\bar{Q}',
      note: 'The isoquant equation: output is fixed in advance and the bundles vary along the curve.',
    },
    {
      kind: 'equation',
      latex: '\\text{MRTS}_{LK} = -\\frac{\\Delta K}{\\Delta L}',
      note: 'The difference form used between two bundles of a table.',
    },
    {
      kind: 'example',
      title: 'Compute the MRTS on each move along the bakery\'s 100-loaf isoquant.',
      steps: [
        'The bundles are A = $(1, 10)$, B = $(2, 5)$, C = $(3, 3.3)$, D = $(4, 2.5)$, in (bakers, ovens).',
        'Move A to B: labour rises by 1 and capital falls by $10 - 5 = 5$, so the MRTS is 5.0 ovens per baker.',
        'Move B to C: capital falls by $5 - 3.3 = 1.7$, so the MRTS is 1.7.',
        'Move C to D: capital falls by $3.3 - 2.5 = 0.8$, so the MRTS is 0.8.',
        'Hence each extra baker replaces fewer ovens than the last: $5.0 \\to 1.7 \\to 0.8$, the flattening slope of the isoquant.',
      ],
      answer: 'The MRTS falls from 5.0 to 1.7 to 0.8 ovens per baker along the 100-loaf isoquant.',
    },
    {
      kind: 'derivation',
      title: 'The MRTS as a Ratio of Marginal Products',
      statement:
        'Along an isoquant output never changes: the output gained from a little more labour must equal the output lost from a little less capital.',
      steps: [
        {
          label: 'Total change is zero',
          formula: 'dQ = MP_L \\, dL + MP_K \\, dK = 0',
          explanation:
            'A small move adds $MP_L \\, dL$ through labour and subtracts $MP_K \\, dK$ through capital; on the curve these cancel.',
        },
        {
          label: 'Solve for the slope',
          formula: '\\frac{dK}{dL} = -\\frac{MP_L}{MP_K}',
          explanation:
            'Rearranging gives the slope at any bundle: negative, because the inputs substitute.',
        },
        {
          label: 'Quote it as a rate',
          formula: '\\text{MRTS}_{LK} = \\frac{MP_L}{MP_K}',
          explanation:
            'The trade-off is quoted as a positive number of units of capital released per unit of labour added.',
        },
      ],
      result:
        'The isoquant slopes downhill at the rate $MP_L / MP_K$, the ratio of the marginal products of Lesson 4.1.',
    },
    {
      kind: 'para',
      text: 'The figure below assembles the full picture: the 100-loaf isoquant traced through the four bundles, the MRTS read off each dashed chord, and two more isoquants for 200 and 300 loaves. Read each chord as one move in the table—it adds a baker and releases ovens—so the slope can be seen flattening, not merely tabulated.',
    },
    {
      kind: 'figure',
      caption:
        'The isoquant map. The 100-loaf isoquant runs through (1, 10), (2, 5), (3, 3.3) and (4, 2.5), in (bakers, ovens). Dashed chords mark each one-baker move and carry the MRTS readings, falling 5.0 → 1.7 → 0.8 ovens per baker as the curve flattens. The 200- and 300-loaf isoquants lie further out: higher curves carry more output, and no two curves cross.',
      svg: '<svg viewBox="0 0 560 400" role="img" aria-label="Isoquant map with MRTS readings" style="width:100%;height:auto"><g stroke="#5eead4" stroke-width="1.2" opacity="0.35"><line x1="97" y1="42" x2="97" y2="345"/><line x1="134" y1="42" x2="134" y2="345"/><line x1="171" y1="42" x2="171" y2="345"/><line x1="208" y1="42" x2="208" y2="345"/><line x1="245" y1="42" x2="245" y2="345"/><line x1="282" y1="42" x2="282" y2="345"/><line x1="319" y1="42" x2="319" y2="345"/><line x1="356" y1="42" x2="356" y2="345"/><line x1="393" y1="42" x2="393" y2="345"/><line x1="430" y1="42" x2="430" y2="345"/><line x1="467" y1="42" x2="467" y2="345"/><line x1="504" y1="42" x2="504" y2="345"/><line x1="541" y1="42" x2="541" y2="345"/><line x1="60" y1="317" x2="545" y2="317"/><line x1="60" y1="289" x2="545" y2="289"/><line x1="60" y1="261" x2="545" y2="261"/><line x1="60" y1="233" x2="545" y2="233"/><line x1="60" y1="205" x2="545" y2="205"/><line x1="60" y1="177" x2="545" y2="177"/><line x1="60" y1="149" x2="545" y2="149"/><line x1="60" y1="121" x2="545" y2="121"/><line x1="60" y1="93" x2="545" y2="93"/><line x1="60" y1="65" x2="545" y2="65"/></g><g stroke="#1c1917" stroke-width="1.8"><line x1="60" y1="345" x2="546" y2="345"/><line x1="60" y1="345" x2="60" y2="39"/></g><polygon points="552,345 543,340.6 543,349.4" fill="#1c1917"/><polygon points="60,31 55.4,41 64.6,41" fill="#1c1917"/><g stroke="#1c1917" stroke-width="1.2"><line x1="97" y1="345" x2="97" y2="350"/><line x1="134" y1="345" x2="134" y2="350"/><line x1="171" y1="345" x2="171" y2="350"/><line x1="208" y1="345" x2="208" y2="350"/><line x1="245" y1="345" x2="245" y2="350"/><line x1="282" y1="345" x2="282" y2="350"/><line x1="319" y1="345" x2="319" y2="350"/><line x1="356" y1="345" x2="356" y2="350"/><line x1="393" y1="345" x2="393" y2="350"/><line x1="430" y1="345" x2="430" y2="350"/><line x1="467" y1="345" x2="467" y2="350"/><line x1="504" y1="345" x2="504" y2="350"/><line x1="60" y1="317" x2="65" y2="317"/><line x1="60" y1="289" x2="65" y2="289"/><line x1="60" y1="261" x2="65" y2="261"/><line x1="60" y1="233" x2="65" y2="233"/><line x1="60" y1="205" x2="65" y2="205"/><line x1="60" y1="177" x2="65" y2="177"/><line x1="60" y1="149" x2="65" y2="149"/><line x1="60" y1="121" x2="65" y2="121"/><line x1="60" y1="93" x2="65" y2="93"/><line x1="60" y1="65" x2="65" y2="65"/></g><g font-family="sans-serif" font-size="10.5" fill="#166534"><text x="97" y="363" text-anchor="middle">1</text><text x="134" y="363" text-anchor="middle">2</text><text x="171" y="363" text-anchor="middle">3</text><text x="208" y="363" text-anchor="middle">4</text><text x="245" y="363" text-anchor="middle">5</text><text x="282" y="363" text-anchor="middle">6</text><text x="319" y="363" text-anchor="middle">7</text><text x="356" y="363" text-anchor="middle">8</text><text x="393" y="363" text-anchor="middle">9</text><text x="430" y="363" text-anchor="middle">10</text><text x="467" y="363" text-anchor="middle">11</text><text x="504" y="363" text-anchor="middle">12</text><text x="54" y="320.5" text-anchor="end">1</text><text x="54" y="292.5" text-anchor="end">2</text><text x="54" y="264.5" text-anchor="end">3</text><text x="54" y="236.5" text-anchor="end">4</text><text x="54" y="208.5" text-anchor="end">5</text><text x="54" y="180.5" text-anchor="end">6</text><text x="54" y="152.5" text-anchor="end">7</text><text x="54" y="124.5" text-anchor="end">8</text><text x="54" y="96.5" text-anchor="end">9</text><text x="54" y="68.5" text-anchor="end">10</text><text x="54" y="359" text-anchor="end">0</text></g><path d="M393,65 L411.5,79.8 L430,93 L448.5,105.1 L467,116 L485.5,125.8 L504,135 L522.5,143.4 L537.3,149.6" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M208,65 L226.5,96.1 L245,121 L282,158.2 L319,185.2 L356,205 L393,220.7 L430,233 L467,243.1 L504,251.8 L529.9,256.8" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M97,65 L104.4,111.8 L115.5,158.2 L122.9,180.3 L134,205 L141.4,217.5 L152.5,233 L163.6,245 L171,251.8 L189.5,264.8 L208,275 L226.5,282.9 L245,289 L282,298.3 L356,310 L430,317" fill="none" stroke="#166534" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><g stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4"><line x1="97" y1="65" x2="134" y2="205"/><line x1="134" y1="205" x2="171" y2="251.8"/><line x1="171" y1="251.8" x2="208" y2="275"/></g><g fill="#ea580c" stroke="#ffffff" stroke-width="1.5"><circle cx="97" cy="65" r="4.2"/><circle cx="134" cy="205" r="4.2"/><circle cx="171" cy="251.8" r="4.2"/><circle cx="208" cy="275" r="4.2"/></g><g><rect x="104" y="74" width="56" height="17" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="108" y="86.5" font-family="sans-serif" font-size="11.5" fill="#166534">(1, 10)</text><rect x="74" y="215" width="60" height="17" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="128" y="227.5" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#166534">(2, 5)</text><rect x="110" y="263" width="62" height="17" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="166" y="275.5" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#166534">(3, 3.3)</text><rect x="220" y="252" width="56" height="17" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="248" y="264.5" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#166534">(4, 2.5)</text><rect x="142" y="124" width="88" height="21" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="150" y="138.5" font-family="sans-serif" font-size="11.5" fill="#166534">MRTS = 5.0</text><rect x="186" y="224" width="88" height="21" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="194" y="238.5" font-family="sans-serif" font-size="11.5" fill="#166534">MRTS = 1.7</text><rect x="230" y="306" width="76" height="21" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="238" y="320.5" font-family="sans-serif" font-size="11.5" fill="#166534">MRTS = 0.8</text><rect x="434" y="295" width="58" height="17" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="438" y="307.5" font-family="sans-serif" font-size="11.5" fill="#166534">Q = 100</text><rect x="485" y="264" width="58" height="17" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="539" y="276.5" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#166534">Q = 200</text><rect x="479" y="158" width="58" height="17" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><text x="508" y="170.5" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#166534">Q = 300</text></g><text x="303" y="385" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#166534">Labour, L (bakers)</text><text transform="rotate(-90 20 188)" x="20" y="188" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#166534">Capital, K (ovens)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Three properties deserve names. Isoquants slope downward: less capital is needed when more labour is used at fixed output. They are convex to the origin, as the falling MRTS readings show. And they never cross: if one bundle lay on both the 100-loaf and 200-loaf curves, the same kitchen would bake two different numbers of loaves—an impossibility. All three are inherited from the technology, not assumed.',
    },
    { kind: 'heading', text: 'Isoquants versus Indifference Curves, Honestly' },
    {
      kind: 'para',
      text: 'The family resemblance is total, and textbooks happily call the isoquant the producer\'s indifference curve: same axes, same downward slope, same convexity, same non-crossing rule, higher is better. But honesty requires two admissions, and both matter for the chapters that follow.',
    },
    {
      kind: 'para',
      text: 'First, the quantity held constant along the curve is **cardinal**. Output is counted in loaves, tonnes or visits—a physical, measurable number. The gap between the 100-loaf and 200-loaf curves is exactly 100 loaves, a statement with content; the gap between two indifference curves was meaningless, because utility has no units. This measurability is why production theory leans on engineering data where consumer theory had to lean on axioms.',
    },
    {
      kind: 'para',
      text: 'Second, there is no diminishing-MRTS axiom. For preferences we assumed a diminishing marginal rate of substitution, a matter of taste that could not be checked. For technology, the falling MRTS in the table is a fact about recipes: it can be measured on a factory floor, and it can fail. Fixed-proportion technologies trace right-angled isoquants (one baker per oven, no substitution), and perfect substitutes trace straight lines. The smooth convex case is the workhorse middle, not a logical necessity.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Measured, Not Assumed',
      text: 'The slope of an indifference curve is an assumption; the slope of an isoquant is a measurement. The diminishing MRS is an axiom of taste; the diminishing MRTS is an engineering report—checkable, refutable, and occasionally false.',
    },
    {
      kind: 'para',
      text: 'The consumer\'s side of this geometry was built in the earlier demand lessons; here we need only the producer\'s version. The table collects the comparison.',
    },
    {
      kind: 'table',
      caption: 'Same geometry; different discipline.',
      head: ['Feature', 'Indifference curve', 'Isoquant'],
      rows: [
        ['Held constant along the curve', 'Utility—ordinal, unobservable', 'Output—cardinal, counted in units'],
        ['Slope', 'MRS, a ratio of unobservable marginal utilities', 'MRTS, a ratio of measurable marginal products'],
        ['Diminishing slope', 'Assumed as an axiom about taste', 'A technological fact, checkable by engineers'],
        ['Crossing curves', 'Impossible: taste is transitive', 'Impossible: one bundle cannot bake two outputs'],
        ['Distance between curves', 'Not meaningful', 'Meaningful: a difference of output'],
      ],
    },
    { kind: 'heading', text: 'Returns to Scale: Multiply Everything' },
    {
      kind: 'para',
      text: 'Now change the experiment. Sliding along an isoquant holds output fixed and varies the mix. A different question scales the mix: multiply **every** input by the same factor $t$ and watch output—a jump along a ray from the origin, not a slide along a curve. If inputs double and output exactly doubles, the technology replicates; if output more than doubles, size itself is productive; if less, size is a burden. The phenomenon is called **returns to scale**.',
    },
    {
      kind: 'para',
      text: 'The verdict belongs to the technology, not the firm: every kitchen running the same recipes shares it. The formal definition and names follow.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Returns to Scale',
      text: 'A technology is said to show **constant returns to scale** if multiplying every input by $t > 1$ multiplies output by exactly $t$; **increasing** if output rises by more than $t$; **decreasing** if by less. Thus, the verdict is the comparison of $Q(tL, tK)$ with $t Q(L, K)$.',
    },
    {
      kind: 'para',
      text: 'Which case holds is a property of the technology, so work it out rather than guess. The cleanest laboratory is the Cobb-Douglas family $Q = A L^{a} K^{b}$: the answer turns on one number, the sum of the exponents.',
    },
    {
      kind: 'derivation',
      title: 'The Cobb-Douglas Scale Rule',
      statement:
        'Scale both inputs of $Q = A L^{a} K^{b}$ by the common factor $t$ and simplify.',
      steps: [
        {
          label: 'Scale both inputs',
          formula: 'Q(tL, tK) = A (tL)^{a} (tK)^{b}',
          explanation: 'Replace L by tL and K by tK.',
        },
        {
          label: 'Pull t out of each power',
          formula: '= A t^{a} L^{a} t^{b} K^{b}',
          explanation: 'Each scaled input contributes one factor of t.',
        },
        {
          label: 'Combine the powers',
          formula: '= t^{a+b} A L^{a} K^{b}',
          explanation: 'Since $t^{a} \\times t^{b} = t^{a+b}$, the factors merge into one carrying the exponent sum.',
        },
      ],
      result:
        '$Q(tL, tK) = t^{a+b} Q(L, K)$: scaling every input by $t$ scales output by $t^{a+b}$.',
    },
    {
      kind: 'equation',
      latex: 'Q(tL, tK) = t^{a+b} Q(L, K)',
      note: 'Cobb-Douglas scaling: multiply every input by t and output is multiplied by t raised to the exponent sum.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Exponent-Sum Rule',
      text: 'For $Q = A L^{a} K^{b}$, scaling all inputs by $t$ scales output by $t^{a+b}$. The exponent sum alone settles the verdict: exactly 1 gives constant returns, above 1 increasing, below 1 decreasing. For the doubling experiment, put $t = 2$.',
    },
    {
      kind: 'para',
      text: 'Run the rule on three technologies, recomputing honestly. Take $Q = L^{0.5}K^{0.5}$: its exponents sum to $0.5 + 0.5 = 1$, so doubling both inputs scales output by exactly 2—constant returns. The arithmetic confirms it: $(2L)^{0.5}(2K)^{0.5} = 2^{0.5} \\times 2^{0.5} \\times L^{0.5}K^{0.5} = 2^{1} Q = 2Q$. Take $Q = LK^{0.5}$ next: the exponents sum to 1.5, so doubling scales output by $2^{1.5} = 2 \\times \\sqrt{2} \\approx 2.83$—increasing returns. And $Q = L^{0.4}K^{0.4}$ sums to 0.8, giving $2^{0.8} \\approx 1.74$—decreasing returns. The table collects the verdicts.',
    },
    {
      kind: 'table',
      caption: 'Doubling every input multiplies output by 2 raised to the exponent sum.',
      head: ['Technology', 'Exponent sum a + b', 'Output when inputs double', 'Verdict'],
      rows: [
        ['L⁰·⁵K⁰·⁵', '1.0', '2¹ = 2.00 ×', 'constant returns'],
        ['LK⁰·⁵', '1.5', '2¹·⁵ ≈ 2.83 ×', 'increasing returns'],
        ['L⁰·⁴K⁰·⁴', '0.8', '2⁰·⁸ ≈ 1.74 ×', 'decreasing returns'],
      ],
    },
    {
      kind: 'para',
      text: 'One slip deserves a warning. In the first technology, doubling labour **alone** raises output by $2^{0.5} = \\sqrt{2} \\approx 1.41$—much less than double. That is not decreasing returns to scale; it is a short-run move with capital still fixed, exactly the experiment of Lesson 4.1. Scale experiments have no half-measures: the exponent sum applies only when every input scales together.',
    },
    {
      kind: 'example',
      title: 'Double all inputs of $Q = 5L^{0.6}K^{0.6}$: by what factor does output rise, and what is the verdict?',
      steps: [
        'Setup: the exponents are $a = 0.6$ and $b = 0.6$, so the sum is $1.2$.',
        'Rule: $Q(2L, 2K) = 2^{1.2} Q(L, K)$.',
        'Compute: $2^{1.2} = 2 \\times 2^{0.2} \\approx 2 \\times 1.149 \\approx 2.30$.',
        'Hence output rises by about 2.30—thirty per cent more than double: increasing returns to scale.',
      ],
      answer: 'Output scales by $2^{1.2} \\approx 2.30$: increasing returns to scale.',
    },
    {
      kind: 'para',
      text: 'The figure below runs the ray experiment on all three technologies. Start at the input point A = (1, 1): each technology produces exactly one unit there. Double every input and the firm moves along the ray to B = 2A = (2, 2), where the three technologies\' isoquants pass through one point carrying different output readings: 1.74, 2 and 2.83. Notice the subtlety: the two symmetric technologies share the same curve through B—identical shapes, different output numbers: cardinality made visible.',
    },
    {
      kind: 'figure',
      caption:
        'The scale experiment. Start at A = (1, 1), where all three technologies produce Q = 1. Doubling every input moves the firm along the ray to B = 2A = (2, 2). Each curve is one technology\'s isoquant through B, labelled with the output it delivers there: ×1.74 for L⁰·⁴K⁰·⁴ (decreasing), ×2 for L⁰·⁵K⁰·⁵ (constant), ×2.83 for LK⁰·⁵ (increasing). The two symmetric technologies trace the same hyperbola through B—identical shapes, different output numbers.',
      svg: '<svg viewBox="0 0 560 400" role="img" aria-label="Returns to scale along a ray" style="width:100%;height:auto"><g stroke="#1c1917" stroke-width="1.8"><line x1="70" y1="350" x2="546" y2="350"/><line x1="70" y1="350" x2="70" y2="39"/></g><polygon points="552,350 543,345.6 543,354.4" fill="#1c1917"/><polygon points="70,31 65.4,41 74.6,41" fill="#1c1917"/><g stroke="#1c1917" stroke-width="1.2"><line x1="150" y1="350" x2="150" y2="355"/><line x1="230" y1="350" x2="230" y2="355"/><line x1="310" y1="350" x2="310" y2="355"/><line x1="390" y1="350" x2="390" y2="355"/><line x1="470" y1="350" x2="470" y2="355"/><line x1="550" y1="350" x2="550" y2="355"/><line x1="65" y1="296.7" x2="70" y2="296.7"/><line x1="65" y1="243.3" x2="70" y2="243.3"/><line x1="65" y1="190" x2="70" y2="190"/><line x1="65" y1="136.7" x2="70" y2="136.7"/><line x1="65" y1="83.3" x2="70" y2="83.3"/><line x1="65" y1="30" x2="70" y2="30"/></g><g font-family="sans-serif" font-size="10.5" fill="#166534"><text x="150" y="366" text-anchor="middle">1</text><text x="230" y="366" text-anchor="middle">2</text><text x="310" y="366" text-anchor="middle">3</text><text x="390" y="366" text-anchor="middle">4</text><text x="470" y="366" text-anchor="middle">5</text><text x="548" y="366" text-anchor="middle">6</text><text x="62" y="300.7" text-anchor="end">1</text><text x="62" y="247.3" text-anchor="end">2</text><text x="62" y="194" text-anchor="end">3</text><text x="62" y="140.7" text-anchor="end">4</text><text x="62" y="87.3" text-anchor="end">5</text><text x="62" y="34" text-anchor="end">6</text><text x="58" y="364" text-anchor="end">0</text></g><line x1="70" y1="350" x2="543" y2="34.7" stroke="#ea580c" stroke-width="2.4"/><path d="M123.3,30 L134,83.3 L142,113 L150,136.7 L166,172.3 L190,207.7 L210,227.9 L230,243.3 L250,255.2 L270,264.7 L310,279.1 L350,289 L390,296.7 L430,302.6 L470,307.3 L510,311.2" fill="none" stroke="#166534" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M162.4,30 L174,97.5 L190,160.4 L210,210.7 L230,243.3 L250,265.7 L270,281.7 L294,295.6 L326,308.4 L358,317.1" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><g fill="#ea580c" stroke="#ffffff" stroke-width="1.5"><circle cx="150" cy="296.7" r="4.5"/><circle cx="230" cy="243.3" r="4.5"/></g><text x="158" y="278" text-anchor="end" font-family="sans-serif" font-size="11" font-style="italic" fill="#ea580c">t = 2</text><text x="162" y="306" font-family="sans-serif" font-size="11.5" fill="#166534">A = (1, 1)</text><text x="162" y="321" font-family="sans-serif" font-size="10.5" font-style="italic" fill="#65a30d">all three give Q = 1 here</text><text x="243" y="248" font-family="sans-serif" font-size="11.5" fill="#166534">B = 2A = (2, 2)</text><text x="506" y="328" text-anchor="end" font-family="sans-serif" font-size="11" fill="#166534">Q = 2: L⁰·⁵K⁰·⁵ (×2)</text><text x="506" y="342" text-anchor="end" font-family="sans-serif" font-size="11" fill="#166534">Q = 1.74: L⁰·⁴K⁰·⁴ (×1.74)</text><text x="330" y="340" text-anchor="end" font-family="sans-serif" font-size="11" fill="#0f766e">Q = 2.83: LK⁰·⁵ (×2.83)</text><text x="310" y="386" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#166534">Labour, L</text><text transform="rotate(-90 24 190)" x="24" y="190" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#166534">Capital, K</text></svg>',
    },
    {
      kind: 'para',
      text: 'Each scale case has a signature real-world register:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Constant returns—the replication logic. One bakery that becomes two identical bakeries, same ovens, same bakers, same recipes, bakes exactly twice the bread. Whatever can be copied can be replicated, so constant returns are the natural baseline.',
        'Increasing returns—networks and large plants. A payment network that doubles its terminals more than doubles its usefulness, because every new terminal can talk to every old one; a large container ship carries more than two half-sized ships; specialisation and indivisible equipment push the same way.',
        'Decreasing returns—management spread thinner. As the firm doubles, the founder\'s span of attention does not. Layers of coordination, meetings and reports grow faster than the production they supervise: nothing in the recipes fails, the organisation does.',
      ],
    },
    {
      kind: 'formula',
      name: 'Marginal rate of technical substitution',
      latex: '\\text{MRTS}_{LK} = \\frac{MP_L}{MP_K}',
      note: 'The absolute slope of the isoquant: how much capital one more worker replaces at unchanged output.',
    },
    {
      kind: 'formula',
      name: 'Cobb-Douglas scale rule',
      latex: 'Q(tL, tK) = t^{a+b} Q(L, K)',
      note: 'Scale all inputs by t and output scales by t raised to the exponent sum: 1 constant, above 1 increasing, below 1 decreasing.',
    },
    {
      kind: 'formula',
      name: 'Degree of homogeneity',
      latex: 'Q(tL, tK) = t^{r} Q(L, K)',
      note: 'A production function homogeneous of degree r: for Cobb-Douglas, r = a + b, the scale exponent.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Returns to scale',
          def: 'How output responds when every input is multiplied by the same factor.',
        },
        {
          term: 'Constant returns to scale',
          def: 'Scaling all inputs by t scales output by exactly t; the replication case.',
        },
        {
          term: 'Increasing returns to scale',
          def: 'Scaling all inputs by t scales output by more than t; networks and large plants.',
        },
        {
          term: 'Decreasing returns to scale',
          def: 'Scaling all inputs by t scales output by less than t; management stretched thinner.',
        },
        {
          term: 'Cobb-Douglas production function',
          def: 'The two-input workhorse family with an exponent on each input; the exponent sum settles its scale behaviour.',
        },
        {
          term: 'Homogeneous production function',
          def: 'A technology for which scaling inputs by t scales output by a fixed power of t, its degree.',
        },
      ],
    },
    { kind: 'heading', text: 'Scale versus Diminishing Returns: The Classic Confusion' },
    {
      kind: 'para',
      text: 'Here is the confusion that costs marks every year. Diminishing returns, from Lesson 4.1, is a short-run statement: raise one input, hold the others fixed, watch the marginal product fall. Returns to scale is a long-run statement: raise every input together and watch the total. One holds capital fixed; the other has nothing fixed to hold. They answer different questions, so they can disagree.',
    },
    {
      kind: 'para',
      text: 'They can disagree within one technology, and the arithmetic is worth doing once. Take the constant-returns bakery $Q = L^{0.5}K^{0.5}$ with capital fixed at four ovens. Output is $Q = 2\\sqrt{L}$: one baker bakes 2 loaves, four bakers 4, nine bakers 6, sixteen bakers 8. The average marginal product falls from $0.67$ to $0.40$ to $0.29$ as bakers rise from 4 to 16—diminishing returns in full force. Yet doubling the whole kitchen from (4, 4) to (8, 8) takes output from 4 to exactly 8—constant returns in full force. One technology, both facts, no contradiction.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Doubling Labour Is Not Scaling',
      text: 'Doubling labour alone in $Q = L^{0.5}K^{0.5}$ raises output by only $\\sqrt{2} \\approx 1.41$—not a scale experiment, because the ovens never moved: it is the short run of Lesson 4.1. Decreasing returns to scale would require every input to double and output to rise by less; here, when everything doubles, output exactly doubles. Guard the distinction in every exam room.',
    },
    {
      kind: 'para',
      text: 'A quick way to keep them apart: diminishing returns is about the shape of a **slice** through the production function, cut with capital fixed; returns to scale is about the shape of the **whole surface**, with nothing fixed. Neither implies the other—increasing returns can coexist with diminishing marginal products, as an exercise verifies.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination Pointer',
      text: 'Exam-style questions here reduce to two moves: read the exponent sum for the scale verdict, and refuse any \'doubling\' that touches only one input. Expect also the reverse—given the verdict, find the scaling factor—solved by fixing $t$ in $t^{a+b}$.',
    },
    {
      kind: 'para',
      text: 'The long run now has its two maps: isoquants for the menu of methods, the scale ray for the response to size. Still missing is money: the next lesson prices the inputs, draws the isocost line, and finds the cheapest bundle on each isoquant.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'An isoquant is best defined as:',
          options: [
            'A curve along which total output is constant',
            'A curve along which total cost is constant',
            'The path of a firm expanding all inputs in proportion',
            'A curve along which the marginal product of labour is constant',
          ],
          answer: 0,
          explain:
            'The name means equal quantity: every bundle produces the same output. A constant-cost curve is an isocost line, met in the next lesson; proportional expansion traces a scale ray; constant marginal product describes a technology, not the equal-output set.',
        },
        {
          q: 'Moving along the 100-loaf isoquant from (2, 5) to (3, 3.3), the MRTS equals:',
          options: [
            '0.8 ovens per baker',
            '3.3 ovens per baker',
            '1.7 ovens per baker',
            '5.0 ovens per baker',
          ],
          answer: 2,
          explain:
            'The MRTS is the fall in capital over the rise in labour: (5 − 3.3)/(3 − 2) = 1.7 ovens per baker. The 0.8 belongs to the next move, 5.0 to the first, and 3.3 is a level of capital, not a difference.',
        },
        {
          q: 'A technology is Q = L⁰·⁴⁵K⁰·⁵⁵. Doubling both inputs multiplies output by:',
          options: [
            'about 1.37—decreasing returns',
            'about 2.30—increasing returns',
            'about 4—increasing returns',
            'exactly 2—constant returns',
          ],
          answer: 3,
          explain:
            'The exponents sum to 0.45 + 0.55 = 1, so doubling scales output by 2¹ = 2 exactly: constant returns. The 1.37 is 2⁰·⁴⁵, the result of doubling labour alone; 2.30 needs a sum of 1.2, and 4 a sum of 2.',
        },
        {
          q: 'Which statement is correct?',
          options: [
            'If the marginal product of labour diminishes, returns to scale must decrease',
            'A technology can show diminishing marginal product of labour and increasing returns to scale together',
            'Returns to scale describe output when labour rises with capital fixed',
            'Constant returns to scale rule out diminishing marginal products',
          ],
          answer: 1,
          explain:
            'The two claims answer different questions: one slices the production function with capital fixed (short run), the other scales every input (long run). The technology L⁰·⁷⁵K⁰·⁷⁵ has a falling marginal product of labour and an exponent sum of 1.5, so doubling multiplies output by about 2.83. The other options confuse the slice with the scale.',
        },
        {
          q: 'Compared with an indifference curve, an isoquant:',
          options: [
            'is identical in every respect, including a built-in diminishing-slope axiom',
            'cannot be drawn from observed data, unlike an indifference curve',
            'has the same geometry, but the quantity held constant is cardinal—counted in units',
            'has a slope that must be assumed rather than measured',
          ],
          answer: 2,
          explain:
            'Output is counted in loaves, so the distance between isoquants is meaningful and the MRTS is measured, not assumed. There is no diminishing-MRTS axiom: the flattening slope is an engineering fact that can fail, as right-angled fixed-proportion technologies show.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Practice: Isoquants and Scale',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'A kitchen bakes 200 loaves a day with any of the bundles (2, 12), (3, 7.5), (4, 5.3), (5, 4.2), in (bakers, ovens). Compute the MRTS on each move; does it fall?',
              solution: [
                'Take each move: MRTS = fall in K over rise in L, with L rising by 1.',
                'From (2, 12) to (3, 7.5): the fall is $12 - 7.5 = 4.5$, so the MRTS is 4.5 ovens per baker.',
                'From (3, 7.5) to (4, 5.3): the fall is $7.5 - 5.3 = 2.2$, so the MRTS is 2.2.',
                'From (4, 5.3) to (5, 4.2): the fall is $5.3 - 4.2 = 1.1$, so the MRTS is 1.1.',
                'Check: $4.5 > 2.2 > 1.1$, so the trade-off weakens along the isoquant.',
              ],
              answer: 'The MRTS falls 4.5, 2.2, 1.1 ovens per baker—diminishing substitution.',
            },
            {
              q: 'Classify the returns to scale of $Q = L^{0.25}K^{0.25}$ and give the factor by which output rises when all inputs double.',
              solution: [
                'Take the exponent sum: $0.25 + 0.25 = 0.5$.',
                'Apply the scale rule: $Q(2L, 2K) = 2^{0.5} Q(L, K)$.',
                'Compute: $2^{0.5} = \\sqrt{2} \\approx 1.41$.',
                'So, doubling all inputs raises output by only about 41%—less than double.',
              ],
              answer: 'Output scales by $2^{0.5} \\approx 1.41$: decreasing returns to scale.',
            },
            {
              q: 'A technology is $Q = 3L^{0.5}K^{0.5}$. At (4, 9) it produces 18 units. What does it produce at (8, 18), and what does that illustrate?',
              solution: [
                'Take the exponent sum: $0.5 + 0.5 = 1$, so the rule gives $Q(2L, 2K) = 2 Q(L, K)$.',
                'Check the bundle: (8, 18) doubles both coordinates of (4, 9), a scale move with $t = 2$.',
                'Compute: $Q(8, 18) = 3 \\times \\sqrt{8 \\times 18} = 3 \\times \\sqrt{144} = 3 \\times 12 = 36$.',
                'Compare: $36 = 2 \\times 18$, exactly double.',
                'Hence the replication case: copying the whole input list doubles output.',
              ],
              answer: 'Output is exactly 36, double 18—constant returns by replication.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'For the technology $Q = LK^{0.5}$, by what factor must every input be scaled to double output exactly?',
              solution: [
                'Take the exponent sum: $1 + 0.5 = 1.5$, so $Q(tL, tK) = t^{1.5} Q(L, K)$.',
                'Set the target: doubling output needs $t^{1.5} = 2$.',
                'Solve: $t = 2^{1/1.5} = 2^{2/3}$.',
                'Compute: $2^{2/3} \\approx 1.59$.',
                'Check: $1.59^{1.5} \\approx 1.59 \\times 1.26 \\approx 2.0$.',
              ],
              answer: 'Scale every input by $2^{2/3} \\approx 1.59$—about 59% more of both.',
              figures: [
                {
                  caption: 'Output ratio Q(t)/Q(1) = t¹·⁵ for LK⁰·⁵: the curve crosses the doubling level 2 at t ≈ 1.59.',
                  svg: '<svg viewBox="0 0 360 260" role="img" aria-label="Output ratio along the scale factor" style="width:100%;height:auto"><g stroke="#1c1917" stroke-width="1.6"><line x1="50" y1="210" x2="336" y2="210"/><line x1="50" y1="210" x2="50" y2="34"/></g><polygon points="342,210 333.5,206 333.5,214" fill="#1c1917"/><polygon points="50,28 46,37 54,37" fill="#1c1917"/><g stroke="#1c1917" stroke-width="1.2"><line x1="50" y1="210" x2="50" y2="215"/><line x1="187" y1="210" x2="187" y2="215"/><line x1="283.3" y1="210" x2="283.3" y2="215"/><line x1="45" y1="210" x2="50" y2="210"/><line x1="45" y1="131.7" x2="50" y2="131.7"/><line x1="45" y1="53.4" x2="50" y2="53.4"/></g><g font-family="sans-serif" font-size="10.5" fill="#166534"><text x="50" y="228" text-anchor="middle">1</text><text x="187" y="228" text-anchor="middle">t ≈ 1.59</text><text x="283" y="228" text-anchor="middle">2</text><text x="42" y="213.5" text-anchor="end">1</text><text x="42" y="135.5" text-anchor="end">2</text><text x="42" y="57" text-anchor="end">3</text></g><path d="M54.7,207.7 L73.3,198.5 L96.7,186.8 L120,173.4 L143.3,159.5 L166.7,145.2 L190,130.1 L213.3,114.3 L236.7,98.2 L260,81.5 L283.3,66.6 L306.7,49.9 L330,32.8" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><g stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"><line x1="187" y1="131.7" x2="187" y2="210"/><line x1="50" y1="131.7" x2="187" y2="131.7"/></g><circle cx="187" cy="131.7" r="4" fill="#ea580c" stroke="#ffffff" stroke-width="1.4"/><text x="296" y="100" font-family="sans-serif" font-size="11" fill="#0f766e">t¹·⁵</text><text x="193" y="246" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#166534">scale factor t</text><text transform="rotate(-90 16 120)" x="16" y="120" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#166534">Q(t) / Q(1)</text></svg>',
                },
              ],
            },
            {
              q: 'For $Q = L^{0.5}K^{0.5}$, show that $\\text{MRTS}_{LK} = K/L$ and evaluate it at the bundle (2, 8).',
              solution: [
                'Take the marginal products: $MP_L = 0.5L^{-0.5}K^{0.5}$ and $MP_K = 0.5L^{0.5}K^{-0.5}$.',
                'Form the ratio: the constants cancel and $MP_L / MP_K = K/L$.',
                'Substitute (2, 8): $\\text{MRTS} = 8/2 = 4$ ovens per baker.',
                'Check against the curve: the isoquant through (2, 8) is $LK = 16$, so $K = 16/L$ and the slope is $-16/L^{2} = -K/L = -4$ there.',
              ],
              answer: 'MRTS = K/L throughout, equal to 4 at (2, 8).',
            },
            {
              q: 'Can one technology show diminishing marginal product of labour and increasing returns to scale at the same time? Verify for $Q = L^{0.75}K^{0.75}$.',
              solution: [
                'Take the short-run question: with K fixed, $MP_L = 0.75L^{-0.25}K^{0.75}$ falls as L rises.',
                'Check numerically at $K = 1$: $MP_L$ is 0.75 at L = 1, about 0.53 at L = 4, and 0.375 at L = 16.',
                'Now the scale question: the exponent sum is $0.75 + 0.75 = 1.5 > 1$, so doubling all inputs multiplies output by $2^{1.5} \\approx 2.83$.',
                'Hence yes: the same technology answers the slice and the scale differently.',
              ],
              answer:
                'Yes—the marginal product of labour falls while doubling all inputs multiplies output by about 2.83.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-the-seven-cost-curves',
  number: '4.3',
  title: 'The Seven Cost Curves',
  concepts: [
    'the seven short-run cost curves',
    'total, fixed and variable cost',
    'average fixed, average variable and average total cost',
    'marginal cost',
    'MC = w/MPL',
    'why MC cuts AVC and ATC at their minimums',
    'fixed versus sunk costs',
    'price versus marginal cost',
  ],
  objectives: [
    'Compute TC, TFC, TVC, AFC, AVC, ATC and MC from a production table, a wage and a fixed cost.',
    'Verify on numbers that MC passes through the minimums of AVC and ATC, and explain why with the average–marginal rule.',
    'Show that MC = w/MPL and AVC = w/APL, and use the two relations to explain the U-shapes.',
    'Distinguish fixed costs from sunk costs.',
    'State how a price-taking firm compares price with marginal cost when choosing output.',
  ],
  prerequisites: ['micro-the-product-curves'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 4.1 built the product curves; Lesson 4.2 read the same technology through isoquants and returns to scale. This lesson turns technology into money: pin prices on the inputs and seven cost curves appear, one for every product idea we already own. The claim to test to the rupee: **the cost curves are the product curves wearing prices**.',
    },
    {
      kind: 'para',
      text: 'One firm carries the whole lesson. Labour is the only variable input at $w = ₹100$ per worker; capital is fixed and costs ₹500 whatever happens. From Lesson 4.1: $L = 0$ to $8$ workers produce $Q = 0, 10, 24, 39, 52, 60, 66, 70, 72$ with marginal products $10, 14, 15, 13, 8, 6, 4, 2$. Three ingredients — the wage, the fixed cost and the product table — generate every number below.',
    },
    { kind: 'heading', text: 'From Products to Costs' },
    {
      kind: 'para',
      text: 'The short run is the horizon over which at least one input cannot be changed: workers can be hired or dismissed this week, but the factory lease, the machines and the permits cannot. The short-run bill therefore splits into a slice that never listens to output and a slice that moves only because output moves.',
    },
    {
      kind: 'para',
      text: 'A cost is said to be **fixed** if it does not vary with output in the short run, and **variable** if it changes whenever output changes. Thus the ₹500 capital bill is the fixed slice and the wage bill $100 \\times L$ the variable slice — billed every period, but deaf to $Q$.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Fixed and Variable Cost',
      text: 'A cost is fixed if it is independent of output in the short run, and variable if it changes with output. Thus TFC is the same at $Q = 0$ as at any output, while TVC is zero at $Q = 0$.',
    },
    {
      kind: 'para',
      text: 'Seven named curves must become yours; meet the family before computing anything:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'TFC — total fixed cost, the bill for the fixed inputs (₹500 at every output);',
        'TVC — total variable cost, the wage bill $100 \\times L$;',
        'TC — total cost, $TC = TFC + TVC$;',
        'AFC — average fixed cost, $TFC/Q$;',
        'AVC — average variable cost, $TVC/Q$;',
        'ATC — average total cost, $TC/Q$;',
        'MC — marginal cost, $\\Delta TC/\\Delta Q$.',
      ],
    },
    { kind: 'heading', text: 'The Three Totals: TFC, TVC and TC' },
    {
      kind: 'para',
      text: 'Total fixed cost is the cost of the fixed inputs; since they cannot be varied in the short run, TFC is the same at every output — ₹500 whether the firm produces nothing or seventy-two units. Total variable cost is the cost of the variable inputs; with labour alone, $TVC = w \\times L = 100 \\times L$. Total cost is their sum.',
    },
    {
      kind: 'para',
      text: 'Because TFC is constant, TC is TVC lifted vertically by ₹500: the two totals share every slope, and the gap never closes. The identity deserves a line:',
    },
    {
      kind: 'equation',
      latex: 'TC = TFC + TVC',
      note: 'the short-run total cost identity; here $TC = 500 + 100L$.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Total fixed cost (TFC)',
          def: 'The cost of the fixed inputs; the same at every output, so TFC = TC at Q = 0. Here ₹500.',
        },
        {
          term: 'Total variable cost (TVC)',
          def: 'The cost of the variable inputs; with labour alone, TVC = w × L.',
        },
        {
          term: 'Total cost (TC)',
          def: 'The whole short-run bill: TC = TFC + TVC.',
        },
        {
          term: 'Short run',
          def: 'The horizon in which at least one input is fixed.',
        },
      ],
    },
    {
      kind: 'para',
      text: 'The table below lays out the three totals worker by worker: at $L = 0$ output is zero yet the bill is ₹500; by $L = 8$ the wage bill (₹800) has overtaken the capital bill (₹500).',
    },
    {
      kind: 'table',
      caption: 'The three totals: TFC flat at ₹500, TVC = ₹100 × L, and TC = TFC + TVC.',
      head: ['L', 'Q', 'TFC (₹)', 'TVC (₹)', 'TC (₹)'],
      rows: [
        ['0', '0', '500', '0', '500'],
        ['1', '10', '500', '100', '600'],
        ['2', '24', '500', '200', '700'],
        ['3', '39', '500', '300', '800'],
        ['4', '52', '500', '400', '900'],
        ['5', '60', '500', '500', '1000'],
        ['6', '66', '500', '600', '1100'],
        ['7', '70', '500', '700', '1200'],
        ['8', '72', '500', '800', '1300'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The three totals from the table: TFC flat at ₹500; TVC rising from the origin, flattest over Q = 24 to 39, steepening after Q = 52; TC is TVC shifted up by ₹500, and the dashed bracket shows TC − TVC = TFC at every Q. At Q = 0, TC = TFC: producing nothing is not free.',
      svg: '<svg viewBox="0 0 640 400" width="100%" role="img" aria-label="Total cost, total variable cost and total fixed cost plotted against output for the worked firm" font-family="system-ui, sans-serif"><g stroke="#5eead4" stroke-width="1.2" opacity="0.35"><line x1="70" y1="82.9" x2="610" y2="82.9"/><line x1="70" y1="125.7" x2="610" y2="125.7"/><line x1="70" y1="168.6" x2="610" y2="168.6"/><line x1="70" y1="211.4" x2="610" y2="211.4"/><line x1="70" y1="254.3" x2="610" y2="254.3"/><line x1="70" y1="297.1" x2="610" y2="297.1"/><line x1="136" y1="40" x2="136" y2="340"/><line x1="202" y1="40" x2="202" y2="340"/><line x1="268" y1="40" x2="268" y2="340"/><line x1="334" y1="40" x2="334" y2="340"/><line x1="400" y1="40" x2="400" y2="340"/><line x1="466" y1="40" x2="466" y2="340"/><line x1="532" y1="40" x2="532" y2="340"/></g><line x1="70" y1="340" x2="612" y2="340" stroke="#166534" stroke-width="2.2"/><line x1="70" y1="340" x2="70" y2="36" stroke="#166534" stroke-width="2.2"/><g font-size="11" fill="#1c1917" text-anchor="end"><text x="62" y="344">0</text><text x="62" y="301.1">200</text><text x="62" y="258.3">400</text><text x="62" y="215.4">600</text><text x="62" y="172.6">800</text><text x="62" y="129.7">1000</text><text x="62" y="86.9">1200</text></g><g font-size="11" fill="#1c1917" text-anchor="middle"><text x="70" y="362">0</text><text x="136" y="362">10</text><text x="202" y="362">20</text><text x="268" y="362">30</text><text x="334" y="362">40</text><text x="400" y="362">50</text><text x="466" y="362">60</text><text x="532" y="362">70</text></g><text x="66" y="26" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Total cost (₹)</text><text x="341" y="390" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Output Q (units)</text><line x1="70" y1="232.9" x2="585" y2="232.9" stroke="#0f766e" stroke-width="2.6"/><rect x="146" y="214" width="86" height="17" fill="#ffffff"/><text x="150" y="227" font-size="12" font-weight="700" fill="#0f766e">TFC = ₹500</text><polyline points="70,340 136,318.6 228.4,297.1 327.4,275.7 413.2,254.3 466,232.9 505.6,211.4 532,190 545.2,168.6" fill="none" stroke="#d97706" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><polyline points="70,232.9 136,211.4 228.4,190 327.4,168.6 413.2,147.1 466,125.7 505.6,104.3 532,82.9 545.2,61.4" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><g fill="#d97706"><circle cx="136" cy="318.6" r="2.6"/><circle cx="228.4" cy="297.1" r="2.6"/><circle cx="327.4" cy="275.7" r="2.6"/><circle cx="413.2" cy="254.3" r="2.6"/><circle cx="466" cy="232.9" r="2.6"/><circle cx="505.6" cy="211.4" r="2.6"/><circle cx="532" cy="190" r="2.6"/><circle cx="545.2" cy="168.6" r="2.6"/></g><g fill="#dc2626"><circle cx="136" cy="211.4" r="2.6"/><circle cx="228.4" cy="190" r="2.6"/><circle cx="327.4" cy="168.6" r="2.6"/><circle cx="413.2" cy="147.1" r="2.6"/><circle cx="466" cy="125.7" r="2.6"/><circle cx="505.6" cy="104.3" r="2.6"/><circle cx="532" cy="82.9" r="2.6"/><circle cx="545.2" cy="61.4" r="2.6"/></g><circle cx="70" cy="232.9" r="3" fill="#dc2626"/><line x1="413.2" y1="150" x2="413.2" y2="251.5" stroke="#166534" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M413.2 147.6 l-3.4 6 h6.8 z" fill="#166534"/><path d="M413.2 253.9 l-3.4 -6 h6.8 z" fill="#166534"/><rect x="417" y="189" width="84" height="33" fill="#ffffff"/><text x="421" y="201" font-size="11.5" font-weight="600" fill="#166534">TC − TVC</text><text x="421" y="217" font-size="11.5" font-weight="600" fill="#166534">= TFC = ₹500</text><rect x="549" y="53" width="30" height="17" fill="#ffffff"/><text x="552" y="66" font-size="12.5" font-weight="700" fill="#dc2626">TC</text><rect x="549" y="160" width="34" height="17" fill="#ffffff"/><text x="552" y="173" font-size="12.5" font-weight="700" fill="#d97706">TVC</text></svg>',
    },
    {
      kind: 'para',
      text: 'Three readings. First, TFC runs parallel to the output axis — Q cannot touch it. Second, TVC inherits the shape of total product: its slope falls while marginal product rises and climbs once diminishing returns set in. Third, TC and TVC are vertical translates — identical slopes, a constant ₹500 apart.',
    },
    { kind: 'heading', text: 'The Four Per-Unit Curves: AFC, AVC, ATC and MC' },
    {
      kind: 'para',
      text: 'Totals answer what everything costs; per-unit curves answer what a firm asks when a price arrives. Divide each total by output: AFC is the fixed bill per unit, AVC the variable bill per unit, ATC the whole bill per unit. All three are not defined at $Q = 0$, so the per-unit rows below begin at $Q = 10$.',
    },
    {
      kind: 'equation',
      latex: 'AFC = \\frac{TFC}{Q}, \\qquad AVC = \\frac{TVC}{Q}, \\qquad ATC = \\frac{TC}{Q}',
      note: 'the three averages; not defined at Q = 0.',
    },
    {
      kind: 'para',
      text: 'Marginal cost is the one new idea, and the workhorse of microeconomics: the addition to total cost when one more unit is produced. Since fixed cost never moves, the extra cost of a unit is entirely variable: $MC = \\Delta TC/\\Delta Q = \\Delta TVC/\\Delta Q$. Here output arrives in blocks — a worker adds 13 or 15 units — so each MC is a wage divided by that worker\'s output: $MC = 100/MPL$.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Average fixed cost (AFC)',
          def: 'Total fixed cost per unit: AFC = TFC/Q; it falls as Q grows and never reaches zero.',
        },
        {
          term: 'Average variable cost (AVC)',
          def: 'Total variable cost per unit: AVC = TVC/Q = w/APL; U-shaped — the mirror of the average product hump.',
        },
        {
          term: 'Average total cost (ATC)',
          def: 'Total cost per unit: ATC = TC/Q = AFC + AVC; also U-shaped, with its minimum right of the AVC minimum.',
        },
        {
          term: 'Marginal cost (MC)',
          def: 'The addition to total cost from one more unit of output: MC = ΔTC/ΔQ = w/MPL. It falls while MPL rises and climbs once MPL falls.',
        },
      ],
    },
    {
      kind: 'formula',
      name: 'Average cost identity',
      latex: 'ATC = AFC + AVC',
      note: 'split per-unit total cost into its parts; the vertical gap between the ATC and AVC curves is exactly AFC.',
    },
    {
      kind: 'para',
      text: 'Now compute every cell. The table below is the centrepiece: all seven curves on one dataset, one row per worker, MPL riding along because marginal cost is born from it. Work one row by hand before reading on.',
    },
    {
      kind: 'example',
      title: 'Compute every entry of the row L = 4 (Q = 52)',
      steps: [
        'Setup: at $L = 4$, $Q = 52$ and the fourth worker\'s MPL is 13; the wage is ₹100, TFC ₹500.',
        'Totals: $TVC = 100 \\times 4 = 400$, so $TC = 500 + 400 = 900$.',
        'Averages: $AFC = 500/52 = 9.6$, $AVC = 400/52 = 7.7$, $ATC = 900/52 = 17.3$.',
        'Marginal: $MC = 100/MPL = 100/13 = 7.7$.',
        'Hence the row reads 9.6, 7.7, 17.3, 7.7 — and MC equals AVC here, the first sign of the crossing to come.',
      ],
      answer: 'AFC ₹9.6, AVC ₹7.7, ATC ₹17.3, MC ₹7.7 at Q = 52.',
    },
    {
      kind: 'table',
      caption: 'The one worked table, built from w = ₹100, TFC = ₹500 and the Lesson 4.1 product data; each MC entry is that row\'s marginal cost, 100/MPL. Minimums: AVC = ₹7.7 at Q = 39 and 52; ATC = ₹16.7 at Q = 60 and 66.',
      head: ['L', 'Q', 'MPL', 'TFC (₹)', 'TVC (₹)', 'TC (₹)', 'AFC (₹)', 'AVC (₹)', 'ATC (₹)', 'MC (₹)'],
      rows: [
        ['0', '0', '—', '500', '0', '500', '—', '—', '—', '—'],
        ['1', '10', '10', '500', '100', '600', '50.0', '10.0', '60.0', '10.0'],
        ['2', '24', '14', '500', '200', '700', '20.8', '8.3', '29.2', '7.1'],
        ['3', '39', '15', '500', '300', '800', '12.8', '7.7', '20.5', '6.7'],
        ['4', '52', '13', '500', '400', '900', '9.6', '7.7', '17.3', '7.7'],
        ['5', '60', '8', '500', '500', '1000', '8.3', '8.3', '16.7', '12.5'],
        ['6', '66', '6', '500', '600', '1100', '7.6', '9.1', '16.7', '16.7'],
        ['7', '70', '4', '500', '700', '1200', '7.1', '10.0', '17.1', '25.0'],
        ['8', '72', '2', '500', '800', '1300', '6.9', '11.1', '18.1', '50.0'],
      ],
    },
    {
      kind: 'para',
      text: 'Three patterns before the geometry. First, AFC falls throughout — 50.0, 20.8, 12.8, 9.6, 8.3, 7.6, 7.1, 6.9 — never rising, never zero: a constant ₹500 divided by growing Q can only shrink. Second, ATC − AVC equals AFC in every row: 60.0 − 10.0 = 50.0 at Q = 10; 16.7 − 9.1 = 7.6 at Q = 66. Third, AVC and ATC are U-shaped, and they bottom out exactly where MC catches them.',
    },
    {
      kind: 'example',
      title: 'Find the minimum of AVC and of ATC, and check where MC stands',
      steps: [
        'Scan AVC: 10.0, 8.3, 7.7, 7.7, 8.3, 9.1, 10.0, 11.1 — the smallest is ₹7.7, at Q = 39 and again at Q = 52.',
        'Check MC there: the fourth worker\'s MC is $100/13 = 7.7$ — exactly the AVC minimum.',
        'Now scan ATC: 60.0, 29.2, 20.5, 17.3, 16.7, 16.7, 17.1, 18.1 — the minimum is ₹16.7 at Q = 60 and 66.',
        'Check MC again: the sixth worker\'s MC is $100/6 = 16.7$ — exactly the ATC minimum.',
        'Hence MC does not merely cross near the minimums; it lands on them to the rupee.',
      ],
      answer: 'Minimum AVC = ₹7.7, with MC = ₹7.7 there; minimum ATC = ₹16.7, with MC = ₹16.7 there.',
    },
    {
      kind: 'figure',
      caption: 'The four per-unit curves from the worked table. AFC falls throughout; AVC bottoms at ₹7.7 over Q = 39–52 and ATC at ₹16.7 over Q = 60–66; MC bottoms at ₹6.7 then climbs to ₹50.0. The dots mark MC cutting AVC and ATC at their minimums; the double-headed arrow at Q = 66 measures ATC − AVC = AFC = ₹7.6.',
      svg: '<svg viewBox="0 0 680 440" width="100%" role="img" aria-label="Average fixed cost, average variable cost, average total cost and marginal cost curves, with marginal cost cutting the two averages at their minimums" font-family="system-ui, sans-serif"><g stroke="#5eead4" stroke-width="1.2" opacity="0.35"><line x1="70" y1="296.7" x2="630" y2="296.7"/><line x1="70" y1="243.3" x2="630" y2="243.3"/><line x1="70" y1="190" x2="630" y2="190"/><line x1="70" y1="136.7" x2="630" y2="136.7"/><line x1="70" y1="83.3" x2="630" y2="83.3"/><line x1="140" y1="40" x2="140" y2="350"/><line x1="210" y1="40" x2="210" y2="350"/><line x1="280" y1="40" x2="280" y2="350"/><line x1="350" y1="40" x2="350" y2="350"/><line x1="420" y1="40" x2="420" y2="350"/><line x1="490" y1="40" x2="490" y2="350"/><line x1="560" y1="40" x2="560" y2="350"/></g><line x1="70" y1="350" x2="632" y2="350" stroke="#166534" stroke-width="2.2"/><line x1="70" y1="350" x2="70" y2="36" stroke="#166534" stroke-width="2.2"/><g font-size="11" fill="#1c1917" text-anchor="end"><text x="62" y="354">0</text><text x="62" y="300.7">10</text><text x="62" y="247.3">20</text><text x="62" y="194">30</text><text x="62" y="140.7">40</text><text x="62" y="87.3">50</text></g><g font-size="11" fill="#1c1917" text-anchor="middle"><text x="70" y="368">0</text><text x="140" y="368">10</text><text x="210" y="368">20</text><text x="280" y="368">30</text><text x="350" y="368">40</text><text x="420" y="368">50</text><text x="490" y="368">60</text><text x="560" y="368">70</text></g><text x="66" y="26" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">₹ per unit</text><text x="351" y="424" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Output Q (units)</text><g stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.85"><line x1="70" y1="308.9" x2="336" y2="308.9"/><line x1="388.5" y1="308.9" x2="388.5" y2="350"/><line x1="70" y1="260.9" x2="484" y2="260.9"/><line x1="511" y1="260.9" x2="511" y2="350"/></g><polyline points="140,83.3 238,239.1 343,281.7 434,298.8 490,305.7 532,309.5 560,312.1 574,313.2" fill="none" stroke="#0f766e" stroke-width="2.8" stroke-linejoin="round"/><polyline points="140,296.7 238,305.7 343,308.9 434,308.9 490,305.7 532,301.4 560,296.7 574,290.8" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linejoin="round"/><polyline points="140,30 238,194.3 343,240.7 434,257.7 490,260.9 532,260.9 560,258.8 574,253.5" fill="none" stroke="#ea580c" stroke-width="3" stroke-linejoin="round"/><polyline points="105,296.7 189,312.1 290.5,314.3 388.5,308.9 462,283.3 511,260.9 546,216.7 567,83.3" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round"/><line x1="532" y1="260.9" x2="532" y2="301.4" stroke="#0f766e" stroke-width="1.8"/><path d="M532 260.9 l-3.2 6 h6.4 z" fill="#0f766e"/><path d="M532 301.4 l-3.2 -6 h6.4 z" fill="#0f766e"/><text x="534" y="291" font-size="11.5" font-weight="700" fill="#0f766e">AFC</text><circle cx="388.5" cy="308.9" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/><circle cx="511" cy="260.9" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="2"/><text x="394" y="328" font-size="11.5" font-weight="600" fill="#dc2626">₹7.7</text><text x="521" y="274" font-size="11.5" font-weight="600" fill="#dc2626">₹16.7</text><text x="388.5" y="390" font-size="11.5" font-weight="600" fill="#dc2626" text-anchor="middle">Q ≈ 45 · min AVC</text><text x="511" y="390" font-size="11.5" font-weight="600" fill="#dc2626" text-anchor="middle">Q ≈ 63 · min ATC</text><text x="540" y="70" font-size="12.5" font-weight="700" fill="#dc2626" text-anchor="end">MC</text><rect x="577" y="246" width="34" height="17" fill="#ffffff"/><text x="580" y="258" font-size="12.5" font-weight="700" fill="#ea580c">ATC</text><rect x="577" y="282" width="34" height="17" fill="#ffffff"/><text x="580" y="294" font-size="12.5" font-weight="700" fill="#16a34a">AVC</text><rect x="577" y="305" width="34" height="17" fill="#ffffff"/><text x="580" y="317" font-size="12.5" font-weight="700" fill="#0f766e">AFC</text></svg>',
    },
    {
      kind: 'para',
      text: 'The figure above draws the family to scale: ATC rides above AVC by the shrinking AFC gap; MC turns first, bottoming at ₹6.7 while AVC still falls; and the two dots sit on the average curves\' minimums. That is no luck — it is a theorem.',
    },
    {
      kind: 'derivation',
      title: 'Why MC Cuts ATC at Its Minimum',
      statement: 'Why MC passes through the minimum point of ATC.',
      steps: [
        {
          label: 'Write the average as a ratio',
          formula: 'ATC(Q) = \\frac{TC}{Q}',
          explanation: 'Average total cost is total cost spread over the units that made it.',
        },
        {
          label: 'Differentiate with respect to Q',
          formula: '\\frac{d(ATC)}{dQ} = \\frac{Q \\cdot MC - TC}{Q^2}',
          explanation: 'The quotient rule; the derivative of TC is MC by definition.',
        },
        {
          label: 'Factor out the average',
          formula: '\\frac{d(ATC)}{dQ} = \\frac{MC - ATC}{Q}',
          explanation: 'Replace TC/Q by ATC, so the slope of ATC carries the sign of MC − ATC.',
        },
        {
          label: 'Read the sign',
          formula: 'MC < ATC \\Rightarrow \\frac{d(ATC)}{dQ} < 0',
          explanation: 'Units cheaper than the running average pull the average down; dearer ones push it up.',
        },
      ],
      result: 'ATC falls while $MC < ATC$ and rises while $MC > ATC$, so $MC$ passes through the minimum of ATC — and, with TVC for TC, through the minimum of AVC.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Average–Marginal Rule',
      text: 'While the marginal lies below the average, the average falls; while it lies above, the average rises; where they meet, the average is at its minimum. Hence MC passes through the minimum of AVC and of ATC — never AFC, which falls forever.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where MC Cuts — an Exam Favourite',
      text: 'Exam-style papers return to this constantly. The safe sentence: MC passes through the minimum points of AVC and ATC, never AFC. And a rise in TFC lifts AFC and ATC but leaves MC and AVC untouched — fixed costs never enter MC, because a constant adds nothing to a change.',
    },
    {
      kind: 'figure',
      caption: 'The per-unit table as a picture. Shaded rows are the minimums — AVC = ₹7.7 at Q = 39 and 52, ATC = ₹16.7 at Q = 60 and 66 — and the ringed MC entries sit exactly on them: MC cuts each average where it bottoms out. The footer lines record the reciprocal checks.',
      svg: '<svg viewBox="0 0 680 384" width="100%" role="img" aria-label="Per-unit cost table with minimum rows shaded and reciprocal checks annotated" font-family="system-ui, sans-serif"><text x="24" y="36" font-size="13" font-weight="700" fill="#166534">Per-unit costs — wage ₹100, TFC ₹500</text><rect x="24" y="48" width="458" height="26" fill="#16a34a" rx="4"/><rect x="24" y="134" width="458" height="60" fill="#fef3c7"/><rect x="24" y="194" width="458" height="60" fill="#ffedd5"/><g stroke="#5eead4" stroke-width="1.2"><line x1="24" y1="104" x2="482" y2="104"/><line x1="24" y1="134" x2="482" y2="134"/><line x1="24" y1="164" x2="482" y2="164"/><line x1="24" y1="194" x2="482" y2="194"/><line x1="24" y1="224" x2="482" y2="224"/><line x1="24" y1="254" x2="482" y2="254"/><line x1="24" y1="284" x2="482" y2="284"/><line x1="24" y1="314" x2="482" y2="314"/><line x1="78" y1="48" x2="78" y2="314"/><line x1="142" y1="48" x2="142" y2="314"/><line x1="208" y1="48" x2="208" y2="314"/><line x1="278" y1="48" x2="278" y2="314"/><line x1="348" y1="48" x2="348" y2="314"/><line x1="418" y1="48" x2="418" y2="314"/></g><rect x="24" y="48" width="458" height="266" fill="none" stroke="#166534" stroke-width="2"/><g font-size="12" font-weight="700" fill="#ffffff" text-anchor="middle"><text x="51" y="65">L</text><text x="110" y="65">Q</text><text x="175" y="65">MPL</text><text x="243" y="65">AFC (₹)</text><text x="313" y="65">AVC (₹)</text><text x="383" y="65">ATC (₹)</text><text x="450" y="65">MC (₹)</text></g><g font-size="12" fill="#1c1917" text-anchor="middle"><text x="51" y="93">1</text><text x="110" y="93">10</text><text x="175" y="93">10</text><text x="243" y="93">50.0</text><text x="313" y="93">10.0</text><text x="383" y="93">60.0</text><text x="450" y="93">10.0</text><text x="51" y="123">2</text><text x="110" y="123">24</text><text x="175" y="123">14</text><text x="243" y="123">20.8</text><text x="313" y="123">8.3</text><text x="383" y="123">29.2</text><text x="450" y="123">7.1</text><text x="51" y="153">3</text><text x="110" y="153">39</text><text x="175" y="153">15</text><text x="243" y="153">12.8</text><text x="313" y="153" font-weight="700">7.7</text><text x="383" y="153">20.5</text><text x="450" y="153">6.7</text><text x="51" y="183">4</text><text x="110" y="183">52</text><text x="175" y="183">13</text><text x="243" y="183">9.6</text><text x="313" y="183" font-weight="700">7.7</text><text x="383" y="183">17.3</text><text x="450" y="183" font-weight="700" fill="#dc2626">7.7</text><text x="51" y="213">5</text><text x="110" y="213">60</text><text x="175" y="213">8</text><text x="243" y="213">8.3</text><text x="313" y="213">8.3</text><text x="383" y="213" font-weight="700">16.7</text><text x="450" y="213">12.5</text><text x="51" y="243">6</text><text x="110" y="243">66</text><text x="175" y="243">6</text><text x="243" y="243">7.6</text><text x="313" y="243">9.1</text><text x="383" y="243" font-weight="700">16.7</text><text x="450" y="243" font-weight="700" fill="#dc2626">16.7</text><text x="51" y="273">7</text><text x="110" y="273">70</text><text x="175" y="273">4</text><text x="243" y="273">7.1</text><text x="313" y="273">10.0</text><text x="383" y="273">17.1</text><text x="450" y="273">25.0</text><text x="51" y="303">8</text><text x="110" y="303">72</text><text x="175" y="303">2</text><text x="243" y="303">6.9</text><text x="313" y="303">11.1</text><text x="383" y="303">18.1</text><text x="450" y="303">50.0</text></g><rect x="426" y="166" width="48" height="26" rx="8" fill="none" stroke="#dc2626" stroke-width="1.8"/><rect x="426" y="226" width="48" height="26" rx="8" fill="none" stroke="#dc2626" stroke-width="1.8"/><g stroke="#d97706" stroke-width="1.8"><line x1="482" y1="164" x2="490" y2="164"/><line x1="482" y1="224" x2="490" y2="224"/></g><g font-size="11.5" fill="#ea580c"><text x="494" y="152">min AVC = ₹7.7</text><text x="494" y="168">rows Q = 39 and 52;</text><text x="494" y="184">ring: MC = 7.7</text><text x="494" y="212">min ATC = ₹16.7</text><text x="494" y="228">rows Q = 60 and 66;</text><text x="494" y="244">ring: MC = 16.7</text></g><text x="24" y="346" font-size="11.5" fill="#166534">Reciprocal checks: MC = 100/MPL — at L = 8, 100/2 = ₹50.0;</text><text x="24" y="364" font-size="11.5" fill="#166534">AVC = 100 × L/Q — at L = 3, 300/39 = ₹7.7.</text><rect x="494" y="336" width="14" height="14" fill="#fef3c7" stroke="#166534" stroke-width="1"/><text x="514" y="347" font-size="11" fill="#1c1917">AVC-min rows</text><rect x="494" y="356" width="14" height="14" fill="#ffedd5" stroke="#166534" stroke-width="1"/><text x="514" y="367" font-size="11" fill="#1c1917">ATC-min rows</text></svg>',
    },
    {
      kind: 'para',
      text: 'The table-figure above makes the reciprocal checks impossible to miss: at $L = 8$, $MC = 100/2 = ₹50.0$; at $L = 3$, $AVC = 300/39 = ₹7.7$. Those two formulas hold the secret of the shapes.',
    },
    { kind: 'heading', text: 'Product Curves Wearing Prices' },
    {
      kind: 'para',
      text: 'Why is AVC U-shaped? Nothing in the arithmetic of division forced it. The answer lives in Lesson 4.1: the variable input is labour, its price is the wage, and marginal cost measures how much labour money one extra unit eats — exactly the reciprocal of how much output one extra rupee yields.',
    },
    {
      kind: 'derivation',
      title: 'Marginal Cost From the Wage and Marginal Product',
      statement: 'That marginal cost equals the wage divided by the marginal product of labour.',
      steps: [
        {
          label: 'Start from the definition',
          formula: 'MC = \\frac{\\Delta TC}{\\Delta Q}',
          explanation: 'Marginal cost is the change in total cost per unit of extra output.',
        },
        {
          label: 'Drop the fixed part',
          formula: '\\Delta TC = \\Delta TVC',
          explanation: 'Fixed cost does not move with output, so only the variable bill changes.',
        },
        {
          label: 'Price the variable input',
          formula: '\\Delta TVC = w \\times \\Delta L',
          explanation: 'Each extra worker costs the wage w, here ₹100.',
        },
        {
          label: 'Invert the marginal product',
          formula: 'MC = \\frac{w \\times \\Delta L}{\\Delta Q} = \\frac{w}{MPL}',
          explanation: 'Output per extra worker is MPL, so it flips into the denominator.',
        },
      ],
      result: '$MC = w/MPL$: with $w = ₹100$, marginal cost is one hundred divided by marginal product.',
    },
    {
      kind: 'para',
      text: 'Run the check on two workers. The third has MPL = 15, the best in the firm: $MC = 100/15 = 6.7$ — the bottom of the MC column, on precisely that row. The eighth manages MPL = 2: $MC = 100/2 = 50.0$, the worst. When MPL peaks, MC troughs; when MPL collapses, MC explodes. The wage is the mirror.',
    },
    {
      kind: 'formula',
      name: 'Marginal cost from product data',
      latex: 'MC = \\frac{w}{MPL}',
      note: 'valid when labour is the only variable input; MC and MPL are reciprocal mirrors, priced by the wage.',
    },
    {
      kind: 'derivation',
      title: 'Average Variable Cost From the Wage and Average Product',
      statement: 'That average variable cost equals the wage divided by the average product of labour.',
      steps: [
        {
          label: 'Start from the definition',
          formula: 'AVC = \\frac{TVC}{Q}',
          explanation: 'AVC is the variable bill per unit of output.',
        },
        {
          label: 'Substitute the wage bill',
          formula: 'TVC = w \\times L',
          explanation: 'Labour is the only variable input, so TVC is the wage times workers.',
        },
        {
          label: 'Regroup',
          formula: 'AVC = w \\times \\frac{L}{Q} = \\frac{w}{APL}',
          explanation: 'Output per worker is average product, so it moves into the denominator.',
        },
      ],
      result: '$AVC = w/APL$: average variable cost is average product, inverted and priced.',
    },
    {
      kind: 'para',
      text: 'Check this one too. Average product peaks at APL = 13 — at Q = 39 with L = 3 and Q = 52 with L = 4, since $39/3 = 52/4 = 13$. The reciprocal says $AVC = 100/13 = 7.7$, and the AVC column bottoms at ₹7.7 on exactly those rows. The hump of APL and the U of AVC are one fact told twice: while average product rises, AVC falls; where it peaks, AVC bottoms out.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Cost Curves Are Product Curves Wearing Prices',
      text: 'Every short-run cost shape is a Lesson 4.1 product curve with a price tag pinned on: MC is MPL inverted and priced ($MC = w/MPL$); AVC is APL inverted and priced ($AVC = w/APL$). Diminishing marginal returns push MC up; diminishing average returns push AVC up.',
    },
    { kind: 'heading', text: 'Fixed, Sunk, and the Door to Supply' },
    {
      kind: 'para',
      text: 'One distinction is easy to miss. A fixed cost is tied to the short run: while the firm stays open it cannot be avoided, but exit ends it — the rent stops, the lease ends, the machines are sold. A sunk cost is stricter: money already spent that no future choice, including exit, can recover. Our ₹500 is fixed, not sunk.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Fixed Does Not Mean Sunk',
      text: 'Fixed costs are avoidable by exiting in the long run; sunk costs are recoverable through no choice at all. Sunk costs must touch no decision — not output, not price, not shutdown. If the ₹500 were a sunk deposit, MC, AVC and every supply decision would be unchanged; only ATC would sit differently.',
    },
    {
      kind: 'para',
      text: 'That is the mature reading of the sunk cost fallacy: choices ride on marginal and average variable costs, the only costs a choice can still change — also why fixed cost never appears inside MC. Keep ATC around anyway: it tells you whether the firm is profitable once every bill is counted.',
    },
    {
      kind: 'para',
      text: 'Now the door to Chapter 5. A competitive firm is a price taker: it cannot bend the market price P, only choose how much to sell. Its rule: keep producing while a unit adds more to revenue (P) than to cost (MC), and stop where P = MC on the rising arm. Chapter 5 turns that comparison into the short-run supply curve; the MC column of our table is its raw material.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Sunk cost',
          def: 'A cost already incurred that no future choice, including exit, can recover; irrelevant to every decision.',
        },
        {
          term: 'Price taker',
          def: 'A firm so small relative to its market that it takes the price as given and chooses only quantity.',
        },
        {
          term: 'Average–marginal rule',
          def: 'The average falls while the marginal is below it and rises while the marginal is above it, so the two meet at the average\'s minimum.',
        },
      ],
    },
    {
      kind: 'example',
      title: 'A price taker at P = ₹25: where does it land?',
      steps: [
        'Setup: the firm takes P = ₹25 as given and compares it with MC.',
        'Compare: MC runs 10.0, 7.1, 6.7, 7.7, 12.5, 16.7 — all below ₹25, so hire on; the seventh worker\'s units cost exactly ₹25, the last worth hiring; the eighth cost ₹50.',
        'So output is Q = 70: revenue $25 \\times 70 = 1750$ against $TC = 1200$, and profit $= 1750 - 1200 = 550$.',
        'Hence the firm produces 70 units — the seed of the supply decision Chapter 5 grows into a curve.',
      ],
      answer: 'Q = 70 units, with profit ₹1,750 − ₹1,200 = ₹550.',
    },
    {
      kind: 'formula',
      name: 'Competitive output rule (the seed)',
      latex: 'P = MC',
      note: 'produce where price equals marginal cost on the rising arm; the full supply curve is Chapter 5\'s business.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'At Q = 0 the firm still records a total cost of ₹500. That ₹500 is its…',
          options: [
            'total variable cost',
            'total fixed cost',
            'average fixed cost',
            'sunk cost, by definition',
          ],
          answer: 1,
          explain: 'TVC is zero at zero output, so TC = TFC = ₹500. AFC is not defined at Q = 0 — there is nothing to divide by. And fixed is not automatically sunk.',
        },
        {
          q: 'The third worker has MPL = 15, the table\'s maximum. With w = ₹100, the MC of that worker\'s units is…',
          options: ['₹15.0', '₹6.7', '₹150.0', '₹0.67'],
          answer: 1,
          explain: 'MC = w/MPL = 100/15 = ₹6.7, exactly where the MC column bottoms. ₹15.0 multiplies where it should divide; ₹150.0 lets fixed cost into MC; ₹0.67 divides twice.',
        },
        {
          q: 'MC passes through the minimum of ATC because…',
          options: [
            'while MC is below ATC each unit drags the average down, and once above, it pushes it up',
            'AFC falls continuously as Q grows',
            'MC equals AVC at every output',
            'MC is constant in the short run',
          ],
          answer: 0,
          explain: 'The average follows its marginal. The fall of AFC explains why ATC sits above AVC, not the crossing; MC equals AVC only at its minimum; and MC swings from ₹6.7 to ₹50.0 — hardly constant.',
        },
        {
          q: 'For the worked firm, which statement about AFC is true?',
          options: [
            'It falls from ₹50.0 at Q = 10 to ₹6.9 at Q = 72, never reaching zero',
            'It falls to exactly zero once Q passes 72',
            'It rises whenever MPL falls',
            'It equals ATC − MC',
          ],
          answer: 0,
          explain: 'AFC = TFC/Q with TFC = ₹500: dividing a constant by growing output shrinks it forever, never to zero. Falling MPL raises MC and AVC, not AFC; the identity is ATC − AVC = AFC.',
        },
        {
          q: 'A fixed cost differs from a sunk cost because fixed costs…',
          options: [
            'are avoidable if the firm exits in the long run, while sunk costs can never be recovered',
            'vary with output while sunk costs do not',
            'are always larger than sunk costs',
            'enter marginal cost while sunk costs do not',
          ],
          answer: 0,
          explain: 'Both are independent of output in the short run — why neither enters MC, so the last option fails twice. Size is irrelevant. The difference is the horizon: fixed costs end with exit; sunk costs never.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A workshop has TFC = ₹800 and TVC of ₹300, ₹500, ₹900 at Q = 10, 20, 30. Find TC at each output; AFC, AVC and ATC at Q = 20; and MC over each interval.',
              solution: [
                'Split the totals: TC = 800 + TVC gives ₹1,100, ₹1,300, ₹1,700.',
                'Take averages at Q = 20: AFC = 800/20 = ₹40 and AVC = 500/20 = ₹25.',
                'Add: ATC = 40 + 25 = ₹65, matching TC/Q = 1300/20.',
                'Now, MC: from 10 to 20 it is 200/10 = ₹20; from 20 to 30, 400/10 = ₹40.',
              ],
              answer: 'TC = ₹1,100, ₹1,300, ₹1,700; at Q = 20, AFC = ₹40, AVC = ₹25, ATC = ₹65; MC = ₹20, then ₹40.',
            },
            {
              q: 'A firm pays w = ₹200 per worker. The fifth worker has MPL = 8 and APL = 6. Find the MC of that worker\'s units and the AVC at a crew of five.',
              solution: [
                'Take MC = w/MPL = 200/8 = ₹25 per unit.',
                'Now, AVC = w/APL = 200/6 ≈ ₹33.3 per unit.',
                'Check the relation: since MPL (8) exceeds APL (6), MC (₹25) sits below AVC (₹33.3), so the average is still falling at five workers.',
              ],
              answer: 'MC = ₹25 and AVC ≈ ₹33.3, with MC below AVC.',
            },
            {
              q: 'Classify each cost as fixed, variable or sunk: (i) factory rent of ₹60,000 a month under a running lease; (ii) ₹20,000 already paid for a mould no other firm can use; (iii) flour bought batch by batch; (iv) a manager\'s salary of ₹50,000 a month under a two-month notice clause.',
              solution: [
                'Rent ignores output today but stops on exit: fixed, not sunk.',
                'The mould money is spent with no resale or other use: sunk — it must touch no decision.',
                'Flour rises with batches: variable.',
                'Now, the salary is fixed for the notice period, avoidable after it: fixed, not sunk.',
              ],
              answer: '(i) fixed; (ii) sunk; (iii) variable; (iv) fixed for now, avoidable after notice.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A second firm pays w = ₹50 per worker and has TFC = ₹200. Its five workers have MPL = 9, 15, 12, 12, 6, so Q = 9, 24, 36, 48, 54. Build AVC, ATC and MC, and verify that MC meets both minimums exactly.',
              solution: [
                'Split the wage bill: TVC = 50L gives ₹50, 100, 150, 200, 250, so TC = ₹250, 300, 350, 400, 450.',
                'Take AVC = 50L/Q: ₹5.6, 4.2, 4.2, 4.2, 4.6 — minimum ₹4.2 over Q = 24 to 48.',
                'Now, ATC = TC/Q: ₹27.8, 12.5, 9.7, 8.3, 8.3 — minimum ₹8.3 at Q = 48 and 54.',
                'Take MC = 50/MPL: ₹5.6, 3.3, 4.2, 4.2, 8.3 — the fourth worker\'s MC equals minimum AVC, the fifth equals minimum ATC.',
                'Hence both crossings land to the rupee, as the average–marginal rule promises.',
              ],
              answer: 'Minimum AVC = ₹4.2 with MC = ₹4.2 there; minimum ATC = ₹8.3 with MC = ₹8.3 there.',
            },
            {
              q: 'From the worked table, list where MC lies below ATC, where it equals ATC, and where it exceeds ATC — and confirm ATC falls, flattens and rises on exactly those stretches.',
              solution: [
                'Compare row by row: at Q = 10, 24, 39, 52, 60 the MC entries 10.0, 7.1, 6.7, 7.7, 12.5 all lie below ATC = 60.0, 29.2, 20.5, 17.3, 16.7 — and ATC falls on exactly those rows.',
                'Check the middle: at Q = 66, MC = ATC = 16.7, flat at the minimum.',
                'Now the tail: at Q = 70 and 72, MC = 25.0 and 50.0 exceed ATC = 17.1 and 18.1, and ATC rises.',
                'Hence the average follows its marginal in every row.',
              ],
              answer: 'MC < ATC for Q = 10 to 60 (ATC falling); MC = ATC = ₹16.7 at Q = 66 (the minimum); MC > ATC beyond (ATC rising).',
            },
            {
              q: 'A price-taking firm faces the worked table\'s costs. (i) At P = ₹25, find output and profit. (ii) At P = ₹16.7 — exactly 100/6 — find output and profit. (iii) What threat does ₹7.7 pose?',
              solution: [
                'Take the rule: produce while P exceeds MC; stop where they meet on the rising arm — the figure shows both price lines.',
                'So at P = ₹25 the firm hires through the seventh worker: Q = 70, revenue 25 × 70 = ₹1,750 against TC = ₹1,200, profit ₹550.',
                'Now at P = 100/6 = minimum ATC: Q = 60 to 66. At Q = 60, revenue = (100/6) × 60 = ₹1,000 = TC — profit 0, the break-even price.',
                'Check ₹7.7 = minimum AVC: at Q = 52, revenue = (100/13) × 52 = ₹400 = TVC, so the firm loses exactly TFC whether it produces or shuts — the shutdown threshold of Chapter 5.',
              ],
              answer: 'P = ₹25: Q = 70, profit ₹550; P = ₹16.7: Q = 60–66, profit zero; ₹7.7 is the shutdown threshold.',
              figures: [
                {
                  caption: 'Each price line crosses the rising arm of MC: P = ₹25 selects Q = 70; P = ₹16.7, the minimum of ATC, selects Q = 60–66 with zero profit — the break-even price.',
                  svg: '<svg viewBox="0 0 580 312" width="100%" role="img" aria-label="Two price lines crossing the rising arm of the marginal cost curve" font-family="system-ui, sans-serif"><g stroke="#5eead4" stroke-width="1.2" opacity="0.35"><line x1="56" y1="52" x2="536" y2="52"/><line x1="56" y1="92" x2="536" y2="92"/><line x1="56" y1="132" x2="536" y2="132"/><line x1="56" y1="172" x2="536" y2="172"/><line x1="56" y1="212" x2="536" y2="212"/><line x1="176" y1="36" x2="176" y2="252"/><line x1="296" y1="36" x2="296" y2="252"/><line x1="416" y1="36" x2="416" y2="252"/></g><line x1="56" y1="252" x2="540" y2="252" stroke="#166534" stroke-width="2.2"/><line x1="56" y1="252" x2="56" y2="36" stroke="#166534" stroke-width="2.2"/><g font-size="11" fill="#1c1917" text-anchor="end"><text x="48" y="256">0</text><text x="48" y="216">10</text><text x="48" y="176">20</text><text x="48" y="136">30</text><text x="48" y="96">40</text><text x="48" y="56">50</text></g><g font-size="11" fill="#1c1917" text-anchor="middle"><text x="56" y="270">0</text><text x="176" y="270">20</text><text x="296" y="270">40</text><text x="416" y="270">60</text></g><text x="56" y="26" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">₹ per unit</text><text x="298" y="296" font-size="12.5" font-weight="600" fill="#166534" text-anchor="middle">Output Q (units)</text><line x1="56" y1="152" x2="504" y2="152" stroke="#0f766e" stroke-width="2.4"/><rect x="352" y="131" width="74" height="18" fill="#ffffff"/><text x="420" y="144" font-size="12" font-weight="700" fill="#0f766e" text-anchor="end">P = ₹25</text><line x1="56" y1="185.2" x2="504" y2="185.2" stroke="#16a34a" stroke-width="2.4"/><rect x="213" y="164" width="141" height="18" fill="#ffffff"/><text x="350" y="177" font-size="12" font-weight="700" fill="#16a34a" text-anchor="end">P = ₹16.7 (min ATC)</text><polyline points="86,212 158,223.6 245,225.2 329,221.2 392,202 434,185.2 464,152 482,52" fill="none" stroke="#dc2626" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><g stroke="#166534" stroke-width="1.5" stroke-dasharray="5 4"><line x1="434" y1="185.2" x2="434" y2="252"/><line x1="464" y1="152" x2="464" y2="252"/></g><circle cx="434" cy="185.2" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/><circle cx="464" cy="152" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.8"/><text x="434" y="288" font-size="11.5" font-weight="600" fill="#166534" text-anchor="middle">Q = 60–66</text><text x="478" y="288" font-size="11.5" font-weight="600" fill="#166534" text-anchor="start">Q = 70</text><text x="490" y="64" font-size="12.5" font-weight="700" fill="#dc2626">MC</text></svg>',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'micro-the-envelope-honesty',
  number: '4.4',
  title: 'The Envelope Honesty',
  concepts: [
    'long-run average cost',
    'envelope of short-run ATC curves',
    'switch output between plants',
    'tangency and kink on the LRAC',
    'economies of scale',
    'minimum efficient scale',
    'diseconomies of scale',
  ],
  objectives: [
    'Verify the minimum of a quadratic ATC with the vertex formula and by completing the square.',
    'Build the LRAC as the row-by-row minimum of a table of short-run ATCs and locate the switch outputs exactly.',
    'Distinguish a tangency from a kink on the envelope by equating slopes.',
    'Classify the LRAC into economies, minimum efficient scale and diseconomies zones, with Indian examples.',
  ],
  prerequisites: ['micro-the-seven-cost-curves', 'micro-isoquants-and-scale'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 4.3 drew the seven cost curves of one plant: with capital frozen, the firm rode its average total cost down to a minimum and up again. This lesson removes the freeze. When every input — machines, floor space, the kiln line itself — can be re-chosen, the firm faces a planning question: for each output it might ever want, which plant should produce it, and what does that cost per unit? The answer is one curve, the long-run average cost, and this lesson builds it the honest way: by arithmetic, not by eyeball.',
    },
    { kind: 'heading', text: 'The Long-Run Problem Stated' },
    {
      kind: 'para',
      text: 'In the short run the plant is a fact of life: lesson 4.3 held capital fixed, so the firm could only slide along the ATC curve it already owned. In the long run the plant is a decision. A firm expecting a large market builds a large plant; a firm serving a niche builds a small one. Between the two horizons stands the planner\'s question: for each output, which plant is cheapest, and what per-unit cost does it deliver?',
    },
    {
      kind: 'para',
      text: 'The long-run average cost (LRAC) answers it. At each output $Q$, let the firm consult the whole menu of plant designs and pick the cheapest for that $Q$; the per-unit cost of that plant is $LRAC(Q)$. Two properties follow at once. The LRAC never lies above any short-run ATC, because the firm may keep any plant it likes; and the LRAC is the lower envelope of the ATC family — the curve hugging the family from below, touching each member exactly where that member is the best choice.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Long-Run Average Cost',
      text: 'A firm\'s long-run average cost at output $Q$ is said to be the lowest average total cost at which $Q$ can be produced when every input, including plant size, is variable. Thus, $LRAC(Q) = \\min\\{ATC_A(Q),\\ ATC_B(Q),\\ ATC_C(Q)\\}$ over the available plants, and the LRAC curve is the lower envelope of the short-run ATC curves.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Long run', def: 'The horizon over which every input, plant size included, can be varied; the horizon of plant choice.' },
        { term: 'Plant size', def: 'The scale of the fixed input — machines, floor space, kiln line — chosen in the long run, frozen in the short run.' },
        { term: 'Long-run average cost (LRAC)', def: 'The lowest average total cost of an output when every input is adjustable; the lower envelope of the short-run ATC curves.' },
        { term: 'Envelope', def: 'The curve hugging a family of curves from below; for costs, the LRAC, touching each ATC where that plant is best.' },
        { term: 'Dominated plant', def: 'A plant whose ATC lies above a rival\'s at every output; it never touches the LRAC and is never built.' },
      ],
    },
    {
      kind: 'para',
      text: 'Throughout, the menu holds exactly three designs, A, B and C, each with its ATC a quadratic in daily output $Q$, cost in rupees per unit. Three plants are few, but they display every honest feature of the envelope — including one that surprises most readers.',
    },
    { kind: 'heading', text: 'Three Plants, Verified and Tabulated' },
    {
      kind: 'para',
      text: 'Trust no claimed minimum. Each ATC is an upward-opening quadratic, so each has exactly one minimum, located by the vertex formula: for $ATC = aQ^2 - bQ + c$ with $a > 0$, the minimum sits at $Q^{*} = b/(2a)$. The derivation below completes the square instead, because the completed form writes each curve as its floor plus a non-negative term — the exact shape the envelope exploits.',
    },
    {
      kind: 'para',
      text: 'Why bother, when the vertex formula already answers? Because two different plants can bottom out at the same value at nearby outputs, and only the completed squares show, term by term, which floor is on offer at which output. Watch in particular what happens at $Q = 3$, where two of our plants sit at their minima simultaneously.',
    },
    {
      kind: 'derivation',
      title: 'The Three Plant Minima',
      statement: 'Each plant ATC is an upward quadratic; completing the square exhibits each minimum.',
      steps: [
        {
          label: 'Plant A',
          formula: 'ATC_A = Q^2 - 6Q + 12 = (Q - 3)^2 + 3',
          explanation: 'The square is zero at $Q = 3$ and never negative, so the floor is 3.',
        },
        {
          label: 'Plant B',
          formula: 'ATC_B = 0.25Q^2 - 2Q + 6 = 0.25(Q - 4)^2 + 2',
          explanation: 'The floor is 2, reached at $Q = 4$.',
        },
        {
          label: 'Plant C',
          formula: 'ATC_C = \\tfrac{1}{9}Q^2 - \\tfrac{2}{3}Q + 3 = \\tfrac{1}{9}(Q - 3)^2 + 2',
          explanation: 'Check the constant: the square expands with $+1$, and $1 + 2 = 3$. Floor 2 at $Q = 3$.',
        },
        {
          label: 'Read off the floors',
          formula: 'A: (3,\\ 3) \\qquad B: (4,\\ 2) \\qquad C: (3,\\ 2)',
          explanation: 'Each vertex is that plant\'s cheapest point.',
        },
      ],
      result: 'Plant A has minimum 3 at $Q = 3$; plant B minimum 2 at $Q = 4$; plant C minimum 2 at $Q = 3$ — two plants sharing a floor value at nearby outputs.',
    },
    {
      kind: 'formula',
      name: 'Vertex of a quadratic ATC',
      latex: 'Q^{*} = \\frac{b}{2a}, \\qquad ATC_{\\min} = c - \\frac{b^2}{4a}',
      note: 'For $ATC = aQ^2 - bQ + c$ with $a > 0$; verify any claimed plant minimum with it before trusting it.',
    },
    {
      kind: 'para',
      text: 'So the floors are: A at 3 (at $Q = 3$), B at 2 (at $Q = 4$), C at 2 (at $Q = 3$). If the long-run curve simply joined the minima, it would have to pass through $(3, 3)$ and $(3, 2)$ at the same output — not even a curve. The envelope does something quieter and truer, as the next example tabulates.',
    },
    {
      kind: 'example',
      title: 'Tabulate the three ATCs at Q = 1 to 9 and read off the LRAC',
      steps: [
        'Setup: evaluate all three quadratics at each integer output; the LRAC is the smallest entry of each row.',
        'Take $Q = 1$: $ATC_A = 7$, $ATC_B = 4.25$ and $ATC_C = 22/9 \\approx 2.44$, so the LRAC is 2.44 on plant C.',
        'Take $Q = 5$: $7$, $2.25$ and $22/9 \\approx 2.44$; plant B wins with 2.25.',
        'Take $Q = 8$: $28$, $6$ and $43/9 \\approx 4.78$; plant C wins again.',
        'Fill the remaining rows the same way; at $Q = 6$ plants B and C tie at 3, the grid footprint of a switch output.',
        'Hence the LRAC column falls to the floor 2, pauses, and climbs.',
      ],
      answer: 'The LRAC is the row minimum: C at Q = 1, 2, 3; B at 4, 5; a B–C tie at 6; C at 7, 8, 9; plant A never appears.',
    },
    {
      kind: 'table',
      caption: 'The three plant ATCs and the row-minimum LRAC, in rupees per unit, for daily outputs 1 to 9. The last column names the winning plant; the Q = 6 row shows the tie that marks a switch.',
      head: ['Q', 'ATC_A', 'ATC_B', 'ATC_C', 'LRAC (best plant)'],
      rows: [
        ['1', '7', '4.25', '2.44', '2.44 (C)'],
        ['2', '4', '3', '2.11', '2.11 (C)'],
        ['3', '3', '2.25', '2', '2 (C)'],
        ['4', '4', '2', '2.11', '2 (B)'],
        ['5', '7', '2.25', '2.44', '2.25 (B)'],
        ['6', '12', '3', '3', '3 (B and C tie)'],
        ['7', '19', '4.25', '3.78', '3.78 (C)'],
        ['8', '28', '6', '4.78', '4.78 (C)'],
        ['9', '39', '8.25', '6', '6 (C)'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the LRAC column: 2.44, 2.11, 2, 2, 2.25, 3, 3.78, 4.78, 6. It falls to the floor 2 by $Q = 3$, rests at $Q = 4$, then climbs. C is best at low outputs, B in the middle band, C again at high ones — and plant A never appears: at every output some rival undercuts it. Note the oddity at $Q = 3$: plant A sits at its own minimum, yet the envelope takes C\'s 2. Being at your best is not being the best.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Do Not Eyeball the Winner',
      text: 'Nothing in a curve\'s shape announces where it wins. Plant A is a respectable U, yet it is dominated everywhere. Evaluate the whole row — or solve the crossing equations — before declaring which plant to build.',
    },
    {
      kind: 'para',
      text: 'Where does the best plant switch? The table gives the grid reading: C at 3, B at 4, a tie at 6. The exact switch outputs come from equating curves — and one of them lands between 3 and 4, off the integer grid. First honesty lesson: a table locates a switch only to the nearest grid points; algebra locates it exactly.',
    },
    {
      kind: 'derivation',
      title: 'The Switch Outputs Between Plants B and C',
      statement: 'The best plant changes hands exactly where the two ATC curves cross, so equate and solve.',
      steps: [
        {
          label: 'Equate the rivals',
          formula: '0.25Q^2 - 2Q + 6 = \\tfrac{1}{9}Q^2 - \\tfrac{2}{3}Q + 3',
          explanation: 'At a crossing output neither plant is strictly cheaper.',
        },
        {
          label: 'Clear fractions',
          formula: '9Q^2 - 72Q + 216 = 4Q^2 - 24Q + 108',
          explanation: 'Multiply every term by 36.',
        },
        {
          label: 'Collect and solve',
          formula: '5Q^2 - 48Q + 108 = 0 \\quad \\Rightarrow \\quad Q = \\frac{48 \\pm 12}{10}',
          explanation: 'The discriminant is $2304 - 2160 = 144$, a perfect square, so the roots are rational.',
        },
        {
          label: 'State the outputs',
          formula: 'Q = \\tfrac{18}{5} = 3.6 \\quad \\text{or} \\quad Q = 6',
          explanation: 'The two ATCs agree at 2.04 on the first root and at 3 on the second.',
        },
      ],
      result: 'The switch outputs are $Q = 18/5 = 3.6$ and $Q = 6$: plant C below 3.6, plant B strictly between, plant C again above 6.',
    },
    {
      kind: 'derivation',
      title: 'Why Plant A Never Wins',
      statement: 'A crossing of A and B would mark a switch between them; we show that no such crossing exists.',
      steps: [
        {
          label: 'Equate A and B',
          formula: 'Q^2 - 6Q + 12 = 0.25Q^2 - 2Q + 6 \\quad \\Rightarrow \\quad 3Q^2 - 16Q + 24 = 0',
          explanation: 'Rearrange and multiply by four.',
        },
        {
          label: 'Test the discriminant',
          formula: '\\Delta = 256 - 288 = -32 < 0',
          explanation: 'No real roots, so the two curves never cross.',
        },
        {
          label: 'Fix the sign',
          formula: 'ATC_A - ATC_B = 0.75Q^2 - 4Q + 6 \\ge 2/3',
          explanation: 'The difference is an upward parabola, least ($2/3$) at $Q = 8/3$: A sits above B everywhere.',
        },
        {
          label: 'Repeat against C',
          formula: '8Q^2 - 48Q + 81 = 0, \\quad \\Delta = -288 < 0',
          explanation: 'A never crosses C either — a dominated plant.',
        },
      ],
      result: 'Plant A lies above plant B (by at least $2/3$) and above plant C at every output, so the envelope never touches it.',
    },
    {
      kind: 'formula',
      name: 'Switch output between two plants',
      latex: 'ATC_i(Q_s) = ATC_j(Q_s)',
      note: 'Solve this quadratic for the outputs where the best plant changes hands; a tie row in a table is its grid footprint.',
    },
    {
      kind: 'para',
      text: 'So the envelope runs in three stretches: plant C up to $Q = 3.6$, plant B from 3.6 to 6, plant C beyond 6 — one curve serving both wings. The switch at 6 appears in the table as the tie row; the switch at 3.6 hides between the rows for 3 and 4, which is why it had to be computed, not read off.',
    },
    { kind: 'heading', text: 'Reading the Envelope Honestly' },
    {
      kind: 'para',
      text: 'The classic picture: a family of U-curves, one smooth curve wrapped around their underside. The wrap — the LRAC — touches each short-run curve exactly where that plant is best, and the touch need not be, and usually is not, that curve\'s own minimum. Our touch sets: plant C at $Q = 1, 2, 3, 7, 8, 9$; plant B at 4 and 5, sharing a tie at 6; plant A never. Only two of the three plant minima lie on the envelope — B\'s at $(4, 2)$ and C\'s at $(3, 2)$; A\'s floats above it.',
    },
    {
      kind: 'para',
      text: 'The temptation is to draw the long-run curve through the short-run minima. It looks tidy, and it fails twice here: it would force the curve up to A\'s minimum at $(3, 3)$ when plant C delivers that very output for 2, and it would miss that the envelope rides plant C at $Q = 1$ and at $Q = 9$, far from C\'s minimum. Cheapest-at-Q is a row-by-row fact, not a minimum-point ritual.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Viner, Wong and the Envelope',
      text: 'In his 1931 cost-curve article, Jacob Viner instructed his draftsman, Wong, to draw the long-run envelope through the minimum points of the short-run curves and tangent to them as well. Wong replied that both could not be done, and drew the figure as instructed; it was published with the error. In a note added when the article was later reprinted, Viner conceded that his draftsman had been right: the envelope is tangent to the family and does not pass through the minima.',
    },
    {
      kind: 'para',
      text: 'Tangency, then. Between switch outputs the envelope coincides with the best plant\'s curve over a whole interval, so the two share value and slope at every point of that stretch — tangency as local agreement, not single-point contact. At a switch output the incoming and outgoing curves cross, their slopes generally differ, and the envelope corners: a kink, not a tangency.',
    },
    {
      kind: 'example',
      title: 'Where does the envelope touch, and is a touch a tangency?',
      steps: [
        'List the touches from the table: the LRAC equals $ATC_C$ at $Q = 1, 2, 3, 7, 8, 9$ and $ATC_B$ at $Q = 4, 5$ (tie at 6); plant A is never touched.',
        'Test the touch at $Q = 4$: $ATC_B(4) = 2$ with slope $0.5(4) - 2 = 0$.',
        'Since B is best on the whole interval (3.6, 6), the envelope coincides with $ATC_B$ there and shares slope 0 at $Q = 4$: a tangency.',
        'Test the switch at $Q = 6$: the rival slopes are $ATC_B\'(6) = 1$ and $ATC_C\'(6) = 2/3$.',
        'The slopes disagree, so the envelope turns a corner: a kink.',
        'Hence touches are tangencies by coincidence on a stretch, and switch outputs are kinks; one tangent point per plant is the continuum picture.',
      ],
      answer: 'Tangency at (4, 2), where both slopes are 0; kink at Q = 6, where the slopes are 1 and 2/3.',
    },
    {
      kind: 'para',
      text: 'The figure below assembles everything: three U-curves, the thick red envelope riding C, then B, then C, touch points marked with their coordinates, both switch outputs flagged. Find the hollow marker at $(3, 3)$: plant A\'s minimum, floating a rupee above the envelope — the geometric signature of a dominated plant.',
    },
    {
      kind: 'figure',
      caption: 'The envelope, honestly drawn: three short-run ATC curves and their lower envelope (thick red). The envelope touches plant C at Q = 1, 2, 3 and again at 7, 8, 9, and plant B at Q = 4 and 5; the diamonds at Q = 3.6 and Q = 6 are switch outputs, where the envelope is kinked, not tangent. Plant A (dashed) lies above B at every output, so its minimum (3, 3) — hollow marker — floats a rupee above the envelope. Notice the floor: the envelope reads 2 at both Q = 3 and Q = 4, with a 0.04 scallop at the switch between them.',
      svg: '<svg viewBox="0 0 900 500" style="width:100%;height:auto" role="img" aria-label="Three short-run ATC curves labelled A, B and C, with the LRAC as a thick red piecewise lower envelope; touch points, switch outputs and plant A\'s dominated minimum are marked"><g font-family="sans-serif"><line x1="80" y1="122" x2="878" y2="122" stroke="#5eead4" stroke-width="1.2"/><line x1="80" y1="199" x2="878" y2="199" stroke="#5eead4" stroke-width="1.2"/><line x1="80" y1="276" x2="878" y2="276" stroke="#5eead4" stroke-width="1.2"/><line x1="80" y1="353" x2="878" y2="353" stroke="#5eead4" stroke-width="1.2"/><line x1="80" y1="45" x2="80" y2="430" stroke="#1c1917" stroke-width="1.8"/><line x1="80" y1="430" x2="878" y2="430" stroke="#1c1917" stroke-width="1.8"/><line x1="80" y1="430" x2="80" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="164" y1="430" x2="164" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="248" y1="430" x2="248" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="332" y1="430" x2="332" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="416" y1="430" x2="416" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="500" y1="430" x2="500" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="584" y1="430" x2="584" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="668" y1="430" x2="668" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="752" y1="430" x2="752" y2="436" stroke="#1c1917" stroke-width="1.2"/><line x1="836" y1="430" x2="836" y2="436" stroke="#1c1917" stroke-width="1.2"/><text x="80" y="448" text-anchor="middle" font-size="11.5" fill="#166534">0</text><text x="164" y="448" text-anchor="middle" font-size="11.5" fill="#166534">1</text><text x="248" y="448" text-anchor="middle" font-size="11.5" fill="#166534">2</text><text x="332" y="448" text-anchor="middle" font-size="11.5" fill="#166534">3</text><text x="416" y="448" text-anchor="middle" font-size="11.5" fill="#166534">4</text><text x="500" y="448" text-anchor="middle" font-size="11.5" fill="#166534">5</text><text x="584" y="448" text-anchor="middle" font-size="11.5" fill="#166534">6</text><text x="668" y="448" text-anchor="middle" font-size="11.5" fill="#166534">7</text><text x="752" y="448" text-anchor="middle" font-size="11.5" fill="#166534">8</text><text x="836" y="448" text-anchor="middle" font-size="11.5" fill="#166534">9</text><text x="72" y="434" text-anchor="end" font-size="11.5" fill="#166534">0</text><text x="72" y="357" text-anchor="end" font-size="11.5" fill="#166534">2</text><text x="72" y="280" text-anchor="end" font-size="11.5" fill="#166534">4</text><text x="72" y="203" text-anchor="end" font-size="11.5" fill="#166534">6</text><text x="72" y="126" text-anchor="end" font-size="11.5" fill="#166534">8</text><text x="72" y="49" text-anchor="end" font-size="11.5" fill="#166534">10</text><text x="80" y="30" font-size="12" fill="#166534">ATC, LRAC (₹ per unit)</text><text x="479" y="472" text-anchor="middle" font-size="12" fill="#166534">Q (units per day)</text><polyline fill="none" stroke="#65a30d" stroke-width="2.4" stroke-dasharray="7 5" points="109.4,45 122,73.8 164,160.5 206,227.9 248,276 290,304.9 332,314.5 374,304.9 416,276 458,227.9 500,160.5 542,73.8 554.3,45"/><polyline fill="none" stroke="#d97706" stroke-width="2.4" points="80,199 122,235.1 164,266.4 206,292.9 248,314.5 290,331.4 332,343.4 374,350.6 382.4,351.5 416,353 458,350.6 500,343.4 542,331.4 584,314.5 626,292.9 668,266.4 710,235.1 752,199 794,158.1 836,112.4 878,61.8"/><polyline fill="none" stroke="#0f766e" stroke-width="2.4" points="80,314.5 122,326.3 164,335.9 206,343.4 248,348.7 290,351.9 332,353 374,351.9 382.4,351.5 416,348.7 458,343.4 500,335.9 542,326.3 584,314.5 626,300.6 668,284.6 710,266.4 752,246 794,223.6 836,199 878,172.3"/><polyline fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round" points="80,314.5 122,326.3 164,335.9 206,343.4 248,348.7 290,351.9 332,353 374,351.9 382.4,351.5"/><polyline fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round" points="382.4,351.5 416,353 458,350.6 500,343.4 542,331.4 584,314.5"/><polyline fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round" points="584,314.5 626,300.6 668,284.6 710,266.4 752,246 794,223.6 836,199 878,172.3"/><circle cx="332" cy="353" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="416" cy="353" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="752" cy="246" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><path d="M 382.4 345.7 L 388.2 351.5 L 382.4 357.3 L 376.6 351.5 Z" fill="#ea580c" stroke="#ffffff" stroke-width="1.2"/><path d="M 584 308.7 L 589.8 314.5 L 584 320.3 L 578.2 314.5 Z" fill="#ea580c" stroke="#ffffff" stroke-width="1.2"/><circle cx="332" cy="314.5" r="5" fill="#ffffff" stroke="#65a30d" stroke-width="2"/><text x="247" y="377" font-size="11.5" fill="#166534">touch (3, 2) on C</text><text x="438" y="377" font-size="11.5" fill="#166534">touch (4, 2) on B</text><text x="562" y="377" font-size="11.5" font-weight="bold" fill="#dc2626">LRAC = lower envelope</text><text x="382" y="335" text-anchor="middle" font-size="11.5" fill="#ea580c">switch at Q = 3.6</text><text x="600" y="335" font-size="11.5" fill="#ea580c">switch at Q = 6 — tie at ATC 3</text><text x="768" y="260" font-size="11.5" fill="#166534">touch (8, 4.78)</text><text x="410" y="300" font-size="11.5" fill="#65a30d">A\'s minimum (3, 3)</text><text x="410" y="315" font-size="11.5" fill="#65a30d">never on the LRAC</text><line x1="596" y1="327" x2="588" y2="320" stroke="#ea580c" stroke-width="1.3"/><rect x="250" y="48" width="180" height="80" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><line x1="260" y1="66" x2="288" y2="66" stroke="#65a30d" stroke-width="2.4" stroke-dasharray="7 5"/><text x="296" y="70" font-size="11.5" fill="#166534">plant A (never best)</text><line x1="260" y1="84" x2="288" y2="84" stroke="#d97706" stroke-width="2.4"/><text x="296" y="88" font-size="11.5" fill="#166534">plant B</text><line x1="260" y1="102" x2="288" y2="102" stroke="#0f766e" stroke-width="2.4"/><text x="296" y="106" font-size="11.5" fill="#166534">plant C</text><line x1="260" y1="120" x2="288" y2="120" stroke="#dc2626" stroke-width="4"/><text x="296" y="124" font-size="11.5" fill="#166534">LRAC — envelope</text></g></svg>',
    },
    {
      kind: 'para',
      text: 'One more honesty detail. Between $Q = 3$ and $Q = 4$ the envelope lifts from 2 to 2.04 at the switch output 3.6 and sinks back — a scallop of two per cent, born of the lumpiness of a three-plant menu. A finer menu shaves it; with a continuum of plant sizes it vanishes, leaving the smooth textbook U, each kink softened into a tangent point. The wiggle is not a drawing error; it is the honest finite-menu picture.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Envelope Beats Join-the-Minima',
      text: 'The envelope answers a question — what is the cheapest way to produce each output? Joining the minima answers none. When the two disagree, arithmetic decides: the envelope is a row minimum, and a row minimum never exceeds any single entry.',
    },
    {
      kind: 'formula',
      name: 'The envelope reading of the LRAC',
      latex: 'LRAC(Q) = \\min_i ATC_i(Q)',
      note: 'Row minimum over the plant menu; touches are coincidences on stretches, switches are crossings, dominated plants never touch.',
    },
    { kind: 'heading', text: 'Economies and Diseconomies of Scale' },
    {
      kind: 'para',
      text: 'Now the envelope\'s slope classifies. Where the LRAC falls as output rises, the technology exhibits economies of scale; where it is flat at its floor, the firm has reached its minimum efficient scale; where it rises, diseconomies of scale have set in. On our numbers: economies up to $Q = 3$, a floor zone from 3 to 4 at value 2, and diseconomies beyond 4.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Economies and Diseconomies of Scale',
      text: 'The technology is said to exhibit economies of scale at an output if the LRAC is falling there, and diseconomies of scale if it is rising there. Thus, economies where $LRAC\'(Q) < 0$; diseconomies where $LRAC\'(Q) > 0$; and neither at the floor, where $LRAC\'(Q) = 0$.',
    },
    {
      kind: 'para',
      text: 'For example, consider why per-unit cost should fall with scale at all.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Specialisation: a bigger plant divides work into narrower, better-practised tasks — a rolling-mill crew, a quality lab, a maintenance roster.',
        'Indivisibilities: a blast furnace or a cement kiln line comes in one piece; you cannot install half of one, so growth spreads its cost.',
        'Set-up spreading: design, engineering and trial runs burden the first units; the more units, the thinner the burden per unit.',
      ],
    },
    {
      kind: 'para',
      text: 'Diseconomies have one dominant source: the cost of running the firm itself. Output grows, supervision accretes in layers, information climbs ladders and arrives late, coordination fails at the seams, monitoring gets dear. The technology is not failing — the plant has outgrown its management. Hence diseconomies arrive early and hard wherever the essence of the work is direct supervision.',
    },
    {
      kind: 'para',
      text: 'The Indian register fills the map. Integrated steel — the Bhilai and Jamshedpur works — cement kiln lines and petrochemical crackers live deep in the economies zone, their LRACs falling over vast ranges. A two-wheeler assembly line reaches its floor at moderate scale and stays there. Restaurant kitchens, tailoring shops and single-teacher coaching batches meet diseconomies almost at once — which is why restaurant chains replicate a small, standardised kitchen many times over rather than grow one kitchen into a factory. Replication is the long run choosing plant size, again and again.',
    },
    {
      kind: 'para',
      text: 'The figure below maps the three zones and parks an example in each. It reads the envelope\'s slope only — no short-run curve appears, because scale classes are long-run statements. The planning rule it encodes: grow while the floor still falls, settle on the floor, and never grow past it for scale\'s own sake.',
    },
    {
      kind: 'figure',
      caption: 'The scale map: the LRAC\'s three zones, with an Indian example in each. Costs fall in the economies zone — integrated steel plants, cement kiln lines — where specialisation and indivisibilities dominate; they sit at the floor at the minimum efficient scale, reached by a two-wheeler assembly line at moderate output; they rise in the diseconomies zone — restaurant kitchens, tailoring shops — where management and coordination costs outpace output. The firm\'s plan: land on the floor and stay on it.',
      svg: '<svg viewBox="0 0 900 420" style="width:100%;height:auto" role="img" aria-label="A schematic LRAC divided into three zones: economies of scale, minimum efficient scale and diseconomies of scale, with an Indian example in each zone"><g font-family="sans-serif"><rect x="90" y="50" width="280" height="300" fill="#fef3c7"/><rect x="370" y="50" width="175" height="300" fill="#ffedd5"/><rect x="545" y="50" width="305" height="300" fill="#fef3c7"/><line x1="370" y1="50" x2="370" y2="350" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 5"/><line x1="545" y1="50" x2="545" y2="350" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 5"/><path d="M 110 88 C 180 200, 250 258, 340 268 C 380 271.5, 420 272, 470 272 L 530 272 C 600 272, 670 220, 730 160 C 770 122, 800 105, 835 92" fill="none" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/><line x1="90" y1="50" x2="90" y2="350" stroke="#1c1917" stroke-width="1.8"/><line x1="90" y1="350" x2="850" y2="350" stroke="#1c1917" stroke-width="1.8"/><text x="90" y="40" font-size="12" fill="#166534">cost per unit (₹)</text><text x="850" y="372" text-anchor="end" font-size="12" fill="#166534">Q (output rate)</text><text x="230" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">ECONOMIES OF SCALE</text><text x="457" y="66" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">MINIMUM</text><text x="457" y="82" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#166534">EFFICIENT SCALE</text><text x="697" y="76" text-anchor="middle" font-size="13" font-weight="bold" fill="#166534">DISECONOMIES OF SCALE</text><text x="230" y="98" text-anchor="middle" font-size="11.5" fill="#dc2626">LRAC falling</text><text x="457" y="98" text-anchor="middle" font-size="11.5" fill="#dc2626">LRAC at its floor</text><text x="697" y="98" text-anchor="middle" font-size="11.5" fill="#dc2626">LRAC rising</text><text x="130" y="210" font-size="13" font-weight="bold" fill="#dc2626">LRAC</text><text x="105" y="310" font-size="11.5" fill="#0f766e">integrated steel plants,</text><text x="105" y="327" font-size="11.5" fill="#0f766e">cement kiln lines</text><text x="382" y="310" font-size="11.5" fill="#0f766e">a two-wheeler assembly</text><text x="382" y="327" font-size="11.5" fill="#0f766e">line reaches the floor</text><text x="562" y="310" font-size="11.5" fill="#0f766e">restaurant kitchens and</text><text x="562" y="327" font-size="11.5" fill="#0f766e">tailoring shops</text></g></svg>',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Minimum Efficient Scale',
      text: 'The minimum efficient scale (MES) of a technology is said to be the smallest output at which its LRAC attains its minimum value. Thus, MES is the smallest $Q$ with $LRAC(Q) = \\min LRAC$ — here $Q = 3$, with the floor running flat to $Q = 4$.',
    },
    {
      kind: 'para',
      text: 'A footnote the floor deserves: between $Q = 3$ and $Q = 4$ the envelope touches 2 at both ends but lifts by four paise, to 2.04, at the switch between. A richer menu of plant sizes would shave that lift to nothing; the honest reading is a floor zone, not one magic output.',
    },
    {
      kind: 'formula',
      name: 'Minimum efficient scale',
      latex: 'MES = \\min\\{Q : LRAC(Q) = \\min LRAC\\}',
      note: 'The smallest output on the LRAC floor; entry and exit in chapter 5 are priced off this floor.',
    },
    { kind: 'heading', text: 'The Doorway to Chapter Five' },
    {
      kind: 'para',
      text: 'The LRAC is not the end of the cost story; it is the hinge of the supply story. In perfect competition a firm stays in an industry for the long run only if price covers its LRAC floor: a price above the floor invites entry, a price below it forces exit. Chapter 5 builds the long-run supply curve from exactly these entry and exit decisions, and the number anchoring them is the LRAC minimum — here, 2 rupees per unit.',
    },
    {
      kind: 'para',
      text: 'Carry three moves forward: verify every claimed minimum with the vertex formula; read the LRAC as a row minimum, never as a join-the-minima curve; and read touches as local coincidences, with kinks at the switches. Everything chapter 5 argues about entry, exit and long-run supply stands on this envelope.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Pointers',
      text: 'Envelope questions are settled by arithmetic, not sketching. Expect to solve a crossing exactly (a negative discriminant means one plant dominates another), to read a tie row as the footprint of a switch, and to face the trap option that the LRAC passes through every short-run minimum. Exam-style cautions, not past-paper claims.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Switch output', def: 'An output where two plants\' ATC curves cross and the best plant changes; found by solving $ATC_i = ATC_j$.' },
        { term: 'Tangency on the envelope', def: 'Agreement of value and slope between the LRAC and a plant\'s ATC on the stretch where that plant is best.' },
        { term: 'Kink', def: 'A corner on the LRAC at a switch output, where the incoming and outgoing ATC slopes differ.' },
        { term: 'Economies of scale', def: 'The zone where the LRAC falls as output rises; specialisation and indivisibilities spread over more units.' },
        { term: 'Diseconomies of scale', def: 'The zone where the LRAC rises; management and coordination costs grow faster than output.' },
        { term: 'Minimum efficient scale (MES)', def: 'The smallest output at which the LRAC attains its minimum value; the floor of the cost map.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'At any output Q, the long-run average cost LRAC(Q) is:',
          options: [
            'the ATC of the largest plant available',
            'the smallest of the short-run ATCs at that Q',
            'the average of the short-run ATCs at that Q',
            'the ATC of the plant whose minimum is nearest to Q',
          ],
          answer: 1,
          explain: 'The LRAC is the lower envelope: since the firm may re-pick its plant, it never pays more than the cheapest entry in the row. The largest plant is not always cheapest — plant A is never cheapest here; the average of the three exceeds the cheapest entry; and nearest-minimum fails because A\'s minimum sits at Q = 3, right where plant C wins the row.',
        },
        {
          q: 'From the lesson table, the LRAC at Q = 2 is:',
          options: ['3', '4', '2.44', '2.11'],
          answer: 3,
          explain: 'The Q = 2 row reads A = 4, B = 3, C = 19/9, and the envelope takes the smallest, about 2.11. The 3 is plant B\'s entry, the 4 is plant A\'s, and 2.44 is plant C\'s value at Q = 1 and Q = 5, not at Q = 2.',
        },
        {
          q: 'Equating $ATC_A$ and $ATC_B$ gives $3Q^2 - 16Q + 24 = 0$, whose discriminant is $-32$. The honest conclusion is:',
          options: [
            'Plant A is best below Q = 3',
            'The two curves never cross: A sits above B at every output',
            'The switch between A and B occurs at Q = 3.6',
            'Plant A\'s minimum lies on the LRAC',
          ],
          answer: 1,
          explain: 'A negative discriminant means no real crossing. The difference $ATC_A - ATC_B = 0.75Q^2 - 4Q + 6$ is always positive, least by 2/3 at Q = 8/3, so plant A is dominated. Q = 3.6 is the B–C switch, and A\'s minimum (3, 3) is strictly above the envelope value 2 at Q = 3.',
        },
        {
          q: 'At the switch output Q = 6, the slopes of $ATC_B$ and $ATC_C$ are:',
          options: [
            'both zero',
            '2/3 and 1 respectively',
            '1 and 2/3 respectively',
            'equal, since the LRAC is tangent to both',
          ],
          answer: 2,
          explain: '$ATC_B\'(Q) = 0.5Q - 2$ gives 1 at Q = 6, while $ATC_C\'(Q) = (2/9)Q - 2/3$ gives 2/3. Because the incoming and outgoing slopes differ, the envelope corners at Q = 6 — a kink, not a tangency. Tangency holds on the open stretch (3.6, 6), where the envelope rides plant B and shares its slope.',
        },
        {
          q: 'On the LRAC map of Indian industry:',
          options: [
            'integrated steel and cement kiln lines sit deep in the economies zone; restaurant kitchens and tailoring shops meet diseconomies almost at once',
            'all industries share roughly one minimum efficient scale',
            'a tailoring shop enjoys economies of scale over a vast range',
            'an integrated steel plant faces rising LRAC from the first tonne',
          ],
          answer: 0,
          explain: 'Steel and cement spread indivisible equipment and specialised teams over enormous outputs, so their LRACs fall for long ranges. Kitchens and tailoring shops are supervision-intensive, so management costs catch them early — which is why chains replicate small, standardised kitchens. The MES differs hugely across industries, and it is tiny for a tailor.',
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
              q: 'Show that $ATC_C = \\frac{1}{9}Q^2 - \\frac{2}{3}Q + 3$ is minimised at $Q = 3$ with minimum value 2, by completing the square.',
              solution: [
                'Factor the leading ninth: $ATC_C = \\frac{1}{9}(Q^2 - 6Q) + 3$.',
                'Complete the square: $Q^2 - 6Q = (Q - 3)^2 - 9$.',
                'So $ATC_C = \\frac{1}{9}(Q - 3)^2 - 1 + 3 = \\frac{1}{9}(Q - 3)^2 + 2$.',
                'The squared term is zero at $Q = 3$ and never negative, so the floor is 2.',
                'Hence plant C is cheapest per unit at $Q = 3$, at 2.',
              ],
              answer: 'Plant C: minimum ATC of 2 at Q = 3.',
            },
            {
              q: 'From the lesson table, read off the best plant and the LRAC at Q = 2, 5 and 8.',
              solution: [
                'Take the Q = 2 row: $4$, $3$ and $19/9 \\approx 2.11$; the smallest is plant C.',
                'Take the Q = 5 row: $7$, $2.25$ and $22/9 \\approx 2.44$; the smallest is plant B.',
                'Take the Q = 8 row: $28$, $6$ and $43/9 \\approx 4.78$; the smallest is plant C.',
                'Hence C, B, C carry those outputs, and the LRAC entries are the three row minima.',
              ],
              answer: 'At Q = 2, 5, 8 the best plants are C, B, C and the LRAC is 19/9, 2.25 and 43/9.',
            },
            {
              q: 'At Q = 3, plants A and C both sit at their minima. Evaluate both ATCs there and explain why A\'s minimum is not on the LRAC.',
              solution: [
                'Compute A at 3: $9 - 18 + 12 = 3$, which is A\'s minimum.',
                'Compute C at 3: $1 - 2 + 3 = 2$, also C\'s minimum.',
                'Compare: the envelope takes the smaller entry, so at Q = 3 the LRAC touches plant C, not plant A.',
                'Hence A\'s minimum point (3, 3) floats a rupee above the envelope; A is never the best plant.',
              ],
              answer: 'ATC_A(3) = 3 > ATC_C(3) = 2, so the envelope rides C at Q = 3 and A\'s minimum is not a touch point.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Find the exact outputs at which the best plant switches between B and C, by solving $ATC_B = ATC_C$.',
              solution: [
                'Set $0.25Q^2 - 2Q + 6 = \\frac{1}{9}Q^2 - \\frac{2}{3}Q + 3$.',
                'Clear fractions with 36: $9Q^2 - 72Q + 216 = 4Q^2 - 24Q + 108$.',
                'Collect: $5Q^2 - 48Q + 108 = 0$.',
                'Apply the quadratic formula: the discriminant is $2304 - 2160 = 144$, so $Q = (48 \\pm 12)/10$.',
                'So $Q = 18/5 = 3.6$ or $Q = 6$, with common ATC values 2.04 and 3.',
                'Hence B is best strictly between the two roots; C is best on both wings.',
              ],
              answer: 'The switch outputs are Q = 18/5 = 3.6 and Q = 6.',
            },
            {
              q: 'Examine the envelope at Q = 4 and Q = 6. Which is a tangency and which a kink? Use the derivatives of the ATCs.',
              solution: [
                'At Q = 4 the best plant is B, with $ATC_B(4) = 2$ and slope $0.5(4) - 2 = 0$.',
                'Since B is best on the whole interval (3.6, 6), the envelope coincides with $ATC_B$ there, so $LRAC\'(4) = 0$ too.',
                'Value and slope agree at Q = 4: a genuine tangency.',
                'At Q = 6 the rival slopes are $ATC_B\'(6) = 1$ and $ATC_C\'(6) = 12/9 - 2/3 = 2/3$.',
                'The slopes differ, so the envelope turns a corner: a kink.',
              ],
              answer: 'Tangency at (4, 2), where both slopes are 0; kink at Q = 6, where the slopes are 1 and 2/3.',
            },
            {
              q: 'A fourth design D becomes available, with $ATC_D = Q^2 - 10Q + 27$. Verify its minimum, show that D is the best plant at Q = 5, and find the interval of outputs on which D is best.',
              solution: [
                'Complete the square: $ATC_D = (Q - 5)^2 + 2$, so the minimum is 2 at $Q = 5$.',
                'Check Q = 5: D gives 2, B gives 2.25, C gives $22/9 \\approx 2.44$ and A gives 7.',
                'So D wins at Q = 5, and the LRAC there drops from 2.25 to 2.',
                'Find the takeover from B: $Q^2 - 10Q + 27 = 0.25Q^2 - 2Q + 6$ gives $3Q^2 - 32Q + 84 = 0$.',
                'Solve: $Q = (32 \\pm 4)/6$, that is $Q = 14/3$ or $Q = 6$.',
                'D undercuts B between $14/3 \\approx 4.67$ and 6, and B already undercuts C on that stretch.',
                'Hence D is the best plant exactly on the interval $(14/3, 6)$.',
              ],
              answer: 'D has minimum 2 at Q = 5 and is the best plant for 14/3 < Q < 6.',
              figures: [
                {
                  caption: 'Best plant against output once design D is added: D carves the middle band out of B\'s range, between 14/3 and 6; C keeps both wings.',
                  svg: '<svg viewBox="0 0 760 160" style="width:100%;height:auto" role="img" aria-label="A segmented bar showing which plant is best at each output once plant D joins the menu"><g font-family="sans-serif"><text x="60" y="36" font-size="12" font-weight="bold" fill="#166534">Best plant against output, with design D added</text><rect x="60" y="66" width="230.4" height="40" fill="#0f766e" stroke="#ffffff" stroke-width="1.2"/><rect x="290.4" y="66" width="68.3" height="40" fill="#d97706" stroke="#ffffff" stroke-width="1.2"/><rect x="358.7" y="66" width="85.3" height="40" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><rect x="444" y="66" width="256" height="40" fill="#0f766e" stroke="#ffffff" stroke-width="1.2"/><text x="175" y="91" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">C</text><text x="324.5" y="91" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">B</text><text x="401" y="91" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">D</text><text x="572" y="91" text-anchor="middle" font-size="12" font-weight="bold" fill="#ffffff">C</text><text x="401" y="58" text-anchor="middle" font-size="11" fill="#dc2626">new design D</text><line x1="60" y1="106" x2="60" y2="112" stroke="#1c1917" stroke-width="1.2"/><line x1="290.4" y1="106" x2="290.4" y2="112" stroke="#1c1917" stroke-width="1.2"/><line x1="358.7" y1="106" x2="358.7" y2="112" stroke="#1c1917" stroke-width="1.2"/><line x1="444" y1="106" x2="444" y2="112" stroke="#1c1917" stroke-width="1.2"/><line x1="700" y1="106" x2="700" y2="112" stroke="#1c1917" stroke-width="1.2"/><text x="60" y="126" text-anchor="middle" font-size="11" fill="#166534">0</text><text x="290" y="126" text-anchor="middle" font-size="11" fill="#166534">3.6</text><text x="359" y="126" text-anchor="middle" font-size="11" fill="#166534">14/3 ≈ 4.67</text><text x="444" y="126" text-anchor="middle" font-size="11" fill="#166534">6</text><text x="700" y="126" text-anchor="middle" font-size="11" fill="#166534">10</text><text x="700" y="146" text-anchor="end" font-size="11.5" fill="#166534">Q (units per day)</text></g></svg>',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

export const chapter4: Chapter = {
  number: 4,
  slug: 'production-and-costs',
  title: 'Production and Costs',
  summary:
    'The production function read — total, average, marginal products with the law of diminishing returns; isoquants and the returns-to-scale census; short-run cost arithmetic — the seven curves; long-run cost with the envelope honesty and the economies register.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
