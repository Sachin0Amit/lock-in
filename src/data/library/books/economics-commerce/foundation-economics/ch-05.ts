import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 5: Welfare and Market Failure: First Pass
 *
 * LESSONS WRITTEN: 5.1 The Surplus Ledger, 5.2 The Deadweight Arithmetic, 5.3 The Failure Census, 5.4 The Remedy Register, 5.5 Interdependence and the Gains, 5.6 Externalities, Public Goods and Common Resources
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-the-surplus-ledger',
  number: '5.1',
  title: 'The Surplus Ledger',
  concepts: [
    'willingness to pay',
    'consumer surplus',
    'producer surplus',
    'total surplus',
    'gains from trade',
    'the surplus ledger',
    'first-pass efficiency of equilibrium',
  ],
  objectives: [
    'Read a demand curve as a ranking of buyers by willingness to pay and a supply curve as a ranking of sellers by marginal cost',
    'Compute consumer surplus and producer surplus as triangle areas on a linear market',
    'Build and verify the full surplus ledger of the standing market, including its unit-by-unit reading',
    'State, as a first-pass claim, why the competitive equilibrium maximizes total surplus',
    'Use the surplus ledger as the yardstick for judging every policy in the rest of the book',
  ],
  prerequisites: ['fecon-the-clearing-price', 'fecon-the-demand-law'],
  blocks: [
    {
      kind: 'para',
      text: 'Four chapters of craft now sit in your toolkit: you can find where a market clears, predict where a ceiling or a tax pushes prices, and say which side runs when the price moves. Every question so far has been of the form **what happens**. This chapter opens a second and harder kind of question: **how good is what happens**? When the standing market settles at ₹60 and 20 units, is that a good outcome? Better than a law forcing the price to ₹50? To answer, we need a measuring rod that prices alone cannot supply. This lesson builds the rod out of two triangles and teaches you to keep a ledger of them: one column for buyers, one for sellers, one total. That ledger is the welfare yardstick this book uses from here on.',
    },
    { kind: 'heading', text: 'What the Demand Curve Really Ranks' },
    {
      kind: 'para',
      text: 'Start on the buyer side with a question that prices cannot answer: what is a unit of the good actually worth to the person who buys it? The demand curve answers. Take the standing market, where demand is $P = 100 - 2Q$. Read the curve from the top down and it ranks buyers by value: the first unit is worth up to ₹98 to the most eager buyer, the tenth ₹80, the twentieth ₹60, the thirtieth ₹40. Each point on the curve is the highest price at which exactly that many units would be bought — a personal ceiling for one more buyer. So the demand curve is two things at once: a schedule of quantities at each price, and a waiting list of buyers ordered from the most eager to the least.',
    },
    {
      kind: 'para',
      text: 'That personal ceiling has a name and a precise meaning. A buyer\'s willingness to pay for one unit is the most rupees the buyer would give up to get that unit, and it comes from the benefit the unit delivers — the hunger it ends, the work it does, the exam it helps pass. A buyer whose unit is worth ₹96 happily pays ₹60 and flatly refuses at ₹97. The price at which the buyer is exactly indifferent is the reservation price, and on the buying side it coincides with willingness to pay. At any market price, the buyers who trade are precisely those whose willingness to pay sits at or above that price. Mechanically this is old news from the demand lesson; the new thought is the value reading: the curve does not just count buyers, it prices them.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Willingness to Pay',
      text: '**Willingness to pay** is said to be the maximum number of rupees a buyer would sacrifice to obtain one unit of a good. Read top-down, the demand curve is a ranking of buyers from highest value to lowest. Thus, buyer $i$ buys at price $P$ if and only if $WTP_i \\ge P$.',
    },
    {
      kind: 'para',
      text: 'For example, line the buyers of the standing market up by willingness to pay and suppose the good sells at the equilibrium price of ₹60:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'the top-ranked buyer would pay up to ₹98 for the first unit, so buying at ₹60 leaves ₹38 of value over payment;',
        'the buyer ranked tenth values a unit at ₹80, buys as well, and keeps ₹30;',
        'the buyer ranked twenty-sixth values a unit at only ₹48 and stays out — at ₹60 the money is worth more to them than the good.',
      ],
    },
    {
      kind: 'para',
      text: 'That gap — value received minus money handed over — is the seed of this entire chapter. When many buyers with many different willingnesses to pay all face one common price, everyone except the marginal buyer finishes the purchase with a gain. Sum those gains across the market and you have measured how much the exchange is worth to the buying side. The sum has a name, a picture and a formula.',
    },
    { kind: 'heading', text: 'Consumer Surplus: Value Minus Payment' },
    {
      kind: 'para',
      text: 'Consumer surplus is said to be the excess of what buyers would have been willing to pay for the units they buy over what they actually pay. On the diagram it is the area below the demand curve and above the market price, out to the quantity traded. Thus, $CS = \\sum (\\text{willingness to pay} - \\text{price})$ over the units bought. At the ₹60 equilibrium of the standing market, buyers ranked one through twenty pay ₹60 for units worth ₹98 down to ₹60; their combined keep is exactly the wedge of value over payment between the demand line and the price line.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Consumer Surplus',
      text: '**Consumer surplus** is said to be the sum over all units bought of willingness to pay minus price paid; graphically, the area under the demand curve and above the price line, up to the quantity traded. Thus, $CS$ = area below $D$, above $P^*$, out to $Q^*$.',
    },
    {
      kind: 'para',
      text: 'Two cautions keep the definition honest. First, consumer surplus is measured in rupees but it is not cash sitting in anyone\'s pocket — it is the worth of the deals themselves. Second, the neat triangle formula you are about to meet is a shortcut that works only when the demand line passes through the traded point $(Q^*, P^*)$; the honest definition is always the area, whatever its shape. File that caution away carefully: the next lesson meets a price control at which the traded point sits off the curve, and the area stops being a triangle.',
    },
    {
      kind: 'derivation',
      title: 'Consumer Surplus on the Standing Market',
      statement: 'the area of the consumer-surplus triangle on the standing market, where demand is $P = 100 - 2Q$ and the equilibrium is ₹60 at 20 units.',
      steps: [
        {
          label: 'Locate the region',
          formula: 'CS = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}',
          explanation: 'the demand curve is a straight line and the price line is horizontal, so the region below demand and above ₹60 is a right-angled triangle.',
        },
        {
          label: 'Read the base',
          formula: 'Q^* = 20',
          explanation: 'the base runs along the ₹60 line from zero quantity out to the traded quantity of 20 units.',
        },
        {
          label: 'Read the height',
          formula: '100 - 60 = 40',
          explanation: 'the height is the gap between the demand intercept ₹100 — the most any buyer would pay — and the price ₹60.',
        },
        {
          label: 'Multiply',
          formula: 'CS = \\tfrac{1}{2} \\times 40 \\times 20 = 400',
          explanation: 'one half of forty rupees of height times twenty units of base is four hundred rupees of kept value.',
        },
      ],
      result: 'Consumer surplus on the standing market is $CS = \\tfrac{1}{2} \\times 40 \\times 20 = 400$ rupees.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Willingness to pay', def: 'the maximum number of rupees a buyer would give up for one unit of a good; the demand curve read top-down ranks buyers from highest willingness to pay to lowest.' },
        { term: 'Reservation price', def: 'the price at which a trader is exactly indifferent between trading and not; on the buying side it equals willingness to pay.' },
        { term: 'Consumer surplus', def: 'the sum over units bought of willingness to pay minus price paid; the area below the demand curve and above the price line, out to the quantity traded.' },
      ],
    },
    { kind: 'heading', text: 'Cost, Supply and Producer Surplus' },
    {
      kind: 'para',
      text: 'Now run the same drill on the selling side. The supply curve of the standing market is $P = 20 + 2Q$. Read it from the bottom up and it ranks sellers by what each successive unit costs them: the first unit can be supplied for ₹22, the tenth for ₹40, the twentieth for ₹60, the thirtieth for ₹80. Each point is the least payment for which that unit would be offered. Economists call the cost of one more unit its marginal cost, and in this book\'s markets the supply curve simply is the staircase of marginal costs, ordered from the cheapest seller to the dearest. A seller whose unit costs ₹22 is delighted to sell at ₹60; a seller whose unit costs ₹62 will not.',
    },
    {
      kind: 'para',
      text: 'Producer surplus is said to be the excess of the payment a seller actually receives over the least payment that seller would have accepted. On the diagram it is the area above the supply curve and below the market price, out to the quantity traded. Thus, $PS = \\sum (\\text{price} - \\text{marginal cost})$ over the units sold. At ₹60, the twenty sellers ranked cheapest to dearest keep gaps running from ₹38 on the ₹22 unit down to exactly ₹0 on the ₹60 unit — the mirror image of the buyer side, where the gaps ran from ₹38 down to ₹0 as well.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Producer Surplus',
      text: '**Producer surplus** is said to be the sum over all units sold of price received minus the minimum payment the seller would have accepted; graphically, the area above the supply curve and below the price line, up to the quantity traded. Thus, $PS$ = area above $S$, below $P^*$, out to $Q^*$.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Surplus Is Not Profit',
      text: 'Producer surplus subtracts only the marginal costs recorded on the supply curve. Profit subtracts every cost, including fixed ones such as rent that exist whether or not this unit is produced. A shop with a ₹30 daily rent that earns ₹100 of producer surplus keeps only ₹70 of profit. The gap does not matter for judging whole markets; it matters the moment you judge a firm — a bridge built later in the economics shelf.',
    },
    {
      kind: 'derivation',
      title: 'Producer Surplus on the Standing Market',
      statement: 'the area of the producer-surplus triangle on the standing market, where supply is $P = 20 + 2Q$ and the equilibrium is ₹60 at 20 units.',
      steps: [
        {
          label: 'Locate the region',
          formula: 'PS = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}',
          explanation: 'the region above the straight supply line and below the ₹60 price line is again a right-angled triangle.',
        },
        {
          label: 'Read the base',
          formula: 'Q^* = 20',
          explanation: 'the base sits on the same traded quantity as the buyer side: 20 units.',
        },
        {
          label: 'Read the height',
          formula: '60 - 20 = 40',
          explanation: 'the supply intercept ₹20 is the cost of the very cheapest unit, and the price stands ₹40 above it.',
        },
        {
          label: 'Multiply',
          formula: 'PS = \\tfrac{1}{2} \\times 40 \\times 20 = 400',
          explanation: 'one half of forty rupees times twenty units is four hundred rupees of kept value for sellers.',
        },
      ],
      result: 'Producer surplus on the standing market is $PS = \\tfrac{1}{2} \\times 40 \\times 20 = 400$ rupees.',
    },
    {
      kind: 'example',
      title: 'Build the ledger of a market with demand P = 150 − 5Q and supply P = 30 + Q',
      steps: [
        'Set up: the whole ledger hangs on the equilibrium, so clear the market first: $150 - 5Q = 30 + Q$ gives $120 = 6Q$, hence $Q^* = 20$ units.',
        'Take the price from either curve: $P^* = 30 + 20 = ₹50$, and check on demand: $150 - 100 = ₹50$.',
        'Now the buyer triangle: height $150 - 50 = 100$, base 20 units, so $CS = \\tfrac{1}{2} \\times 100 \\times 20 = ₹1{,}000$.',
        'So the seller triangle: height $50 - 30 = 20$, base 20 units, so $PS = \\tfrac{1}{2} \\times 20 \\times 20 = ₹200$.',
        'Hence the total: $1{,}000 + 200 = ₹1{,}200$, with buyers keeping five rupees of surplus for every one the sellers keep — the split need not be even.',
      ],
      answer: 'At $P^* = ₹50$ and $Q^* = 20$: CS = ₹1,000, PS = ₹200, TS = ₹1,200.',
    },
    { kind: 'heading', text: 'The Whole Ledger at ₹60' },
    {
      kind: 'para',
      text: 'Assemble the pieces. At the ₹60 equilibrium the buyers keep a triangle worth ₹400 and the sellers keep a triangle worth ₹400, so the market as a whole creates $TS = CS + PS = 800$ rupees of surplus. That single number — **total surplus** — is this book\'s measure of how much value a market creates. Geometrically it is the entire region between the demand curve and the supply curve out to 20 units: every rupee of value over cost that the traded units carry, summed. The figure below shades the two sides of the ledger in different colours.',
    },
    {
      kind: 'figure',
      caption: 'The surplus ledger of the standing market at equilibrium. Demand P = 100 − 2Q and supply P = 20 + 2Q cross at E (₹60, 20 units). The teal triangle is consumer surplus, ½ × ₹40 × 20 = ₹400; the amber triangle is producer surplus, ½ × ₹40 × 20 = ₹400; together ₹800. Every vertex is pinned to a price or a quantity: the curves leave the price axis at ₹100 and ₹20, meet at ₹60, and trade runs out to 20 units.',
      svg: '<svg viewBox="0 0 640 480" width="100%" role="img" aria-label="Equilibrium diagram with the consumer surplus triangle shaded teal above the price line and the producer surplus triangle shaded amber below it"><rect x="0" y="0" width="640" height="480" fill="#ffffff"/><polygon points="80,100 320,220 80,220" fill="#94a3b8" fill-opacity="0.45"/><polygon points="80,220 320,220 80,340" fill="#e2e8f0"/><line x1="80" y1="400" x2="80" y2="72" stroke="#1e293b" stroke-width="1.6"/><polygon points="76,72 80,62 84,72" fill="#1e293b"/><line x1="80" y1="400" x2="600" y2="400" stroke="#1e293b" stroke-width="1.6"/><polygon points="600,396 610,400 600,404" fill="#1e293b"/><line x1="80" y1="220" x2="320" y2="220" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="320" y1="220" x2="320" y2="400" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="80" y1="100" x2="560" y2="340" stroke="#7c3aed" stroke-width="2.6"/><line x1="80" y1="340" x2="560" y2="100" stroke="#2563eb" stroke-width="2.6"/><circle cx="320" cy="220" r="4.2" fill="#1e293b"/><line x1="326" y1="220" x2="346" y2="220" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="3 3"/><text x="352" y="224" font-size="12" fill="#1e293b" font-weight="600">E (₹60, 20 units)</text><text x="134" y="164" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="600">Consumer surplus</text><text x="134" y="182" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="600">½ × ₹40 × 20 = ₹400</text><text x="140" y="250" text-anchor="middle" font-size="11.5" fill="#1e293b" font-weight="600">Producer surplus</text><text x="140" y="268" text-anchor="middle" font-size="11.5" fill="#1e293b" font-weight="600">½ × ₹40 × 20 = ₹400</text><text x="564" y="352" font-size="12" fill="#7c3aed" font-weight="700">D (buyers)</text><text x="564" y="104" font-size="12" fill="#2563eb" font-weight="700">S (sellers)</text><line x1="74" y1="100" x2="80" y2="100" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="104" text-anchor="end" font-size="11" fill="#1e293b">₹100</text><line x1="74" y1="220" x2="80" y2="220" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="224" text-anchor="end" font-size="11" fill="#1e293b">₹60</text><line x1="74" y1="340" x2="80" y2="340" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="344" text-anchor="end" font-size="11" fill="#1e293b">₹20</text><text x="72" y="404" text-anchor="end" font-size="11" fill="#1e293b">0</text><line x1="320" y1="400" x2="320" y2="406" stroke="#1e293b" stroke-width="1.4"/><text x="320" y="420" text-anchor="middle" font-size="11" fill="#1e293b">20</text><line x1="560" y1="400" x2="560" y2="406" stroke="#1e293b" stroke-width="1.4"/><text x="560" y="420" text-anchor="middle" font-size="11" fill="#1e293b">40</text><text x="340" y="442" text-anchor="middle" font-size="12" fill="#1e293b">Q (units per week)</text><text x="30" y="235" font-size="12" fill="#1e293b" transform="rotate(-90 30 235)" text-anchor="middle">P (₹ per unit)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read every vertex off the picture. The demand curve leaves the price axis at ₹100 — the most any buyer would pay — so the consumer-surplus triangle has height $100 - 60 = 40$. The supply curve leaves the axis at ₹20 — the cost of the very cheapest unit — so the producer-surplus triangle has height $60 - 20 = 40$. Both triangles stand on the same base of 20 units, because both sides trade the same twenty units at the same price. Here the two triangles happen to be congruent because the two curves tilt at the same ₹2-per-unit rate in opposite directions; that is a coincidence of this market\'s numbers, not a law of markets — the worked example above split its ₹1,200 as ₹1,000 to buyers and only ₹200 to sellers.',
    },
    {
      kind: 'table',
      caption: 'The surplus ledger of the standing market at the ₹60 equilibrium',
      head: ['Entry', 'Meaning', 'Value'],
      rows: [
        ['Consumer surplus', 'area below demand, above ₹60, out to 20 units', '₹400'],
        ['Producer surplus', 'area above supply, below ₹60, out to 20 units', '₹400'],
        ['Total surplus', 'consumer surplus plus producer surplus', '₹800'],
      ],
    },
    {
      kind: 'equation',
      latex: 'TS = CS + PS = 400 + 400 = 800',
      note: 'the ledger identity on the standing market: two congruent triangles of ₹400 sum to the market total.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Engineers Found It First',
      text: 'The idea was measured by engineers before economists adopted it. In 1844 the French engineer Jules Dupuit worked out how much benefit a bridge delivers by pricing the area under its demand curve, and Alfred Marshall polished the tool in his 1890 Principles of Economics, calling it consumers\' rent. The triangle you computed above has sat on economists\' desks for well over a century.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Triangle Shortcut Carries Conditions',
      text: 'The formula ½ × height × base works only because each straight curve happens to pass through the equilibrium point. The definition of surplus is always the area: value over payment for buyers, payment over cost for sellers. When a policy pins the price or the quantity anywhere else, drop the shortcut and measure the honest region.',
    },
    { kind: 'heading', text: 'The Unit-by-Unit Ledger' },
    {
      kind: 'para',
      text: 'The triangles are smooth summaries, but value is created one unit at a time, and it pays to read the market the way an accountant reads a book: line by line. Slice the market by units. The value of the k-th unit is the demand price at $Q = k$, namely $100 - 2k$ rupees; its cost is the supply price at $Q = k$, namely $20 + 2k$; and the surplus of the unit is the difference. A unit trades whenever its value sits at or above its cost and the market price settles somewhere in between. The figure below shows the first five lines of this ledger, plus the two units at the far end that tell the whole story.',
    },
    {
      kind: 'figure',
      caption: 'The unit-by-unit ledger: the first five units, the break-even twentieth and the untraded twenty-first. Each of the first five units trades because its value to the buyer exceeds its cost to the seller; the surplus narrows by ₹4 per unit because value falls ₹2 while cost rises ₹2. Unit 20 is the last trade — value equals cost at ₹60. Unit 21 would destroy ₹4, so no price can make it happen.',
      svg: '<svg viewBox="0 0 660 418" width="100%" role="img" aria-label="Table of the first five units with buyer value, seller cost and unit surplus, plus the break-even twentieth unit and the untraded twenty-first unit"><rect x="0" y="0" width="660" height="418" fill="#ffffff"/><text x="330" y="34" text-anchor="middle" font-size="13" fill="#1e293b" font-weight="700">The first five units, the last trade and the one that never happens</text><rect x="50" y="60" width="560" height="32" fill="#2563eb"/><text x="85" y="81" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="700">Unit</text><text x="187" y="81" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="700">Value to buyer (₹)</text><text x="322" y="81" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="700">Cost to seller (₹)</text><text x="442" y="81" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="700">Surplus of unit (₹)</text><text x="552" y="81" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="700">Traded?</text><rect x="50" y="92" width="560" height="38" fill="#ffffff"/><rect x="50" y="130" width="560" height="38" fill="#e2e8f0"/><rect x="50" y="168" width="560" height="38" fill="#ffffff"/><rect x="50" y="206" width="560" height="38" fill="#e2e8f0"/><rect x="50" y="244" width="560" height="38" fill="#ffffff"/><rect x="50" y="282" width="560" height="38" fill="#e2e8f0"/><rect x="50" y="320" width="560" height="38" fill="#ffffff"/><text x="85" y="116" text-anchor="middle" font-size="11.5" fill="#1e293b">1</text><text x="187" y="116" text-anchor="middle" font-size="11.5" fill="#1e293b">98</text><text x="322" y="116" text-anchor="middle" font-size="11.5" fill="#1e293b">22</text><text x="442" y="116" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="700">76</text><text x="552" y="116" text-anchor="middle" font-size="11.5" fill="#2563eb" font-weight="700">Yes</text><text x="85" y="154" text-anchor="middle" font-size="11.5" fill="#1e293b">2</text><text x="187" y="154" text-anchor="middle" font-size="11.5" fill="#1e293b">96</text><text x="322" y="154" text-anchor="middle" font-size="11.5" fill="#1e293b">24</text><text x="442" y="154" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="700">72</text><text x="552" y="154" text-anchor="middle" font-size="11.5" fill="#2563eb" font-weight="700">Yes</text><text x="85" y="192" text-anchor="middle" font-size="11.5" fill="#1e293b">3</text><text x="187" y="192" text-anchor="middle" font-size="11.5" fill="#1e293b">94</text><text x="322" y="192" text-anchor="middle" font-size="11.5" fill="#1e293b">26</text><text x="442" y="192" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="700">68</text><text x="552" y="192" text-anchor="middle" font-size="11.5" fill="#2563eb" font-weight="700">Yes</text><text x="85" y="230" text-anchor="middle" font-size="11.5" fill="#1e293b">4</text><text x="187" y="230" text-anchor="middle" font-size="11.5" fill="#1e293b">92</text><text x="322" y="230" text-anchor="middle" font-size="11.5" fill="#1e293b">28</text><text x="442" y="230" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="700">64</text><text x="552" y="230" text-anchor="middle" font-size="11.5" fill="#2563eb" font-weight="700">Yes</text><text x="85" y="268" text-anchor="middle" font-size="11.5" fill="#1e293b">5</text><text x="187" y="268" text-anchor="middle" font-size="11.5" fill="#1e293b">90</text><text x="322" y="268" text-anchor="middle" font-size="11.5" fill="#1e293b">30</text><text x="442" y="268" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="700">60</text><text x="552" y="268" text-anchor="middle" font-size="11.5" fill="#2563eb" font-weight="700">Yes</text><text x="85" y="306" text-anchor="middle" font-size="11.5" fill="#1e293b">20</text><text x="187" y="306" text-anchor="middle" font-size="11.5" fill="#1e293b">60</text><text x="322" y="306" text-anchor="middle" font-size="11.5" fill="#1e293b">60</text><text x="442" y="306" text-anchor="middle" font-size="11.5" fill="#7c3aed" font-weight="700">0</text><text x="552" y="306" text-anchor="middle" font-size="11.5" fill="#7c3aed" font-weight="700">Yes — breaks even</text><text x="85" y="344" text-anchor="middle" font-size="11.5" fill="#1e293b">21</text><text x="187" y="344" text-anchor="middle" font-size="11.5" fill="#1e293b">58</text><text x="322" y="344" text-anchor="middle" font-size="11.5" fill="#1e293b">62</text><text x="442" y="344" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">−4</text><text x="552" y="344" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">No — destroys ₹4</text><g stroke="#1e293b" stroke-width="1.2"><line x1="50" y1="92" x2="610" y2="92"/><line x1="50" y1="130" x2="610" y2="130"/><line x1="50" y1="168" x2="610" y2="168"/><line x1="50" y1="206" x2="610" y2="206"/><line x1="50" y1="244" x2="610" y2="244"/><line x1="50" y1="282" x2="610" y2="282"/><line x1="50" y1="320" x2="610" y2="320"/><line x1="120" y1="60" x2="120" y2="358"/><line x1="255" y1="60" x2="255" y2="358"/><line x1="390" y1="60" x2="390" y2="358"/><line x1="495" y1="60" x2="495" y2="358"/></g><rect x="50" y="60" width="560" height="298" fill="none" stroke="#1e293b" stroke-width="1.6"/><text x="330" y="382" text-anchor="middle" font-size="11" fill="#334155">Each of the first five units trades because its value exceeds its cost; the surplus narrows by ₹4 per unit.</text><text x="330" y="402" text-anchor="middle" font-size="11" fill="#334155">Unit 20 is the break-even last trade (value = cost = ₹60); unit 21 would destroy ₹4, so it never happens.</text></svg>',
    },
    {
      kind: 'para',
      text: 'Notice the pattern in the table. Value falls by ₹2 from each unit to the next, cost rises by ₹2, so each unit\'s surplus is ₹4 smaller than the one before: ₹76, ₹72, ₹68, ₹64, ₹60 for the first five. The tenth unit earns ₹40 and the fifteenth ₹20. The twentieth earns exactly ₹0 — value ₹60, cost ₹60, the break-even trade. The twenty-first would earn $-4$: it is worth ₹58 to its buyer but costs its seller ₹62, and no price can please both sides, since any payment that covers the seller already exceeds the buyer\'s value. The ledger closes itself at unit twenty, which is exactly why this market trades twenty units and not nineteen or twenty-one.',
    },
    {
      kind: 'equation',
      latex: 's_k = (100 - 2k) - (20 + 2k) = 80 - 4k',
      note: 'the surplus of the k-th unit of the standing market, in rupees, read at the unit\'s left edge.',
    },
    {
      kind: 'derivation',
      title: 'The Staircase and the Triangle',
      statement: 'how the unit-by-unit surpluses add up, and why the coarse staircase shows ₹760 while the smooth triangle shows ₹800.',
      steps: [
        {
          label: 'Write the unit surplus',
          formula: 's_k = 80 - 4k',
          explanation: 'value is the demand price at $Q = k$ and cost is the supply price at $Q = k$, so the difference falls by ₹4 with every unit.',
        },
        {
          label: 'Sum the twenty traded units',
          formula: '\\sum_{k=1}^{20} (80 - 4k) = 20 \\times 80 - 4 \\times 210',
          explanation: 'twenty terms of eighty, minus four times the sum $1 + 2 + \\cdots + 20 = 210$.',
        },
        {
          label: 'Simplify',
          formula: '1600 - 840 = 760',
          explanation: 'the staircase of unit surpluses totals ₹760.',
        },
        {
          label: 'Explain the forty-rupee gap',
          formula: '\\tfrac{1}{2} \\times 1 \\times 4 = 2',
          explanation: 'each coarse step reads value and cost at the left edge of its unit and misses a sliver — a little triangle of base one unit and height four rupees, area ₹2 — and twenty slivers make ₹40.',
        },
        {
          label: 'Halve every unit',
          formula: '78, 74, 70, \\ldots, 2',
          explanation: 'reading value and cost at the midpoint of each unit makes the staircase sum to exactly the triangle: $20 \\times 40 = 800$.',
        },
      ],
      result: 'The left-edge staircase totals $760$ rupees; the midpoint reading and the smooth triangle both give $800$ rupees.',
    },
    {
      kind: 'example',
      title: 'Read three entries off the unit ledger of the standing market at ₹60',
      steps: [
        'Set up: the k-th unit is worth $100 - 2k$ to its buyer and costs $20 + 2k$ to its seller.',
        'Take unit 5: value $100 - 10 = ₹90$, cost $20 + 10 = ₹30$, surplus $90 - 30 = ₹60$ — split ₹30 to the buyer (over the ₹60 price) and ₹30 to the seller.',
        'Now unit 12: value $100 - 24 = ₹76$, cost $20 + 24 = ₹44$, surplus $76 - 44 = ₹32$.',
        'Check the first ten units together: $76 + 72 + 68 + 64 + 60 + 56 + 52 + 48 + 44 + 40 = ₹580$, just over three-quarters of the ₹760 staircase total.',
        'Hence the early units carry most of the ledger, and the last trades barely break even.',
      ],
      answer: 'Unit 5: surplus ₹60 (₹30 each side); unit 12: surplus ₹32; the first ten units together earn ₹580.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Watch the Marginal Unit',
      text: 'The last trade creates zero net surplus and still happens; the next trade would destroy ₹4 and never happens. That closing property — the ledger ends at the last trade that loses nothing — is the arithmetic heart of the efficiency claim below. Hold it in mind.',
    },
    { kind: 'heading', text: 'Why the Equilibrium Passes the First-Pass Test' },
    {
      kind: 'para',
      text: 'Here is the claim, stated plainly: at the competitive equilibrium, every unit worth more than it costs is produced and sold, and every unit that costs more than it is worth is not. Walk down the standing market. Units one through twenty carry surpluses of ₹76 down to ₹0 — all non-negative — and all twenty trade. Unit twenty-one and beyond carry surpluses of $-4$, $-8$, $-12$ and so on — all negative — and none trades. Total surplus is therefore the entire area between the curves out to $Q = 20$: ₹800. Trading fewer units would leave value-over-cost gaps unexploited; trading more would burn value to cover cost. No other quantity, and no reshuffling of which buyers meet which sellers, does better at first pass.',
    },
    {
      kind: 'para',
      text: 'State the claim honestly: this is a first-pass result, and the full proof is not ours. It leans on assumptions we have not tested — that buyers and sellers take the price as given, that no bystander is touched by the trade, that information is adequate, and that the price actually clears the market. Microeconomics, further along the shelf, states and proves the welfare theorems that do this properly. What this first pass needs is only the arithmetic you just did: after twenty units, no gap between value and cost is left unexploited. Later lessons in this chapter complicate the claim on purpose — when trades affect outsiders, the free-market total stops being the right maximum.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'First-Pass Efficiency of Equilibrium',
      text: 'In a competitive market whose trades affect no outsiders, the equilibrium quantity exhausts every trade whose value exceeds its cost. Total surplus is then the whole area between the demand and supply curves out to the equilibrium quantity — here ₹800, with nothing of value left between the curves. Microeconomics derives the general theorem; this book only checks the arithmetic.',
    },
    {
      kind: 'para',
      text: 'Notice what the claim does not say. It does not say the split is fair or good: this market happens to split ₹800 evenly at ₹400 each, but the worked example above split its ₹1,200 as ₹1,000 and ₹200, and nothing in the arithmetic prefers one split to another. Total surplus is the **efficiency** yardstick — how much value gets created. The split is the **equity** question — who keeps it. From the next lesson onward, every policy gets audited on both counts: what it does to the total, and what it does to the split.',
    },
    { kind: 'heading', text: 'The Ledger as a Welfare Yardstick' },
    {
      kind: 'para',
      text: 'From here on, this book judges policies the way an accountant audits a firm. Draw the market, compute the new consumer surplus and the new producer surplus, add any rupees the policy hands to a third party such as the government, and set the new total beside the free-market benchmark of ₹800. A policy that only moves rupees between columns changes the split. A policy that shrinks the total destroys surplus — and the size of that destruction has a name and an arithmetic. The next lesson builds it on the very policies you met in the government-interventions lesson of Chapter 3: the ceiling, the floor and the tax.',
    },
    {
      kind: 'para',
      text: 'Keep three habits from this lesson. Read demand as a ranking of value and supply as a ranking of cost, never as bare schedules. Compute surplus as an area, reaching for the triangle formula only when the curve passes through the traded point. And always report both the total and the split — an audit that stops at the words "consumer surplus rose" has not finished its job.',
    },
    {
      kind: 'formula',
      name: 'Consumer surplus (linear demand)',
      latex: 'CS = \\tfrac{1}{2} \\times (P_{\\text{max}} - P^*) \\times Q^*',
      note: 'the triangle between the demand curve and the price line; P_max is the demand intercept. Valid when the demand line passes through the traded point.',
    },
    {
      kind: 'formula',
      name: 'Producer surplus (linear supply)',
      latex: 'PS = \\tfrac{1}{2} \\times (P^* - P_{\\text{min}}) \\times Q^*',
      note: 'the triangle between the price line and the supply curve; P_min is the supply intercept. Valid when the supply line passes through the traded point.',
    },
    {
      kind: 'formula',
      name: 'Total surplus',
      latex: 'TS = CS + PS',
      note: 'the ledger total; on the standing market, 400 + 400 = 800 rupees, the whole area between the curves out to 20 units.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Marginal cost', def: 'the cost of producing one more unit; the supply curve read bottom-up ranks sellers from the lowest marginal cost to the highest.' },
        { term: 'Producer surplus', def: 'the sum over units sold of price received minus the minimum payment the seller would have accepted; the area above the supply curve and below the price line, out to the quantity traded.' },
        { term: 'Total surplus', def: 'consumer surplus plus producer surplus; the whole value a market creates, equal to the area between demand and supply out to the traded quantity.' },
        { term: 'Gains from trade', def: 'the value an exchange creates: on each unit, the buyer\'s value minus the seller\'s cost.' },
        { term: 'Surplus ledger', def: 'the accounting of a market\'s welfare — consumer surplus, producer surplus and their total — against which every policy is judged.' },
        { term: 'Economic welfare', def: 'the well-being a market generates as measured by total surplus; a first-pass yardstick that ignores outsiders to the trade.' },
        { term: 'Marginal unit', def: 'the last unit traded at equilibrium; in a first-pass competitive market it just breaks even, its value equal to its cost.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'At the equilibrium price of ₹60, consumer surplus in the standing market is the area',
          options: [
            'below the demand curve and above the ₹60 price line, out to 20 units',
            'above the demand curve and below the ₹60 price line',
            'below the supply curve and above the ₹60 price line',
            'the rectangle of ₹60 times 20 units',
          ],
          answer: 0,
          explain: 'Consumer surplus is value over payment: buyers ranked between the top of the demand curve and ₹60 keep gaps, and the gaps stack into the triangle below demand and above the price line. Option 1 is the region above the curve, where the buyers who do not trade sit. Option 2 describes producer-surplus territory. Option 4 is revenue, ₹1,200 — the money that changes hands, not the value over payment.',
        },
        {
          q: 'A market has demand P = 60 − 2Q and supply P = 20 + 2Q. Its total surplus at equilibrium is',
          options: ['₹100', '₹200', '₹400', '₹800'],
          answer: 1,
          explain: 'Clear the market: 60 − 2Q = 20 + 2Q gives Q* = 10 at P* = ₹40. Then CS = ½ × (60 − 40) × 10 = ₹100 and PS = ½ × (40 − 20) × 10 = ₹100, so TS = ₹200. ₹100 is one triangle only; ₹400 would be one side of the standing market; ₹800 is the standing market\'s total — a trap for pattern-matchers.',
        },
        {
          q: 'The twenty-first unit of the standing market is not traded at equilibrium because',
          options: [
            'its value ₹58 falls short of its cost ₹62',
            'its value ₹62 falls short of its cost ₹58',
            'the equilibrium price ₹60 is above every buyer\'s willingness to pay',
            'producing it would raise consumer surplus at the expense of producer surplus',
          ],
          answer: 0,
          explain: 'Value is 100 − 2(21) = ₹58 and cost is 20 + 2(21) = ₹62, so the unit would destroy ₹4 of value: any price that covers the seller exceeds the buyer\'s value. Option 1 swaps the two numbers. Option 2 is false — buyers ranked one to twenty have willingness to pay from ₹98 down to ₹60, all at or above ₹60. Option 3 describes a split problem, but this unit fails on the total.',
        },
        {
          q: 'The surplus created by the twentieth unit of the standing market is',
          options: ['₹0', '₹4', '₹40', '−₹4'],
          answer: 0,
          explain: 'The twentieth unit is worth 100 − 2(20) = ₹60 and costs 20 + 2(20) = ₹60, so its surplus is exactly zero — the break-even trade that closes the ledger. ₹4 is what the twenty-first unit would destroy; ₹40 is the height of each side\'s whole triangle; −₹4 belongs to the untraded unit, not this one.',
        },
        {
          q: 'Which statement about the surplus ledger of a competitive equilibrium is true at first pass?',
          options: [
            'The equilibrium quantity maximizes total surplus',
            'The equilibrium price maximizes consumer surplus',
            'Consumer surplus and producer surplus are always equal at equilibrium',
            'Total surplus equals price times the quantity traded',
          ],
          answer: 0,
          explain: 'At equilibrium every unit whose value exceeds its cost trades and no unit that destroys value does, so total surplus is the whole area between the curves — ₹800 here. A lower price would raise consumer surplus but destroy more producer surplus, so option 1 fails. The split need not be equal — one worked example split ₹1,200 as ₹1,000 and ₹200. Price times quantity is revenue, ₹1,200 in the standing market, not surplus.',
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
              q: 'A market has demand P = 140 − 4Q and supply P = 20 + 2Q. Build its complete surplus ledger: equilibrium price and quantity, consumer surplus, producer surplus and total surplus.',
              solution: [
                'Split the job: find the equilibrium first, then measure the two triangles.',
                'Take the equilibrium: 140 − 4Q = 20 + 2Q gives 120 = 6Q, hence Q* = 20 units, and P* = 20 + 2(20) = ₹60.',
                'Check on the demand side: 140 − 4(20) = 140 − 80 = ₹60, matching.',
                'Now the buyer triangle: height = 140 − 60 = ₹80 on base 20 units, so CS = ½ × 80 × 20 = ₹800.',
                'So the seller triangle: height = 60 − 20 = ₹40 on the same base, so PS = ½ × 40 × 20 = ₹400.',
                'Hence the total: 800 + 400 = ₹1,200.',
              ],
              answer: 'P* = ₹60, Q* = 20, CS = ₹800, PS = ₹400, TS = ₹1,200.',
              figures: [
                {
                  caption: 'The exercise market at P* = ₹60 and Q* = 20: a tall buyer triangle of ₹800 on a shorter seller triangle of ₹400, so the ledger need not split evenly.',
                  svg: '<svg viewBox="0 0 360 334" width="100%" role="img" aria-label="Demand and supply equilibrium with a large consumer surplus triangle and a smaller producer surplus triangle"><rect x="0" y="0" width="360" height="334" fill="#ffffff"/><polygon points="70,38 230,182 70,182" fill="#94a3b8" fill-opacity="0.45"/><polygon points="70,182 230,182 70,254" fill="#e2e8f0"/><line x1="70" y1="290" x2="70" y2="24" stroke="#1e293b" stroke-width="1.4"/><polygon points="66,24 70,14 74,24" fill="#1e293b"/><line x1="70" y1="290" x2="330" y2="290" stroke="#1e293b" stroke-width="1.4"/><polygon points="330,286 340,290 330,294" fill="#1e293b"/><line x1="70" y1="182" x2="230" y2="182" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="230" y1="182" x2="230" y2="290" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="70" y1="38" x2="310" y2="254" stroke="#7c3aed" stroke-width="2.2"/><line x1="70" y1="254" x2="310" y2="146" stroke="#2563eb" stroke-width="2.2"/><circle cx="230" cy="182" r="3.5" fill="#1e293b"/><text x="112" y="166" text-anchor="middle" font-size="11" fill="#334155" font-weight="600">CS = ₹800</text><text x="112" y="210" text-anchor="middle" font-size="11" fill="#1e293b" font-weight="600">PS = ₹400</text><text x="316" y="260" font-size="11.5" fill="#7c3aed" font-weight="700">D</text><text x="316" y="152" font-size="11.5" fill="#2563eb" font-weight="700">S</text><line x1="64" y1="38" x2="70" y2="38" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="42" text-anchor="end" font-size="10.5" fill="#1e293b">₹140</text><line x1="64" y1="182" x2="70" y2="182" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="186" text-anchor="end" font-size="10.5" fill="#1e293b">₹60</text><line x1="64" y1="254" x2="70" y2="254" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="258" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><line x1="230" y1="290" x2="230" y2="296" stroke="#1e293b" stroke-width="1.2"/><text x="230" y="308" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="200" y="324" text-anchor="middle" font-size="10.5" fill="#1e293b">Q (units)</text><text x="16" y="164" font-size="10.5" fill="#1e293b" transform="rotate(-90 16 164)" text-anchor="middle">P (₹)</text></svg>',
                },
              ],
            },
            {
              q: 'For the standing market (demand P = 100 − 2Q, supply P = 20 + 2Q), compute the value, the cost and the surplus of the twelfth unit, and say whether it trades at the ₹60 equilibrium.',
              solution: [
                'Take the reading rule: the k-th unit is worth 100 − 2k to its buyer and costs 20 + 2k to its seller.',
                'Now the twelfth unit: value = 100 − 24 = ₹76, cost = 20 + 24 = ₹44.',
                'So its surplus is 76 − 44 = ₹32, of which the buyer keeps 76 − 60 = ₹16 and the seller keeps 60 − 44 = ₹16.',
                'Check the trade test: value ₹76 sits above cost ₹44 and the ₹60 price lies between them, so the trade happens.',
              ],
              answer: 'Value ₹76, cost ₹44, surplus ₹32 — traded, split ₹16 each way.',
            },
            {
              q: 'At the standing equilibrium price of ₹60, Amit\'s willingness to pay for a unit is ₹85 and Bina\'s is ₹45; a seller whose unit costs ₹35 sells at ₹60. Compute each person\'s surplus and say who does not trade.',
              solution: [
                'Take Amit: willingness to pay ₹85 sits above the price ₹60, so he buys and keeps 85 − 60 = ₹25 of consumer surplus.',
                'Now Bina: ₹45 falls short of ₹60, so she stays out; buying would give her 45 − 60 = −₹15, so her surplus is zero by choice.',
                'So the seller: receives ₹60 for a unit costing ₹35, keeping 60 − 35 = ₹25 of producer surplus.',
                'Hence the trades that happen create 25 + 25 = ₹50 of surplus, and the non-trade with Bina destroys nothing — her value sat below the price.',
              ],
              answer: 'Amit: ₹25 of consumer surplus; the seller: ₹25 of producer surplus; Bina stays out with zero surplus.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Show that the unit-by-unit staircase of the standing market sums to ₹760 while the smooth triangle shows ₹800, and explain the ₹40 gap in one sentence.',
              solution: [
                'Take the k-th unit surplus: s_k = (100 − 2k) − (20 + 2k) = 80 − 4k rupees.',
                'Sum over the twenty traded units: 20 × 80 − 4 × (1 + 2 + … + 20) = 1600 − 4 × 210 = 1600 − 840 = ₹760.',
                'Now the smooth triangle: ½ × 40 × 20 = ₹800, which is ₹40 larger.',
                'So the gap: each coarse step reads value and cost at the left edge of its unit and misses a sliver of surplus — a triangle of base one unit and height four rupees, area ₹2 — and twenty slivers make ₹40.',
                'Check the fix: reading value and cost at each unit\'s midpoint gives surpluses 78, 74, …, 2, which sum to 20 × 40 = ₹800 exactly.',
              ],
              answer: 'The staircase totals ₹760 against the triangle\'s ₹800; the ₹40 is twenty left-edge slivers of ₹2 each, removed by midpoint reading.',
            },
            {
              q: 'A market has demand P = 100 − 3Q and supply P = 10 + 2Q. Compute the equilibrium and the full ledger, and state what fraction of the ledger the buyers keep.',
              solution: [
                'Split: clear the market first, then measure both triangles.',
                'Take the equilibrium: 100 − 3Q = 10 + 2Q gives 90 = 5Q, hence Q* = 18 units, and P* = 10 + 2(18) = ₹46 (check: 100 − 54 = ₹46).',
                'Now the buyer triangle: height = 100 − 46 = ₹54 on base 18, so CS = ½ × 54 × 18 = ₹486.',
                'So the seller triangle: height = 46 − 10 = ₹36 on the same base, so PS = ½ × 36 × 18 = ₹324.',
                'Hence TS = 486 + 324 = ₹810, and the buyers keep 486/810 = three-fifths of the ledger.',
              ],
              answer: 'Q* = 18, P* = ₹46, CS = ₹486, PS = ₹324, TS = ₹810; buyers keep three-fifths.',
            },
            {
              q: 'Explain, without computing anything new, why the consumer-surplus and producer-surplus triangles of the standing market both equal ₹400, and whether that equality is a law or an accident.',
              solution: [
                'Take the two heights: the CS height is 100 − 60 = ₹40 and the PS height is 60 − 20 = ₹40.',
                'Now the two bases: both triangles run from zero to 20 units, because both sides trade the same quantity at the same price.',
                'So the areas match at ½ × 40 × 20 = ₹400 each, because the demand and supply lines tilt at the same ₹2-per-unit rate in opposite directions around the equilibrium.',
                'Hence the equality is an accident of the slopes, not a law: another market in this lesson split its ₹1,200 as ₹1,000 and ₹200.',
              ],
              answer: 'Equal because both heights are ₹40 and both bases are 20 units — a coincidence of the slopes, not a law.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-deadweight-arithmetic',
  number: '5.2',
  title: 'The Deadweight Arithmetic',
  concepts: [
    'deadweight loss',
    'the tax wedge',
    'government revenue as a transfer',
    'best-case rationing',
    'value-cost gap',
    'the square law of the wedge',
    'the welfare benchmark',
  ],
  objectives: [
    'Recompute the surplus ledger under a binding price ceiling and a binding price floor, with best-case rationing',
    'Compute consumer surplus, producer surplus, government revenue and deadweight loss under a per-unit tax',
    'Define deadweight loss as the surplus of the trades that no longer happen, and distinguish it from transfers',
    'Show that the loss grows with the square of the wedge on linear curves, verifying it with ₹10 and ₹20 taxes',
    'State the assumptions behind the free-market benchmark that every deadweight computation needs',
  ],
  prerequisites: ['fecon-the-surplus-ledger', 'fecon-supply-demand-and-government-policies'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 3.4 taught you to predict what a ceiling, a floor and a tax do to prices and quantities. Lesson 5.1 built the judge: the surplus ledger, with the standing market\'s ₹800 total split ₹400 and ₹400. This lesson puts the two together and asks of each policy the accountant\'s question: what happens to consumer surplus, what happens to producer surplus, and how much of the ₹800 survives? The arithmetic that falls out has a name — deadweight loss — and one law worth carrying forward: on straight curves, the loss grows with the square of the wedge. One honesty clause rides along with every number, and the lesson ends with it.',
    },
    { kind: 'heading', text: 'The Benchmarks and the Judge' },
    {
      kind: 'para',
      text: 'First fix the benchmark. The free market of the previous lesson clears at ₹60 and 20 units and keeps this ledger: consumer surplus ₹400, producer surplus ₹400, total surplus ₹800. The audit of any policy is now a routine. Recompute the two entries under the policy, add any rupees the policy hands to a third party such as the government, and set the new total beside ₹800. Two results come out: the new split, and the change in the total. They answer different questions and both matter.',
    },
    {
      kind: 'para',
      text: 'A policy can do two different things to a rupee of surplus: move it or burn it. When a ceiling forces sellers to accept a lower price, rupees move from the seller column to the buyer column; the total need not fall just because a price did. When a tax makes a trade vanish, the surplus that trade carried moves nowhere — it stops existing. Moved rupees are **transfers**. Burnt rupees are **deadweight loss**, the subject of this lesson. The arithmetic that decides which is which is worth learning slowly, once.',
    },
    {
      kind: 'table',
      caption: 'The free-market benchmark that every policy audit starts from',
      head: ['Entry', 'Computation', 'Free-market value'],
      rows: [
        ['Consumer surplus', '½ × ₹40 × 20 units', '₹400'],
        ['Producer surplus', '½ × ₹40 × 20 units', '₹400'],
        ['Government revenue', 'none', '₹0'],
        ['Total surplus', 'CS + PS', '₹800'],
      ],
    },
    {
      kind: 'equation',
      latex: 'TS_{\\text{policy}} = CS_{\\text{policy}} + PS_{\\text{policy}} + R_{\\text{policy}}',
      note: 'the ledger under any policy: R is what the policy hands to a third party — tax revenue in, subsidy cost out.',
    },
    { kind: 'heading', text: 'A Binding Ceiling Through the Ledger' },
    {
      kind: 'para',
      text: 'Take the standing market and impose a ceiling of ₹50, ten rupees below the ₹60 equilibrium — binding, exactly as in Lesson 3.4. At ₹50, quantity supplied falls to $(50 - 20)/2 = 15$ units while quantity demanded rises to 25; trade obeys the short side, so 15 units change hands. Sellers now offer only units that cost ₹50 or less — the fifteen cheapest. Twenty-five buyers want a unit at ₹50 but only fifteen exist.',
    },
    {
      kind: 'para',
      text: 'Who gets the scarce units? Throughout this first pass we take the kind case: the fifteen units reach the fifteen highest-value buyers. Economists call this best-case rationing, and it deserves a flag — a real queue, a real waiting list, a real scalper can allocate the units worse, which makes the true losses bigger than the ones computed here. The first-pass audit deliberately prices the kind case; keep the caveat attached to every number below.',
    },
    {
      kind: 'para',
      text: 'Now recompute the ledger. The buyers ranked one to fifteen pay ₹50 for units worth ₹98 down to ₹70 — so the buyer side is a trapezoid under the demand curve, not a triangle, because the demand curve does not pass through the traded point (15, ₹50): at fifteen units the marginal buyer still values the good at ₹70. The seller side stays a triangle: the fifteen cheapest units cost ₹20 up to ₹50, and everything above their costs up to ₹50 is the sellers\' keep.',
    },
    {
      kind: 'derivation',
      title: 'The Ledger Under a Fifty-Rupee Ceiling',
      statement: 'consumer surplus, producer surplus and total surplus on the standing market under a binding ceiling of ₹50 with best-case rationing.',
      steps: [
        {
          label: 'Set up the buyer area',
          formula: 'CS = \\tfrac{1}{2} \\times (100 + 70) \\times 15 - 50 \\times 15',
          explanation: 'value delivered is the trapezoid under demand from zero to fifteen units; payment is the rectangle of ₹50 on each unit.',
        },
        {
          label: 'Evaluate the buyer area',
          formula: 'CS = 1275 - 750 = 525',
          explanation: 'the trapezoid of parallel sides ₹100 and ₹70 on base 15 is ₹1,275, and buyers pay ₹750.',
        },
        {
          label: 'Set up the seller area',
          formula: 'PS = \\tfrac{1}{2} \\times (50 - 20) \\times 15',
          explanation: 'the fifteen cheapest units cost from ₹20 up to ₹50, so the surplus above supply and below ₹50 is a triangle of height ₹30.',
        },
        {
          label: 'Evaluate and total',
          formula: 'PS = 225, \\quad TS = 525 + 225 = 750',
          explanation: 'the seller triangle is ½ × 30 × 15 = ₹225, and the market total falls to ₹750.',
        },
        {
          label: 'Compare with the benchmark',
          formula: 'DWL = 800 - 750 = 50',
          explanation: 'fifty rupees of surplus that existed in the free market now belong to no one.',
        },
      ],
      result: 'Under the ₹50 ceiling: $CS = 525$, $PS = 225$, $TS = 750$, and deadweight loss $= 50$ rupees.',
    },
    {
      kind: 'para',
      text: 'Check the ledger from both directions. Buyers as a group gain: they pay ₹10 less on each of the fifteen units that still trade — worth ₹150 — and they lose the ₹25 of surplus their side carried on the five dead trades, for a net gain of ₹125, from ₹400 up to ₹525. Sellers lose the ₹150 of price cut plus the ₹25 their side carried on the dead trades: ₹175 in all, from ₹400 down to ₹225. Net, $125 - 175 = -50$, the deadweight loss. Compute it directly instead: the value–cost gap at 15 units is $70 - 50 = ₹20$, shrinking to zero at 20 units, so the lost triangle is $\\tfrac{1}{2} \\times 5 \\times 20 = ₹50$. Two roads, one number — that agreement is the signature of deadweight loss.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Three-Seventy-Five Trap',
      text: 'The commonest error in this whole topic is computing the ceiling\'s consumer surplus as ½ × (100 − 50) × 15 = ₹375. That formula assumes the demand curve passes through the point (15, ₹50). It does not — the buyer of the fifteenth unit values the good at ₹70. Whenever the traded point is not on the curve, drop the triangle shortcut and measure the honest region: value over payment on the units actually traded, here the trapezoid of ₹525.',
    },
    { kind: 'heading', text: 'A Binding Floor Through the Ledger' },
    {
      kind: 'para',
      text: 'Now fix a floor of ₹70, ten rupees above the equilibrium. Quantity demanded falls to $(100 - 70)/2 = 15$ units while sellers would happily offer 25; trade obeys the short side again, so 15 units change hands — this time to the fifteen highest-value buyers, paying ₹70, supplied (kind case again) by the fifteen cheapest sellers. The geometry flips from the ceiling: the buyer side is now a true triangle, because demand does pass through the traded point (15, ₹70), while the seller side becomes the trapezoid.',
    },
    {
      kind: 'para',
      text: 'The arithmetic: $CS = \\tfrac{1}{2} \\times (100 - 70) \\times 15 = ₹225$. On the seller side, the fifteen units cost their sellers $20 \\times 15 + 225 = ₹525$ in total — the ₹225 being the rising-cost triangle above the ₹20 base — and they sell for $70 \\times 15 = ₹1{,}050$, so $PS = 1050 - 525 = ₹525$. The total is $225 + 525 = ₹750$, and the loss is $800 - 750 = ₹50$ again: the same five units die, carrying the same ₹50 of value over cost.',
    },
    {
      kind: 'figure',
      caption: 'A binding ceiling at ₹50 (panel A) and a binding floor at ₹70 (panel B) on the same market, drawn at the same scale. Both cut trade from 20 units to 15, and both shade the same red triangle: the deadweight loss of ₹50 between the curves over the five abandoned units. What differs is the split — the ceiling favours buyers (CS ₹525, PS ₹225), the floor favours sellers (CS ₹225, PS ₹525).',
      svg: '<svg viewBox="0 0 700 385" width="100%" role="img" aria-label="Two panels on identical axes: a price ceiling of fifty rupees and a price floor of seventy rupees, each shading the same deadweight-loss triangle between demand and supply over five untraded units"><rect x="0" y="0" width="700" height="385" fill="#ffffff"/><text x="190" y="32" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="700">A · Price ceiling at ₹50</text><line x1="70" y1="310" x2="70" y2="52" stroke="#1e293b" stroke-width="1.4"/><polygon points="66,52 70,42 74,52" fill="#1e293b"/><line x1="70" y1="310" x2="325" y2="310" stroke="#1e293b" stroke-width="1.4"/><polygon points="325,306 335,310 325,314" fill="#1e293b"/><line x1="70" y1="60" x2="310" y2="180" stroke="#7c3aed" stroke-width="2.4"/><line x1="70" y1="250" x2="310" y2="140" stroke="#2563eb" stroke-width="2.4"/><polygon points="220,135 270,160 220,185" fill="#dc2626" fill-opacity="0.3" stroke="#dc2626" stroke-width="1.4"/><line x1="70" y1="185" x2="310" y2="185" stroke="#dc2626" stroke-width="2.2"/><line x1="220" y1="185" x2="220" y2="310" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="270" y1="160" x2="270" y2="310" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="270" cy="160" r="3.5" fill="#1e293b"/><text x="140" y="177" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">ceiling ₹50</text><text x="316" y="184" font-size="11.5" fill="#7c3aed" font-weight="700">D</text><text x="316" y="144" font-size="11.5" fill="#2563eb" font-weight="700">S</text><line x1="64" y1="60" x2="70" y2="60" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="64" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><line x1="64" y1="160" x2="70" y2="160" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="164" text-anchor="end" font-size="10.5" fill="#1e293b">₹60</text><line x1="64" y1="185" x2="70" y2="185" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="189" text-anchor="end" font-size="10.5" fill="#1e293b">₹50</text><line x1="64" y1="250" x2="70" y2="250" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><line x1="220" y1="310" x2="220" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="220" y="327" text-anchor="middle" font-size="10.5" fill="#1e293b">15</text><line x1="270" y1="310" x2="270" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="270" y="327" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><line x1="220" y1="336" x2="270" y2="336" stroke="#dc2626" stroke-width="1.4"/><line x1="220" y1="332" x2="220" y2="340" stroke="#dc2626" stroke-width="1.4"/><line x1="270" y1="332" x2="270" y2="340" stroke="#dc2626" stroke-width="1.4"/><text x="245" y="357" text-anchor="middle" font-size="10.5" fill="#dc2626">5 lost trades · DWL ₹50</text><text x="190" y="372" text-anchor="middle" font-size="11" fill="#1e293b">Q (units)</text><text x="18" y="185" font-size="11" fill="#1e293b" transform="rotate(-90 18 185)" text-anchor="middle">P (₹)</text><text x="520" y="32" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="700">B · Price floor at ₹70</text><line x1="400" y1="310" x2="400" y2="52" stroke="#1e293b" stroke-width="1.4"/><polygon points="396,52 400,42 404,52" fill="#1e293b"/><line x1="400" y1="310" x2="655" y2="310" stroke="#1e293b" stroke-width="1.4"/><polygon points="655,306 665,310 655,314" fill="#1e293b"/><line x1="400" y1="60" x2="640" y2="180" stroke="#7c3aed" stroke-width="2.4"/><line x1="400" y1="250" x2="640" y2="140" stroke="#2563eb" stroke-width="2.4"/><polygon points="600,135 650,160 600,185" fill="#dc2626" fill-opacity="0.3" stroke="#dc2626" stroke-width="1.4"/><line x1="400" y1="135" x2="640" y2="135" stroke="#dc2626" stroke-width="2.2"/><line x1="600" y1="135" x2="600" y2="310" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="650" y1="160" x2="650" y2="310" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="650" cy="160" r="3.5" fill="#1e293b"/><text x="470" y="127" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">floor ₹70</text><text x="646" y="184" font-size="11.5" fill="#7c3aed" font-weight="700">D</text><text x="646" y="144" font-size="11.5" fill="#2563eb" font-weight="700">S</text><line x1="394" y1="60" x2="400" y2="60" stroke="#1e293b" stroke-width="1.2"/><text x="390" y="64" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><line x1="394" y1="135" x2="400" y2="135" stroke="#1e293b" stroke-width="1.2"/><text x="390" y="139" text-anchor="end" font-size="10.5" fill="#1e293b">₹70</text><line x1="394" y1="160" x2="400" y2="160" stroke="#1e293b" stroke-width="1.2"/><text x="390" y="164" text-anchor="end" font-size="10.5" fill="#1e293b">₹60</text><line x1="394" y1="250" x2="400" y2="250" stroke="#1e293b" stroke-width="1.2"/><text x="390" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><line x1="600" y1="310" x2="600" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="600" y="327" text-anchor="middle" font-size="10.5" fill="#1e293b">15</text><line x1="650" y1="310" x2="650" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="650" y="327" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><line x1="600" y1="336" x2="650" y2="336" stroke="#dc2626" stroke-width="1.4"/><line x1="600" y1="332" x2="600" y2="340" stroke="#dc2626" stroke-width="1.4"/><line x1="650" y1="332" x2="650" y2="340" stroke="#dc2626" stroke-width="1.4"/><text x="625" y="357" text-anchor="middle" font-size="10.5" fill="#dc2626">5 lost trades · DWL ₹50</text><text x="520" y="372" text-anchor="middle" font-size="11" fill="#1e293b">Q (units)</text><text x="340" y="185" font-size="11" fill="#1e293b" transform="rotate(-90 340 185)" text-anchor="middle">P (₹)</text></svg>',
    },
    {
      kind: 'para',
      text: 'The ceiling and the floor are mirror images, and the figure above draws them on one market at one scale. Both cut trade from 20 units to 15; both destroy the same ₹50 triangle between the curves; both leave a total of ₹750. What flips is the split. The ₹50 ceiling, ten rupees below equilibrium, hands buyers a net gain of ₹125; the ₹70 floor, ten rupees above, hands sellers the same ₹125. Distance from the equilibrium price sets the damage; direction sets only who benefits.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Price Control Is a Blunt Wedge',
      text: 'Compare like with like: a ceiling at ₹50 and a ₹10 tax both sit ten rupees away from the ₹60 equilibrium, yet the control destroys ₹50 while the tax (computed below) destroys only ₹12.50. Under the tax, trade survives while the value–cost gap can still pay the toll, so it stops when the gap has fallen to ₹10 — at 17.5 units. Under the ceiling, a trade needs a buyer at ₹50 and a seller costing no more than ₹50; sellers drop out at 15 units, where the gap is still ₹20. In fact a control set $d$ rupees from ₹60 costs this market $d^2/2$, against $d^2/8$ for an equally sized tax — four times the damage.',
    },
    { kind: 'heading', text: 'The Tax, Unit by Unit' },
    {
      kind: 'para',
      text: 'Now the centrepiece. Recall the ₹10 per-unit tax from Lesson 3.4. The wedge between what buyers pay and what sellers keep is ₹10, and trades continue only while the value–cost gap covers it: $100 - 2Q - (20 + 2Q) = 10$ gives $80 - 4Q = 10$, so $Q = 17.5$ units. Buyers pay $100 - 2(17.5) = ₹65$; sellers keep $20 + 2(17.5) = ₹55$; the government collects the ₹10 in between on every unit sold. The quantity has already told us the story — five full units no longer trade in the free sense of Chapter 2; exactly 2.5 units of trade have died.',
    },
    {
      kind: 'derivation',
      title: 'The Ledger Under a Ten-Rupee Tax',
      statement: 'consumer surplus, producer surplus, government revenue and total surplus on the standing market under a ₹10 per-unit tax.',
      steps: [
        {
          label: 'Set up the buyer triangle',
          formula: 'CS = \\tfrac{1}{2} \\times (100 - 65) \\times 17.5',
          explanation: 'demand passes through the traded point (17.5, 65), so the buyer side is a true triangle: height ₹35 on base 17.5 units.',
        },
        {
          label: 'Evaluate the buyer triangle',
          formula: 'CS = \\tfrac{1}{2} \\times 35 \\times 17.5 = 306.25',
          explanation: 'thirty-five rupees of value over payment, averaged over 17.5 units and halved for the triangle.',
        },
        {
          label: 'Set up the seller triangle',
          formula: 'PS = \\tfrac{1}{2} \\times (55 - 20) \\times 17.5',
          explanation: 'supply passes through (17.5, 55): sellers keep ₹55 while their curve rises from ₹20.',
        },
        {
          label: 'Evaluate the seller triangle',
          formula: 'PS = \\tfrac{1}{2} \\times 35 \\times 17.5 = 306.25',
          explanation: 'the seller triangle is the mirror of the buyer triangle here.',
        },
        {
          label: 'Count the government column',
          formula: 'R = 10 \\times 17.5 = 175',
          explanation: 'a rectangle: ₹10 of tax on each of the 17.5 units that still trade.',
        },
        {
          label: 'Total and compare',
          formula: 'TS = 306.25 + 306.25 + 175 = 787.5',
          explanation: 'against the free market\'s ₹800 — the missing ₹12.5 belongs to no one.',
        },
      ],
      result: 'Under the ₹10 tax: $CS = PS = 306.25$, revenue $= 175$, total $= 787.5$, and deadweight loss $= 12.5$ rupees.',
    },
    {
      kind: 'figure',
      caption: 'The ₹10 per-unit tax on the standing market. Buyers pay ₹65, sellers keep ₹55, and 17.5 units trade. Teal: consumer surplus, ½ × 35 × 17.5 = ₹306.25. Light orange: the government-revenue rectangle, 10 × 17.5 = ₹175, a transfer. Amber: producer surplus, ½ × 35 × 17.5 = ₹306.25. Red: the deadweight triangle, ½ × 10 × 2.5 = ₹12.5 — the only part of the old ₹800 that nobody keeps. The dashed lines mark the free equilibrium at ₹60 and 20 units.',
      svg: '<svg viewBox="0 0 640 480" width="100%" role="img" aria-label="Tax diagram showing the consumer surplus triangle, the government revenue rectangle, the producer surplus triangle and the deadweight loss triangle under a ten-rupee per-unit tax"><rect x="0" y="0" width="640" height="480" fill="#ffffff"/><polygon points="80,100 290,205 80,205" fill="#94a3b8" fill-opacity="0.45"/><polygon points="80,205 290,205 290,235 80,235" fill="#d97706" fill-opacity="0.2"/><polygon points="80,235 290,235 80,340" fill="#e2e8f0"/><polygon points="290,205 320,220 290,235" fill="#dc2626" fill-opacity="0.35" stroke="#dc2626" stroke-width="1.4"/><line x1="80" y1="400" x2="80" y2="72" stroke="#1e293b" stroke-width="1.6"/><polygon points="76,72 80,62 84,72" fill="#1e293b"/><line x1="80" y1="400" x2="600" y2="400" stroke="#1e293b" stroke-width="1.6"/><polygon points="600,396 610,400 600,404" fill="#1e293b"/><line x1="80" y1="205" x2="290" y2="205" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="80" y1="235" x2="290" y2="235" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="290" y1="235" x2="290" y2="400" stroke="#d97706" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="320" y1="220" x2="320" y2="400" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"/><line x1="80" y1="100" x2="560" y2="340" stroke="#7c3aed" stroke-width="2.6"/><line x1="80" y1="340" x2="560" y2="100" stroke="#2563eb" stroke-width="2.6"/><circle cx="320" cy="220" r="4.2" fill="#1e293b"/><line x1="296" y1="208" x2="296" y2="232" stroke="#1e293b" stroke-width="1.8"/><polygon points="292,213 296,207 300,213" fill="#1e293b"/><polygon points="292,227 296,233 300,227" fill="#1e293b"/><text x="304" y="254" text-anchor="middle" font-size="11" fill="#1e293b" font-weight="700">₹10</text><text x="140" y="164" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="600">Consumer surplus</text><text x="140" y="182" text-anchor="middle" font-size="11.5" fill="#334155" font-weight="600">= ₹306.25</text><text x="185" y="217.5" text-anchor="middle" font-size="10.5" fill="#1e293b" font-weight="600">Government revenue</text><text x="185" y="230" text-anchor="middle" font-size="10.5" fill="#1e293b" font-weight="600">= 10 × 17.5 = ₹175</text><text x="135" y="262" text-anchor="middle" font-size="11.5" fill="#1e293b" font-weight="600">Producer surplus</text><text x="135" y="280" text-anchor="middle" font-size="11.5" fill="#1e293b" font-weight="600">= ₹306.25</text><text x="440" y="250" text-anchor="middle" font-size="11.5" fill="#dc2626" font-weight="700">Deadweight loss</text><text x="440" y="268" text-anchor="middle" font-size="10.5" fill="#dc2626" font-weight="600">= ½ × 10 × 2.5 = ₹12.5</text><line x1="323" y1="222" x2="390" y2="246" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3 3"/><text x="564" y="352" font-size="12" fill="#7c3aed" font-weight="700">D (buyers)</text><text x="564" y="104" font-size="12" fill="#2563eb" font-weight="700">S (sellers)</text><line x1="74" y1="100" x2="80" y2="100" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="104" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><line x1="74" y1="205" x2="80" y2="205" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="209" text-anchor="end" font-size="10.5" fill="#1e293b">₹65</text><line x1="74" y1="220" x2="80" y2="220" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="224" text-anchor="end" font-size="10.5" fill="#1e293b">₹60</text><line x1="74" y1="235" x2="80" y2="235" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="239" text-anchor="end" font-size="10.5" fill="#1e293b">₹55</text><line x1="74" y1="340" x2="80" y2="340" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="344" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><line x1="290" y1="400" x2="290" y2="406" stroke="#1e293b" stroke-width="1.4"/><text x="290" y="420" text-anchor="middle" font-size="11" fill="#1e293b">17.5</text><line x1="320" y1="400" x2="320" y2="406" stroke="#1e293b" stroke-width="1.4"/><text x="320" y="420" text-anchor="middle" font-size="11" fill="#1e293b">20</text><text x="340" y="442" text-anchor="middle" font-size="12" fill="#1e293b">Q (units per week)</text><text x="30" y="235" font-size="12" fill="#1e293b" transform="rotate(-90 30 235)" text-anchor="middle">P (₹ per unit)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Walk the figure from top to bottom. The teal triangle under demand above ₹65 is consumer surplus, ₹306.25. The light-orange rectangle between ₹65 and ₹55 is the government\'s take — ₹10 on each of 17.5 units, ₹175 in all, and the only part of the old ₹800 that changes owner rather than disappearing. The amber triangle above supply below ₹55 is producer surplus, ₹306.25. The small red triangle to the right of the rectangle, between the curves from 17.5 units to 20, is the deadweight loss: ₹12.5, owned by no one. Add the three live pieces and the dead triangle: $306.25 + 306.25 + 175 + 12.5 = 800$. The ledger never loses track of a rupee.',
    },
    {
      kind: 'table',
      caption: 'The standing market\'s ledger, before and after the ₹10 per-unit tax',
      head: ['Entry', 'Free market', 'With ₹10 tax', 'Change'],
      rows: [
        ['Consumer surplus', '₹400', '₹306.25', '−₹93.75'],
        ['Producer surplus', '₹400', '₹306.25', '−₹93.75'],
        ['Government revenue', '₹0', '₹175', '+₹175'],
        ['Total surplus', '₹800', '₹787.5', '−₹12.5'],
      ],
    },
    {
      kind: 'para',
      text: 'Deadweight loss is said to be the portion of the free market\'s total surplus that exists under no one\'s ownership once the policy is in place: the surplus of the trades that no longer happen. Thus, $DWL = TS_{\\text{free}} - TS_{\\text{policy}}$. Here the untraded range runs from 17.5 to 20 units, where the value–cost gap falls from exactly ₹10 to ₹0. The gap triangle is $\\tfrac{1}{2} \\times 10 \\times 2.5 = ₹12.5$ — the height is the wedge, the base the 2.5 units of trade it killed — and it matches the ledger difference $800 - 787.5$ exactly. Two computations, one number: that agreement is the arithmetic signature of deadweight loss.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Deadweight Loss',
      text: '**Deadweight loss** is said to be the surplus destroyed by a policy: the part of the free-market total that ends up in nobody\'s hands, carried by the trades that no longer happen. Thus, $DWL = TS_{\\text{free}} - TS_{\\text{policy}}$ whenever the free market is the right benchmark.',
    },
    {
      kind: 'para',
      text: 'Read the tax rupees with care, because this distinction carries the whole lesson. The ₹175 rectangle is not a loss to society: it moves from buyers and sellers to the government, which spends it on something the society values. Each side paid ₹87.50 into the rectangle (₹5 per unit on 17.5 units) and forfeited another ₹6.25 on the dead trades, which is the fall from ₹400 to ₹306.25 on each side. The ₹12.5 triangle is different in kind: the trades between the 17.5th and 20th units were worth more than they cost — a free lunch of ₹12.5 — and the tax made that lunch unpayable for both sides at once. Nothing arrives in any column. Transfers reshuffle the ledger; deadweight loss shrinks it.',
    },
    { kind: 'heading', text: 'Why the Loss Grows With the Square of the Wedge' },
    {
      kind: 'para',
      text: 'Now double the tax and watch the arithmetic accelerate. A ₹20 wedge gives $80 - 4Q = 20$, so $Q = 15$ units; buyers pay $100 - 2(15) = ₹70$ and sellers keep $20 + 2(15) = ₹50$. The ledger: $CS = \\tfrac{1}{2} \\times 30 \\times 15 = ₹225$; $PS = \\tfrac{1}{2} \\times 30 \\times 15 = ₹225$; revenue $= 20 \\times 15 = ₹300$; total $= 225 + 225 + 300 = ₹750$. The loss: $800 - 750 = ₹50$, the triangle $\\tfrac{1}{2} \\times 20 \\times 5$. Twice the tax, four times the loss — and the figure below draws both triangles to the same scale so you can see the four.',
    },
    {
      kind: 'figure',
      caption: 'The square law, drawn to scale. Panel A: the ₹10 wedge stops trade at 17.5 units and leaves a deadweight triangle of ₹12.5. Panel B: the ₹20 wedge stops trade at 15 units and leaves a triangle with twice the height and twice the base — four times the area, ₹50. Both panels use identical axes, so the red triangles are directly comparable.',
      svg: '<svg viewBox="0 0 760 380" width="100%" role="img" aria-label="Two panels at the same scale comparing the small deadweight triangle of a ten-rupee tax with the four-times-larger triangle of a twenty-rupee tax"><rect x="0" y="0" width="760" height="380" fill="#ffffff"/><text x="190" y="32" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="700">A · ₹10 wedge: DWL ₹12.5</text><line x1="70" y1="310" x2="70" y2="52" stroke="#1e293b" stroke-width="1.4"/><polygon points="66,52 70,42 74,52" fill="#1e293b"/><line x1="70" y1="310" x2="315" y2="310" stroke="#1e293b" stroke-width="1.4"/><polygon points="315,306 325,310 315,314" fill="#1e293b"/><line x1="70" y1="60" x2="310" y2="180" stroke="#7c3aed" stroke-width="2.2"/><line x1="70" y1="250" x2="310" y2="140" stroke="#2563eb" stroke-width="2.2"/><line x1="70" y1="147.5" x2="245" y2="147.5" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="70" y1="172.5" x2="245" y2="172.5" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="245" y1="172.5" x2="245" y2="310" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="270" y1="160" x2="270" y2="310" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"/><polygon points="245,147.5 270,160 245,172.5" fill="#dc2626" fill-opacity="0.35" stroke="#dc2626" stroke-width="1.4"/><circle cx="270" cy="160" r="3.5" fill="#1e293b"/><text x="316" y="184" font-size="11.5" fill="#7c3aed" font-weight="700">D</text><text x="316" y="144" font-size="11.5" fill="#2563eb" font-weight="700">S</text><line x1="64" y1="60" x2="70" y2="60" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="64" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><line x1="64" y1="147.5" x2="70" y2="147.5" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="151" text-anchor="end" font-size="10.5" fill="#1e293b">₹65</text><line x1="64" y1="172.5" x2="70" y2="172.5" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="176" text-anchor="end" font-size="10.5" fill="#1e293b">₹55</text><line x1="64" y1="250" x2="70" y2="250" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><line x1="245" y1="310" x2="245" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="245" y="328" text-anchor="middle" font-size="10.5" fill="#1e293b">17.5</text><line x1="270" y1="310" x2="270" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="270" y="328" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="190" y="362" text-anchor="middle" font-size="11" fill="#1e293b">Q (units)</text><text x="18" y="185" font-size="11" fill="#1e293b" transform="rotate(-90 18 185)" text-anchor="middle">P (₹)</text><text x="570" y="32" text-anchor="middle" font-size="12.5" fill="#1e293b" font-weight="700">B · ₹20 wedge: DWL ₹50</text><line x1="450" y1="310" x2="450" y2="52" stroke="#1e293b" stroke-width="1.4"/><polygon points="446,52 450,42 454,52" fill="#1e293b"/><line x1="450" y1="310" x2="695" y2="310" stroke="#1e293b" stroke-width="1.4"/><polygon points="695,306 705,310 695,314" fill="#1e293b"/><line x1="450" y1="60" x2="690" y2="180" stroke="#7c3aed" stroke-width="2.2"/><line x1="450" y1="250" x2="690" y2="140" stroke="#2563eb" stroke-width="2.2"/><line x1="450" y1="135" x2="600" y2="135" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="450" y1="185" x2="600" y2="185" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="600" y1="185" x2="600" y2="310" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="650" y1="160" x2="650" y2="310" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"/><polygon points="600,135 650,160 600,185" fill="#dc2626" fill-opacity="0.35" stroke="#dc2626" stroke-width="1.4"/><circle cx="650" cy="160" r="3.5" fill="#1e293b"/><text x="696" y="184" font-size="11.5" fill="#7c3aed" font-weight="700">D</text><text x="696" y="144" font-size="11.5" fill="#2563eb" font-weight="700">S</text><line x1="444" y1="60" x2="450" y2="60" stroke="#1e293b" stroke-width="1.2"/><text x="440" y="64" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><line x1="444" y1="135" x2="450" y2="135" stroke="#1e293b" stroke-width="1.2"/><text x="440" y="139" text-anchor="end" font-size="10.5" fill="#1e293b">₹70</text><line x1="444" y1="185" x2="450" y2="185" stroke="#1e293b" stroke-width="1.2"/><text x="440" y="189" text-anchor="end" font-size="10.5" fill="#1e293b">₹50</text><line x1="444" y1="250" x2="450" y2="250" stroke="#1e293b" stroke-width="1.2"/><text x="440" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><line x1="600" y1="310" x2="600" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="600" y="328" text-anchor="middle" font-size="10.5" fill="#1e293b">15</text><line x1="650" y1="310" x2="650" y2="316" stroke="#1e293b" stroke-width="1.2"/><text x="650" y="328" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="570" y="362" text-anchor="middle" font-size="11" fill="#1e293b">Q (units)</text><text x="404" y="185" font-size="11" fill="#1e293b" transform="rotate(-90 404 185)" text-anchor="middle">P (₹)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Four times is not luck; it is the arithmetic of triangles. The height of the deadweight triangle is the wedge $w$. The base is the quantity the wedge kills: the value–cost gap on this market starts at ₹80 and narrows by ₹4 per unit, so a wedge of $w$ rupees removes $w/4$ units of trade. The area is $\\tfrac{1}{2} \\times w \\times (w/4) = w^2/8$. Double the wedge and the height doubles and the base doubles; $2 \\times 2 = 4$. Triple it, as in the second worked example below, and the loss grows ninefold. The comparison table collects both ledgers side by side.',
    },
    {
      kind: 'derivation',
      title: 'The Wedge Square Law on the Standing Market',
      statement: 'the deadweight loss of any per-unit wedge of $w$ rupees on the standing market, and why doubling the wedge quadruples the loss.',
      steps: [
        {
          label: 'Find the traded quantity',
          formula: '80 - 4Q = w \;\\Rightarrow\; Q = 20 - \\tfrac{w}{4}',
          explanation: 'the value–cost gap starts at ₹80 and narrows ₹4 per unit; trade stops where the gap has fallen to the wedge.',
        },
        {
          label: 'Measure the untraded range',
          formula: '\\Delta Q = 20 - Q = \\tfrac{w}{4}',
          explanation: 'this is the base of the deadweight triangle.',
        },
        {
          label: 'Compute the triangle',
          formula: 'DWL = \\tfrac{1}{2} \\times w \\times \\tfrac{w}{4}',
          explanation: 'the height is the wedge and the base is the quantity it removed.',
        },
        {
          label: 'State the law',
          formula: 'DWL = \\tfrac{w^2}{8}',
          explanation: 'the loss is the square of the wedge over eight — on this market, with its ₹4-per-unit narrowing.',
        },
        {
          label: 'Check both cases',
          formula: 'w = 10 \\Rightarrow 12.5, \\quad w = 20 \\Rightarrow 50',
          explanation: 'one hundred over eight and four hundred over eight, matching both ledgers above.',
        },
      ],
      result: 'On the standing market, $DWL = w^2/8$: a ₹10 wedge loses ₹12.5 and a ₹20 wedge loses ₹50 — four times as much.',
    },
    {
      kind: 'table',
      caption: 'The two tax ledgers side by side',
      head: ['Entry', '₹10 tax', '₹20 tax'],
      rows: [
        ['Buyers pay', '₹65', '₹70'],
        ['Sellers keep', '₹55', '₹50'],
        ['Quantity traded', '17.5 units', '15 units'],
        ['Consumer surplus', '₹306.25', '₹225'],
        ['Producer surplus', '₹306.25', '₹225'],
        ['Government revenue', '₹175', '₹300'],
        ['Total surplus', '₹787.5', '₹750'],
        ['Deadweight loss', '₹12.5', '₹50'],
      ],
    },
    {
      kind: 'example',
      title: 'A ₹10 per-unit subsidy on the standing market: run the ledger',
      steps: [
        'Set up: a subsidy is a wedge pointing the other way — sellers receive the buyers\' price plus ₹10 — so the gap must be $-10$: $80 - 4Q = -10$ gives $Q = 22.5$ units.',
        'Take the prices: buyers pay $100 - 2(22.5) = ₹55$ and sellers receive $55 + 10 = ₹65$ (check: $20 + 2(22.5) = ₹65$).',
        'Now $CS = \\tfrac{1}{2} \\times (100 - 55) \\times 22.5 = \\tfrac{1}{2} \\times 45 \\times 22.5 = ₹506.25$.',
        'So $PS = \\tfrac{1}{2} \\times (65 - 20) \\times 22.5 = ₹506.25$.',
        'Count the government column, negative this time: $-10 \\times 22.5 = -₹225$.',
        'Hence $TS = 506.25 + 506.25 - 225 = ₹787.5$ against ₹800: a deadweight loss of $₹12.5 = \\tfrac{1}{2} \\times 10 \\times 2.5$ — the mirror image of the tax. Units 20 to 22.5 now trade even though they cost more than they are worth.',
      ],
      answer: 'Buyers pay ₹55, sellers receive ₹65, Q = 22.5 units, and the subsidy burns the same ₹12.5 as the tax.',
    },
    {
      kind: 'example',
      title: 'A ₹30 per-unit tax on the standing market: predict the loss before computing it',
      steps: [
        'Take the square law first: $w = 30$ should lose $30^2/8 = ₹112.5$.',
        'Now compute: $80 - 4Q = 30$ gives $Q = 12.5$ units; buyers pay $100 - 2(12.5) = ₹75$ and sellers keep $20 + 2(12.5) = ₹45$.',
        'Check the direct triangle: $\\tfrac{1}{2} \\times 30 \\times (20 - 12.5) = \\tfrac{1}{2} \\times 30 \\times 7.5 = ₹112.5$, matching the prediction.',
        'So the full ledger: $CS = \\tfrac{1}{2} \\times 25 \\times 12.5 = ₹156.25$; $PS = ₹156.25$; revenue $= 30 \\times 12.5 = ₹375$; total $= 687.5$; loss $= 800 - 687.5 = ₹112.5$.',
        'Hence tripling the ₹10 wedge makes the loss nine times larger — the square law in action.',
      ],
      answer: 'Q = 12.5 units, buyers ₹75, sellers ₹45, revenue ₹375, and DWL = ₹112.5 — nine times the ₹10 tax\'s loss.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why Broad and Low Beats Narrow and High',
      text: 'The square law is the first-pass logic behind a rule of thumb in public finance: a small tax on a large base destroys far less than a large tax on a small base, because the loss rides the square of each wedge. On this market a ₹10 tax costs ₹12.5, while two separate ₹5 taxes would cost $2 \\times 25/8 = ₹6.25$ across their own markets. Public Economics sharpens the claim properly; the square is the reason it points that way.',
    },
    { kind: 'heading', text: 'The Honesty Clause' },
    {
      kind: 'para',
      text: 'Every number in this lesson was computed against a benchmark: the free market\'s ₹800. That benchmark is only the right maximum under assumptions we have not yet tested. It assumes no one outside the transaction is affected by it — no smoke, no congestion, no knowledge spilling between firms; it assumes buyers and sellers take prices as given rather than setting them; and it assumes the government\'s rupee is worth a private rupee. The deadweight arithmetic is only as honest as those assumptions, and the first one is about to break.',
    },
    {
      kind: 'para',
      text: 'The next lesson breaks it on purpose. When a trade hurts bystanders — the factory whose cheap unit is cheap only because the village pays for the air — the supply curve understates the true cost, the free market trades too many units, and a well-aimed tax can create surplus that this lesson\'s ledger would call a loss. When a trade helps bystanders, the free market trades too few, and a subsidy can pay for itself in welfare. Deadweight loss is always real arithmetic, but it is deadweight loss **relative to a benchmark**, and the benchmark is a claim about the world, not a law of nature.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Never Report the Triangle Without Its Benchmark',
      text: 'Saying "the tax costs ₹12.5" is shorthand for "costs ₹12.5, given that the free market\'s ₹800 was the right total and a government rupee is worth a private rupee." Drop either clause and the number can mislead — a corrective tax can raise true surplus, and revenue spent on vital public goods can be worth more than its face value. The next lesson complicates exactly this.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The Exam Shape',
      text: 'Exam-style questions on this topic almost always follow the shape of this lesson: give a linear market, impose a wedge or a control, and ask for the new areas plus the loss. Two habits score. Check that the traded point lies on the curve before using a triangle formula — controls break it. Then verify the pieces sum to the benchmark minus the loss: here $306.25 + 306.25 + 175 + 12.5 = 800$, and the audit closes.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Harberger Triangles',
      text: 'Economists nickname the red triangles on this page Harberger triangles, after Arnold Harberger, who in the 1950s and 1960s measured the welfare cost of taxes and monopoly in the United States and Chile — and found, to widespread surprise, how small some of the measured monopoly losses were. Turning the triangle from a diagram into a number turned welfare economics into a quantitative craft.',
    },
    {
      kind: 'formula',
      name: 'Deadweight loss of a wedge',
      latex: 'DWL = \\tfrac{1}{2} \\times w \\times (Q^* - Q_w)',
      note: 'the triangle between the curves over the untraded range: height is the wedge, base is the quantity it removes.',
    },
    {
      kind: 'formula',
      name: 'Wedge square law (standing market)',
      latex: 'DWL = \\tfrac{w^2}{8}',
      note: 'the standing market loses w² over 8 rupees to any wedge of ₹w: check 10 → 12.5 and 20 → 50.',
    },
    {
      kind: 'formula',
      name: 'Price-control loss (standing market)',
      latex: 'DWL = \\tfrac{d^2}{2}',
      note: 'under best-case rationing, a ceiling or floor set ₹d from the ₹60 equilibrium costs d² over 2: ₹10 away loses ₹50, ₹30 away loses ₹450.',
    },
    {
      kind: 'formula',
      name: 'Total surplus with a tax',
      latex: 'TS = CS + PS + t \\times Q_t',
      note: 'government revenue stays inside the total; only the deadweight triangle leaves the ledger.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Deadweight loss', def: 'the part of the free market\'s total surplus that belongs to no one once a policy is in place: the surplus of the trades that no longer happen; DWL = TS-free minus TS-policy.' },
        { term: 'Wedge', def: 'any gap driven between the price buyers pay and the price sellers keep, such as a per-unit tax or subsidy; on the standing market a wedge of ₹w stops trade at Q = 20 − w/4.' },
        { term: 'Government revenue', def: 'the rupees a per-unit tax collects — tax times quantity traded; part of total surplus, a transfer rather than a loss.' },
        { term: 'Transfer', def: 'a rupee of surplus moved from one column of the ledger to another without changing the total.' },
        { term: 'Best-case rationing', def: 'the kind assumption that under a price control the units still traded go to the highest-value buyers or the lowest-cost sellers; real queues can do worse, making actual losses larger.' },
        { term: 'Value-cost gap', def: 'the vertical distance between demand and supply at a quantity: the surplus the marginal unit at that quantity would create.' },
        { term: 'Square law of the wedge', def: 'on linear curves the deadweight triangle has height w and a base proportional to w, so the loss grows with the square of the wedge; on the standing market, DWL = w²/8.' },
        { term: 'Controlled-price trapezoid', def: 'when a policy pins the traded point off the demand or supply curve, that side\'s surplus area is a trapezoid: measure value delivered or cost incurred over the traded units and subtract the payment rectangle.' },
        { term: 'Welfare benchmark', def: 'the total surplus against which a policy is judged; the first-pass benchmark is the free market\'s total, valid while trades affect no outsiders.' },
        { term: 'Harberger triangle', def: 'the nickname of the deadweight-loss triangle, after Arnold Harberger, who measured such triangles for taxes and monopoly.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Deadweight loss is best described as',
          options: [
            'the surplus of the free market that belongs to no one once the policy is in place',
            'the revenue the government collects from a tax',
            'the fall in producer surplus caused by a policy',
            'the rise in the price buyers pay under a tax',
          ],
          answer: 0,
          explain: 'A policy moves some surplus (transfers) and destroys the rest of the change; only the destroyed part — the surplus of the trades that no longer happen — is deadweight loss. Revenue is a transfer into the government column. The fall in producer surplus is mostly a transfer to buyers or the government. The price rise is a mechanism, not a welfare measure.',
        },
        {
          q: 'A ₹6 per-unit tax on the standing market cuts the quantity traded to',
          options: ['18.5 units', '17.5 units', '19.5 units', '15 units'],
          answer: 0,
          explain: 'The wedge equation is 80 − 4Q = w, so Q = 20 − w/4. With w = 6, Q = 20 − 1.5 = 18.5 units. 17.5 belongs to the ₹10 tax; 15 to the ₹20 tax; 19.5 would require only a ₹2 tax.',
        },
        {
          q: 'Under the ₹10 tax, the government\'s ₹175 of revenue is',
          options: [
            'part of total surplus — a transfer, not a loss',
            'deadweight loss, because buyers did not keep it',
            'producer surplus, because sellers handed it over',
            'consumer surplus, because buyers ultimately fund it',
          ],
          answer: 0,
          explain: 'Total surplus counts every rupee of value whoever keeps it: 306.25 + 306.25 + 175 = 787.5, and only the ₹12.5 triangle is missing from the old ₹800. The other labels confuse the split of the ledger with its total.',
        },
        {
          q: 'On the standing market, a ₹20 tax destroys ___ the loss of a ₹10 tax.',
          options: ['twice', 'four times', 'eight times', 'exactly'],
          answer: 1,
          explain: 'The loss triangle has height w and base w/4, so its area is w²/8: one hundred over eight is ₹12.5 against four hundred over eight is ₹50 — four times. Doubling a wedge doubles both the height and the base, and 2 × 2 = 4.',
        },
        {
          q: 'The honesty clause attached to every deadweight computation is that',
          options: [
            'the free-market benchmark assumes no externalities and no other market failures',
            'all taxes always reduce total surplus',
            'demand and supply curves are always straight lines',
            'a government rupee is always worth less than a private rupee',
          ],
          answer: 0,
          explain: 'Deadweight loss is measured against the free market\'s total, and that total is the right maximum only if trades affect no bystanders, competition holds and prices clear — exactly what the next lesson complicates. Option 1 fails once externalities enter, since a corrective tax can raise total surplus; options 2 and 3 are not assumptions of the benchmark at all.',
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
              q: 'A ₹4 per-unit tax is levied on the standing market. Compute the new quantity, the two prices and the deadweight loss.',
              solution: [
                'Take the wedge equation: 80 − 4Q = 4 gives Q = 20 − 1 = 19 units.',
                'Now the prices: buyers pay 100 − 2(19) = ₹62 and sellers keep 20 + 2(19) = ₹58 — a ₹4 wedge as promised.',
                'Check the direct triangle: ½ × 4 × (20 − 19) = ½ × 4 × 1 = ₹2.',
                'So the full ledger: CS = ½ × 38 × 19 = ₹361, PS = ₹361, revenue = 4 × 19 = ₹76, and 361 + 361 + 76 = 798 = 800 − 2, confirming the loss.',
              ],
              answer: 'Q = 19 units, buyers ₹62, sellers ₹58, DWL = ₹2.',
            },
            {
              q: 'A ceiling of ₹40 is imposed on the standing market. Under best-case rationing, compute consumer surplus, producer surplus and the deadweight loss, and verify the two roads to the loss.',
              solution: [
                'Split: trade obeys the short side, and quantity supplied at ₹40 is (40 − 20)/2 = 10 units.',
                'Take consumer surplus: the top ten buyers pay ₹40 for units worth ₹98 down to ₹80, so CS = ½ × (100 + 80) × 10 − 40 × 10 = 900 − 400 = ₹500.',
                'Take producer surplus: the ten cheapest units cost ₹20 up to ₹40, so PS = ½ × (40 − 20) × 10 = ₹100.',
                'So the total is 500 + 100 = ₹600 and the loss is 800 − 600 = ₹200.',
                'Check the direct road: the value–cost gap at Q = 10 is (100 − 20) − (40 + 20) = ₹40, shrinking to zero at Q = 20, so the triangle is ½ × 10 × 40 = ₹200 — matching.',
              ],
              answer: 'CS = ₹500, PS = ₹100, TS = ₹600, DWL = ₹200.',
              figures: [
                {
                  caption: 'The ₹40 ceiling: trade obeys the short side at 10 units, and the red triangle between the curves over the ten abandoned units has height ₹40 — the value-cost gap at Q = 10 — and area ₹200.',
                  svg: '<svg viewBox="0 0 360 342" width="100%" role="img" aria-label="Ceiling diagram with ten units traded and a deadweight triangle over the ten untraded units"><rect x="0" y="0" width="360" height="342" fill="#ffffff"/><text x="190" y="28" text-anchor="middle" font-size="11.5" fill="#1e293b" font-weight="700">Ceiling ₹40 on the standing market</text><line x1="70" y1="300" x2="70" y2="40" stroke="#1e293b" stroke-width="1.4"/><polygon points="66,40 70,30 74,40" fill="#1e293b"/><line x1="70" y1="300" x2="330" y2="300" stroke="#1e293b" stroke-width="1.4"/><polygon points="330,296 340,300 330,304" fill="#1e293b"/><line x1="70" y1="50" x2="310" y2="170" stroke="#7c3aed" stroke-width="2.2"/><line x1="70" y1="250" x2="310" y2="130" stroke="#2563eb" stroke-width="2.2"/><polygon points="170,100 270,150 170,200" fill="#dc2626" fill-opacity="0.3" stroke="#dc2626" stroke-width="1.3"/><line x1="70" y1="200" x2="310" y2="200" stroke="#dc2626" stroke-width="2"/><line x1="170" y1="200" x2="170" y2="300" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="270" y1="150" x2="270" y2="300" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"/><circle cx="270" cy="150" r="3.5" fill="#1e293b"/><text x="240" y="228" text-anchor="middle" font-size="10.5" fill="#dc2626" font-weight="700">DWL = ₹200</text><text x="316" y="174" font-size="11.5" fill="#7c3aed" font-weight="700">D</text><text x="316" y="134" font-size="11.5" fill="#2563eb" font-weight="700">S</text><line x1="64" y1="100" x2="70" y2="100" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="104" text-anchor="end" font-size="10.5" fill="#1e293b">₹80</text><line x1="64" y1="200" x2="70" y2="200" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="204" text-anchor="end" font-size="10.5" fill="#1e293b">₹40</text><line x1="64" y1="250" x2="70" y2="250" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><line x1="170" y1="300" x2="170" y2="306" stroke="#1e293b" stroke-width="1.2"/><text x="170" y="318" text-anchor="middle" font-size="10.5" fill="#1e293b">10</text><line x1="270" y1="300" x2="270" y2="306" stroke="#1e293b" stroke-width="1.2"/><text x="270" y="318" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="190" y="334" text-anchor="middle" font-size="10.5" fill="#1e293b">Q (units)</text><text x="16" y="175" font-size="10.5" fill="#1e293b" transform="rotate(-90 16 175)" text-anchor="middle">P (₹)</text></svg>',
                },
              ],
            },
            {
              q: 'A floor of ₹90 is imposed on the standing market. Under best-case rationing, compute the three ledger entries and the deadweight loss.',
              solution: [
                'Split: at ₹90 buyers demand (100 − 90)/2 = 5 units while sellers offer 35, so trade = 5 units.',
                'Take consumer surplus: the top five buyers pay ₹90 for units worth ₹98 down to ₹90, so CS = ½ × (100 − 90) × 5 = ₹25.',
                'Take producer surplus: the five cheapest units cost from ₹20 to ₹30 and sell at ₹90, so PS = ½ × (70 + 60) × 5 = ₹325.',
                'So the total is 25 + 325 = ₹350 and the loss is 800 − 350 = ₹450.',
                'Check the direct road: the value–cost gap at Q = 5 is (100 − 10) − (20 + 10) = ₹60, so the triangle is ½ × 15 × 60 = ₹450 — matching.',
              ],
              answer: 'CS = ₹25, PS = ₹325, TS = ₹350, DWL = ₹450.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the per-unit tax on the standing market that destroys exactly ₹50 of surplus, and give the resulting quantity and both prices.',
              solution: [
                'Take the square law: w²/8 = 50 gives w² = 400, hence w = ₹20 (the negative root is a subsidy of the same size).',
                'Now the quantity: 80 − 4Q = 20 gives Q = 15 units.',
                'So the prices: buyers pay 100 − 2(15) = ₹70 and sellers keep 20 + 2(15) = ₹50.',
                'Check the triangle: ½ × 20 × (20 − 15) = ½ × 20 × 5 = ₹50, as required.',
                'So the law pins the size but not the sign: a ₹20 subsidy would also destroy exactly ₹50.',
              ],
              answer: 'A ₹20 tax (or subsidy): Q = 15 units, buyers ₹70, sellers ₹50, DWL = ₹50.',
            },
            {
              q: 'A market has demand P = 120 − 4Q and supply P = 40 + 4Q. An ₹8 per-unit tax is levied. Compute the full after-tax ledger and the deadweight loss.',
              solution: [
                'Split: benchmark first. 120 − 4Q = 40 + 4Q gives 80 = 8Q, hence Q* = 10 at P* = ₹80, with free CS = PS = ½ × 40 × 10 = ₹200 and TS = ₹400.',
                'Take the wedge equation: (120 − 4Q) − (40 + 4Q) = 80 − 8Q = 8 gives Q = 9 units.',
                'Now the prices: buyers pay 120 − 4(9) = ₹84 and sellers keep 40 + 4(9) = ₹76.',
                'So the entries: CS = ½ × (120 − 84) × 9 = ½ × 36 × 9 = ₹162; PS = ½ × (76 − 40) × 9 = ₹162; revenue = 8 × 9 = ₹72.',
                'Hence TS = 162 + 162 + 72 = ₹396 and DWL = 400 − 396 = ₹4.',
                'Check the triangle: ½ × 8 × (10 − 9) = ₹4 — matching.',
              ],
              answer: 'Q = 9, buyers ₹84, sellers ₹76, CS = PS = ₹162, revenue ₹72, TS = ₹396, DWL = ₹4.',
            },
            {
              q: 'A ₹50 ceiling and a ₹10 per-unit tax both touch the standing market (never at the same time). Explain, with numbers, why the tax destroys ₹12.5 while the ceiling destroys ₹50, even though both sit ten rupees from the equilibrium price.',
              solution: [
                'Take the tax first: trade survives while the value–cost gap can pay the toll, so 80 − 4Q = 10 and trade stops at Q = 17.5 — only the trades carrying less than ₹10 of surplus are abandoned.',
                'Now the ceiling: a trade at ₹50 needs a buyer willing to pay ₹50 and a seller costing no more than ₹50; sellers drop out once cost passes ₹50, at Q = 15, where the gap is still 100 − 2(15) − (20 + 2(15)) = ₹20.',
                'So the ceiling abandons trades that still carry as much as ₹20 of surplus each — the gap runs from ₹20 down to ₹0 over units 15 to 20 — while the tax abandons only trades carrying less than ₹10.',
                'Check with triangles: the tax loses ½ × 10 × 2.5 = ₹12.5; the ceiling loses ½ × 20 × 5 = ₹50, with the gap at Q = 15 as its height.',
                'Hence a price control is a blunt wedge: it does not let the two sides share the distortion, so it cuts deeper into live trade.',
              ],
              answer: 'The tax stops trade at gap = ₹10 (Q = 17.5, loss ₹12.5); the ceiling stops trade at cost = ₹50 (Q = 15, gap still ₹20, loss ₹50).',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-the-failure-census',
  number: '5.3',
  title: 'The Failure Census',
  concepts: [
    'market failure',
    'market power',
    'negative and positive externalities',
    'public goods and the free-rider problem',
    'common resources',
    'tragedy of the commons',
    'information asymmetry',
    'adverse selection',
  ],
  objectives: [
    'State the condition under which a free-market equilibrium maximises total surplus, and name the five census families in which that condition fails',
    'Classify a good as private, public, or common using the rivalry and excludability tests',
    'Compute the efficient quantity and the deadweight loss when a constant external cost or benefit rides on a linear market',
    'Explain the free-rider problem and the tragedy of the commons with everyday Indian examples',
    'Recognise adverse selection in used-car and insurance markets',
  ],
  prerequisites: ['fecon-the-surplus-ledger'],
  blocks: [
    {
      kind: 'para',
      text: 'Lessons 5.1 and 5.2 ran the standing market of this chapter through a full audit. Demand is $P = 100 - 2Q$ and supply is $P = 20 + 2Q$, so the market clears at ₹60 and 20 units, with consumer surplus ₹400, producer surplus ₹400, and total surplus ₹800. Every intervention we tried — a price ceiling, a price floor, a tax — pushed the market away from that equilibrium and left a deadweight triangle on the ledger, which you learned to measure.',
    },
    {
      kind: 'equation',
      latex: '100 - 2Q = 20 + 2Q \\Rightarrow Q = 20, \\quad P = 60',
      note: 'the standing market of this chapter, kept for reference: ₹60, 20 units, total surplus ₹800.',
    },
    {
      kind: 'para',
      text: 'Those losses were self-inflicted: the free market was fine, and the policy was the wound. This lesson asks a sharper question — is the undisturbed equilibrium always the best the market can do? The careful answer is no, and the reasons why it is no are the gateway to welfare economics. The efficiency claim rests on a quiet assumption about who carries costs and benefits, and this lesson is a census of the distinct ways that assumption fails.',
    },
    { kind: 'heading', text: 'The Claim Under Audit' },
    {
      kind: 'para',
      text: 'First, the claim itself, stated carefully. At the equilibrium, the twentieth unit is worth exactly ₹60 to the marginal buyer and costs exactly ₹60 to the marginal seller. Every unit before it is worth more than it costs; every unit after it would cost more than it is worth. No mutually beneficial trade is left undone, so the surplus ledger is full: no rearrangement of production or consumption can raise total surplus. That is the efficiency claim of the competitive equilibrium.',
    },
    {
      kind: 'para',
      text: 'Now the quiet assumption underneath it. The ledger is honest only if every cost and every benefit of each trade is carried by the buyer and the seller — the payment measures the whole benefit, and the supply curve measures the whole cost. The moment some cost or benefit sidesteps the transaction and lands on strangers — a river, a neighbourhood, the next generation — prices stop telling the truth, and the equilibrium stops being efficient. Economists give this situation a name, and the name is the entrance gate to the rest of the chapter.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Market failure',
      text: 'A market is said to fail when the unaided price system fails to carry every cost and every benefit of a trade onto the buyer and the seller, so that the equilibrium quantity is not the surplus-maximising quantity. Thus, $TS_{\\text{market}} < TS_{\\text{maximum}}$.',
    },
    {
      kind: 'para',
      text: 'The census has five families, and the figure below is the map to keep in mind. Each family is a distinct way the assumption breaks: a seller with the power to price above cost, costs and benefits that leak onto third parties, goods that no one can be excluded from enjoying, resources that no one can be excluded from using, and facts that one side of a trade can see and the other cannot. We take them one at a time.',
    },
    {
      kind: 'figure',
      caption: 'The failure census. Every branch is one way the assumption behind the efficiency claim — that buyers and sellers carry every cost and every benefit of their trade — can break. The next lesson attaches a remedy to each branch of this map.',
      svg: '<svg viewBox="0 0 770 330" role="img" aria-label="Census map of the five market failure families"><rect x="20" y="134" width="210" height="62" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="125" y="157" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">MARKET FAILURE</text><text x="125" y="175" text-anchor="middle" font-size="10.5" fill="#64748b">one assumption behind</text><text x="125" y="189" text-anchor="middle" font-size="10.5" fill="#64748b">the efficiency claim fails</text><line x1="230" y1="165" x2="310" y2="37" stroke="#d97706" stroke-width="1.6"/><line x1="230" y1="165" x2="310" y2="101" stroke="#d97706" stroke-width="1.6"/><line x1="230" y1="165" x2="310" y2="165" stroke="#d97706" stroke-width="1.6"/><line x1="230" y1="165" x2="310" y2="229" stroke="#d97706" stroke-width="1.6"/><line x1="230" y1="165" x2="310" y2="293" stroke="#d97706" stroke-width="1.6"/><rect x="310" y="11" width="440" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="324" y="32" font-size="12.5" font-weight="700" fill="#1e293b">1 · Market power</text><text x="324" y="50" font-size="10.5" fill="#64748b">price held above marginal cost</text><rect x="310" y="75" width="440" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="324" y="96" font-size="12.5" font-weight="700" fill="#1e293b">2 · Externalities</text><text x="324" y="114" font-size="10.5" fill="#64748b">costs or benefits land on third parties</text><rect x="310" y="139" width="440" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="324" y="160" font-size="12.5" font-weight="700" fill="#1e293b">3 · Public goods</text><text x="324" y="178" font-size="10.5" fill="#64748b">non-rival and non-excludable — free riders underprovide</text><rect x="310" y="203" width="440" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="324" y="224" font-size="12.5" font-weight="700" fill="#1e293b">4 · Common resources</text><text x="324" y="242" font-size="10.5" fill="#64748b">rival but non-excludable — the tragedy of the commons</text><rect x="310" y="267" width="440" height="52" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><text x="324" y="288" font-size="12.5" font-weight="700" fill="#1e293b">5 · Information asymmetry</text><text x="324" y="306" font-size="10.5" fill="#64748b">one side of the trade knows more</text></svg>',
    },
    { kind: 'heading', text: 'Market Power: The Triangle Returns' },
    {
      kind: 'para',
      text: 'The first family is **market power**. When a single seller faces no close rival, it can refuse to serve everyone willing to cover its costs, hold quantity down, and hold the price up. Buyers who value a unit above its marginal cost but below the restricted price are turned away. Mutually beneficial trades go unmade — and the ledger loses exactly the triangular shape you met in Lesson 5.2 under the price floor. The deadweight triangle is not a speciality of price controls; it reappears wherever a price sits above marginal cost.',
    },
    {
      kind: 'para',
      text: 'A short preview on the standing market makes the shape concrete. How a single seller actually chooses its price and quantity is the business of Chapter 6, which owns the monopoly arithmetic; here we only need to see that the triangle is the same triangle, and that the loss splits into a transfer plus a destruction.',
    },
    {
      kind: 'example',
      title: 'A single seller restricts the standing market to 10 units: what does the ledger lose?',
      steps: [
        'Setup: the market clears at 20 units and ₹60, with consumer surplus ₹400, producer surplus ₹400, total surplus ₹800.',
        'Suppose, as an assumed restriction, a single seller cuts quantity to 10 units; buyers then pay the demand price $100 - 2 \\times 10 = 80$ rupees.',
        'Consumer surplus falls to $\\frac{1}{2} \\times 10 \\times (100 - 80) = 100$.',
        'Producer surplus is revenue $80 \\times 10 = 800$ minus the area under the supply curve, $\\frac{1}{2} \\times 10 \\times (20 + 40) = 300$, leaving $500$.',
        'Total surplus falls from $800$ to $100 + 500 = 600$; the missing $200$ is the triangle $\\frac{1}{2} \\times 10 \\times (80 - 40) = 200$ between demand and marginal cost over the unmade trades from 10 to 20 units.',
        'Hence the seller gains ₹100, buyers lose ₹300, and ₹200 of surplus is destroyed: a transfer from buyers to the seller, plus a pure loss.',
      ],
      answer: 'Total surplus falls from ₹800 to ₹600; the deadweight loss is the ₹200 triangle between demand and marginal cost.',
    },
    {
      kind: 'para',
      text: 'Notice the anatomy of that loss, because it repeats all chapter. The seller gained while buyers lost more — that part is a transfer, not a failure. The ₹200 that vanished is the failure. Distinguishing transfers from destruction is the first habit of welfare analysis, and the remaining four families destroy surplus in slower, quieter ways.',
    },
    { kind: 'heading', text: 'Externalities: Costs and Benefits on Third Parties' },
    {
      kind: 'para',
      text: 'The second family is the largest. Some of the cost or benefit of an activity may land on parties who are not part of the transaction at all — no payment carries it, no contract mentions it. Such a spillover is called an externality, and it comes in two signs. A definition first, then the symbolic restatement that carries the whole lesson.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Negative and positive externalities',
      text: 'An activity is said to impose a negative externality if part of its cost falls on parties outside the transaction, and a positive externality if part of its benefit does. Thus, $MSC = MPC + MEC$ for costs and $MSB = MPB + MEB$ for benefits, where $MEC$ and $MEB$ are the marginal external cost and the marginal external benefit per unit.',
    },
    {
      kind: 'para',
      text: 'When a negative externality rides on production, the supply curve is only the **private** marginal cost; the true **social** marginal cost sits above it by the external cost. The market produces too much, because quantity expands until the marginal buyer pays the private cost, not the full cost. With a positive externality the logic runs in reverse: part of the benefit escapes the buyer, so the market produces too little. Over-production in the bad case, under-production in the good case — those are the two signature symptoms. For example, consider these everyday cases:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'every extra car at rush hour slows every other car — a negative externality of driving, borne by strangers stuck in the same traffic;',
        'effluent from a dyeing unit raises the cleaning bill of laundries downstream — a negative externality of production;',
        'a household that gets its children vaccinated lowers the infection risk for every household around it — a positive externality of consumption;',
        'a lane that clears its water tanks and roof drains of standing water cuts mosquito breeding for the whole mohalla — a positive externality of upkeep.',
      ],
    },
    {
      kind: 'para',
      text: 'The figure below draws the negative case on our standing market. Take a dyeing unit whose effluent imposes an external cost of ₹12 per unit on people downstream — an assumed constant, so the numbers stay round. The green supply curve is the private cost the firm pays; the upper curve is the social cost, lifted by ₹12 at every quantity. The market still clears at 20 units, because demand still meets private cost there. But the efficient quantity is where demand meets social cost: 17 units. The market produces three units too many, and the shaded red triangle between the two cost curves is the welfare lost on those units.',
    },
    {
      kind: 'figure',
      caption: 'A negative externality on the standing market. Supply is the sellers private cost; adding the ₹12 per-unit external cost lifts it to the social cost curve. The market clears at 20 units, but beyond 17 units each unit costs society more than it is worth to buyers. The shaded red triangle between demand and social cost is the welfare lost on the three extra units, and the red segment on the axis marks the over-production.',
      svg: '<svg viewBox="0 0 620 400" role="img" aria-label="Negative externality diagram: social cost above private cost, market quantity above the efficient quantity, welfare loss marked"><line x1="60" y1="80" x2="60" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="60" y1="330" x2="500" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="340" y1="186" x2="340" y2="330" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="298" y1="171.6" x2="298" y2="330" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="60" y1="186" x2="340" y2="186" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="60" y1="171.6" x2="298" y2="171.6" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><polygon points="298,171.6 340,157.2 340,186" fill="#dc2626" fill-opacity="0.18" stroke="#dc2626" stroke-width="1.4"/><line x1="60" y1="90" x2="480" y2="234" stroke="#334155" stroke-width="2.2"/><line x1="60" y1="282" x2="480" y2="138" stroke="#2563eb" stroke-width="2.2"/><line x1="60" y1="252.8" x2="480" y2="109.2" stroke="#d97706" stroke-width="2.2"/><line x1="75" y1="248.1" x2="75" y2="276.9" stroke="#dc2626" stroke-width="1.6"/><polygon points="75,244.5 71.6,251 78.4,251" fill="#dc2626"/><polygon points="75,280.5 71.6,274 78.4,274" fill="#dc2626"/><text x="83" y="262" font-size="10.5" fill="#dc2626">₹12 external cost</text><circle cx="340" cy="186" r="4" fill="#7c3aed"/><circle cx="298" cy="171.6" r="4" fill="#334155"/><text x="298" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">efficient: Q = 17</text><line x1="298" y1="106" x2="298" y2="146" stroke="#334155" stroke-width="1.2"/><text x="348" y="240" font-size="11" font-weight="700" fill="#7c3aed">market: Q = 20</text><text x="348" y="254" font-size="10.5" fill="#7c3aed">at ₹60</text><rect x="298" y="328.5" width="42" height="3.5" fill="#dc2626"/><text x="319" y="366" text-anchor="middle" font-size="10.5" fill="#dc2626">3 too many</text><text x="54" y="334" text-anchor="end" font-size="10.5" fill="#1e293b">0</text><text x="298" y="348" text-anchor="middle" font-size="11" fill="#1e293b">17</text><text x="340" y="348" text-anchor="middle" font-size="11" fill="#1e293b">20</text><text x="53" y="94" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><text x="53" y="175" text-anchor="end" font-size="10.5" fill="#1e293b">₹66</text><text x="53" y="190" text-anchor="end" font-size="10.5" fill="#1e293b">₹60</text><text x="53" y="256" text-anchor="end" font-size="10.5" fill="#1e293b">₹32</text><text x="53" y="286" text-anchor="end" font-size="10.5" fill="#1e293b">₹20</text><text x="280" y="384" text-anchor="middle" font-size="11.5" fill="#1e293b">Quantity (units)</text><text x="24" y="205" text-anchor="middle" font-size="11.5" fill="#1e293b" transform="rotate(-90 24 205)">Price (₹ per unit)</text><text x="490" y="110" font-size="12" font-weight="700" fill="#d97706">Social cost</text><text x="490" y="124" font-size="10.5" fill="#64748b">private cost + ₹12</text><text x="490" y="142" font-size="12" font-weight="700" fill="#2563eb">Private cost</text><text x="490" y="156" font-size="10.5" fill="#64748b">the supply curve</text><text x="490" y="230" font-size="12" font-weight="700" fill="#334155">Demand</text><text x="490" y="244" font-size="10.5" fill="#64748b">marginal benefit</text></svg>',
    },
    {
      kind: 'derivation',
      title: 'The Efficient Quantity Under an External Cost',
      statement: 'On the standing market with an assumed external cost of ₹12 per unit, find the efficient quantity and the deadweight loss of leaving the market alone.',
      steps: [
        {
          label: 'Write the social cost curve',
          formula: 'MSC = 20 + 2Q + 12 = 32 + 2Q',
          explanation: 'The marginal external cost of ₹12 per unit is added to the private supply curve at every quantity.',
        },
        {
          label: 'Set demand equal to social cost',
          formula: '100 - 2Q = 32 + 2Q',
          explanation: 'Efficiency requires the last unit produced to be worth exactly what it costs society.',
        },
        {
          label: 'Solve for the efficient quantity',
          formula: '68 = 4Q \\Rightarrow Q^{*} = 17',
          explanation: 'The efficient quantity is 17 units, against the market quantity of 20.',
        },
        {
          label: 'Measure the loss triangle',
          formula: '\\text{DWL} = \\frac{1}{2} \\times (20 - 17) \\times 12 = 18',
          explanation: 'At 20 units the vertical gap between the two cost curves is the ₹12 external cost, and it closes linearly to zero at 17 units.',
        },
      ],
      result: 'With an external cost of ₹12 per unit the efficient quantity is $Q^{*} = 17$; the unaided market over-produces by 3 units and destroys ₹18 of surplus.',
    },
    {
      kind: 'formula',
      name: 'Marginal social cost',
      latex: 'MSC = MPC + MEC',
      note: 'the supply curve plus the external cost per unit; set demand equal to it to find the efficient quantity.',
    },
    {
      kind: 'example',
      title: 'The standing market with a ₹12 external cost: how much surplus is actually on the table?',
      steps: [
        'Setup: demand $P = 100 - 2Q$, supply (private cost) $P = 20 + 2Q$; the market clears at 20 units and ₹60, so $CS = 400$ and $PS = 400$.',
        'Take the external cost as an assumed ₹12 per unit. Total damage at the market quantity: $12 \\times 20 = 240$.',
        'Social surplus at the market outcome: $400 + 400 - 240 = 560$.',
        'At the efficient quantity of 17, surplus is the trapezium under demand minus the trapezium under social cost: $\\frac{(100 + 66)}{2} \\times 17 - \\frac{(32 + 66)}{2} \\times 17 = (83 - 49) \\times 17 = 578$.',
        'Hence the honest ledger reads ₹560 against a possible ₹578 — the externality leaves $578 - 560 = 18$ rupees unrealised.',
      ],
      answer: 'Social surplus is ₹560 at the market outcome against ₹578 possible; the externality destroys ₹18.',
    },
    {
      kind: 'formula',
      name: 'Externality deadweight loss, constant rate',
      latex: '\\text{DWL} = \\frac{1}{2} \\times \\Delta Q \\times \\text{MEC}',
      note: 'ΔQ is the gap between the market and the efficient quantity; MEC is the external cost per unit.',
    },
    {
      kind: 'para',
      text: 'The ledger arithmetic deserves a pause. The market ledger showed ₹800 of surplus, but ₹240 of it was an illusion — it silently ignored damage done to third parties. An externality does not always shrink the pie by much; it always corrupts the accounting, and the corrupted accounting sends the quantity to the wrong place. That is why the fix, when it comes in the next lesson, is aimed at the price the decision-maker faces, not at the good itself.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Not every harm is an externality',
      text: 'A harm that travels through the price system is not a market failure. If a buyer pays more because another buyer values the good more, the loss lands on the parties to the transaction and the ledger still tells the truth. The census counts only costs and benefits that bypass prices and land on strangers.',
    },
    {
      kind: 'para',
      text: 'The positive case is the mirror image, and it deserves one derivation of its own: a vaccination programme in which every dose also protects people who did not take it, worth an assumed ₹16 per dose to them.',
    },
    {
      kind: 'derivation',
      title: 'The Efficient Quantity Under an External Benefit',
      statement: 'On the standing market with an assumed external benefit of ₹16 per unit, find the efficient quantity and the deadweight loss of leaving the market alone.',
      steps: [
        {
          label: 'Add the benefit to demand',
          formula: 'MSB = 100 - 2Q + 16 = 116 - 2Q',
          explanation: 'The marginal external benefit of ₹16 per unit is added to the private demand curve.',
        },
        {
          label: 'Set social benefit equal to supply',
          formula: '116 - 2Q = 20 + 2Q',
          explanation: 'Efficiency requires the last unit to deliver to society exactly what it costs society.',
        },
        {
          label: 'Solve for the efficient quantity',
          formula: '96 = 4Q \\Rightarrow Q^{*} = 24',
          explanation: 'The efficient quantity is 24 units, against the market quantity of 20.',
        },
        {
          label: 'Measure the missing triangle',
          formula: '\\text{DWL} = \\frac{1}{2} \\times (24 - 20) \\times 16 = 32',
          explanation: 'At 20 units the gap between social benefit and supply is the ₹16 external benefit, and it closes linearly to zero at 24 units.',
        },
      ],
      result: 'With an external benefit of ₹16 per unit the efficient quantity is $Q^{*} = 24$; the market alone stops 4 units short and leaves ₹32 unrealised.',
    },
    {
      kind: 'formula',
      name: 'Marginal social benefit',
      latex: 'MSB = MPB + MEB',
      note: 'demand plus the external benefit per unit; with external benefits the market under-produces.',
    },
    { kind: 'heading', text: 'Public Goods: Streetlights and Free Riders' },
    {
      kind: 'para',
      text: 'The third family turns on two tests that classify every good in the economy. First, is the good **rival** — does consumption by one person reduce what is available to others? A dosa is rival: once eaten, it is gone. Second, is the good **excludable** — can non-payers be prevented from consuming it? The tiffin room serves only those who pay, so a dosa is excludable too. Goods that pass both tests are private goods, and markets handle them well. The interesting families fail one test or the other.',
    },
    {
      kind: 'para',
      text: 'A **public good** fails both. Street lighting is the perfect example: the light from one pole reaches every house on the lane, and one household reading under it does not dim the light for the next — non-rival. And no way has ever been found to make a streetlight shine only on the houses that paid — non-excludable. National defence is the same at the scale of a nation: protecting one citizen leaves protection undiminished for the rest, and no army can defend only the taxpayers.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Public good',
      text: 'A good is said to be a public good if it is non-rival and non-excludable — consumption by one person does not reduce what is available to others, and non-payers cannot be excluded from it. Thus, street lighting and national defence fail both the rivalry test and the excludability test.',
    },
    {
      kind: 'para',
      text: 'Non-excludability is what wrecks private supply, through the **free-rider problem**. Once the streetlight is installed it shines on every house, payer or not. So each household reasons: let the neighbours fund it, and enjoy the light whatever happens. If many households reason this way — and rational households do — the voluntary collection falls short, and the light is not built even when it is plainly worth building. The market underprovides not because the good is worthless but because no one can be made to pay for it.',
    },
    {
      kind: 'example',
      title: 'A streetlight for the lane: worth ₹50,000, supplied for ₹40,000 — will a voluntary fund succeed?',
      steps: [
        'Setup: 25 households on a lane; the light costs ₹40,000; each household values it at ₹2,000 a year.',
        'Total benefit: $25 \\times 2{,}000 = 50{,}000$ rupees, which exceeds the ₹40,000 cost — the lane gains ₹10,000 of surplus if the light is built.',
        'A fair share would be $40{,}000 \\div 25 = 1{,}600$ rupees per household, well below the ₹2,000 each one gains.',
        'But the light is non-excludable: once installed it shines on every house, payer or not.',
        'So each household finds it cheapest to contribute nothing and hope the neighbours pay — and if many reason this way, the fund falls short of ₹40,000.',
        'Hence the light is socially worth building, yet voluntary finance tends to underprovide it: the free-rider problem in one lane.',
      ],
      answer: 'Surplus if built: ₹10,000; yet a voluntary collection tends to fail because no household can be excluded from the light.',
    },
    { kind: 'heading', text: 'Common Resources: Rival but Non-Excludable' },
    {
      kind: 'para',
      text: 'The fourth family fails only the second test. A **common resource** is rival — one user takes what the rest cannot have — but effectively non-excludable — whoever arrives can use it. Groundwater in a shared aquifer: every litre one borewell draws leaves less for the others, and no fence has ever been built around an aquifer. A village pond fishery, grazing land, a congested city road at rush hour — all rival, all open to whoever comes.',
    },
    {
      kind: 'para',
      text: 'Open access turns rational arithmetic into collective ruin, and the result has a name: the **tragedy of the commons**. Each user captures the full benefit of one more unit of use — one more tanker of water, one more boat, one more trip — but the cost of that unit, a lower water table or a smaller catch for everyone, is spread across all users. So each user weighs a private benefit against a private cost far below the true social cost, and uses too much. Nobody is being stupid; that is exactly the tragedy. The skeleton underneath is familiar: each user ignores a cost imposed on others — a negative externality by another name.',
    },
    {
      kind: 'derivation',
      title: 'Free Entry Versus Efficient Entry in a Fishery',
      statement: 'A village pond supports B boats; the season total catch is worth $30B - B^{2}$ thousand rupees, and a boat costs ₹10,000 for the season. Compare free entry with the efficient fleet.',
      steps: [
        {
          label: 'Total and average value',
          formula: 'TV(B) = 30B - B^{2}, \\quad AV(B) = 30 - B',
          explanation: 'Values are in ₹ thousand; boats share a pond, so each boat takes the average catch.',
        },
        {
          label: 'Marginal value',
          formula: 'MV(B) = 30 - 2B',
          explanation: 'The extra catch when one more boat joins; beyond 15 boats it turns negative — crowding destroys catch.',
        },
        {
          label: 'Free entry stops at average = cost',
          formula: '30 - B = 10 \\Rightarrow B = 20',
          explanation: 'A new boat joins while its own expected take still covers the ₹10,000 season cost of running it.',
        },
        {
          label: 'Efficiency stops at marginal = cost',
          formula: '30 - 2B = 10 \\Rightarrow B = 10',
          explanation: 'Society wants the last boat only while its extra catch covers its cost.',
        },
      ],
      result: 'Free access attracts 20 boats and dissolves the entire surplus — $TV(20) = 200$ thousand against costs of $200$ thousand. The efficient fleet is 10 boats, earning $200 - 100 = 100$ thousand rupees, that is ₹1,00,000.',
    },
    {
      kind: 'para',
      text: 'Read the ending of that derivation again: free entry stops only when the average catch has been pushed down to exactly the cost of a boat, and the surplus is zero. Twenty boats earn nothing that ten boats could have earned as ₹1,00,000. This is the tragedy of the commons as pure arithmetic, and it is why the next lesson will bring quotas, licences and community rules to the pond.',
    },
    {
      kind: 'para',
      text: 'A congested road ties the two families together. Road space at rush hour is rival — every car occupies room the next car cannot use — and access is non-excludable. Each driver compares the private benefit of the trip with its private cost in fuel and time, ignoring the minutes added to every other driver. The road fills past the efficient level, and gridlock is the tragedy of the commons on wheels.',
    },
    { kind: 'heading', text: 'Information Asymmetry: The Lemons Problem' },
    {
      kind: 'para',
      text: 'The fifth family is about facts, not spillovers. In many trades one side knows material things the other cannot see at the moment of the deal. The seller of a used car knows its service history, its accidents, its mornings of refusing to start; the buyer sees only the polish. The buyer of health insurance knows their own habits and health far better than any insurer can. When knowledge is lopsided, the price cannot do its work, because one side is pricing something it cannot see.',
    },
    {
      kind: 'para',
      text: 'The consequence is named **adverse selection**. Unable to tell good cars from lemons, buyers offer a price that fits an average car. Owners of good cars find that price insulting and withdraw; the average quality of what is offered falls; buyers revise downward; more good cars leave. Left to itself, the used-car market can shrink to a market for lemons, and in the extreme it can collapse. Insurance runs the same spiral from the other side: the healthiest customers are the first to drop out, premiums must rise to cover the pool that remains, and the drop-out accelerates.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Two names to know',
      text: 'The tragedy of the commons was given its name in a famous 1968 essay by the biologist Garrett Hardin. The lemons problem was worked out by the economist George Akerlof in a 1970 article about used cars. Both are remembered for the same move: showing that individually rational behaviour can destroy a market or a resource that everyone depends on.',
    },
    {
      kind: 'para',
      text: 'The full treatment of adverse selection — how markets fight back with warranties, brand names, deductibles and screening — belongs to Microeconomics; this book needs only the census entry: one side of the trade knows more, the good types quietly exit, and the market that survives is smaller and worse than it should be. The census table below collects all five families.',
    },
    { kind: 'heading', text: 'The Census Table' },
    {
      kind: 'para',
      text: 'Read the table row by row and watch the last column. Market power destroys surplus directly; externalities corrupt the price signal and misplace the quantity; public goods are underprovided; common resources are over-used; information asymmetry shrinks the market. Four of the five rows are, at bottom, the same disease: a rupee of cost or benefit that never enters any price the decision-maker faces.',
    },
    {
      kind: 'table',
      caption: 'The failure census: five families, one line each.',
      head: ['Failure', 'Definition in one line', 'Everyday example', 'Signature symptom'],
      rows: [
        ['Market power', 'a single seller holds price above marginal cost', 'the only water tanker in a dry week', 'mutually beneficial trades go unmade; a deadweight triangle appears'],
        ['Negative externality', 'part of the cost falls on third parties', 'traffic congestion; effluent in a river', 'over-production: quantity above the efficient level'],
        ['Positive externality', 'part of the benefit lands on third parties', 'vaccination; a lane clearing mosquito breeding sites', 'under-production: quantity below the efficient level'],
        ['Public good', 'non-rival and non-excludable', 'street lighting; national defence', 'free riding: voluntary finance underprovides'],
        ['Common resource', 'rival but non-excludable', 'groundwater; a fishery; a congested road', 'over-use: the tragedy of the commons'],
        ['Information asymmetry', 'one side knows facts the other cannot see', 'used cars; health insurance', 'bad types dominate the trades offered: adverse selection'],
      ],
    },
    {
      kind: 'para',
      text: 'A diagnosis is only half of medicine. The next lesson opens the remedy register: taxes that put the missing cost into the price, subsidies that put the missing benefit in, bargaining between few parties, standards and bans, public provision financed by taxes, and the management of commons. But remedies are instruments with costs and failure modes of their own, so the closing skill of this chapter is comparative — imperfect markets against imperfect remedies, never either one against perfection.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One idea, five costumes',
      text: 'Every row of the census is the same failure in different dress: the price system carries the wrong signal because some cost or benefit never enters the price the buyer pays or the seller faces. Hold that thought and the next lesson stops being a list to memorise — every remedy, it turns out, is an attempt to put the missing rupee back into a price.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style tip',
      text: 'Classification questions dominate short-answer papers on market failure. Draw the two-by-two grid of rivalry against excludability, place the example in it, and name the quadrant. The favourite trap is public good versus common resource: both are non-excludable, and only the rivalry test separates them.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'market failure', def: 'a situation in which the unaided price system fails to carry every cost and benefit onto the buyer and the seller, so the equilibrium does not maximise total surplus' },
        { term: 'market power', def: 'the ability of a single seller or buyer to hold price above marginal cost because it faces no close rival' },
        { term: 'externality', def: 'a cost or benefit of a transaction that falls on a party outside it, carried by no price' },
        { term: 'negative externality', def: 'a spillover cost: part of the cost of an activity lands on third parties, so private cost is below social cost' },
        { term: 'positive externality', def: 'a spillover benefit: part of the benefit of an activity lands on third parties, so private benefit is below social benefit' },
        { term: 'marginal social cost', def: 'the full cost to society of one more unit: private marginal cost plus marginal external cost' },
        { term: 'marginal social benefit', def: 'the full benefit to society of one more unit: private marginal benefit plus marginal external benefit' },
        { term: 'rival good', def: 'a good whose consumption by one person reduces what is available to others' },
        { term: 'excludable good', def: 'a good whose use by non-payers can be prevented' },
        { term: 'public good', def: 'a good that is non-rival and non-excludable, such as street lighting or national defence' },
        { term: 'free-rider problem', def: 'the incentive to enjoy the benefits of a good without paying for it, because exclusion is impossible' },
        { term: 'common resource', def: 'a good that is rival but non-excludable, such as groundwater, a fishery, or a congested road' },
        { term: 'tragedy of the commons', def: 'the over-use of an open-access resource because each user ignores the cost imposed on the others, until the surplus is dissipated' },
        { term: 'information asymmetry', def: 'a situation in which one side of a trade knows material facts that the other side cannot observe' },
        { term: 'adverse selection', def: 'the tendency of the worse-informed side to be the keener trader, so that low-quality or high-risk types dominate the trades that actually happen' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The efficiency claim says the free-market equilibrium maximises total surplus. Which condition must hold for the claim to be true?',
          options: [
            'The government must not tax or regulate the market',
            'Every cost and every benefit of each trade must fall on the buyer and the seller',
            'Demand and supply curves must be straight lines',
            'Prices must be low enough for every household to afford the good',
          ],
          answer: 1,
          explain: 'The ledger is honest only when the transaction carries everything; then no mutually beneficial trade is left undone. Option (a) confuses the claim with laissez-faire — Lesson 5.2 showed policies lose surplus by pushing a well-functioning market off equilibrium. Option (c) concerns the drawings, not the logic. Option (d) is a question of equity; the ledger measures surplus, not who can afford the good.',
        },
        {
          q: 'The light from a municipal streetlight is best classified as —',
          options: [
            'a common resource, because everyone uses it',
            'a public good, because it is non-rival and non-excludable',
            'a private good, because the municipality can issue bills',
            'a common resource, because it can be congested',
          ],
          answer: 1,
          explain: 'One household does not dim the light for the next — non-rival — and no streetlight can shine only on payers — non-excludable: the public good box. Options (a) and (d) fail the rivalry test; a common resource must be used up by use. Option (c) confuses the power to bill with the technical fact of excludability: the light itself cannot be withheld from a non-payer on the same lane.',
        },
        {
          q: 'Effluent from a factory raises the cleaning costs of laundries downstream. With no policy in place, the market quantity of the factory output will be —',
          options: [
            'equal to the efficient quantity',
            'above the efficient quantity, because sellers ignore part of the cost',
            'below the efficient quantity, because buyers ignore part of the cost',
            'zero, because the harm makes production unprofitable',
          ],
          answer: 1,
          explain: 'The supply curve carries only the private cost; the harm to the laundries never enters any price, so the market expands past the efficient quantity. Option (a) holds only if the external cost is zero. Option (c) reverses the sign — under-production is the symptom of external benefits. Option (d) misses that the harm lands on third parties, so the factory loses nothing it can see.',
        },
        {
          q: 'The tragedy of the commons arises because —',
          options: [
            'common resources are non-rival, so nobody values them',
            'each user captures the full benefit of one more unit of use but bears only a share of its cost',
            'governments refuse to privatise common resources',
            'users are irrational and cannot do arithmetic',
          ],
          answer: 1,
          explain: 'Each user pockets the whole benefit of one more unit of use while its cost is divided among all users, so private arithmetic says use more even when social arithmetic says stop. Option (a) is backwards — common resources are rival, which is what separates them from public goods. Option (c) names a possible remedy, not the mechanism. Option (d) is the tragedy: rational users, ruinous result.',
        },
        {
          q: 'Buyers of used cars cannot distinguish a well-maintained car from a lemon, but sellers know exactly what they own. The name for this failure is —',
          options: [
            'moral hazard',
            'adverse selection',
            'the free-rider problem',
            'market power',
          ],
          answer: 1,
          explain: 'Adverse selection: the information gap means the cars actually offered for sale are the worse ones, and good cars quietly exit the market. Option (a), moral hazard, is behaviour after a contract — careless driving once insured — not selection before it. Option (c) concerns non-excludable goods, not hidden facts. Option (d) is a single-seller pricing problem, not an information problem.',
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
              q: 'Classify each of the following as a private good, a public good, or a common resource: (i) a dosa served in a tiffin room; (ii) national defence; (iii) groundwater drawn from a shared aquifer; (iv) the light of a municipal streetlight. Give a one-line reason for each.',
              solution: [
                'Apply two tests in order: is the good rival (does use by one person reduce what is left)? Is it excludable (can non-payers be stopped)?',
                '(i) A dosa is rival — once eaten it is gone — and excludable — the tiffin room serves only those who pay. So, a private good.',
                '(ii) National defence is non-rival — protecting one citizen leaves protection undiminished for others — and non-excludable — it cannot be withheld from a non-payer. So, a public good.',
                '(iii) Groundwater is rival — every litre one borewell draws leaves less for the rest — and effectively non-excludable — anyone with a borewell can pump. So, a common resource.',
                '(iv) Streetlight light is non-rival — one household does not dim it — and non-excludable — it cannot shine only on payers. So, a public good.',
              ],
              answer: '(i) private good, (ii) public good, (iii) common resource, (iv) public good.',
            },
            {
              q: 'On the standing market (demand $P = 100 - 2Q$, supply $P = 20 + 2Q$), each unit produced imposes an external cost of ₹20 per unit on people downstream. Find the market equilibrium, the efficient quantity, and the deadweight loss.',
              solution: [
                'Market equilibrium: set demand equal to supply, $100 - 2Q = 20 + 2Q$, so $80 = 4Q$ and $Q = 20$ at $P = 60$.',
                'Social cost: add the external cost to supply, $MSC = 20 + 2Q + 20 = 40 + 2Q$.',
                'Efficient quantity: set demand equal to social cost, $100 - 2Q = 40 + 2Q$, so $60 = 4Q$ and $Q^{*} = 15$.',
                'Over-production: the market makes $20 - 15 = 5$ units too many.',
                'Deadweight loss: the triangle runs from 15 to 20 with height equal to the external cost, $\\frac{1}{2} \\times 5 \\times 20 = 50$.',
              ],
              answer: 'Market: 20 units at ₹60; efficient: 15 units; deadweight loss ₹50.',
              figures: [
                {
                  caption: 'The ₹20 external cost lifts private cost to social cost; the market makes 5 units too many, and the shaded triangle is the ₹50 loss.',
                  svg: '<svg viewBox="0 0 400 300" role="img" aria-label="Mini diagram of a twenty-rupee external cost on the standing market"><line x1="50" y1="30" x2="50" y2="260" stroke="#1e293b" stroke-width="1.4"/><line x1="50" y1="260" x2="370" y2="260" stroke="#1e293b" stroke-width="1.4"/><line x1="230" y1="106" x2="230" y2="260" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="290" y1="128" x2="290" y2="260" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/><polygon points="230,106 290,84 290,128" fill="#dc2626" fill-opacity="0.18" stroke="#dc2626" stroke-width="1.2"/><line x1="50" y1="40" x2="350" y2="150" stroke="#334155" stroke-width="2"/><line x1="50" y1="216" x2="350" y2="106" stroke="#2563eb" stroke-width="2"/><line x1="50" y1="172" x2="350" y2="62" stroke="#d97706" stroke-width="2"/><circle cx="290" cy="128" r="3.5" fill="#7c3aed"/><circle cx="230" cy="106" r="3.5" fill="#334155"/><text x="230" y="278" text-anchor="middle" font-size="10.5" fill="#1e293b">15</text><text x="290" y="278" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="356" y="66" font-size="11" font-weight="700" fill="#d97706">SC</text><text x="356" y="110" font-size="11" font-weight="700" fill="#2563eb">PC</text><text x="356" y="154" font-size="11" font-weight="700" fill="#334155">D</text><text x="28" y="40" font-size="11" fill="#1e293b">₹</text><text x="362" y="266" font-size="11" fill="#1e293b">Q</text></svg>',
                },
              ],
            },
            {
              q: 'A residential compound of 60 flats considers hiring a night guard for ₹18,000 a month. Each flat values the protection at ₹400 a month. (a) Is the guard socially worth hiring? (b) Explain, using the free-rider idea, why a voluntary monthly collection may fail. (c) State one arrangement that would solve the failure.',
              solution: [
                'Total monthly benefit: $60 \\times 400 = 24{,}000$ rupees, against a cost of ₹18,000.',
                'So the guard is worth hiring: the compound gains $24{,}000 - 18{,}000 = 6{,}000$ rupees a month in surplus.',
                'Protection inside one compound is close to non-excludable: a guard cannot watch only the flats that paid and ignore a burglar at an unpaid flat.',
                'Hence each household is tempted to withhold its fair share of $18{,}000 \\div 60 = 300$ rupees and enjoy the safety funded by the others — the free-rider problem — and a voluntary collection falls short.',
                'Compulsory finance — a fixed security fee on every flat, collected with the maintenance bill — solves it because payment is no longer conditional on volunteering.',
              ],
              answer: 'Worth hiring: surplus ₹6,000 a month; voluntary finance fails by free-riding; a compulsory monthly fee solves it.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'On the standing market, each unit consumed gives outsiders an external benefit of ₹24 per unit — a vaccination programme, say. Find the efficient quantity and the deadweight loss of leaving the market alone.',
              solution: [
                'Marginal social benefit: $MSB = 100 + 24 - 2Q = 124 - 2Q$.',
                'Efficient quantity: set social benefit equal to supply, $124 - 2Q = 20 + 2Q$, so $104 = 4Q$ and $Q^{*} = 26$.',
                'The market alone stops at 20 units, so $26 - 20 = 6$ units are never produced.',
                'At $Q = 20$ the gap between social benefit and supply is $124 - 40 - 60 = 24$, and it closes linearly to zero at 26.',
                'Deadweight loss: $\\frac{1}{2} \\times 6 \\times 24 = 72$.',
              ],
              answer: 'Efficient quantity 26 units; deadweight loss ₹72.',
            },
            {
              q: 'Village grazing land: with G goats, the season total grazing value is $40G - G^{2}$ thousand rupees, and each goat costs ₹10,000 to keep for the season. (a) How many goats graze under free access? (b) How many are efficient? (c) What happens to the surplus in each case?',
              solution: [
                'Average value per goat: $40 - G$; marginal value: $40 - 2G$; costs are ₹10,000, that is 10 thousand, per goat.',
                'Free access: goats enter while the average still covers the cost, $40 - G = 10$, so $G = 30$ goats.',
                'Check the surplus: total value $40 \\times 30 - 30^{2} = 300$ thousand; costs $30 \\times 10 = 300$ thousand; surplus zero — the tragedy again.',
                'Efficient entry: set marginal value equal to cost, $40 - 2G = 10$, so $G = 15$ goats.',
                'Surplus at 15: total value $600 - 225 = 375$ thousand; costs $150$ thousand; surplus ₹225 thousand, that is ₹2,25,000.',
                'Hence free access dissipates ₹2,25,000 of grazing surplus.',
              ],
              answer: 'Free access: 30 goats, zero surplus; efficient: 15 goats, surplus ₹2,25,000.',
            },
            {
              q: 'Exam-style. At rush hour every extra car on a city road slows every other car. Using the vocabulary of this lesson, identify the failure, explain why the number of rush-hour trips is too high, and name the signature symptom.',
              solution: [
                'The delay each driver imposes on all the others is a cost of the trip that lands on third parties — a negative externality.',
                'Equivalently, the road at rush hour is a common resource: road space is rival and access is non-excludable.',
                'Each driver compares the private benefit of the trip with its private cost in fuel and own time, ignoring the minutes added to everyone else — so trips expand past the level where the marginal trip is worth its full social cost.',
                'The signature symptom is over-use: gridlock, with the surplus ledger quietly losing the usual triangle.',
              ],
              answer: 'A negative externality on third-party drivers, with the road acting as a common resource; trips expand until private benefit equals private cost, past the efficient level; symptom: over-use and deadweight loss.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-the-remedy-register',
  number: '5.4',
  title: 'The Remedy Register',
  concepts: [
    'Pigouvian tax',
    'corrective subsidy',
    'internalising an externality',
    'Coase bargaining and transaction costs',
    'price versus quantity instruments',
    'compulsory finance of public goods',
    'quotas, licences and community management',
    'government failure',
  ],
  objectives: [
    'Compute the new quantity, the two prices and the revenue when a Pigouvian tax equal to a constant external cost is levied on a linear market',
    'Compute the outcome and the outlay of a corrective subsidy equal to a constant external benefit',
    'State the conditions under which Coase bargaining can internalise an externality, and explain why those conditions fail at city scale',
    'Compare price and quantity instruments fairly, using abatement-cost arithmetic',
    'Explain compulsory finance for public goods, the management of common resources, and the comparative principle of imperfect market versus imperfect remedy',
  ],
  prerequisites: ['fecon-the-failure-census', 'fecon-the-deadweight-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'The census of the previous lesson listed five ways a market can fall short of its best outcome: market power, externalities, public goods, common resources, and information asymmetry. A diagnosis invites a prescription, and this lesson is the prescription drawer — the remedy register. Each entry matches an instrument to a failure: a tax for a spillover cost, a subsidy for a spillover benefit, a bargain where the parties are few, a standard where the harm is measurable, public provision for a public good, a quota or a community rule for a commons.',
    },
    {
      kind: 'para',
      text: 'Two warnings frame everything that follows. First, instruments are matched to failures: a tax does nothing for a free-rider problem, and a quota cannot fix a lemon market — the wrong instrument spends money on the wrong disease. Second, every instrument has costs and failure modes of its own, so the lesson ends with the honesty of the register: the real choice is between an imperfect market and an imperfect remedy, never between a market and perfection.',
    },
    { kind: 'heading', text: 'Match the Remedy to the Failure' },
    {
      kind: 'para',
      text: 'The figure below lays the register out as a map, failure by failure. Notice the shape of the matching. Externalities fork into their cost side and their benefit side, because the sign of the spillover decides the instrument: a tax where the market does too much, a subsidy where it does too little. Public goods get public finance, and commons get limits — the two non-excludable problems need opposite-looking fixes because one is underprovided and the other over-used.',
    },
    {
      kind: 'figure',
      caption: 'The remedy register. Each failure from the census connects to the instruments that match it. The register is a menu, not a verdict: every instrument carries costs and failure modes of its own, so the final comparison is always imperfect market against imperfect remedy.',
      svg: '<svg viewBox="0 0 840 470" role="img" aria-label="Map connecting each market failure to its remedy instruments"><text x="136" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">THE FIVE FAILURES</text><text x="698" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">THE REGISTER OF REMEDIES</text><line x1="248" y1="62" x2="580" y2="62" stroke="#d97706" stroke-width="1.6"/><line x1="248" y1="146" x2="580" y2="134" stroke="#d97706" stroke-width="1.6"/><line x1="248" y1="146" x2="580" y2="206" stroke="#d97706" stroke-width="1.6"/><line x1="248" y1="230" x2="580" y2="278" stroke="#d97706" stroke-width="1.6"/><line x1="248" y1="314" x2="580" y2="350" stroke="#d97706" stroke-width="1.6"/><line x1="248" y1="398" x2="580" y2="422" stroke="#d97706" stroke-width="1.6"/><text x="414" y="128" font-size="10.5" fill="#64748b">cost side</text><text x="408" y="196" font-size="10.5" fill="#64748b">benefit side</text><rect x="24" y="34" width="224" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="38" y="56" font-size="12.5" font-weight="700" fill="#1e293b">Market power</text><text x="38" y="76" font-size="10.5" fill="#64748b">price above marginal cost</text><rect x="24" y="118" width="224" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="38" y="140" font-size="12.5" font-weight="700" fill="#1e293b">Externalities</text><text x="38" y="160" font-size="10.5" fill="#64748b">costs or benefits on third parties</text><rect x="24" y="202" width="224" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="38" y="224" font-size="12.5" font-weight="700" fill="#1e293b">Public goods</text><text x="38" y="244" font-size="10.5" fill="#64748b">non-rival, non-excludable</text><rect x="24" y="286" width="224" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="38" y="308" font-size="12.5" font-weight="700" fill="#1e293b">Common resources</text><text x="38" y="328" font-size="10.5" fill="#64748b">rival, non-excludable</text><rect x="24" y="370" width="224" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="38" y="392" font-size="12.5" font-weight="700" fill="#1e293b">Information asymmetry</text><text x="38" y="412" font-size="10.5" fill="#64748b">one side knows more</text><rect x="580" y="34" width="236" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="594" y="56" font-size="12" font-weight="700" fill="#334155">Competition law, price caps</text><text x="594" y="76" font-size="10.5" fill="#64748b">the arithmetic: Chapter 6</text><rect x="580" y="106" width="236" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="594" y="128" font-size="12" font-weight="700" fill="#334155">Pigouvian tax</text><text x="594" y="148" font-size="10.5" fill="#64748b">plus standards, bans, bargaining</text><rect x="580" y="178" width="236" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="594" y="200" font-size="12" font-weight="700" fill="#334155">Corrective subsidy</text><text x="594" y="220" font-size="10.5" fill="#64748b">or direct public provision</text><rect x="580" y="250" width="236" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="594" y="272" font-size="12" font-weight="700" fill="#334155">State provision, tax finance</text><text x="594" y="292" font-size="10.5" fill="#64748b">compulsory payment defeats free riders</text><rect x="580" y="322" width="236" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="594" y="344" font-size="12" font-weight="700" fill="#334155">Quotas, licences, community rules</text><text x="594" y="364" font-size="10.5" fill="#64748b">fisheries and groundwater registers</text><rect x="580" y="394" width="236" height="56" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="594" y="416" font-size="12" font-weight="700" fill="#334155">Disclosure, certification</text><text x="594" y="436" font-size="10.5" fill="#64748b">quality signals where facts are hidden</text></svg>',
    },
    {
      kind: 'para',
      text: 'Two entries of the map belong to later chapters and get one sentence each here. Market power is treated with competition law and price regulation, whose arithmetic Chapter 6 owns. Information asymmetry is treated with disclosure rules, quality standards and certification — warranties, mandatory disclosure, third-party audits — and the full treatment belongs to Microeconomics. The rest of this lesson works through the entries in turn, on the standing market where we can compute.',
    },
    { kind: 'heading', text: 'Price Instruments: The Pigouvian Tax' },
    {
      kind: 'para',
      text: 'Recall the census finding: the dyeing unit produces 20 units because it compares the price with its private cost, and the ₹12 of damage per unit never enters that comparison. The remedy is to make the comparison honest. Levy a tax of ₹12 per unit, and the unit faces the social cost whenever it decides to produce: the externality is said to be internalised. The tax does not command anyone to produce less; it changes the arithmetic, and the market shrinks itself to the efficient quantity.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Pigouvian tax',
      text: 'A per-unit tax is said to be Pigouvian if it is set equal to the marginal external cost of the activity taxed. Thus, $t = \\text{MEC}$.',
    },
    {
      kind: 'para',
      text: 'The definition fixes the rate and nothing else — the market does the rest, exactly as it did under the taxes of Lesson 5.2. For example, the price instrument takes these forms:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'an effluent charge of ₹12 per unit on the dyeing unit — the rate equals the measured external cost;',
        'a congestion fee for cars entering a city centre at rush hour, set at the delay cost each extra car imposes on everyone else;',
        'higher duties on tobacco, defended by the health costs that fall on people other than the smoker.',
      ],
    },
    {
      kind: 'para',
      text: 'The figure below shows the instrument at work on the standing market. The tax of ₹12 lifts the supply curve that buyers face until it sits exactly on the social cost curve — the gap of the census, closed by construction. Quantity falls from 20 to 17, the efficient level; buyers pay ₹66; sellers keep ₹54 of it; and the ₹12 between them is the tax, flowing to the treasury as revenue.',
    },
    {
      kind: 'figure',
      caption: 'The Pigouvian tax on the standing market. A tax of ₹12 per unit — exactly the external cost — lifts the supply curve buyers face onto the social cost curve. Quantity is pulled back from 20 to the efficient 17: buyers pay ₹66, sellers keep ₹54, and the vertical gap between the two is the tax. The light green triangle is the ₹18 of surplus recovered — the same triangle that appeared as a loss in the previous lesson.',
      svg: '<svg viewBox="0 0 620 400" role="img" aria-label="Pigouvian tax diagram: a tax equal to the external cost lifts private cost onto social cost and pulls quantity back to the efficient level"><line x1="60" y1="80" x2="60" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="60" y1="330" x2="500" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="298" y1="200.4" x2="298" y2="330" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="340" y1="186" x2="340" y2="330" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><polygon points="298,171.6 340,157.2 340,186" fill="#2563eb" fill-opacity="0.15" stroke="#2563eb" stroke-width="1.3"/><line x1="60" y1="90" x2="480" y2="234" stroke="#334155" stroke-width="2.2"/><line x1="60" y1="282" x2="480" y2="138" stroke="#2563eb" stroke-width="2.2"/><line x1="60" y1="252.8" x2="480" y2="109.2" stroke="#d97706" stroke-width="2.2"/><line x1="298" y1="171.6" x2="298" y2="200.4" stroke="#dc2626" stroke-width="2.6"/><circle cx="298" cy="171.6" r="4" fill="#7c3aed"/><circle cx="298" cy="200.4" r="4" fill="#2563eb"/><circle cx="340" cy="186" r="4.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/><text x="298" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">with the tax: 17 units</text><line x1="298" y1="102" x2="298" y2="146" stroke="#7c3aed" stroke-width="1.2"/><text x="290" y="190" text-anchor="end" font-size="10.5" fill="#dc2626">tax = ₹12</text><line x1="334" y1="330" x2="306" y2="330" stroke="#dc2626" stroke-width="2.6"/><polygon points="299,330 310,326 310,334" fill="#dc2626"/><text x="319" y="366" text-anchor="middle" font-size="10.5" fill="#dc2626">20 → 17</text><text x="54" y="334" text-anchor="end" font-size="10.5" fill="#1e293b">0</text><text x="298" y="348" text-anchor="middle" font-size="11" fill="#1e293b">17</text><text x="340" y="348" text-anchor="middle" font-size="11" fill="#1e293b">20</text><text x="53" y="94" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><text x="53" y="174" text-anchor="end" font-size="10.5" fill="#1e293b">₹66</text><text x="53" y="190" text-anchor="end" font-size="10.5" fill="#1e293b">₹60</text><text x="53" y="205" text-anchor="end" font-size="10.5" fill="#1e293b">₹54</text><text x="280" y="384" text-anchor="middle" font-size="11.5" fill="#1e293b">Quantity (units)</text><text x="24" y="205" text-anchor="middle" font-size="11.5" fill="#1e293b" transform="rotate(-90 24 205)">Price (₹ per unit)</text><text x="490" y="110" font-size="12" font-weight="700" fill="#d97706">Social cost</text><text x="490" y="124" font-size="10.5" fill="#64748b">= supply + ₹12 tax</text><text x="490" y="142" font-size="12" font-weight="700" fill="#2563eb">Private cost</text><text x="490" y="156" font-size="10.5" fill="#64748b">the untaxed supply</text><text x="490" y="230" font-size="12" font-weight="700" fill="#334155">Demand</text><text x="490" y="244" font-size="10.5" fill="#64748b">marginal benefit</text><circle cx="490" cy="258" r="3" fill="#7c3aed"/><text x="498" y="262" font-size="10.5" fill="#1e293b">buyers pay ₹66</text><circle cx="490" cy="276" r="3" fill="#2563eb"/><text x="498" y="280" font-size="10.5" fill="#1e293b">sellers keep ₹54</text><rect x="486" y="290" width="8" height="8" fill="#dc2626"/><text x="498" y="298" font-size="10.5" fill="#1e293b">tax = external cost</text><circle cx="490" cy="316" r="3.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/><text x="498" y="320" font-size="10.5" fill="#1e293b">no-tax: 20 units, ₹60</text></svg>',
    },
    {
      kind: 'derivation',
      title: 'Why a Tax Equal to the External Cost Hits the Efficient Quantity',
      statement: 'Show that a Pigouvian tax of ₹12 per unit moves the standing market from 20 units to the efficient quantity of the census.',
      steps: [
        {
          label: 'The tax lifts the supply buyers face',
          formula: 'P = 20 + 2Q + t',
          explanation: 'Sellers must recover their marginal cost plus the tax from buyers.',
        },
        {
          label: 'Set the tax equal to the external cost',
          formula: 't = 12',
          explanation: 'With this rate the supply buyers face is exactly the social cost curve.',
        },
        {
          label: 'Solve the new equilibrium',
          formula: '100 - 2Q = 32 + 2Q',
          explanation: 'Demand now meets the taxed supply.',
        },
        {
          label: 'Compare with the census',
          formula: '68 = 4Q \\Rightarrow Q = 17',
          explanation: 'This is where demand met the social cost curve — the efficient quantity from the previous lesson.',
        },
      ],
      result: 'A Pigouvian tax of ₹12 per unit moves the standing market from 20 units to the efficient $Q^{*} = 17$.',
    },
    {
      kind: 'equation',
      latex: '100 - 2Q = 20 + 2Q + 12 \\Rightarrow Q = 17',
      note: 'the ₹12 tax lifts the supply curve onto the social cost curve, and quantity falls to the efficient level.',
    },
    {
      kind: 'example',
      title: 'A ₹12 tax on the standing market: who pays, what moves, what is gained?',
      steps: [
        'Setup: demand $P = 100 - 2Q$, private supply $P = 20 + 2Q$, external cost ₹12 per unit; the uncorrected market clears at 20 units and ₹60.',
        'With the tax, sellers must receive $20 + 2Q + 12 = 32 + 2Q$, so the supply buyers face is exactly the social cost curve.',
        'New equilibrium: $100 - 2Q = 32 + 2Q$, so $Q = 17$ units.',
        'Buyers pay the demand price $100 - 2 \\times 17 = 66$; sellers keep $66 - 12 = 54$, which equals their supply price at 17 units.',
        'Revenue: $12 \\times 17 = 204$ — a transfer to the treasury, not a loss of surplus.',
        'Social surplus rises from $560$ to $578$: the tax recovers exactly the ₹18 triangle that the census measured.',
      ],
      answer: 'Q falls from 20 to 17; buyers pay ₹66, sellers keep ₹54; revenue ₹204; surplus rises ₹560 to ₹578.',
    },
    {
      kind: 'formula',
      name: 'Pigouvian tax rule',
      latex: 't = \\text{MEC}',
      note: 'set the per-unit tax equal to the marginal external cost, and the taxed supply curve coincides with the social cost curve.',
    },
    {
      kind: 'formula',
      name: 'Total external damage',
      latex: '\\text{Damage} = \\text{MEC} \\times Q',
      note: 'the damage bill at quantity Q when the external cost per unit is constant.',
    },
    {
      kind: 'para',
      text: 'One caution before moving on. The rate is the whole game: if the tax is smaller than ₹12 the market stays above 17 units and part of the triangle survives; if it is larger, the market falls below 17 and a fresh deadweight loss opens on the units that should have been traded — the mirror image of the Lesson 5.2 tax loss. And the honest difficulty is that nobody hands the regulator the value of MEC: putting a rupee figure on a river is measurement, not arithmetic, and the register returns to this problem at the end.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A tax too big is a tax too far',
      text: 'If the tax exceeds the external cost, the market falls short of the efficient quantity and a new deadweight triangle appears on the good units that no longer trade. The rate must track the harm, not the ambition of the regulator.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Internalise, do not abolish',
      text: 'A Pigouvian tax does not aim to stop the activity. The dyeing unit should still produce 17 units, because those units are worth more than they cost society. The aim is to put the missing rupee into the price so that the right amount happens — not zero.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Pigou',
      text: 'Arthur Cecil Pigou set out this programme in The Economics of Welfare (1920): measure the divergence between private and social cost, and close it with taxes and subsidies. Welfare economics — the ledger business of this chapter — grew out of that book.',
    },
    { kind: 'heading', text: 'Subsidies for External Benefits' },
    {
      kind: 'para',
      text: 'The benefit case runs the same logic with the sign flipped. When a vaccination programme spills ₹16 of benefit per dose onto people who did not take it, the market stops at 20 doses though 24 are efficient. The remedy is a per-unit subsidy of exactly ₹16: sellers receive the buyers price plus the subsidy, production is worthwhile while receipts cover marginal cost, and quantity expands to the efficient level. The definition mirrors the tax.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Corrective subsidy',
      text: 'A per-unit subsidy is said to be corrective if it is set equal to the marginal external benefit of the activity rewarded. Thus, $s = \\text{MEB}$.',
    },
    {
      kind: 'derivation',
      title: 'The Corrective Subsidy on the Standing Market',
      statement: 'With an assumed external benefit of ₹16 per unit on the standing market, compute the subsidised quantity, the two prices, and the budgetary outlay.',
      steps: [
        {
          label: 'Sellers receive the buyers price plus the subsidy',
          formula: 'P + s = 20 + 2Q',
          explanation: 'A subsidy works from the supply side: production is worthwhile while receipts cover marginal cost.',
        },
        {
          label: 'Set the subsidy equal to the external benefit',
          formula: 's = 16',
          explanation: 'With this rate the sellers decisions face the full social benefit.',
        },
        {
          label: 'Solve the new equilibrium',
          formula: '100 - 2Q + 16 = 20 + 2Q \\Rightarrow Q = 24',
          explanation: 'Quantity expands from 20 units to the efficient 24.',
        },
        {
          label: 'Read off the two prices',
          formula: 'P_{b} = 52, \\quad P_{s} = 68',
          explanation: 'Buyers pay 52; sellers receive 68, which is the supply price at 24 units.',
        },
        {
          label: 'Outlay and gain',
          formula: '16 \\times 24 = 384, \\quad \\Delta TS = 32',
          explanation: 'The outlay is a transfer from the exchequer; the surplus gain is the recovered triangle.',
        },
      ],
      result: 'A corrective subsidy of ₹16 per unit raises quantity from 20 to the efficient 24; buyers pay ₹52, sellers receive ₹68, and the outlay of ₹384 buys ₹32 of new surplus.',
    },
    {
      kind: 'formula',
      name: 'Corrective subsidy rule',
      latex: 's = \\text{MEB}',
      note: 'set the per-unit subsidy equal to the marginal external benefit, and quantity expands to the efficient level.',
    },
    {
      kind: 'para',
      text: 'Notice the honest arithmetic in the last step: the exchequer spends ₹384 to create ₹32 of surplus. The outlay is mostly a transfer — ₹384 moves from taxpayers to buyers and sellers, and only the ₹32 triangle is new wealth. But transfers are not free to organise: taxes that raise ₹384 carry collection costs and deadweight losses of their own, as Lesson 5.2 established. Subsidies also attract applications from activities whose external benefits are... creative. The register keeps receipts.',
    },
    { kind: 'heading', text: 'Coase: Can the Parties Bargain It Out?' },
    {
      kind: 'para',
      text: 'Before reaching for the state, notice that the affected parties can sometimes settle the matter themselves. The insight of Ronald Coase, stated honestly and in words: when the affected parties are few, when property rights over the disputed use are clear, and when negotiating is cheap, bargaining between the parties can internalise the externality — with no tax, no standard, and no inspector anywhere in sight.',
    },
    {
      kind: 'example',
      title: 'A factory and a clinic: does it matter who owns the air?',
      steps: [
        'Setup: smoke from a generator damages a neighbouring clinic by ₹40,000 a season; a scrubber would cost ₹25,000 a season to run. Take both numbers as assumed.',
        'The cheapest arrangement is the scrubber: ₹25,000 is less than the ₹40,000 damage.',
        'Regime 1 — the clinic owns clean air: the factory must stop the damage or pay for it. Installing the scrubber at ₹25,000 is cheaper than ₹40,000, so the factory installs it.',
        'Regime 2 — the factory owns the right to emit: the clinic can offer to fund the scrubber. Any payment between ₹25,000 and ₹40,000 leaves both sides better off — say ₹30,000.',
        'So the scrubber runs under either assignment of rights; the rights decide who pays, not whether the efficient outcome happens.',
        'Hence bargaining internalises the externality when two parties, clear rights and cheap negotiation are all in place.',
      ],
      answer: 'The scrubber runs under either rights assignment; only the payer changes.',
    },
    {
      kind: 'para',
      text: 'Why does this charming mechanism not solve city air pollution? Because the conditions fail, one by one. The parties are not few but many — lakhs of sources and millions of victims. Negotiating, drafting and enforcing agreements at that scale costs real money: these are transaction costs. The victims also face a free-rider problem inside their own side of the bargain — each prefers that others spend the effort — and any one of thousands of victims or sources can hold the deal hostage. Bargaining works in the small, between a factory and a clinic; at the scale of a city, instruments that work through prices or uniform rules take over.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Coase',
      text: 'Ronald Coase, in The Problem of Social Cost (1960), noticed that the harm is reciprocal: silencing the factory harms the factory. The question is not who is guilty but which arrangement is cheapest overall — and when the parties are few, they can often find it themselves.',
    },
    { kind: 'heading', text: 'Quantity Instruments: Standards and Bans' },
    {
      kind: 'para',
      text: 'The tax prices the harm and lets quantities adjust. The alternative is to set the quantity directly. An emission standard is a legal ceiling on the pollution a source may release; a fuel-quality rule caps the sulphur a fuel may carry; a ban removes an activity from the law altogether, like the single-use plastic rules. The virtues are practical: a standard is simple, monitorable and enforceable — an inspector reads a gauge, a court understands a line that was crossed — and the quantity of harm is guaranteed rather than hoped for.',
    },
    {
      kind: 'para',
      text: 'The weakness is that a uniform standard is blind to differences in abatement cost. One plant can clean cheaply, its neighbour only expensively; forcing both to cut the same amount spends money where it buys the least. The tax, by contrast, lets each source choose: the cheap cleaner cuts a lot because abatement is cheaper than the tax, the expensive cleaner pays instead. The worked comparison below shows the size of the waste.',
    },
    {
      kind: 'example',
      title: 'Two plants, one target: uniform standard versus tax',
      steps: [
        'Setup: plant A can abate up to 6 tonnes at ₹1,000 per tonne; plant B can abate its first 4 tonnes at ₹4,000 each and further tonnes at ₹7,000 each. The regulator wants 10 tonnes abated in total. Take all figures as assumed.',
        'Uniform standard — 5 tonnes each: plant A pays $5 \\times 1{,}000 = 5{,}000$; plant B pays $4{,}000 \\times 4 + 7{,}000 \\times 1 = 23{,}000$. Total cost $28{,}000$.',
        'Tax at ₹4,500 per tonne emitted: plant A abates all 6 tonnes, since ₹1,000 is cheaper than ₹4,500 for every tonne.',
        'Plant B abates its first 4 tonnes (₹4,000 each beats ₹4,500) and stops, since its fifth tonne would cost ₹7,000, more than the tax.',
        'Check the total: $6 + 4 = 10$ tonnes, the target, at a cost of $6{,}000 + 16{,}000 = 22{,}000$.',
        'Hence the price instrument hits the same target for ₹6,000 less: the cheap cleaner cleans more, the expensive cleaner pays instead.',
      ],
      answer: 'Standard: ₹28,000; tax: ₹22,000 for the same 10 tonnes — a saving of ₹6,000.',
    },
    {
      kind: 'para',
      text: 'The fair case for the price instrument, then: it reaches any target at the least total abatement cost, because sources sort themselves — cheap abaters clean, expensive abaters pay — and it raises revenue as a by-product. Its costs: the harm must be measured in rupees before the rate can be set, the final quantity is discovered only after firms respond, and pricing harm makes it legal at a fee, which many citizens read as unfair.',
    },
    {
      kind: 'para',
      text: 'The fair case for the quantity instrument: the amount of harm is written into the law and guaranteed, monitoring is concrete — a gauge, a fuel sample, a licence check — and no rupee valuation of a river or a lung is required. Its costs: uniform targets waste money whenever abatement costs differ, and enforcement must be uniform too, or the honest firm funds the evasions of the dishonest one. Tradable permits — a cap on the total with permits traded among sources — splice the two instruments together, and their design belongs to later books.',
    },
    { kind: 'heading', text: 'Public Goods: Compulsory Finance' },
    {
      kind: 'para',
      text: 'The streetlight of the census was worth ₹50,000 to its lane and could not be financed by a voluntary fund, because no household can be excluded from the light. The remedy follows the logic of the failure: since exclusion is impossible, make payment voluntary-proof instead. The state provides the good — street lighting, national defence, law and order, public mosquito control, flood warning — and finances it through compulsory taxes. Payment is no longer conditional on volunteering, so the free-rider strategy of letting others pay stops working; that is precisely the point.',
    },
    {
      kind: 'para',
      text: 'The trade deserves honesty. Taxes carry the deadweight triangles and collection costs that Lesson 5.2 measured, so compulsory finance buys the defeat of the free rider at a real price — the register accepts that price because the alternative, no army and no streetlights at all, is worse. And public provision is not automatically efficient provision: a department can supply the wrong quantity or quality, and a voter cannot switch suppliers the way a customer can. Direct state provision also serves large positive externalities such as primary vaccination drives, where subsidies alone are too slow.',
    },
    { kind: 'heading', text: 'Managing the Commons: Quotas, Licences, Communities' },
    {
      kind: 'para',
      text: 'The fishery of the census attracted 20 boats where 10 were efficient, because entry was free and the pond belonged to no one. The management instruments put a boundary around the boundary-less. A quota caps the total catch or the fleet; a licence limits who may enter at all; closed seasons and mesh-size rules protect the breeding stock. Groundwater is managed with the same register: extraction permits, metering of borewells, and rules that require recharge — the water equivalent of a quota, kept in a register of wells rather than boats.',
    },
    {
      kind: 'para',
      text: 'The state is not the only keeper of the register. Villages have long managed ponds, grazing land and irrigation water through community management: the users themselves write the rules — who may fish, when, with what mesh — monitor each other, and sanction cheaters with fines and social pressure. This works when boundaries are clear and monitoring is cheap, which is again the small-numbers condition of Coase, this time on the collective side. The catch records of a fisher committee and the water registers of a village council are the commons version of an inspector with a gauge.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Ostrom',
      text: 'Elinor Ostrom, who received the Nobel Memorial Prize in Economic Sciences in 2009, studied fisheries, irrigation systems and forests governed by their own users. Between privatisation and state ownership she found a third, working way: communities writing and enforcing their own rules.',
    },
    {
      kind: 'para',
      text: 'A quota without monitoring is paper, and a licence regime that issues more licences than the resource can carry is a tragedy with receipts. This is the doorway into the last section: every remedy presumes an enforcement machine, and the machine itself can fail.',
    },
    { kind: 'heading', text: 'The Honesty of the Register' },
    {
      kind: 'para',
      text: 'Every remedy has failure modes of its own, and they come in three familiar kinds. Enforcement: a standard unmonitored is paper, an unpriced tax is a suggestion, a quota without patrols is a rumour. Information: the Pigouvian tax needs the rupee value of harm, the subsidy needs the rupee value of benefit, and both are measurements that honest experts dispute. Capture: licences, quotas and standards acquire value, and the regulated parties spend real money to bend them — a quota can become a prize to lobby for, a standard a wall around incumbents. Government failure is as real as market failure, and the register keeps a column for it.',
    },
    {
      kind: 'table',
      caption: 'The remedy register: how each instrument works, and what it costs.',
      head: ['Instrument', 'How it works', 'Chief strength', 'Chief weakness'],
      rows: [
        ['Pigouvian tax', 'a per-unit charge equal to the external cost makes sellers face the social cost', 'reaches the efficient quantity; abatement happens where cheapest', 'requires the harm to be measured in rupees'],
        ['Corrective subsidy', 'a per-unit payment equal to the external benefit rewards spillovers', 'expands output toward the efficient quantity', 'must be financed by taxes; invites over-claiming of benefits'],
        ['Coase bargaining', 'the few affected parties negotiate a deal that internalises the harm', 'no state machinery; the deal is self-enforcing while both gain', 'collapses when parties are many and transaction costs are high'],
        ['Standard or ban', 'a legal ceiling on harm per source', 'simple to monitor; certain about the quantity of harm', 'blind to differences in abatement cost'],
        ['State provision with taxes', 'the state supplies the good and finances it compulsorily', 'defeats the free rider; solves scale', 'taxes have their own deadweight and collection costs'],
        ['Quota or licence', 'a legal cap on total use; entry by permit only', 'directly protects the resource', 'needs monitoring; permits can be captured or hoarded'],
        ['Community management', 'users write and enforce the rules themselves', 'local knowledge and cheap peer monitoring', 'works best with clear boundaries and small numbers'],
      ],
    },
    {
      kind: 'para',
      text: 'Because both columns can fail, the choice of instrument is comparative, never absolute. The question is never whether a remedy is perfect; it is whether this imperfect remedy, with its enforcement bill, its measurement burden and its capture risk, beats this imperfect market with its deadweight triangle, its free riders or its empty pond. Choose the instrument whose total bill — the failure it leaves behind plus the costs it adds — is smallest. That is the register entire, and it is the habit of mind this chapter has been building: audit the market, audit the remedy, compare the ledgers.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Imperfect market versus imperfect remedy',
      text: 'The register never asks whether a remedy is perfect; it asks whether the remedy, with its own costs and failure modes, beats the market with its failure. The comparison is between two ledgers, not between a ledger and a dream.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style tip',
      text: 'Instrument comparisons are a favourite long-answer pattern. The safe structure: define both instruments, give one genuine strength and one genuine weakness of each, then conclude comparatively — which one wins depends on the relative size of the measurement problem and the enforcement problem, not on a universal ranking.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Pigouvian tax', def: 'a per-unit tax set equal to the marginal external cost, so that the taxed supply curve coincides with the social cost curve' },
        { term: 'corrective subsidy', def: 'a per-unit subsidy set equal to the marginal external benefit, so that quantity expands to the efficient level' },
        { term: 'internalise an externality', def: 'to make the decision-maker face the full social cost or benefit of the decision, through a tax, a subsidy, or a bargain' },
        { term: 'transaction costs', def: 'the costs of finding a counterparty, negotiating, drafting and enforcing an agreement' },
        { term: 'Coase bargaining', def: 'the internalisation of an externality by direct negotiation between few affected parties when rights are clear and transaction costs are low' },
        { term: 'price instrument', def: 'a policy that sets the price of the harmful activity — a tax or a fee — and lets each source choose its quantity' },
        { term: 'quantity instrument', def: 'a policy that sets the permitted quantity directly — a standard, a quota, or a ban' },
        { term: 'emission standard', def: 'a legal ceiling on the pollution a source may release, monitorable by inspection' },
        { term: 'compulsory finance', def: 'financing a public good through taxes rather than voluntary payments, so that payment is not conditional on volunteering' },
        { term: 'quota', def: 'a legal cap on the total use of a resource in a period' },
        { term: 'licence', def: 'a permit that limits who may use a resource or enter a market' },
        { term: 'community management', def: 'rules made, monitored and enforced by the users of a resource themselves' },
        { term: 'capture', def: 'the drift of a regulatory instrument toward serving the interests of the regulated rather than the public' },
        { term: 'government failure', def: 'a failure of the remedy — through poor information, weak enforcement, or capture — that leaves society worse off than a better-chosen policy would' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A Pigouvian tax should be set equal to —',
          options: [
            'the marginal external cost per unit',
            'the total external cost of all units produced',
            'the competitive equilibrium price',
            'the average cost of production',
          ],
          answer: 0,
          explain: 'Only a per-unit rate equal to the harm at the margin puts the taxed supply curve exactly on the social cost curve. Option (b) confuses a total with a rate: charging the whole damage on every unit would over-correct massively. Option (c) ties the tax to the wrong object — the harm, not the price, sets the rate. Option (d) is a cost concept from the supply side, unrelated to the spillover.',
        },
        {
          q: 'On the standing market with an external cost of ₹12 per unit, a Pigouvian tax of ₹12 is levied. After the tax —',
          options: [
            'buyers pay ₹66 and sellers keep ₹54',
            'buyers pay ₹60 and sellers keep ₹48',
            'buyers pay ₹72 and sellers keep ₹60',
            'buyers pay ₹66 and sellers keep ₹66',
          ],
          answer: 0,
          explain: 'The taxed supply is $32 + 2Q$; setting $100 - 2Q = 32 + 2Q$ gives 17 units, so buyers pay $100 - 34 = 66$ and sellers keep $66 - 12 = 54$, which is the supply price at 17 units. Option (b) freezes the price, which cannot happen when the supply buyers face is costlier. Option (c) adds the whole tax to the old price; the price rises by only ₹6 because quantity falls. Option (d) forgets the wedge.',
        },
        {
          q: 'Coase bargaining is most likely to internalise an externality when —',
          options: [
            'the parties are few, property rights are clear, and transaction costs are low',
            'the harm spreads across a whole city of millions',
            'no one holds a legal right over the resource in question',
            'the good is non-rival',
          ],
          answer: 0,
          explain: 'With few parties and clear rights, a deal both prefer to the status quo can be struck, as the clinic and factory example showed. Option (b) is the failure case: lakhs of victims cannot negotiate as one, and free-riding among victims kills the bargain. Option (c) removes the very thing there is to bargain over. Option (d) concerns the rivalry test, not bargaining.',
        },
        {
          q: 'Compared with a Pigouvian tax, a uniform emission standard —',
          options: [
            'reaches the target at the lowest total abatement cost',
            'makes the quantity of harm certain but ignores differences in abatement costs',
            'needs no enforcement once it is announced',
            'requires the harm to be measured in rupees before it is set',
          ],
          answer: 1,
          explain: 'A standard is monitorable and guarantees the cut — its genuine strength — but every firm must cut the same amount whether cleaning is cheap or dear for it. Option (a) describes the tax, whose strength is precisely that abatement happens wherever it is cheapest. Option (c) is false: an unenforced standard is paper. Option (d) is the burden of the price instrument, not of the standard.',
        },
        {
          q: 'Public goods are usually financed by compulsory taxes rather than voluntary donations because —',
          options: [
            'voluntary payments invite free-riding, so the good would be underprovided',
            'voluntary donations are illegal',
            'taxes make the good rival in consumption',
            'public goods are cheap to produce',
          ],
          answer: 0,
          explain: 'Once the good exists no one can be excluded from it, so each citizen prefers that others pay — voluntary finance underprovides, as the streetlight showed. Option (b) is false; donations are simply unreliable. Option (c) confuses finance with the nature of the good: taxes do not create rivalry. Option (d) is irrelevant — armies and streetlights are far from cheap.',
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
              q: 'On the standing market, each unit imposes an external cost of ₹20 per unit (the case from the previous lesson, where the efficient quantity is 15). Compute the Pigouvian tax equilibrium: the quantity, the buyers price, the sellers net price, and the tax revenue. Verify that the quantity is the efficient one.',
              solution: [
                'Tax: set it equal to the external cost, $t = 20$.',
                'Supply buyers face: $P = 20 + 2Q + 20 = 40 + 2Q$.',
                'Equilibrium: $100 - 2Q = 40 + 2Q$, so $60 = 4Q$ and $Q = 15$ — the efficient quantity.',
                'Buyers pay $100 - 2 \\times 15 = 70$; sellers keep $70 - 20 = 50$, the supply price at 15 units.',
                'Revenue: $20 \\times 15 = 300$.',
              ],
              answer: 'Q = 15 (efficient); buyers pay ₹70, sellers keep ₹50; revenue ₹300.',
              figures: [
                {
                  caption: 'The ₹20 tax lifts supply onto the social cost curve; quantity falls from 20 to the efficient 15, buyers pay ₹70 and sellers keep ₹50.',
                  svg: '<svg viewBox="0 0 400 300" role="img" aria-label="Mini diagram of a twenty-rupee Pigouvian tax on the standing market"><line x1="50" y1="30" x2="50" y2="260" stroke="#1e293b" stroke-width="1.4"/><line x1="50" y1="260" x2="370" y2="260" stroke="#1e293b" stroke-width="1.4"/><line x1="230" y1="106" x2="230" y2="260" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="290" y1="128" x2="290" y2="260" stroke="#64748b" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="50" y1="40" x2="350" y2="150" stroke="#334155" stroke-width="2"/><line x1="50" y1="216" x2="350" y2="106" stroke="#2563eb" stroke-width="2"/><line x1="50" y1="172" x2="350" y2="62" stroke="#d97706" stroke-width="2"/><line x1="230" y1="106" x2="230" y2="170" stroke="#dc2626" stroke-width="2.2"/><text x="222" y="142" text-anchor="end" font-size="10.5" fill="#dc2626">t = 20</text><circle cx="230" cy="106" r="3.5" fill="#7c3aed"/><circle cx="230" cy="170" r="3.5" fill="#2563eb"/><circle cx="290" cy="128" r="3.5" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/><text x="230" y="278" text-anchor="middle" font-size="10.5" fill="#1e293b">15</text><text x="290" y="278" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="356" y="66" font-size="11" font-weight="700" fill="#d97706">SC</text><text x="356" y="110" font-size="11" font-weight="700" fill="#2563eb">PC</text><text x="356" y="154" font-size="11" font-weight="700" fill="#334155">D</text><text x="28" y="40" font-size="11" fill="#1e293b">₹</text><text x="362" y="266" font-size="11" fill="#1e293b">Q</text></svg>',
                },
              ],
            },
            {
              q: 'Each unit consumed gives outsiders an external benefit of ₹24 per unit (the previous lesson case, with efficient quantity 26). Compute the corrective-subsidy equilibrium: the quantity, the buyers price, the sellers receipts, and the budgetary outlay.',
              solution: [
                'Subsidy: $s = 24$; sellers receive the buyers price plus 24.',
                'Equilibrium: $100 - 2Q + 24 = 20 + 2Q$, so $104 = 4Q$ and $Q = 26$.',
                'Buyers pay $100 - 2 \\times 26 = 48$; sellers receive $48 + 24 = 72$, which is the supply price at 26 units.',
                'Outlay: $24 \\times 26 = 624$.',
              ],
              answer: 'Q = 26; buyers pay ₹48, sellers receive ₹72; outlay ₹624.',
            },
            {
              q: 'A lake town must cut the used-oil dumping of its restaurants. Two instruments are proposed: (i) a per-litre fee on dumped oil, (ii) a rule that every restaurant installs the same filter. State one strength and one weakness of each, and say which you would support if restaurants differ greatly in how cheaply they can process oil.',
              solution: [
                'Fee — a price instrument: strength, each restaurant cuts where cutting is cheapest, so the town reaches its target at least cost; weakness, the fee must be set by measuring the harm in rupees, and a mistaken fee delivers the wrong quantity.',
                'Filter rule — a quantity instrument: strength, the outcome is visible and monitorable, an inspector can check a filter; weakness, it ignores differences in processing costs, forcing expensive restaurants to spend where cheap ones would have done more.',
                'With big cost differences, support the fee: the saving from letting the cheap processors do more outweighs the measurement burden.',
              ],
              answer: 'Fee: least cost but needs rupee measurement; filter rule: monitorable but cost-blind; with big cost differences, the fee.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Two brick kilns must abate 8 tonnes of particulates in total. Kiln C can abate up to 6 tonnes at ₹2,000 per tonne; kiln D can abate up to 6 tonnes, its first 2 tonnes at ₹5,000 each and further tonnes at ₹8,000 each. Compare the cost of a uniform standard (4 tonnes each) with a tax of ₹5,500 per tonne emitted.',
              solution: [
                'Uniform standard: C pays $4 \\times 2{,}000 = 8{,}000$; D pays $2 \\times 5{,}000 + 2 \\times 8{,}000 = 26{,}000$; total $34{,}000$.',
                'Tax ₹5,500: C abates all 6 tonnes, since ₹2,000 beats paying ₹5,500 on every tonne, costing $12{,}000$.',
                'D abates 2 tonnes (₹5,000 each beats ₹5,500) and stops, since its third tonne would cost ₹8,000, more than the tax.',
                'Check the total: $6 + 2 = 8$ tonnes, the target.',
                'Cost under the tax: $12{,}000 + 10{,}000 = 22{,}000$ — a saving of ₹12,000 over the uniform standard.',
              ],
              answer: 'Standard ₹34,000; tax ₹22,000 for the same 8 tonnes; saving ₹12,000.',
            },
            {
              q: 'A generator rattles a neighbouring hostel and costs it ₹90,000 a year in lost bookings; soundproofing costs ₹60,000 a year. Examine both legal regimes — the hostel owns the silence, or the generator owns the noise — and show what happens under each if bargaining is possible. What changes if the hostel is one of 40 identically damaged hotels?',
              solution: [
                'Efficiency: soundproofing at ₹60,000 is cheaper than the ₹90,000 damage, so a quiet generator is the efficient outcome.',
                'Regime 1, hostel owns silence: the generator must stop the harm or pay; soundproofing at ₹60,000 is its cheapest option, so it soundproofs.',
                'Regime 2, generator owns noise: the hostel can offer to pay for soundproofing; any payment between ₹60,000 and ₹90,000 — say ₹75,000 — benefits both, so the generator soundproofs.',
                'With 40 hotels: negotiating with all of them, splitting the payment and preventing holdouts cost more than the ₹30,000 surplus on the table — transaction costs swamp the deal, and bargaining likely fails.',
                'Hence Coase bargaining works at small numbers with clear rights; city-scale harm needs taxes or standards instead.',
              ],
              answer: 'Soundproofing happens under either rights assignment when bargaining is cheap; with 40 hotels, transaction costs block the deal.',
            },
            {
              q: 'Exam-style. A regulator proposes a Pigouvian tax of ₹20 per unit for a market in which the true external cost is ₹8 per unit; take the standing market curves. Compute the efficient quantity, the quantity the tax actually delivers, and the deadweight loss the wrong tax creates. What rule has been violated?',
              solution: [
                'True efficiency: set demand equal to social cost, $100 - 2Q = 20 + 8 + 2Q$, so $72 = 4Q$ and $Q^{*} = 18$.',
                'The tax: supply buyers face becomes $20 + 2Q + 20 = 40 + 2Q$, so $100 - 2Q = 40 + 2Q$ and $Q = 15$.',
                'The over-correction kills the trades from 15 to 18, which are genuinely worth making: their cost is below their value to buyers.',
                'The lost surplus is the trapezium between demand and private cost: at 15 units the gap is $70 - 50 = 20$; at 18 units it is $64 - 56 = 8$; so the loss is $\\frac{1}{2} \\times 3 \\times (20 + 8) = 42$.',
                'Hence a tax above the external cost does not correct the failure — it swaps it for a fresh one, and the rule $t = \\text{MEC}$ stands violated.',
              ],
              answer: 'Efficient 18 units; the tax delivers 15; the wrong tax destroys ₹42; the violated rule is t equals the marginal external cost.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson5: Lesson = {
  id: 'fecon-interdependence-and-the-gains',
  number: '5.5',
  title: 'Interdependence and the Gains',
  concepts: [
    'voluntary exchange',
    'gains from trade',
    'consumer and producer surplus as a ledger of gains',
    'specialization and division of labour',
    'comparative advantage (preview)',
    'price signals and market coordination',
    'interdependence',
    'transmission of shocks'
  ],
  objectives: [
    'Show why every completed voluntary trade leaves both parties better off by their own reckoning, and read consumer and producer surplus as the ledger of those gains',
    'Compute the change in total surplus when a small market opens to trade, and explain why the gains are real but unevenly shared',
    'Tell the cook-and-farmer parable in words and explain, without arithmetic, why specialization multiplies the gains from trade',
    'Trace how a fuel-price shock travels through a chain of trades and shrinks a town\'s surplus ledger'
  ],
  prerequisites: ['fecon-the-surplus-ledger', 'fecon-the-circular-flow'],
  blocks: [
    { kind: 'para', text: 'Your breakfast this morning was a quiet miracle of cooperation. The bread on your table was grown by a farmer you will never meet, milled by a second stranger, baked by a third and stocked by a fourth. The electricity in the wires arrived from a generator hundreds of kilometres away; the phone in your pocket works because a company keeps towers standing all night. Not one of these people set out to serve you. Each of them traded with you, or with someone who traded with you — and this lesson is about why those trades happened at all, what they created, and what they honestly cost.' },
    { kind: 'heading', text: 'No One Is Self-Sufficient' },
    { kind: 'para', text: 'Run the chain backwards from the loaf. Wheat grew on a farm; a miller bought it and ground it into flour; a baker bought the flour and turned it into loaves; a shopkeeper bought the loaves and put them on a shelf; you bought one. Each arrow in that sentence is an exchange — a good moving one way, money moving back. Ask of every arrow the same question: why did the other side agree? Nobody commanded the miller to buy wheat or the shop to stock bread. Each trade happened because both sides expected to come out ahead by their own reckoning — otherwise it would not have happened at all.' },
    { kind: 'para', text: 'The same is true of the less edible parts of your morning. The power company sells you kilowatt-hours because your monthly payment exceeds the cost of generating and delivering them; you pay because a lit room and a charged phone are worth more to you than the money. The phone network, the water utility, the newspaper — every one is a standing chain of trades, renewed each day because it still pays both sides. Self-sufficiency, by contrast, is nearly extinct: a person who tried to grow, grind, bake, generate and broadcast alone would eat poorly and own almost nothing. The circular-flow picture you met early in this book was not decoration; it was a census of how much you depend on other people\'s work.' },
    { kind: 'para', text: 'The figure below follows one loaf through its four exchanges. The numbers are assumed for illustration, but they obey the logic exactly: at every link the seller receives more than the good cost them, and at the end you pay less than the loaf is worth to you.' },
    {
      kind: 'figure',
      caption: 'The breakfast chain. Goods flow to the right along the top arrows; money flows back along the bottom. At every link the price exceeds the seller\'s cost, and each seller keeps that margin — the farmer ₹2, the miller ₹3, the baker ₹4, the shop ₹4 — while you keep ₹15 of value over price. One ₹30 loaf creates ₹28 of gains. All values assumed for illustration.',
      svg: '<svg viewBox="0 0 940 340" width="100%" role="img" aria-label="A chain of four voluntary trades from farm to breakfast table, each link labelled with the good, the price and each side\'s gain"><g font-family="system-ui, sans-serif"><rect x="40" y="118" width="140" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="110" y="143" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">FARMER</text><text x="110" y="161" text-anchor="middle" font-size="10.8" fill="#64748b">grows the wheat</text><rect x="220" y="118" width="140" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="290" y="143" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">MILLER</text><text x="290" y="161" text-anchor="middle" font-size="10.8" fill="#64748b">grinds the flour</text><rect x="400" y="118" width="140" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="470" y="143" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">BAKER</text><text x="470" y="161" text-anchor="middle" font-size="10.8" fill="#64748b">bakes the loaves</text><rect x="580" y="118" width="140" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="650" y="143" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">SHOP</text><text x="650" y="161" text-anchor="middle" font-size="10.8" fill="#64748b">stocks the shelf</text><rect x="760" y="118" width="140" height="56" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="830" y="143" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">YOU</text><text x="830" y="161" text-anchor="middle" font-size="10.8" fill="#64748b">breakfast table</text><text x="200" y="92" text-anchor="middle" font-size="11" fill="#334155">wheat</text><line x1="184" y1="106" x2="212" y2="106" stroke="#2563eb" stroke-width="2"/><polygon points="212,102 220,106 212,110" fill="#2563eb"/><text x="380" y="92" text-anchor="middle" font-size="11" fill="#334155">flour</text><line x1="364" y1="106" x2="392" y2="106" stroke="#2563eb" stroke-width="2"/><polygon points="392,102 400,106 392,110" fill="#2563eb"/><text x="560" y="92" text-anchor="middle" font-size="11" fill="#334155">loaves</text><line x1="544" y1="106" x2="572" y2="106" stroke="#2563eb" stroke-width="2"/><polygon points="572,102 580,106 572,110" fill="#2563eb"/><text x="740" y="92" text-anchor="middle" font-size="11" fill="#334155">the loaf</text><line x1="724" y1="106" x2="752" y2="106" stroke="#2563eb" stroke-width="2"/><polygon points="752,102 760,106 752,110" fill="#2563eb"/><line x1="216" y1="196" x2="188" y2="196" stroke="#d97706" stroke-width="2"/><polygon points="188,192 180,196 188,200" fill="#d97706"/><text x="200" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">₹10</text><line x1="396" y1="196" x2="368" y2="196" stroke="#d97706" stroke-width="2"/><polygon points="368,192 360,196 368,200" fill="#d97706"/><text x="380" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">₹15</text><line x1="576" y1="196" x2="548" y2="196" stroke="#d97706" stroke-width="2"/><polygon points="548,192 540,196 548,200" fill="#d97706"/><text x="560" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">₹24</text><line x1="756" y1="196" x2="728" y2="196" stroke="#d97706" stroke-width="2"/><polygon points="728,192 720,196 728,200" fill="#d97706"/><text x="740" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">₹30</text><text x="200" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">farmer +₹2</text><text x="380" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">miller +₹3</text><text x="560" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">baker +₹4</text><text x="740" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">shop +₹4</text><text x="830" y="244" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">you +₹15</text><rect x="40" y="266" width="860" height="58" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="470" y="290" text-anchor="middle" font-size="12" fill="#1e293b">Total gains created: ₹2 + ₹3 + ₹4 + ₹4 + ₹15 = ₹28 — the loaf is worth ₹45 to you, and its real costs were ₹17.</text><text x="470" y="312" text-anchor="middle" font-size="10.8" fill="#64748b">Every link is voluntary: no one trades unless they expect to gain by their own reckoning.</text></g></svg>'
    },
    { kind: 'para', text: 'Add the gains along the chain: ₹2 for the farmer, ₹3 for the miller, ₹4 for the baker, ₹4 for the shop and ₹15 for you — a total of ₹28 created by one ₹30 loaf. Notice the double check. The loaf is worth ₹45 to you, and its real resource costs — seed and soil, grinding, baking, shelving — come to ₹17; and ₹45 minus ₹17 is exactly ₹28. The whole chain\'s gains equal the final value created minus the real costs incurred, and the prices along the way merely divide that gain among the participants.' },
    {
      kind: 'terms',
      items: [
        { term: 'Voluntary exchange', def: 'a trade entered by mutual consent, with each party free to refuse; it is completed only when both sides expect to gain by their own reckoning.' },
        { term: 'Gains from trade', def: 'the increase in welfare created when goods or tasks move to those who value them most or perform them best; for one trade, the buyer\'s value minus the seller\'s cost.' },
        { term: 'Autarky', def: 'self-sufficiency — a person or market that does not trade with outsiders; the starting point against which the gains from trade are measured.' },
        { term: 'Consumer surplus (recall)', def: 'the sum over buyers of value minus price — from Lesson 5.1, the demand side of the surplus ledger.' },
        { term: 'Producer surplus (recall)', def: 'the sum over sellers of price minus cost — from Lesson 5.1, the supply side of the surplus ledger.' }
      ]
    },
    { kind: 'heading', text: 'Voluntary Exchange Creates the Gains' },
    { kind: 'para', text: 'Here is the claim this lesson stands on: **every completed voluntary trade made both parties better off by their own reckoning**. Not better off by an expert\'s standard, not fairly, not equally — better off as each party themselves judged it at the moment of trading. The evidence is the trade itself. A shop that valued a loaf above ₹30 would have kept it off the shelf or raised the price; a buyer who valued it below ₹30 would have walked past. A completed sale is a small public certificate that both reckonings cleared.' },
    { kind: 'para', text: 'Write the two reckonings down. The buyer trades only if the good\'s value to them is at least the price; the seller trades only if the price is at least their cost of providing it. A completed trade therefore certifies a chain: value at least price at least cost. The room between value and cost is the gain the trade creates, and the price simply decides which side of the shop counter that gain sits on.' },
    { kind: 'callout', tone: 'definition', title: 'Voluntary exchange', text: '*Voluntary exchange* is said to occur when two parties transfer a good or a service by mutual consent, each acting to improve their own position. Thus, trade is completed only if $V_b \\ge P \\ge C_s$, where $V_b$ is the buyer\'s value and $C_s$ is the seller\'s cost.' },
    { kind: 'para', text: 'For example, take three ordinary trades from a single day, with the values each side placed on the deal stated as assumptions:' },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Your loaf: worth ₹45 to you, priced ₹30, costing the shop ₹26 — you gain ₹15 and the shop gains ₹4.',
        'An auto-rickshaw ride: worth ₹60 to you, priced ₹50, costing the driver ₹35 in fuel and time — you gain ₹10 and the driver gains ₹15.',
        'A data recharge: worth ₹349 of maps and messages to you, priced ₹299, costing the operator ₹250 — you gain ₹50 and the operator gains ₹49.'
      ]
    },
    {
      kind: 'derivation',
      title: 'The Price Only Divides the Gain',
      statement: 'the size of the gain created by one voluntary trade, and the role of the price in it.',
      steps: [
        { label: 'Write the buyer\'s gain', formula: 'G_b = V_b - P', explanation: 'the buyer keeps the gap between what the good is worth to them and what they pay for it.' },
        { label: 'Write the seller\'s gain', formula: 'G_s = P - C_s', explanation: 'the seller keeps the gap between the price received and the cost of providing the good.' },
        { label: 'Add the two gains', formula: 'G_b + G_s = (V_b - P) + (P - C_s)', explanation: 'the price now appears once with a minus and once with a plus.' },
        { label: 'Cancel the price', formula: 'G_b + G_s = V_b - C_s', explanation: 'the price drops out entirely: it divides the gain, it does not create it.' }
      ],
      result: 'The gain from a voluntary trade is $V_b - C_s$, whatever the price; the price only chooses how the gain is split.'
    },
    { kind: 'equation', latex: 'G = (V_b - P) + (P - C_s) = V_b - C_s', note: 'where $V_b$ is the buyer\'s value, $C_s$ the seller\'s cost and $P$ the price — the total gain does not depend on $P$.' },
    { kind: 'formula', name: 'Gains from a single voluntary trade', latex: 'G = (V_b - P) + (P - C_s) = V_b - C_s', note: 'use it to size any one trade; the price splits the gain between buyer and seller but cannot change its size.' },
    { kind: 'para', text: 'Now zoom out from one trade to a whole market. Every buyer in the market kept a margin like your ₹15; every seller kept one like the shop\'s ₹4. Add all the buyers\' margins and you have consumer surplus; add all the sellers\' and you have producer surplus. This is why the surplus ledger you built in Lesson 5.1 deserves its name: it is not an accountant\'s decoration but the running total of every gain that every voluntary exchange in the market has created. Where the ledger shows surplus, trade has already made both sides better off.' },
    { kind: 'para', text: 'The cleanest way to watch the ledger record gains is to watch a market that could not trade start trading. Take a small hill town, cut off by bad roads, with only two costly local bakeries. Its bread demand is $P = 60 - 2Q$ and its local supply is $P = 12 + 2Q$, with $Q$ in crates a day — all values assumed. Compute the town left to itself, then the town once bread can be imported at ₹20 a crate from the plains.' },
    {
      kind: 'example',
      title: 'A hill town opens to trade',
      steps: [
        'Take the no-trade equilibrium first: set $60 - 2Q = 12 + 2Q$, so $48 = 4Q$, giving $Q = 12$ crates at ₹$36$ each.',
        'Now the no-trade ledger: consumer surplus is $\\frac{1}{2} \\times (60 - 36) \\times 12 = 144$; producer surplus is $\\frac{1}{2} \\times (36 - 12) \\times 12 = 144$; total surplus ₹$288$ a day.',
        'Now admit trade at the import price of ₹$20$: quantity demanded solves $60 - 2Q = 20$, so the town buys $Q = 20$ crates; local bakers supply where $12 + 2Q = 20$, so they bake only $Q = 4$; the remaining $16$ crates are imported.',
        'Take the new ledger: consumer surplus is $\\frac{1}{2} \\times (60 - 20) \\times 20 = 400$; local producer surplus is $\\frac{1}{2} \\times (20 - 12) \\times 4 = 16$; total surplus ₹$416$.',
        'Hence opening trade raised the town\'s total surplus from ₹$288$ to ₹$416$ — a gain of ₹$128$ a day.'
      ],
      answer: 'Total surplus rises from ₹288 to ₹416: consumers gain ₹256, local producers lose ₹128, and the town gains ₹128 on net.'
    },
    {
      kind: 'figure',
      caption: 'The hill town\'s surplus ledger, before and after trade. Panel A: at the no-trade price of ₹36, consumers and local bakers split ₹288 evenly. Panel B: at the import price of ₹20 the town\'s total surplus rises to ₹416, but almost all of it now sits with consumers — trade created ₹128 of new gains and redistributed far more. Values assumed.',
      svg: '<svg viewBox="0 0 780 400" width="100%" role="img" aria-label="Two panels of bars comparing consumer surplus, producer surplus and total surplus before and after the hill town opens to trade"><g font-family="system-ui, sans-serif"><text x="180" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">A · Before trade (autarky)</text><text x="180" y="52" text-anchor="middle" font-size="10.8" fill="#64748b">price ₹36 · 12 crates a day</text><text x="600" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">B · After trade at ₹20</text><text x="600" y="52" text-anchor="middle" font-size="10.8" fill="#64748b">20 crates bought · 4 baked locally · 16 imported</text><line x1="40" y1="330" x2="320" y2="330" stroke="#1e293b" stroke-width="1.6"/><rect x="62" y="250.8" width="64" height="79.2" fill="#2563eb"/><rect x="150" y="250.8" width="64" height="79.2" fill="#d97706"/><rect x="238" y="171.6" width="64" height="158.4" fill="#334155"/><text x="94" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹144</text><text x="182" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹144</text><text x="270" y="165" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹288</text><text x="94" y="352" text-anchor="middle" font-size="11" fill="#1e293b">CS</text><text x="182" y="352" text-anchor="middle" font-size="11" fill="#1e293b">PS</text><text x="270" y="352" text-anchor="middle" font-size="11" fill="#1e293b">Total</text><line x1="460" y1="330" x2="740" y2="330" stroke="#1e293b" stroke-width="1.6"/><rect x="482" y="110" width="64" height="220" fill="#2563eb"/><rect x="570" y="321.2" width="64" height="8.8" fill="#d97706"/><rect x="658" y="101.2" width="64" height="228.8" fill="#334155"/><text x="514" y="103" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹400</text><text x="602" y="314" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹16</text><text x="690" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">₹416</text><text x="514" y="352" text-anchor="middle" font-size="11" fill="#1e293b">CS</text><text x="602" y="352" text-anchor="middle" font-size="11" fill="#1e293b">PS</text><text x="690" y="352" text-anchor="middle" font-size="11" fill="#1e293b">Total</text><text x="390" y="380" text-anchor="middle" font-size="11.5" fill="#1e293b">Opening to trade: consumers gain ₹256, local bakers lose ₹128, the town gains ₹128 on net.</text></g></svg>'
    },
    { kind: 'para', text: 'The two panels tell the honest story. The town\'s gain is real — ₹128 of pure surplus that existed before the road opened only as unserved demand and over-costly local baking. But the ledger\'s columns move in opposite directions: the consumers\' bar jumps from ₹144 to ₹400 while the local bakers\' collapses from ₹144 to ₹16. Trade created the gains; it never promised anyone an equal share of them.' },
    {
      kind: 'derivation',
      title: 'The Two Triangles of the Gains from Trade',
      statement: 'where the ₹128 daily gain of the hill town comes from.',
      steps: [
        { label: 'Split the quantity changes', formula: 'Q_d: 12 \\to 20, \\quad Q_s: 12 \\to 4', explanation: 'buyers expand from 12 to 20 crates; local bakers shrink from 12 to 4.' },
        { label: 'Measure the consumption gain', formula: '\\frac{1}{2} \\times (36 - 20) \\times (20 - 12) = 64', explanation: 'eight new crates, each worth between ₹20 and ₹36 to the buyers who now get them.' },
        { label: 'Measure the sourcing gain', formula: '\\frac{1}{2} \\times (36 - 20) \\times (12 - 4) = 64', explanation: 'eight crates switch from local ovens costing up to ₹36 to imported ones at ₹20.' },
        { label: 'Add the triangles', formula: '64 + 64 = 128', explanation: 'the two triangles together are the town\'s gains from trade.' }
      ],
      result: 'The gains from trade are the consumption triangle plus the sourcing triangle: $64 + 64 = 128$ rupees a day.'
    },
    { kind: 'formula', name: 'Gains from opening a small market', latex: '\\Delta TS = \\Delta CS + \\Delta PS', note: 'check both triangles — new purchases (consumption) and cheaper sourcing — and report who gains and who loses, not just the net.' },
    { kind: 'callout', tone: 'warn', title: 'Trade creates the gain; it does not promise the share', text: 'In the hill town, total surplus rose by ₹128 while local bakers lost ₹128 of surplus. Both facts belong in any honest answer. An exam answer that reports only the total, or only the losers, is half an answer — the remedy register of Lesson 5.4 exists precisely because redistribution questions follow trade.' },
    { kind: 'heading', text: 'Specialization Multiplies the Gains' },
    { kind: 'para', text: 'Exchange creates gains even when nobody changes what they do. But the gains grow enormously once people change what they do: instead of each household growing, grinding and baking a little, one person grows, another grinds, a third bakes, and each trades for the rest. People drift toward the tasks they are relatively good at, and the total of what is produced rises. Economists call this **specialization**; everyday language calls it a job.' },
    { kind: 'para', text: 'Hear the parable in words first. A farmer and a cook own neighbouring plots. The farmer grows good grain but bakes dreadful bread; the cook bakes excellent bread but grows feeble grain. Left alone, each eats a mediocre mix of bad bread and thin porridge. One season they strike a standing deal: the farmer puts every hour into the field, the cook puts every hour into the kitchen, and they swap meals for grain. The same two people, on the same two plots, with the same tools, now eat better every day of the year — nothing was added but the rearrangement of hours and the trade that divided the larger total.' },
    { kind: 'para', text: 'The full arithmetic of that parable — opportunity cost, who should specialize in what, and the surprising fact that the pair still gains even if one of them is better at both tasks — belongs to Chapter 10, which owns that machinery. This lesson needs only the mechanism: talents differ in ratio, exchange lets each person spend more hours at their strength, and the enlarged total is divided by trade. Say so, and stop.' },
    { kind: 'callout', tone: 'historical', title: 'Adam Smith\'s pin factory', text: 'In *The Wealth of Nations* (1776), Adam Smith — whom you met in Lesson 1.5 — opened with a pin factory. One untrained worker, he observed, could scarcely make a single pin a day. Ten workers, each specialized in one step of about eighteen, could make about forty-eight thousand pins a day. The same hands, the same metal: only the division of labour changed. Smith made the same point about exchange: "It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest."' },
    {
      kind: 'list',
      items: [
        'Skill: practice at one narrow task makes each hand faster and surer.',
        'Economy of time: no minutes are lost moving between tasks and tools.',
        'Machinery: a task done identically thousands of times invites tools built for exactly that task.'
      ]
    },
    { kind: 'heading', text: 'Markets Coordinate the Trades' },
    { kind: 'para', text: 'So far the parable had two people who could shake hands. A real economy has millions of specialists, and none of them can shake millions of hands. What matches the farmer who has grain but wants bread with the town that has bread but wants grain? Not a planner. The price does the matching, and it does it with a single number.' },
    { kind: 'para', text: 'The price of bread is a compressed message about what everyone else wants. If the town wakes up wanting more bread, the price rises; that rise tells every baker to bake more, every miller to mill later into the night, every farmer to plant more wheat — and none of them needs to know why the town wants it. Smith called the result the invisible hand, and Lesson 1.5 introduced it: self-interested specialists, steered by prices, end up serving strangers they will never meet. Markets are the coordination of all these trades, and the price is the coordinating signal.' },
    { kind: 'para', text: 'Seen this way, every price is a running report on what others are willing to pay for your specialty. A wage is the price of an occupation; a fee is the price of a service; the wholesale price of flour is the bakery\'s daily verdict on milling. When the message is accurate, it pulls labour and capital toward whatever people value most — which is why markets, for all their failures, remain the best coordination device economics has found for ordinary goods.' },
    { kind: 'callout', tone: 'insight', title: 'The price is a message', text: 'A high price says "others want more of this"; a low price says "less, please". Specialists respond to the message without ever hearing its reasons. Keep this in mind for the next lesson: the great market failures are all cases of a price failing to carry part of the true message — a cost imposed on strangers, a value delivered to non-payers, a future catch that nobody owns.' },
    { kind: 'heading', text: 'The Interdependence Honesty' },
    { kind: 'para', text: 'Two honesties close the ledger. First, the gains from interdependence are unevenly shared — the hill town gained ₹128 while its local bakers lost ₹128 of surplus, and nothing in the arithmetic guarantees compensation. Second, the chain that delivers the gains also transmits damage: a shock in one market walks through the trades and lands, smaller but real, on someone else\'s plate. Interdependence is a two-way wire.' },
    { kind: 'para', text: 'Watch a shock travel. Diesel is an input at every link of the bread chain — the tractor, the delivery van, the shop\'s freight. When a fuel price rise doubles the freight part of the town\'s import price, the ₹20 crate becomes a ₹24 crate, and the change lands almost immediately on the breakfast table. The example below runs those numbers through the ledger you already own.' },
    {
      kind: 'example',
      title: 'A fuel shock reaches the breakfast table',
      steps: [
        'Take the hill town after trade: import price ₹$20$, of which ₹$4$ is freight; suppose a fuel price rise doubles the freight to ₹$8$, lifting the import price to ₹$24$.',
        'Now the town\'s choices move: quantity demanded solves $60 - 2Q = 24$, so purchases fall from $20$ to $18$ crates; local bakers supply where $12 + 2Q = 24$, so they bake $6$; imports fall to $12$.',
        'Take the new ledger: consumer surplus is $\\frac{1}{2} \\times (60 - 24) \\times 18 = 324$; local producer surplus is $\\frac{1}{2} \\times (24 - 12) \\times 6 = 36$; total surplus ₹$360$.',
        'Compare with the pre-shock ledger: total surplus falls from ₹$416$ to ₹$360$, so the fuel shock destroyed ₹$56$ of the town\'s gains — consumers lose ₹$76$, local bakers actually gain ₹$20$ as the town bakes more at home.',
        'Hence the shock shrank the ledger but did not empty it: trade at ₹$24$ still beats the ₹$288$ of autarky.'
      ],
      answer: 'The import price rises from ₹20 to ₹24; total surplus falls from ₹416 to ₹360 — a loss of ₹56, borne by consumers (−₹76) and partly offset by local bakers (+₹20).'
    },
    { kind: 'para', text: 'This is why welfare analysis must be careful — but it is not helpless. A shock in the fuel market changes the price of bread; the changed bread price changes the bakeries\' demand for flour; each effect lands on a different group, so reading welfare off any single market in isolation will mislead you. But the method survives the complexity: trace the trades, compute each side\'s reckoning, add the ledger. Interdependence multiplies the bookkeeping, not the difficulty.' },
    { kind: 'formula', name: 'The small-town price', latex: 'P_{town} = P_{mainland} + F', note: 'with $F$ the freight cost; a fuel shock raises $F$ and the town\'s price follows one-for-one, while the damage walks up the chain link by link.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style: gains from trade questions', text: 'A typical exam-style question gives a demand curve, a local supply curve and an outside price, then asks for the change in surplus. Report the three numbers — $\\Delta CS$, $\\Delta PS$ and $\\Delta TS$ — and one sentence on who gains and who loses. Compute the two triangles separately before adding them; the arithmetic, not the vocabulary, is where marks are lost.' },
    {
      kind: 'table',
      caption: 'One loaf\'s breakfast ledger — all values assumed',
      head: ['Link', 'What changed hands', 'Price', 'Gain'],
      rows: [
        ['Farmer to miller', 'wheat for one loaf', '₹10', '₹2 over a cost of ₹8'],
        ['Miller to baker', 'flour for one loaf', '₹15', '₹3 over a cost of ₹12'],
        ['Baker to shop', 'loaves for the shelf', '₹24', '₹4 over a cost of ₹20'],
        ['Shop to you', 'the loaf itself', '₹30', '₹4 over a cost of ₹26'],
        ['You, finally', 'the loaf on your table', '₹30 paid', '₹15 of value over price'],
        ['Whole chain', '—', '—', '₹28 of gains in total']
      ]
    },
    {
      kind: 'terms',
      items: [
        { term: 'Specialization', def: 'producing a narrow range of goods or services and trading for the rest; the behavioural response to differing relative skills.' },
        { term: 'Division of labour', def: 'splitting production into narrow tasks performed by different workers, raising output through skill, saved switching time and task-specific tools.' },
        { term: 'Comparative advantage (preview)', def: 'the ability to produce a good at a lower opportunity cost than another producer; the full arithmetic belongs to Chapter 10.' },
        { term: 'Price signal', def: 'the market price viewed as information — a running report of what others are willing to pay for a good or a specialty.' },
        { term: 'Pass-through', def: 'the share of a cost shock in one market that reaches the price in another market down the chain.' }
      ]
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Your shop sold you a loaf for ₹30 although the loaf cost the shop ₹26 to put on the shelf. Which statement must be true?',
          options: [
            'The shop believed the loaf was worth more than ₹30 to you',
            'The shop expected to gain ₹4 by its own reckoning',
            'The price of ₹30 was fair by some outside standard',
            'You had no other possible source of bread'
          ],
          answer: 1,
          explain: 'The seller\'s side of a voluntary trade is a gain only when price exceeds cost: ₹30 − ₹26 = ₹4. Option (a) confuses the seller\'s reckoning with the buyer\'s; option (c) is wrong because fairness never enters the definition — only each side\'s own reckoning does; option (d) is irrelevant, since even with many alternatives the completed trade still requires mutual gain.'
        },
        {
          q: 'You value a ride at ₹60; the driver\'s cost is ₹35; the fare is ₹50. What is the total gain, and what does the fare do to it?',
          options: [
            '₹25, and a higher fare increases the total gain',
            '₹25, and the fare only divides the gain between you and the driver',
            '₹10 for you and ₹15 for the driver, so the total depends on the fare',
            '₹60, because that is what the ride is worth'
          ],
          answer: 1,
          explain: 'The total gain is value minus cost: ₹60 − ₹35 = ₹25, independent of the fare, so (b) is right. Option (a) has the direction wrong — a fare change only redistributes; option (c) correctly lists the split at ₹50 but draws the wrong conclusion about the total; option (d) mistakes gross value for the net gain.'
        },
        {
          q: 'Opening bread trade at ₹20 changed the hill town\'s consumer surplus by +₹256 and its producer surplus by −₹128. The town\'s total surplus:',
          options: [
            'rose by ₹384',
            'rose by ₹128',
            'fell by ₹128',
            'was unchanged, since one side\'s gain cancels the other\'s loss'
          ],
          answer: 1,
          explain: 'ΔTS = ΔCS + ΔPS = 256 − 128 = ₹128, so (b). Option (a) adds instead of netting the changes; option (c) flips the sign; option (d) is wrong because the consumer gain and producer loss are different sizes — the net change is exactly what the ledger is for.'
        },
        {
          q: 'The cook and the farmer both eat better when the cook bakes, the farmer farms and they swap. The deepest reason is that:',
          options: [
            'each is absolutely better than the other at something',
            'each is relatively better at something, and trade lets both spend more hours at their strength',
            'one of them must be exploiting the other',
            'trade tends to equalize incomes'
          ],
          answer: 1,
          explain: 'The mechanism is comparative: what matters is each person\'s relative strength, so specialization raises the total and trade divides it — (b). Option (a) describes absolute advantage, which is neither necessary nor sufficient for mutual gains; option (c) contradicts the voluntariness of the deal; option (d) promises something the arithmetic never claims. Chapter 10 derives all of this properly.'
        },
        {
          q: 'A fuel shock raises freight so the hill town\'s import price rises from ₹20 to ₹24. The town\'s total surplus:',
          options: [
            'rises, because local bakers sell more',
            'falls from ₹416 to ₹360',
            'is unchanged, because the price merely adjusts',
            'falls to zero, because trade stops'
          ],
          answer: 1,
          explain: 'At ₹24 the town buys 18 crates and bakes 6 locally: CS = ½ × 36 × 18 = ₹324 and PS = ½ × 12 × 6 = ₹36, totalling ₹360, so (b). Option (a) mistakes a partial gain for the total — consumers lose more than bakers gain; option (c) ignores the real cost the shock adds; option (d) is wrong because ₹360 still exceeds the ₹288 of autarky, so trade continues.'
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A seller\'s minimum price for a used textbook is ₹500; you value it at ₹800. You agree on ₹650. Find your gain, the seller\'s gain and the total; then recompute both gains at ₹700 and state what stays fixed.',
              solution: [
                'Take your gain first: value ₹800 minus price ₹650, so ₹150.',
                'Now the seller\'s gain: price ₹650 minus cost ₹500, so ₹150.',
                'Add the two: ₹300, which equals 800 − 500.',
                'Check at ₹700: your gain is 800 − 700 = ₹100; the seller\'s is 700 − 500 = ₹200; the total is ₹300 again.',
                'Hence the price divides the gain; only value minus cost fixes its size.'
              ],
              answer: 'At ₹650: you gain ₹150 and the seller ₹150; at ₹700: ₹100 and ₹200; the total is ₹300 either way.'
            },
            {
              q: 'An island town has bread demand $P = 50 - Q$ and local supply $P = 10 + Q$ (crates a day). The mainland price is ₹20 a crate and freight is free. Find the no-trade price and quantity; the crates bought, baked locally and imported after trade opens; and the surplus ledger before and after.',
              solution: [
                'Solve the no-trade equilibrium: set $50 - Q = 10 + Q$, so $40 = 2Q$ and $Q = 20$ crates at $P = 30$ rupees.',
                'Take the no-trade ledger: CS = $\\frac{1}{2} \\times (50 - 30) \\times 20 = 200$; PS = $\\frac{1}{2} \\times (30 - 10) \\times 20 = 200$; total ₹$400$.',
                'Now let trade in at ₹$20$: quantity demanded solves $50 - Q = 20$, so $30$ crates are bought; local supply solves $10 + Q = 20$, so $10$ are baked locally; $20$ are imported.',
                'Take the new ledger: CS = $\\frac{1}{2} \\times (50 - 20) \\times 30 = 450$; PS = $\\frac{1}{2} \\times (20 - 10) \\times 10 = 50$; total ₹$500$.',
                'Hence the town gains $500 - 400 = ₹100$ a day — a ₹$50$ consumption triangle plus a ₹$50$ sourcing triangle.'
              ],
              answer: 'No trade: ₹30, 20 crates; with trade: 30 bought, 10 baked locally, 20 imported; total surplus rises ₹400 → ₹500, a net gain of ₹100.',
              figures: [
                {
                  caption: 'Autarky sits at 20 crates and ₹30; the ₹20 import line moves the town to 30 crates bought and 10 baked locally. The green triangle is the ₹50 consumption gain and the amber one the ₹50 sourcing gain — ₹100 in all.',
                  svg: '<svg viewBox="0 0 360 260" width="100%" role="img" aria-label="Demand and local supply cross at 20 crates and ₹30; the ₹20 import line creates a consumption gain triangle and a sourcing gain triangle of ₹50 each"><g font-family="system-ui, sans-serif"><line x1="40" y1="220" x2="330" y2="220" stroke="#1e293b" stroke-width="1.4"/><line x1="40" y1="36" x2="40" y2="220" stroke="#1e293b" stroke-width="1.4"/><text x="185" y="244" text-anchor="middle" font-size="10.5" fill="#1e293b">Q (crates)</text><text x="14" y="128" text-anchor="middle" font-size="10.5" fill="#1e293b" transform="rotate(-90 14 128)">P (₹)</text><line x1="40" y1="70" x2="280" y2="160" stroke="#2563eb" stroke-width="2"/><line x1="40" y1="190" x2="280" y2="100" stroke="#d97706" stroke-width="2"/><line x1="40" y1="160" x2="320" y2="160" stroke="#334155" stroke-width="2" stroke-dasharray="6 4"/><text x="238" y="176" text-anchor="middle" font-size="10.5" fill="#334155">import price ₹20</text><polygon points="200,130 200,160 280,160" fill="#2563eb" fill-opacity="0.22"/><polygon points="120,160 200,130 200,160" fill="#d97706" fill-opacity="0.22"/><text x="202" y="158" font-size="10.5" font-weight="700" fill="#1e293b">₹50</text><text x="196" y="158" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e293b">₹50</text><circle cx="200" cy="130" r="3.5" fill="#dc2626"/><circle cx="120" cy="160" r="3" fill="#d97706"/><circle cx="280" cy="160" r="3" fill="#2563eb"/><line x1="100" y1="64" x2="196" y2="126" stroke="#dc2626" stroke-width="1.2"/><text x="60" y="60" font-size="10.5" fill="#1e293b">autarky (20, ₹30)</text><text x="120" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b">10</text><text x="200" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="280" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b">30</text></g></svg>'
                }
              ]
            },
            {
              q: 'A flower farmer\'s cost of the morning\'s flowers is ₹40; she sells them to a garland maker for ₹60. The garland maker spends ₹25 on twine and labour and sells garlands to a shop for ₹120. The shop spends ₹10 on shelf space and sells to you for ₹160; the garland is worth ₹200 to you. Find each party\'s gain and the total, and verify the total against the real costs.',
              solution: [
                'Take the farmer: sells at ₹60 what cost ₹40, so ₹20.',
                'Now the garland maker: sells at ₹120 what cost $60 + 25 = ₹85$, so ₹35.',
                'Take the shop: sells at ₹160 what cost $120 + 10 = ₹130$, so ₹30.',
                'Check your side: value ₹200 minus price ₹160, so ₹40.',
                'Hence the total is $20 + 35 + 30 + 40 = ₹125$, which equals $200 - (40 + 25 + 10)$ — final value minus real costs.'
              ],
              answer: 'Farmer ₹20, garland maker ₹35, shop ₹30, you ₹40; total ₹125 = value ₹200 − real costs ₹75.'
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Ankita values a used bicycle at ₹3,000; Bilal\'s minimum price is ₹1,800. Find the range of prices at which trade occurs, the gains at ₹2,400, and the surviving price range if a platform charges each side a ₹150 fee.',
              solution: [
                'Take the two reckonings: the price must be at least ₹1,800 for Bilal and at most ₹3,000 for Ankita, so trade occurs anywhere in ₹1,800 to ₹3,000.',
                'Split at ₹2,400: Ankita gains $3000 - 2400 = ₹600$; Bilal gains $2400 - 1800 = ₹600$; total ₹1,200.',
                'Now the fee: it costs the pair ₹300 in all, so the total gain falls to $1200 - 300 = ₹900$.',
                'Check each side: Ankita still needs $3000 - 150 \\ge P$ and Bilal needs $P \\ge 1800 + 150$.',
                'Hence trade survives for prices from ₹1,950 to ₹2,850, splitting a ₹900 total gain between them.'
              ],
              answer: 'Without the fee: ₹1,800–₹3,000; at ₹2,400 each gains ₹600; with ₹150 fees each side, trade survives from ₹1,950 to ₹2,850 and the total gain is ₹900.'
            },
            {
              q: 'A valley town\'s bread demand is $P = 80 - 2Q$; local supply is $P = 20 + 2Q$. The import price is ₹30, of which ₹6 is freight. A fuel price rise doubles freight, taking the import price to ₹36. Compute total surplus under autarky, under trade at ₹30, and under trade at ₹36; then say how much welfare the shock destroys and whether trade still beats autarky.',
              solution: [
                'Solve autarky: $80 - 2Q = 20 + 2Q$ gives $Q = 15$ and $P = 50$.',
                'Take the autarky ledger: CS = $\\frac{1}{2} \\times (80 - 50) \\times 15 = 225$; PS = $\\frac{1}{2} \\times (50 - 20) \\times 15 = 225$; total ₹$450$.',
                'Now at import price ₹$30$: bought = $(80 - 30)/2 = 25$; local = $(30 - 20)/2 = 5$; CS = $\\frac{1}{2} \\times 50 \\times 25 = 625$; PS = $\\frac{1}{2} \\times 10 \\times 5 = 25$; total ₹$650$.',
                'At ₹$36$: bought = $(80 - 36)/2 = 22$; local = $(36 - 20)/2 = 8$; CS = $\\frac{1}{2} \\times 44 \\times 22 = 484$; PS = $\\frac{1}{2} \\times 16 \\times 8 = 64$; total ₹$548$.',
                'Hence the shock destroys $650 - 548 = ₹102$, yet $548$ still exceeds autarky\'s ₹$450$, so trade still pays by ₹$98$.'
              ],
              answer: 'Autarky TS ₹450; with trade ₹650 before the shock and ₹548 after; the shock destroys ₹102 of welfare, and trade still beats autarky by ₹98.'
            },
            {
              q: 'In words, without any opportunity-cost arithmetic: why do the cook and the farmer both eat better when each specializes and they trade — even if the farmer happens to be better than the cook at both farming and cooking? Name the chapter that owns the full arithmetic.',
              solution: [
                'Take the farmer\'s two talents: being better at both does not mean being better at both by the same margin.',
                'His lead over the cook is presumably larger in the field than at the stove; the cook\'s lag is smaller at the stove.',
                'So an hour of the cook\'s farming buys fewer meals than an hour of her cooking, and the reverse holds for the farmer.',
                'When each moves hours toward their strength, total cooking and total farming both rise, and exchange divides the larger total.',
                'Hence both eat better; Chapter 10 turns this parable into the full comparative-advantage arithmetic.'
              ],
              answer: 'Each is relatively better at something; specializing raises total output and trade divides it. Chapter 10 owns the arithmetic.'
            }
          ]
        }
      ]
    }
  ]
}

const lesson6: Lesson = {
  id: 'fecon-externalities-public-goods-and-common-resources',
  number: '5.6',
  title: 'Externalities, Public Goods and Common Resources',
  concepts: [
    'negative externality',
    'marginal external cost',
    'corrective tax',
    'public good',
    'free-rider problem',
    'willingness-to-pay sum',
    'common resource',
    'open access and rent dissipation',
    'licence or quota'
  ],
  objectives: [
    'Solve a linear externality numerically: private equilibrium, social optimum and deadweight loss',
    'Verify the corrective tax that restores the social optimum, and compute its revenue and welfare effect',
    'Apply the willingness-to-pay sum test to a public good and state the free-rider arithmetic',
    'Build a boats-and-catch schedule for a common resource and find where open access stops',
    'Match each of the three failures to the instrument that repairs it'
  ],
  prerequisites: ['fecon-the-failure-census', 'fecon-the-remedy-register'],
  blocks: [
    { kind: 'para', text: 'Lesson 5.3 drew up the census of market failures; Lesson 5.4 listed the remedies on a register. This lesson runs the numbers. One negative externality, one public good and one common resource, each worked from its data to its verdict, so that the census and the register stop being lists and start being tools. Every number is an assumed value chosen for clean arithmetic — the method, not the figures, is the point.' },
    { kind: 'heading', text: 'The Smoke of the Workshop' },
    { kind: 'para', text: 'A metal workshop stamps out decorative trim for furniture. Its private marginal cost — materials, power, wages — is the rising curve $P = 40 + Q$. The neighbourhood bears a cost the workshop never sees: every unit stamped leaves ₹10 of soot to be wiped off windows, sills and clothes. Demand for the trim is $P = 90 - Q$, with quantity measured in units a week.' },
    { kind: 'para', text: 'Left alone, the workshop equates demand with its private cost. Society should equate demand with the full cost of each unit: the private cost plus the ₹10 it dumps on the neighbourhood. Two additions, two subtractions and one little triangle separate the world we get from the world we should choose — and the example below does all of it in order.' },
    {
      kind: 'example',
      title: 'The smoky workshop, worked end to end',
      steps: [
        'Solve the private equilibrium: set $90 - Q = 40 + Q$, so $50 = 2Q$ and $Q = 25$ units a week at a price of $90 - 25 = 65$ rupees.',
        'Now add the externality: the social cost of a unit is $40 + Q + 10 = 50 + Q$.',
        'Solve the social optimum: set $90 - Q = 50 + Q$, so $40 = 2Q$ and $Q = 20$ units at a price of $90 - 20 = 70$ rupees.',
        'Take the excess: the uncontrolled market makes $25 - 20 = 5$ units a week too many.',
        'Measure the waste on each excess unit: at $Q = 25$ the social cost of a unit is $50 + 25 = 75$, but that unit is worth only $90 - 25 = 65$ to its buyer — a ₹10 waste per unit.',
        'Hence the deadweight loss is $\\frac{1}{2} \\times 5 \\times 10 = 25$ rupees a week.',
        'Now the corrective tax: a ₹10 tax per unit lifts the workshop\'s curve to $50 + Q$, so the market settles exactly at $Q = 20$, with buyers paying ₹$70$ and the workshop keeping ₹$60$ a unit.'
      ],
      answer: 'Uncontrolled: Q = 25 at ₹65; social optimum: Q = 20 at ₹70; deadweight loss ₹25 a week; a ₹10 corrective tax restores Q = 20 and raises ₹200 of revenue.'
    },
    {
      kind: 'figure',
      caption: 'The workshop\'s two costs and one triangle. Demand crosses private cost at Q = 25 (₹65) but social cost at Q = 20 (₹70); between the two quantities, the red wedge is ₹25 of deadweight loss — ½ × 5 × 10. The ₹10 arrow is the external cost, and a corrective tax of exactly that size shifts the private curve onto the social one. Values assumed.',
      svg: '<svg viewBox="0 0 760 460" width="100%" role="img" aria-label="Demand and two cost curves: private cost crossing demand at 25 units and 65 rupees, social cost crossing demand at 20 units and 70 rupees, with a deadweight-loss wedge between them"><g font-family="system-ui, sans-serif"><line x1="80" y1="400" x2="700" y2="400" stroke="#1e293b" stroke-width="1.6"/><polygon points="700,400 690,396 690,404" fill="#1e293b"/><line x1="80" y1="400" x2="80" y2="56" stroke="#1e293b" stroke-width="1.6"/><polygon points="80,48 75,58 85,58" fill="#1e293b"/><text x="390" y="432" text-anchor="middle" font-size="11.5" fill="#1e293b">Q (units a week)</text><text x="24" y="226" text-anchor="middle" font-size="11.5" fill="#1e293b" transform="rotate(-90 24 226)">P (₹ per unit)</text><polygon points="480,176 580,160 580,192" fill="#dc2626" fill-opacity="0.16"/><line x1="80" y1="112" x2="700" y2="211.2" stroke="#2563eb" stroke-width="2.2"/><line x1="80" y1="240" x2="700" y2="140.8" stroke="#dc2626" stroke-width="2.2"/><line x1="80" y1="272" x2="700" y2="172.8" stroke="#d97706" stroke-width="2.2"/><line x1="480" y1="180" x2="480" y2="400" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="580" y1="196" x2="580" y2="400" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/><text x="480" y="418" text-anchor="middle" font-size="11" fill="#1e293b">20</text><text x="580" y="418" text-anchor="middle" font-size="11" fill="#1e293b">25</text><circle cx="580" cy="192" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.2"/><circle cx="480" cy="176" r="4.2" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><line x1="240" y1="244" x2="240" y2="218" stroke="#334155" stroke-width="2"/><polygon points="235.5,224 240,216 244.5,224" fill="#334155"/><polygon points="235.5,238 240,246 244.5,238" fill="#334155"/><text x="248" y="262" font-size="11" fill="#334155">external cost ₹10 per unit</text><text x="248" y="278" font-size="11" fill="#334155">corrective tax = ₹10</text><rect x="505" y="52" width="192" height="66" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><line x1="515" y1="68" x2="537" y2="68" stroke="#2563eb" stroke-width="2.2"/><text x="543" y="72" font-size="10.8" fill="#1e293b">Demand P = 90 − Q</text><line x1="515" y1="86" x2="537" y2="86" stroke="#dc2626" stroke-width="2.2"/><text x="543" y="90" font-size="10.8" fill="#1e293b">Social cost P = 50 + Q</text><line x1="515" y1="104" x2="537" y2="104" stroke="#d97706" stroke-width="2.2"/><text x="543" y="108" font-size="10.8" fill="#1e293b">Private cost P = 40 + Q</text><text x="612" y="140" font-size="11" font-weight="700" fill="#dc2626">DWL = ₹25</text><line x1="610" y1="144" x2="584" y2="159" stroke="#dc2626" stroke-width="1.2"/><circle cx="302" cy="171" r="3.5" fill="#2563eb"/><text x="312" y="176" font-size="10.5" fill="#1e293b">Social optimum</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="312" y="190" font-size="10.5" fill="#1e293b">Q = 20 · P = ₹70</text><line x1="406" y1="182" x2="466" y2="178" stroke="#2563eb" stroke-width="1.2"/><circle cx="604" cy="258" r="3.5" fill="#d97706"/><text x="614" y="262" font-size="10.5" fill="#1e293b">Private outcome</text><text x="614" y="278" font-size="10.5" fill="#1e293b">Q = 25 · P = ₹65</text><line x1="601" y1="252" x2="584" y2="198" stroke="#d97706" stroke-width="1.2"/></g></svg>'
    },
    { kind: 'para', text: 'Read the figure in three moves. First, the two cost curves sit everywhere ₹10 apart — that vertical gap is the externality. Second, the two quantities: the market stops at 25 units, where demand crosses private cost; society would stop at 20, where demand crosses social cost. Third, the small wedge between them — five units whose social cost exceeds their value, wasting ½ × 5 × 10 = ₹25 a week. The tax arrow shows the repair: lift the private curve by exactly ₹10 and it lies on top of the social curve.' },
    { kind: 'para', text: 'The full ledger confirms the repair to the rupee. Before the tax: buyers keep $\\frac{1}{2} \\times 25 \\times 25 = 312.50$, the workshop keeps $\\frac{1}{2} \\times 25 \\times 25 = 312.50$, and the neighbourhood loses $10 \\times 25 = 250$ of cleaning — ₹375 net. After the ₹10 tax at 20 units: buyers keep 200, the workshop keeps 200, the government collects $10 \\times 20 = 200$, and the neighbourhood loses only 200 — ₹400 net. The tax recovered exactly the ₹25 triangle, and its revenue is a transfer, not a gain.' },
    {
      kind: 'derivation',
      title: 'Why the Corrective Tax Is Exactly ₹10',
      statement: 'the size of the tax that pulls the workshop to the social optimum.',
      steps: [
        { label: 'Write the taxed supply', formula: 'P = 40 + Q + t', explanation: 'a tax of $t$ per unit sits between the workshop\'s cost and its price.' },
        { label: 'Set demand equal to it', formula: '90 - Q = 40 + Q + t', explanation: 'this writes the after-tax equilibrium quantity as a function of the tax.' },
        { label: 'Solve for the quantity', formula: 'Q = \\frac{50 - t}{2}', explanation: 'every rupee of tax removes half a unit of output.' },
        { label: 'Force the optimum', formula: '\\frac{50 - t}{2} = 20 \\Rightarrow t = 10', explanation: 'the tax that lands the market on the social optimum equals the external cost.' }
      ],
      result: 'The optimal corrective tax equals the marginal external cost, here $t = 10$ rupees per unit.'
    },
    { kind: 'callout', tone: 'theorem', title: 'Optimal corrective tax', text: 'For a negative externality with a constant marginal external cost $E$, the tax that restores the social optimum is $t = E$ per unit. It lifts the private cost curve onto the social cost curve, and its revenue is a transfer — the welfare gain is the deadweight triangle it recovers.' },
    { kind: 'formula', name: 'Deadweight loss of an uncorrected externality', latex: 'DWL = \\frac{1}{2} \\times (Q_m - Q^{*}) \\times E', note: 'valid when the external cost $E$ is constant and the two cost lines are parallel; the numbers here give ½ × 5 × 10.' },
    { kind: 'formula', name: 'Corrective (Pigouvian) tax', latex: 't = MEC', note: 'set the tax equal to the marginal external cost and the market quantity returns to the social optimum.' },
    { kind: 'heading', text: 'The Street Lamp No One Builds' },
    { kind: 'para', text: 'A colony of forty households wants one street lamp at its gate. Each household would privately pay at most ₹150 for it — that is the most the light is worth to each of them, the assumed willingness to pay. The lamp, pole and wiring cost ₹4,000. Now the arithmetic of why nobody builds it.' },
    { kind: 'para', text: 'Start with one household. Its maximum is ₹150; the lamp costs ₹4,000. No household, however public-spirited its bookkeeping, covers a ₹4,000 bill for a ₹150 benefit — the private answer is no lamp. Now add all forty households: forty maximums of ₹150 sum to ₹6,000, comfortably above ₹4,000. The lamp is worth building; the market simply cannot collect that verdict, because light cannot be sold window by window.' },
    {
      kind: 'example',
      title: 'The free-rider arithmetic of the street lamp',
      steps: [
        'Sum the values: $40 \\times 150 = 6000$ rupees against a cost of ₹$4,000$, so building the lamp creates ₹$2,000$ of net value.',
        'Check any smaller group: even ten households pooling their full values raise $10 \\times 150 = 1,500$, far short of ₹$4,000$; at least twenty-seven are needed to cover the cost.',
        'Take the voluntary route: each household reasons that if the others pay, the lamp comes up anyway — and light cannot be aimed away from a non-payer\'s window.',
        'So each household understates; suppose all declare only ₹$50$ — the declared sum $40 \\times 50 = 2,000$ fails the cost and the lamp is voted down, though its true value is ₹$6,000$.',
        'Hence the state builds it and taxes ₹$4000 \\div 40 = ₹100$ a household; each nets $150 - 100 = ₹50$, and the colony keeps its ₹$2,000$ of surplus.'
      ],
      answer: 'Build: ₹6,000 of value covers ₹4,000 of cost; voluntary funding fails on free-riding; a ₹100 tax per household leaves every household ₹50 better off.'
    },
    {
      kind: 'table',
      caption: 'The lamp\'s funding ladder (assumed values)',
      head: ['Households contributing', 'Fund at ₹150 each', 'Lamp cost', 'Verdict'],
      rows: [
        ['1', '₹150', '₹4,000', 'no household can build alone'],
        ['10', '₹1,500', '₹4,000', 'still far short'],
        ['27', '₹4,050', '₹4,000', 'just covered — but why would 27 pay their full value?'],
        ['40', '₹6,000', '₹4,000', 'surplus ₹2,000 — the efficient answer']
      ]
    },
    {
      kind: 'derivation',
      title: 'The Provision Rule for a Public Good',
      statement: 'when a shared good should be provided.',
      steps: [
        { label: 'Write one household\'s test', formula: 'WTP_i \\ge C', explanation: 'a single household builds only if its own willingness to pay covers the whole cost — here $150 < 4000$, so no one builds.' },
        { label: 'Write society\'s test', formula: '\\sum_i WTP_i = 40 \\times 150 = 6000', explanation: 'add every household\'s willingness to pay, because one lamp serves them all at once.' },
        { label: 'Compare with the cost', formula: '6000 \\ge 4000', explanation: 'the sum of values clears the cost, so providing the lamp is efficient.' },
        { label: 'Split the bill fairly', formula: 'C \\div 40 = 100', explanation: 'an equal tax shares the cost, and each household nets $150 - 100 = 50$.' }
      ],
      result: 'Provide a public good when $\\sum_i WTP_i \\ge C$; the market\'s failure here is collection, not value.'
    },
    { kind: 'formula', name: 'Public-good provision rule', latex: '\\sum_{i=1}^{n} WTP_i \\ge C \\Rightarrow \\text{provide}', note: 'the sum, not any single willingness to pay, must clear the cost; free-riding hides the sum from any voluntary fund.' },
    { kind: 'para', text: 'The lamp is non-rival — one beam serves every window at once — and non-excludable — no wire can be cut per household. The census of Lesson 5.3 named that combination a public good; the register of Lesson 5.4 answered with public provision financed by taxation. What the numbers add is the honest size of each piece: ₹6,000 of value, ₹4,000 of cost, ₹2,000 of surplus that a collection box would never find.' },
    { kind: 'callout', tone: 'warn', title: 'Public good or common resource?', text: 'Street lamp: non-rival, non-excludable — the danger is free-riding before the good exists. Village pond: rival, non-excludable — the danger is overuse after it exists. Exam-style questions love this switch: check rivalry first, then excludability, and the instrument follows — provide, or regulate.' },
    { kind: 'heading', text: 'The Pond That Fishes Itself Thin' },
    { kind: 'para', text: 'A village pond is open to any household that owns a boat. The catch is not open in the same way: every boat that pushes off lowers what every boat brings home, because the fish are the same fish. The schedule below is assumed but realistic in shape — total catch rises, flattens and then stops rising, while the catch per boat falls steadily. Fish sell at ₹1 a kilogram and a boat\'s day costs ₹16, wages and fuel included.' },
    { kind: 'para', text: 'Read the two columns against each other. Total catch peaks at 80 kg — reached with four boats, and not one gram more with five. But the column that governs a boat owner\'s decision is the last one: as long as a boat\'s own catch still covers its own ₹16 cost, one more boat still pays its way privately. The fifth boat is exactly that borderline case, and the figure marks it.' },
    {
      kind: 'table',
      caption: 'The pond\'s boat-and-catch schedule (assumed values)',
      head: ['Boats', 'Catch per boat (kg a day)', 'Total catch (kg a day)', 'Profit per boat (₹ a day)'],
      rows: [
        ['1', '40', '40', '24'],
        ['2', '32', '64', '16'],
        ['3', '25', '75', '9'],
        ['4', '20', '80', '4'],
        ['5', '16', '80', '0']
      ]
    },
    {
      kind: 'figure',
      caption: 'The pond\'s schedule as a picture. Catch per boat falls from 40 kg to 16 kg as boats enter, while total catch peaks at 80 kg and stays there. The highlighted row is the licensed outcome — four boats hold the peak catch and each boat keeps ₹4 — while open access runs on to five boats and ₹0 of profit per boat. Values assumed.',
      svg: '<svg viewBox="0 0 840 380" width="100%" role="img" aria-label="A table of the boats-and-catch schedule with the four-boat licensed outcome highlighted and the five-boat open-access outcome marked"><g font-family="system-ui, sans-serif"><rect x="50" y="40" width="590" height="44" fill="#334155"/><text x="110" y="66" text-anchor="middle" font-size="10.5" fill="#ffffff">Boats</text><text x="265" y="66" text-anchor="middle" font-size="10.5" fill="#ffffff">Catch per boat (kg)</text><text x="455" y="66" text-anchor="middle" font-size="10.5" fill="#ffffff">Total catch (kg)</text><text x="595" y="66" text-anchor="middle" font-size="10.5" fill="#ffffff">Profit/boat (₹)</text><rect x="50" y="84" width="590" height="50" fill="#ffffff"/><rect x="50" y="134" width="590" height="50" fill="#e2e8f0"/><rect x="50" y="184" width="590" height="50" fill="#ffffff"/><rect x="50" y="234" width="590" height="50" fill="#e2e8f0"/><rect x="50" y="284" width="590" height="50" fill="#e2e8f0"/><rect x="50" y="284" width="6" height="50" fill="#dc2626"/><rect x="56" y="234" width="584" height="50" fill="none" stroke="#7c3aed" stroke-width="2"/><text x="110" y="113" text-anchor="middle" font-size="11.5" fill="#1e293b">1</text><text x="265" y="113" text-anchor="middle" font-size="11.5" fill="#1e293b">40</text><text x="455" y="113" text-anchor="middle" font-size="11.5" fill="#1e293b">40</text><text x="595" y="113" text-anchor="middle" font-size="11.5" fill="#1e293b">24</text><text x="110" y="163" text-anchor="middle" font-size="11.5" fill="#1e293b">2</text><text x="265" y="163" text-anchor="middle" font-size="11.5" fill="#1e293b">32</text><text x="455" y="163" text-anchor="middle" font-size="11.5" fill="#1e293b">64</text><text x="595" y="163" text-anchor="middle" font-size="11.5" fill="#1e293b">16</text><text x="110" y="213" text-anchor="middle" font-size="11.5" fill="#1e293b">3</text><text x="265" y="213" text-anchor="middle" font-size="11.5" fill="#1e293b">25</text><text x="455" y="213" text-anchor="middle" font-size="11.5" fill="#1e293b">75</text><text x="595" y="213" text-anchor="middle" font-size="11.5" fill="#1e293b">9</text><text x="110" y="263" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">4</text><text x="265" y="263" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">20</text><text x="455" y="263" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">80</text><text x="595" y="263" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">4</text><text x="455" y="277" text-anchor="middle" font-size="10.5" fill="#1e293b">peak</text><text x="110" y="313" text-anchor="middle" font-size="11.5" fill="#1e293b">5</text><text x="265" y="313" text-anchor="middle" font-size="11.5" fill="#1e293b">16</text><text x="455" y="313" text-anchor="middle" font-size="11.5" fill="#1e293b">80</text><text x="595" y="313" text-anchor="middle" font-size="11.5" fill="#1e293b">0</text><text x="455" y="327" text-anchor="middle" font-size="10.5" fill="#64748b">no higher</text><line x1="170" y1="84" x2="170" y2="334" stroke="#2563eb" stroke-width="1.2"/><line x1="360" y1="84" x2="360" y2="334" stroke="#2563eb" stroke-width="1.2"/><line x1="550" y1="84" x2="550" y2="334" stroke="#2563eb" stroke-width="1.2"/><line x1="50" y1="134" x2="640" y2="134" stroke="#2563eb" stroke-width="1.2"/><line x1="50" y1="184" x2="640" y2="184" stroke="#2563eb" stroke-width="1.2"/><line x1="50" y1="234" x2="640" y2="234" stroke="#2563eb" stroke-width="1.2"/><line x1="50" y1="284" x2="640" y2="284" stroke="#2563eb" stroke-width="1.2"/><rect x="50" y="40" width="590" height="294" fill="none" stroke="#2563eb" stroke-width="1.6"/><rect x="650" y="240" width="124" height="24" rx="12" fill="#7c3aed"/><text x="712" y="256" text-anchor="middle" font-size="10.5" fill="#ffffff">LICENCE AT 4 BOATS</text><text x="650" y="278" font-size="10.5" fill="#1e293b">keeps the 80 kg peak</text><text x="650" y="302" font-size="10.5" font-weight="700" fill="#dc2626">open access ends here:</text><text x="650" y="318" font-size="10.5" fill="#dc2626">profit ₹0 · pond strained</text><rect x="50" y="344" width="590" height="26" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><text x="345" y="361" text-anchor="middle" font-size="11" fill="#1e293b">A boat joins while its catch covers its ₹16 cost — entry stops only at 5 boats, where profit per boat is ₹0.</text></g></svg>'
    },
    {
      kind: 'example',
      title: 'Open access versus a four-boat licence',
      steps: [
        'Take the entrant\'s test: at four boats, each boat catches $20$ kg worth ₹$20$ against a ₹$16$ cost, so a fifth boat still expects ₹$4$ of profit and enters.',
        'Check the fifth boat\'s social worth: total catch stays at $80$ kg, so the fifth boat adds nothing to the village\'s fish while costing ₹$16$ to send out.',
        'So entry stops only at five boats, where the per-boat catch of $16$ kg just covers the ₹$16$ cost — every boat now earns ₹$0$ and the pond is strained for nothing.',
        'Now cap the boats at four with licences: the catch holds at its $80$ kg peak, and each licensed boat nets $20 - 16 = ₹4$ a day.',
        'Hence the quota preserves both the catch and a rent of ₹$16$ for the fleet — the same pond, one rule, two very different outcomes.'
      ],
      answer: 'Open access runs to 5 boats, zero profit and no extra fish; a 4-boat licence keeps the 80 kg peak and leaves ₹4 a boat.'
    },
    {
      kind: 'derivation',
      title: 'Where Open Access Stops',
      statement: 'the fleet size an unregulated pond ends up at.',
      steps: [
        { label: 'State the private test', formula: 'AP(n) \\ge c', explanation: 'a boat joins while the average catch per boat still covers the boat\'s own cost $c$, here ₹16.' },
        { label: 'Evaluate at four boats', formula: 'AP(4) = 80 \\div 4 = 20 \\ge 16', explanation: 'at four boats a newcomer still expects ₹20 of fish, so a fifth boat enters.' },
        { label: 'Evaluate at five boats', formula: 'AP(5) = 80 \\div 5 = 16 = c', explanation: 'at five boats the newcomer exactly covers its cost, so entry stops — with every boat at zero profit.' },
        { label: 'Contrast the social test', formula: 'MP(5) = 80 - 80 = 0 < c', explanation: 'the fifth boat\'s marginal product is zero; society would have stopped earlier — the exercise set finds exactly where fleet profit peaks.' }
      ],
      result: 'Open access ends where $AP(n) = c$ — five boats here — while the efficient fleet is smaller; the gap between them is dissipated rent.'
    },
    { kind: 'formula', name: 'Open-access entry rule', latex: 'AP(n) \\ge c \\Rightarrow \\text{entry continues}', note: 'each entrant compares its own average catch with its own cost; the total-catch column never enters the private decision.' },
    { kind: 'para', text: 'The pond deserves its honesty too. A four-boat licence preserves the catch and a small rent, but it is not the fleet\'s most profitable arrangement — fewer boats would earn more, and the exercise set computes exactly how many. Policy is a choice of objective: sustain the catch, maximize the fleet\'s income, or protect the pond\'s breeding stock. The instrument is the same licence in every case; the number written on it is the politics.' },
    { kind: 'heading', text: 'Three Failures, One Table' },
    { kind: 'para', text: 'Set the three stories side by side and the census turns into a decision procedure. Ask of any good two questions: is it rival? is it excludable? The answers place it in a box, the box names the failure, and the register names the instrument that repairs it.' },
    { kind: 'para', text: 'The workshop\'s trim is an ordinary rival, excludable good — its failure is a price that ignores a cost it imposes on others. The lamp is non-rival and non-excludable — its failure is a value nobody can collect. The pond\'s fish are rival but non-excludable — its failure is a race to take what nobody can privately hold.' },
    {
      kind: 'table',
      caption: 'The three failures compared',
      head: ['Story', 'Rival?', 'Excludable?', 'Who gains by misbehaving', 'Instrument', 'The number that settled it'],
      rows: [
        ['Workshop smoke', 'yes — the trim is an ordinary good', 'yes', 'the workshop, by ignoring ₹10 a unit of neighbours\' cleaning', 'corrective tax of ₹10', 'Q back from 25 to 20; ₹25 triangle recovered'],
        ['Street lamp', 'no — one beam serves all', 'no', 'each household, by free-riding on others\' payments', 'public provision with a ₹100 tax', '₹6,000 of value for ₹4,000 of cost'],
        ['Village pond', 'yes — fish caught are fish gone', 'no', 'each boat, by fishing before the others do', 'licences capped at 4 boats', 'catch held at 80 kg; ₹4 a boat preserved']
      ]
    },
    { kind: 'para', text: 'One thread runs through the table: in every story the price failed to carry part of the true message. The trim\'s price carried the workshop\'s costs but not the neighbours\'; the lamp had no price at all that could carry forty valuations; the fish had a price but no owner who could enforce it. The remedies do not replace markets — they repair the message. A corrective tax writes the missing cost into the price; public provision writes the missing valuation into a budget; a licence writes the missing ownership into a permit. That is welfare economics in one sentence.' },
    { kind: 'callout', tone: 'insight', title: 'Why the census needed numbers', text: 'The census of Lesson 5.3 could name the failures; only arithmetic could size them. ₹25 a week of smoke, ₹2,000 of unbuilt light, ₹16 of dissipated boat rent — numbers turn "the market fails" into "the market fails by this much", which is what policy actually needs.' },
    { kind: 'callout', tone: 'historical', title: 'Pigou and the tax that bears his name', text: 'The British economist A. C. Pigou set out the modern economics of welfare in 1920 and proposed taxing activities that impose costs on bystanders. A century later, corrective taxes on pollution — carbon taxes and India\'s coal cess among them — still follow his rule: set the tax equal to the marginal external cost.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style: name the instrument and the number', text: 'An externality question wants the tax equal to the external cost and the quantity it restores. A public-good question wants the willingness-to-pay sum against the cost. A commons question wants the fleet size where entry stops and the licence that fixes it. State the instrument, then compute its number — half of the marks live in the number.' },
    {
      kind: 'terms',
      items: [
        { term: 'Marginal external cost', def: 'the cost an action imposes on bystanders at the margin — here ₹10 of cleaning per unit of trim — invisible to the private decision-maker.' },
        { term: 'Social cost', def: 'private cost plus marginal external cost; the curve society should set against demand when valuing an extra unit.' },
        { term: 'Corrective (Pigouvian) tax', def: 'a per-unit tax set equal to the marginal external cost, lifting the private cost curve onto the social one.' },
        { term: 'Deadweight loss of an externality', def: 'the surplus destroyed by units whose social cost exceeds their value; the triangle between the private and social outcomes.' },
        { term: 'Public good', def: 'a good that is non-rival in use and non-excludable once provided, such as a street lamp or national defence.' },
        { term: 'Free-rider problem', def: 'the temptation to conceal one\'s willingness to pay and enjoy the good anyway, which starves voluntary funding of a public good.' },
        { term: 'Willingness-to-pay sum', def: 'the total value of a shared good, found by adding every user\'s maximum payment; the test for providing a public good.' },
        { term: 'Common resource', def: 'a rival good that is non-excludable in access, such as an open pond or an open pasture; prone to overuse.' },
        { term: 'Open access', def: 'a regime where anyone may enter and take from a common resource; entry continues while a newcomer\'s private gain is non-negative.' },
        { term: 'Rent dissipation', def: 'the erosion of a common resource\'s potential profit as free entry competes it down to zero.' },
        { term: 'Licence or quota', def: 'a cap on the number of users or units taken from a common resource, holding use at the sustainable level.' }
      ]
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The workshop\'s uncontrolled output is 25 units and the social optimum is 20. A corrective tax of ₹10 per unit is imposed. The new quantity is:',
          options: [
            '15, because the tax cuts demand',
            '20, because the tax lifts the private cost curve onto the social cost curve',
            '25, because the tax only raises revenue',
            '30, because the neighbourhood cleans more and buys more'
          ],
          answer: 1,
          explain: 'The tax does not touch demand; it adds ₹10 to the seller\'s cost, moving the supply curve from $40 + Q$ to $50 + Q$, which crosses demand exactly at Q = 20 — so (b). Option (a) mistakes the tax for a demand shift; option (c) ignores that incidence changes the quantity; option (d) has the mechanism backwards.'
        },
        {
          q: 'With demand $P = 90 - Q$, private cost $P = 40 + Q$ and an external cost of ₹10 per unit, the deadweight loss of the uncontrolled outcome is:',
          options: [
            '₹25',
            '₹125',
            '₹50',
            '₹10'
          ],
          answer: 0,
          explain: 'The gap between social cost and value at Q = 25 is $75 - 65 = 10$, applied over $25 - 20 = 5$ excess units: DWL = ½ × 5 × 10 = ₹25, so (a). Option (b) multiplies the external cost by the whole quantity instead of the excess; option (c) forgets the half; option (d) is the external cost per unit, not the triangle.'
        },
        {
          q: 'The street lamp costs ₹4,000; each of 40 households values it at ₹150. Why does no household build it privately?',
          options: [
            'Because the lamp is worthless',
            'Because ₹150 < ₹4,000 for each household, and once lit no window can be excluded',
            'Because the sum of values, ₹6,000, is less than the cost',
            'Because street lamps can only be made by the government'
          ],
          answer: 1,
          explain: 'Each household\'s private test fails by a mile — ₹150 against ₹4,000 — and non-excludability removes any hope of collecting from the others, so (b). Option (a) is false: the value is real but collective; option (c) is arithmetically wrong, since 40 × 150 = 6,000 > 4,000; option (d) confuses the remedy with a technical necessity.'
        },
        {
          q: 'In the pond schedule, open-access entry stops at 5 boats because:',
          options: [
            'the total catch falls at 5 boats',
            'each boat\'s catch has fallen to 16 kg, which just covers the ₹16 boat cost',
            'the quota system forbids a sixth boat',
            'the price of fish rises'
          ],
          answer: 1,
          explain: 'The private test is per-boat catch against per-boat cost: at five boats the catch per boat is exactly 16 kg × ₹1 = ₹16, so a sixth boat would fish at a loss, while the fifth still covered itself — (b). Option (a) describes the social view (total catch is flat at 80, not lower), which no entrant weighs; option (c) reverses cause and fix; option (d) is false, the price is assumed constant.'
        },
        {
          q: 'Match the instrument to the failure for the smoke, the lamp and the pond, in that order:',
          options: [
            'tax the lamp, build the pond, licence the smoke',
            'corrective tax on the smoke, public provision of the lamp, licences on the pond',
            'ban all three markets',
            'subsidize all three'
          ],
          answer: 1,
          explain: 'The tax writes the missing external cost into the trim\'s price; public provision collects the ₹6,000 of lamp value that no household can; the licence caps the pond at four boats and holds the 80 kg catch — so (b). Option (a) scrambles the three; a ban (c) destroys the ₹375+ of genuine surplus the market still creates; a subsidy (d) pays people to misbehave.'
        }
      ]
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'A refinery faces demand $P = 120 - 2Q$; its private marginal cost is $P = 20 + 2Q$; each unit imposes ₹12 of river damage. Find the private outcome, the social optimum, the deadweight loss and the corrective tax.',
              solution: [
                'Solve the private outcome: $120 - 2Q = 20 + 2Q$ gives $100 = 4Q$, so $Q = 25$ and $P = 120 - 50 = 70$ rupees.',
                'Take the social cost next: add ₹12 to every unit, so supply becomes $P = 32 + 2Q$.',
                'Set the optimum: $120 - 2Q = 32 + 2Q$ gives $88 = 4Q$, so $Q = 22$ and $P = 120 - 44 = 76$ rupees.',
                'Check the gap at the private quantity: social cost $32 + 2 \\times 25 = 82$ against a value of 70, so each of the $25 - 22 = 3$ excess units wastes ₹12.',
                'Hence DWL $= \\frac{1}{2} \\times 3 \\times 12 = 18$ rupees, and a corrective tax of ₹12 restores $Q = 22$.'
              ],
              answer: 'Private: Q = 25 at ₹70; social optimum: Q = 22 at ₹76; deadweight loss ₹18; corrective tax ₹12.'
            },
            {
              q: 'A hill colony of 200 households wants a footbridge. Each household values it at ₹900 at most; the bridge costs ₹1,50,000. (i) Should it be built? (ii) What is a fair tax per household, and each household\'s net gain? (iii) A private builder instead charges ₹1,500 per household for a key — what goes wrong?',
              solution: [
                'Sum the values first: $200 \\times 900 = 1,80,000$ rupees, which exceeds the ₹$1,50,000$ cost, so the bridge should be built.',
                'Take a fair tax: $1,50,000 \\div 200 = ₹750$ a household.',
                'Now each household nets $900 - 750 = ₹150$, and the colony nets $1,80,000 - 1,50,000 = ₹30,000$.',
                'Check the private builder: a key sells only to households valuing the bridge above ₹1,500, and every household\'s value is ₹900, so nobody buys.',
                'Hence exclusion raises no revenue at all — the bridge goes unbuilt although its total value clears the cost.'
              ],
              answer: 'Build: total value ₹1,80,000 > cost ₹1,50,000; fair tax ₹750 with ₹150 net per household; a ₹1,500 key sells to nobody, since each value is ₹900.'
            },
            {
              q: 'A lake\'s catch per boat for 1 to 6 boats is 50, 42, 36, 30, 26 and 22 kg a day. Fish sell at ₹10 a kg; a boat\'s day costs ₹240. (i) Compute total catch at each fleet size. (ii) Where does open access stop, and why? (iii) Compute fleet profit at each size and find the licence that maximizes it.',
              solution: [
                'Compute totals: $50, 84, 108, 120, 130, 132$ kg for one to six boats.',
                'Take the entry test: a boat joins while its revenue covers ₹240, that is while catch is at least $240 \\div 10 = 24$ kg.',
                'So boats 1–5 pass (26 kg at five boats) and the sixth fails (22 kg): open access stops at 5 boats and 130 kg.',
                'Now fleet profit: $500 - 240 = 260$; $840 - 480 = 360$; $1080 - 720 = 360$; $1200 - 960 = 240$; $1300 - 1200 = 100$; $1320 - 1440 = -120$ rupees.',
                'Hence profit peaks at 2 or 3 boats (₹360); open access instead ends at five boats with rents shrunk to ₹100 and a sixth boat that would fish at a loss.'
              ],
              answer: 'Totals 50, 84, 108, 120, 130, 132 kg; open access stops at 5 boats (per-boat catch 26 kg ≥ 24 kg break-even); fleet profits ₹260, ₹360, ₹360, ₹240, ₹100, −₹120, so the profit-maximizing licence is 2 or 3 boats.'
            }
          ]
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A pesticide plant faces demand $P = 80 - Q$; private marginal cost $P = 20 + Q$; each unit imposes ₹6 of health damage on a nearby village. (i) Find the private and social quantities. (ii) Find the corrective tax and the new price split. (iii) Set out the full welfare ledger before and after the tax, including tax revenue and damage.',
              solution: [
                'Solve the private outcome: $80 - Q = 20 + Q$ gives $Q = 30$ and $P = 50$ rupees.',
                'Take the social optimum: $80 - Q = 26 + Q$ gives $Q = 27$ and $P = 53$ rupees.',
                'Now the tax: ₹6 lifts the private curve to $26 + Q$, so $Q = 27$; buyers pay ₹$53$ and the plant keeps $53 - 6 = ₹47$.',
                'Check the ledger before: CS $= \\frac{1}{2} \\times 30 \\times 30 = 450$; PS $= \\frac{1}{2} \\times 30 \\times 30 = 450$; damage $6 \\times 30 = 180$; net ₹$720$.',
                'Check the ledger after: CS $= \\frac{1}{2} \\times 27 \\times 27 = 364.5$; PS $= \\frac{1}{2} \\times 27 \\times 27 = 364.5$; revenue $6 \\times 27 = 162$; damage $162$; net ₹$729$.',
                'Hence the tax recovers $729 - 720 = ₹9$, exactly the triangle $\\frac{1}{2} \\times 3 \\times 6$.'
              ],
              answer: 'Private Q = 30 at ₹50; optimum Q = 27; a ₹6 tax makes buyers pay ₹53 and the plant keep ₹47; welfare rises from ₹720 to ₹729, recovering the ₹9 deadweight triangle.'
            },
            {
              q: 'A lakeside ward of 10 households considers a small park: 4 households value it at ₹2,000 each and 6 at ₹1,000 each; the park costs ₹12,000. (i) Is it efficient? (ii) An equal tax of ₹1,200 — who refuses? (iii) A club fee of ₹1,500 — who joins, and does it fund the park? (iv) Devise a charge schedule that funds the park without charging anyone above their value.',
              solution: [
                'Sum the values: $4 \\times 2000 + 6 \\times 1000 = ₹14,000$, above the ₹$12,000$ cost, so the park is efficient.',
                'Take the equal tax of ₹$1,200$: the six low-value households refuse, since $1000 < 1200$.',
                'Check the club fee of ₹$1,500$: only the four high-value households would pay, raising $4 \\times 1500 = ₹6,000$, half the cost — the park is not built.',
                'So devise a benefits-based schedule: charge the four ₹$1,500$ each and the six ₹$1,000$ each, raising $6000 + 6000 = ₹12,000$.',
                'Check the burden: the four pay well below their ₹$2,000$ value, the six pay exactly their value, and no household refuses.'
              ],
              answer: 'Efficient: ₹14,000 ≥ ₹12,000; an equal ₹1,200 tax fails the six low-value households; a ₹1,500 fee funds only ₹6,000; charging ₹1,500 to the four and ₹1,000 to the six funds the park exactly with no one charged above value.'
            },
            {
              q: 'For the village pond schedule (boats 1–5 with catch per boat 40, 32, 25, 20, 16 kg; fish ₹1 a kg; boat cost ₹16 a day): (i) compute fleet profit at each fleet size; (ii) which licence maximizes fleet profit? (iii) the ecology minister wants the catch held at its 80 kg peak — which fleet sizes achieve that, and which should the panchayat choose?',
              solution: [
                'Compute fleet profit as total catch minus $16 \\times$ boats: $40 - 16 = 24$; $64 - 32 = 32$; $75 - 48 = 27$; $80 - 64 = 16$; $80 - 80 = 0$ rupees.',
                'Take the maximum: ₹$32$ at 2 boats.',
                'Check the peak-catch options: total catch is 80 kg at both 4 and 5 boats.',
                'Compare them: at 4 boats each boat earns $20 - 16 = ₹4$ (fleet ₹$16$); at 5 boats each earns ₹$0$.',
                'Hence the panchayat issues 4 licences to sustain the catch with a surviving rent, or 2 to maximize income — the objective chooses the number.'
              ],
              answer: 'Fleet profits ₹24, ₹32, ₹27, ₹16, ₹0; profit peaks at 2 boats (₹32); the 80 kg peak is held at 4 or 5 boats, and 4 licences preserve both the catch and a ₹4-a-boat rent.',
              figures: [
                {
                  caption: 'Fleet profit on the pond: ₹24, ₹32, ₹27, ₹16 and ₹0 for one to five boats. The rent-maximizing licence is two boats; the four-boat licence trades ₹16 of that rent for holding the catch at its 80 kg peak.',
                  svg: '<svg viewBox="0 0 380 250" width="100%" role="img" aria-label="Bars of fleet profit for one to five boats, peaking at two boats with ₹32"><g font-family="system-ui, sans-serif"><line x1="40" y1="70" x2="40" y2="205" stroke="#1e293b" stroke-width="1.2"/><line x1="40" y1="205" x2="345" y2="205" stroke="#1e293b" stroke-width="1.6"/><rect x="50" y="115" width="40" height="90" fill="#334155"/><rect x="110" y="85" width="40" height="120" fill="#7c3aed"/><rect x="170" y="103.75" width="40" height="101.25" fill="#334155"/><rect x="230" y="145" width="40" height="60" fill="#334155"/><rect x="290" y="202.5" width="40" height="2.5" fill="#dc2626"/><text x="70" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">₹24</text><text x="130" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">₹32</text><text x="190" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">₹27</text><text x="250" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">₹16</text><text x="310" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">₹0</text><text x="130" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">best licence</text><text x="70" y="224" text-anchor="middle" font-size="10.5" fill="#1e293b">1</text><text x="130" y="224" text-anchor="middle" font-size="10.5" fill="#1e293b">2</text><text x="190" y="224" text-anchor="middle" font-size="10.5" fill="#1e293b">3</text><text x="250" y="224" text-anchor="middle" font-size="10.5" fill="#1e293b">4</text><text x="310" y="224" text-anchor="middle" font-size="10.5" fill="#1e293b">5</text><text x="192" y="242" text-anchor="middle" font-size="10.5" fill="#1e293b">boats</text><text x="14" y="137" text-anchor="middle" font-size="10.5" fill="#1e293b" transform="rotate(-90 14 137)">fleet profit (₹)</text></g></svg>'
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'welfare-and-failure',
  title: 'Welfare and Market Failure: First Pass',
  summary:
    'Consumer and producer surplus as the market\u2019s gain ledger; the deadweight arithmetic of price control and tax; externalities, public goods and information asymmetry named as the failure register; and the government\u2019s first-pass remedies priced.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6],
}
