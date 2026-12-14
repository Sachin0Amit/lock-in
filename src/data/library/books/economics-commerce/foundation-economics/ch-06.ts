import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 6: The Firm and Market Structures: First Pass
 *
 * LESSONS WRITTEN: 6.1 The Cost Arithmetic, 6.2 The Shutdown Logic, 6.3 The Structure Census, 6.4 Profit Kept Honest, 6.5 Monopoly, Oligopoly and Price Discrimination First Pass, 6.6 IN THE NEWS: Europe versus Google
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-the-cost-arithmetic',
  number: '6.1',
  title: 'The Cost Arithmetic',
  concepts: [
    'fixed cost and variable cost',
    'total cost as fixed plus variable',
    'average fixed, average variable and average total cost',
    'marginal cost',
    'diminishing returns and the U-shape',
    'MC crossing AVC and ATC at their minimums',
    'economic cost versus accounting cost',
  ],
  objectives: [
    'Classify a firm\'s outlays as fixed or variable and compute total cost at any output, including zero',
    'Build a complete cost table (TC, AFC, AVC, ATC, MC) from TFC and TVC, checking ATC = AFC + AVC on every row',
    'Locate the minimum points of AVC and ATC in a table and explain why marginal cost cuts both curves exactly there',
    'State the marginal-cost test for producing one more unit and explain why it is the seed of the supply curve',
    'Compute economic cost by adding the owner\'s forgone salary and forgone interest to accounting cost',
  ],
  prerequisites: ['fecon-marginal-analysis', 'fecon-the-model-craft'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 1 drew a supply curve sloping upward and never explained the slope. This chapter opens the box behind that curve: the firm. To decide how much to sell — or whether to sell at all — a firm must first know what each unit costs. This lesson builds that arithmetic from one small bakery; the next lesson uses it on the sharpest question in the theory of the firm: run the ovens or lock the door.',
    },
    {
      kind: 'para',
      text: 'Take a one-oven bakery that sells loaves by the day. Its shop rent is ₹1,000, owed whether the oven is fired or cold; its flour, yeast, oven power and the helper\'s per-loaf wage move exactly when output moves. Two piles of money, two behaviours — and nearly everything in the economics of the firm follows from telling them apart. The full seven-curve apparatus belongs to Microeconomics; this first pass needs only the arithmetic.',
    },
    { kind: 'heading', text: 'Fixed Costs and Variable Costs' },
    {
      kind: 'para',
      text: 'A firm\'s bills sort into two piles: some are locked in for the period whatever the output; others change only when output does. The rent does not care whether the bakery bakes one loaf or ten; the flour bill cares enormously. The names for the piles — fixed and variable — are the first cut of all cost theory: sort them correctly and the rest of the table computes itself.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Two Kinds of Cost',
      text: 'A cost is said to be fixed if it does not vary with the quantity produced, and variable if it varies with the quantity produced. Thus, $TFC$ is the same at every output $Q$, while $TVC$ is zero at $Q = 0$ and rises as $Q$ rises.',
    },
    {
      kind: 'para',
      text: 'The fixed pile holds the ₹1,000 day-rent and the oven lease — the machine. A licence fee or loan instalment due tonight no matter what belongs here too. Fixed does not mean small, and not eternal: it means independent of tonight\'s output. Tomorrow the lease can be renegotiated; tonight it cannot — an asymmetry that will drive the whole of the next lesson.',
    },
    {
      kind: 'para',
      text: 'The variable pile holds everything that answers to the output dial: flour and yeast, oven power while it runs, the piece wage per loaf baked. Bake more, pay more; bake nothing, pay nothing. Variable cost is the price of activity, as fixed cost is the price of being there. For example, sort the bakery\'s own bills:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Rent of ₹1,000 a day: fixed — owed from zero loaves to ten.',
        'Flour and yeast: variable — ₹0 at zero loaves, growing with every batch.',
        'Oven power: variable — electricity flows only while the machine bakes.',
        'The helper\'s piece wage: variable — no loaves, no wage.',
        'The food-safety licence fee: fixed within the day — output does not touch it.',
      ],
    },
    {
      kind: 'para',
      text: 'Adding the piles gives total cost, the number the accounts track. At zero output the variable pile is empty, so total cost is the whole ₹1,000 — the bakery is a thousand rupees deep before a single loaf exists. Hold that fact: it is the hinge of the shutdown logic ahead.',
    },
    {
      kind: 'equation',
      latex: 'TC = TFC + TVC',
      note: 'TC is the day\'s whole bill; at Q = 0 the variable pile is empty, so TC = TFC.',
    },
    { kind: 'heading', text: 'The Bakery Cost Table' },
    {
      kind: 'para',
      text: 'Now build the full table. The bakery bakes from $Q = 0$ to $10$ loaves a day. Fixed cost is ₹1,000 at every output; total variable cost rises as diminishing returns bite: ₹0, ₹400, ₹700, ₹1,000, ₹1,400, ₹1,900, ₹2,500, ₹3,200, ₹4,000, ₹4,900 and ₹5,900 across eleven rows. Nothing else is assumed — every other number here is computed from those two columns.',
    },
    {
      kind: 'para',
      text: 'Four columns follow, each a division or a difference: $AFC = TFC/Q$, $AVC = TVC/Q$, $ATC = TC/Q$, and marginal cost — not an average at all — $MC = \\Delta TC/\\Delta Q$, the cost of the one loaf named in that row. Place MC on the row of the unit it produces.',
    },
    {
      kind: 'table',
      caption: 'The bakery\'s cost table: TFC = ₹1,000, TVC given, every other cell computed. MC sits on the row of the loaf it produces.',
      head: ['Q (loaves)', 'TFC (₹)', 'TVC (₹)', 'TC (₹)', 'AFC (₹)', 'AVC (₹)', 'ATC (₹)', 'MC (₹)'],
      rows: [
        ['0', '1,000', '0', '1,000', '—', '—', '—', '—'],
        ['1', '1,000', '400', '1,400', '1,000', '400', '1,400', '400'],
        ['2', '1,000', '700', '1,700', '500', '350', '850', '300'],
        ['3', '1,000', '1,000', '2,000', '333.33', '333.33', '666.67', '300'],
        ['4', '1,000', '1,400', '2,400', '250', '350', '600', '400'],
        ['5', '1,000', '1,900', '2,900', '200', '380', '580', '500'],
        ['6', '1,000', '2,500', '3,500', '166.67', '416.67', '583.33', '600'],
        ['7', '1,000', '3,200', '4,200', '142.86', '457.14', '600', '700'],
        ['8', '1,000', '4,000', '5,000', '125', '500', '625', '800'],
        ['9', '1,000', '4,900', '5,900', '111.11', '544.44', '655.56', '900'],
        ['10', '1,000', '5,900', '6,900', '100', '590', '690', '1,000'],
      ],
    },
    {
      kind: 'para',
      text: 'Read it row by row. The $Q = 0$ row is pure fixed cost: ₹1,000 spent, nothing baked. The first loaf adds ₹400 of variable spending; the second only ₹300 — the helper is warming to the work and the oven is already hot — and the third ₹300 again. From the fourth loaf the increments grow: ₹400, ₹500, ₹600, up by ₹100 per loaf to ₹1,000 for the tenth. That steady climb is the money mirror of diminishing returns.',
    },
    {
      kind: 'para',
      text: 'Before trusting a computed table, verify it. At $Q = 5$: AFC ₹200 + AVC ₹380 = ATC ₹580. At $Q = 7$: ₹142.86 + ₹457.14 = ₹600 exactly. At $Q = 3$ and $Q = 9$ the rounded columns sum to ₹666.66 and ₹655.55 against the printed ₹666.67 and ₹655.56 — one paisa of rounding, not an error. The check ATC = AFC + AVC runs on every row and catches almost every slip.',
    },
    {
      kind: 'derivation',
      title: 'The Split of Average Total Cost',
      statement: 'Average total cost is the sum of average fixed cost and average variable cost.',
      steps: [
        {
          label: 'Start from the definition',
          formula: 'ATC = \\frac{TC}{Q}',
          explanation: 'An average is its total divided by quantity.',
        },
        {
          label: 'Substitute the split of total cost',
          formula: 'ATC = \\frac{TFC + TVC}{Q}',
          explanation: 'Total cost is the fixed pile plus the variable pile.',
        },
        {
          label: 'Break the fraction in two',
          formula: 'ATC = \\frac{TFC}{Q} + \\frac{TVC}{Q} = AFC + AVC',
          explanation: 'Dividing each pile by Q gives the two averages, which add up exactly.',
        },
      ],
      result: 'At every output, $ATC = AFC + AVC$ — check any row of the bakery table.',
    },
    {
      kind: 'derivation',
      title: 'Why Marginal Cost Ignores Fixed Cost',
      statement: 'The marginal cost of a unit equals the change in total variable cost alone.',
      steps: [
        {
          label: 'Take the definition',
          formula: 'MC = \\frac{\\Delta TC}{\\Delta Q}',
          explanation: 'The jump in total cost when one more unit is produced.',
        },
        {
          label: 'Split the change',
          formula: '\\Delta TC = \\Delta TFC + \\Delta TVC',
          explanation: 'Total cost changes only through its two parts.',
        },
        {
          label: 'Use the fixed-cost fact',
          formula: '\\Delta TFC = 0',
          explanation: 'Fixed cost never moves with output, so its change is zero.',
        },
      ],
      result: '$MC = \\Delta TVC/\\Delta Q$: read MC off the TVC column alone — ₹600 = 2,500 − 1,900 for the sixth loaf.',
    },
    {
      kind: 'example',
      title: 'Fill in the Q = 6 row of the bakery table from TFC and TVC alone',
      steps: [
        'Set up: TFC = ₹1,000 and TVC = ₹2,500 at Q = 6, so TC = ₹3,500.',
        'Take the fixed average: AFC = 1,000 ÷ 6 = ₹166.67.',
        'Now the variable average: AVC = 2,500 ÷ 6 = ₹416.67.',
        'Divide the total: ATC = 3,500 ÷ 6 = ₹583.33.',
        'Check the split: 166.67 + 416.67 = ₹583.34, within a paisa of rounding.',
        'Hence the row is TC ₹3,500, AFC ₹166.67, AVC ₹416.67, ATC ₹583.33; the sixth loaf\'s MC is 2,500 − 1,900 = ₹600.',
      ],
      answer: 'TC = ₹3,500, AFC = ₹166.67, AVC = ₹416.67, ATC = ₹583.33, MC of the sixth loaf = ₹600.',
    },
    {
      kind: 'para',
      text: 'The figure below sets the whole table out at once, with the two turning-point rows shaded — where AVC and ATC stop falling. Find them before reading on: they anchor every curve in the next figure.',
    },
    {
      kind: 'figure',
      caption: 'The bakery\'s cost table in six columns. Shaded rows are the turnings — AVC bottoms at ₹333.33 on Q = 3, ATC at ₹580 on Q = 5 — and ATC = AFC + AVC holds on every row, to the paisa.',
      svg: '<svg width="100%" viewBox="0 0 640 480" role="img" aria-label="Bakery cost table with columns Q, total cost, average fixed cost, average variable cost, average total cost and marginal cost; the AVC minimum row at three loaves and the ATC minimum row at five loaves are shaded."><rect x="0" y="0" width="640" height="480" fill="#ffffff"/><rect x="24" y="162" width="592" height="32" fill="#e2e8f0"/><rect x="24" y="226" width="592" height="32" fill="#e2e8f0"/><rect x="24" y="36" width="592" height="30" fill="#e2e8f0"/><line x1="24" y1="66" x2="616" y2="66" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="98" x2="616" y2="98" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="130" x2="616" y2="130" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="162" x2="616" y2="162" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="194" x2="616" y2="194" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="226" x2="616" y2="226" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="258" x2="616" y2="258" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="290" x2="616" y2="290" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="322" x2="616" y2="322" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="354" x2="616" y2="354" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="386" x2="616" y2="386" stroke="#94a3b8" stroke-width="1.2"/><line x1="24" y1="418" x2="616" y2="418" stroke="#94a3b8" stroke-width="1.2"/><line x1="80" y1="36" x2="80" y2="418" stroke="#94a3b8" stroke-width="1.2"/><line x1="192" y1="36" x2="192" y2="418" stroke="#94a3b8" stroke-width="1.2"/><line x1="298" y1="36" x2="298" y2="418" stroke="#94a3b8" stroke-width="1.2"/><line x1="404" y1="36" x2="404" y2="418" stroke="#94a3b8" stroke-width="1.2"/><line x1="510" y1="36" x2="510" y2="418" stroke="#94a3b8" stroke-width="1.2"/><rect x="24" y="36" width="592" height="382" fill="none" stroke="#1e293b" stroke-width="1.6"/><text x="52" y="56" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Q</text><text x="136" y="56" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">TC (₹)</text><text x="245" y="56" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">AFC (₹)</text><text x="351" y="56" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">AVC (₹)</text><text x="457" y="56" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">ATC (₹)</text><text x="563" y="56" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">MC (₹)</text><text x="52" y="87" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">0</text><text x="136" y="87" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1,000</text><text x="245" y="87" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">—</text><text x="351" y="87" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">—</text><text x="457" y="87" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">—</text><text x="563" y="87" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">—</text><text x="52" y="119" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">1</text><text x="136" y="119" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1,400</text><text x="245" y="119" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1,000</text><text x="351" y="119" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">400</text><text x="457" y="119" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1,400</text><text x="563" y="119" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">400</text><text x="52" y="151" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">2</text><text x="136" y="151" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1,700</text><text x="245" y="151" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">500</text><text x="351" y="151" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">350</text><text x="457" y="151" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">850</text><text x="563" y="151" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">300</text><text x="52" y="183" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">3</text><text x="136" y="183" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">2,000</text><text x="245" y="183" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">333.33</text><text x="351" y="183" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle" font-family="sans-serif">333.33</text><text x="457" y="183" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">666.67</text><text x="563" y="183" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">300</text><text x="52" y="215" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">4</text><text x="136" y="215" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">2,400</text><text x="245" y="215" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">250</text><text x="351" y="215" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">350</text><text x="457" y="215" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">600</text><text x="563" y="215" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">400</text><text x="52" y="249" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">5</text><text x="136" y="249" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">2,900</text><text x="245" y="249" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">200</text><text x="351" y="249" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">380</text><text x="457" y="249" font-size="11.5" font-weight="bold" fill="#dc2626" text-anchor="middle" font-family="sans-serif">580</text><text x="563" y="249" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">500</text><text x="52" y="281" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">6</text><text x="136" y="281" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">3,500</text><text x="245" y="281" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">166.67</text><text x="351" y="281" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">416.67</text><text x="457" y="281" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">583.33</text><text x="563" y="281" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">600</text><text x="52" y="313" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">7</text><text x="136" y="313" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">4,200</text><text x="245" y="313" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">142.86</text><text x="351" y="313" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">457.14</text><text x="457" y="313" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">600</text><text x="563" y="313" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">700</text><text x="52" y="345" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">8</text><text x="136" y="345" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">5,000</text><text x="245" y="345" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">125</text><text x="351" y="345" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">500</text><text x="457" y="345" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">625</text><text x="563" y="345" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">800</text><text x="52" y="377" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">9</text><text x="136" y="377" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">5,900</text><text x="245" y="377" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">111.11</text><text x="351" y="377" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">544.44</text><text x="457" y="377" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">655.56</text><text x="563" y="377" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">900</text><text x="52" y="409" font-size="11.5" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">10</text><text x="136" y="409" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">6,900</text><text x="245" y="409" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">100</text><text x="351" y="409" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">590</text><text x="457" y="409" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">690</text><text x="563" y="409" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1,000</text><text x="320" y="444" font-size="11" fill="#059669" text-anchor="middle" font-family="sans-serif">Shaded rows are the turnings: AVC bottoms at ₹333.33 on Q = 3; ATC bottoms at ₹580 on Q = 5.</text><text x="320" y="462" font-size="11" fill="#334155" text-anchor="middle" font-family="sans-serif">Every row checks ATC = AFC + AVC; MC is the cost of the loaf named in that row.</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Favourite',
      text: 'Cost tables appear exam-style in this exact format: TFC and TVC given, one column to complete. Three habits carry the marks. Place MC on the row of the unit it produces. Verify ATC = AFC + AVC as a built-in check. Read minimums off the MC column — an average bottoms on the row just before MC first exceeds it.',
    },
    { kind: 'heading', text: 'Reading the Shapes Honestly' },
    {
      kind: 'para',
      text: 'AFC falls on every row — from ₹1,000 at one loaf to ₹100 at ten — and never rises anywhere. The reason is arithmetic before it is economics: a fixed numerator over a growing output can only shrink. This is the spreading of overhead: the same rent carried by more and more loaves. No table with TFC above zero ever shows AFC climbing.',
    },
    {
      kind: 'para',
      text: 'The two remaining averages are U-shaped. AVC bottoms at ₹333.33 on $Q = 3$; ATC later and higher, at ₹580 on $Q = 5$. The honest cause is diminishing returns: early loaves enjoy a warm oven and a settling-in helper, but the oven and shelf space are fixed, and past a point each extra loaf needs more variable spending than the one before. Cost curves that fall and then rise are not a drawing convention — they are crowding, priced.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Average Follows the Marginal',
      text: 'Think of a batter with a career average of 40: an innings of 60 lifts the average, a duck drags it down. An average always moves toward the latest score. So AVC falls while MC lies below it (loaves two and three cost ₹300 against an average near ₹350) and turns when MC overtakes it (₹400 against ₹350 on the fourth). The same tug puts the bottom of ATC just before MC first exceeds it: ₹600 against ₹583.33 on the sixth.',
    },
    {
      kind: 'derivation',
      title: 'Why MC Cuts the Averages at Their Bottoms',
      statement: 'Each average reaches its minimum exactly where marginal cost crosses it from below.',
      steps: [
        {
          label: 'Blend in one more unit',
          formula: 'AVC_{new} = \\frac{TVC + MC}{Q + 1}',
          explanation: 'The new average blends the old total with the added unit\'s cost.',
        },
        {
          label: 'Compare MC with the old average',
          formula: 'MC < AVC \\Rightarrow AVC_{new} < AVC',
          explanation: 'A cheaper-than-average unit pulls the average down.',
        },
        {
          label: 'Flip the sign',
          formula: 'MC > AVC \\Rightarrow AVC_{new} > AVC',
          explanation: 'A dearer-than-average unit pushes it up.',
        },
      ],
      result: 'AVC stops falling exactly where MC crosses it from below: its minimum sits where $MC = AVC$; the same argument puts the bottom of ATC where $MC = ATC$.',
    },
    {
      kind: 'para',
      text: 'So both crossings can be located from the table alone. AVC\'s minimum is the row just before MC first exceeds AVC: MC is ₹300 against AVC ₹333.33 on the third loaf, then ₹400 against ₹350 on the fourth — so AVC bottoms at $Q = 3$. ATC likewise: MC ₹500 against ₹580 on the fifth, then ₹600 against ₹583.33 on the sixth — ATC bottoms at $Q = 5$. Two bottoms, two outputs; exam-style questions love to blur them.',
    },
    {
      kind: 'example',
      title: 'Recover MC and AVC from total cost alone',
      steps: [
        'Set up: at Q = 6, TC = ₹3,500 and TFC = ₹1,000, so TVC = ₹2,500.',
        'Take the marginal: the sixth loaf\'s MC is the jump in TC, 3,500 − 2,900 = ₹600.',
        'Now the average: AVC = 2,500 ÷ 6 = ₹416.67.',
        'Check the direction: MC ₹600 exceeds AVC ₹416.67, as expected on the rising side.',
        'Hence from two totals alone: MC = ₹600 and AVC = ₹416.67 on the sixth loaf.',
      ],
      answer: 'MC = ₹600 and AVC = ₹416.67 at Q = 6, recovered from TC.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the four curves exactly as the table dictates: the averages through their plotted points, marginal cost through each unit\'s midpoint. Every bend in it is a computed row.',
    },
    {
      kind: 'figure',
      caption: 'The bakery\'s four cost curves, drawn from the table. AFC falls throughout; AVC and ATC dip and rise as diminishing returns bite; MC, threaded through unit midpoints, cuts AVC and ATC precisely at their minimums — ₹333.33 at Q = 3, ₹580 at Q = 5 (hollow rings). At Q = 3, TFC equals TVC, so AFC and AVC cross right there — an accident of the numbers.',
      svg: '<svg width="100%" viewBox="0 0 640 420" role="img" aria-label="Four cost curves of the bakery: average fixed cost falling throughout, average variable cost and average total cost U-shaped, and marginal cost cutting both averages at their minimum points."><rect x="0" y="0" width="640" height="420" fill="#ffffff"/><line x1="80" y1="52" x2="578" y2="52" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="80" y1="96" x2="578" y2="96" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="80" y1="140" x2="578" y2="140" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="80" y1="184" x2="578" y2="184" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="80" y1="228" x2="578" y2="228" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="80" y1="272" x2="578" y2="272" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="80" y1="316" x2="578" y2="316" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="80" y1="30" x2="80" y2="360" stroke="#1e293b" stroke-width="1.6"/><line x1="80" y1="360" x2="600" y2="360" stroke="#1e293b" stroke-width="1.6"/><line x1="80" y1="360" x2="80" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="130" y1="360" x2="130" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="180" y1="360" x2="180" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="230" y1="360" x2="230" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="280" y1="360" x2="280" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="330" y1="360" x2="330" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="380" y1="360" x2="380" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="430" y1="360" x2="430" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="480" y1="360" x2="480" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="530" y1="360" x2="530" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="580" y1="360" x2="580" y2="366" stroke="#1e293b" stroke-width="1.2"/><text x="70" y="56" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,400</text><text x="70" y="100" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,200</text><text x="70" y="144" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,000</text><text x="70" y="188" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">800</text><text x="70" y="232" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">600</text><text x="70" y="276" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">400</text><text x="70" y="320" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">200</text><text x="70" y="364" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">0</text><text x="80" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">0</text><text x="130" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1</text><text x="180" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">2</text><text x="230" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">3</text><text x="280" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">4</text><text x="330" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">5</text><text x="380" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">6</text><text x="430" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">7</text><text x="480" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">8</text><text x="530" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">9</text><text x="580" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">10</text><text x="340" y="402" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Loaves per day (Q)</text><text x="26" y="195" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif" transform="rotate(-90 26 195)">₹ per loaf</text><polyline points="130,140 180,250 230,287 280,305 330,316 380,323 430,329 480,333 530,336 580,338" fill="none" stroke="#64748b" stroke-width="2.2" stroke-dasharray="6 5"/><polyline points="130,272 180,283 230,287 280,283 330,276 380,268 430,259 480,250 530,240 580,230" fill="none" stroke="#334155" stroke-width="2.4"/><polyline points="130,52 180,173 230,213 280,228 330,232 380,232 430,228 480,223 530,216 580,208" fill="none" stroke="#1e293b" stroke-width="2.4"/><polyline points="105,272 155,294 205,294 255,272 305,250 355,228 405,206 455,184 505,162 555,140" fill="none" stroke="#7c3aed" stroke-width="2.6"/><text x="584" y="342" font-size="11.5" font-weight="bold" fill="#64748b" font-family="sans-serif">AFC</text><text x="584" y="235" font-size="11.5" font-weight="bold" fill="#334155" font-family="sans-serif">AVC</text><text x="584" y="212" font-size="11.5" font-weight="bold" fill="#1e293b" font-family="sans-serif">ATC</text><text x="562" y="134" font-size="11.5" font-weight="bold" fill="#7c3aed" font-family="sans-serif">MC</text><circle cx="230" cy="287" r="4" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="330" cy="232" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><circle cx="90" cy="330" r="3.5" fill="#334155"/><text x="100" y="334" font-size="10.5" fill="#334155" font-family="sans-serif">AVC min ₹333.33 at Q = 3</text><circle cx="90" cy="348" r="3.5" fill="#1e293b"/><text x="100" y="352" font-size="10.5" fill="#1e293b" font-family="sans-serif">ATC min ₹580 at Q = 5</text></svg>',
    },
    {
      kind: 'para',
      text: 'Three things to notice. AFC falls throughout and flattens without ever turning — the hyperbola of a fixed numerator. AVC and ATC dip and rise, AVC\'s bottom below and left of ATC\'s. And MC passes exactly through both minimums — ₹333.33 at $Q = 3$, ₹580 at $Q = 5$ — because an average turns only when the arriving unit is dearer than the average it joins. One accident: at $Q = 3$, TFC equals TVC, so AFC and AVC cross exactly at AVC\'s minimum — a coincidence, not a law.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three Ways a Cost Table Gets Misread',
      text: 'First, AFC never rises — a rising AFC means a division has gone wrong. Second, MC comes from differences of totals, never averages: the sixth loaf\'s MC is the change in TC, ₹600, not the ATC of ₹583.33 on its row. Third, rounding can hide the split by a paisa (333.33 + 333.33 = 666.66 against 666.67) — reconcile before declaring an error.',
    },
    { kind: 'heading', text: 'Marginal Cost: The Decision Number' },
    {
      kind: 'para',
      text: 'Why does MC get its own column? Because tonight\'s question is never \'should this bakery exist\' — it is \'should the next loaf be baked\', and that is answered by one number. If the market pays ₹400 and the seventh loaf costs ₹700, baking it destroys ₹300 on the spot; if the fourth costs ₹400 and sells for ₹400, it exactly pays its way. **Produce any unit whose marginal cost the price covers; refuse any unit it does not.** That sentence is the seed of the supply curve.',
    },
    {
      kind: 'para',
      text: 'Why marginal and not average? The decision adds one unit, and one unit costs its marginal cost — never the average of all units so far. Averages are hindsight: what the baked loaves cost together. Marginals are the future: what the next one costs, in cash. The marginal-analysis lesson built this asymmetry; here it is the daily operating rule of every firm, from bakery to steel mill.',
    },
    {
      kind: 'para',
      text: 'Watch the rule climb. At ₹400 the bakery bakes the fourth loaf (MC exactly ₹400) and refuses the fifth (₹500); at ₹500 the fifth joins; at ₹600 the sixth. Price up, quantity up — the firm walks up its MC column, which is precisely what a supply curve is. The next lesson completes the walk and names its floor; aggregating many firms into a market curve belongs to Microeconomics.',
    },
    {
      kind: 'formula',
      name: 'Total Cost',
      latex: 'TC = TFC + TVC',
      note: 'The day\'s whole bill: fixed plus variable; at Q = 0 it is still TFC.',
    },
    {
      kind: 'formula',
      name: 'The Three Averages',
      latex: 'AFC = \\frac{TFC}{Q}, \\quad AVC = \\frac{TVC}{Q}, \\quad ATC = \\frac{TC}{Q}',
      note: 'Divide each total by output; ATC = AFC + AVC ties them on every row.',
    },
    {
      kind: 'formula',
      name: 'Marginal Cost',
      latex: 'MC = \\frac{\\Delta TC}{\\Delta Q} = \\frac{\\Delta TVC}{\\Delta Q}',
      note: 'The cost of one more unit; fixed cost drops out because it never changes.',
    },
    { kind: 'heading', text: 'Economic Cost Versus Accounting Cost' },
    {
      kind: 'para',
      text: 'One paragraph, because the idea must be met even in a first pass. The accountant counts what the till pays out — say ₹34,000 a month of rent, flour, power and wages. The economist adds what the owner silently gives up: the ₹18,000 salary she resigned to run the bakery, and the ₹1,500 of interest her ₹2,00,000 of savings no longer earn as oven and shelves. Those forgone sums are real costs — the opportunity-cost arithmetic of lesson 1.2 — so economic cost is ₹34,000 + ₹18,000 + ₹1,500 = ₹53,500. If revenue is ₹50,000, the books celebrate a ₹16,000 accounting profit while the economist records a ₹3,500 economic loss: the business quietly pays its owner less than her next-best life.',
    },
    {
      kind: 'para',
      text: 'That distinction moves verdicts, but it belongs to the long run, where salaries can be reclaimed and savings re-deposited. The short run asks a smaller question: with tonight\'s price on the board — ₹400 in the next lesson — does the bakery bake at all? The table answers, and not the way intuition expects.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Fixed cost', def: 'Cost that does not vary with output — the ₹1,000 day-rent, owed even at zero loaves.' },
        { term: 'Variable cost', def: 'Cost that varies with output — flour, oven power, per-loaf wages; zero when output is zero.' },
        { term: 'Total cost', def: 'The whole bill: TC = TFC + TVC; at Q = 0 it is the fixed cost alone.' },
        { term: 'Average fixed cost', def: 'Fixed cost per unit, AFC = TFC/Q; falls at every output as the fixed sum spreads.' },
        { term: 'Average variable cost', def: 'Variable cost per unit, AVC = TVC/Q; U-shaped; its minimum is the next lesson\'s shutdown price.' },
        { term: 'Average total cost', def: 'Total cost per unit, ATC = AFC + AVC; U-shaped, bottoming above and right of the AVC minimum.' },
        { term: 'Marginal cost', def: 'The cost of one more unit, MC = ΔTC/ΔQ = ΔTVC/ΔQ; the firm\'s decision number.' },
        { term: 'Diminishing returns', def: 'Extra units of a variable input, added to a fixed one, add less and less output — the force that turns cost curves upward.' },
        { term: 'Economic cost', def: 'Explicit payments plus implicit forgone alternatives — the owner\'s salary and interest included.' },
        { term: 'Accounting cost', def: 'The explicit, money-paid costs recorded in the books; ignores forgone alternatives.' },
        { term: 'Implicit cost', def: 'A cost that never passes through the till — forgone salary or interest; real to the economist, invisible to the accountant.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of the bakery\'s payments is a fixed cost for the day?',
          options: ['The shop rent of ₹1,000', 'The flour bill', 'Oven electricity while baking', 'The helper\'s piece wage per loaf'],
          answer: 0,
          explain: 'Rent is owed at every output from 0 to 10, so it does not vary with Q — the definition of fixed. Flour, power and piece wages grow with loaves baked: variable.',
        },
        {
          q: 'At Q = 5 the bakery\'s TVC is ₹1,900. Its AVC at that output is:',
          options: ['₹200', '₹380', '₹580', '₹500'],
          answer: 1,
          explain: 'AVC = TVC/Q = 1,900 ÷ 5 = ₹380. ₹200 is AFC, ₹580 is ATC, ₹500 is the fifth loaf\'s MC — three columns, three jobs.',
        },
        {
          q: 'Which row of the bakery\'s table shows the minimum of AVC?',
          options: ['Q = 2, where AVC is ₹350', 'Q = 3, where AVC is ₹333.33', 'Q = 4, where MC is ₹400', 'Q = 5, where ATC is ₹580'],
          answer: 1,
          explain: 'AVC bottoms at ₹333.33 on Q = 3, the last row where MC (₹300) lies below it; on Q = 4, MC (₹400) first exceeds AVC (₹350) and the average turns. Q = 5 is the ATC minimum — a different bottom.',
        },
        {
          q: 'The marginal cost of the seventh loaf equals:',
          options: ['ATC at Q = 7', 'The change in TC from Q = 6 to Q = 7', 'AVC at Q = 7', 'TFC divided by 7'],
          answer: 1,
          explain: 'MC is a difference of totals: 4,200 − 3,500 = ₹700. The averages on that row (ATC ₹600, AVC ₹457.14) blend past units and cannot price the next one; fixed cost never enters MC.',
        },
        {
          q: 'The owner quit an ₹18,000-a-month job and withdrew ₹2,00,000 earning 9% a year to run the bakery. Compared with accounting cost, economic cost is higher each month by:',
          options: ['₹18,000', '₹1,500', '₹19,500', '₹36,000'],
          answer: 2,
          explain: 'Both implicit costs count: ₹18,000 salary plus ₹1,500 monthly interest (9% a year on ₹2,00,000 is ₹18,000, or ₹1,500 a month) = ₹19,500. ₹18,000 and ₹1,500 each miss half the opportunity cost; ₹36,000 treats a year\'s interest as monthly.',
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
              q: 'Complete the Q = 8 row of the bakery\'s table: TFC ₹1,000, TVC ₹4,000. Compute TC, AFC, AVC and ATC, verify the split, and read off MC of the eighth loaf.',
              solution: [
                'Set up the row: TC = 1,000 + 4,000 = ₹5,000.',
                'Take the fixed average: AFC = 1,000 ÷ 8 = ₹125.',
                'Now the variable average: AVC = 4,000 ÷ 8 = ₹500.',
                'Divide the total: ATC = 5,000 ÷ 8 = ₹625.',
                'Check the split: 125 + 500 = ₹625, the computed ATC exactly.',
                'Hence the row: TC ₹5,000, AFC ₹125, AVC ₹500, ATC ₹625; the eighth loaf\'s MC is 4,000 − 3,200 = ₹800.',
              ],
              answer: 'TC ₹5,000, AFC ₹125, AVC ₹500, ATC ₹625, MC of the eighth loaf ₹800.',
              figures: [
                {
                  caption: 'Q = 8 as stacked bars: AFC ₹125 under AVC ₹500 stacks to ATC ₹625; at Q = 3 the halves are equal at ₹333.33 — the fixed share thins as output grows.',
                  svg: '<svg width="100%" viewBox="0 0 480 305" role="img" aria-label="Two stacked bars showing ATC split into AFC and AVC at Q equals 3 and Q equals 8."><rect x="0" y="0" width="480" height="305" fill="#ffffff"/><line x1="40" y1="250" x2="440" y2="250" stroke="#1e293b" stroke-width="1.4"/><rect x="90" y="150" width="100" height="100" fill="#64748b"/><rect x="90" y="50" width="100" height="100" fill="#334155"/><rect x="290" y="212.5" width="100" height="37.5" fill="#64748b"/><rect x="290" y="62.5" width="100" height="150" fill="#334155"/><text x="140" y="205" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="sans-serif">AFC ₹333.33</text><text x="140" y="105" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="sans-serif">AVC ₹333.33</text><text x="140" y="38" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">ATC = ₹666.67</text><text x="340" y="236" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="sans-serif">AFC ₹125</text><text x="340" y="140" font-size="10.5" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="sans-serif">AVC ₹500</text><text x="340" y="50" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">ATC = ₹625</text><text x="140" y="272" font-size="11" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Q = 3</text><text x="340" y="272" font-size="11" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Q = 8</text><text x="240" y="294" font-size="10.5" fill="#059669" text-anchor="middle" font-family="sans-serif">Each bar stacks AFC under AVC; the stack always totals ATC.</text></svg>',
                },
              ],
            },
            {
              q: 'A tailor\'s fixed cost is ₹600 a day; variable cost is ₹0, ₹400, ₹700, ₹900, ₹1,250 and ₹1,650 for outputs 0 to 5 shirts. Find the minimum of AVC and the shirt on which MC first exceeds it.',
              solution: [
                'Set up the averages: AVC = TVC/Q gives ₹400, ₹350, ₹300, ₹312.50, ₹330.',
                'Take the marginals: MC = ΔTVC gives ₹400, ₹300, ₹200, ₹350, ₹400.',
                'Compare: AVC falls while MC lies below it, and turns up once MC (₹350) first exceeds AVC (₹312.50) on shirt 4.',
                'Hence minimum AVC is ₹300 at 3 shirts, overtaken by MC on the fourth.',
              ],
              answer: 'Minimum AVC ₹300 at Q = 3; MC first exceeds it on shirt 4 (₹350 against ₹312.50).',
            },
            {
              q: 'Why can AFC never rise as output grows, and what happens to the gap between ATC and AVC?',
              solution: [
                'Split the gap: ATC − AVC = TFC/Q = AFC.',
                'Take the numerator: TFC is a positive constant, so dividing by growing Q can only shrink it — ₹1,000 over 10 loaves is ₹100.',
                'So AFC falls at every Q above zero.',
                'Hence the ATC–AVC gap, being exactly AFC, narrows toward zero; the two averages approach but never meet.',
              ],
              answer: 'AFC = TFC/Q falls throughout (fixed numerator); the ATC–AVC gap equals AFC and shrinks toward zero.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A shop\'s monthly accounts show explicit costs of ₹46,000; the owner gave up a ₹22,000 salary and withdrew ₹2,00,000 from a deposit paying 12% a year. Revenue is ₹70,000. Find the accounting and economic profits, and advise.',
              solution: [
                'Split the costs: explicit ₹46,000 paid out; implicit are the ₹22,000 salary plus interest of 24,000 ÷ 12 = ₹2,000 a month.',
                'Take accounting profit: 70,000 − 46,000 = ₹24,000.',
                'Now subtract the implicit costs: 24,000 − 24,000 = ₹0.',
                'Check the verdict: economic profit is exactly zero — the shop matches her next-best income of ₹24,000 a month.',
                'Hence accounting profit ₹24,000, economic profit ₹0: she earns her opportunity cost, not a rupee more.',
              ],
              answer: 'Accounting profit ₹24,000; economic profit ₹0 — the shop exactly matches the owner\'s opportunity cost.',
            },
            {
              q: 'A price of ₹500 is posted. Using marginal cost alone, decide whether the bakery bakes the fifth loaf, and explain why the ATC of ₹580 is the wrong column for that decision.',
              solution: [
                'Take the relevant column: the fifth loaf\'s MC is 2,900 − 2,400 = ₹500.',
                'Compare with the price: ₹500 covers ₹500 — the fifth loaf exactly pays for itself.',
                'Check ATC\'s role: ₹580 blends fixed cost and past loaves, but the fifth loaf adds only its own MC.',
                'Hence the decision number is MC ₹500, not ATC ₹580; averages report history, marginals price the next unit.',
              ],
              answer: 'The fifth loaf breaks exactly even (MC = ₹500 = price); ATC is irrelevant to the one-more-unit decision.',
            },
            {
              q: 'Using the bakery\'s table, list the outputs at which MC lies below AVC and those at which MC lies below ATC. What does each comparison say about the average\'s direction?',
              solution: [
                'Compare row by row for AVC: MC equals ₹400 at Q = 1, then 300 against 350 at Q = 2 and 300 against 333.33 at Q = 3.',
                'So MC lies below AVC at Q = 2 and 3 — AVC falls on both rows.',
                'Compare for ATC: MC is below ATC from Q = 1 (400 against 1,400) to Q = 5 (500 against 580), so ATC falls throughout.',
                'Check the turnings: at Q = 4, MC ₹400 exceeds AVC ₹350; at Q = 6, MC ₹600 exceeds ATC ₹583.33 — both averages rising.',
                'Hence each average falls while MC lies below it and turns up where MC first overtakes it.',
              ],
              answer: 'MC below AVC at Q = 2 and 3 (AVC falling); below ATC from Q = 1 to 5 (ATC falling); each turns where MC first exceeds it.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-shutdown-logic',
  number: '6.2',
  title: 'The Shutdown Logic',
  concepts: [
    'profit as revenue minus cost',
    'the marginal rule: produce while price covers MC',
    'short-run shutdown rule',
    'sunk cost and unavoidable fixed cost',
    'shutdown versus exit',
    'break-even price',
    'the firm supply curve as MC above minimum AVC',
  ],
  objectives: [
    'Compute revenue and profit at a given market price from the bakery cost table and pick the profit-maximising output where MC = price',
    'Apply the short-run shutdown rule and explain, with two prices, why fixed cost has no vote in it',
    'Distinguish temporary shutdown from long-run exit and state the exit condition on average total cost',
    'Show that the firm\'s supply curve is its MC curve above minimum AVC, and read quantity supplied off it as the price rises',
  ],
  prerequisites: ['fecon-the-cost-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'The previous lesson ended with a completed cost table and a promise: the arithmetic was about to be used. The market now posts a price — ₹400 a loaf in the running example — and the bakery must answer the two questions every firm in every market structure faces. How much should it produce? And should it produce at all? The answers come in that order, and the second turns out to be stranger than the first.',
    },
    {
      kind: 'para',
      text: 'Profit is revenue minus cost: $\\pi = TR - TC$. The bakery takes the price as given — a price taker, exactly as the supply-and-demand model of Chapter 1 assumed — so revenue is simply $TR = P \\times Q$. Costs come straight from the table built in lesson 6.1, TFC of ₹1,000 and all. Nothing new is assumed in this lesson; every verdict below is already sitting in that table, waiting to be read.',
    },
    { kind: 'heading', text: 'Profit and the Best Quantity' },
    {
      kind: 'para',
      text: 'At a price of ₹400, revenue is 400 × Q: zero at no loaves, ₹1,600 at four, ₹4,000 at ten. Total cost comes from the table, and the profit column writes itself, one subtraction per row. The table below does the subtraction for every output from 0 to 10 — including the row most beginners forget, the zero-output row, where profit is minus ₹1,000: the fixed bill with no revenue standing against it.',
    },
    {
      kind: 'table',
      caption: 'The bakery at a market price of ₹400: revenue, total cost and profit at every output. The best rows are Q = 3 and Q = 4, each losing ₹800.',
      head: ['Q (loaves)', 'TR = 400 × Q (₹)', 'TC (₹)', 'Profit (₹)'],
      rows: [
        ['0', '0', '1,000', '−1,000'],
        ['1', '400', '1,400', '−1,000'],
        ['2', '800', '1,700', '−900'],
        ['3', '1,200', '2,000', '−800'],
        ['4', '1,600', '2,400', '−800'],
        ['5', '2,000', '2,900', '−900'],
        ['6', '2,400', '3,500', '−1,100'],
        ['7', '2,800', '4,200', '−1,400'],
        ['8', '3,200', '5,000', '−1,800'],
        ['9', '3,600', '5,900', '−2,300'],
        ['10', '4,000', '6,900', '−2,900'],
      ],
    },
    {
      kind: 'para',
      text: 'The profit column is negative everywhere — the best the bakery can manage at ₹400 is a loss of ₹800, and it manages it at both $Q = 3$ and $Q = 4$. The marginal column explains the tie: the fourth loaf\'s MC is exactly ₹400, so baking it neither adds to profit nor subtracts from it. Every loaf up to the fourth costs no more than its price; the fifth costs ₹500 against a ₹400 price and opens the slide to −₹2,900 at ten. The rule generalises cleanly: produce every unit whose marginal cost the price covers, and stop at the first unit it does not. Here MC = ₹400 on the fourth loaf, so the profit-maximising output is $Q^* = 4$.',
    },
    {
      kind: 'para',
      text: 'Why marginal, once more? Because the choice is made one unit at a time. The fifth loaf would add ₹500 of cost and only ₹400 of revenue — a ₹100 self-inflicted wound — whatever the averages happen to be. Average total cost, ₹580 at five loaves, describes the past in aggregate; the pair of price and marginal cost prices the next decision. This is the marginal analysis of the prerequisite lessons, now wearing an apron.',
    },
    {
      kind: 'derivation',
      title: 'Output Where Marginal Cost Meets Price',
      statement: 'A price-taking firm maximises profit at the output whose marginal cost the price just covers.',
      steps: [
        {
          label: 'Take the gain from one more unit',
          formula: '\\Delta \\pi = P - MC',
          explanation: 'Selling one more loaf adds its price to revenue and its marginal cost to the bill.',
        },
        {
          label: 'Keep producing while the gain is positive',
          formula: 'P - MC \\ge 0 \\Rightarrow \\text{produce}',
          explanation: 'Every covered unit adds to profit, or at worst breaks even.',
        },
        {
          label: 'Stop where the sign turns',
          formula: 'MC > P \\Rightarrow \\text{stop}',
          explanation: 'The first uncovered unit would subtract from profit, so it is refused.',
        },
      ],
      result: 'The best output $Q^*$ is where $MC = P$ (or the nearest unit below): at ₹400 the bakery stops at $Q^* = 4$, the fourth loaf breaking exactly even.',
    },
    {
      kind: 'example',
      title: 'The bakery\'s best night at a price of ₹400',
      steps: [
        'Set up revenue: TR = 400 × Q, so at Q = 4 revenue is ₹1,600.',
        'Take cost from the table: TC at Q = 4 is ₹2,400.',
        'Compute profit: 1,600 − 2,400 = −₹800.',
        'Check the neighbours: Q = 3 gives 1,200 − 2,000 = −₹800 too, because the fourth loaf breaks exactly even, while Q = 5 gives 2,000 − 2,900 = −₹900.',
        'Hence the best outputs are Q = 3 or 4, both at −₹800; read Q* = 4 off the marginal rule MC = ₹400 = price.',
      ],
      answer: 'At ₹400 the bakery bakes 4 loaves and loses ₹800 — better than the ₹1,000 it loses idle.',
    },
    {
      kind: 'para',
      text: 'The figure below shows the night as three bars. Revenue of ₹1,600 rises above the zero line, total cost of ₹2,400 above that, and the difference hangs below as a ₹800 loss bar. Notice where the loss bar stops: ₹800 short of zero, but ₹200 clear of the −₹1,000 dashed line — the fixed-cost floor the bakery would sit on with the ovens off.',
    },
    {
      kind: 'figure',
      caption: 'The bakery at price ₹400, where MC meets the price at Q* = 4: revenue ₹1,600, total cost ₹2,400, profit −₹800. The loss bar stops ₹200 above the dashed line at −₹1,000, the fixed cost that would be lost with the ovens off — operating beats shutting down even while losing money.',
      svg: '<svg width="100%" viewBox="0 0 640 430" role="img" aria-label="Bar chart of revenue 1,600 rupees, total cost 2,400 rupees and profit of minus 800 rupees at the price of 400, with a dashed line marking the shut-down loss of 1,000 rupees."><rect x="0" y="0" width="640" height="430" fill="#ffffff"/><line x1="110" y1="50" x2="610" y2="50" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="110" y1="90" x2="610" y2="90" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="110" y1="130" x2="610" y2="130" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="110" y1="170" x2="610" y2="170" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="110" y1="210" x2="610" y2="210" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="110" y1="290" x2="610" y2="290" stroke="#94a3b8" stroke-width="1.2" opacity="0.5"/><line x1="110" y1="38" x2="110" y2="345" stroke="#1e293b" stroke-width="1.6"/><line x1="110" y1="250" x2="610" y2="250" stroke="#1e293b" stroke-width="1.6"/><text x="102" y="54" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">2,500</text><text x="102" y="94" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">2,000</text><text x="102" y="134" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,500</text><text x="102" y="174" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,000</text><text x="102" y="214" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">500</text><text x="102" y="254" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">0</text><text x="102" y="294" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">−500</text><text x="102" y="334" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">−1,000</text><rect x="150" y="122" width="100" height="128" fill="#2563eb"/><rect x="300" y="58" width="100" height="192" fill="#334155"/><rect x="450" y="250" width="100" height="64" fill="#dc2626"/><text x="200" y="112" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle" font-family="sans-serif">₹1,600</text><text x="350" y="46" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle" font-family="sans-serif">₹2,400</text><text x="500" y="286" font-size="12" font-weight="bold" fill="#ffffff" text-anchor="middle" font-family="sans-serif">−₹800</text><text x="200" y="270" font-size="11" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Revenue = 400 × 4</text><text x="350" y="270" font-size="11" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Total cost at Q = 4</text><text x="500" y="352" font-size="11" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Profit = TR − TC</text><line x1="110" y1="330" x2="610" y2="330" stroke="#dc2626" stroke-width="2" stroke-dasharray="8 5"/><text x="116" y="320" font-size="10.5" fill="#dc2626" font-family="sans-serif">shut-down loss = −₹1,000 (the fixed cost alone)</text><text x="28" y="190" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif" transform="rotate(-90 28 190)">₹ per day</text><text x="355" y="398" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">The bakery at price ₹400 per loaf: Q* = 4</text></svg>',
    },
    {
      kind: 'para',
      text: 'That is the surprise of the lesson. The bakery loses ₹800 a night at a price of ₹400 — and should keep baking anyway. The sentence only looks wrong. The ₹1,000 rent for the day is owed whether the ovens run or not; tonight the bakery cannot choose between profit and loss, only between a small loss and a larger one. Baking brings in ₹1,600 against ₹1,400 of variable cost, leaving ₹200 to soften the fixed blow: the loss falls from ₹1,000 to ₹800. Baking pays, even while losing.',
    },
    { kind: 'heading', text: 'The Shutdown Rule' },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Short-Run Shutdown Rule',
      text: 'A firm should keep producing in the short run if and only if the price covers its average variable cost. Thus, operate when $P \\ge AVC_{\\text{min}}$; shut down — produce nothing and lose only the fixed cost — when $P < AVC_{\\text{min}}$. For the bakery the number is ₹333.33, the minimum of AVC on the Q = 3 row of the cost table.',
    },
    {
      kind: 'para',
      text: 'In words: **keep producing only if the price covers average variable cost**; if the price is below the minimum of AVC, shut down. The fixed cost has no vote because it is paid either way — rent is owed at every output from zero to ten. So the comparison that decides the night is revenue against variable cost alone. At ₹400 the bakery clears the bar: ₹400 against ₹333.33, so it operates, and the loss of ₹800 is ₹200 smaller than idling would be.',
    },
    {
      kind: 'para',
      text: 'At ₹150 it does not clear. ₹150 sits below every AVC in the table — even the bakery\'s best variable performance, ₹333.33 a loaf, is more than double the price — so no output pays for its own flour, power and piece wages. Check the most tempting row anyway: at $Q = 3$, revenue would be 150 × 3 = ₹450 against variable cost of ₹1,000, deepening the loss from ₹1,000 to ₹1,550. Idling loses exactly the fixed ₹1,000 and not a rupee more. The verdict: shut down, keep the loss at ₹1,000.',
    },
    {
      kind: 'derivation',
      title: 'Why Only Variable Cost Matters Tonight',
      statement: 'The short-run produce-or-idle decision turns on revenue against variable cost alone.',
      steps: [
        {
          label: 'Write profit as two parts',
          formula: '\\pi = (TR - TVC) - TFC',
          explanation: 'Split total cost into its variable and fixed pieces.',
        },
        {
          label: 'Note the unavoidable term',
          formula: 'TFC \\text{ is paid at every } Q',
          explanation: 'In the short run the rent is owed whether the ovens run or not, so it appears in both alternatives and cancels from the comparison.',
        },
        {
          label: 'Compare the controllable part',
          formula: 'TR - TVC \\ge 0 \\Rightarrow \\text{operate}',
          explanation: 'Operating is at least as good as idling exactly when revenue covers the variable cost it incurs.',
        },
      ],
      result: 'Operating beats idling iff $TR \\ge TVC$, that is $P \\times Q \\ge TVC$, that is $P \\ge AVC$ at the chosen output; the weakest price that survives is $P = AVC_{\\text{min}}$.',
    },
    {
      kind: 'example',
      title: 'A price crash to ₹150: bake or lock the door?',
      steps: [
        'Set up the alternative to operating: idling at Q = 0 loses the fixed ₹1,000 and nothing else.',
        'Take the variable test: price ₹150 against minimum AVC ₹333.33 — the price cannot cover any loaf\'s variable cost.',
        'Check the best positive output anyway: at Q = 3, revenue is 150 × 3 = ₹450 while variable cost is ₹1,000, a ₹550 extra loss on top of the ₹1,000 fixed.',
        'So every positive output loses more than ₹1,000, and Q = 0 loses exactly ₹1,000.',
        'Hence the bakery idles: shut down and lose the fixed ₹1,000 alone.',
      ],
      answer: 'Shut down at ₹150: the loss is ₹1,000 instead of ₹1,550 or worse.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Sunk Cost',
      text: 'A cost is said to be sunk if it has already been incurred and cannot be recovered or avoided by any action available now. Thus, once the day has begun, the ₹1,000 rent is sunk — which is exactly why it has no vote in tonight\'s decision. Sunk costs belong to the past, and rational choices weigh only the costs that can still be dodged.',
    },
    {
      kind: 'para',
      text: 'The figure below puts the two prices on one diagram against AVC and ATC. The ₹400 line rides above the AVC minimum, so the bakery operates where marginal cost meets it — the marked point at $Q^* = 4$. The ₹150 line rides below every point of AVC, so no output survives and the verdict is $Q = 0$. Between the two lines sits the boundary itself: the shutdown price of ₹333.33.',
    },
    {
      kind: 'figure',
      caption: 'The two verdicts at a glance. The ₹400 price line sits above minimum AVC (₹333.33), so the bakery operates where MC meets it, at Q* = 4. The ₹150 price line sits below every point of AVC, so no output covers its own variable cost and the bakery idles at Q = 0, losing only the ₹1,000 fixed cost. ATC\'s minimum of ₹580 is a different threshold for a different question — exit.',
      svg: '<svg width="100%" viewBox="0 0 640 450" role="img" aria-label="Shutdown decision diagram: price lines of 400 and 150 rupees against AVC, ATC and MC curves, with the operating point at four loaves and the shut-down verdict at zero output."><rect x="0" y="0" width="640" height="450" fill="#ffffff"/><line x1="80" y1="30" x2="80" y2="360" stroke="#1e293b" stroke-width="1.6"/><line x1="80" y1="360" x2="600" y2="360" stroke="#1e293b" stroke-width="1.6"/><line x1="80" y1="360" x2="80" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="130" y1="360" x2="130" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="180" y1="360" x2="180" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="230" y1="360" x2="230" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="280" y1="360" x2="280" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="330" y1="360" x2="330" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="380" y1="360" x2="380" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="430" y1="360" x2="430" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="480" y1="360" x2="480" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="530" y1="360" x2="530" y2="366" stroke="#1e293b" stroke-width="1.2"/><line x1="580" y1="360" x2="580" y2="366" stroke="#1e293b" stroke-width="1.2"/><text x="72" y="364" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">0</text><text x="72" y="320" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">200</text><text x="72" y="276" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">400</text><text x="72" y="232" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">600</text><text x="72" y="188" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">800</text><text x="72" y="144" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,000</text><text x="72" y="100" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,200</text><text x="72" y="56" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">1,400</text><text x="80" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">0</text><text x="130" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1</text><text x="180" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">2</text><text x="230" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">3</text><text x="280" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">4</text><text x="330" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">5</text><text x="380" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">6</text><text x="430" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">7</text><text x="480" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">8</text><text x="530" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">9</text><text x="580" y="380" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">10</text><text x="340" y="402" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Loaves per day (Q)</text><text x="26" y="195" font-size="11.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif" transform="rotate(-90 26 195)">₹ per loaf</text><polyline points="130,272 180,283 230,287 280,283 330,276 380,268 430,259 480,250 530,240 580,230" fill="none" stroke="#334155" stroke-width="2.4"/><polyline points="130,52 180,173 230,213 280,228 330,232 380,232 430,228 480,223 530,216 580,208" fill="none" stroke="#1e293b" stroke-width="2.4"/><polyline points="105,272 155,294 205,294 255,272 305,250 355,228 405,206 455,184 505,162 555,140" fill="none" stroke="#7c3aed" stroke-width="2"/><text x="584" y="235" font-size="11.5" font-weight="bold" fill="#334155" font-family="sans-serif">AVC</text><text x="584" y="212" font-size="11.5" font-weight="bold" fill="#1e293b" font-family="sans-serif">ATC</text><text x="560" y="150" font-size="11.5" font-weight="bold" fill="#7c3aed" font-family="sans-serif">MC</text><line x1="80" y1="272" x2="600" y2="272" stroke="#2563eb" stroke-width="2" stroke-dasharray="9 6"/><line x1="80" y1="327" x2="600" y2="327" stroke="#dc2626" stroke-width="2" stroke-dasharray="9 6"/><text x="86" y="262" font-size="11.5" font-weight="bold" fill="#2563eb" font-family="sans-serif">P = ₹400</text><text x="86" y="347" font-size="11.5" font-weight="bold" fill="#dc2626" font-family="sans-serif">P = ₹150</text><circle cx="255" cy="272" r="4.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><line x1="255" y1="272" x2="255" y2="338" stroke="#d97706" stroke-width="1.5" stroke-dasharray="2 4"/><text x="255" y="352" font-size="11" font-weight="bold" fill="#d97706" text-anchor="middle" font-family="sans-serif">Q* = 4</text><circle cx="230" cy="287" r="4" fill="#ffffff" stroke="#334155" stroke-width="2"/><circle cx="330" cy="232" r="4" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><text x="598" y="70" font-size="10.5" fill="#2563eb" text-anchor="end" font-family="sans-serif">P = ₹400 → operate, Q = 4</text><text x="598" y="88" font-size="10.5" fill="#2563eb" text-anchor="end" font-family="sans-serif">₹400 sits above min AVC ₹333.33</text><text x="598" y="108" font-size="10.5" fill="#dc2626" text-anchor="end" font-family="sans-serif">P = ₹150 → shut down, Q = 0</text><text x="598" y="126" font-size="10.5" fill="#dc2626" text-anchor="end" font-family="sans-serif">₹150 sits below min AVC ₹333.33</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the diagram slowly, because it compresses the whole lesson into one picture. Two thresholds answer two different questions. The AVC minimum of ₹333.33 answers tonight\'s question — run the ovens or idle them. The ATC minimum of ₹580 answers a different question entirely, one the bakery cannot settle tonight even if it wants to: should it be in this trade at all?',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Shut Down Is Not Exit',
      text: 'Closing for a night is not leaving the trade. The beach shack shuttered for the monsoon, the hotel that floors its wings in the off-season and the bakery idling at ₹150 all keep paying their fixed costs, and all return when prices recover. Exit means selling the oven and surrendering the lease — a long-run decision with a long-run threshold. Blurring the two is the classic exam-style slip.',
    },
    { kind: 'heading', text: 'Shutdown Versus Exit' },
    {
      kind: 'para',
      text: 'In the long run, nothing is fixed. The lease expires, the oven can be sold, the owner can take her old salary back — every cost becomes avoidable, so every cost must be earned. The exit rule follows: exit if the price stays below average total cost. For the bakery the threshold is the ATC minimum, ₹580. A price persistently below ₹580 cannot keep the whole enterprise alive, however neatly the short-run arithmetic covers the variable bill.',
    },
    {
      kind: 'para',
      text: 'Put the zones together. Above ₹580 the bakery earns a true profit and stays. Between ₹333.33 and ₹580 — where ₹400 sits — it bakes at a loss smaller than its fixed cost: it endures a bad week, watches the price, and exits if the bad price turns out to be the permanent price. Below ₹333.33 it idles, losing exactly ₹1,000 a day; if the price never climbs back above ₹333.33, it exits with the ovens cold. Temporary shutdown is a night\'s decision made on variable cost; exit is a life decision made on total cost.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Marshall\'s Two Horizons',
      text: 'The short-run, long-run split that powers this lesson is Alfred Marshall\'s, set out in his Principles of Economics (1890). The short run is the horizon over which some commitments are locked; the long run is the horizon over which all of them can be renegotiated. The cost curves of lesson 6.1 and the two thresholds of this one are Marshall\'s apparatus, still at work a century on.',
    },
    {
      kind: 'example',
      title: 'A good season: the price hits ₹600',
      steps: [
        'Set up: at ₹600 the bakery produces while MC stays at or below ₹600 — through the sixth loaf, whose MC is exactly ₹600; the seventh (₹700) is uncovered, and Q = 5 ties because the sixth breaks even.',
        'Compute revenue: 600 × 6 = ₹3,600.',
        'Take cost from the table: TC at Q = 6 is ₹3,500.',
        'Compute profit: 3,600 − 3,500 = +₹100, the first positive profit of the lesson.',
        'Check the long-run test: ₹600 exceeds the ATC minimum of ₹580, so the bakery stays in the trade; at a price of ₹560 profit would be negative and exit would loom.',
        'Hence at ₹600 the bakery bakes six loaves, earns ₹100, and stays.',
      ],
      answer: 'At ₹600: Q* = 6, profit +₹100, and the bakery stays (₹600 is above minimum ATC of ₹580).',
    },
    {
      kind: 'formula',
      name: 'Profit',
      latex: '\\pi = TR - TC = P \\times Q - TC',
      note: 'Revenue minus total cost at the chosen output; the bakery\'s nightly scorecard.',
    },
    {
      kind: 'formula',
      name: 'Short-Run Shutdown Rule',
      latex: 'P < AVC_{\\text{min}} \\Rightarrow \\text{shut down}',
      note: 'Below minimum average variable cost, idling (and losing only fixed cost) beats every positive output; the bakery\'s shutdown price is ₹333.33.',
    },
    {
      kind: 'formula',
      name: 'Long-Run Exit Rule',
      latex: 'P < ATC_{\\text{min}} \\Rightarrow \\text{exit}',
      note: 'If the price stays below minimum average total cost (₹580 for the bakery), the enterprise cannot be sustained; exit in the long run.',
    },
    { kind: 'heading', text: 'The Seed of the Supply Curve' },
    {
      kind: 'para',
      text: 'Why did the supply curve of Chapter 1 slope upward? The bakery\'s MC column has been the answer all along. Every price picks out a quantity: walk up the marginal column and stop at the first unit the price fails to cover. At ₹333.33 the bakery offers three loaves, at ₹400 four, at ₹500 five, at ₹600 six, at ₹700 seven — and at anything below ₹333.33, nothing at all. Price up, quantity up: traced one unit at a time, that is a supply curve.',
    },
    {
      kind: 'list',
      marker: 'disc',
      items: [
        'At ₹333.33 — the shutdown price — the bakery supplies 3 loaves.',
        'At ₹400 it supplies 4 loaves.',
        'At ₹500 it supplies 5 loaves.',
        'At ₹600 it supplies 6 loaves.',
        'At ₹700 it supplies 7 loaves.',
        'Below ₹333.33 it supplies nothing at any price.',
      ],
    },
    {
      kind: 'para',
      text: 'The firm\'s supply curve is therefore its marginal cost curve above the AVC minimum: the rising stretch of MC, with everything below the ₹333.33 floor chopped off, because down there the firm\'s answer to every price is zero. Add many firms — bakeries, tailors, dairies — each riding its own MC column above its own floor, and the market supply curve of Chapter 1 emerges as the sum of all those segments. The aggregation belongs to Microeconomics; the seed is fully grown here: one firm, one rising MC, one shutdown floor.',
    },
    {
      kind: 'derivation',
      title: 'The Supply Curve Is the Marginal Curve',
      statement: 'The quantity a price-taking firm supplies at each price is read off its MC curve above minimum AVC.',
      steps: [
        {
          label: 'Fix a price',
          formula: 'P \\ge AVC_{\\text{min}}',
          explanation: 'Any lower price supplies nothing — that is the shutdown floor.',
        },
        {
          label: 'Choose output',
          formula: 'MC(Q^*) = P',
          explanation: 'Produce while the price covers marginal cost and stop where it stops covering.',
        },
        {
          label: 'Vary the price',
          formula: 'P \\to Q^*(P)',
          explanation: 'Each price maps to one quantity along the MC column, and a higher price maps to a higher quantity because MC rises.',
        },
      ],
      result: 'The mapping $Q^*(P)$ is exactly the firm\'s supply curve: its MC curve above minimum AVC — price rises, quantity supplied rides up MC.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two Chapters Lock Together',
      text: 'Chapter 1 asserted that supply curves slope upward; this chapter shows where the slope comes from — the rising marginal cost of piling variable inputs onto a fixed oven. Diminishing returns in lesson 6.1 become the upward slope of supply in Chapter 1. When one result explains another, the model is earning its keep.',
    },
    {
      kind: 'para',
      text: 'The road ahead turns to market structures — perfect competition first, then monopoly and the ground between — and in every one of them the firm still walks its MC column asking the same question: does the price cover the next unit? The two thresholds met here, ₹333.33 and ₹580, will reappear under their formal names: the shutdown price and the break-even price.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Profit', def: 'Revenue minus total cost, π = TR − TC; a negative profit is a loss, and a loss can still be the best available night.' },
        { term: 'Total revenue', def: 'Price times quantity, TR = P × Q, for a firm that takes the price as given.' },
        { term: 'Price taker', def: 'A firm that accepts the market price as given and chooses only its quantity; the bakery in this chapter is one.' },
        { term: 'Shutdown rule', def: 'Short-run rule: operate only if the price covers average variable cost; below minimum AVC, produce nothing and lose only the fixed cost.' },
        { term: 'Shutdown price', def: 'The minimum of average variable cost — ₹333.33 for the bakery; below it the firm idles.' },
        { term: 'Sunk cost', def: 'A cost already incurred and unrecoverable, like the day\'s rent once the day has begun; it has no vote in forward-looking decisions.' },
        { term: 'Short run', def: 'The horizon over which at least one commitment is locked, so fixed cost is unavoidable; the bakery\'s day is one.' },
        { term: 'Long run', def: 'The horizon over which all commitments can be changed — every cost becomes variable and avoidable.' },
        { term: 'Exit', def: 'Permanently leaving the industry — selling the oven, surrendering the lease; chosen when the price stays below minimum ATC.' },
        { term: 'Break-even price', def: 'The minimum of average total cost — ₹580 for the bakery; at this price profit is exactly zero.' },
        { term: 'Firm\'s supply curve', def: 'The firm\'s MC curve above minimum AVC: each price maps to the quantity whose marginal cost it just covers.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'At a market price of ₹400, the bakery\'s best output is:',
          options: ['5 loaves, where average total cost is lowest', '4 loaves, where marginal cost equals the price', '3 loaves, where average variable cost is lowest', '0 loaves, because profit is negative'],
          answer: 1,
          explain: 'The bakery produces every unit whose MC the price covers: units 1 to 4 cost ₹400 or less each, while the fifth costs ₹500 against a ₹400 price. So Q* = 4, where MC = ₹400 = price. The ATC minimum (Q = 5) and the AVC minimum (Q = 3) answer different questions, and a negative profit alone does not decide the shutdown question — ₹400 sits above the ₹333.33 shutdown price.',
        },
        {
          q: 'At a price of ₹150, the bakery should:',
          options: ['Produce 3 loaves, where AVC is at its minimum', 'Produce as long as revenue covers part of fixed cost', 'Shut down and lose ₹1,000', 'Exit the industry immediately'],
          answer: 2,
          explain: '₹150 is below minimum AVC (₹333.33), so no output covers its own variable cost: producing 3 loaves would bring in ₹450 against ₹1,000 of variable cost and deepen the loss to ₹1,550, while idling loses exactly the fixed ₹1,000. Exit is a long-run decision and is not forced by one bad night.',
        },
        {
          q: 'Why does fixed cost have no say in the short-run shutdown decision?',
          options: ['Because fixed cost is zero in the short run', 'Because fixed cost is sunk — paid whether or not the firm produces', 'Because fixed cost is always smaller than variable cost', 'Because fixed cost is spread over more units as output rises'],
          answer: 1,
          explain: 'The day\'s ₹1,000 rent is owed at every output, so it appears in both alternatives and cancels out of the operate-or-idle comparison: the decision turns on whether revenue covers variable cost. Fixed cost is not zero — it is unavoidable. Its size and its spreading matter for averages and for the long run, not for tonight\'s choice.',
        },
        {
          q: 'The price has been ₹540 for months with no sign of recovery. The bakery should:',
          options: ['Shut down tonight and reopen if the price ever exceeds ₹333.33', 'Operate every night because ₹540 covers minimum AVC, and exit because ₹540 stays below minimum ATC', 'Operate and stay, because ₹540 covers minimum AVC', 'Exit tonight, because profit is negative'],
          answer: 1,
          explain: '₹540 sits between the two thresholds: above the shutdown price of ₹333.33, so the ovens run and each night loses less than the ₹1,000 fixed cost (at Q* = 5 the loss is ₹200); but below the break-even price of ₹580, so with no recovery in sight the enterprise cannot cover total cost and exits in the long run. Exiting tonight confuses a night\'s decision with a life decision — a negative profit tonight still beats idling at ₹540.',
        },
        {
          q: 'The firm\'s supply curve is:',
          options: ['Its ATC curve above minimum AVC', 'Its MC curve above minimum AVC', 'Its AVC curve above minimum ATC', 'Its MC curve at every price'],
          answer: 1,
          explain: 'Each price picks the quantity where MC equals it, so supply rides up the MC column — but only above the ₹333.33 shutdown price; at prices below that floor the firm supplies nothing. Averages never answer the how-much question; that is marginal cost\'s job.',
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
              q: 'The price rises to ₹500. Find the bakery\'s best output and its profit, and say whether the ovens run tonight.',
              solution: [
                'Set up: produce while MC stays at or below ₹500 — through the fifth loaf, whose MC is exactly ₹500; the sixth (₹600) is uncovered.',
                'Compute revenue: 500 × 5 = ₹2,500.',
                'Take cost from the table: TC at Q = 5 is ₹2,900.',
                'Compute profit: 2,500 − 2,900 = −₹400 (Q = 4 ties, since the fifth loaf breaks even).',
                'Check the shutdown test: ₹500 exceeds minimum AVC of ₹333.33, so the ₹400 loss is smaller than the ₹1,000 idle loss — the ovens run.',
                'Hence best output 5 loaves, loss ₹400, and operating is correct.',
              ],
              answer: 'At ₹500: Q* = 5, profit −₹400, operate (the loss is below the ₹1,000 floor).',
            },
            {
              q: 'Compute the bakery\'s shutdown price and its break-even price from the cost table, and state what happens at each.',
              solution: [
                'Take the shutdown price: the minimum of AVC — ₹333.33 at Q = 3.',
                'Take the break-even price: the minimum of ATC — ₹580 at Q = 5.',
                'Check what ₹333.33 achieves: revenue of 3 × 333.33 equals the ₹1,000 of variable cost exactly, so operating adds nothing to the ₹1,000 fixed loss — the bakery is indifferent.',
                'Check what ₹580 achieves: revenue of 580 × 5 = ₹2,900 equals total cost, so profit is exactly zero.',
                'Hence below ₹333.33 the ovens idle; between the two prices the bakery operates at a loss; at ₹580 it breaks even; persistently below ₹580 it exits in the long run.',
              ],
              answer: 'Shutdown price ₹333.33 (minimum AVC); break-even price ₹580 (minimum ATC); between them the firm operates at a loss smaller than its fixed cost.',
            },
            {
              q: 'A night cinema\'s fixed cost is ₹12,000; every ticket sold costs ₹90 in variable cost. The ticket price is ₹100 and it expects 80 viewers. Should it open tonight? What changes if the price drops to ₹80?',
              solution: [
                'Set up the variable test at ₹100: the price exceeds the ₹90 variable cost per ticket, so each viewer contributes ₹10.',
                'Compute: 80 viewers give revenue of ₹8,000 against variable cost of ₹7,200, a ₹800 contribution that trims the nightly loss to 12,000 − 800 = ₹11,200.',
                'Compare with idling: closed, the loss is the full ₹12,000 — opening is better by ₹800.',
                'Now at ₹80: each viewer adds ₹80 of revenue but ₹90 of cost, a ₹10 wound per head, so 80 viewers deepen the loss to 12,000 + 800 = ₹12,800.',
                'Hence open at ₹100 with a loss of ₹11,200; stay dark at ₹80, since ₹80 is below the ₹90 variable cost per ticket.',
              ],
              answer: 'Open at ₹100 (loss ₹11,200, not ₹12,000); shut down at ₹80 (₹80 is below AVC of ₹90 per ticket).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'From the bakery\'s cost table, read off the quantity supplied at the prices ₹333.33, ₹400, ₹500, ₹600 and ₹700, and describe the curve these points trace.',
              solution: [
                'Fix the rule: supply the units whose MC the price covers, provided the price clears minimum AVC.',
                'Take each price in turn: ₹333.33 covers MC through the third loaf (the fourth costs ₹400), ₹400 through the fourth, ₹500 through the fifth, ₹600 through the sixth and ₹700 through the seventh.',
                'List the pairs: ₹333.33 → 3, ₹400 → 4, ₹500 → 5, ₹600 → 6, ₹700 → 7 loaves.',
                'Check the floor: all five prices sit at or above minimum AVC, so all five are supply points; any price below ₹333.33 maps to zero.',
                'Hence the points ride up the MC column: the firm\'s supply curve is its MC curve above the ₹333.33 shutdown floor.',
              ],
              answer: '3, 4, 5, 6 and 7 loaves at ₹333.33, ₹400, ₹500, ₹600 and ₹700 — the MC curve above the ₹333.33 floor, i.e. the supply seed.',
              figures: [
                {
                  caption: 'The bakery\'s price–quantity ladder: at ₹333 it supplies 3 loaves, at ₹400 four, at ₹500 five, at ₹600 six, at ₹700 seven — the dots ride up the MC curve above the ₹333 shutdown floor, which is exactly the supply curve.',
                  svg: '<svg width="100%" viewBox="0 0 480 300" role="img" aria-label="Price and quantity pairs riding up the marginal cost curve above the shutdown floor at 333 rupees."><rect x="0" y="0" width="480" height="300" fill="#ffffff"/><line x1="50" y1="35" x2="50" y2="250" stroke="#1e293b" stroke-width="1.6"/><line x1="50" y1="250" x2="460" y2="250" stroke="#1e293b" stroke-width="1.6"/><text x="44" y="254" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">0</text><text x="44" y="204" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">200</text><text x="44" y="154" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">400</text><text x="44" y="104" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">600</text><text x="44" y="54" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">800</text><line x1="60" y1="250" x2="60" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="100" y1="250" x2="100" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="140" y1="250" x2="140" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="180" y1="250" x2="180" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="220" y1="250" x2="220" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="260" y1="250" x2="260" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="300" y1="250" x2="300" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="340" y1="250" x2="340" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="380" y1="250" x2="380" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="420" y1="250" x2="420" y2="256" stroke="#1e293b" stroke-width="1.2"/><line x1="460" y1="250" x2="460" y2="256" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">0</text><text x="100" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">1</text><text x="140" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">2</text><text x="180" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">3</text><text x="220" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">4</text><text x="260" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">5</text><text x="300" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">6</text><text x="340" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">7</text><text x="380" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">8</text><text x="420" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">9</text><text x="460" y="268" font-size="10.5" fill="#1e293b" text-anchor="middle" font-family="sans-serif">10</text><text x="255" y="290" font-size="11" fill="#1e293b" text-anchor="middle" font-family="sans-serif">Q (loaves per day)</text><text x="18" y="142" font-size="11" fill="#1e293b" text-anchor="middle" font-family="sans-serif" transform="rotate(-90 18 142)">P (₹ per loaf)</text><polyline points="80,150 120,175 160,175 200,150 240,125 280,100 320,75 360,50" fill="none" stroke="#7c3aed" stroke-width="2.2"/><line x1="50" y1="166.7" x2="460" y2="166.7" stroke="#334155" stroke-width="1.8" stroke-dasharray="7 5"/><text x="456" y="184" font-size="10.5" fill="#334155" text-anchor="end" font-family="sans-serif">min AVC = ₹333.33 (the shutdown floor)</text><circle cx="180" cy="166.7" r="4" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><circle cx="220" cy="150" r="4" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><circle cx="260" cy="125" r="4" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><circle cx="300" cy="100" r="4" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><circle cx="340" cy="75" r="4" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><text x="172" y="142" font-size="10.5" fill="#1e293b" text-anchor="end" font-family="sans-serif">₹333 → 3</text><text x="348" y="80" font-size="10.5" fill="#1e293b" font-family="sans-serif">₹700 → 7</text><text x="360" y="30" font-size="11.5" font-weight="bold" fill="#7c3aed" font-family="sans-serif">MC</text></svg>',
                },
              ],
            },
            {
              q: 'A rival claims the bakery should shut down at ₹400 \'because profit is negative\'. Set out the exact comparison that settles the question.',
              solution: [
                'Set up the alternative to operating: idling at Q = 0 loses the fixed ₹1,000.',
                'Take the operating loss at the best output: Q* = 4 gives revenue ₹1,600 against total cost ₹2,400, a loss of ₹800.',
                'Split the ₹800: revenue covers the ₹1,400 of variable cost with ₹200 left over, so the loss is 1,000 − 200 = ₹800.',
                'Compare: −₹800 against −₹1,000 — operating is ₹200 better, because the fixed cost is paid either way and only the variable comparison (₹1,600 against ₹1,400) decides.',
                'Hence the shutdown test is price against minimum AVC (₹400 above ₹333.33), not profit against zero; the sign of profit never settles a short-run question.',
              ],
              answer: 'Operating loses ₹800, idling loses ₹1,000; the ₹200 gap is why the ovens run — profit\'s sign is not the shutdown test.',
            },
            {
              q: 'For each price, give tonight\'s verdict and the long-run verdict for the bakery: (i) ₹250, (ii) ₹400, (iii) ₹600, (iv) ₹580.',
              solution: [
                'Split the thresholds first: shutdown price ₹333.33, break-even price ₹580.',
                'Take ₹250: below minimum AVC, so idle tonight (loss ₹1,000); it is also below ₹580, so exit if it persists.',
                'Take ₹400: above ₹333.33, so operate at Q* = 4 losing ₹800; still below ₹580, so exit if ₹400 becomes permanent.',
                'Take ₹600: above both thresholds, so operate at Q* = 6 earning ₹100 and stay in the trade.',
                'Take ₹580: exactly the break-even price — operate at Q* = 5 with zero profit, and stay, indifferent at the margin between staying and leaving.',
                'Hence: idle and exit if permanent; operate and exit if permanent; operate and stay; operate at zero profit and stay.',
              ],
              answer: '(i) shut down, exit if permanent; (ii) operate, exit if permanent; (iii) operate, stay; (iv) operate at zero profit, stay.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-the-structure-census',
  number: '6.3',
  title: 'The Structure Census',
  concepts: [
    'Market structure',
    'Perfect competition',
    'Monopolistic competition',
    'Oligopoly and interdependence',
    'Monopoly and barriers to entry',
    'Price-taker and price-maker',
    'Four-firm concentration ratio',
  ],
  objectives: [
    'Classify a market into one of four structures using the census features: sellers, price control, entry and product type.',
    'Explain why a price-taker cannot lift price while a price-maker can.',
    'Describe what interdependence means for a few large sellers.',
    'Compute and read a four-firm concentration ratio from market shares.',
    'Say why the welfare arithmetic of Chapter 5 leans on the competitive benchmark.',
  ],
  prerequisites: ['fecon-the-cost-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'In Lessons 6.1 and 6.2 you ran a bakery, and every number came from inside the firm: the ₹1,000 of fixed cost, the flour bills, the shutdown arithmetic. But no firm lives alone: it lives among rivals and would-be rivals, and that neighbourhood decides how much say it has over its own price. This lesson takes a census of that neighbourhood: who sells, how much power each has over price, and how tightly the gates of entry are locked.',
    },
    { kind: 'heading', text: 'How to Read a Market: Four Questions' },
    {
      kind: 'para',
      text: 'Economists read a market the way a census officer reads a household: by a fixed list of questions, asked in the same order every time. How many sellers? How much control over price? How easy is entry? What type of product? Every structure is a different bundle of answers to these four questions. Two markets can sell the same good — bread, say — and still be different economic worlds, because their answers differ.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Market Structure',
      text: '**Market structure** is said to be the competitive character of the neighbourhood in which a firm sells, read through four features: the number of sellers, control over price, ease of entry, and type of product. Thus, classifying a market means fixing the seller count, price control, entry condition and product type together — no single feature does the job alone.',
    },
    {
      kind: 'para',
      text: 'Why these four and not the size of the firms or the city they sit in? Because these four drive everything downstream: price control decides how a firm prices, ease of entry decides whether an attractive profit survives, and product type decides whether buyers can switch sellers at no cost. Keep the four questions on the tip of your tongue:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'How many sellers are there, and how small is each next to the whole market?',
        'How much control does any one seller have over the price it charges?',
        'How easily can a new seller enter — are the gates open, costly, or locked?',
        'Is the product identical across sellers, or differentiated in the eyes of buyers?',
      ],
    },
    {
      kind: 'para',
      text: 'The four standard structures are four repeat answers to this questionnaire — the census map below lays them side by side. Notice how the features move together: as sellers shrink in number, control over price grows and the gates swing shut.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — The census map: four market structures, each read by the same four features (sellers, product, price control, entry), with an everyday example in each box. Notice how the features move together from the top-left box to the bottom-right.',
      svg: '<svg viewBox="0 0 780 428" width="100%" role="img" aria-label="Census map of four market structures showing sellers, product, price control, entry and an everyday example for each" font-family="system-ui, sans-serif"><rect x="10" y="10" width="376" height="196" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="26" y="42" font-size="16" font-weight="bold" fill="#1e293b">Perfect competition</text><line x1="26" y1="54" x2="370" y2="54" stroke="#64748b" stroke-width="1.2"/><text x="26" y="82" font-size="12.5" fill="#1e293b">Sellers: very many, each small</text><text x="26" y="104" font-size="12.5" fill="#1e293b">Product: identical, the same good</text><text x="26" y="126" font-size="12.5" fill="#1e293b">Price control: none — a price-taker</text><text x="26" y="148" font-size="12.5" fill="#1e293b">Entry: free and easy</text><text x="26" y="180" font-size="12.5" font-weight="bold" fill="#334155">Think: wheat growers, vegetable stalls</text><rect x="394" y="10" width="376" height="196" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="410" y="42" font-size="16" font-weight="bold" fill="#1e293b">Monopolistic competition</text><line x1="410" y1="54" x2="754" y2="54" stroke="#64748b" stroke-width="1.2"/><text x="410" y="82" font-size="12.5" fill="#1e293b">Sellers: many</text><text x="410" y="104" font-size="12.5" fill="#1e293b">Product: differentiated — branded, styled</text><text x="410" y="126" font-size="12.5" fill="#1e293b">Price control: a little — a price-searcher</text><text x="410" y="148" font-size="12.5" fill="#1e293b">Entry: easy</text><text x="410" y="180" font-size="12.5" font-weight="bold" fill="#334155">Think: restaurants, tailors, sweets shops</text><rect x="10" y="222" width="376" height="196" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="26" y="254" font-size="16" font-weight="bold" fill="#1e293b">Oligopoly</text><line x1="26" y1="266" x2="370" y2="266" stroke="#64748b" stroke-width="1.2"/><text x="26" y="294" font-size="12.5" fill="#1e293b">Sellers: a few, each large</text><text x="26" y="316" font-size="12.5" fill="#1e293b">Product: identical or heavily branded</text><text x="26" y="338" font-size="12.5" fill="#1e293b">Price control: limited — each move watched</text><text x="26" y="360" font-size="12.5" fill="#1e293b">Entry: hard — capital, licences, routes</text><text x="26" y="392" font-size="12.5" font-weight="bold" fill="#334155">Think: telecom operators, airlines, cement</text><rect x="394" y="222" width="376" height="196" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="410" y="254" font-size="16" font-weight="bold" fill="#1e293b">Monopoly</text><line x1="410" y1="266" x2="754" y2="266" stroke="#64748b" stroke-width="1.2"/><text x="410" y="294" font-size="12.5" fill="#1e293b">Sellers: one</text><text x="410" y="316" font-size="12.5" fill="#1e293b">Product: unique, no close substitute</text><text x="410" y="338" font-size="12.5" fill="#1e293b">Price control: substantial — a price-maker</text><text x="410" y="360" font-size="12.5" fill="#1e293b">Entry: blocked</text><text x="410" y="392" font-size="12.5" font-weight="bold" fill="#334155">Think: water utility, patented medicine</text></svg>',
    },
    { kind: 'heading', text: 'Perfect Competition: A World of Price-Takers' },
    {
      kind: 'para',
      text: 'The first structure is the benchmark. A perfectly competitive market has very many small sellers of an identical good, free entry, and therefore no control over price at all. Think of wheat growers at harvest time, or the hundreds of stalls in a large vegetable mandi: the bhindi is indistinguishable, and every buyer sees every price. A grower who asks even a rupee above the going rate sells nothing — buyers step one stall over and buy the identical good cheaper. Such a seller is a price-taker.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Price-Taker',
      text: '**Price-taker** is said to be a seller whose share of the market is so small that it must accept the going price as given. Thus, if $n$ equal sellers serve the market, each holds $\\frac{100}{n}\\%$, and as $n$ grows large this share shrinks towards zero — and with it, all power over price.',
    },
    {
      kind: 'para',
      text: 'For example, sellers in the following registers behave almost as price-takers:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'a wheat grower selling into the wholesale grain market at the posted rate;',
        'a vegetable stall in a large evening mandi, surrounded by identical stalls;',
        'a small dairy farmer pouring milk into the village cooperative at the announced price.',
      ],
    },
    {
      kind: 'derivation',
      title: 'Why Many Equal Sellers Cannot Move Price',
      statement: 'How a growing crowd of equal sellers strips each one of power over price.',
      steps: [
        {
          label: 'Divide the market',
          formula: 'q_i = \\frac{Q}{n}',
          explanation: 'Suppose $n$ equal sellers share the market output $Q$; each sells $Q/n$.',
        },
        {
          label: 'Convert to a share',
          formula: 's_i = \\frac{q_i}{Q} = \\frac{100}{n} \\%',
          explanation: 'Each seller\'s share of the market is 100 over $n$ percent.',
        },
        {
          label: 'Let the crowd grow',
          formula: 'n = 5 \\Rightarrow s_i = 20\\%, \\quad n = 100 \\Rightarrow s_i = 1\\%',
          explanation: 'With five equal sellers each holds a fifth; with a hundred, each holds one percent.',
        },
        {
          label: 'Take the limit',
          formula: 'n \\to \\infty \\Rightarrow s_i \\to 0\\%',
          explanation: 'As sellers become very many, the share of any one vanishes.',
        },
      ],
      result: 'Thus, $\\frac{100}{n} \\to 0\\%$ as $n$ grows large: each seller becomes negligible and must accept the going price — the price-taker condition.',
    },
    {
      kind: 'para',
      text: 'A word of restraint. The full theory of perfect competition — how supply curves are built from marginal cost, how entry grinds profit down — belongs to Microeconomics; here we need only the census row: many sellers, identical good, easy entry, no price control — the benchmark against which the rest of this chapter is read.',
    },
    { kind: 'heading', text: 'Monopolistic Competition: Many Sellers, Different Products' },
    {
      kind: 'para',
      text: 'The second structure changes one answer — the product. In monopolistic competition there are still many sellers and entry is still easy, but each seller\'s product is differentiated: not a different good, but the same good dressed differently — by location, quality, name or service. Restaurants, tailors and local sweets shops are the classic Indian registers. Two mithai shops on one street sell almost the same laddoo: one carries the family name, the other has the corner location.',
    },
    {
      kind: 'para',
      text: 'Differentiation hands the seller a little pricing power. Because some buyers prefer this shop — it is nearer, or faster, or simply familiar — a small price rise does not empty it the way it would a wheat grower\'s stall. The seller is a price-searcher on a small scale: it chooses its own price, but the choice is hemmed in by near-identical rivals one lane away. Easy entry is what keeps the little power honest.',
    },
    {
      kind: 'example',
      title: 'Why the canteen chai stall can charge ₹2 more than the cart outside campus',
      steps: [
        'Take two sellers of cutting chai: the canteen stall at ₹14 a cup, and the cart at the gate at ₹12.',
        'The good is nearly identical, but the canteen adds seating, shade and a three-minute walk saved — its product is differentiated.',
        'Some buyers value that difference by more than ₹2, so a rise to ₹14 does not cost the canteen all its customers: it has a little control over price.',
        'Now suppose the canteen\'s margin turns fat: a second stall opens inside the gate. Easy entry caps the control.',
        'Hence differentiation gives a little pricing power, and easy entry keeps it small — the signature of monopolistic competition.',
      ],
      answer: 'Differentiation gives the canteen limited control over price; easy entry caps it.',
    },
    { kind: 'heading', text: 'Oligopoly: A Few Watchful Sellers' },
    {
      kind: 'para',
      text: 'The third structure changes the seller count drastically. An oligopoly is a market with a few large sellers — few enough that each one matters. Telecom operators, airlines and cement are the standard Indian examples: a handful of operators carry most subscribers, a few airlines fly the busy routes, a few producers run most cement capacity. Because there are so few, no firm can ignore the others.',
    },
    {
      kind: 'para',
      text: 'This watching is the heart of the structure. **Interdependence** means that each firm\'s best move depends on what its rivals do in response. When one telecom operator cuts its tariffs, it gains subscribers only if the others hold their prices — but they rarely do; they match the cut within days, and everyone carries more subscribers at lower rates. So before moving, each firm asks not "what is best for me?" but "what is best for me given what they will do about it?" Decisions become strategic: firms signal, watch, match, and occasionally coordinate quietly. That is the essence of oligopoly: behaviour — not just the census row — looks different here.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why Interdependence Is a Big Deal',
      text: 'Interdependence is the seed of game theory — the study of moves and countermoves, which Microeconomics develops fully. The census point: once sellers are few, each must anticipate the others, so prices and behaviour follow strategy, not just cost curves.',
    },
    {
      kind: 'para',
      text: 'Entry into an oligopoly is hard, for visible reasons: a new telecom operator needs spectrum and towers; a new airline needs aircraft, slots and crews; a new cement plant needs a kiln, a quarry and a rail siding. The product may be near-identical (cement is cement) or heavily branded (airlines sell the same seat dressed in loyalty programmes). Either way, the incumbents watch one another — on price, on routes, on rollout speed.',
    },
    { kind: 'heading', text: 'Monopoly: One Seller Behind a Locked Gate' },
    {
      kind: 'para',
      text: 'The fourth structure is the extreme row of the census: a single seller of a good with no close substitute, protected by blocked entry. The local water utility is the cleanest example — one network of pipes, and no household can ring a rival supplier. A patented medicine is the other classic: you met it in the case study of Lesson 1.6, where the patent gave one maker the sole right to produce the drug for years. The patent is a legal barrier; the pipe network is a natural one.',
    },
    {
      kind: 'para',
      text: 'Because entry is blocked and the good has no close substitute, the monopolist is a price-maker: it does not accept a market price — it sets one, choosing a point along its demand curve. If it raises price it loses some customers — but not all, the way a wheat grower would. Barriers come in three familiar kinds: legal (patents, licences), natural (the cost of duplicating a pipe or rail network), and control of a key input.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Not Every Big Shop Is a Monopoly',
      text: 'Monopoly is not "one big firm": it is one seller of a good with no close substitute behind blocked entry. A lone large sweets shop with rivals free to open next month is not a monopoly — entry is open and substitutes exist. Check the four features first.',
    },
    { kind: 'heading', text: 'The Census Table' },
    {
      kind: 'para',
      text: 'The whole lesson fits in one table. Read it column by column: as you move down the rows, sellers shrink in number, control over price grows, and the gates of entry swing shut. The examples are everyday Indian registers.',
    },
    {
      kind: 'table',
      caption: 'The structure census: the four market structures read by their defining features.',
      head: ['Structure', 'Sellers', 'Control over price', 'Ease of entry', 'Product', 'Everyday example'],
      rows: [
        ['Perfect competition', 'Very many, each small', 'None — price-taker', 'Free and easy', 'Identical', 'Wheat growers, vegetable stalls in a mandi'],
        ['Monopolistic competition', 'Many', 'A little — price-searcher', 'Easy', 'Differentiated', 'Restaurants, tailors, local sweets shops'],
        ['Oligopoly', 'A few, each large', 'Limited but strategic — rivals react', 'Hard: capital, licences', 'Identical or branded', 'Telecom operators, airlines, cement'],
        ['Monopoly', 'One', 'Substantial — price-maker', 'Blocked', 'Unique, no close substitute', 'The local water utility, a patented medicine'],
      ],
    },
    {
      kind: 'para',
      text: 'Treat the rows as a first-pass lens, not guarded walls. Real markets sit between rows and drift across them: a lone pharmacy enjoys monopoly power until the second one opens; airlines on a busy route act like oligopolists until a fare war starts. The census tells you which row to read first, and it is the features — never the example column — that you should cite.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — The structure spectrum: from very many sellers to one seller, with the four structures placed along the band. The upper arrow marks the price-control gradient; the lower arrow marks the entry gradient from open gates to locked ones.',
      svg: '<svg viewBox="0 0 780 400" width="100%" role="img" aria-label="Spectrum from very many sellers to one seller with the four structures placed and the price-control and entry gradients marked" font-family="system-ui, sans-serif"><defs><marker id="spA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker><marker id="spB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#334155"/></marker></defs><line x1="70" y1="86" x2="700" y2="86" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#spA)"/><text x="390" y="58" font-size="13.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">Control over price grows</text><text x="70" y="108" font-size="11.5" fill="#64748b" text-anchor="start">none — price-taker</text><text x="710" y="108" font-size="11.5" fill="#7c3aed" text-anchor="end">substantial — price-maker</text><line x1="60" y1="220" x2="720" y2="220" stroke="#1e293b" stroke-width="3"/><circle cx="105" cy="220" r="9" fill="#2563eb" stroke="#1e293b" stroke-width="1.6"/><circle cx="295" cy="220" r="9" fill="#2563eb" stroke="#1e293b" stroke-width="1.6"/><circle cx="485" cy="220" r="9" fill="#2563eb" stroke="#1e293b" stroke-width="1.6"/><circle cx="675" cy="220" r="9" fill="#2563eb" stroke="#1e293b" stroke-width="1.6"/><text x="105" y="192" font-size="13.5" font-weight="bold" fill="#1e293b" text-anchor="middle">Perfect competition</text><text x="295" y="192" font-size="13.5" font-weight="bold" fill="#1e293b" text-anchor="middle">Monopolistic competition</text><text x="485" y="192" font-size="13.5" font-weight="bold" fill="#1e293b" text-anchor="middle">Oligopoly</text><text x="675" y="192" font-size="13.5" font-weight="bold" fill="#1e293b" text-anchor="middle">Monopoly</text><text x="105" y="248" font-size="11.5" fill="#334155" text-anchor="middle">wheat, vegetable mandi</text><text x="295" y="248" font-size="11.5" fill="#334155" text-anchor="middle">restaurants, tailors</text><text x="485" y="248" font-size="11.5" fill="#334155" text-anchor="middle">telecom, airlines</text><text x="675" y="248" font-size="11.5" fill="#334155" text-anchor="middle">water utility</text><text x="60" y="272" font-size="11.5" fill="#64748b" text-anchor="start">very many sellers</text><text x="720" y="272" font-size="11.5" fill="#64748b" text-anchor="end">one seller</text><text x="390" y="316" font-size="13.5" font-weight="bold" fill="#334155" text-anchor="middle">Ease of entry: open gates to locked gates</text><line x1="70" y1="336" x2="700" y2="336" stroke="#334155" stroke-width="2.4" marker-end="url(#spB)"/><text x="70" y="360" font-size="11.5" fill="#334155" text-anchor="start">entry easy</text><text x="710" y="360" font-size="11.5" fill="#334155" text-anchor="end">entry blocked</text></svg>',
    },
    {
      kind: 'para',
      text: 'The spectrum diagram above adds the two gradients the table hides. Read the top arrow: price control grows as you move right, from a stall that cannot lift a rupee to a utility that sets its own tariff. Read the bottom arrow: entry slides from open to blocked over the same stretch. Two gradients, one fact — the fewer the sellers, the more each one matters.',
    },
    { kind: 'heading', text: 'Counting Sellers Honestly: The Four-Firm Concentration Ratio' },
    {
      kind: 'para',
      text: 'So far the census has been qualitative: "very many", "a few". The standard way to put a number on crowdedness is to add the market shares of the four largest sellers. This four-firm concentration ratio turns the seller-count question into arithmetic — the one number this lesson asks you to compute.',
    },
    {
      kind: 'formula',
      name: 'Four-firm concentration ratio',
      latex: 'CR_4 = s_1 + s_2 + s_3 + s_4',
      note: 'where $s_1, s_2, s_3, s_4$ are the shares (in %) of the four largest sellers; a high $CR_4$ reads as tight, oligopoly-leaning.',
    },
    {
      kind: 'derivation',
      title: 'Reading Crowdedness From Market Shares',
      statement: 'How the four-firm concentration ratio is assembled from shares, and how to read the result.',
      steps: [
        {
          label: 'Take the shares of the top four',
          formula: 's_1 = 22,\\quad s_2 = 18,\\quad s_3 = 15,\\quad s_4 = 12',
          explanation: 'Suppose, as an assumed register, the four largest sellers in a telecom-like market hold 22%, 18%, 15% and 12%.',
        },
        {
          label: 'Add them',
          formula: 'CR_4 = 22 + 18 + 15 + 12 = 67',
          explanation: 'Summing the top four shares gives their joint grip on the market.',
        },
        {
          label: 'Contrast a spread market',
          formula: 'CR_4 = 4 + 3 + 3 + 2 = 12',
          explanation: 'Suppose instead the four largest sweets-shop chains hold only 4%, 3%, 3% and 2% — together they barely matter.',
        },
        {
          label: 'Read the pair',
          formula: '67\\% \\ \\text{versus} \\ 12\\%',
          explanation: 'A ratio in the high double digits says a few sellers matter; in the teens, none does. The first market leans oligopoly, the second competitive.',
        },
      ],
      result: 'From assumed shares, $CR_4 = 67\\%$ (tight, oligopoly-leaning) against $CR_4 = 12\\%$ (spread).',
    },
    {
      kind: 'example',
      title: 'Classify three everyday markets from their census features',
      steps: [
        'Take an evening vegetable mandi: hundreds of stalls, one good (bhindi is bhindi), buyers comparing prices.',
        'Take mobile telecom in a big city circle: a handful of operators, each setting tariffs with an eye on the rest.',
        'Take the town water utility: one pipe network, no substitute for tap water, no second supplier permitted.',
        'Read each by the four features — sellers, product, price control, entry — and match the bundle to a row of the census.',
        'Hence the mandi reads closest to perfect competition; the telecom circle reads as oligopoly; the water utility is a monopoly.',
      ],
      answer: 'Mandi ≈ perfect competition; telecom circle ≈ oligopoly; water utility = monopoly.',
    },
    {
      kind: 'para',
      text: 'One caution: the ratio counts shares, not headcount. A market with forty sellers where four hold most of the trade is tight, not crowded; six equal sellers are only moderately concentrated, about 17% each. Numbers complement the census; they do not replace the four questions.',
    },
    { kind: 'heading', text: 'Why the Census Matters for the Rest of the Book' },
    {
      kind: 'para',
      text: 'Chapter 5 did welfare arithmetic — consumer surplus, producer surplus, the gains from trade — and every step assumed a market where buyers and sellers meet at a single going price none of them can move. That assumption now has a name: the perfect-competition row of this census. In that row the surplus arithmetic of Chapter 5 is at home. When a market drifts towards the monopoly row, a seller with price control holds price above the benchmark, and the surplus splits differently.',
    },
    {
      kind: 'para',
      text: 'The census also frames the rest of this chapter\'s tools. The shutdown logic of Lesson 6.2 — compare revenue with avoidable cost — applies in any row. But pricing does not: a price-taker asks "what is the market price?" while a price-maker asks "what does my demand curve let me get away with?" Microeconomics builds the full theory of each row; this book needs only to know which row it is standing in.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Classification',
      text: 'Exam-style questions love this table: you are handed a market description and asked to name the structure. The full-credit habit is to cite features, not vibes — seller count, product type, price control, entry condition in one breath, then the row. A conclusion without the four features reads as a guess.',
    },
    {
      kind: 'para',
      text: 'With the census in hand, one honest question remains: when a firm reports a profit, is it really profit? The answer needs a second ledger — the business of Lesson 6.4.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Market structure', def: 'the competitive character of the market a firm sells in, read through sellers, price control, entry and product type.' },
        { term: 'Perfect competition', def: 'very many small sellers of an identical good, free entry and no control over price; every seller is a price-taker.' },
        { term: 'Price-taker', def: 'a seller whose share of the market is so small that it must accept the going price as given.' },
        { term: 'Monopolistic competition', def: 'many sellers of differentiated products, easy entry and a little control over price.' },
        { term: 'Product differentiation', def: 'making one seller\'s product distinct in the eyes of buyers — by quality, location, brand or service.' },
        { term: 'Oligopoly', def: 'a few large, interdependent sellers, each of whom must anticipate the reactions of the others.' },
        { term: 'Interdependence', def: 'the condition in which each firm\'s best move depends on what its rivals do, so decisions become strategic.' },
        { term: 'Monopoly', def: 'a single seller of a good with no close substitute, protected by blocked entry.' },
        { term: 'Price-maker', def: 'a seller with enough market power to set its own price along the demand curve it faces.' },
        { term: 'Barrier to entry', def: 'anything that keeps new sellers out — legal rights such as patents, huge capital needs, control of a key input.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which phrase best captures what makes oligopoly a structure of its own?',
          options: [
            'Very many small sellers of an identical good',
            'A single seller with blocked entry',
            'A few large sellers whose best moves depend on each other',
            'Many sellers of differentiated products with easy entry',
          ],
          answer: 2,
          explain: 'Oligopoly is fewness plus interdependence: each firm must anticipate its rivals\' reactions — the third option. The first describes perfect competition, the second monopoly, the fourth monopolistic competition.',
        },
        {
          q: 'A vegetable stall in a large mandi is best described as:',
          options: [
            'A price-maker with substantial control over price',
            'A price-taker with essentially no control over price',
            'An interdependent seller watching rivals closely',
            'A monopolist protected by blocked entry',
          ],
          answer: 1,
          explain: 'Hundreds of identical stalls sell the same produce, so a stall that lifts price loses all its buyers — a price-taker. The first and fourth options describe monopoly, the third oligopoly.',
        },
        {
          q: 'In which structure does a single seller of a good with no close substitute operate behind blocked entry?',
          options: ['Perfect competition', 'Monopolistic competition', 'Oligopoly', 'Monopoly'],
          answer: 3,
          explain: 'That is the monopoly row — the local water utility or a patented medicine. The other three rows involve rival sellers, so entry pressure and substitutes discipline price.',
        },
        {
          q: 'In an assumed register, the four largest sellers hold shares of 30%, 25%, 20% and 10%. The four-firm concentration ratio is:',
          options: ['85%', '65%', '30%', '100%'],
          answer: 0,
          explain: 'CR₄ = 30 + 25 + 20 + 10 = 85. The distractor 65 skips the 20% share, 30 reports only the largest seller, and 100 confuses the firms\' sum with the whole market.',
        },
        {
          q: 'Why does the welfare arithmetic of Chapter 5 sit most comfortably in the perfect-competition row?',
          options: [
            'Because there the good is always cheapest',
            'Because no seller can lift price, so buyers and sellers meet at a single going price',
            'Because entry is blocked and profits are guaranteed',
            'Because differentiated products make surplus easier to measure',
          ],
          answer: 1,
          explain: 'The surplus arithmetic of Chapter 5 assumes a single market price no participant can move — the price-taker row. The first option confuses the benchmark with cheapness; the third describes monopoly; differentiation complicates surplus measurement.',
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
              q: 'Classify the wholesale onion trade at a large mandi: thousands of commission agents sell onions of the same grade in open auctions, and anyone with a licence and a pickup truck can join the trade.',
              solution: [
                'Check the seller count: thousands of agents, each tiny beside the whole mandi.',
                'Check the product: onions of one grade are identical across agents.',
                'Check price control: no agent can hold out for a rupee more when the auction rate is posted.',
                'Check entry: a licence and a pickup truck are all it takes, so the gates are open.',
                'Hence all four features match the first row of the census.',
              ],
              answer: 'Closest to perfect competition: many small sellers, identical good, no price control, easy entry.',
            },
            {
              q: 'Classify air travel on the Delhi–Mumbai route: a few airlines operate most flights, fares move within minutes of a rival changing its fares, and a new airline would need aircraft, slots, crews and safety approvals.',
              solution: [
                'Check the seller count: a few airlines, each large enough to matter.',
                'Check the product: the same seat, dressed in brands and loyalty programmes.',
                'Check price control: each fare move is answered within minutes, so no airline prices blind to its rivals.',
                'Check entry: aircraft, slots and approvals make the gate costly and slow.',
                'Hence the route reads as a few interdependent sellers behind a costly gate.',
              ],
              answer: 'Oligopoly: few large sellers, interdependent pricing, hard entry.',
            },
            {
              q: 'Classify the water supply of a town: one utility owns the pipe network, every household must connect to it, and no second network may be laid.',
              solution: [
                'Check the seller count: exactly one supplier.',
                'Check the product: piped water has no close substitute at the tap.',
                'Check price control: the utility sets the tariff, and households cannot ring a rival.',
                'Check entry: duplicating the pipe network is prohibitively costly and not permitted.',
                'Hence every feature matches the extreme row of the census.',
              ],
              answer: 'Monopoly: single seller, no close substitute, blocked entry, price-maker.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'In an assumed register, the four largest cement producers hold market shares of 31%, 24%, 12% and 8%. Compute the four-firm concentration ratio and read it.',
              solution: [
                'Take the shares of the four largest: 31, 24, 12 and 8 (in %).',
                'Split the addition: 31 + 24 = 55, then 55 + 12 = 67, then 67 + 8 = 75.',
                'So, CR₄ = 75% — the four largest control three-quarters of the market.',
                'Check the reading: a high double-digit ratio marks a tight market.',
                'Hence this register reads as an oligopoly by the concentration yardstick.',
              ],
              answer: 'CR₄ = 31 + 24 + 12 + 8 = 75%, a tight, oligopoly-leaning market.',
              figures: [
                {
                  caption: 'The four largest firms\' assumed shares and their sum: CR₄ = 75%, a tight, oligopoly-leaning market.',
                  svg: '<svg viewBox="0 0 360 230" width="100%" role="img" aria-label="Bar chart of the four largest assumed market shares 31, 24, 12 and 8 percent with their sum 75 percent marked" font-family="system-ui, sans-serif"><text x="176" y="22" font-size="12" font-weight="bold" fill="#7c3aed" text-anchor="middle">CR₄ = 31 + 24 + 12 + 8 = 75%</text><path d="M 30 36 H 322" stroke="#d97706" stroke-width="1.6" fill="none"/><line x1="30" y1="30" x2="30" y2="36" stroke="#d97706" stroke-width="1.6"/><line x1="322" y1="30" x2="322" y2="36" stroke="#d97706" stroke-width="1.6"/><line x1="20" y1="180" x2="330" y2="180" stroke="#1e293b" stroke-width="1.4"/><rect x="30" y="56" width="52" height="124" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><rect x="110" y="84" width="52" height="96" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><rect x="190" y="132" width="52" height="48" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><rect x="270" y="148" width="52" height="32" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><text x="56" y="50" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">31%</text><text x="136" y="78" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">24%</text><text x="216" y="126" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">12%</text><text x="296" y="142" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">8%</text><text x="56" y="198" font-size="11" fill="#1e293b" text-anchor="middle">Firm 1</text><text x="136" y="198" font-size="11" fill="#1e293b" text-anchor="middle">Firm 2</text><text x="216" y="198" font-size="11" fill="#1e293b" text-anchor="middle">Firm 3</text><text x="296" y="198" font-size="11" fill="#1e293b" text-anchor="middle">Firm 4</text><text x="20" y="216" font-size="11" fill="#64748b" text-anchor="start">assumed shares, % of market</text></svg>',
                },
              ],
            },
            {
              q: 'Two markets each have sellers of equal size. Market A has 5 equal sellers; market B has 100 equal sellers. Compute each seller\'s share and the four-firm concentration ratio in each market, and say which end of the spectrum each sits at.',
              solution: [
                'Take market A: 5 equal sellers, so each holds 100 ÷ 5 = 20% of the market.',
                'So, CR₄ = 20 + 20 + 20 + 20 = 80% — the top four hold four-fifths of the market.',
                'Now, take market B: 100 equal sellers, so each holds 100 ÷ 100 = 1%.',
                'So, CR₄ = 1 + 1 + 1 + 1 = 4% — the top four are a rounding error.',
                'Check the census reading: A sits toward the tight, oligopoly-leaning end; B at the crowded, price-taker end.',
              ],
              answer: 'Market A: 20% each, CR₄ = 80% (tight); market B: 1% each, CR₄ = 4% (crowded, competition-leaning).',
            },
            {
              q: 'A wheat grower cannot hold out for ₹1 a kilogram above the market rate, yet the maker of a patented medicine raises its price by 20% and keeps most of its customers. Explain the difference using the four census features.',
              solution: [
                'Take the grower: very many sellers, identical wheat, open entry — the first row of the census.',
                'So, at even ₹1 above the going rate, buyers step to the next seller and lose nothing: identical good, zero switching cost.',
                'Now, take the medicine: one seller behind a patent, no close substitute, entry blocked for the patent\'s life — the monopoly row.',
                'So, at a higher price some buyers drop out, but the rest have nowhere to go: the seller picks a point on its demand curve.',
                'Hence the grower is a price-taker and the patent holder a price-maker — the same four features, opposite pricing power.',
              ],
              answer: 'Identical good plus many sellers makes the grower a price-taker; no close substitute plus blocked entry makes the patent holder a price-maker.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-profit-kept-honest',
  number: '6.4',
  title: 'Profit Kept Honest',
  concepts: [
    'Accounting profit',
    'Economic profit',
    'Explicit and implicit costs',
    'Normal profit',
    'Economic loss',
    'Entry and exit',
    'Profit as a signal',
  ],
  objectives: [
    'Compute accounting profit and economic profit from a listing of revenue, explicit costs and implicit costs.',
    'Identify the implicit costs hidden in a business description.',
    'Define normal profit and interpret zero economic profit correctly.',
    'Explain why positive economic profit attracts entry and economic loss drives exit.',
  ],
  prerequisites: ['fecon-the-cost-arithmetic', 'fecon-opportunity-cost-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'In Lessons 6.1 and 6.2 you built the bakery\'s cost table and its shutdown rule, and every rupee in that table was explicit: the ₹1,000 of fixed cost, the flour bills, the helper\'s wages — money that actually left the till. But one cost never passed through the till at all: the owner\'s own time and her own money. An accountant ignores those; an economist does not. This lesson keeps profit honest by pricing the owner\'s own contributions — and it turns out that what deserves to be called profit depends on it.',
    },
    { kind: 'heading', text: 'Two Ledgers for One Shop' },
    {
      kind: 'para',
      text: 'Start with the ledger every shopkeeper already keeps. Revenue is what comes in over the counter; explicit costs are the payments the firm actually makes to others — wages to assistants, rent to the landlord, bills for stock and electricity. Whatever remains is the accountant\'s picture of profit, and it is a perfectly real number. It is just not the whole truth about resources.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Accounting Profit',
      text: '**Accounting profit** is said to be revenue minus explicit costs — the costs the firm pays out in money to others. Thus, $\\pi_{\\text{acc}} = R - C_e$, where $R$ is revenue and $C_e$ is the explicit cost bill.',
    },
    {
      kind: 'para',
      text: 'The economist\'s ledger keeps going, because the owner brought two resources of her own into the business: her working hours and her capital. Those resources had alternatives. The salary she gave up to run the shop, and the interest her tied-up savings could have earned elsewhere, are real sacrifices even though no money changes hands. They are implicit costs, and their arithmetic is exactly the opportunity-cost arithmetic you learned in Lesson 1.2 — this lesson only points that machinery at the firm.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Implicit Cost',
      text: '**Implicit cost** is said to be the earnings the owner\'s own resources — time, capital, premises, family labour — could have commanded in their best alternative use. Thus, $C_i$ is measured by the value of the next-best alternative forgone, not by any payment actually made.',
    },
    {
      kind: 'para',
      text: 'For example, the implicit costs of a family-run shop typically include:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'the salary the owner could have earned in her best alternative job;',
        'the interest her savings, now tied up as shop capital, could have earned in a deposit;',
        'the rent the family\'s own shopfront could have fetched from a tenant;',
        'the wages the hours of unpaid family helpers could have earned elsewhere.',
      ],
    },
    {
      kind: 'equation',
      latex: '\\pi_{\\text{acc}} = R - C_e \\qquad \\qquad \\pi_{\\text{econ}} = R - C_e - C_i',
      note: 'where $R$ is revenue, $C_e$ explicit costs and $C_i$ implicit costs — the second ledger subtracts both.',
    },
    {
      kind: 'formula',
      name: 'Accounting profit',
      latex: '\\pi_{\\text{acc}} = R - C_e',
      note: 'the bookkeeping reading: revenue minus explicit costs only.',
    },
    {
      kind: 'formula',
      name: 'Economic profit',
      latex: '\\pi_{\\text{econ}} = R - C_e - C_i',
      note: 'the honest reading: subtract the forgone alternatives too; equivalently $\\pi_{\\text{econ}} = \\pi_{\\text{acc}} - C_i$.',
    },
    {
      kind: 'para',
      text: 'Subtract both, and the honest reading appears. **Economic profit** is revenue minus explicit and implicit costs together. It answers the question the accountant\'s number cannot: is this shop earning more than the owner\'s time and capital could earn anywhere else? That question, not the tax return, decides where resources should live.',
    },
    { kind: 'heading', text: 'The Full Ledger, Subtraction by Subtraction' },
    {
      kind: 'para',
      text: 'Here is the worked example this lesson is built around. Meera runs a general store. Over a year the store collects revenue of ₹8,00,000 — ₹8 lakh. Its explicit costs come to ₹3,50,000: ₹1.6 lakh of wages for the assistant, ₹0.9 lakh of rent, ₹1.0 lakh for stock and electricity. Before opening the store, Meera earned a salary of ₹2,40,000 a year, and her savings of ₹10,00,000 — now tied up as the shop\'s capital — could have earned 10% a year (take the 10% as an assumed deposit rate), which is ₹1,00,000 of forgone interest. Both ledgers now follow, subtraction by subtraction.',
    },
    {
      kind: 'example',
      title: 'Meera\'s general store: both profit readings, every subtraction shown',
      steps: [
        'Set up the ledger in ₹ lakh per year: revenue $R = 8$; explicit costs $C_e = 1.6 + 0.9 + 1.0 = 3.5$; forgone salary $2.4$; forgone interest $1.0$.',
        'Read the accounting ledger: $\\pi_{\\text{acc}} = R - C_e = 8 - 3.5 = 4.5$ lakh.',
        'Collect the implicit costs: $C_i = 2.4 + 1.0 = 3.4$ lakh.',
        'Read the economic ledger: $\\pi_{\\text{econ}} = R - C_e - C_i = 8 - 3.5 - 3.4 = 1.1$ lakh.',
        'Hence the store shows an accounting profit of ₹4.5 lakh but an economic profit of ₹1.1 lakh — Meera beats her next-best alternative by ₹1.1 lakh a year.',
      ],
      answer: 'Accounting profit ₹4.5 lakh; implicit costs ₹3.4 lakh; economic profit ₹1.1 lakh.',
    },
    {
      kind: 'table',
      caption: 'The same revenue, two ledgers: Meera\'s general store for one year.',
      head: ['Ledger line', 'Amount (₹ lakh)'],
      rows: [
        ['Revenue collected', '8.0'],
        ['less explicit costs (wages, rent, stock, electricity)', '−3.5'],
        ['equals accounting profit', '4.5'],
        ['less implicit costs (forgone salary and forgone interest)', '−3.4'],
        ['equals economic profit', '1.1'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — The honest ledger: Meera\'s revenue bar of ₹8 lakh splits into explicit costs (₹3.5 lakh), implicit costs (₹3.4 lakh) and economic profit (₹1.1 lakh). The inner bracket marks economic profit ₹1.1 lakh; the outer bracket marks accounting profit ₹4.5 lakh — the point where the accountant stops.',
      svg: '<svg viewBox="0 0 780 448" width="100%" role="img" aria-label="Ledger diagram splitting a revenue of eight lakh into explicit costs, implicit costs and economic profit, with accounting profit marked by an outer bracket" font-family="system-ui, sans-serif"><text x="230" y="40" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">Revenue — ₹8 lakh a year</text><rect x="130" y="240" width="200" height="140" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="230" y="300" font-size="12.5" fill="#1e293b" text-anchor="middle">Explicit costs</text><text x="230" y="322" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">₹3.5 lakh</text><text x="230" y="340" font-size="11" fill="#64748b" text-anchor="middle">(wages, rent, stock)</text><rect x="130" y="104" width="200" height="136" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="230" y="168" font-size="12.5" fill="#1e293b" text-anchor="middle">Implicit costs</text><text x="230" y="190" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">₹3.4 lakh</text><text x="230" y="208" font-size="11" fill="#64748b" text-anchor="middle">(forgone salary + interest)</text><rect x="130" y="60" width="200" height="44" fill="#2563eb" stroke="#1e293b" stroke-width="1.6"/><text x="230" y="86" font-size="12.5" font-weight="bold" fill="#ffffff" text-anchor="middle">Economic profit ₹1.1 lakh</text><line x1="110" y1="380" x2="350" y2="380" stroke="#1e293b" stroke-width="1.6"/><line x1="330" y1="60" x2="560" y2="60" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="330" y1="240" x2="560" y2="240" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="330" y1="104" x2="360" y2="104" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/><path d="M 360 60 V 104" stroke="#d97706" stroke-width="2.4" fill="none"/><line x1="352" y1="60" x2="360" y2="60" stroke="#d97706" stroke-width="2.4"/><line x1="352" y1="104" x2="360" y2="104" stroke="#d97706" stroke-width="2.4"/><text x="372" y="76" font-size="12.5" font-weight="bold" fill="#7c3aed" text-anchor="start">Economic profit</text><text x="372" y="92" font-size="12.5" font-weight="bold" fill="#7c3aed" text-anchor="start">₹1.1 lakh</text><path d="M 560 60 V 240" stroke="#d97706" stroke-width="2.4" fill="none"/><line x1="552" y1="60" x2="560" y2="60" stroke="#d97706" stroke-width="2.4"/><line x1="552" y1="240" x2="560" y2="240" stroke="#d97706" stroke-width="2.4"/><text x="572" y="142" font-size="12.5" font-weight="bold" fill="#7c3aed" text-anchor="start">Accounting profit</text><text x="572" y="158" font-size="12.5" font-weight="bold" fill="#7c3aed" text-anchor="start">₹4.5 lakh</text><text x="130" y="414" font-size="12" fill="#64748b" text-anchor="start">Values in ₹ lakh per year; the accountant stops at ₹4.5 lakh.</text><text x="130" y="434" font-size="12" fill="#64748b" text-anchor="start">The economist also subtracts the ₹3.4 lakh of implicit costs.</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the ledger diagram above from the bottom up. The first ₹3.5 lakh of revenue merely repays the shop\'s money bills. The next ₹3.4 lakh repays Meera herself for the salary and interest she silently poured in. Only the last ₹1.1 lakh is profit in the economist\'s sense — the sign that the resources are earning more here than they would anywhere else. The accountant stops at ₹4.5 lakh because the tax office cares about money that moved; the economist keeps going because deciding where resources should live requires counting the quiet costs too.',
    },
    {
      kind: 'derivation',
      title: 'From Accounting Profit to Economic Profit',
      statement: 'How the two profit readings relate through implicit costs.',
      steps: [
        {
          label: 'State the accounting ledger',
          formula: '\\pi_{\\text{acc}} = R - C_e',
          explanation: 'Revenue minus explicit costs is what the books show.',
        },
        {
          label: 'State the economic ledger',
          formula: '\\pi_{\\text{econ}} = R - C_e - C_i',
          explanation: 'The honest ledger subtracts implicit costs as well.',
        },
        {
          label: 'Group the terms',
          formula: '\\pi_{\\text{econ}} = (R - C_e) - C_i',
          explanation: 'Bracket the explicit-cost subtraction so the accounting reading appears inside it.',
        },
        {
          label: 'Recognise the bracket',
          formula: '\\pi_{\\text{econ}} = \\pi_{\\text{acc}} - C_i',
          explanation: 'Economic profit is whatever accounting profit exceeds implicit costs by.',
        },
      ],
      result: 'Thus, $\\pi_{\\text{econ}} = \\pi_{\\text{acc}} - C_i$; for Meera, $1.1 = 4.5 - 3.4$ lakh.',
    },
    {
      kind: 'para',
      text: 'Check the identity on Meera\'s numbers: ₹4.5 lakh of accounting profit minus ₹3.4 lakh of implicit costs leaves ₹1.1 lakh of economic profit. The identity is worth memorising, because exam-style questions love to hand you the accounting profit and the implicit costs and ask for the honest reading — after this identity, one subtraction remains.',
    },
    { kind: 'heading', text: 'Normal Profit: The Return That Keeps You in Place' },
    {
      kind: 'para',
      text: 'How much profit is just enough to keep the owner in the business? Exactly enough to cover her implicit costs — no more, no less. That minimum return has a name: **normal profit**. When revenue covers explicit costs and implicit costs exactly, economic profit is zero, and the owner is earning precisely what her time and capital would earn in their next-best use. She has no reason to leave, and no one with her resources has a special reason to enter. The business is worth continuing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Normal Profit',
      text: '**Normal profit** is said to be the minimum return that keeps the owner in her business: implicit costs exactly covered. Thus, normal profit means $\\pi_{\\text{econ}} = 0$, equivalently $R = C_e + C_i$ — the owner earns exactly her next-best alternative.',
    },
    {
      kind: 'derivation',
      title: 'The Normal-Profit Condition',
      statement: 'What revenue must be for economic profit to be exactly zero.',
      steps: [
        {
          label: 'Start from the honest ledger',
          formula: '\\pi_{\\text{econ}} = R - C_e - C_i',
          explanation: 'Economic profit subtracts both kinds of cost.',
        },
        {
          label: 'Set it to zero',
          formula: '0 = R - C_e - C_i',
          explanation: 'Normal profit is the resting point at which nothing pulls resources in and nothing pushes them out.',
        },
        {
          label: 'Rearrange',
          formula: 'R = C_e + C_i',
          explanation: 'At normal profit, revenue exactly covers explicit plus implicit costs.',
        },
        {
          label: 'Read the accounting side',
          formula: '\\pi_{\\text{acc}} = C_i',
          explanation: 'Equivalently, accounting profit exactly equals implicit costs.',
        },
      ],
      result: 'Thus, $\\pi_{\\text{econ}} = 0 \\iff R = C_e + C_i \\iff \\pi_{\\text{acc}} = C_i$. For Meera\'s store, normal profit needs $R = 3.5 + 3.4 = 6.9$ lakh — she collects ₹8 lakh, which is ₹1.1 lakh above normal.',
    },
    {
      kind: 'formula',
      name: 'Normal-profit condition',
      latex: '\\pi_{\\text{econ}} = 0 \\iff R = C_e + C_i',
      note: 'the resting point: revenue exactly covers explicit plus implicit costs; the owner earns exactly her next-best alternative.',
    },
    {
      kind: 'example',
      title: 'Rekha\'s tailoring unit: a shop resting exactly at normal profit',
      steps: [
        'Set up the ledger in ₹ lakh per year: revenue $6.4$; explicit costs $3.6$; forgone salary $2.1$; forgone interest $0.7$.',
        'Read the accounting ledger: $\\pi_{\\text{acc}} = 6.4 - 3.6 = 2.8$ lakh.',
        'Collect the implicit costs: $C_i = 2.1 + 0.7 = 2.8$ lakh.',
        'Read the economic ledger: $\\pi_{\\text{econ}} = 2.8 - 2.8 = 0$.',
        'Hence Rekha earns exactly normal profit: the shop pays her precisely what her time and capital would earn elsewhere, so she stays — and should stay.',
      ],
      answer: 'Accounting profit ₹2.8 lakh equals implicit costs ₹2.8 lakh, so economic profit is zero: normal profit.',
    },
    {
      kind: 'para',
      text: 'Notice how easily this is misread. Rekha\'s shop is not failing: it returns her ₹2.8 lakh a year, exactly the value of what she pours in. Zero economic profit means "exactly the next-best alternative", not "nothing". It is the comfortable resting point of a business, not a verdict against it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Two Common Traps',
      text: 'Trap one: reading zero economic profit as failure — the owner still takes home the accounting profit, which exactly equals her implicit costs. Trap two: reading a positive accounting profit as success — if it is smaller than implicit costs, the honest reading is a loss, and the resources belong elsewhere.',
    },
    { kind: 'heading', text: 'Entry, Exit and the Honest Signal' },
    {
      kind: 'para',
      text: 'Why do economists insist on the harder ledger? Because economic profit is the honest signal of whether resources are well placed. A positive economic profit says: this use pays the owner strictly more than any alternative — and a return like that attracts imitators. New sellers enter, hoping to capture some of it. A negative economic profit — an **economic loss** — says the opposite: even if the books show black ink, the resources would earn more somewhere else, and over time firms exit. Accounting profit cannot carry this message, because it never prices the alternatives.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — The entry–exit flow: positive economic profit attracts new sellers, whose entry raises supply and squeezes price until profit falls back toward normal; economic loss drives sellers out, and exit lets price recover until profit rises back toward normal. Normal profit — zero economic profit — is the resting point in the middle.',
      svg: '<svg viewBox="0 0 780 430" width="100%" role="img" aria-label="Entry and exit flow diagram showing positive economic profit attracting entry and economic loss driving exit, with normal profit as the resting point" font-family="system-ui, sans-serif"><defs><marker id="fxA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs><rect x="40" y="40" width="210" height="70" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="145" y="68" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Economic profit is positive</text><text x="145" y="90" font-size="11.5" fill="#1e293b" text-anchor="middle">(above the normal return)</text><rect x="40" y="170" width="210" height="84" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="145" y="194" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">New sellers enter</text><text x="145" y="214" font-size="11.5" fill="#1e293b" text-anchor="middle">supply rises, price is squeezed,</text><text x="145" y="232" font-size="11.5" fill="#1e293b" text-anchor="middle">profit falls toward normal</text><line x1="145" y1="110" x2="145" y2="170" stroke="#d97706" stroke-width="2.2" marker-end="url(#fxA)"/><path d="M 250 212 H 270 V 344 H 290" stroke="#d97706" stroke-width="2.2" fill="none" marker-end="url(#fxA)"/><rect x="290" y="300" width="200" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="390" y="332" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">NORMAL PROFIT</text><text x="390" y="352" font-size="11.5" fill="#1e293b" text-anchor="middle">zero economic profit —</text><text x="390" y="370" font-size="11.5" fill="#1e293b" text-anchor="middle">the resting point</text><rect x="530" y="40" width="210" height="70" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="635" y="68" font-size="13" font-weight="bold" fill="#1e293b" text-anchor="middle">Economic loss</text><text x="635" y="90" font-size="11.5" fill="#1e293b" text-anchor="middle">below the normal return</text><rect x="530" y="170" width="210" height="84" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="635" y="194" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">Sellers exit</text><text x="635" y="214" font-size="11.5" fill="#1e293b" text-anchor="middle">supply falls, price recovers,</text><text x="635" y="232" font-size="11.5" fill="#1e293b" text-anchor="middle">profit rises toward normal</text><line x1="635" y1="110" x2="635" y2="170" stroke="#d97706" stroke-width="2.2" marker-end="url(#fxA)"/><path d="M 530 212 H 510 V 344 H 490" stroke="#d97706" stroke-width="2.2" fill="none" marker-end="url(#fxA)"/><text x="390" y="414" font-size="12" fill="#64748b" text-anchor="middle">Positive economic profit pulls resources in; economic loss pushes them out.</text></svg>',
    },
    {
      kind: 'para',
      text: 'Walk the diagram above slowly. On the left, a market where firms earn positive economic profit: outsiders notice, entry follows, market supply rises, price is squeezed, and each firm\'s profit slides down toward the normal level. On the right, the mirror image: economic loss sends sellers away, supply falls, price recovers, and the survivors\' profit climbs back toward normal. In the middle sits the resting point — normal profit, the one reading at which no one is pulled in and no one is pushed out. That gravitational pull is the seed of the long-run story of markets, which Microeconomics develops formally; here we need only the logic.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Profit Is a Signal',
      text: 'Prices ration; profits steer. The honest ledger turns profit into a signal that pulls resources toward their most valued use — and the signal stays truthful only if implicit costs are subtracted. A bookkeeping profit earned while the owner\'s capital silently earns less than a deposit is a signal that has stopped telling the truth.',
    },
    { kind: 'heading', text: 'The Link Back to Lesson 1.2' },
    {
      kind: 'para',
      text: 'Nothing in this lesson\'s arithmetic is new. Lesson 1.2 taught you to measure a choice by the value of the forgone alternative, and computed exactly such trade-offs. Implicit cost is that same arithmetic, pointed at the firm\'s own resources: the salary forgone is the opportunity cost of the owner\'s time; the interest forgone is the opportunity cost of her capital. The only new move in this lesson is the destination — the firm\'s profit column.',
    },
    {
      kind: 'para',
      text: 'One last bridge, inside this chapter. The shutdown rule of Lesson 6.2 asked whether revenue covers the avoidable costs of operating — an accounting-shaped question about the short run. Whether the shop should exist at all is the economic-profit question, and it is answered over the long run by the entry and exit described above. The bakery of Lessons 6.1 and 6.2, and the market it sells in, are now fully introduced.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Ledger Questions',
      text: 'Exam-style items typically hand you a listing of revenue and costs and ask for both profits. The full-credit habit: circle the implicit costs first (forgone salary, forgone interest, forgone rent), then subtract explicit costs for the accounting profit, then subtract implicit costs for the economic profit, and state the verdict — above, below, or exactly at normal.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Explicit cost', def: 'a cost paid out in money to someone outside the firm — wages, rent, bills for stock and power.' },
        { term: 'Implicit cost', def: 'the earnings the owner\'s own resources could have commanded in their best alternative use; no money changes hands, but the sacrifice is real.' },
        { term: 'Accounting profit', def: 'revenue minus explicit costs only — the bookkeeping reading of a firm\'s performance.' },
        { term: 'Economic profit', def: 'revenue minus explicit and implicit costs — the honest reading, which prices the owner\'s own time and capital.' },
        { term: 'Normal profit', def: 'the minimum return that keeps the owner in the business: implicit costs exactly covered, economic profit exactly zero.' },
        { term: 'Economic loss', def: 'a negative economic profit: revenue fails to cover explicit plus implicit costs, so the resources would earn more elsewhere.' },
        { term: 'Entry', def: 'new sellers coming into a market, typically attracted by positive economic profit.' },
        { term: 'Exit', def: 'existing sellers leaving a market, typically driven out by economic loss.' },
        { term: 'Opportunity cost', def: 'the value of the best alternative forgone — the arithmetic behind every implicit cost (Lesson 1.2).' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of these is an implicit cost for a shop owner?',
          options: [
            'The monthly rent she pays her landlord',
            'The wages of her shop assistant',
            'The salary she gave up to run the shop',
            'The electricity bill',
          ],
          answer: 2,
          explain: 'An implicit cost prices the owner\'s own resources by their forgone earnings — here, the salary she sacrificed. Rent, assistant\'s wages and the electricity bill are all money payments to others, hence explicit costs.',
        },
        {
          q: 'Accounting profit equals:',
          options: [
            'revenue minus explicit costs',
            'revenue minus implicit costs',
            'revenue minus explicit and implicit costs',
            'explicit costs minus revenue',
          ],
          answer: 0,
          explain: 'The bookkeeping reading subtracts only the money bills. Option 3 is economic profit; option 2 subtracts the wrong half; option 4 is a loss calculation with the sign flipped.',
        },
        {
          q: 'Zero economic profit means:',
          options: [
            'the owner should close the shop at once',
            'the owner earns exactly her next-best alternative, so the business is worth continuing',
            'revenue fails to cover explicit costs',
            'accounting profit is zero',
          ],
          answer: 1,
          explain: 'Zero economic profit is normal profit: revenue exactly covers explicit plus implicit costs, so the owner earns precisely her opportunity cost. The shop is not failing (option 1) — accounting profit equals implicit costs, not zero (option 4) — and explicit costs are fully paid (option 3).',
        },
        {
          q: 'A shop collects revenue of ₹10 lakh a year; explicit costs are ₹6 lakh and implicit costs ₹3 lakh. Economic profit is:',
          options: ['₹4 lakh', '₹1 lakh', '₹7 lakh', '₹3 lakh'],
          answer: 1,
          explain: 'Accounting profit is 10 − 6 = ₹4 lakh, and the honest reading subtracts implicit costs too: 4 − 3 = ₹1 lakh. ₹4 lakh stops one subtraction early, ₹7 lakh subtracts nothing, and ₹3 lakh merely reports the implicit bill.',
        },
        {
          q: 'Over time, positive economic profit tends to:',
          options: [
            'attract new entrants into the market',
            'drive existing firms out of the market',
            'leave the market exactly as it was',
            'raise every firm\'s implicit costs by law',
          ],
          answer: 0,
          explain: 'A return above the next-best alternative pulls imitators in — entry follows, supply rises, and profit is squeezed toward normal. Exit — the second option — is the response to economic loss; the third and fourth deny the signal its force.',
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
              q: 'A stationery shop collects revenue of ₹9.2 lakh in a year. Its explicit costs are ₹5.4 lakh; the owner gave up a salary of ₹2.6 lakh, and the savings tied up in the shop could have earned ₹0.8 lakh of interest. Compute the accounting profit and the economic profit, and state the verdict.',
              solution: [
                'Split the ledger: revenue 9.2; explicit 5.4; forgone salary 2.6; forgone interest 0.8 — all in ₹ lakh per year.',
                'Take the accounting reading: 9.2 − 5.4 = 3.8 lakh.',
                'Collect the implicit costs: 2.6 + 0.8 = 3.4 lakh.',
                'Now, take the economic reading: 3.8 − 3.4 = 0.4 lakh.',
                'Check the verdict: positive economic profit, so the shop earns ₹0.4 lakh above the normal return and its resources are well placed.',
              ],
              answer: 'Accounting profit ₹3.8 lakh; economic profit ₹0.4 lakh — above normal.',
            },
            {
              q: 'A cloud kitchen earns revenue of ₹4.5 lakh a year against explicit costs of ₹3.9 lakh. The founder gave up a salary of ₹0.9 lakh, and the capital tied up in the kitchen could have earned ₹0.3 lakh of interest. Compute both profits and say what the honest ledger recommends.',
              solution: [
                'Split the ledger: revenue 4.5; explicit 3.9; forgone salary 0.9; forgone interest 0.3 — all in ₹ lakh per year.',
                'Take the accounting reading: 4.5 − 3.9 = 0.6 lakh.',
                'Collect the implicit costs: 0.9 + 0.3 = 1.2 lakh.',
                'Now, take the economic reading: 0.6 − 1.2 = −0.6 lakh.',
                'So, the kitchen runs an economic loss of ₹0.6 lakh even though the books show black ink.',
                'Hence the honest ledger reads below normal: the resources would earn ₹0.6 lakh more elsewhere, so exit pressure is building.',
              ],
              answer: 'Accounting profit ₹0.6 lakh; economic loss of ₹0.6 lakh — below normal, exit pressure.',
            },
            {
              q: 'A boutique reports an accounting profit of ₹3.2 lakh. Its owner\'s implicit costs are also ₹3.2 lakh. What is the economic profit, and should she stay in the business?',
              solution: [
                'Take the identity: economic profit = accounting profit − implicit costs.',
                'Split the numbers: 3.2 − 3.2 = 0 — economic profit is exactly zero.',
                'So, the boutique earns normal profit: the owner takes home exactly what her time and capital would earn elsewhere.',
                'Check the verdict: zero economic profit is a comfortable resting point, not a failure — nothing pulls her out and nothing pulls entrants in.',
                'Hence she stays.',
              ],
              answer: 'Economic profit is zero — normal profit; the business is worth continuing.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'An auto-rickshaw driver owns his vehicle, worth ₹2.5 lakh; take the forgone interest as 8% a year on that value (an assumed rate). He collects ₹7.5 lakh of fare revenue a year; fuel, maintenance, permit and a hired helper cost ₹4.3 lakh; and driving for a fleet would have paid him ₹2.5 lakh. Compute both profit readings, and confirm the split against the mini ledger bar.',
              solution: [
                'Split the ledger: revenue 7.5; explicit 4.3; forgone fleet wage 2.5; forgone interest = 8% of 2.5 = 0.2 — all in ₹ lakh per year.',
                'Take the accounting reading: 7.5 − 4.3 = 3.2 lakh.',
                'Collect the implicit costs: 2.5 + 0.2 = 2.7 lakh.',
                'Now, take the economic reading: 3.2 − 2.7 = 0.5 lakh.',
                'Check the bar: 4.3 + 2.7 + 0.5 = 7.5 lakh, so the ledger closes — the mini bar shows the same split.',
                'Hence the driving business earns ₹0.5 lakh above normal; its resources are well placed.',
              ],
              answer: 'Accounting profit ₹3.2 lakh; implicit costs ₹2.7 lakh; economic profit ₹0.5 lakh — above normal.',
              figures: [
                {
                  caption: 'Mini ledger for the driver: revenue ₹7.5 lakh splits into explicit ₹4.3 lakh, implicit ₹2.7 lakh and economic profit ₹0.5 lakh; the bracket marks accounting profit ₹3.2 lakh.',
                  svg: '<svg viewBox="0 0 380 200" width="100%" role="img" aria-label="Horizontal revenue bar of 7.5 lakh split into explicit costs 4.3 lakh, implicit costs 2.7 lakh and economic profit 0.5 lakh, with accounting profit 3.2 lakh marked" font-family="system-ui, sans-serif"><text x="30" y="46" font-size="11" fill="#64748b" text-anchor="start">values in ₹ lakh per year</text><text x="30" y="72" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="start">Revenue ₹7.5 lakh</text><rect x="30" y="90" width="172" height="44" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/><rect x="202" y="90" width="108" height="44" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.4"/><rect x="310" y="90" width="20" height="44" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/><text x="116" y="116" font-size="12" fill="#1e293b" text-anchor="middle">Explicit ₹4.3 lakh</text><text x="256" y="109" font-size="11.5" fill="#1e293b" text-anchor="middle">Implicit</text><text x="256" y="124" font-size="11.5" fill="#1e293b" text-anchor="middle">₹2.7 lakh</text><line x1="320" y1="80" x2="320" y2="90" stroke="#64748b" stroke-width="1.2"/><text x="368" y="74" font-size="10.5" font-weight="bold" fill="#1e293b" text-anchor="end">Economic profit ₹0.5 lakh</text><path d="M 202 150 H 330" stroke="#d97706" stroke-width="2" fill="none"/><line x1="202" y1="142" x2="202" y2="150" stroke="#d97706" stroke-width="2"/><line x1="330" y1="142" x2="330" y2="150" stroke="#d97706" stroke-width="2"/><text x="266" y="170" font-size="11.5" font-weight="bold" fill="#7c3aed" text-anchor="middle">Accounting profit ₹3.2 lakh</text></svg>',
                },
              ],
            },
            {
              q: 'A tuition teacher\'s coaching classes incur explicit costs of ₹2.4 lakh a year and implicit costs of ₹1.8 lakh (a forgone salary and forgone interest). What annual revenue would put her exactly at normal profit?',
              solution: [
                'Take the normal-profit condition: revenue = explicit costs + implicit costs.',
                'Split the costs: 2.4 + 1.8 = 4.2 lakh.',
                'So, revenue of ₹4.2 lakh makes economic profit exactly zero.',
                'Check: with revenue 4.2, accounting profit = 4.2 − 2.4 = 1.8 lakh, which exactly equals the implicit costs of 1.8 — the normal-profit identity holds.',
                'Hence ₹4.2 lakh of revenue is the resting point for her classes.',
              ],
              answer: 'Revenue of ₹4.2 lakh a year — economic profit exactly zero, normal profit.',
            },
            {
              q: 'Two boutiques, A and B, each report an accounting profit of ₹2.0 lakh. A\'s implicit costs are ₹1.2 lakh; B\'s are ₹2.6 lakh. Which boutique\'s resources are well placed, and what does the honest ledger predict for each?',
              solution: [
                'Take the identity for each: economic profit = accounting profit − implicit costs.',
                'For A: 2.0 − 1.2 = +0.8 lakh — above normal.',
                'For B: 2.0 − 2.6 = −0.6 lakh — below normal, an economic loss despite the black ink.',
                'So, A\'s resources earn ₹0.8 lakh more than their best alternative, while B\'s would earn ₹0.6 lakh more elsewhere.',
                'Hence the honest ledger predicts expansion pressure around A and exit pressure around B.',
              ],
              answer: 'A: economic profit ₹0.8 lakh (well placed); B: economic loss ₹0.6 lakh (exit pressure).',
            },
          ],
        },
      ],
    },
  ],
}

const lesson5: Lesson = {
  id: 'fecon-monopoly-oligopoly-and-price-discrimination-first-pass',
  number: '6.5',
  title: 'Monopoly, Oligopoly and Price Discrimination First Pass',
  concepts: [
    'single seller and the whole demand curve',
    'price above marginal cost',
    'deadweight loss of monopoly',
    'oligopoly and interdependence',
    'cartel fragility',
    'price discrimination',
    'degrees of price discrimination',
  ],
  objectives: [
    'Compute a single seller\'s profit at candidate prices on the demand curve $P = 100 - 2Q$ with flat $MC = 20$, and locate the exact profit-maximising price and quantity',
    'Explain why the monopoly price sits above marginal cost and its quantity below the competitive level, and measure the deadweight-loss triangle',
    'Describe oligopoly pricing in words: interdependence, price wars, tacit understandings and the fragility of cartels',
    'Define price discrimination, name its degrees with everyday examples, and show with numbers how it can raise profit and output together',
  ],
  prerequisites: ['fecon-the-structure-census', 'fecon-the-cost-arithmetic'],
  blocks: [
    { kind: 'para', text: 'The structure census lined up the four market structures, the cost-arithmetic lessons built the bakery\'s cost table, and the honest-profit lesson showed why competition grinds economic profit toward zero. This lesson visits the two structures where that grinding fails, plus one extra lever of power: charging different prices to different buyers.' },
    { kind: 'para', text: 'Everything here is a first pass. The full machinery — marginal revenue curves, reaction functions, the prisoner\'s dilemma as a formal game — belongs to Microeconomics. Here we need a demand line, a flat cost line, and the habit of asking what a seller with power can get away with.' },

    { kind: 'heading', text: 'The Single Seller and the Whole Demand Curve' },
    { kind: 'callout', tone: 'definition', title: 'Monopoly', text: 'A market is said to be a monopoly if a single seller of a good with no close substitutes faces the entire demand curve of that market, choosing its own price rather than accepting one as given.' },
    { kind: 'para', text: 'Thus, the monopolist\'s demand curve is not a flat line at the going price — it is the market\'s own demand curve, $P = 100 - 2Q$ in our standing market. Both teeth of the definition must bite. **One seller**: no rival brings this good to market. **No close substitutes**: when the price rises, buyers cannot slide to a near-twin product; their only escape is to buy less. Lose either tooth and the seller\'s power leaks away.' },
    { kind: 'para', text: 'Recall the two postures a firm can take, because this lesson hangs on the difference. A **price taker** — the bakery among thousands of identical bakers — sells any amount at the going price and nothing at a rupee more. A **price maker** faces the whole downward-sloping demand curve and picks one point on it, and that point is a package: a higher price rides with a smaller quantity.' },
    { kind: 'para', text: 'Here is the sentence to keep. Because the whole market\'s demand curve slopes down, **a monopolist that raises its price keeps most of its customers** and loses only the marginal ones. A price taker that raises its price loses everything; a monopolist loses only some sales. That slack is what lets a monopolist charge above cost and keep economic profit alive.' },
    { kind: 'callout', tone: 'historical', title: 'The word itself', text: 'Monopoly comes from the Greek monos, alone, and pōlein, to sell: one seller. Everyday speech is looser than the economists\' version — a brand that merely dominates a market is not yet a monopoly while buyers can switch to close substitutes. Strict monopoly means the substitutes are gone.' },
    { kind: 'para', text: 'A monopolist earning profit is a beacon for imitators, so a monopoly that lasts is always fenced. **Barriers to entry** are that fence: legal grants like patents and licences; control of a key input; set-up costs too vast to cover twice; and network effects, where each new user adds value for every existing user. Barriers also answer what the honest-profit lesson left open: this profit is not competed away because competitors cannot get in.' },
    { kind: 'para', text: 'For example, you already live inside several monopolies:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      'Indian Railways is the only long-distance passenger train operator; a traveller facing a higher fare can switch to a bus or a flight, never to a second train.',
      'Your area\'s electricity distributor holds the sole licence for its wires.',
      'A patented medicine belongs to its patent holder for the patent\'s life.',
      'The lone water-tanker owner in a dry village holds a local monopoly — geography itself is a barrier.',
    ] },
    { kind: 'terms', items: [
      { term: 'Monopoly', def: 'A market with one seller of a good with no close substitutes, so the seller faces the whole demand curve.' },
      { term: 'Price maker', def: 'A seller who chooses its own price off a downward-sloping demand curve; a price taker must accept the going price.' },
      { term: 'Barriers to entry', def: 'Obstacles — legal grants, input control, vast set-up costs, network effects — that keep rivals out.' },
      { term: 'Market power', def: 'The ability to price above marginal cost and still keep customers; absent in perfect competition.' },
      { term: 'Markup', def: 'The gap between price and marginal cost, $P - MC$; here ₹20 rises to ₹60.' },
      { term: 'Deadweight loss', def: 'Surplus destroyed when trades worth more than cost never happen; ₹400 on the standing market.' },
    ] },

    { kind: 'heading', text: 'Pricing by Trial: A Grid of Candidate Prices' },
    { kind: 'para', text: 'How does a price maker actually choose? Start the way a shopkeeper would: try a few prices and count profit. Keep the standing market: buyers demand $Q$ units at price $P$ where $P = 100 - 2Q$, each unit costs a flat ₹20, so $MC = 20$, and fixed cost is set to zero — profit is revenue minus $20 \\times Q$. The bakery\'s lesson holds here too: fixed cost moves the level of profit, never the best price.' },
    { kind: 'para', text: 'At each candidate price, three moves: read the quantity off the demand curve, multiply for revenue, subtract the cost of serving those units. The table walks five prices down the curve, from ₹80 to ₹50.' },
    { kind: 'table', caption: 'Trial prices on the standing market: profit = revenue − 20 × Q. It climbs to ₹800 at P = 60, then slips back at P = 50.', head: ['Price P (₹)', 'Quantity Q', 'Revenue (₹)', 'Cost 20 × Q (₹)', 'Profit (₹)'], rows: [
      ['80', '10', '800', '200', '600'],
      ['70', '15', '1,050', '300', '750'],
      ['65', '17.5', '1,137.5', '350', '787.5'],
      ['60', '20', '1,200', '400', '800 — best'],
      ['50', '25', '1,250', '500', '750'],
    ] },
    { kind: 'example', title: 'A single seller on the standing market: which candidate price earns the most?', steps: [
      'Take the standing market: $Q = (100 - P)/2$ at any price, and each unit costs ₹20.',
      'At $P = 80$: $Q = 10$, revenue $800$, cost $200$, profit $600$.',
      'At $P = 70$: $Q = 15$, revenue $1050$, cost $300$, profit $750$.',
      'At $P = 65$: $Q = 17.5$, revenue $65 \\times 17.5 = 1137.5$, cost $350$, profit $787.5$.',
      'At $P = 60$: $Q = 20$, revenue $1200$, cost $400$, profit $800$.',
      'At $P = 50$: $Q = 25$, revenue $1250$, cost $500$, profit $750$.',
      'Hence profit climbs from ₹600 to ₹800 as price falls from ₹80 to ₹60, then falls again at ₹50 — the grid peaks at $P = 60$.',
    ], answer: 'Best price on the grid: $P = 60$, $Q = 20$, profit ₹800 — which the vertex below confirms as the exact optimum.' },
    { kind: 'para', text: 'Notice the shape. The monopolist does not charge the highest price it can name — at ₹100 nothing sells — nor give the good away. Profit is a hill: too dear and quantity dies, too cheap and margin dies. The grid walked up the hill; the next section pins the top.' },
    { kind: 'callout', tone: 'warn', title: 'Not the highest price', text: 'A monopolist maximises profit, not price. The top of the demand curve, ₹100, sells zero units. Charging all the market can bear means charging the profit-maximising amount — here ₹60, forty rupees below the very top. Exam-style traps love this sentence.' },

    { kind: 'heading', text: 'The Exact Optimum and the Cost of Power' },
    { kind: 'equation', latex: '\\pi(Q) = (100 - 2Q)\,Q - 20\,Q = 80Q - 2Q^{2}', note: 'The single seller\'s profit as one function of its one choice variable, quantity.' },
    { kind: 'derivation', title: 'The Top of the Profit Hill', statement: 'On the standing market demand $P = 100 - 2Q$ with flat $MC = 20$, find the profit-maximising quantity and price.', steps: [
      { label: 'Write profit in one variable', formula: '\\pi(Q) = (100 - 2Q)\,Q - 20\,Q', explanation: 'Revenue is price times quantity, price read off the demand curve; cost is ₹20 per unit.' },
      { label: 'Collect the parabola', formula: '\\pi(Q) = 80Q - 2Q^{2}', explanation: 'Expanding gives a downward-opening parabola in Q — the profit hill of the grid, drawn in full.' },
      { label: 'Use the vertex', formula: 'Q^{*} = \\frac{80}{2 \\times 2} = 20', explanation: 'A parabola $aQ - bQ^{2}$ peaks at $Q = \\frac{a}{2b}$; here $a = 80$ and $b = 2$, so the peak is at $Q = 20$.' },
      { label: 'Read the price off demand', formula: 'P^{*} = 100 - 2(20) = 60', explanation: 'The seller charges the highest price at which those 20 units still sell.' },
      { label: 'Count the profit', formula: '\\pi(20) = 60 \\times 20 - 20 \\times 20 = 800', explanation: 'Revenue ₹1,200 minus cost ₹400 — the grid\'s best row, now known to be the peak.' },
    ], result: 'The single seller maximises profit at $Q^{*} = 20$ and $P^{*} = 60$, earning $\\pi^{*} = 800$.' },
    { kind: 'para', text: 'The vertex algebra is the whole first-pass story of monopoly pricing. Microeconomics re-derives the same peak as the rule that marginal revenue equals marginal cost and generalises it; here one parabola was enough.' },
    { kind: 'para', text: 'Now set the monopolist beside the price-taking benchmark. A competitive market serves every unit buyers value above cost: price is pushed to marginal cost, $100 - 2Q = 20$, so $Q = 40$ units trade at $P = 20$. The monopolist stops at 20 units and ₹60 — the price ₹40 above cost, the quantity half. Units 21 to 40 would have sold above cost; those trades never happen.' },
    { kind: 'example', title: 'What would price-taking sellers do on the same market?', steps: [
      'Take the competitive discipline: price is pushed to marginal cost, so set $P = MC = 20$.',
      'Solve $100 - 2Q = 20$ to get $Q = 40$ units at $P = 20$.',
      'Check the books: each unit sells at ₹20 and costs ₹20, so economic profit is zero.',
      'Compare: the monopolist sells 20 units at ₹60 and earns ₹800 — price triple, quantity half, profit protected by barriers.',
    ], answer: 'Competition: $Q = 40$ at $P = 20$, zero economic profit; monopoly: $Q = 20$ at $P = 60$, profit ₹800.' },
    { kind: 'derivation', title: 'The Deadweight Triangle', statement: 'Measure the surplus destroyed when the standing market is served by a single seller instead of price-taking sellers.', steps: [
      { label: 'Locate the two quantities', formula: 'Q_{\\text{comp}} = 40, \\quad Q_{\\text{mon}} = 20', explanation: 'The competitive market trades every unit worth more than ₹20; the single seller stops at 20. The lost trades run from unit 21 to unit 40.' },
      { label: 'Measure the triangle\'s legs', formula: '\\text{base} = 20, \\quad \\text{height} = 60 - 20 = 40', explanation: 'The base is the quantity gap; the height is the gap between what unit 20 is worth (₹60) and costs (₹20).' },
      { label: 'Halve the rectangle', formula: '\\text{DWL} = \\frac{1}{2} \\times 20 \\times 40 = 400', explanation: 'Across the lost units the demand line falls from ₹60 to ₹20, so the destroyed surplus is a triangle.' },
    ], result: 'Monopoly destroys $400$ of surplus: the triangle between the demand line and $MC = 20$ from $Q = 20$ to $Q = 40$.' },
    { kind: 'para', text: 'The figure below draws the whole argument at once: the demand line, the flat cost line, the competitive crossing C, the monopoly stopping point M, the profit rectangle and the deadweight triangle.' },
    { kind: 'figure', caption: 'The single seller on the standing market. Demand meets the flat cost line MC = 20 at the competitive point C (40, 20). The monopolist stops at M (20, 60): the rectangle is its ₹800 profit, (60 − 20) × 20; the triangle is the ₹400 of surplus destroyed — trades buyers valued above ₹20 that never happened.', svg: '<svg viewBox="0 0 720 500" role="img" aria-label="Monopoly pricing on the demand curve P equals 100 minus 2Q with marginal cost 20: the competitive point C at 40 units and price 20, the monopoly point M at 20 units and price 60, the profit rectangle of 800 rupees and the deadweight-loss triangle of 400 rupees"><line x1="90" y1="70" x2="90" y2="430" stroke="#1e293b" stroke-width="1.6"/><polygon points="90,60 86,72 94,72" fill="#1e293b"/><line x1="90" y1="430" x2="650" y2="430" stroke="#1e293b" stroke-width="1.6"/><polygon points="658,430 646,425 646,435" fill="#1e293b"/><text x="95" y="52" font-size="13" fill="#1e293b">P (₹ per unit)</text><text x="650" y="472" font-size="13" fill="#1e293b" text-anchor="end">Q (units per week)</text><text x="78" y="74" font-size="11.5" fill="#1e293b" text-anchor="end">100</text><line x1="84" y1="70" x2="90" y2="70" stroke="#1e293b" stroke-width="1.2"/><text x="78" y="218" font-size="11.5" fill="#1e293b" text-anchor="end">60</text><line x1="84" y1="214" x2="90" y2="214" stroke="#1e293b" stroke-width="1.2"/><text x="78" y="362" font-size="11.5" fill="#1e293b" text-anchor="end">20</text><line x1="84" y1="358" x2="90" y2="358" stroke="#1e293b" stroke-width="1.2"/><text x="78" y="434" font-size="11.5" fill="#1e293b" text-anchor="end">0</text><line x1="310" y1="430" x2="310" y2="436" stroke="#1e293b" stroke-width="1.2"/><text x="310" y="450" font-size="11.5" fill="#1e293b" text-anchor="middle">20</text><line x1="530" y1="430" x2="530" y2="436" stroke="#1e293b" stroke-width="1.2"/><text x="530" y="450" font-size="11.5" fill="#1e293b" text-anchor="middle">40</text><line x1="640" y1="430" x2="640" y2="436" stroke="#1e293b" stroke-width="1.2"/><text x="640" y="450" font-size="11.5" fill="#1e293b" text-anchor="middle">50</text><polygon points="90,358 310,358 310,214 90,214" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><polygon points="310,214 530,358 310,358" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/><line x1="310" y1="358" x2="310" y2="430" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="530" y1="358" x2="530" y2="430" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="90" y1="358" x2="640" y2="358" stroke="#334155" stroke-width="2.4"/><text x="150" y="348" font-size="12.5" fill="#334155">MC = 20</text><line x1="90" y1="70" x2="640" y2="430" stroke="#2563eb" stroke-width="2.6"/><text x="200" y="108" font-size="12.5" fill="#2563eb">D: P = 100 − 2Q</text><circle cx="310" cy="214" r="6" fill="#7c3aed" stroke="#ffffff" stroke-width="1.6"/><text x="324" y="205" font-size="12.5" fill="#7c3aed">M (20, 60)</text><circle cx="530" cy="358" r="6" fill="#334155" stroke="#ffffff" stroke-width="1.6"/><text x="544" y="349" font-size="12.5" fill="#334155">C (40, 20)</text><text x="200" y="286" font-size="12.5" fill="#1e293b" text-anchor="middle">Profit = ₹800</text><text x="200" y="306" font-size="11.5" fill="#1e293b" text-anchor="middle">(60 − 20) × 20 = 800</text><text x="370" y="300" font-size="12.5" fill="#dc2626" text-anchor="middle">Deadweight loss</text><text x="375" y="320" font-size="11.5" fill="#dc2626" text-anchor="middle">½ × 20 × 40 = 400</text></svg>' },
    { kind: 'callout', tone: 'insight', title: 'A transfer and a loss', text: 'Read the two shaded shapes differently. The rectangle is a transfer: ₹800 moves from buyers to the seller — bad luck for buyers, but the money still exists. The triangle is a loss to everyone: value evaporates because profitable trades never occur. Only the triangle is deadweight.' },
    { kind: 'formula', name: 'Profit of a price maker', latex: '\\pi(Q) = P(Q) \\times Q - MC \\times Q', note: 'Flat marginal cost, no fixed cost: choose quantity first, price second.' },
    { kind: 'formula', name: 'Peak of the profit parabola', latex: '\\pi(Q) = aQ - bQ^{2} \\Rightarrow Q^{*} = \\frac{a}{2b}', note: 'A price grid narrows the peak; the vertex pins it.' },
    { kind: 'formula', name: 'Deadweight-loss triangle', latex: '\\text{DWL} = \\frac{1}{2} \\times (Q_{\\text{comp}} - Q^{*}) \\times (P^{*} - MC)', note: 'Here ½ × 20 × 40 = ₹400.' },

    { kind: 'heading', text: 'Oligopoly: When Your Best Move Depends on Theirs' },
    { kind: 'callout', tone: 'definition', title: 'Oligopoly', text: 'A market is said to be an oligopoly if a few large sellers dominate it, each so big that its own price and output choices change the outcome every other seller faces.' },
    { kind: 'para', text: 'Thus, seller A\'s sales depend on seller B\'s price: when B cuts its fare, A\'s demand curve shifts left. No other structure has this property — the competitive firm is too small to matter, and the monopolist has nobody to watch.' },
    { kind: 'para', text: 'Between the one-seller and many-seller worlds lies the crowded middle: two airlines on a route, a handful of telecom giants, a dozen cement producers. What defines it is not the head-count but the **interdependence**: each seller\'s best move depends on what the others do. A monopolist studies its demand curve; an oligopolist studies its rivals first, the demand curve second — which is why the honest answer to most oligopoly questions is: it depends on the others.' },
    { kind: 'para', text: 'First pass, then: two recurring patterns, one loud, one quiet. The loud one is the **price war**. One seller cuts to steal customers; rivals match to win them back; the first cuts again, and the price slides toward cost while buyers celebrate. India watched a famous round in mobile telecom after Reliance Jio\'s 2016 entry: free voice calls and very cheap data forced every rival to match, and data prices collapsed.' },
    { kind: 'para', text: 'The quiet pattern is the opposite. Rivals drift into a **tacit understanding**: nobody signs anything, but each sees that a price cut would be matched within the week, so nobody cuts, and prices settle comfortably above cost. A **cartel** goes further — an explicit agreement to fix prices or share the market, usually secret, because open price-fixing is unlawful under India\'s Competition Act, 2002.' },
    { kind: 'para', text: 'Why are cartels fragile even in secret? Because the agreement asks every member to leave money on the table. Take an illustrative route flown by two airlines: demand fixed at 1,000 passengers a day (an assumed value), split 500–500 when fares match, and every passenger costing ₹300 to carry. Each cell shows daily earnings.' },
    { kind: 'table', caption: 'An illustrative fare grid with assumed values; the lone undercutter takes all 1,000 passengers. Read each cell as daily earnings for A and B.', head: ['', 'B holds ₹500', 'B undercuts ₹450'], rows: [
      ['A holds ₹500', 'each ₹1,00,000', 'A ₹0; B ₹1,50,000'],
      ['A undercuts ₹450', 'A ₹1,50,000; B ₹0', 'each ₹75,000'],
    ] },
    { kind: 'para', text: 'Read the grid from Airline A\'s seat. If B holds, undercutting lifts A from ₹1,00,000 to ₹1,50,000; if B undercuts, holding earns A nothing while matching still earns ₹75,000. Either way undercutting looks better — and B, reading the same grid from the other side, reasons identically. So both undercut and both land at ₹75,000, worse than the ₹1,00,000 of holding together. Each member\'s private temptation unravels the group\'s joint good: the **prisoner\'s-dilemma flavour** of oligopoly, named without the game-theory machinery that Microeconomics owns.' },
    { kind: 'terms', items: [
      { term: 'Oligopoly', def: 'A market with a few large sellers, each big enough that its moves change the outcome for the others.' },
      { term: 'Interdependence', def: 'The defining feature of oligopoly: each seller\'s best move depends on what rivals do.' },
      { term: 'Price war', def: 'Rounds of matching price cuts that slide prices toward cost.' },
      { term: 'Cartel', def: 'An explicit agreement to fix prices or share a market, usually secret because open price-fixing is unlawful.' },
      { term: 'Tacit understanding', def: 'High prices kept without any agreement: a cut would be matched, so nobody cuts.' },
    ] },

    { kind: 'heading', text: 'Price Discrimination: One Good, Several Prices' },
    { kind: 'callout', tone: 'definition', title: 'Price discrimination', text: 'Price discrimination is said to occur when a seller charges different prices for the same good to different buyers, the differences tracking willingness to pay, not cost.' },
    { kind: 'para', text: 'Thus, the Saturday-night seat and the Tuesday-afternoon seat cost the cinema the same to show, yet sell for $P_{A} = 460$ and $P_{B} = 160$ against one $MC = 100$. Two clauses guard the definition. **The same good**: a deluxe room at a higher price is a different product. **Not cost**: a delivery fee for a distant pin code passes on cost; neither case is discrimination.' },
    { kind: 'para', text: 'Sellers grade the practice into three degrees. For example, in everyday Indian life:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      '**Perfect (first-degree) discrimination**: every buyer pays exactly their own maximum — the vendor who reads each customer\'s face and haggles to the limit. Rare, but a useful benchmark.',
      '**Discrimination by segment** (the textbook\'s third degree): identified groups pay different prices — railway fare classes, student discounts, airline buckets, night data packs cheaper than daytime ones.',
      '**Discrimination by quantity** (the second degree): the price per unit falls as buyers take more — the 3 GB pack costs less per gigabyte than the 1 GB one, so buyers sort themselves.',
    ] },
    { kind: 'table', caption: 'The three degrees in words. Mind the textbook ordering: perfect is first, segment third, quantity second — learn the names, not the numbers.', head: ['Degree', 'Rule in words', 'Everyday Indian examples'], rows: [
      ['Perfect (first)', 'Each buyer pays their own maximum', 'Haggling at the mandi; an auction'],
      ['By segment (third)', 'Identified groups pay different prices', 'Railway classes; student discounts; airline buckets; night packs'],
      ['By quantity (second)', 'Price per unit falls with quantity', 'Bigger recharge packs costing less per GB'],
    ] },
    { kind: 'para', text: 'Discrimination works only under three conditions. The seller needs **market power** — a price taker cannot charge two prices for one good. It must be able to **separate buyers** by willingness to pay — by identity card, booking class, time of day. And **resale must be blocked**: if the cheap segment could resell to the dear one, the cheap buyers would become competitors and the gap would collapse. A railway prints the class on the ticket and an airline prints the passenger\'s name — that is the fence. Arbitrage is the enemy of discrimination.' },
    { kind: 'example', title: 'A single screen, two shows: one fare for all, or two separate fares?', steps: [
      'Take the audiences: Saturday night, three viewers willing to pay at most ₹500, ₹480 and ₹460; weekday afternoon, five viewers at ₹200, ₹180, ₹160, ₹140 and ₹120; every viewer costs ₹100 (flat MC).',
      'Try one fare: at ₹460 only the Saturday trio comes, earning $(460 - 100) \\times 3 = 1080$.',
      'Check the other single fares: ₹500 earns $400$, ₹480 earns $760$, ₹200 fills four seats for $400$, ₹160 fills six for $360$ — none beats ₹460, and the weekday viewers stay home.',
      'Now, allow two fares: keep ₹460 on Saturday night, set the weekday fare at ₹160.',
      'So, the weekend margin is $360 \\times 3 = 1080$ and the weekday margin is $60 \\times 3 = 180$; checking ₹200, ₹180 and ₹140 for the weekday, ₹160 stays the best.',
      'Hence two fares earn ₹1,260 against the best single fare\'s ₹1,080, and seats filled rise from 3 to 6.',
    ], answer: 'Two fares beat one: profit ₹1,260 versus ₹1,080, output up from 3 seats to 6.' },
    { kind: 'para', text: 'The figure below draws the two audiences: each bar is one viewer\'s maximum price, the dashed line in each panel is that show\'s fare, and outlined bars are viewers who stay home.' },
    { kind: 'figure', caption: 'One screen, two audiences, two fares. Bars are willingness to pay per viewer; the cost line is ₹100 in both panels. A single ₹460 fare sells only the three Saturday seats; two fares — ₹460 and ₹160 — sell 6 seats, moving output toward the serve-everyone level of 8.', svg: '<svg viewBox="0 0 720 330" role="img" aria-label="Two panels of willingness-to-pay bars: Saturday night has three viewers at 500, 480 and 460 rupees with a fare of 460 and all three served; weekday afternoon has five viewers at 200, 180, 160, 140 and 120 rupees with a fare of 160, three served, and the same flat cost line of 100 rupees in both panels"><text x="190" y="21" font-size="11.5" fill="#64748b" text-anchor="middle">maximum price (₹ per seat)</text><text x="190" y="36" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">Saturday night</text><text x="190" y="52" font-size="11.5" fill="#64748b" text-anchor="middle">3 viewers, all served</text><line x1="40" y1="54" x2="40" y2="300" stroke="#1e293b" stroke-width="1.5"/><polygon points="40,48 36,58 44,58" fill="#1e293b"/><line x1="40" y1="300" x2="340" y2="300" stroke="#1e293b" stroke-width="1.5"/><line x1="34" y1="300" x2="40" y2="300" stroke="#1e293b" stroke-width="1.2"/><text x="30" y="304" font-size="11" fill="#1e293b" text-anchor="end">0</text><line x1="34" y1="252" x2="40" y2="252" stroke="#1e293b" stroke-width="1.2"/><text x="30" y="256" font-size="11" fill="#1e293b" text-anchor="end">100</text><line x1="34" y1="204" x2="40" y2="204" stroke="#1e293b" stroke-width="1.2"/><text x="30" y="208" font-size="11" fill="#1e293b" text-anchor="end">200</text><line x1="34" y1="156" x2="40" y2="156" stroke="#1e293b" stroke-width="1.2"/><text x="30" y="160" font-size="11" fill="#1e293b" text-anchor="end">300</text><line x1="34" y1="108" x2="40" y2="108" stroke="#1e293b" stroke-width="1.2"/><text x="30" y="112" font-size="11" fill="#1e293b" text-anchor="end">400</text><line x1="34" y1="60" x2="40" y2="60" stroke="#1e293b" stroke-width="1.2"/><text x="30" y="64" font-size="11" fill="#1e293b" text-anchor="end">500</text><rect x="60" y="60" width="38" height="240" fill="#2563eb"/><rect x="120" y="69.6" width="38" height="230.4" fill="#2563eb"/><rect x="180" y="79.2" width="38" height="220.8" fill="#2563eb"/><text x="79" y="98" font-size="11.5" fill="#ffffff" text-anchor="middle">500</text><text x="139" y="98" font-size="11.5" fill="#ffffff" text-anchor="middle">480</text><text x="199" y="98" font-size="11.5" fill="#ffffff" text-anchor="middle">460</text><line x1="40" y1="79.2" x2="340" y2="79.2" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="6 4"/><text x="340" y="71" font-size="12" fill="#7c3aed" text-anchor="end">fare ₹460</text><line x1="40" y1="252" x2="340" y2="252" stroke="#334155" stroke-width="1.8" stroke-dasharray="6 4"/><text x="340" y="244" font-size="12" fill="#334155" text-anchor="end">MC = ₹100</text><text x="549" y="21" font-size="11.5" fill="#64748b" text-anchor="middle">same scale (₹ per seat)</text><text x="549" y="36" font-size="14" font-weight="600" fill="#1e293b" text-anchor="middle">Weekday afternoon</text><text x="549" y="52" font-size="11.5" fill="#64748b" text-anchor="middle">5 viewers, 3 served</text><line x1="390" y1="54" x2="390" y2="300" stroke="#1e293b" stroke-width="1.5"/><polygon points="390,48 386,58 394,58" fill="#1e293b"/><line x1="390" y1="300" x2="700" y2="300" stroke="#1e293b" stroke-width="1.5"/><line x1="384" y1="300" x2="390" y2="300" stroke="#1e293b" stroke-width="1.2"/><text x="380" y="304" font-size="11" fill="#1e293b" text-anchor="end">0</text><line x1="384" y1="252" x2="390" y2="252" stroke="#1e293b" stroke-width="1.2"/><text x="380" y="256" font-size="11" fill="#1e293b" text-anchor="end">100</text><line x1="384" y1="204" x2="390" y2="204" stroke="#1e293b" stroke-width="1.2"/><text x="380" y="208" font-size="11" fill="#1e293b" text-anchor="end">200</text><rect x="410" y="204" width="38" height="96" fill="#2563eb"/><rect x="470" y="213.6" width="38" height="86.4" fill="#2563eb"/><rect x="530" y="223.2" width="38" height="76.8" fill="#2563eb"/><rect x="590" y="232.8" width="38" height="67.2" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><rect x="650" y="242.4" width="38" height="57.6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><text x="429" y="242" font-size="11.5" fill="#ffffff" text-anchor="middle">200</text><text x="489" y="242" font-size="11.5" fill="#ffffff" text-anchor="middle">180</text><text x="549" y="242" font-size="11.5" fill="#ffffff" text-anchor="middle">160</text><text x="609" y="278" font-size="11.5" fill="#1e293b" text-anchor="middle">140</text><text x="669" y="278" font-size="11.5" fill="#1e293b" text-anchor="middle">120</text><line x1="390" y1="223.2" x2="700" y2="223.2" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="6 4"/><text x="700" y="215" font-size="12" fill="#7c3aed" text-anchor="end">fare ₹160</text><line x1="390" y1="252" x2="700" y2="252" stroke="#334155" stroke-width="1.8" stroke-dasharray="6 4"/></svg>' },
    { kind: 'callout', tone: 'warn', title: 'Block the resale', text: 'Two fares survive only because a Saturday-night ticket cannot be resold to a weekday viewer at a profit. Wherever resale is cheap, price gaps cannot survive either. Whenever you see stable gaps, look for the barrier: a name on the ticket, a sealed pack.' },
    { kind: 'formula', name: 'Two-fare profit', latex: '\\pi = (P_{A} - MC)\,Q_{A} + (P_{B} - MC)\,Q_{B}', note: 'Discrimination profit: add the margin earned in each segment.' },
    { kind: 'terms', items: [
      { term: 'Price discrimination', def: 'Charging different buyers different prices for the same good, based on willingness to pay rather than cost.' },
      { term: 'Perfect price discrimination', def: 'Every buyer pays exactly their own maximum; the seller takes all surplus.' },
      { term: 'Discrimination by segment', def: 'Identified groups — students, seniors, peak and off-peak travellers — pay different prices.' },
      { term: 'Discrimination by quantity', def: 'The price per unit falls as more is bought, letting buyers sort themselves.' },
      { term: 'Arbitrage', def: 'Buying in the cheap segment to resell in the dear one; discrimination collapses unless it is blocked.' },
    ] },

    { kind: 'heading', text: 'The Two Sides of Price Discrimination' },
    { kind: 'para', text: 'The cinema arithmetic delivered an uncomfortable pair of facts: discrimination raised profit from ₹1,080 to ₹1,260, and raised seats sold from 3 to 6. That is the two-sided honesty of the topic. Against the single-price monopoly, discrimination can move output **toward** the competitive level — viewers who value a seat above its ₹100 cost now get one. Perfect discrimination carries this to the limit: every buyer above cost is served, which is the competitive quantity — but the seller keeps every rupee of surplus. Output: competitive. Distribution: everything to the seller.' },
    { kind: 'para', text: 'So keep two columns in the welfare ledger. When a second price opens the good to a group the single price had priced out, output and total surplus can both rise — the sleeper-class argument for the railway\'s fare ladder. When discrimination merely slices the same customers into finer tiers, buyers keep less of the surplus they used to keep. Which column dominates is a case-by-case judgement.' },
    { kind: 'para', text: 'Train the eye on the Indian register. The railway coach list — second sitting, sleeper, AC 3-tier, AC 2-tier, first AC — sells the same journey at several prices, and the same berth costs more when demand runs heavy. Telecom recharge pages stack the buckets: a one-day pack, a night pack, a 2 GB and a 3 GB monthly, sorting buyers by hour and by quantity. The cinema hall charges a morning-show price and a weekend-evening price for the very same seats. Purists note the AC berth is genuinely cooler — but the fare ladder climbs far beyond that cost; sorting by willingness to pay does the heavy lifting.' },
    { kind: 'callout', tone: 'insight', title: 'Why the whole train runs', text: 'Why does a long-distance train carry both the cheap berth and the dear one? The low fare fills the coaches with travellers who would not otherwise come; the high fare harvests those who will pay for comfort. The fare ladder is this whole lesson wearing a uniform.' },

    { kind: 'heading', text: 'What to Carry Forward' },
    { kind: 'para', text: 'Carry four sentences. A monopolist faces the whole demand curve, so its price sits above marginal cost — ₹60 against ₹20 here — and its quantity below the competitive level. Its profit is a transfer from buyers; the trades it never makes are a deadweight loss. Oligopoly replaces one seller\'s arithmetic with several sellers\' mutual guessing, so price wars and quiet understandings take turns. And a seller with power can split its price, charging each segment what it bears — raising profit and, sometimes, output.' },
    { kind: 'para', text: 'Everything we only previewed — marginal revenue, reaction functions, the prisoner\'s dilemma as a formal game — is derived properly in Microeconomics. The first pass is complete: you can read a fare table, a recharge page or a cartel headline and know which structure you are looking at, and roughly what number the seller is chasing.' },

    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'Why can a monopolist keep its price above marginal cost without losing all its customers?', options: [
        'It is the sole seller of a good with no close substitutes, so a higher price sheds only marginal buyers',
        'A government subsidy always covers high prices',
        'Marginal cost is zero for a single seller',
        'Buyers must buy one unit whatever the price',
      ], answer: 0, explain: 'The whole downward-sloping demand curve belongs to the monopolist: a price rise trims quantity (20 to 10 units as price goes ₹60 to ₹80) without emptying the market. The subsidy is invented, marginal cost is a cost fact, and at ₹100 nothing sells at all.' },
      { q: 'On the demand curve $P = 100 - 2Q$ with $MC = 20$, which price maximises the single seller\'s profit?', options: [
        '₹100, the highest price',
        '₹20, equal to marginal cost',
        '₹60, the peak of the profit hill',
        '₹70, a mid-grid price',
      ], answer: 2, explain: 'The grid tops out at ₹800 at ₹60, and the vertex of $\\pi(Q) = 80Q - 2Q^{2}$ confirms the peak at $Q = 20$. ₹100 sells nothing, ₹20 is the price-taking outcome with zero profit, and ₹70 earns only ₹750.' },
      { q: 'On the standing market, the deadweight loss of monopoly is:', options: [
        '₹800, the monopolist\'s profit',
        '₹400, the triangle between demand and MC from Q = 20 to Q = 40',
        '₹1,200, the monopolist\'s revenue',
        'Zero, because the monopolist chose its point voluntarily',
      ], answer: 1, explain: 'Units 21 to 40 never trade though each is worth more than the ₹20 it costs: the destroyed surplus is ½ × 20 × 40 = ₹400. The ₹800 is the transfer rectangle and ₹1,200 is revenue; one side choosing freely is not both sides gaining.' },
      { q: 'Why do cartel agreements tend to be fragile?', options: [
        'Members always earn losses',
        'Cartels can only sell perishable goods',
        'Governments force cartels to publish agreements',
        'Each member earns more by quietly undercutting, so all are tempted',
      ], answer: 3, explain: 'Undercutting pays ₹1,50,000 against ₹1,00,000 when the rival holds, and matching pays ₹75,000 against nothing when the rival undercuts — so both undercut and both land at ₹75,000. The other options invent facts; cartels stay secret because open price-fixing is unlawful.' },
      { q: 'Which of these is NOT a condition for price discrimination to work?', options: [
        'The seller must have market power',
        'The seller must separate buyers by willingness to pay',
        'Cheap-segment buyers must be able to resell easily to the dear segment',
        'Resale between segments must be blocked',
      ], answer: 2, explain: 'Easy resale is the killer, not the requirement: if weekday viewers could resell to Saturday-night viewers, the two fares would collapse into one. Market power, separability and blocked resale are the real conditions — this option states the opposite of the third.' },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A single seller faces demand $P = 80 - Q$ with flat marginal cost ₹10 and no fixed cost. Compute profit at ₹60, ₹50 and ₹40, then find the exact optimum.', solution: [
          'Take each price to the demand curve: ₹60 gives $Q = 20$, ₹50 gives $Q = 30$, ₹40 gives $Q = 40$.',
          'Compute profit as revenue minus $10 \\times Q$: $1000$, then $1200$, then $1200$ again.',
          'So, the grid peaks twice at ₹1,200 — the true top lies between ₹50 and ₹40.',
          'Now, write $\\pi(Q) = 70Q - Q^{2}$; its vertex sits at $Q^{*} = \\frac{70}{2} = 35$, priced at $P^{*} = 80 - 35 = 45$.',
          'Check: $\\pi(35) = 2450 - 1225 = 1225$, beating the grid\'s ₹1,200.',
          'Hence the seller picks $Q = 35$ at $P = 45$, earning ₹1,225.',
        ], answer: 'Grid: ₹1,000 at ₹60, ₹1,200 at ₹50 and ₹40; exact optimum Q = 35, P = 45, profit ₹1,225.' },
        { q: 'On the market with demand $P = 60 - Q$ and flat $MC = 10$, find the competitive quantity and price, the single seller\'s quantity and price, and the deadweight loss.', solution: [
          'Split the job: competitive quantity, monopoly quantity, triangle last.',
          'Take competition: $60 - Q = 10$ gives $Q = 50$ at $P = 10$.',
          'Now, the seller: $\\pi(Q) = 50Q - Q^{2}$ peaks at $Q^{*} = 25$ with $P^{*} = 35$ and profit $(35 - 10) \\times 25 = 625$.',
          'So, the quantity gap and the price gap are both $25$.',
          'Hence $\\text{DWL} = \\frac{1}{2} \\times 25 \\times 25 = 312.5$.',
        ], answer: 'Competition: Q = 50 at P = 10; single seller: Q = 25 at P = 35, profit ₹625; deadweight loss 312.5.', figures: [
          { caption: 'Demand P = 60 − Q against MC = 10: competitive C (50, 10), monopoly M (25, 35), profit rectangle 625, deadweight triangle 312.5.', svg: '<svg viewBox="0 0 600 340" role="img" aria-label="Demand P equals 60 minus Q against flat MC equals 10: competitive point C at 50 units and price 10, monopoly point M at 25 units and price 35, profit rectangle 625 and deadweight triangle 312.5"><line x1="70" y1="80" x2="70" y2="290" stroke="#1e293b" stroke-width="1.5"/><polygon points="70,72 66,82 74,82" fill="#1e293b"/><line x1="70" y1="290" x2="585" y2="290" stroke="#1e293b" stroke-width="1.5"/><polygon points="592,290 582,285 582,295" fill="#1e293b"/><text x="20" y="88" font-size="12" fill="#1e293b">P (₹)</text><text x="555" y="316" font-size="12" fill="#1e293b" text-anchor="end">Q (units)</text><text x="62" y="171.5" font-size="11" fill="#1e293b" text-anchor="end">35</text><line x1="64" y1="167.5" x2="70" y2="167.5" stroke="#1e293b" stroke-width="1.2"/><text x="62" y="259" font-size="11" fill="#1e293b" text-anchor="end">10</text><line x1="64" y1="255" x2="70" y2="255" stroke="#1e293b" stroke-width="1.2"/><text x="62" y="294" font-size="11" fill="#1e293b" text-anchor="end">0</text><line x1="320" y1="290" x2="320" y2="296" stroke="#1e293b" stroke-width="1.2"/><text x="320" y="310" font-size="11" fill="#1e293b" text-anchor="middle">25</text><line x1="570" y1="290" x2="570" y2="296" stroke="#1e293b" stroke-width="1.2"/><text x="570" y="310" font-size="11" fill="#1e293b" text-anchor="middle">50</text><polygon points="70,255 320,255 320,167.5 70,167.5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.3"/><polygon points="320,167.5 570,255 320,255" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.3"/><line x1="320" y1="255" x2="320" y2="290" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="570" y1="255" x2="570" y2="290" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="70" y1="255" x2="570" y2="255" stroke="#334155" stroke-width="2.2"/><text x="130" y="247" font-size="11.5" fill="#334155">MC = 10</text><line x1="70" y1="80" x2="570" y2="290" stroke="#2563eb" stroke-width="2.4"/><text x="160" y="96" font-size="11.5" fill="#2563eb">D: P = 60 − Q</text><circle cx="320" cy="167.5" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.4"/><text x="340" y="158" font-size="11.5" fill="#7c3aed">M (25, 35)</text><circle cx="570" cy="255" r="5" fill="#334155" stroke="#ffffff" stroke-width="1.4"/><text x="500" y="272" font-size="11.5" fill="#334155">C (50, 10)</text><text x="195" y="214" font-size="11.5" fill="#1e293b" text-anchor="middle">Profit = 625</text><text x="400" y="232" font-size="11.5" fill="#dc2626" text-anchor="middle">DWL = 312.5</text></svg>' },
        ] },
        { q: 'Two milk vendors agree to sell at ₹48 a litre, each serving 300 litres a day; each litre costs ₹30. Find each vendor\'s daily profit under the agreement, the profit of one who quietly charges ₹44 and takes all 600 litres, and why the deal is fragile.', solution: [
          'Take the agreement: each earns $(48 - 30) \\times 300 = 5400$ a day.',
          'Now, the cheat: ₹44 sells 600 litres at a margin of ₹14, earning $14 \\times 600 = 8400$.',
          'So, cheating pays ₹8,400 against ₹5,400.',
          'Check mutual undercutting: each earns $14 \\times 300 = 4200$, worse than ₹5,400.',
          'Hence every member is tempted to undercut, and the deal unravels as cartels do.',
        ], answer: '₹5,400 each; ₹8,400 to the lone cheater; ₹4,200 each if both cheat — the cartel is fragile.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A swimming academy has evening learners willing to pay at most ₹800, ₹700 and ₹600, and morning learners at ₹400, ₹350, ₹300 and ₹250; each learner costs ₹200 to teach. Find the best single fee, then the profit with separate fees, and the change in learners taught.', solution: [
          'Take single fees: ₹600 fills the evening for $(600 - 200) \\times 3 = 1200$; ₹400 fills four seats for $800$; ₹300 fills six for $600$ — none beats ₹600.',
          'Now, two fees: evening stays at ₹600 ($1200$); morning at ₹300 fills three seats for $(300 - 200) \\times 3 = 300$.',
          'Check morning: ₹400 earns $200$, ₹350 earns $300$, ₹250 earns $200$ — ₹300 is best.',
          'So, two fees earn $1500$ against ₹1,200, and learners rise from 3 to 6.',
          'Hence evening ₹600, morning ₹300.',
        ], answer: 'Best single fee ₹600 → ₹1,200 (3 learners); two fees ₹600 and ₹300 → ₹1,500 (6 learners).', figures: [
          { caption: 'Evening learners (₹800, ₹700, ₹600) all clear a ₹600 fee; morning learners face ₹300 and three of four buy.', svg: '<svg viewBox="0 0 620 296" role="img" aria-label="Two bar panels: evening learners willing to pay 800, 700 and 600 rupees with a fee of 600, all three served; morning learners at 400, 350, 300 and 250 rupees with a fee of 300, three served and one staying home"><text x="310" y="18" font-size="11.5" fill="#64748b" text-anchor="middle">willingness to pay (₹ per lesson)</text><text x="125" y="36" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle">Evening — 3 learners</text><line x1="50" y1="64" x2="50" y2="270" stroke="#1e293b" stroke-width="1.5"/><polygon points="50,57 46,67 54,67" fill="#1e293b"/><line x1="50" y1="270" x2="200" y2="270" stroke="#1e293b" stroke-width="1.5"/><rect x="70" y="70" width="30" height="200" fill="#2563eb"/><rect x="110" y="95" width="30" height="175" fill="#2563eb"/><rect x="150" y="120" width="30" height="150" fill="#2563eb"/><text x="85" y="145" font-size="11.5" fill="#ffffff" text-anchor="middle">800</text><text x="125" y="145" font-size="11.5" fill="#ffffff" text-anchor="middle">700</text><text x="165" y="145" font-size="11.5" fill="#ffffff" text-anchor="middle">600</text><line x1="50" y1="120" x2="200" y2="120" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="6 4"/><text x="206" y="124" font-size="12" fill="#7c3aed">fee ₹600</text><text x="440" y="36" font-size="13.5" font-weight="600" fill="#1e293b" text-anchor="middle">Morning — 4 learners</text><line x1="330" y1="64" x2="330" y2="270" stroke="#1e293b" stroke-width="1.5"/><polygon points="330,57 326,67 334,67" fill="#1e293b"/><line x1="330" y1="270" x2="540" y2="270" stroke="#1e293b" stroke-width="1.5"/><rect x="350" y="170" width="30" height="100" fill="#2563eb"/><rect x="400" y="182.5" width="30" height="87.5" fill="#2563eb"/><rect x="450" y="195" width="30" height="75" fill="#2563eb"/><rect x="500" y="207.5" width="30" height="62.5" fill="#e2e8f0" stroke="#d97706" stroke-width="1.3"/><text x="365" y="224" font-size="11.5" fill="#ffffff" text-anchor="middle">400</text><text x="415" y="224" font-size="11.5" fill="#ffffff" text-anchor="middle">350</text><text x="465" y="224" font-size="11.5" fill="#ffffff" text-anchor="middle">300</text><text x="515" y="224" font-size="11.5" fill="#1e293b" text-anchor="middle">250</text><line x1="330" y1="195" x2="540" y2="195" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="6 4"/><text x="546" y="199" font-size="12" fill="#7c3aed">fee ₹300</text></svg>' },
        ] },
        { q: 'A student looking at the standing market ($P = 100 - 2Q$, $MC = 20$) argues: "Revenue is largest at $Q = 25$, so the monopolist should sell 25 units." Check the claim and find the true optimum.', solution: [
          'Take the arithmetic first: revenue $R(Q) = 100Q - 2Q^{2}$ peaks at $Q = \\frac{100}{4} = 25$, where profit is $1250 - 500 = 750$.',
          'Now, the true optimum: $\\pi(Q) = 80Q - 2Q^{2}$ peaks at $Q = 20$ with $\\pi = 800$.',
          'Check the 21st unit: it adds revenue $1218 - 1200 = 18$ but costs ₹20, so it cuts profit by ₹2.',
          'Hence maximising revenue overshoots: past $Q = 20$ every unit brings less than its cost.',
        ], answer: 'Revenue peaks at Q = 25 (profit ₹750); profit peaks at Q = 20 (₹800).' },
        { q: 'Classify each practice and name its degree: (i) an airline\'s cheap 21-day-advance bucket beside its full-flex bucket; (ii) a bakery\'s "second loaf at half price"; (iii) a vegetable vendor who sizes up each customer and haggles to their limit. State the one condition all three need.', solution: [
          'Take each case: does the price depend on who buys, how much they buy, or each buyer\'s maximum?',
          'So, the airline buckets price by identifiable segment: discrimination by segment.',
          'Now, the bakery loaf: one price list for all, cheaper per unit as quantity rises: by quantity.',
          'And the vendor charges each buyer close to their own maximum: perfect discrimination.',
          'Check the shared condition: all three collapse if the cheap buyer can resell to the dear one — tickets carry names.',
          'Hence segment, quantity, perfect — each fenced by blocked resale.',
        ], answer: '(i) by segment; (ii) by quantity; (iii) perfect; all need blocked resale.' },
      ] },
    ] },
  ],
}

const lesson6: Lesson = {
  id: 'fecon-in-the-news-europe-versus-google',
  number: '6.6',
  title: 'IN THE NEWS: Europe versus Google',
  concepts: [
    'network effects on platforms',
    'default placement and switching costs',
    'abuse of dominance and foreclosure',
    'the antitrust case versus the defence',
    'market power on a zero-price platform',
    'the Competition Commission of India',
  ],
  objectives: [
    'State, in general terms, the two practices the European rulings against Google targeted.',
    'Explain why network effects and defaults make a leading platform hard to displace even when switching costs are tiny.',
    'Distinguish being dominant from abusing dominance, and read a platform fee on the paying side as a markup.',
    'Present the antitrust case and the platform defence fairly, without adjudicating.',
    'Describe, qualitatively, the Indian competition register on platforms.',
  ],
  prerequisites: ['fecon-the-structure-census', 'fecon-monopoly-oligopoly-and-price-discrimination-first-pass'],
  blocks: [
    {
      kind: 'para',
      text: 'Open a phone. Tap a search box. Search for a pair of shoes. In that half-second a design decision — which results appear first, and whose — has allocated attention across a market. This closing lesson points the chapter\'s toolkit — the structures census and the markup — at a running legal argument about those decisions: the European competition rulings against Google. It is a news case: we state the facts carefully, label every assumed number, and let both sides speak.',
    },
    {
      kind: 'para',
      text: 'By the end you should be able to say what regulators objected to; explain the economics — network effects, defaults, abuse of dominance; and argue both sides of intervention so evenly that a reader could not pick yours. That last skill is what examinations reward.',
    },
    {
      kind: 'heading',
      text: 'The Story in the News',
    },
    {
      kind: 'para',
      text: 'The European Commission, the executive arm of the European Union, also acts as its competition authority. Across a run of decisions in the late 2010s it fined Google — parent company Alphabet — amounts adding up to **billions of euros**. For an economics student the money is the least interesting part: what matters is the conduct described, which is market power at work.',
    },
    {
      kind: 'para',
      text: 'The first practice concerned shopping. Google runs the leading search engine in Europe and also a comparison-shopping service of its own. The finding, in general shape, was that Google gave its own service **prominent placement** — the top slots users actually see — while rival comparison services ranked further down, harder to find. The objection was not that Google had a shopping service; it was that it used control of the gateway, the search box, to give its own service the best shelf.',
    },
    {
      kind: 'para',
      text: 'The second practice concerned Android, the operating system on most smartphones outside the Apple world. Handset makers who wanted to pre-install the Google Play Store — the app marketplace buyers expect — accepted conditions: bundling a package of Google\'s own apps with **default, prominent placement**. The theory of harm: the Play Store was a must-have, so conditioning its licence on carrying Google\'s apps pushed those apps into millions of pockets and squeezed rivals\' space. Google appealed; reviewing courts have, in the main, left the central findings standing, and the company then changed its European terms.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Shopping: prominent placement for the firm\'s own comparison-shopping service in results, while rivals ranked where users rarely look.',
        'Android: licensing the Play Store conditional on bundling Google\'s apps and placing them by default.',
        'Common thread: using control of one must-have position to shield another service from competition — the conduct competition law calls abuse of dominance.',
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Old Law, New Markets',
      text: 'The word antitrust comes from late-nineteenth-century American law aimed at the trusts — combinations of firms that acted as one. India built its modern regime with the Competition Act, 2002, creating the Competition Commission of India. The law is older than every firm in this case.',
    },
    {
      kind: 'heading',
      text: 'Market Power on a Platform',
    },
    {
      kind: 'para',
      text: 'A search platform is a **two-sided market**. Users pay nothing in money for search, maps or the operating system; merchants, developers and advertisers pay — per click, per placement, per sale. Each side\'s presence raises the platform\'s value to the other. So do not look for power in the price users pay: look at what the paying side faces, and at what happens to a rival trying to reach users.',
    },
    {
      kind: 'para',
      text: 'The first engine of durability is the **network effect**. A search engine improves with use — every query teaches it what people mean — and a shopping service carrying every merchant beats one carrying half. Each additional user makes the platform more valuable to every other user. The figure below draws the loop this creates.',
    },
    {
      kind: 'figure',
      caption: 'The network-effects loop: users attract users. More users bring more queries and data, which improve results and matches, which make the platform more useful to the next user — who joins. Notice what this means for an entrant: it must recreate the whole loop at once, not beat one step — so the loop itself is the barrier.',
      svg: '<svg viewBox="0 0 780 480" role="img" aria-label="Network effects loop: users attract users, and the loop itself is the barrier"><defs><marker id="f1arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker></defs><rect x="300" y="28" width="180" height="52" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="390" y="59" font-size="13.5" font-weight="bold" fill="#1e293b" text-anchor="middle">More users join</text><rect x="592" y="184" width="178" height="52" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="681" y="215" font-size="12.5" fill="#1e293b" text-anchor="middle">More queries, more data</text><rect x="300" y="336" width="180" height="52" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="390" y="358" font-size="12.5" fill="#1e293b" text-anchor="middle">Better results,</text><text x="390" y="376" font-size="12.5" fill="#1e293b" text-anchor="middle">better matches</text><rect x="10" y="184" width="178" height="52" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="99" y="202" font-size="12.5" fill="#1e293b" text-anchor="middle">More useful to</text><text x="99" y="220" font-size="12.5" fill="#1e293b" text-anchor="middle">the next user</text><path d="M 480 54 Q 640 50 668 178" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#f1arr)"/><path d="M 700 236 Q 695 335 490 362" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#f1arr)"/><path d="M 300 362 Q 90 335 100 246" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#f1arr)"/><path d="M 85 182 Q 78 60 290 54" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#f1arr)"/><text x="390" y="200" font-size="13.5" font-weight="bold" fill="#1e293b" text-anchor="middle">Each step feeds the next.</text><text x="390" y="222" font-size="13.5" font-weight="bold" fill="#334155" text-anchor="middle">The loop is the barrier.</text><rect x="10" y="404" width="310" height="64" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="165" y="426" font-size="12" fill="#1e293b" text-anchor="middle">A rival can copy one box above,</text><text x="165" y="444" font-size="12" fill="#1e293b" text-anchor="middle">but users only switch if it recreates</text><text x="165" y="462" font-size="12" fill="#1e293b" text-anchor="middle">the whole loop at once.</text></svg>',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Two-sided platform', def: 'A market serving two groups, such as users and merchants, where each side\'s participation raises the platform\'s value to the other.' },
        { term: 'Network effect', def: 'Each new user makes the platform more useful to the next, so value rises with the number of users.' },
        { term: 'Default placement', def: 'The position a service holds automatically — on a device or results page — before any active user choice.' },
        { term: 'Switching cost', def: 'Any friction a user bears to move to a rival — time, effort, habit — even when the money cost is zero.' },
        { term: 'Tying', def: 'Making access to one product conditional on accepting another, so a must-have product carries others into the market.' },
      ],
    },
    {
      kind: 'para',
      text: 'The second engine is quieter: **defaults**. A default is the choice a user receives without choosing — the search engine the phone ships with, the app on the home screen, the shopping panel atop the results page. Defaults look fragile, because switching costs almost nothing in money. Yet they rarely budge, and the reason is arithmetic, not loyalty.',
    },
    {
      kind: 'para',
      text: 'Switching costs need not be large to matter; they only need to exceed the small gain from switching, and every user pays them separately. Most users never pose the question — a default is invisible because it demands no action. Multiply tiny frictions across hundreds of millions of rarely choosing users, and a default becomes a distribution machine: near-universal reach for the incumbent, an empty shelf for rivals. The example below shows the arithmetic.',
    },
    {
      kind: 'example',
      title: 'Do users ever change a default?',
      steps: [
        'Setup: assume 100 million users on a default service, with 1 percent of the rest drifting to rivals each year.',
        'After one year the share on the default is $0.99$; after two, $0.99 \\times 0.99 = 0.9801$.',
        'After five years, $0.99^{5} \\approx 0.951$ — about 95.1 million remain.',
        'After ten years, $0.99^{10} \\approx 0.904$ — about 90.4 million remain.',
        'Hence a drift too small to notice leaves about nine users in ten on the default after a decade.',
      ],
      answer: 'About 90.4 million of 100 million — roughly 90 percent — remain after ten years.',
    },
    {
      kind: 'para',
      text: 'Now the legal idea in economic language. **Being dominant is not an offence**: winning on the merits breaks no rule. Abuse of dominance is conduct that uses market power to protect or extend the position — foreclosing rivals from customers, favouring the firm\'s own service at a gateway it controls. The test is always: could a rival of equal quality still reach users? If not because the rival is worse but because the road is closed, the position is protected by something other than merit.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Abuse of Dominance',
      text: 'A dominant firm is said to abuse its position when it uses market power to protect or extend that position — for example by foreclosing rivals from the customers they need — rather than by competing on the merits. Thus, being big is not the offence; using bigness to close the road is.',
    },
    {
      kind: 'derivation',
      title: 'Why A Head Start Widens',
      statement: 'Show that with network effects, a small lead in users grows on its own.',
      steps: [
        { label: 'Write the value of each platform', formula: 'V_A = a + b \\times N_A \\quad \\text{and} \\quad V_B = a + b \\times N_B', explanation: 'Two platforms of identical standalone quality a; only user counts differ.' },
        { label: 'Take the difference', formula: 'V_A - V_B = b \\times (N_A - N_B)', explanation: 'The a terms cancel; the value gap is network strength times the user gap.' },
        { label: 'Let users gravitate to the better platform', formula: 'N_A - N_B \\; \\text{grows again}', explanation: 'A is now more valuable, so some of B\'s users drift across, widening the gap.' },
      ],
      result: 'A lead of $\\Delta N$ users creates a value gap of $b \\times \\Delta N$, which pulls in more users — the loop of the figure above.',
    },
    {
      kind: 'formula',
      name: 'Platform value with network effects',
      latex: 'V = a + b \\times N',
      note: 'Assumed linear form: value is standalone quality a plus a network benefit rising with users N. Use it to see why a head start is itself an advantage.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Tiny Frictions, Multiplied',
      text: 'A one percent annual drift leaves roughly 90 percent of users on a default after ten years — see the example above. No user experiences lock-in; each experiences a decision not worth making. That is why platform cases turn on defaults: small choices that aggregate into barriers.',
    },
    {
      kind: 'heading',
      text: 'The Monopoly Diagram, in Words',
    },
    {
      kind: 'para',
      text: 'Recall the monopoly column of the census: where entry is blocked, the firm faces the whole downward-sloping demand curve and prices above marginal cost, and that markup survives exactly as long as the barrier does. Microeconomics owns the formal diagram; here we need only its logic.',
    },
    {
      kind: 'para',
      text: 'The paying side is merchants and developers. Serving one more ad slot costs almost nothing, so marginal cost is near zero; if rivals could reach users freely, entry would drive fees towards that cost, as in the competitive column. But **defaults and prominence are the barrier**: a rival shopping service can match quality and still not get the shelf where users look. Entry stays hard, the fee holds up, and the monopoly markup reappears — not on the user, but on the merchant side. The figure below shows both versions.',
    },
    {
      kind: 'figure',
      caption: 'The chapter\'s monopoly diagram, redrawn for the paying side. Left: if entry were easy, rivals reach users and competition drives the merchant-side fee towards marginal cost, near zero for an ad slot. Right: defaults keep rivals out, so the fee sits far above cost — the gap is the census\'s monopoly markup, charged to merchants. The user\'s price is zero in both panels.',
      svg: '<svg viewBox="0 0 780 340" role="img" aria-label="Two panels: with free entry the fee equals marginal cost; with defaults blocking entry the fee sits far above marginal cost"><text x="200" y="34" font-size="14" font-weight="bold" fill="#1e293b" text-anchor="middle">If entry were easy</text><text x="580" y="34" font-size="14" font-weight="bold" fill="#dc2626" text-anchor="middle">Defaults keep entry out</text><line x1="70" y1="70" x2="70" y2="270" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="270" x2="360" y2="270" stroke="#1e293b" stroke-width="1.6"/><text x="70" y="58" font-size="11.5" fill="#64748b" text-anchor="middle">fee per slot</text><text x="215" y="292" font-size="11.5" fill="#64748b" text-anchor="middle">quantity of ad slots</text><line x1="75" y1="205" x2="355" y2="205" stroke="#2563eb" stroke-width="2.6"/><text x="355" y="197" font-size="12" font-weight="bold" fill="#2563eb" text-anchor="end">fee = MC</text><line x1="95" y1="105" x2="345" y2="255" stroke="#d97706" stroke-width="2.4"/><text x="98" y="96" font-size="12" fill="#d97706">demand (merchants)</text><text x="215" y="316" font-size="11.5" fill="#1e293b" text-anchor="middle">entry competes the fee to cost</text><line x1="450" y1="70" x2="450" y2="270" stroke="#1e293b" stroke-width="1.6"/><line x1="450" y1="270" x2="740" y2="270" stroke="#1e293b" stroke-width="1.6"/><text x="450" y="58" font-size="11.5" fill="#64748b" text-anchor="middle">fee per slot</text><text x="595" y="292" font-size="11.5" fill="#64748b" text-anchor="middle">quantity of ad slots</text><line x1="455" y1="205" x2="735" y2="205" stroke="#2563eb" stroke-width="2.6"/><text x="458" y="221" font-size="12" font-weight="bold" fill="#2563eb">MC</text><line x1="455" y1="130" x2="735" y2="130" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="7 5"/><text x="735" y="122" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="end">fee</text><line x1="475" y1="105" x2="725" y2="255" stroke="#d97706" stroke-width="2.4"/><text x="478" y="96" font-size="12" fill="#d97706">demand (merchants)</text><line x1="517" y1="130" x2="517" y2="205" stroke="#334155" stroke-width="2.2"/><text x="527" y="188" font-size="12.5" font-weight="bold" fill="#334155">markup</text><text x="595" y="316" font-size="11.5" fill="#dc2626" text-anchor="middle">rivals cannot reach the default shelf</text></svg>',
    },
    {
      kind: 'formula',
      name: 'Dominant-firm markup rule (Lerner)',
      latex: '\\frac{P - MC}{P} = \\frac{1}{|E|}',
      note: 'The markup as a share of price equals one over the elasticity magnitude. Use it to read any platform fee: a fee far above marginal cost implies demand made inelastic by blocked entry.',
    },
    {
      kind: 'derivation',
      title: 'Reading A Platform Fee As A Markup',
      statement: 'Show that a merchant-side fee on a dominant platform can stay far above marginal cost.',
      steps: [
        { label: 'Write the markup share', formula: '\\frac{P - MC}{P}', explanation: 'Treat the fee P as a price and the near-zero cost of serving one more slot as MC.' },
        { label: 'Insert assumed numbers', formula: '\\frac{30 - 2}{30} = \\frac{28}{30} \\approx 0.93', explanation: 'Assumed commission of 30 percent of sales, assumed collection cost of 2 percent — illustrative only.' },
        { label: 'Ask what sustains the gap', formula: '\\frac{P - MC}{P} = \\frac{1}{|E|}', explanation: 'A share near 0.93 implies an elasticity magnitude of about $1 \\div 0.93 \\approx 1.07$ — merchant demand that is highly inelastic.' },
      ],
      result: 'The gap persists only because defaults keep rivals from users; open the shelf, and entry competes the fee towards marginal cost.',
    },
    {
      kind: 'example',
      title: 'What A Commission Is Saying',
      steps: [
        'Setup: assume a commission of 30 percent of each sale, with a marginal cost of collection of 2 percent.',
        'Compute the markup share: $(30 - 2) \\div 30 = 28 \\div 30 \\approx 0.933$, about 93 percent.',
        'Compare: in the competitive column, entry drives fees towards cost, so this share would be near zero.',
        'Hence a commission far above collection cost is market power on the paying side, whoever bears it.',
      ],
      answer: 'A markup share of about 93 percent — the kind of gap only a barrier sustains.',
    },
    {
      kind: 'table',
      caption: 'Reading the case with the chapter\'s tools',
      head: ['Question from the census', 'Applied to the case'],
      rows: [
        ['Which structure?', 'Monopoly-like at the gateway (general search in Europe); oligopoly features in the wider market.'],
        ['Who pays?', 'Merchants and app developers pay fees; users pay zero in money.'],
        ['What sustains the barrier?', 'Network effects, plus default placement and tying conditions on devices.'],
        ['Where is the markup?', 'In fees on the paying side, far above the near-zero marginal cost of one more slot.'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Zero Price Is Not Zero Market Power',
      text: 'A common slip: the service is free, so the firm cannot be a monopolist. Zero on one side can coexist with fees far above cost on the other. Always ask who pays, and what that payer\'s next best alternative is.',
    },
    {
      kind: 'heading',
      text: 'Two Views of the Same Facts',
    },
    {
      kind: 'para',
      text: 'Good writing on this case states either side at full strength. Both sides accept the toolkit — structure, market power, incentives. They disagree about facts: how many users would switch if defaults changed, and how much rivals would build if the shelf opened. The map below sets out the three strongest claims on each side.',
    },
    {
      kind: 'figure',
      caption: 'An argument map of the case. Left, the antitrust view: foreclosure starves future innovation, zero price is not zero harm, and dominance protects itself. Right, the defence: the service is free to users, quality is the real margin, and remedies have costs. Both columns use the same economics and disagree about facts, not definitions.',
      svg: '<svg viewBox="0 0 780 560" role="img" aria-label="Argument map: three claims of the antitrust case versus three claims of the defence"><rect x="18" y="18" width="352" height="440" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="194" y="48" font-size="15" font-weight="bold" fill="#1e293b" text-anchor="middle">The antitrust case</text><line x1="30" y1="62" x2="358" y2="62" stroke="#2563eb" stroke-width="1.4"/><rect x="410" y="18" width="352" height="440" rx="12" fill="#e2e8f0" stroke="#d97706" stroke-width="2"/><text x="586" y="48" font-size="15" font-weight="bold" fill="#7c3aed" text-anchor="middle">The defence</text><line x1="422" y1="62" x2="750" y2="62" stroke="#d97706" stroke-width="1.4"/><rect x="34" y="84" width="320" height="104" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="48" y="110" font-size="13" font-weight="bold" fill="#1e293b">(i) Foreclosure harms innovation</text><text x="48" y="138" font-size="12" fill="#1e293b">Rivals shut out of the default shelf cannot grow,</text><text x="48" y="158" font-size="12" fill="#1e293b">so products that might have existed are never built.</text><rect x="34" y="204" width="320" height="104" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="48" y="230" font-size="13" font-weight="bold" fill="#1e293b">(ii) Zero price is not zero harm</text><text x="48" y="258" font-size="12" fill="#1e293b">Harm can arrive as less choice and worse quality,</text><text x="48" y="278" font-size="12" fill="#1e293b">and as merchant fees passed on through prices.</text><rect x="34" y="324" width="320" height="104" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="48" y="350" font-size="13" font-weight="bold" fill="#1e293b">(iii) Dominance protects itself</text><text x="48" y="378" font-size="12" fill="#1e293b">Defaults and network effects reinforce the lead,</text><text x="48" y="398" font-size="12" fill="#1e293b">so the market cannot be relied on to fix it.</text><rect x="426" y="84" width="320" height="104" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.4"/><text x="440" y="110" font-size="13" font-weight="bold" fill="#7c3aed">(i) The service is free</text><text x="440" y="138" font-size="12" fill="#1e293b">Users pay nothing in money, so showing harm</text><text x="440" y="158" font-size="12" fill="#1e293b">to consumers is harder than in a price case.</text><rect x="426" y="204" width="320" height="104" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.4"/><text x="440" y="230" font-size="13" font-weight="bold" fill="#7c3aed">(ii) Quality is the real margin</text><text x="440" y="258" font-size="12" fill="#1e293b">Platforms compete on speed and accuracy; users</text><text x="440" y="278" font-size="12" fill="#1e293b">stay because the product is better, not locked in.</text><rect x="426" y="324" width="320" height="104" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.4"/><text x="440" y="350" font-size="13" font-weight="bold" fill="#7c3aed">(iii) Remedies have costs too</text><text x="440" y="378" font-size="12" fill="#1e293b">A coherent set of pre-installed apps is part of</text><text x="440" y="398" font-size="12" fill="#1e293b">what makes a phone work; unbundling adds friction.</text><line x1="390" y1="84" x2="390" y2="440" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 5"/><circle cx="390" cy="250" r="20" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/><text x="390" y="255" font-size="14" font-weight="bold" fill="#d97706" text-anchor="middle">vs</text><text x="390" y="492" font-size="12.5" fill="#334155" text-anchor="middle">Both columns use the same economics — structure, market power, incentives.</text><text x="390" y="512" font-size="12.5" fill="#334155" text-anchor="middle">The disagreement is about facts: what users would do, and what rivals would build.</text></svg>',
    },
    {
      kind: 'para',
      text: 'The antitrust case runs: dominance in search, earned early on merit, is now protected by defaults and network effects. Self-preference at the gateway forecloses rivals — services that never grow cannot improve, so products that might have existed are never built. Harm need not arrive as a higher price; it can arrive as less choice, slower improvement, and merchant fees passed through into goods. And the loop reinforces itself, so waiting for the market to self-correct is waiting for something the structure blocks.',
    },
    {
      kind: 'para',
      text: 'The defence runs: users pay nothing, and the standard burden is harm to consumers — hard to show when the price is zero and the product keeps improving. Quality competition is the real margin: platforms compete hard on speed and accuracy, and a meaningfully better rival can win users because switching costs nothing in money. Remedies also have costs — a coherent set of pre-installed apps is part of what makes a phone work, and forced unbundling adds friction, unread choice screens, and licence fees passed on to buyers.',
    },
    {
      kind: 'para',
      text: 'This book does not pick a winner, and on an examination you usually should not either — you are marked for the economics of both sides. The census trained you to ask whether a structure protects a position; what to do about it is a separate judgement, on which economists remain divided.',
    },
    {
      kind: 'heading',
      text: 'The Indian Register',
    },
    {
      kind: 'para',
      text: 'India polices the same conduct with its own institutions. The Competition Commission of India, established under the Competition Act, 2002, enforces the law against cartels, abuse of a dominant position, and combinations — mergers — that lessen competition. Like European law, the Act does not punish bigness; it prohibits conduct that exploits dominance, and the Commission\'s toolkit includes inquiries, orders and penalties.',
    },
    {
      kind: 'para',
      text: 'The live platform debates in India will feel familiar. On e-commerce marketplaces, the questions are about shelves: a marketplace hosts thousands of independent sellers, and debate asks what happens when sellers affiliated with the platform\'s own group compete on that same shelf — who gets the prominent placements, and whether an independent seller of equal quality can still reach buyers. On app stores, the question is the paying side: the commission charged to developers, and whether it reflects the value added or the absence of alternatives. Describe the register qualitatively; the details are still being argued.',
    },
    {
      kind: 'para',
      text: 'The takeaway is questions, not verdicts. Who pays, and who rides free? What is the default, and who set it? Could a rival of equal quality reach users? What would happen to the fee if entry became easy? If you can ask these about any app on your phone, this chapter has done its work.',
    },
    {
      kind: 'heading',
      text: 'How This Lesson Is Examined',
    },
    {
      kind: 'para',
      text: 'On examinations this case almost never appears as recall of fines and dates. It appears as an application — a case-study or discussion question — asking you to analyse a dominant platform with the structures census and market power: identify the structure, explain the sources of power, evaluate both sides. Numbers, if needed, are supplied in the question; the economics is being tested, not the news.',
    },
    {
      kind: 'para',
      text: 'The task in the callout below is typical, and a complete answer has four parts — the template list that follows is worth memorising.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Discussion',
      text: 'Exam-style task: a dominant internet platform gives its own services prominent placement and pre-installs its apps as a condition of licensing its app store; using market structures and market power, discuss the case for and against regulatory intervention. The word discuss requires both sides, each at full strength, before a reasoned conclusion.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Name the structure via the census — monopoly-like at the gateway, oligopoly in the wider market — and define the market.',
        'Identify the barriers: network effects on the user side; defaults and tying on the device side.',
        'Locate the power: who pays, and how large the fee is relative to marginal cost.',
        'State the foreclosure argument and the free-to-users defence, then conclude with economics.',
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Abuse of dominance', def: 'The use of a dominant position to protect or extend it, for example by foreclosing rivals; size alone is lawful.' },
        { term: 'Foreclosure', def: 'Cutting rivals off from the customers or inputs they need, typically by controlling a gateway they must pass through.' },
        { term: 'Competition law (antitrust)', def: 'The law policing cartels, mergers and dominant firms\' conduct; called antitrust in the United States.' },
        { term: 'Competition Commission of India', def: 'India\'s competition authority, set up under the Competition Act, 2002, enforcing against cartels and abuse of dominance.' },
        { term: 'Zero-price market', def: 'A market where the visible price to one side is zero, so power shows up on the other side — in fees or quality.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'European regulators objected to the shopping practice because:',
          options: [
            'the shopping service charged users high prices',
            'Google gave its own shopping service prominent placement, making rivals harder to find',
            'Google banned merchants from selling through any other platform',
            'the shopping service was making losses and needed protection',
          ],
          answer: 1,
          explain: 'The finding concerned placement at a gateway Google controlled. Price was not the issue — the service is free in money — and neither a merchant ban nor losses featured.',
        },
        {
          q: 'In economics and competition law, abuse of dominance means:',
          options: [
            'being the largest firm in the market',
            'charging any price above marginal cost',
            'using a dominant position to protect or extend it, for instance by foreclosing rivals',
            'selling a product at a zero price',
          ],
          answer: 2,
          explain: 'Dominance itself is lawful; the offence is conduct that leverages it so equal-quality rivals cannot reach users. A markup signals power but is not itself the abuse.',
        },
        {
          q: 'Network effects make a leading platform hard to displace because:',
          options: [
            'it cuts prices below cost whenever a rival appears',
            'each additional user makes the platform more useful to others, so a rival must recreate the whole loop',
            'users sign long-term contracts that forbid switching',
            'governments assign users to platforms by law',
          ],
          answer: 1,
          explain: 'Users bring data, which improves results, which attracts users; an entrant must match the whole circle, not one feature. Contracts, legal assignment and price-cutting are different stories.',
        },
        {
          q: 'Why do defaults keep users even when switching costs are tiny?',
          options: [
            'Because regulators forbid users from changing defaults',
            'Because a tiny friction, paid separately by millions of rarely choosing users, leaves the vast majority on the default',
            'Because rival services are always of lower quality',
            'Because defaults are legally binding for a fixed term',
          ],
          answer: 1,
          explain: 'The worked example showed a one percent annual drift leaving about 90 percent after ten years — the barrier is aggregated small decisions, not lock-in. The other options invent legal force or beg the question.',
        },
        {
          q: 'The defence\'s strongest single claim in the platform cases is:',
          options: [
            'dominant platforms should be broken up immediately',
            'network effects do not exist on the internet',
            'the service is free to users in money, so harm is hard to show and competition happens on quality',
            'competition law does not apply to software firms',
          ],
          answer: 2,
          explain: 'The defence leans on zero price and quality competition. A break-up is a remedy, not an argument; the defence does not deny network effects; and the cases show the law applies.',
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
              q: 'State in one sentence each the two practices the rulings targeted, and the idea both share.',
              solution: [
                'Split the rulings: conduct in search results, and conditions in Android licensing.',
                'Take search: Google placed its own shopping service prominently in results, rivals further down.',
                'Take Android: makers wanting the Play Store had to bundle Google\'s apps by default.',
                'So, both use a must-have gateway to shield another service from competition.',
              ],
              answer: 'Search self-preference, and bundling as a licensing condition — both use a gateway to protect the firm\'s services.',
            },
            {
              q: 'Two platforms have identical standalone value $a = 10$ and network strength $b = 0.001$ per user (both assumed). Platform A has 900 users, B has 700. Which gives more value to the next user, and by how much?',
              solution: [
                'Write each value: $V_A = 10 + 0.001 \\times 900$ and $V_B = 10 + 0.001 \\times 700$.',
                'Compute: $V_A = 10.9$ units and $V_B = 10.7$ units.',
                'Take the difference: $V_A - V_B = 0.2$ units.',
                'Hence A is worth 0.2 units more — a gap that pulls users across and widens itself, as the loop figure showed.',
              ],
              answer: 'Platform A, by 0.2 units of value per user.',
            },
            {
              q: 'A default service retains 99.5 percent of its users each month (assumed). What share is still on the default after 12 months, and after 24? Interpret in one sentence.',
              solution: [
                'Take monthly retention as $0.995$, so after $n$ months the share is $0.995^{n}$.',
                'At 12 months: $0.995^{12} \\approx 0.942$, about 94.2 percent.',
                'At 24 months: $0.995^{24} \\approx 0.887$, about 88.7 percent.',
                'So, a leak no one notices still leaves about nine users in ten after two years — see the solution figure.',
              ],
              answer: 'About 94.2 percent after 12 months and 88.7 percent after 24 — the default keeps almost everyone.',
              figures: [
                {
                  caption: 'The slow leak of defaults: at an assumed 99.5 percent monthly retention, the share slides only from 100 to about 88.7 percent over two years.',
                  svg: '<svg viewBox="0 0 460 292" role="img" aria-label="Decay chart of the share of users remaining on a default over 24 months"><text x="245" y="18" font-size="11.5" fill="#1e293b" text-anchor="middle">share still on the default</text><line x1="60" y1="30" x2="60" y2="240" stroke="#1e293b" stroke-width="1.6"/><line x1="60" y1="240" x2="430" y2="240" stroke="#1e293b" stroke-width="1.6"/><polyline points="60,40 120,65 180,89 240,114 300,138 360,160 420,183" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="60" cy="40" r="3" fill="#d97706"/><circle cx="120" cy="65" r="3" fill="#d97706"/><circle cx="180" cy="89" r="3" fill="#d97706"/><circle cx="240" cy="114" r="3" fill="#d97706"/><circle cx="300" cy="138" r="3" fill="#d97706"/><circle cx="360" cy="160" r="3" fill="#d97706"/><circle cx="420" cy="183" r="3" fill="#d97706"/><text x="56" y="44" font-size="11.5" fill="#1e293b" text-anchor="end">100%</text><text x="240" y="104" font-size="11.5" fill="#334155" text-anchor="middle">94.2%</text><text x="424" y="176" font-size="11.5" fill="#334155" text-anchor="end">88.7%</text><text x="60" y="258" font-size="11" fill="#64748b" text-anchor="middle">0</text><text x="240" y="258" font-size="11" fill="#64748b" text-anchor="middle">12</text><text x="420" y="258" font-size="11" fill="#64748b" text-anchor="middle">24</text><text x="245" y="278" font-size="11" fill="#64748b" text-anchor="middle">months on the default (assumed 0.5% drift per month)</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A platform charges merchants an assumed fee of ₹40 per ad click; the assumed marginal cost of a click is ₹1. Compute the markup share and the elasticity the Lerner rule implies if the fee persists.',
              solution: [
                'Write the markup share: $(40 - 1) \\div 40$.',
                'Compute: $39 \\div 40 = 0.975$, so the fee sits 97.5 percent above cost.',
                'Apply Lerner: $0.975 = 1 \\div |E|$, so $|E| \\approx 1.03$.',
                'Check: merchant demand is highly inelastic — a one percent fee rise costs only about one percent of clicks.',
                'Hence the fee is a monopoly-style markup, sustainable only while rivals cannot reach users.',
              ],
              answer: 'Markup share 97.5 percent; implied elasticity about 1.03 — consistent with blocked entry.',
            },
            {
              q: 'A classmate argues: the platform is free, so it cannot have market power. Give two counters from the antitrust side and the defence\'s best reply.',
              solution: [
                'Split the claim: it assumes power must show as a price to users.',
                'Counter one: the platform is two-sided — merchants pay fees far above the near-zero marginal cost of serving them.',
                'Counter two: even at zero price, harm can arrive as less choice, worse quality and less innovation.',
                'Now, the defence\'s reply: quality competition is real and switching costs nothing in money — harm must be shown, not presumed.',
                'Hence the claim is wrong, though it flags a real point: proving harm at zero price is harder.',
              ],
              answer: 'Power lives on the paying side and in quality; the defence stresses quality competition and the burden of proof.',
            },
            {
              q: 'Exam-style: a dominant platform gives its own services prominent placement and pre-installs its apps as a licensing condition. Using the structures census and market power, discuss the case for and against intervention.',
              solution: [
                'Open with the census: the gateway is monopoly-like — no close substitute — while the wider market has oligopoly features.',
                'Identify the barriers: network effects, default placement, and the tying condition.',
                'Locate the power: developers pay a commission far above the marginal cost of a sale.',
                'For intervention: foreclosure blocks better rivals, and the loop self-reinforces.',
                'Against: users pay zero, quality competition is fierce, and unbundling adds friction.',
                'Hence name the structure, barriers, markup and both sides — with economics, not a slogan.',
              ],
              answer: 'A monopoly-like gateway protected by network effects, defaults and tying; intervention defensible on foreclosure grounds, contestable on free-to-users grounds.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'firm-and-market-structures',
  title: 'The Firm and Market Structures: First Pass',
  summary:
    'Production and cost arithmetic — fixed, variable, marginal — with the shutdown logic told simply; the market-structure census — perfect competition, monopoly, oligopoly, monopolistic competition — read by examples; and profit as revenue minus cost kept honest.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6],
}
