import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 4: Elasticities at First Pass
 *
 * LESSONS WRITTEN: 4.1 Computing Elasticity, 4.2 The Revenue Test, 4.3 Income and Cross Registers, 4.4 The Time Honesty, 4.5 Percentage Changes and Elasticities, 4.6 Elasticity and Its Applications
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-computing-elasticity',
  number: '4.1',
  title: 'Computing Elasticity',
  concepts: [
    'price elasticity of demand',
    'percentage change as the unit of responsiveness',
    'the absolute-value convention',
    'elastic, inelastic and unit elastic demand',
    'slope versus elasticity',
    'determinants of elasticity',
  ],
  objectives: [
    'Compute the price elasticity of demand from a before-and-after pair of prices and quantities, using percentage changes.',
    'Classify demand as elastic, inelastic or unit elastic, and justify the label with the computed number.',
    'Explain why responsiveness is measured in percentages and why elasticity is not the same thing as slope.',
    'Name the five determinants of price elasticity of demand and give one example of each.',
  ],
  prerequisites: ['fecon-the-demand-law', 'fecon-supply-demand-and-government-policies'],
  blocks: [
    { kind: 'para', text: 'Chapter 3 established the law of demand: price up, quantity demanded down; price down, quantity demanded up. The law tells every seller, tax officer and forecaster the direction of each move, but never its size. A tram operator cutting fares, a finance minister taxing petrol, a cinema re-pricing tickets — all of them need a number, not an arrow. This chapter builds that number, and this lesson is its arithmetic.' },
    { kind: 'para', text: 'The idea is deliberately humble. Nothing here needs anything beyond a straight line and a division. The refinements — how elasticity changes from point to point along a curve, and the symmetric way of measuring percentage changes between two points — belong to lesson 4.5 and are mentioned here only to be postponed. What this lesson delivers is the working habit: see a price move, see the quantity answer, compute one clean ratio, say what it means.' },
    { kind: 'heading', text: 'Why Percentages, Not Rupees or Units' },
    { kind: 'para', text: 'Suppose the price of a movie ticket falls by ₹40 and the price of a motorcycle falls by ₹40. The raw change is identical, yet nobody would call the two markets equally responsive: the ticket\'s price has collapsed by a fifth, the motorcycle\'s has not even noticed. The trouble with raw changes is that they smuggle the base along invisibly. ₹40 out of ₹200 is a landslide; ₹40 out of ₹50,000 is a rounding error.' },
    { kind: 'para', text: 'Percentages put the base back where it belongs, in the denominator, and buy comparability in three directions at once. Across goods: a 20% move means the same thing for tickets, rice and haircuts, each measured against its own base. Across currencies: a 10% rise is 10% whether the price tag reads rupees, dollars or yen, because the units cancel in the division. Across time: a ₹5 rise today and a ₹5 rise twenty years ago can be compared only after each is expressed as a share of the price level of its own day.' },
    { kind: 'para', text: 'There is a fourth, quieter gain: a percentage change is a pure number. It has no rupees, kilograms or litres in it. Slopes, as this lesson will show, are stained by the units they are measured in; percentages rinse the units out. When you finally compute an elasticity of 1.5, that number is not 1.5 rupees or 1.5 units — it is 1.5, the same on every calculator in every country.' },
    { kind: 'callout', tone: 'insight', title: 'A Pure Number', text: 'Elasticity is a ratio of two percentages, so every unit cancels: 1.5 means the same whether the good is measured in kilograms, litres or tickets, and whether prices are quoted in rupees, dollars or yen. This unit-freedom is the whole point of percentage measurement — it is what lets one market be compared with another at all.' },
    { kind: 'example', title: 'The same ₹40 fall, two different worlds', steps: [
      'Take a movie ticket at ₹200: a fall of ₹40 is a change of $\\frac{40}{200}\\times 100 = 20\\%$ of its base.',
      'Take a motorcycle at ₹50,000: the same fall of ₹40 is a change of $\\frac{40}{50{,}000}\\times 100 = 0.08\\%$ of its base.',
      'Compare: as a share of its own base, the ticket\'s cut is $\\frac{20}{0.08} = 250$ times larger than the motorcycle\'s.',
      'Hence the identical rupee change is a seismic event in one market and a speck in the other — which is why responsiveness must be measured as a share, never as a rupee amount.',
    ], answer: 'A ₹40 cut is 20% of the ticket price but only 0.08% of the motorcycle price.' },
    { kind: 'heading', text: 'The Formula for Price Elasticity of Demand' },
    { kind: 'para', text: 'The number we want has a long name and a formal definition, and both are worth memorising, because the definition is the formula and the formula is the definition. Notice, before the formal statement, what it has to accomplish: it must compare quantity\'s percentage answer against price\'s percentage move, and report the comparison as one number.' },
    { kind: 'callout', tone: 'definition', title: 'Price Elasticity of Demand', text: 'The price elasticity of demand for a good is said to be the percentage change in its quantity demanded divided by the percentage change in its price. Its sign is negative for every ordinary demand curve, and its size measures how strongly quantity responds to price.' },
    { kind: 'para', text: 'Thus, $E_d = \\frac{\\%\\Delta Q_d}{\\%\\Delta P}$, quantity on top and price underneath. The symbol $E_d$ is the standard notation, the subscript marking demand; some books write $\\epsilon_d$ or $\\eta_d$ for the same ratio. Read it as a question with its answer attached: price moved by one percent — by how many percent did quantity answer?' },
    { kind: 'equation', latex: 'E_d \\;=\\; \\frac{\\%\\Delta Q_d}{\\%\\Delta P} \\;=\\; \\frac{\\Delta Q / Q}{\\Delta P / P}', note: 'the deltas are measured from the starting price and starting quantity; Δ means "change in".' },
    { kind: 'derivation', title: 'From Raw Changes to the Elasticity Ratio', statement: 'The elasticity, rewritten in terms of the raw changes ΔQ and ΔP, and regrouped into the slope–elasticity bridge used later in this lesson.', steps: [
      { label: 'Define a percentage change', formula: '\\%\\Delta Q = \\frac{\\Delta Q}{Q}\\times 100', explanation: 'A percentage change is the raw change divided by the starting value, scaled to a base of one hundred — the starting value is the base because it is the world the change set out from.' },
      { label: 'Write the same for price', formula: '\\%\\Delta P = \\frac{\\Delta P}{P}\\times 100', explanation: 'Price gets identical treatment: raw change over starting price, scaled by one hundred.' },
      { label: 'Divide the two', formula: 'E_d = \\frac{(\\Delta Q/Q)\\times 100}{(\\Delta P/P)\\times 100}', explanation: 'The two factors of one hundred cancel top and bottom. Elasticity never needed percentage points at all; it is one share divided by another.' },
      { label: 'Regroup the pieces', formula: 'E_d = \\frac{\\Delta Q}{\\Delta P}\\times\\frac{P}{Q}', explanation: 'The same number collected differently: a slope piece (quantity moved per rupee of price) times a level piece (where on the curve the point sits). This regrouped form is the bridge used below.' },
    ], result: 'Thus, $E_d = \\frac{\\Delta Q}{\\Delta P}\\times\\frac{P}{Q}$ — a slope piece times a position piece, and a pure number throughout.' },
    { kind: 'example', title: 'A cinema cuts its weekday ticket price', steps: [
      'Take the starting point: tickets at ₹200, with 100 sold on a weekday evening.',
      'Take the new point: at ₹160 the cinema sells 130 tickets.',
      'Compute the quantity change: $\\frac{130-100}{100}\\times 100 = +30\\%$.',
      'Compute the price change: $\\frac{160-200}{200}\\times 100 = -20\\%$.',
      'Divide: $E_d = \\frac{+30\\%}{-20\\%} = -1.5$.',
      'Hence every one percent of price cut brought one and a half percent of extra custom — a strong, elastic response.',
    ], answer: '$E_d = -1.5$, so $|E_d| = 1.5$: elastic.' },
    { kind: 'para', text: 'Two remarks before moving on. First, the base of each percentage is the starting value — the ₹200 and the 100 tickets — because that is the situation from which the change happened. Second, this is a first-pass convention chosen for simplicity; a symmetric base, which behaves better when the two points are far apart, arrives in lesson 4.5. Until then, every elasticity in this book is computed from the starting point.' },
    { kind: 'formula', name: 'Price elasticity of demand', latex: 'E_d = \\frac{\\%\\Delta Q_d}{\\%\\Delta P}', note: 'compute the two percentage changes first, then divide; keep the sign until a convention is chosen.' },
    { kind: 'heading', text: 'The Sign: An Honest Word About Minus Signs' },
    { kind: 'para', text: 'The cinema\'s elasticity came out negative, and it always will. The law of demand forces the numerator and the denominator to carry opposite signs: price down means quantity up, price up means quantity down. Divide a positive by a negative and the ratio is negative — every time, for every ordinary good. A negative demand elasticity is not a mistake or a special case; it is the arithmetic signature of the demand law itself. A positive elasticity for an ordinary good is a signal to recheck the arithmetic, because one of the two changes has been recorded backwards.' },
    { kind: 'para', text: 'Textbooks handle the guaranteed minus in one of two ways. The signed convention keeps it: the elasticity of the cinema\'s tickets is −1.5. The absolute-value convention drops it: the elasticity is 1.5, said aloud as one point five. Both are honest, because the sign carries no information — the law of demand guarantees it in advance. What matters is discipline: choose one convention at the start of a problem, state it, and keep it to the very end.' },
    { kind: 'callout', tone: 'warn', title: 'One Convention Per Problem', text: 'Never mix conventions inside one problem. The classic slip is ranking: on the number line −2 is smaller than −0.5, yet the good with elasticity −2 is the more elastic one, because its magnitude 2 exceeds 0.5. Under the absolute-value convention the comparison 2 > 0.5 says it cleanly; under the signed convention, compare magnitudes, never the raw signs.' },
    { kind: 'para', text: 'This book uses the absolute-value convention from here to the last chapter: we report $|E_d|$ and read its size against one. When you read another textbook, a newspaper summary or an exam solution, check first which convention it uses — some define elasticity with a built-in minus sign so that the printed number is positive — and translate before comparing.' },
    { kind: 'example', title: 'A kirana store raises the price of salt', steps: [
      'Take the starting point: a one-kilogram packet at ₹20, with 200 packets sold in a month.',
      'Take the new point: at ₹22 the store sells 190 packets.',
      'Compute the quantity change: $\\frac{190-200}{200}\\times 100 = -5\\%$.',
      'Compute the price change: $\\frac{22-20}{20}\\times 100 = +10\\%$.',
      'Divide: $E_d = \\frac{-5\\%}{+10\\%} = -0.5$.',
      'Hence $|E_d| = 0.5$: households trimmed salt purchases by half a percent for every one percent of price rise — a weak, inelastic response.',
    ], answer: '$E_d = -0.5$, so $|E_d| = 0.5$: inelastic.' },
    { kind: 'heading', text: 'Elastic, Inelastic, or Unit: The Three Regimes' },
    { kind: 'para', text: 'Once the number is on the table, everything hangs on its size relative to one. The threshold is one because the two percentages are being compared with each other: if quantity\'s move beats price\'s, demand is doing more than its part; if it falls short, demand is dragging; if they tie, the market sits exactly on the fence. One is the tie score written as a ratio.' },
    { kind: 'para', text: 'The three regimes have fixed names, and the names travel through the rest of economics — through pricing, taxation and every later elasticity in this book. This section computes one example of each, from cinema tickets to salt to a bus pass, and then draws the three regimes as curves, so the numbers can be seen as shapes.' },
    { kind: 'callout', tone: 'definition', title: 'Elastic, Inelastic, Unit Elastic', text: 'Demand is said to be elastic if $|E_d| > 1$, inelastic if $|E_d| < 1$, and unit elastic if $|E_d| = 1$. Thus the regime is set by the size of the quantity response relative to the price move that caused it, in percentage terms.' },
    { kind: 'table', caption: 'The three regimes of demand', head: ['Regime', 'Size of |E_d|', 'Meaning', 'This lesson\'s example'], rows: [
      ['Elastic', 'greater than 1', 'quantity responds more than price, in percentage terms', 'cinema tickets: quantity +30% against price −20%, |E_d| = 1.5'],
      ['Inelastic', 'less than 1', 'quantity responds less than price, in percentage terms', 'salt: quantity −5% against price +10%, |E_d| = 0.5'],
      ['Unit elastic', 'exactly 1', 'the two percentage changes are equal in size', 'bus passes: quantity −10% against price +10%, |E_d| = 1'],
    ] },
    { kind: 'example', title: 'A city raises the price of its monthly bus pass', steps: [
      'Take the starting point: a pass at ₹40, with 50 sold.',
      'Take the new point: at ₹44 the city sells 45 passes.',
      'Compute the quantity change: $\\frac{45-50}{50}\\times 100 = -10\\%$.',
      'Compute the price change: $\\frac{44-40}{40}\\times 100 = +10\\%$.',
      'Divide: $E_d = \\frac{-10\\%}{+10\\%} = -1$, exactly.',
      'Hence $|E_d| = 1$: unit elastic, the knife-edge between the regimes — the quantity response is neither stronger nor weaker than the price move.',
    ], answer: '$|E_d| = 1$: unit elastic.' },
    { kind: 'para', text: 'The figure below draws the three regimes as curves. In the left panel a nearly flat demand curve takes a ten percent price rise and loses thirty percent of its quantity. In the middle panel a steep curve takes the same ten percent rise and sheds only four percent. In the right panel a special curve — a rectangular hyperbola, along which price times quantity never changes — answers every ten percent with exactly ten percent, at every point on it.' },
    { kind: 'figure', caption: 'Three demand curves, three regimes, each labelled with its computed elasticity. Left: a flat curve — a 10% price rise removes 30% of quantity, so |E| = 3, elastic. Middle: a steep curve — the same 10% rise trims only 4% of quantity, so |E| = 0.4, inelastic. Right: a rectangular hyperbola, along which price × quantity is constant — a 10% price rise always meets a 10% quantity fall, so |E| = 1 at every point. Flatness and steepness suggest the regimes; the labels, not the slopes, settle them.', svg: '<svg viewBox="0 0 720 350" width="100%" role="img" aria-label="Three panels: a flat elastic demand curve with computed elasticity 3, a steep inelastic demand curve with elasticity 0.4, and a rectangular hyperbola that is unit elastic with elasticity 1 at every point"><rect x="0" y="0" width="720" height="350" fill="#ffffff"/><text x="121" y="30" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">flat · elastic</text><line x1="30" y1="48" x2="30" y2="285" stroke="#166534" stroke-width="1.6"/><polygon points="26.5,50 33.5,50 30,42" fill="#166534"/><line x1="30" y1="285" x2="212" y2="285" stroke="#166534" stroke-width="1.6"/><polygon points="210,281.5 210,288.5 217,285" fill="#166534"/><text x="37" y="50" font-size="10.5" fill="#166534">P (₹)</text><text x="121" y="300" text-anchor="middle" font-size="10.5" fill="#166534">Q (units)</text><line x1="42" y1="120" x2="198" y2="152" stroke="#0f766e" stroke-width="2.4"/><text x="204" y="156" font-size="11" fill="#0f766e">D</text><text x="121" y="102" text-anchor="middle" font-size="13" font-weight="700" fill="#ea580c">|E| = 3</text><text x="121" y="318" text-anchor="middle" font-size="11" fill="#166534">10% price rise</text><text x="121" y="335" text-anchor="middle" font-size="11" fill="#166534">→ 30% quantity fall</text><text x="366" y="30" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">steep · inelastic</text><line x1="275" y1="48" x2="275" y2="285" stroke="#166534" stroke-width="1.6"/><polygon points="271.5,50 278.5,50 275,42" fill="#166534"/><line x1="275" y1="285" x2="457" y2="285" stroke="#166534" stroke-width="1.6"/><polygon points="455,281.5 455,288.5 462,285" fill="#166534"/><text x="282" y="50" font-size="10.5" fill="#166534">P (₹)</text><text x="366" y="300" text-anchor="middle" font-size="10.5" fill="#166534">Q (units)</text><line x1="315" y1="74" x2="352" y2="250" stroke="#0f766e" stroke-width="2.4"/><text x="358" y="254" font-size="11" fill="#0f766e">D</text><text x="366" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#ea580c">|E| = 0.4</text><text x="366" y="318" text-anchor="middle" font-size="11" fill="#166534">10% price rise</text><text x="366" y="335" text-anchor="middle" font-size="11" fill="#166534">→ 4% quantity fall</text><text x="611" y="30" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">hyperbola · unit elastic</text><line x1="520" y1="48" x2="520" y2="285" stroke="#166534" stroke-width="1.6"/><polygon points="516.5,50 523.5,50 520,42" fill="#166534"/><line x1="520" y1="285" x2="702" y2="285" stroke="#166534" stroke-width="1.6"/><polygon points="700,281.5 700,288.5 707,285" fill="#166534"/><text x="527" y="50" font-size="10.5" fill="#166534">P (₹)</text><text x="611" y="300" text-anchor="middle" font-size="10.5" fill="#166534">Q (units)</text><path d="M 548 84 C 560 185 645 235 700 244" fill="none" stroke="#0f766e" stroke-width="2.4"/><text x="688" y="234" text-anchor="middle" font-size="11" fill="#0f766e">D</text><text x="611" y="66" text-anchor="middle" font-size="13" font-weight="700" fill="#ea580c">|E| = 1 everywhere</text><text x="611" y="318" text-anchor="middle" font-size="11" fill="#166534">10% price rise</text><text x="611" y="335" text-anchor="middle" font-size="11" fill="#166534">→ 10% quantity fall</text></svg>' },
    { kind: 'para', text: 'The next figure runs the same experiment as bar charts, an elastic good and an inelastic good side by side. For the cinema, a twenty percent price cut is answered by a thirty percent surge in tickets. For the salt seller, a ten percent price rise is answered by a five percent trim in packets. The eye sees at once what the ratio computes: the elastic market\'s quantity bars leap; the inelastic market\'s barely stir.' },
    { kind: 'figure', caption: 'A price change and its quantity answer, side by side. Left panel (elastic): the cinema\'s price falls 20%, from ₹200 to ₹160, and weekly tickets jump 30%, from 100 to 130. Right panel (inelastic): the price of salt rises 10%, from ₹20 to ₹22, and monthly packets slip 5%, from 200 to 190. The percentage line under each pair is the comparison the elasticity performs: a quantity response bigger than the price move is elastic; smaller is inelastic.', svg: '<svg viewBox="0 0 720 360" width="100%" role="img" aria-label="Two bar panels: for the elastic cinema the quantity bars respond far more than the price bars move; for inelastic salt the quantity bars barely respond"><rect x="0" y="0" width="720" height="360" fill="#ffffff"/><rect x="292" y="46" width="14" height="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><text x="312" y="58" font-size="11" fill="#166534">before</text><rect x="364" y="46" width="14" height="14" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="384" y="58" font-size="11" fill="#166534">after</text><text x="185" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">Elastic: cinema tickets</text><line x1="30" y1="310" x2="345" y2="310" stroke="#166534" stroke-width="1.5"/><rect x="62" y="120" width="38" height="190" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><rect x="110" y="158" width="38" height="152" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="81" y="112" text-anchor="middle" font-size="11.5" fill="#166534">₹200</text><text x="129" y="150" text-anchor="middle" font-size="11.5" fill="#166534">₹160</text><text x="105" y="328" text-anchor="middle" font-size="11" fill="#166534">price per ticket</text><text x="105" y="346" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">price −20%</text><rect x="205" y="164" width="38" height="146" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><rect x="253" y="120" width="38" height="190" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="224" y="156" text-anchor="middle" font-size="11.5" fill="#166534">100</text><text x="272" y="112" text-anchor="middle" font-size="11.5" fill="#166534">130</text><text x="250" y="328" text-anchor="middle" font-size="11" fill="#166534">tickets per week</text><text x="250" y="346" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16a34a">quantity +30%</text><text x="535" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">Inelastic: table salt</text><line x1="380" y1="310" x2="695" y2="310" stroke="#166534" stroke-width="1.5"/><rect x="412" y="215" width="38" height="95" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><rect x="460" y="206" width="38" height="104" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="431" y="207" text-anchor="middle" font-size="11.5" fill="#166534">₹20</text><text x="479" y="198" text-anchor="middle" font-size="11.5" fill="#166534">₹22</text><text x="455" y="328" text-anchor="middle" font-size="11" fill="#166534">price per packet</text><text x="455" y="346" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16a34a">price +10%</text><rect x="555" y="120" width="38" height="190" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><rect x="603" y="130" width="38" height="180" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="574" y="112" text-anchor="middle" font-size="11.5" fill="#166534">200</text><text x="622" y="122" text-anchor="middle" font-size="11.5" fill="#166534">190</text><text x="590" y="328" text-anchor="middle" font-size="11" fill="#166534">packets per month</text><text x="590" y="346" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">quantity −5%</text></svg>' },
    { kind: 'para', text: 'Notice, too, what the bars quietly admit: no good is elastic or inelastic in the abstract. The regime is a property of the market and the moment — of how many substitutes wait nearby, of how narrow the category is, of how much time buyers have. Those forces have names, and the last section of this lesson collects them. First, one more piece of apparatus: the difference between elasticity and slope.' },
    { kind: 'callout', tone: 'insight', title: 'Why the Threshold Is Exactly One', text: 'Elasticity compares two percentage changes with each other, so the fence sits where they tie. |E| = 1 does not mean one unit per rupee — it means quantity\'s percentage response exactly equals price\'s percentage move. The number one is just the tie score written as a ratio.' },
    { kind: 'heading', text: 'Slope Is Not Elasticity' },
    { kind: 'para', text: 'It is tempting to read elasticity straight off a curve\'s tilt: flat means elastic, steep means inelastic. As a first impression it is serviceable, and the first figure leaned that way. As a definition it is wrong, for two independent reasons. The first is units. A slope is a physical object: so many rupees per unit of the good. Measure rice in kilograms instead of quintals and every slope on the diagram shatters into a hundred pieces, while no percentage — and therefore no elasticity — moves at all.' },
    { kind: 'para', text: 'The second reason is position. The bridge formula from the derivation above writes elasticity as a slope piece times a level piece, $E_d = \\frac{\\Delta Q}{\\Delta P}\\times\\frac{P}{Q}$, and the level piece changes as you walk along a curve even when the slope piece never does. A straight line has one slope everywhere — that is what straight means — yet $P/Q$ is large near the top of the line and small near the bottom. Same slope, different elasticities: the two are not the same object.' },
    { kind: 'derivation', title: 'Why a Straight Line Changes Elasticity', statement: 'Show that a linear demand curve has the same slope at every point, yet a different elasticity at every point.', steps: [
      { label: 'Start from the bridge', formula: 'E_d = \\frac{\\Delta Q}{\\Delta P}\\times\\frac{P}{Q}', explanation: 'Elasticity is the slope-inverse multiplied by the price–quantity ratio at the point where it is computed.' },
      { label: 'Hold the slope fixed', formula: '\\frac{\\Delta Q}{\\Delta P} = -\\frac{1}{2} \\quad \\text{on} \\; P = 100 - 2Q', explanation: 'On this book\'s standing demand line, every rupee of price removes half a unit of quantity, at every point without exception.' },
      { label: 'Walk the level ratio', formula: '\\frac{P}{Q}: \\; \\frac{80}{10} = 8 \\;\\to\\; \\frac{60}{20} = 3 \\;\\to\\; \\frac{20}{40} = \\frac{1}{2}', explanation: 'Three points on the same line: price ₹80 with quantity 10, the equilibrium pair ₹60 and 20, then price ₹20 with quantity 40. The ratio collapses from 8 to a half.' },
      { label: 'Multiply at each point', formula: 'E_d: \\; -4 \\;\\to\\; -1.5 \\;\\to\\; -0.25', explanation: 'One slope everywhere, three different elasticities: strongly elastic near the top, elastic at the equilibrium, inelastic near the bottom.' },
    ], result: 'Along the straight demand $P = 100 - 2Q$, elasticity runs from $-4$ near the top to $-0.25$ near the bottom: constant slope, changing elasticity. Where the line crosses unit elastic, and the full point-by-point tour, is lesson 4.5\'s business.' },
    { kind: 'example', title: 'The same demand measured in two units', steps: [
      'Take a demand written as $Q = 100 - P$, price in rupees and quantity in pencils: at ₹40, $Q = 60$ pencils.',
      'Compute the elasticity there: $E_d = (-1)\\times\\frac{40}{60} = -\\frac{2}{3}$.',
      'Re-write the same demand in dozens: $q = \\frac{100}{12} - \\frac{P}{12}$, slope-inverse $-\\frac{1}{12}$, and at ₹40 the quantity is 5 dozen.',
      'Compute again: $E_d = -\\frac{1}{12}\\times\\frac{40}{5} = -\\frac{2}{3}$.',
      'Hence the slope fell from $-1$ to $-\\frac{1}{12}$ — twelve times shallower — while the elasticity did not move. Slope belongs to the units; elasticity belongs to the behaviour.',
    ], answer: 'Both measurements give $E_d = -\\frac{2}{3}$; only the slope changed.' },
    { kind: 'formula', name: 'Slope–elasticity bridge', latex: 'E_d = \\frac{\\Delta Q}{\\Delta P}\\times\\frac{P}{Q}', note: 'converts a curve\'s slope and a chosen point on it into the elasticity at that point; the slope alone can never do it.' },
    { kind: 'para', text: 'Keep the first impression, but keep it on a leash. Flatness hints at elasticity and steepness hints at rigidity, other things equal — near the top of a demand curve the hint and the number agree loudly, near the bottom hardly at all. When a question asks whether demand is elastic, the answer must come from a ratio of percentages, never from protractor work on the diagram. The next section explains why the ratio lands where it does.' },
    { kind: 'heading', text: 'What Makes Demand Elastic? Five Determinants' },
    { kind: 'para', text: 'Why should cinema tickets stretch and salt sit still? Elasticity is not a personality trait of a good; it is the combined result of a handful of market circumstances, each pulling in its own direction. Five determinants do most of the work, and each is best remembered as a one-line story with a familiar example.' },
    { kind: 'para', text: 'For example, take the five stories one at a time:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      'Closeness of substitutes — one brand of biscuits sits on a shelf between rival brands at arm\'s reach, so a small price rise sends buyers across the aisle: elastic. Insulin has no substitute worth the name at any price: inelastic.',
      'Breadth of the category — food as a whole is inelastic, because meals must happen whatever prices do; ice cream is more elastic, because a cheaper dessert will do; one brand of vanilla ice cream is more elastic still, because the shelf itself supplies the alternatives.',
      'Time horizon — in the week after a petrol price rise, commutes barely change, so demand measures inelastic; a year on, households carpool, switch to two-wheelers and move closer to work, and the same good measures far more elastic. Lesson 4.4 takes this determinant up in full.',
      'Share of the budget — a ₹5 rise in the price of a matchbox is too small for a household to notice, so demand barely responds; a ₹5,000 rise in the price of a motorcycle is a month\'s income, and buyers respond sharply. Big-ticket items lean elastic.',
      'Necessity versus luxury — a life-saving medicine is bought at nearly any price, so its demand is inelastic; a cruise holiday is postponed the moment it gets dearer, so its demand leans elastic.',
    ] },
    { kind: 'para', text: 'Two cautions keep the list honest. First, the determinants are forces with directions, not guarantees: they can pull against each other, and the final number is an empirical matter — measured, not decreed. Second, elasticity is local: salt may be inelastic between ₹20 and ₹22 and behave differently at ₹200. The determinants explain tendencies; the arithmetic delivers the verdict.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-Style Tip: Name the Determinant', text: 'When an exam-style question asks why demand for a good is elastic or inelastic, it wants the determinant named, not the label restated. "Demand for the soft-drink brand is elastic because close substitutes sit on the same shelf" earns the mark; "it is elastic because its elasticity is high" earns none.' },
    { kind: 'callout', tone: 'historical', title: 'Marshall\'s Word', text: 'The term elasticity of demand entered economics with Alfred Marshall\'s Principles of Economics of 1890. Marshall defined it exactly as this lesson does — the percentage change in quantity demanded divided by the percentage change in price — and he insisted on percentages for this lesson\'s opening reason: only a pure number lets one market be compared with another. The name stuck, and so did the measure.' },
    { kind: 'heading', text: 'Where This Leads' },
    { kind: 'para', text: 'Take stock. Responsiveness is measured in percentages so that goods, currencies and years can be compared. Price elasticity of demand divides the quantity percentage by the price percentage; the sign is negative by construction and is usually reported as a size; the size is read against one as elastic, inelastic or unit elastic; slope is not elasticity; and five determinants explain where a market\'s number lands.' },
    { kind: 'para', text: 'That apparatus is enough to answer a very practical next question: what happens to a seller\'s takings when the price moves? That is the revenue test of lesson 4.2, and it turns this lesson\'s arithmetic into a pricing instrument. Two later lessons build on the same number — lesson 4.4 widens the time horizon, and lesson 4.5 returns to the straight line to measure elasticity honestly at every point along it.' },
    { kind: 'terms', items: [
      { term: 'Price elasticity of demand', def: 'the percentage change in quantity demanded divided by the percentage change in price; the standard first measure of how strongly demand responds to price.' },
      { term: 'Percentage change', def: 'the raw change divided by the starting value, scaled to a base of one hundred; the common currency in which all elasticities are measured.' },
      { term: 'Elastic demand', def: 'demand whose price elasticity exceeds one in size: quantity responds more than price, in percentage terms.' },
      { term: 'Inelastic demand', def: 'demand whose price elasticity is below one in size: quantity responds less than price, in percentage terms.' },
      { term: 'Unit elastic demand', def: 'demand whose price elasticity is exactly one in size: the quantity response matches the price move, in percentage terms.' },
      { term: 'Absolute-value convention', def: 'reporting elasticity as a positive size by dropping the minus sign the law of demand guarantees; pick one convention per problem and keep it.' },
      { term: 'Unit-free measure', def: 'a number that does not change when the units of measurement change; elasticity is unit-free, slope is not.' },
      { term: 'Slope of a demand curve', def: 'the change in price divided by the change in quantity along the curve, in rupees per unit; related to, but never the same as, elasticity.' },
      { term: 'Determinants of elasticity', def: 'the forces that set a market\'s responsiveness: closeness of substitutes, breadth of the category, time horizon, budget share, and necessity versus luxury.' },
      { term: 'Closeness of substitutes', def: 'how easily buyers can switch to an alternative; the closer the substitutes, the more elastic demand tends to be.' },
    ] },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'A streaming service raises its monthly price from ₹400 to ₹440 and loses 20% of its subscribers. Under the absolute-value convention, the price elasticity of demand for the service is', options: ['0.5', '2', '4', '20'], answer: 1, explain: 'The price rose by 40 on a base of 400, which is +10%; quantity fell by 20%. The elasticity size is 20 divided by 10, which is 2. 0.5 inverts the division, putting price over quantity; 4 and 20 mistake raw numbers and doubled quantities for the ratio of percentages.' },
      { q: 'A student reports a demand elasticity of −0.4 and concludes the good is elastic, "because −0.4 is bigger than −1". The error is that', options: ['there is no error; on the number line −0.4 is greater than −1, so the demand is elastic', 'regimes compare sizes, and a size of 0.4 is below one, so the demand is inelastic', 'a price rise must produce a positive elasticity, so the −0.4 itself is wrong', 'no demand elasticity can lie between −1 and 0'], answer: 1, explain: 'Regimes are set by the size of the elasticity: 0.4 is below one, so the quantity response is weaker than the price move and demand is inelastic. The minus sign is guaranteed by the law of demand and is never itself an error; elasticities between −1 and 0 are the everyday inelastic cases; and reading "bigger" off the number line confuses signed order with size.' },
      { q: 'A straight-line demand curve has the same slope at every point. As price falls along the line, the elasticity of demand', options: ['stays constant, because the slope is constant', 'changes from point to point, because the ratio of price to quantity changes', 'reaches zero exactly halfway down the line', 'has no value at any point of a straight line'], answer: 1, explain: 'The bridge multiplies the constant slope-inverse by the ratio of price to quantity, and that ratio is large near the top of the line and small near the bottom, so elasticity changes from point to point. Halfway down is where it passes through unit elastic, not zero; and every point of a straight line has a perfectly definite elasticity — the full tour is lesson 4.5.' },
      { q: 'Which of these goods is most likely to have ELASTIC demand?', options: ['table salt', 'one particular brand of instant noodles', 'the electricity used by a hospital', 'petrol in the week right after a price rise'], answer: 1, explain: 'The noodle brand sits on a shelf between close substitutes, so a small price rise sends buyers to rivals — the substitutes determinant at work. Salt has no close substitute and takes a tiny budget share; hospital electricity is a necessity without substitutes; and the immediate response to a petrol rise is small because adjustment takes time — the time horizon that lesson 4.4 develops.' },
      { q: 'The price of a good rises from ₹50 to ₹55 and quantity demanded falls from 300 to 294. Demand is', options: ['elastic, because quantity fell when price rose', 'inelastic, because the 2% quantity fall is smaller than the 10% price rise', 'unit elastic, because both changes are whole numbers', 'not classifiable without the midpoint method'], answer: 1, explain: 'Price rose by 5 on a base of 50, which is +10%; quantity fell by 6 on a base of 300, which is −2%; the elasticity size is 0.2, well below one, so demand is inelastic. The direction of the moves is just the law of demand and settles nothing about size; whole numbers are irrelevant; and classification needs only the comparison of the two percentages — the midpoint method of lesson 4.5 refines how they are measured, not whether 2% is smaller than 10%.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A city bus operator raises the fare from ₹25 to ₹30, and weekly ridership falls from 4,000 to 3,600. Compute the price elasticity of demand and classify it.', solution: [
          'Take the starting values: fare ₹25 and 4,000 riders a week.',
          'Compute the price change: $\\frac{30-25}{25}\\times 100 = +20\\%$.',
          'Compute the ridership change: $\\frac{3{,}600-4{,}000}{4{,}000}\\times 100 = -10\\%$.',
          'Divide: $E_d = \\frac{-10\\%}{+20\\%} = -0.5$.',
          'Hence $|E_d| = 0.5 < 1$: riders respond, but by less than the price move, so demand is inelastic.',
        ], answer: '$|E_d| = 0.5$: inelastic.', figures: [
          { caption: 'The fare bars rise from ₹25 to ₹30 (a 20% rise) while the ridership bars fall from 4,000 to 3,600 (only a 10% fall): the quantity response is proportionately smaller, so demand on this route is inelastic.', svg: '<svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Two bar pairs: the fare rises 20 percent from Rs 25 to Rs 30 while ridership falls only 10 percent from 4000 to 3600"><rect x="0" y="0" width="360" height="240" fill="#ffffff"/><rect x="236" y="14" width="12" height="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/><text x="252" y="24" font-size="10.5" fill="#166534">before</text><rect x="292" y="14" width="12" height="12" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3"/><text x="308" y="24" font-size="10.5" fill="#166534">after</text><line x1="25" y1="210" x2="340" y2="210" stroke="#166534" stroke-width="1.5"/><rect x="52" y="115" width="30" height="95" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/><rect x="92" y="96" width="30" height="114" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3"/><text x="67" y="107" text-anchor="middle" font-size="11" fill="#166534">₹25</text><text x="107" y="88" text-anchor="middle" font-size="11" fill="#166534">₹30</text><text x="87" y="228" text-anchor="middle" font-size="11" fill="#166534">fare +20%</text><rect x="210" y="60" width="30" height="150" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/><rect x="250" y="75" width="30" height="135" fill="#ffedd5" stroke="#ea580c" stroke-width="1.3"/><text x="225" y="52" text-anchor="middle" font-size="11" fill="#166534">4,000</text><text x="265" y="67" text-anchor="middle" font-size="11" fill="#166534">3,600</text><text x="248" y="228" text-anchor="middle" font-size="11" fill="#166534">riders −10%</text></svg>' },
        ] },
        { q: 'A cinema cuts its weekend ticket price from ₹300 to ₹270 and weekly sales rise from 500 to 650. Compute the elasticity and classify it.', solution: [
          'Take the starting values: ₹300 and 500 tickets.',
          'Compute the price change: $\\frac{270-300}{300}\\times 100 = -10\\%$.',
          'Compute the sales change: $\\frac{650-500}{500}\\times 100 = +30\\%$.',
          'Divide: $E_d = \\frac{+30\\%}{-10\\%} = -3$.',
          'Hence $|E_d| = 3 > 1$: buyers respond three percent for every one percent of price, so demand is elastic.',
        ], answer: '$|E_d| = 3$: elastic.' },
        { q: 'The price of a daily newspaper rises from ₹5 to ₹6 and circulation falls from 800 to 760 copies. Compute the elasticity, classify it, and name the determinant that most plausibly explains the answer.', solution: [
          'Take the starting values: ₹5 and 800 copies.',
          'Compute the price change: $\\frac{6-5}{5}\\times 100 = +20\\%$.',
          'Compute the quantity change: $\\frac{760-800}{800}\\times 100 = -5\\%$.',
          'Divide: $E_d = \\frac{-5\\%}{+20\\%} = -0.25$.',
          'Hence $|E_d| = 0.25$: inelastic.',
          'Now, the determinant: a newspaper takes a tiny share of the daily budget and is a habit with few same-morning substitutes — exactly the profile that shows up inelastic.',
        ], answer: '$|E_d| = 0.25$: inelastic; small budget share and habit are the plausible determinants.' },
      ] },
      { level: 'L2', questions: [
        { q: 'This book\'s standing market has demand $P = 100 - 2Q$, and its equilibrium sits at a price of ₹60 with 20 units. Using the slope–elasticity bridge, compute the elasticity of demand at the equilibrium and classify it.', solution: [
          'Write the demand in quantity form: $Q = 50 - \\frac{1}{2}P$.',
          'Take the slope-inverse: $\\frac{\\Delta Q}{\\Delta P} = -\\frac{1}{2}$.',
          'Take the level ratio at the equilibrium: $\\frac{P}{Q} = \\frac{60}{20} = 3$.',
          'Multiply: $E_d = -\\frac{1}{2}\\times 3 = -1.5$.',
          'Hence $|E_d| = 1.5 > 1$: at its equilibrium, the standing market\'s demand is elastic.',
        ], answer: '$E_d = -1.5$ at $(P, Q) = (60, 20)$: elastic.' },
        { q: 'The demand for pencils is $Q = 100 - P$, with price in rupees and quantity in pencils. A student computes the elasticity at ₹40 and gets $-\\frac{2}{3}$. Her friend insists the answer must change if quantity is counted in dozens instead of pencils. Carry out both computations and say who is right.', solution: [
          'Take the pencils version: slope-inverse $-1$, and at $P = 40$ the quantity is $Q = 60$, so $E_d = (-1)\\times\\frac{40}{60} = -\\frac{2}{3}$.',
          'Take the dozens version: $q = \\frac{100}{12} - \\frac{P}{12}$, slope-inverse $-\\frac{1}{12}$, and at $P = 40$ the quantity is 5 dozen.',
          'Compute: $E_d = -\\frac{1}{12}\\times\\frac{40}{5} = -\\frac{2}{3}$.',
          'So the friend is right that the slope changes — from $-1$ to $-\\frac{1}{12}$ — and wrong that the elasticity does.',
          'Hence both workers land on the same number: percentages cancel the units, and elasticity is a property of the behaviour, not of the measuring stick.',
        ], answer: 'Both computations give $E_d = -\\frac{2}{3}$; only the slope changed with the units.' },
        { q: 'Three goods each see a 10% price rise. Quantities respond as follows: a life-saving drug falls from 400 to 392 doses; a city\'s electricity use falls from 400 to 380 units; one brand of soft drink falls from 400 to 300 bottles. Compute $|E_d|$ for each good, classify each, and match each number to its good with a reason.', solution: [
          'Take the common price move: $+10\\%$ for all three goods.',
          'Compute the drug: $\\frac{392-400}{400}\\times 100 = -2\\%$, so $|E_d| = 0.2$: inelastic.',
          'Compute the electricity: $\\frac{380-400}{400}\\times 100 = -5\\%$, so $|E_d| = 0.5$: inelastic.',
          'Compute the soft drink: $\\frac{300-400}{400}\\times 100 = -25\\%$, so $|E_d| = 2.5$: elastic.',
          'Match by determinant: the drug is a necessity with no substitute, the most rigid of the three, so it takes the smallest number, 0.2; electricity can be economised on a little, so it takes 0.5; the soft-drink brand sits between close substitutes, so it takes the elastic 2.5.',
        ], answer: 'Drug: $|E_d| = 0.2$; electricity: $|E_d| = 0.5$ (both inelastic); soft-drink brand: $|E_d| = 2.5$ (elastic).' },
      ] },
    ] },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-revenue-test',
  number: '4.2',
  title: 'The Revenue Test',
  concepts: [
    'total revenue',
    'the revenue test',
    'price effect and quantity effect',
    'the revenue rectangle',
    'elasticity and pricing',
    'revenue versus profit',
  ],
  objectives: [
    'Compute total revenue before and after a price change, and state the direction of the change.',
    'Apply the revenue test to classify demand as elastic, inelastic or unit elastic from the register alone.',
    'Show a revenue change as the net of a price-effect strip and a quantity-effect strip in a rectangle diagram.',
    'Explain why the revenue test speaks for revenue and not for profit, and where costs enter.',
  ],
  prerequisites: ['fecon-computing-elasticity'],
  blocks: [
    { kind: 'para', text: 'Lesson 4.1 produced a number that no customer ever sees and no cashier ever rings up. Elasticity lives in the economist\'s notebook; the seller lives with the day\'s takings. Happily, the two are welded together: the size of an elasticity is written, almost mechanically, into what happens to a seller\'s total revenue when the price moves. This lesson makes that connection explicit and turns it into an instrument — the revenue test — that a cinema manager, a bus operator or a kirana shopkeeper runs, knowingly or not, every time a price is changed.' },
    { kind: 'para', text: 'The plan is short. Define total revenue. Watch what a price rise does to it under each of the three regimes from lesson 4.1. See the same story as rectangles under the demand curve. Work two full numerical cases, one elastic and one inelastic. Then read the test at work in the world — fare cuts, festival discounts, a shopkeeper\'s instinct — and close with the caveat that keeps the test honest: revenue is not profit.' },
    { kind: 'heading', text: 'Total Revenue: The Seller\'s Test Strip' },
    { kind: 'para', text: 'A chemist dips a test strip into a solution and reads off the acidity; a seller changes a price and reads the week\'s takings. For the reading to mean anything, the takings need a precise definition, and it could hardly be simpler: what the buyers paid, in full. Multiply the price by the quantity and the product is the seller\'s total revenue.' },
    { kind: 'para', text: 'Why should a lesson about elasticity open with a bookkeeping line? Because the register is where elasticity becomes visible. No cinema manager can see that the elasticity of evening tickets is 1.5; every cinema manager can see that a price change moved the week\'s takings. The mapping between the two is so tight that each can be read off the other — and that mapping is the revenue test this lesson builds.' },
    { kind: 'callout', tone: 'definition', title: 'Total Revenue', text: 'A seller\'s total revenue is said to be the total payment received from buyers for the quantity sold: the price per unit times the number of units sold. Thus it is the whole inflow from sales, before any cost is deducted.' },
    { kind: 'para', text: 'Thus, $TR = P \\times Q$: at our standing market\'s equilibrium of ₹60 and 20 units, total revenue is $60\\times 20 = ₹1{,}200$ per period. Two readings of the formula are worth fixing now. Revenue is a flow — so much per day, per week, per show — and every test in this lesson compares two flows at two prices. And revenue is not earnings: not one rupee of cost has left the picture yet, a point this lesson will insist on at the end.' },
    { kind: 'equation', latex: 'TR = P \\times Q', note: 'price per unit times units sold per period, in rupees per period.' },
    { kind: 'para', text: 'Watch the same market at a second price to see the strip in use. At the equilibrium price of ₹60 the sellers take in ₹1,200 a period; had the demand and supply of chapter 3 cleared at ₹50 instead, they would take in $50\\times 25 = ₹1{,}250$. Same demand curve, two prices, two different takings — and, as this lesson will show, the direction of the difference is a verdict on elasticity.' },
    { kind: 'formula', name: 'Total revenue', latex: 'TR = P \\times Q', note: 'compute it before and after any price change; the direction of the change is the revenue test.' },
    { kind: 'heading', text: 'The Test: Raise the Price and Watch Revenue' },
    { kind: 'para', text: 'Change a price and total revenue is pulled by two forces in opposite directions. The price effect: every unit still sold now earns more after a rise, less after a cut, so it pushes revenue the way the price moved. The quantity effect: fewer units are sold after a rise, more after a cut, so it pushes revenue the opposite way. The net is a tug of war, and the winner is decided by exactly the comparison lesson 4.1 set up: which percentage change is larger, the quantity\'s or the price\'s.' },
    { kind: 'para', text: 'That is the whole test. If demand is elastic, quantity moves more than price in percentage terms, the quantity effect dominates, and a price rise cuts revenue while a price cut lifts it. If demand is inelastic, the price effect dominates, and a rise lifts revenue while a cut drops it. If demand is unit elastic, the two percentage changes offset exactly and revenue ignores price altogether — no move helps, no move hurts.' },
    { kind: 'callout', tone: 'theorem', title: 'The Revenue Test', text: 'When demand is elastic, a price rise lowers total revenue and a price cut raises it. When demand is inelastic, a price rise raises total revenue and a price cut lowers it. When demand is unit elastic, total revenue is the same at every price. The regime of demand, and nothing else, decides which way a price change moves the register.' },
    { kind: 'table', caption: 'What a price change does to total revenue, regime by regime', head: ['Demand regime', 'Price rises', 'Price falls', 'Why'], rows: [
      ['Elastic, size above 1', 'revenue falls', 'revenue rises', 'quantity responds more than price, so the quantity effect wins'],
      ['Inelastic, size below 1', 'revenue rises', 'revenue falls', 'quantity responds less than price, so the price effect wins'],
      ['Unit elastic, size exactly 1', 'revenue unchanged', 'revenue unchanged', 'the two percentage changes offset exactly'],
    ] },
    { kind: 'para', text: 'Read the table column-wise as well as row-wise. Reverse the direction of the price move and every verdict reverses with it: what a rise does to an elastic good\'s revenue, a cut does to an inelastic good\'s. The symmetry is what makes the test usable from either experiment — a seller can learn the regime from a rise or from a cut, whichever the market happens to run.' },
    { kind: 'derivation', title: 'Why Elasticity Decides the Sign', statement: 'The revenue change from a price rise, split into a price effect and a quantity effect, and the condition under which each wins.', steps: [
      { label: 'Write the change', formula: '\\Delta TR = P_2Q_2 - P_1Q_1', explanation: 'Compare revenue after the move, $P_2Q_2$, with revenue before it, $P_1Q_1$.' },
      { label: 'Add and subtract a bridge', formula: '\\Delta TR = (P_2-P_1)Q_2 + P_1(Q_2-Q_1)', explanation: 'Insert $P_1Q_2$ once with a plus and once with a minus: nothing changes, but the expression splits into two named pieces.' },
      { label: 'Name the pieces', formula: '\\Delta TR = (P_2-P_1)\\,Q_2 \\; - \\; (Q_1-Q_2)\\,P_1', explanation: 'After a price rise, the first piece is the extra rupees on every unit still sold — the price effect, a gain. The second is the old price earned by the units lost — the quantity effect, a sacrifice.' },
      { label: 'Bring in elasticity', formula: '|E_d| > 1 \\quad\\Rightarrow\\quad |\\Delta Q / Q| > |\\Delta P / P|', explanation: 'Elastic demand means the percentage quantity response beats the percentage price move, which makes the sacrificed strip bigger than the gained strip.' },
    ], result: 'Thus a price rise raises revenue exactly when demand is inelastic ($|E_d| < 1$), lowers it when demand is elastic ($|E_d| > 1$), and leaves it unchanged at the unit-elastic boundary ($|E_d| = 1$).' },
    { kind: 'para', text: 'Walk the three cases with small numbers to feel the mechanism. Elastic: price up ten percent, quantity down twenty — the lost custom outweighs the extra takings per unit, revenue falls. Inelastic: price up ten percent, quantity down five — the extra takings on nearly all the old custom outweigh the small loss, revenue rises. Unit: price up ten percent, quantity down ten — a perfect tie, revenue stands still. The next sections pour real numbers into exactly this arithmetic, twice over.' },
    { kind: 'heading', text: 'The Rectangle Geometry' },
    { kind: 'para', text: 'A demand diagram can show the tug of war rather than merely report it. At any point on a demand curve, total revenue is a rectangle: height equal to the price, width equal to the quantity sold, area equal to their product. Move the price and the rectangle changes its two sides in opposite directions — a rise makes it taller and narrower, a cut shorter and wider. Whether the area grows, shrinks or holds is exactly the revenue test, drawn instead of computed.' },
    { kind: 'para', text: 'The figure below runs the experiment on the standing demand curve, $P = 100 - 2Q$. The seller starts at A, selling 20 units at ₹60: a rectangle ₹60 tall by 20 wide, area ₹1,200. Raising the price to ₹70 climbs the curve to B, where only 15 units sell: a rectangle ₹70 by 15, area ₹1,050. The two rectangles share a large common region; what differ are two strips. The gain strip — the extra ₹10 on each of the 15 surviving units — is worth ₹150. The loss strip — the ₹60 no longer earned on each of the 5 departed units — is worth ₹300. The loss is twice the gain, and revenue falls by ₹150.' },
    { kind: 'figure', caption: 'A price rise on elastic demand shrinks the revenue rectangle. Moving up the standing demand curve from A (₹60, 20 units) to B (₹70, 15 units): the green strip is the price effect (₹10 more on each of the 15 units still sold: +₹150), the red strip is the quantity effect (₹60 forgone on each of the 5 units no longer sold: −₹300). The loss strip is twice the gain strip, so revenue falls from ₹1,200 to ₹1,050 — exactly what an elasticity of 1.5 predicts.', svg: '<svg viewBox="0 0 720 400" width="100%" role="img" aria-label="Revenue rectangle diagram: raising the price from 60 rupees to 70 rupees on the standing demand curve shrinks the revenue rectangle from 1200 to 1050 rupees"><rect x="0" y="0" width="720" height="400" fill="#ffffff"/><line x1="70" y1="330" x2="70" y2="46" stroke="#166534" stroke-width="1.6"/><polygon points="66.5,48 73.5,48 70,40" fill="#166534"/><line x1="70" y1="330" x2="688" y2="330" stroke="#166534" stroke-width="1.6"/><polygon points="684,326.5 684,333.5 692,330" fill="#166534"/><text x="78" y="44" font-size="11" fill="#166534">P (₹)</text><text x="686" y="348" text-anchor="end" font-size="11" fill="#166534">Q (units)</text><rect x="70" y="150" width="360" height="180" fill="none" stroke="#166534" stroke-width="1.6" stroke-dasharray="7 5"/><rect x="70" y="120" width="270" height="210" fill="none" stroke="#166534" stroke-width="1.8"/><rect x="70" y="120" width="270" height="30" fill="#16a34a" fill-opacity="0.22" stroke="#16a34a" stroke-width="1.3"/><rect x="340" y="150" width="90" height="180" fill="#dc2626" fill-opacity="0.15" stroke="#dc2626" stroke-width="1.3"/><line x1="160" y1="60" x2="610" y2="210" stroke="#0f766e" stroke-width="2.4"/><circle cx="430" cy="150" r="4.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.4"/><circle cx="340" cy="120" r="4.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.4"/><text x="390" y="58" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">price up ₹10 on elastic demand: the revenue rectangle shrinks</text><text x="348" y="112" font-size="11.5" font-weight="700" fill="#166534">B (15 units, ₹70)</text><text x="438" y="205" font-size="11.5" font-weight="700" fill="#166534">A (20 units, ₹60)</text><text x="95" y="285" font-size="11.5" font-weight="700" fill="#ea580c">after: 15 × ₹70 = ₹1,050</text><text x="95" y="305" font-size="11.5" fill="#166534">before: 20 × ₹60 = ₹1,200</text><text x="205" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">+₹150 (₹10 × 15)</text><text x="385" y="240" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">−₹300</text><text x="385" y="258" text-anchor="middle" font-size="10.5" fill="#dc2626">(5 × ₹60)</text><text x="600" y="104" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c">net: revenue −₹150</text><text x="600" y="122" text-anchor="middle" font-size="11" fill="#166534">(+150 − 300)</text><text x="490" y="134" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f766e">D: P = 100 − 2Q</text><line x1="64" y1="120" x2="70" y2="120" stroke="#166534" stroke-width="1.3"/><line x1="64" y1="150" x2="70" y2="150" stroke="#166534" stroke-width="1.3"/><text x="62" y="124" text-anchor="end" font-size="11" fill="#166534">₹70</text><text x="62" y="154" text-anchor="end" font-size="11" fill="#166534">₹60</text><line x1="340" y1="330" x2="340" y2="336" stroke="#166534" stroke-width="1.3"/><line x1="430" y1="330" x2="430" y2="336" stroke="#166534" stroke-width="1.3"/><text x="340" y="350" text-anchor="middle" font-size="11" fill="#166534">15</text><text x="430" y="350" text-anchor="middle" font-size="11" fill="#166534">20</text></svg>' },
    { kind: 'para', text: 'Now run the same picture on inelastic demand, in your head or on paper. There the curve is rigid: quantity barely falls when the price rises, the loss strip is thin, and the gain strip collects nearly the full price rise on nearly all the old custom. The gain wins, and the new rectangle is bigger than the old. On the unit-elastic boundary the two strips are equal, neither side of the tug of war wins, and every rectangle under the curve has the same area.' },
    { kind: 'derivation', title: 'Why the Hyperbola Is the Unit-Elastic Boundary', statement: 'Show that on the curve along which price times quantity is constant, total revenue never moves.', steps: [
      { label: 'Take revenue on any demand', formula: 'TR = P \\times Q', explanation: 'Revenue is the product of the two coordinates of the demand point.' },
      { label: 'Set the product constant', formula: 'P \\times Q = k', explanation: 'A rectangular hyperbola is exactly the demand curve on which this product never changes.' },
      { label: 'Substitute', formula: 'TR = k \\ \\text{at every price}', explanation: 'Revenue equals the constant at every single point of the curve, so no price move can change it.' },
      { label: 'Read the test', formula: '\\Delta TR = 0', explanation: 'With revenue unmoved by any price change, the test\'s verdict is unit elastic: the two effects offset exactly.' },
    ], result: 'Along $P \\times Q = k$, total revenue is the same at every price — the curve is the unit-elastic boundary. Lesson 4.5 verifies the offsetting percentages point by point.' },
    { kind: 'formula', name: 'Revenue-change decomposition', latex: '\\Delta TR = (P_2 - P_1)\\,Q_2 \\; - \\; (Q_1 - Q_2)\\,P_1', note: 'the price effect minus the quantity effect; the sign of the net is the verdict of the revenue test.' },
    { kind: 'para', text: 'Now the two full worked cases, one elastic and one inelastic, each with every step of the arithmetic on the table. Notice that the two experiments use the same price move — ten percent up — so that the only difference between them is the regime of demand, and the register\'s verdict flips on that difference alone.' },
    { kind: 'example', title: 'An elastic case in full arithmetic: the cinema raises its price', steps: [
      'Take the starting point: $₹200$ a ticket and $100$ tickets a week, so $TR_1 = 200\\times 100 = ₹20{,}000$.',
      'Take the new point: at $₹220$ the cinema sells $80$ tickets, so $TR_2 = 220\\times 80 = ₹17{,}600$.',
      'Check the regime: $\\%\\Delta P = \\frac{20}{200}\\times 100 = +10\\%$ and $\\%\\Delta Q = \\frac{-20}{100}\\times 100 = -20\\%$, so $|E_d| = 2$: elastic.',
      'Compute the price effect: $(220-200)\\times 80 = +₹1{,}600$, the extra rupees on the tickets still sold.',
      'Compute the quantity effect: $(100-80)\\times 200 = -₹4{,}000$, the revenue from the 20 tickets no longer sold.',
      'Net them: $1{,}600 - 4{,}000 = -₹2{,}400$, and check: $17{,}600 - 20{,}000 = -₹2{,}400$.',
      'Hence a ten percent price rise on elastic demand cut the cinema\'s revenue by twelve percent.',
    ], answer: 'Revenue falls from ₹20,000 to ₹17,600: a drop of ₹2,400, or 12%.' },
    { kind: 'para', text: 'Every step is visible, and that is the point: the register\'s verdict (−₹2,400) and the strips\' verdict (+1,600 − 4,000) are two ways of doing the same subtraction. Now hold the price move fixed — ten percent up, exactly as before — and let the demand be rigid instead of stretchy.' },
    { kind: 'example', title: 'An inelastic case in full arithmetic: the petrol pump raises its price', steps: [
      'Take the starting point: $₹100$ a litre and $1{,}000$ litres a month, so $TR_1 = 100\\times 1{,}000 = ₹1{,}00{,}000$.',
      'Take the new point: at $₹110$ the pump sells $950$ litres, so $TR_2 = 110\\times 950 = ₹1{,}04{,}500$.',
      'Check the regime: $\\%\\Delta P = \\frac{10}{100}\\times 100 = +10\\%$ and $\\%\\Delta Q = \\frac{-50}{1{,}000}\\times 100 = -5\\%$, so $E_d$ has size $0.5$: inelastic.',
      'Compute the price effect: $(110-100)\\times 950 = +₹9{,}500$, the extra rupees on the litres still sold.',
      'Compute the quantity effect: $(1{,}000-950)\\times 100 = -₹5{,}000$, the old price on the litres no longer sold.',
      'Net them: $9{,}500 - 5{,}000 = +₹4{,}500$, and check: $1{,}04{,}500 - 1{,}00{,}000 = ₹4{,}500$.',
      'Hence the same ten percent price rise, on inelastic demand, raised the pump\'s revenue by four and a half percent.',
    ], answer: 'Revenue rises from ₹1,00,000 to ₹1,04,500: a gain of ₹4,500, or 4.5%.' },
    { kind: 'para', text: 'One input differed — how strongly quantity answered — and the register\'s verdict flipped from minus ₹2,400 to plus ₹4,500. The figure below shows both stories as bars; it is worth a slow look, because the pair of pictures is the revenue test in its most usable form.' },
    { kind: 'figure', caption: 'The same 10% price rise, opposite revenue outcomes. Left panel: the cinema\'s demand is elastic (quantity −20%), so revenue falls from ₹20,000 to ₹17,600, a 12% drop. Right panel: the petrol pump\'s demand is inelastic (quantity −5%), so revenue rises from ₹1,00,000 to ₹1,04,500, a 4.5% gain. The price move is identical in both panels; only the elasticity — the size of the quantity response — differs, and it alone decides which way revenue moves.', svg: '<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="Two bar panels: for the elastic cinema, revenue falls after a 10 percent price rise; for the inelastic petrol pump, revenue rises after the same rise"><rect x="0" y="0" width="720" height="340" fill="#ffffff"/><rect x="292" y="46" width="14" height="14" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><text x="312" y="58" font-size="11" fill="#166534">before</text><rect x="364" y="46" width="14" height="14" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="384" y="58" font-size="11" fill="#166534">after</text><text x="185" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">Elastic: cinema tickets</text><line x1="30" y1="290" x2="345" y2="290" stroke="#166534" stroke-width="1.5"/><rect x="80" y="80" width="52" height="210" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><rect x="170" y="105" width="52" height="185" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="106" y="72" text-anchor="middle" font-size="11.5" fill="#166534">₹20,000</text><text x="196" y="97" text-anchor="middle" font-size="11.5" fill="#166534">₹17,600</text><text x="156" y="308" text-anchor="middle" font-size="10.5" fill="#0f766e">price +10%, quantity −20%</text><text x="156" y="326" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">revenue −12%</text><text x="535" y="28" text-anchor="middle" font-size="12.5" font-weight="600" fill="#166534">Inelastic: petrol</text><line x1="380" y1="290" x2="695" y2="290" stroke="#166534" stroke-width="1.5"/><rect x="430" y="80" width="52" height="210" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><rect x="520" y="71" width="52" height="219" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="456" y="72" text-anchor="middle" font-size="11.5" fill="#166534">₹1,00,000</text><text x="546" y="63" text-anchor="middle" font-size="11.5" fill="#166534">₹1,04,500</text><text x="535" y="308" text-anchor="middle" font-size="10.5" fill="#0f766e">price +10%, quantity −5%</text><text x="535" y="326" text-anchor="middle" font-size="12.5" font-weight="700" fill="#16a34a">revenue +4.5%</text></svg>' },
    { kind: 'callout', tone: 'insight', title: 'The Register Is the Test Strip', text: 'A seller never needs to compute an elasticity to run this test: change the price, watch the register for a period, and the verdict is in. The elasticity explains why the register moved as it did; the register reveals the elasticity the seller could never see. Two observables, one theory, no formula required.' },
    { kind: 'heading', text: 'The Test in the Wild' },
    { kind: 'para', text: 'Consider a bus operator with two kinds of route. On the city route, cars, autos and a rival metro line wait at every stop — commuters are choosy, demand is elastic. On the village route, the bus is the only connection to the market town — demand is inelastic. The fare policy writes itself, and the arithmetic for the elastic route is below.' },
    { kind: 'example', title: 'A fare cut on an elastic route', steps: [
      'Take the starting point: fare ₹20, riders 500 a day, so $TR_1 = 20\\times 500 = ₹10{,}000$.',
      'Take the new point: fare ₹16, riders 650, so $TR_2 = 16\\times 650 = ₹10{,}400$.',
      'Check the regime: price fell $\\frac{4}{20}\\times 100 = 20\\%$ and ridership rose $\\frac{150}{500}\\times 100 = 30\\%$, so $|E_d| = 1.5$: elastic.',
      'Hence the cut raised revenue by ₹400 a day — exactly the move the test prescribes for elastic demand.',
    ], answer: 'Revenue rises from ₹10,000 to ₹10,400: a cut pays on elastic demand.' },
    { kind: 'para', text: 'Festival discounts are the same test run for joy rather than necessity. A clothing seller marking kurta sets down from ₹500 to ₹400, a twenty percent cut, sells 60 pieces instead of 40: quantity up fifty percent, $|E_d| = 2.5$, revenue up from ₹20,000 to ₹24,000. The discount was not generosity; it was a revenue decision on demand the seller knew to be elastic. Had the stock been a staple that regulars buy at any price — rice, milk, matches — the same discount would have handed revenue away, which is precisely why staples are not discounted at festival time.' },
    { kind: 'para', text: 'And the shopkeeper\'s instinct is the test at its smallest scale. A kirana owner watching a sack of rice sit unsold among three competing shops cuts the price, knowing the neighbourhood will move; watching the same rice sell steadily to loyal regulars, the owner holds the line, because on rigid demand a cut can only shed revenue. No percentage is ever computed, but the owner\'s mental file on each good — stretchy or rigid — is an elasticity estimate, learned the way sellers always learn it: by watching the register.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-Style Pattern: Read the Verdict Backwards', text: 'Exam-style questions usually run the test backwards: a firm\'s revenue fell after a price rise — what was the elasticity? Work the chain one link at a time. Revenue fell after a rise, so the quantity effect dominated, so quantity moved more than price in percentage terms, so the elasticity size exceeds one: elastic. Practise the chain in both directions until each step is automatic.' },
    { kind: 'heading', text: 'A First-Pass Caveat: Revenue Is Not Profit' },
    { kind: 'para', text: 'The revenue test has earned its place, and now it must be fenced. A price change that raises revenue does not necessarily raise profit, because revenue is only one side of the ledger. When the bus operator\'s fare cut lifted revenue by ₹400 a day, it also lifted ridership by 150 passengers a day — and carrying them costs diesel, driver hours and wear. If those 150 seats cost more than ₹400 to provide, the successful fare cut made the operator poorer. The test is silent about all of this, because cost has not yet entered the book.' },
    { kind: 'para', text: 'This is a deliberate first-pass limitation, and it is temporary. The demand side — willingness to pay, elasticity, revenue — is the subject of this chapter; the cost side, including what each extra unit costs to supply, is the subject of chapter 6, which will place revenue and cost on the same page and deliver profit. Until then, write every conclusion of this lesson as a statement about revenue: the firm\'s revenue would rise — not the firm should raise its price. The should arrives with the costs.' },
    { kind: 'callout', tone: 'warn', title: 'High Takings Are Not High Earnings', text: 'Never let a revenue conclusion dress up as a profit conclusion. The revenue test tells a seller which price moves the register; it says nothing about what the units cost to supply. "Raise the price and revenue will rise" is a complete sentence; "raise the price" alone is not yet advice.' },
    { kind: 'heading', text: 'Where This Leads' },
    { kind: 'para', text: 'The apparatus is now complete for a first pass. Total revenue, $TR = P\\times Q$, is the seller\'s observable. A price change splits into a price strip and a quantity strip, and the elasticity regime decides which strip wins: elastic demand punishes a rise and rewards a cut, inelastic demand rewards a rise and punishes a cut, and unit elastic demand is indifferent to price altogether — the boundary case whose every rectangle has the same area.' },
    { kind: 'para', text: 'The chapter presses on. The time horizon — how elastic a market becomes when buyers have a year instead of a week to adjust — is lesson 4.4\'s subject, and it explains why the same route, pump or cinema can test elastic in one season and inelastic in another. The measurement refinement this lesson dodged — the symmetric base for percentage changes — is lesson 4.5\'s. The profit question this lesson fenced off is chapter 6\'s. Meanwhile, one habit is worth taking away: whenever a price changes, ask first what happened to total revenue — the answer names the regime, and the regime names the strategy.' },
    { kind: 'terms', items: [
      { term: 'Total revenue', def: 'the price per unit times the quantity sold, $TR = P \\times Q$; the seller\'s whole inflow from sales in a period, before any cost is deducted.' },
      { term: 'The revenue test', def: 'reading the elasticity regime off the direction in which total revenue moves after a price change.' },
      { term: 'Price effect', def: 'the change in revenue caused by the new price acting on every unit still sold; it pushes revenue the same way the price moved.' },
      { term: 'Quantity effect', def: 'the change in revenue caused by the units gained or lost after a price change; it pushes revenue opposite to the price.' },
      { term: 'Revenue rectangle', def: 'on a demand diagram, the rectangle whose height is the price and whose width is the quantity; its area is total revenue.' },
      { term: 'Unit-elastic boundary', def: 'the regime where the price and quantity effects offset exactly, so total revenue is the same at every price.' },
      { term: 'Rectangular hyperbola (demand)', def: 'the demand curve along which price times quantity is constant; every revenue rectangle under it has the same area.' },
      { term: 'Seller\'s rule of thumb', def: 'on elastic demand cut the price to raise revenue, on inelastic demand raise the price — a statement about the register, never yet about profit.' },
      { term: 'Revenue versus profit', def: 'revenue is what comes in from sales; profit is revenue minus cost; the revenue test speaks only for the first.' },
    ] },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'A bakery raises the price of its bread by 10% and finds its bread revenue for the month has fallen. The demand for the bakery\'s bread is', options: ['elastic', 'inelastic', 'unit elastic', 'impossible to classify without knowing costs'], answer: 0, explain: 'Revenue fell after a rise, so the quantity effect dominated the price effect: quantity moved more than price in percentage terms, which is the definition of elastic. Unit elastic would have left revenue unchanged, inelastic would have raised it, and costs are irrelevant to classifying demand — they matter later, for profit, never for reading the register.' },
      { q: 'A bus operator cuts the fare from ₹20 to ₹16 and daily ridership rises from 500 to 650. Total revenue changes from', options: ['₹10,000 to ₹9,600', '₹10,000 to ₹10,400', '₹10,000 to ₹13,000', '₹10,000 to ₹8,000'], answer: 1, explain: 'Before: 20 × 500 = ₹10,000. After: 16 × 650 = ₹10,400. The cut raised revenue because ridership rose thirty percent against a twenty percent fare fall — elastic demand, so a cut pays at the register. ₹13,000 multiplies the old fare by the new ridership; ₹9,600 and ₹8,000 shrink or ignore the ridership gain instead of letting it grow.' },
      { q: 'Along the unit-elastic demand curve $P \\times Q = 200$, when the price rises from ₹10 to ₹20, total revenue', options: ['doubles, because the price doubled', 'halves, because the quantity fell by half', 'stays exactly ₹200', 'cannot be computed from the information given'], answer: 2, explain: 'At ₹10 the quantity is 200/10 = 20 units and revenue is ₹200; at ₹20 the quantity is 200/20 = 10 units and revenue is ₹200 again. The price doubled and the quantity halved, and the rectangle\'s two sides offset exactly — that is the boundary case, where no price change can move the register.' },
      { q: 'A shopkeeper\'s revenue ROSE after she LOWERED her price. Her demand must have been', options: ['inelastic', 'elastic', 'unit elastic', 'perfectly inelastic'], answer: 1, explain: 'A cut loses the price effect — every unit sells cheaper — and gains the quantity effect — more units sell. Revenue rose, so the gain outweighed the loss: quantity moved more than price in percentage terms, which is elastic demand. Inelastic demand would have shed revenue after a cut, and unit elastic would have broken even.' },
      { q: 'The revenue test cannot by itself tell a firm which price maximises profit, because', options: ['revenue and profit are two words for the same quantity', 'the test says nothing about the cost of producing and selling the units', 'profit cannot be measured in rupees', 'revenue responds to quantity but not to price'], answer: 1, explain: 'Profit is revenue minus cost, and the demand side that powers the revenue test carries no cost information: what the extra or remaining units cost to supply belongs to the firm\'s cost side, which chapter 6 builds. Revenue and profit are distinct quantities, both are measured in rupees, and revenue responds to price through the quantity it moves.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A tea stall sells 300 cups a day at ₹10 a cup. It raises the price to ₹12 and sells 270 cups. Compute total revenue before and after, apply the revenue test, and confirm the classification with the elasticity.', solution: [
          'Take revenue before: $TR_1 = 10\\times 300 = ₹3{,}000$.',
          'Take revenue after: $TR_2 = 12\\times 270 = ₹3{,}240$.',
          'Check the test: revenue rose after a price rise, so the stall\'s demand is inelastic.',
          'Compute the percentages: $\\%\\Delta P = \\frac{2}{10}\\times 100 = +20\\%$ and $\\%\\Delta Q = \\frac{-30}{300}\\times 100 = -10\\%$.',
          'Hence $|E_d| = \\frac{10}{20} = 0.5 < 1$, inelastic — the register and the ratio agree.',
        ], answer: 'Revenue rises from ₹3,000 to ₹3,240; $|E_d| = 0.5$, inelastic.' },
        { q: 'A streaming service cuts its monthly price from ₹400 to ₹360 and subscriptions rise from 2,000 to 2,400. Does revenue rise or fall? Verify with the elasticity.', solution: [
          'Take revenue before: $TR_1 = 400\\times 2{,}000 = ₹8{,}00{,}000$.',
          'Take revenue after: $TR_2 = 360\\times 2{,}400 = ₹8{,}64{,}000$.',
          'Check the test: revenue rose after a price cut, so demand is elastic.',
          'Compute the percentages: $\\%\\Delta P = \\frac{-40}{400}\\times 100 = -10\\%$ and $\\%\\Delta Q = \\frac{400}{2{,}000}\\times 100 = +20\\%$.',
          'Hence $|E_d| = 2 > 1$, elastic — the cut paid at the register, exactly as the test predicts for elastic demand.',
        ], answer: 'Revenue rises from ₹8,00,000 to ₹8,64,000; $|E_d| = 2$, elastic.' },
        { q: 'A good\'s demand is the rectangular hyperbola $P \\times Q = 300$. Find total revenue at prices ₹10, ₹15 and ₹30, and state what the revenue test concludes about this demand.', solution: [
          'Take the quantity at each price: at ₹10, $Q = 30$; at ₹15, $Q = 20$; at ₹30, $Q = 10$.',
          'Compute revenue at each: $10\\times 30 = 300$; $15\\times 20 = 300$; $30\\times 10 = 300$.',
          'So total revenue is ₹300 at every price on this curve.',
          'Hence the demand is unit elastic at every point: no price change — rise or cut — can move the register.',
        ], answer: 'Total revenue is ₹300 at all three prices: unit elastic.', figures: [
          { caption: 'Under the rectangular hyperbola P × Q = 300, the corner points (10 units, ₹30), (20 units, ₹15) and (30 units, ₹10) each close a revenue rectangle of area ₹300 — unit elastic demand keeps revenue constant at every price.', svg: '<svg viewBox="0 0 360 250" width="100%" role="img" aria-label="Three revenue rectangles under a rectangular hyperbola, each with area 300 rupees"><rect x="0" y="0" width="360" height="250" fill="#ffffff"/><line x1="55" y1="215" x2="55" y2="30" stroke="#166534" stroke-width="1.5"/><polygon points="51.5,32 58.5,32 55,24" fill="#166534"/><line x1="55" y1="215" x2="345" y2="215" stroke="#166534" stroke-width="1.5"/><polygon points="341,211.5 341,218.5 349,215" fill="#166534"/><text x="62" y="34" font-size="10.5" fill="#166534">P (₹)</text><text x="348" y="219" text-anchor="end" font-size="10.5" fill="#166534">Q (units)</text><rect x="55" y="65" width="80" height="150" fill="none" stroke="#16a34a" stroke-width="1.5"/><rect x="55" y="140" width="160" height="75" fill="none" stroke="#0f766e" stroke-width="1.5"/><rect x="55" y="165" width="240" height="50" fill="none" stroke="#d97706" stroke-width="1.5"/><path d="M 119 28 L 135 65 L 151 90 L 167 108 L 183 121 L 199 132 L 215 140 L 231 147 L 247 153 L 263 157 L 279 161 L 295 165 L 311 168" fill="none" stroke="#166534" stroke-width="2"/><circle cx="135" cy="65" r="3.5" fill="#ea580c"/><circle cx="215" cy="140" r="3.5" fill="#ea580c"/><circle cx="295" cy="165" r="3.5" fill="#ea580c"/><text x="232" y="34" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534">three prices, one revenue: ₹300</text><text x="95" y="100" text-anchor="middle" font-size="10.5" fill="#166534">30 × 10 = ₹300</text><text x="172" y="156" text-anchor="middle" font-size="10.5" fill="#166534">15 × 20 = ₹300</text><text x="250" y="195" text-anchor="middle" font-size="10.5" fill="#166534">10 × 30 = ₹300</text><text x="49" y="69" text-anchor="end" font-size="10.5" fill="#166534">30</text><text x="49" y="144" text-anchor="end" font-size="10.5" fill="#166534">15</text><text x="49" y="169" text-anchor="end" font-size="10.5" fill="#166534">10</text><text x="135" y="229" text-anchor="middle" font-size="10.5" fill="#166534">10</text><text x="215" y="229" text-anchor="middle" font-size="10.5" fill="#166534">20</text><text x="295" y="229" text-anchor="middle" font-size="10.5" fill="#166534">30</text></svg>' },
        ] },
      ] },
      { level: 'L2', questions: [
        { q: 'On the standing demand $P = 100 - 2Q$, a seller raises the price from ₹60 to ₹70 and quantity falls from 20 to 15. Compute both revenue rectangles, the price-effect strip, the quantity-effect strip, and the net change.', solution: [
          'Take the old rectangle: $20\\times 60 = ₹1{,}200$.',
          'Take the new rectangle: $15\\times 70 = ₹1{,}050$.',
          'Compute the price effect: $(70-60)\\times 15 = +₹150$, the extra ₹10 on each surviving unit.',
          'Compute the quantity effect: $(20-15)\\times 60 = -₹300$, the ₹60 forgone on each departed unit.',
          'Net them: $150 - 300 = -₹150$, and check: $1{,}050 - 1{,}200 = -₹150$.',
          'Hence revenue falls — as it must, since lesson 4.1 found $|E_d| = 1.5$ at this equilibrium: elastic demand punishes a rise.',
        ], answer: '₹1,200 to ₹1,050: price effect +₹150, quantity effect −₹300, net −₹150.', figures: [
          { caption: 'Raising the price from ₹60 to ₹70 on the standing demand: the price-effect strip (+₹150) is half the size of the quantity-effect strip (−₹300), so the revenue rectangle shrinks from ₹1,200 to ₹1,050.', svg: '<svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Mini revenue rectangle diagram: the new rectangle of 70 by 15 replaces the old 60 by 20, and the loss strip beats the gain strip"><rect x="0" y="0" width="360" height="240" fill="#ffffff"/><line x1="45" y1="210" x2="45" y2="30" stroke="#166534" stroke-width="1.5"/><polygon points="41.5,32 48.5,32 45,24" fill="#166534"/><line x1="45" y1="210" x2="350" y2="210" stroke="#166534" stroke-width="1.5"/><polygon points="346,206.5 346,213.5 354,210" fill="#166534"/><text x="52" y="34" font-size="10.5" fill="#166534">P (₹)</text><text x="348" y="219" text-anchor="end" font-size="10.5" fill="#166534">Q (units)</text><rect x="45" y="90" width="240" height="120" fill="none" stroke="#166534" stroke-width="1.5" stroke-dasharray="6 4"/><rect x="45" y="70" width="180" height="140" fill="none" stroke="#166534" stroke-width="1.7"/><rect x="45" y="70" width="180" height="20" fill="#16a34a" fill-opacity="0.22" stroke="#16a34a" stroke-width="1.2"/><rect x="225" y="90" width="60" height="120" fill="#dc2626" fill-opacity="0.15" stroke="#dc2626" stroke-width="1.2"/><line x1="195" y1="60" x2="355" y2="113" stroke="#0f766e" stroke-width="2.2"/><circle cx="285" cy="90" r="4" fill="#ea580c" stroke="#ffffff" stroke-width="1.3"/><circle cx="225" cy="70" r="4" fill="#ea580c" stroke="#ffffff" stroke-width="1.3"/><text x="135" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">+₹150</text><text x="255" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">−₹300</text><text x="305" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">net: −₹150</text><text x="155" y="183" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ea580c">after: ₹1,050</text><text x="155" y="200" text-anchor="middle" font-size="10.5" fill="#166534">before: ₹1,200</text><text x="215" y="50" text-anchor="end" font-size="10.5" font-weight="700" fill="#166534">B (15, ₹70)</text><text x="291" y="128" font-size="10.5" font-weight="700" fill="#166534">A (20, ₹60)</text><text x="39" y="74" text-anchor="end" font-size="10.5" fill="#166534">₹70</text><text x="39" y="94" text-anchor="end" font-size="10.5" fill="#166534">₹60</text><text x="225" y="226" text-anchor="middle" font-size="10.5" fill="#166534">15</text><text x="285" y="226" text-anchor="middle" font-size="10.5" fill="#166534">20</text></svg>' },
        ] },
        { q: 'A city route\'s fare is cut from ₹20 to ₹16; ridership rises from 500 to 650 and revenue rises by ₹400. Verify the revenue arithmetic. Then advise the operator, who now wonders whether raising the fare to ₹24 instead would raise revenue, using the elasticity the experiment revealed.', solution: [
          'Verify before: $20\\times 500 = ₹10{,}000$; after: $16\\times 650 = ₹10{,}400$, a rise of $₹400$.',
          'Take the elasticity the experiment reveals: $\\%\\Delta P = -20\\%$ and $\\%\\Delta Q = +30\\%$, so $|E_d| = 1.5$, elastic.',
          'Test the rise to ₹24: that is $+20\\%$ on the original fare, and with a response of one and a half times the price move, ridership would fall about $30\\%$, from 500 to about 350.',
          'Check the revenue there: $24\\times 350 = ₹8{,}400$, well below even the original ₹10,000.',
          'So advise against the rise: on elastic demand a fare rise sheds revenue; the cut, not the rise, is the revenue-friendly move on this route.',
        ], answer: 'The cut is verified (₹10,000 to ₹10,400); a rise to ₹24 would take revenue to about ₹8,400, so advise against it.' },
        { q: 'A shopkeeper lowered the price of a saree from ₹500 to ₹450 and found her daily revenue fall from ₹20,000 to ₹18,900. How many sarees a day did she sell at each price? What elasticity does the experiment reveal, and in which direction should the revenue test point her next price experiment?', solution: [
          'Find the quantities: $Q_1 = \\frac{20{,}000}{500} = 40$ and $Q_2 = \\frac{18{,}900}{450} = 42$ sarees.',
          'Compute the percentages: $\\%\\Delta P = \\frac{-50}{500}\\times 100 = -10\\%$ and $\\%\\Delta Q = \\frac{2}{40}\\times 100 = +5\\%$.',
          'Take the elasticity: $|E_d| = \\frac{5}{10} = 0.5$, inelastic.',
          'So the cut cost her revenue — as it must on inelastic demand — and by the test\'s symmetry a small rise is the revenue-friendly direction.',
          'Check the rise: at ₹550, about $5\\%$ fewer sales means about $38$ sarees, and $550\\times 38 = ₹20{,}900$, above $₹20{,}000$.',
          'Hence the test points her upward: this saree\'s demand behaves inelastically around ₹500, so a modest rise should lift the register.',
        ], answer: '40 and then 42 sarees; $|E_d| = 0.5$, inelastic; a modest price rise is the revenue-friendly experiment.' },
      ] },
    ] },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-income-and-cross-registers',
  number: '4.3',
  title: 'Income and Cross Registers',
  concepts: [
    'income elasticity of demand',
    'normal and inferior goods',
    'necessities and luxuries',
    "Engel's observation",
    'cross-price elasticity of demand',
    'substitutes and complements',
    'the elasticity family',
  ],
  objectives: [
    'Define and compute the income elasticity of demand, and classify a good as normal or inferior, necessity or luxury, from its value.',
    'Define and compute the cross-price elasticity of demand, and classify a pair of goods as substitutes or complements from its sign.',
    'Explain what a change in income does to the demand curve of a normal good and of an inferior good, distinguishing a shift from a movement.',
    "State Engel's observation about the budget share of food, carefully and qualitatively.",
    'Place the three elasticities — own-price, income, cross-price — in one family and say what question each answers.',
  ],
  prerequisites: ['fecon-computing-elasticity', 'fecon-the-demand-law'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 4.1 measured how strongly buyers respond to the price of the good itself. But price is only one of the levers that move a demand curve. When income changes, the whole curve shifts; when the price of a *different* good changes, the curve shifts again. Economics measures these shift-levers with two more elasticities — the same percentage machinery, pointed at a new question. Together the three form a family: own-price elasticity (how quantity responds to the good\'s own price), income elasticity (how it responds to income), and cross-price elasticity (how it responds to a neighbour\'s price).',
    },
    {
      kind: 'heading',
      text: 'The Elasticity Family',
    },
    {
      kind: 'para',
      text: 'It helps to see the three questions side by side before computing anything. Each elasticity is a percentage change in the quantity demanded of some good, divided by the percentage change in one of three influences on it. All three share the same arithmetic skeleton; only the denominator changes. The figure below maps the family before we take each branch in turn.',
    },
    {
      kind: 'figure',
      caption: 'The elasticity family. The own-price branch (Lesson 4.1) answers how quantity responds to the good\'s own price. The income branch answers how it responds to the buyer\'s income, splitting goods into normal (positive) and inferior (negative), with necessities and luxuries inside the normal branch. The cross-price branch answers how it responds to a neighbour good\'s price, splitting pairs into substitutes (positive) and complements (negative).',
      svg: '<svg viewBox="0 0 720 330" role="img" aria-label="A tree of the three elasticity types: own-price, income and cross-price, each with its sign classes and one example" width="100%"><rect x="10" y="10" width="180" height="52" rx="9" fill="#fef3c7" stroke="#16a34a" stroke-width="1.6"/><text x="100" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">The elasticity</text><text x="100" y="49" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">family</text><line x1="190" y1="36" x2="235" y2="36" stroke="#d97706" stroke-width="1.6"/><rect x="235" y="10" width="150" height="52" rx="9" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="310" y="32" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">Own-price</text><text x="310" y="49" text-anchor="middle" font-size="11" fill="#166534">(%ΔQ ÷ %ΔP own)</text><line x1="385" y1="36" x2="430" y2="36" stroke="#d97706" stroke-width="1.6"/><rect x="430" y="10" width="278" height="52" rx="9" fill="#ffffff" stroke="#0d9488" stroke-width="1.4"/><text x="569" y="27" text-anchor="middle" font-size="11.5" fill="#166534">elastic (&gt; 1) · inelastic (&lt; 1) · unit (= 1)</text><text x="569" y="46" text-anchor="middle" font-size="11" fill="#166534">the revenue test of Lesson 4.2 rides on it</text><line x1="190" y1="36" x2="235" y2="150" stroke="#d97706" stroke-width="1.6"/><rect x="235" y="124" width="150" height="52" rx="9" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="310" y="146" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">Income</text><text x="310" y="163" text-anchor="middle" font-size="11" fill="#166534">(%ΔQ ÷ %Δ income)</text><line x1="385" y1="150" x2="430" y2="108" stroke="#d97706" stroke-width="1.6"/><rect x="430" y="86" width="130" height="44" rx="9" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/><text x="495" y="105" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534">Normal (+)</text><text x="495" y="121" text-anchor="middle" font-size="10.5" fill="#166534">necessity 0–1 · luxury &gt; 1</text><line x1="385" y1="150" x2="430" y2="192" stroke="#d97706" stroke-width="1.6"/><rect x="430" y="170" width="130" height="44" rx="9" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/><text x="495" y="189" text-anchor="middle" font-size="11.5" font-weight="600" fill="#dc2626">Inferior (−)</text><text x="495" y="205" text-anchor="middle" font-size="10.5" fill="#166534">income rises, demand falls</text><line x1="560" y1="108" x2="606" y2="108" stroke="#d97706" stroke-width="1.4"/><text x="612" y="112" font-size="10.5" fill="#166534">two-wheelers</text><line x1="560" y1="192" x2="606" y2="192" stroke="#d97706" stroke-width="1.4"/><text x="612" y="196" font-size="10.5" fill="#166534">coarse grain</text><line x1="190" y1="36" x2="235" y2="278" stroke="#d97706" stroke-width="1.6"/><rect x="235" y="252" width="150" height="52" rx="9" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/><text x="310" y="274" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">Cross-price</text><text x="310" y="291" text-anchor="middle" font-size="11" fill="#166534">(%ΔQ of X ÷ %ΔP of Y)</text><line x1="385" y1="278" x2="430" y2="240" stroke="#d97706" stroke-width="1.6"/><rect x="430" y="218" width="130" height="44" rx="9" fill="#ffffff" stroke="#16a34a" stroke-width="1.4"/><text x="495" y="237" text-anchor="middle" font-size="11.5" font-weight="600" fill="#166534">Substitutes (+)</text><text x="495" y="253" text-anchor="middle" font-size="10.5" fill="#166534">tea and coffee</text><line x1="385" y1="278" x2="430" y2="306" stroke="#d97706" stroke-width="1.6"/><rect x="430" y="284" width="130" height="44" rx="9" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/><text x="495" y="303" text-anchor="middle" font-size="11.5" font-weight="600" fill="#dc2626">Complements (−)</text><text x="495" y="319" text-anchor="middle" font-size="10.5" fill="#166534">handsets and data</text></svg>',
    },
    {
      kind: 'heading',
      text: 'Income Elasticity — The Normal And The Inferior',
    },
    {
      kind: 'para',
      text: 'When a household\'s income rises, most goods see more demand, but not all — and the exceptions are as instructing as the rule. The measure is the same division of percentages as before, with income in the denominator.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Income Elasticity Of Demand',
      text: 'The **income elasticity of demand** is the percentage change in the quantity demanded divided by the percentage change in income, other things equal. Thus, $E_Y = \\%\\Delta Q_d \\div \\%\\Delta Y$. A good is a **normal good** if its income elasticity is positive and an **inferior good** if it is negative.',
    },
    {
      kind: 'para',
      text: 'The sign does all the classifying. Suppose a family\'s monthly income rises from ₹40,000 to ₹44,000 — a rise of 10%. Their purchases of eating-out meals rise from 8 to 10 a month: quantity up 25%, so income elasticity is $25 \\div 10 = 2.5$, strongly positive. Their purchases of coarse grain fall from 12 kg to 10 kg: quantity down about 16.7%, so elasticity is $-16.7 \\div 10 \\approx -1.67$, negative. Eating out behaves as a normal good — indeed a luxury, since its elasticity exceeds 1. Coarse grain behaves as an inferior good: better-off households substitute towards rice, wheat, milk and fresh vegetables. Neither classification is an insult; it is arithmetic about how demand moves when budgets move.',
    },
    {
      kind: 'para',
      text: 'Inside the positive branch there is a second, equally useful cut. Necessities have income elasticities between 0 and 1: food as a whole, electricity, basic clothing — demand rises with income, but more slowly than income does, so their *share* of the budget falls. Luxuries have income elasticities greater than 1: restaurant meals, air travel, branded goods — demand rises faster than income, so their budget share grows. This is the arithmetic behind an old and reliable observation about household budgets.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: "Engel's Observation",
      text: 'The statistician Ernst Engel observed in the nineteenth century that as a household\'s income rises, the percentage of its budget spent on food falls — even though the absolute amount spent on food may rise. The observation, made on household budget records, has been repeated across countries and centuries, and it is the reason income elasticity of food demand sits between 0 and 1. This is a qualitative statement of a well-attested pattern; it needs no invented numbers.',
    },
    {
      kind: 'para',
      text: 'A caution before the computation. The classification depends on the market and the income band being studied. A two-wheeler may be a luxury in one income class and a necessity in another; the same good can change class as a country grows. The elasticity is a property of the situation, exactly as Lesson 4.4 will insist for time — and the deep treatment of these cases belongs to Microeconomics. First passes name the classes; they do not settle every borderline.',
    },
    {
      kind: 'example',
      title: 'A household income rises from ₹50,000 to ₹55,000 a month. Its monthly milk purchases rise from 40 litres to 44 litres and its bus-pass spending falls from ₹2,000 to ₹1,500. Classify both goods by income elasticity.',
      steps: [
        'First compute the income change: ₹5,000 on a base of ₹50,000 is a rise of 10%.',
        'Now take milk: quantity rises from 40 to 44 litres, a change of 4 on a base of 40, which is +10%.',
        'So the income elasticity of milk is $10 \\div 10 = 1.0$ — at the boundary: a necessity carried to the decimal point.',
        'Then take the bus pass: spending falls from ₹2,000 to ₹1,500, a change of ₹500 on ₹2,000, which is −25%.',
        'So its income elasticity is $-25 \\div 10 = -2.5$, negative and large.',
        'Hence milk is (just) a normal necessity, while the bus pass behaves as a strong inferior good — the family is switching some travel to its own vehicle as it grows richer.',
      ],
      answer: 'Milk: income elasticity 1.0, a normal necessity. Bus pass: income elasticity −2.5, a strong inferior good.',
    },
    {
      kind: 'heading',
      text: 'What A Shift Looks Like',
    },
    {
      kind: 'para',
      text: 'Recall from Lesson 3.1 what a demand *shift* means: at every price, buyers now want a different quantity than before. Income is one of the shifters named there, and the sign of the income elasticity tells us the direction. For a normal good, higher income shifts the demand curve to the right — more demanded at each price. For an inferior good, higher income shifts it to the left. The figure below draws both cases on the same axes, and it is worth pausing on the difference between this event and the movements Lesson 4.1 measured: an elasticity was computed *along* a fixed demand curve, while an income change moves the curve itself.',
    },
    {
      kind: 'figure',
      caption: 'What a 10% rise in income does to two demand curves. Left panel, the normal good: at every price the quantity demanded is higher, so the whole curve shifts right from D₁ to D₂. Right panel, the inferior good: at every price the quantity demanded is lower, so the curve shifts left from D₁ to D₂. A movement along a curve answers a change in the good\'s own price; a shift of the curve answers a change in income — that is the boundary between Lesson 4.1 and this lesson.',
      svg: '<svg viewBox="0 0 700 330" role="img" aria-label="Two panels: a rise in income shifts the demand curve of a normal good right and of an inferior good left" width="100%"><rect x="6" y="8" width="330" height="314" rx="10" fill="#fffdf5" stroke="#5eead4" stroke-width="1.2"/><line x1="46" y1="250" x2="310" y2="250" stroke="#1c1917" stroke-width="1.4"/><line x1="46" y1="250" x2="46" y2="46" stroke="#1c1917" stroke-width="1.4"/><text x="178" y="290" text-anchor="middle" font-size="11.5" fill="#1c1917">Quantity (litres of milk)</text><text x="10" y="30" font-size="11.5" fill="#1c1917">Price (₹)</text><line x1="46" y1="90" x2="286" y2="230" stroke="#0f766e" stroke-width="2.2"/><text x="292" y="238" font-size="12" font-weight="600" fill="#0f766e">D₁</text><line x1="66" y1="70" x2="306" y2="210" stroke="#16a34a" stroke-width="2.2"/><text x="300" y="200" font-size="12" font-weight="600" fill="#16a34a">D₂</text><line x1="120" y1="94" x2="126" y2="86" stroke="#ea580c" stroke-width="1.8"/><polygon points="127,83 118,80 123,89" fill="#ea580c"/><text x="178" y="60" text-anchor="middle" font-size="12" font-weight="600" fill="#ea580c">income +10% → shift right</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="178" y="78" text-anchor="middle" font-size="10.5" fill="#166534">more demanded at every price (normal good)</text><rect x="364" y="8" width="330" height="314" rx="10" fill="#fffdf5" stroke="#5eead4" stroke-width="1.2"/><line x1="404" y1="250" x2="668" y2="250" stroke="#1c1917" stroke-width="1.4"/><line x1="404" y1="250" x2="404" y2="46" stroke="#1c1917" stroke-width="1.4"/><text x="536" y="290" text-anchor="middle" font-size="11.5" fill="#1c1917">Quantity (bus passes)</text><text x="368" y="30" font-size="11.5" fill="#1c1917">Price (₹)</text><line x1="424" y1="90" x2="664" y2="230" stroke="#0f766e" stroke-width="2.2"/><text x="658" y="220" font-size="12" font-weight="600" fill="#0f766e">D₁</text><line x1="404" y1="110" x2="644" y2="250" stroke="#dc2626" stroke-width="2.2"/><text x="650" y="258" font-size="12" font-weight="600" fill="#dc2626">D₂</text><line x1="596" y1="128" x2="590" y2="120" stroke="#ea580c" stroke-width="1.8"/><polygon points="588,118 597,117 592,126" fill="#ea580c"/><text x="536" y="60" text-anchor="middle" font-size="12" font-weight="600" fill="#ea580c">income +10% → shift left</text><text x="536" y="78" text-anchor="middle" font-size="10.5" fill="#166534">less demanded at every price (inferior good)</text></svg>',
    },
    {
      kind: 'heading',
      text: 'Cross-Price Elasticity — Neighbours And Their Prices',
    },
    {
      kind: 'para',
      text: 'The third branch of the family points the denominator at a different good altogether. When the price of coffee rises, what happens to the demand for tea? When the price of mobile data falls, what happens to the demand for handsets? The measure answers both.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cross-Price Elasticity Of Demand',
      text: 'The **cross-price elasticity of demand** for good X with respect to good Y is the percentage change in the quantity demanded of X divided by the percentage change in the price of Y. Thus, $E_{XY} = \\%\\Delta Q_X \\div \\%\\Delta P_Y$. The pair are **substitutes** if the elasticity is positive and **complements** if it is negative; unrelated goods sit near zero.',
    },
    {
      kind: 'para',
      text: 'The logic of the signs is worth saying slowly. If coffee becomes dearer, some coffee drinkers switch to tea: tea\'s quantity demanded *rises* when coffee\'s price rises, a positive numerator over a positive denominator — substitutes. If data becomes cheaper, people buy more handsets to use it on: handsets\' quantity demanded *rises* when data\'s price *falls*, a positive numerator over a negative denominator — complements. The sign is not a convention to memorise; it falls out of the story.',
    },
    {
      kind: 'example',
      title: 'The price of coffee rises from ₹200 to ₹260 a kilogram. A household\'s monthly tea purchases rise from 500 g to 600 g. The price of data falls from ₹200 to ₹160 per GB and the same household\'s data usage rises from 20 GB to 28 GB a month while its handset-replacement spending rises from ₹6,000 to ₹9,000 a year. Compute both cross elasticities and classify the pairs.',
      steps: [
        'Take coffee first: the price change is ₹60 on ₹200, a rise of 30%.',
        'Then tea: quantity rises 100 g on 500 g, which is +20%.',
        'So the cross elasticity of tea with respect to coffee\'s price is $20 \\div 30 \\approx 0.67$, positive — the two are substitutes, though not perfect ones.',
        'Now take data: the price change is −₹40 on ₹200, a fall of 20%.',
        'And usage rises from 20 GB to 28 GB, +40% — but that is the own-price response, the story of Lesson 4.1.',
        'The cross question is handsets: replacement spending rises from ₹6,000 to ₹9,000, a rise of 50%.',
        'So the cross elasticity of handsets with respect to data\'s price is $50 \\div (-20) = -2.5$, negative and large — handsets and data are strong complements.',
        'Hence tea and coffee pair as (imperfect) substitutes; handsets and data as complements.',
      ],
      answer: 'Tea with respect to coffee: +0.67, substitutes. Handsets with respect to data: −2.5, complements.',
    },
    {
      kind: 'para',
      text: 'Cross elasticities are the market\'s family tree. A grocer planning a price rise checks them to know which of its own products the customers will drift towards; a competition authority uses them to decide whether two products even compete in the same market — a large positive cross elasticity is evidence that they do. And they bind the two sides of the family together: substitute and complement relationships are precisely the *other*-price shifters that Lesson 3.1 listed when it drew the demand curve\'s shift rules.',
    },
    {
      kind: 'heading',
      text: 'Reading The Registers Together',
    },
    {
      kind: 'para',
      text: 'The three elasticities classify goods and pairs on three axes at once, and the exam-style question is usually a table read. Work a row like this: first identify which elasticity is being asked about (own price, income, or a neighbour\'s price), then compute it, then read the class off the sign and size. The table below assembles the whole register in one place.',
    },
    {
      kind: 'table',
      caption: 'The elasticity family read together.',
      head: ['Question it answers', 'Formula', 'Positive means', 'Negative means'],
      rows: [
        ['Own-price (Lesson 4.1)', '$\\%\\Delta Q \\div \\%\\Delta$ own price', 'reported as a negative value; size gives elastic / inelastic / unit', 'the law of demand itself'],
        ['Income (this lesson)', '$\\%\\Delta Q \\div \\%\\Delta Y$', 'a normal good; 0–1 necessity, above 1 luxury', 'an inferior good'],
        ['Cross-price (this lesson)', '$\\%\\Delta Q_X \\div \\%\\Delta P_Y$', 'the goods are substitutes', 'the goods are complements'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Sign Conventions And Common Slips',
      text: 'The commonest examination errors here are sign errors: reporting an income elasticity of a luxury as merely "large" without noticing a negative would make the good inferior; or computing a cross elasticity between complements and writing it as positive because "quantity rose". Always write the numerator and the denominator with their signs *before* dividing, and state which elasticity you are computing — the examiner reads the label as closely as the number.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination Corner',
      text: 'Exam-style questions on this lesson come in three shapes: compute-and-classify (an income change and a quantity change are given, classify the good); identify-the-good (a table of elasticities must be sorted into normal, inferior, luxury, necessity, substitute, complement); and short reasoning (why a government forecasting tax revenue on a good might care about its income elasticity as an economy grows). Practise each shape once with the examples of this lesson.',
    },
    {
      kind: 'list',
      items: [
        'Income elasticity: $\\%\\Delta Q_d \\div \\%\\Delta Y$ — positive for normal goods, negative for inferior goods.',
        'Inside the normal branch: 0 to 1 marks a necessity, above 1 marks a luxury.',
        "Engel's observation: the budget share of food falls as income rises, because food is a necessity.",
        'Cross-price elasticity: $\\%\\Delta Q_X \\div \\%\\Delta P_Y$ — positive for substitutes, negative for complements.',
        'An income change shifts the demand curve; an own-price change moves along it — never confuse the two.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Income elasticity of demand',
          def: 'The percentage change in quantity demanded divided by the percentage change in income; its sign classifies goods as normal or inferior.',
        },
        {
          term: 'Normal good',
          def: 'A good whose demand rises when income rises — positive income elasticity.',
        },
        {
          term: 'Inferior good',
          def: 'A good whose demand falls when income rises — negative income elasticity; typically displaced by better alternatives as budgets grow.',
        },
        {
          term: 'Necessity',
          def: 'A normal good with income elasticity between 0 and 1: demand rises with income, but more slowly, so its budget share falls.',
        },
        {
          term: 'Luxury',
          def: 'A normal good with income elasticity greater than 1: demand rises faster than income, so its budget share grows.',
        },
        {
          term: "Engel's observation",
          def: 'The repeated household-budget pattern that the share of income spent on food falls as income rises.',
        },
        {
          term: 'Cross-price elasticity of demand',
          def: 'The percentage change in the quantity demanded of one good divided by the percentage change in the price of another.',
        },
        {
          term: 'Substitutes',
          def: 'Two goods with a positive cross-price elasticity: one becomes dearer and buyers move towards the other.',
        },
        {
          term: 'Complements',
          def: 'Two goods with a negative cross-price elasticity: one becomes cheaper and buyers take more of the other as well.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A household\'s income rises 8% and its purchases of full-cream milk rise 4%. The income elasticity of milk is:',
          options: ['+2, a luxury', '+0.5, a necessity', '−2, an inferior good', '+8, a necessity'],
          answer: 1,
          explain: 'The elasticity is $4 \\div 8 = 0.5$, positive and below 1: a normal necessity. +2 would need quantity rising faster than income; a negative value would need quantity falling; +8 is the income change itself, not an elasticity.',
        },
        {
          q: 'A student\'s monthly income rises and her purchases of second-hand textbooks fall while her e-book subscriptions rise. The second-hand textbooks behave as:',
          options: ['a luxury good', 'a complement to e-books', 'an inferior good', 'a unit-elastic good'],
          answer: 2,
          explain: 'Demand falls as income rises, which is the definition of an inferior good — negative income elasticity. Nothing here involves the price of another good, and the direction rules out both luxury and unit elasticity.',
        },
        {
          q: 'The price of good Y falls 10% and the quantity demanded of good X rises 15%. The pair are:',
          options: ['substitutes', 'complements', 'unrelated', 'normal goods'],
          answer: 1,
          explain: 'The cross elasticity is $15 \\div (-10) = -1.5$, negative: complements — Y becoming cheaper pulls X up with it. A positive cross elasticity would mark substitutes, and zero would mark unrelated goods.',
        },
        {
          q: 'Tea and coffee have a cross-price elasticity of about +0.67. What does this number say?',
          options: ['They are complements, though weak ones', 'They are substitutes, though not perfect ones', 'Tea is an inferior good', 'Coffee demand is inelastic'],
          answer: 1,
          explain: 'A positive cross elasticity marks substitutes; the value being well below a perfect substitute\'s mark means the switching is partial. The number says nothing about income elasticity or own-price elasticity.',
        },
        {
          q: 'Which of the following is an example of an inferior good in the sense of this lesson?',
          options: ['A family buys more cinema tickets as its income rises.', 'A family buys fewer bus passes as its income rises.', 'A family buys more medicines as their price falls.', 'A family buys more rice as the price of wheat rises.'],
          answer: 1,
          explain: 'Inferior means negative income elasticity: income up, quantity down — the bus pass. Cinema tickets rising with income is a normal good; medicines responding to their own price is own-price elasticity; rice responding to wheat\'s price is a cross-price, substitute relationship.',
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
              q: 'A household\'s monthly income rises from ₹30,000 to ₹33,000. Its monthly purchases of branded tea rise from 250 g to 300 g. Compute the income elasticity and classify the good.',
              solution: [
                'First the income change: ₹3,000 on ₹30,000 is a rise of 10%.',
                'Then the quantity change: 50 g on 250 g is a rise of 20%.',
                'So the income elasticity is $20 \\div 10 = 2.0$.',
                'Now read the register: positive and above 1 — a normal good and a luxury at this income band.',
                'Hence branded tea behaves as a luxury for this household.',
              ],
              answer: 'Income elasticity 2.0 — a luxury (normal good with elasticity above 1).',
            },
            {
              q: 'Income rises by 20%. The quantity of whole wheat atta demanded rises by 6% and the quantity of coarse grain demanded falls by 10%. Classify both goods and say what happens to each good\'s budget share.',
              solution: [
                'Take atta first: elasticity is $6 \\div 20 = 0.3$, positive and below 1 — a necessity.',
                'So atta\'s spending rises, but more slowly than income, and its budget share falls.',
                'Then coarse grain: elasticity is $-10 \\div 20 = -0.5$, negative — an inferior good.',
                'So its demand and spending both fall as income rises, and its budget share falls further still.',
                'Hence atta is a necessity and coarse grain an inferior good, and both shed budget share as the household grows richer.',
              ],
              answer: 'Atta: necessity (0.3); coarse grain: inferior (−0.5); both lose budget share.',
            },
            {
              q: 'The price of cinema tickets rises 15% and a household\'s monthly spending on streaming subscriptions rises 9%. Compute the cross elasticity and classify the pair.',
              solution: [
                'The numerator is the streaming response: +9%.',
                'The denominator is the ticket price change: +15%.',
                'So the cross elasticity is $9 \\div 15 = 0.6$, positive.',
                'A positive cross elasticity marks the pair as substitutes — some viewers switch from the hall to the couch when tickets grow dearer.',
                'Hence the pair are (imperfect) substitutes.',
              ],
              answer: 'Cross elasticity +0.6 — substitutes.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A government expects household incomes to grow 25% over five years. The income elasticity of demand for electricity is 0.8 and for two-wheeler ownership is 1.6. By roughly what percentage will demand for each grow, other things equal, and which grows faster than income?',
              solution: [
                'Use the definition in reverse: $\\%\\Delta Q = E_Y \\times \\%\\Delta Y$.',
                'Now for electricity: $0.8 \\times 25\\% = 20\\%$ growth over the five years.',
                'And for two-wheelers: $1.6 \\times 25\\% = 40\\%$ growth over the same period.',
                'So electricity grows more slowly than income — its budget share falls — while two-wheelers grow faster than income.',
                'Hence the planner should expect capacity for 20% more electricity demand and 40% more two-wheelers, other things equal.',
              ],
              answer: 'Electricity demand grows about 20%; two-wheelers about 40%; only two-wheelers grow faster than income.',
            },
            {
              q: 'Handsets and data packs have a cross-price elasticity of −2.5. If the price of data falls 12%, what happens to handset demand, and why does the sign come out negative?',
              solution: [
                'Again use the definition in reverse: $\\%\\Delta Q_{handsets} = -2.5 \\times (-12\\%) = +30\\%$.',
                'So handset demand rises about 30% — cheaper data makes the handset more worth owning.',
                'The sign is negative because the numerator (handset demand, up) and the denominator (data price, down) point in opposite directions.',
                'That opposite pointing is exactly what complementarity means: the goods are used together, so cheapness in one pulls the other up.',
                'Hence handset demand rises about 30%, and the negative elasticity is the fingerprint of complements.',
              ],
              answer: 'Handset demand rises about 30%; the negative sign marks the pair as complements.',
            },
            {
              q: 'An analyst says: "Bus travel has an income elasticity of −1.2, so building more bus capacity is a mistake in a growing city." What has the analyst got right and what has he got wrong?',
              solution: [
                'Take what is right first: a negative income elasticity does mean bus travel is an inferior good, and demand from any given household tends to fall as incomes rise.',
                'But now check the aggregate: a growing city also gains people, and the demand curve is about quantity at each price for the market as a whole.',
                'And note what the number does not say: it says nothing about own-price elasticity — fares, service quality and route coverage can shift demand enormously.',
                'Also recall the time honesty: a household that buys a two-wheeler still rides the bus on congested corridors, so elasticities vary with the situation.',
                'Hence the analyst is right that the income elasticity is negative, but wrong to read a single elasticity as a capacity forecast — that needs the whole demand story, not one register.',
              ],
              answer: 'Right: bus travel is inferior (−1.2). Wrong: one income elasticity cannot settle a capacity question.',
            },
          ],
        },
      ],
    },
    {
      kind: 'formula',
      name: 'Income elasticity of demand',
      latex: 'E_Y = \\frac{\\%\\Delta Q_d}{\\%\\Delta Y}',
      note: 'Positive for normal goods, negative for inferior; 0 to 1 marks a necessity, above 1 a luxury.',
    },
    {
      kind: 'formula',
      name: 'Cross-price elasticity of demand',
      latex: 'E_{XY} = \\frac{\\%\\Delta Q_X}{\\%\\Delta P_Y}',
      note: 'Positive marks substitutes, negative marks complements, near zero marks unrelated goods.',
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-the-time-honesty',
  number: '4.4',
  title: 'The Time Honesty',
  concepts: [
    'elasticity as a situation, not a good',
    'short-run and long-run demand elasticity',
    'short-run and long-run supply elasticity',
    'habits and durable equipment',
    'capacity and entry',
    'the timing trap',
  ],
  objectives: [
    'Explain why elasticity is a property of a situation rather than of a good, with the time horizon as the leading example.',
    'Say why demand for a good is typically more inelastic in the short run than in the long run, with the mechanism (habits, owned equipment, switching costs) spelled out.',
    'Say why supply is typically more inelastic in the short run than in the long run, with the mechanism (fixed capacity, then entry) spelled out.',
    'Explain the policy consequence: a change whose short-run effect looks small can have a large long-run effect, and vice versa.',
    'Distinguish "no response observed yet" from "no response exists" when reading evidence.',
  ],
  prerequisites: ['fecon-computing-elasticity'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 4.1 computed elasticities as if a single number belonged to each good. It is time to be honest about that shorthand. Elasticity is a property of a *situation* — of a particular market, in a particular place, measured over a particular horizon — not a tattoo on the good itself. A two-wheeler is one thing to a commuter with a metro line at the door and another to a family in a town without buses. And the same market gives different answers over different horizons. This lesson is about the horizon, which economists call the difference between the **short run** and the **long run**.',
    },
    {
      kind: 'heading',
      text: 'What The Two Runs Mean',
    },
    {
      kind: 'para',
      text: 'The short run is not a fixed number of weeks; it is the period during which some things cannot change. The long run is the period in which they can. For a household, the short run is the stretch in which habits, equipment and contracts hold: the car already bought, the cylinder of cooking gas already on the stove, the school already chosen. For a firm, the short run is the stretch in which its factory, its fleet and its land are fixed; the long run is when it can build another. Each situation draws its own line between the two runs, and the economist\'s question is always the same: which responses are locked for now, and which are free to move?',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Short Run And Long Run',
      text: 'The **short run** is the horizon over which at least one important response is fixed — a stock of equipment, a habit, a capacity, a contract. The **long run** is the horizon over which all of them can adjust. Thus, an elasticity measured over the short run reflects the response available before the locked things can move; an elasticity measured over the long run reflects the response after they have.',
    },
    {
      kind: 'para',
      text: 'The general finding, stated as a rule with reasons rather than as a law without exceptions: demand is usually more inelastic in the short run and more elastic in the long run, and so is supply. The reasons differ on the two sides of the market, and it is the reasons that carry the examination marks.',
    },
    {
      kind: 'heading',
      text: 'Demand Over Time',
    },
    {
      kind: 'para',
      text: 'Consider the classic case: the price of petrol rises sharply. In the week after, most drivers change almost nothing — they still drive to work, the car is what it is, the distances are what they are. Short-run elasticity is low; the revenue test of Lesson 4.2 says the pump\'s revenue rises. But look again after five years. Some commuters have shifted to the metro; some families have replaced the sedan with a smaller car; some offices have moved closer to homes; delivery fleets have re-planned their routes. At every price the quantity demanded is now lower than it was. The demand curve itself has drifted left, and the *measured* response — quantity now versus quantity then — is much larger than anything visible in the first week.',
    },
    {
      kind: 'para',
      text: 'Three mechanisms do most of this work, and each deserves a name. **Habits**: consumption patterns adjust slowly, and the adjustment is real even when it is slow. **Durable equipment**: a household that owns a petrol water pump uses petrol whatever the price this month; it responds only when the pump is replaced. **Switching costs**: alternatives — a different route, a different appliance, a different supplier — take time to find, approve and adopt. Together they lock the short run in place and free the long run.',
    },
    {
      kind: 'heading',
      text: 'Supply Over Time',
    },
    {
      kind: 'para',
      text: 'The same story, different machinery. When the price of a crop rises, a farmer with land already sown can respond very little this season: supply is inelastic in the short run. Next season, the farmer shifts acreage towards the dearer crop; over a few years, other farmers enter, new orchards are planted, storage is built — supply becomes far more elastic. The general pattern: short-run supply is limited by **fixed capacity** (land, machines, licences, rooms); long-run supply is freed by **entry and investment**. A hotel cannot add rooms in a busy week; over five years it can add a wing, and so can its competitors.',
    },
    {
      kind: 'figure',
      caption: 'The same price rise on two horizons. In both panels the price rises from ₹60 to ₹80. On the short-run demand curve, steep, the quantity falls only a little — from 20 to 17 units. On the long-run demand curve, flatter, the same rise takes the quantity from 20 down to 10 units. Nothing in the short-run picture was false; it was simply measured before habits, equipment and switching had time to move.',
      svg: '<svg viewBox="0 0 700 330" role="img" aria-label="Two panels: a steep short-run demand curve shows a small quantity response to a price rise; a flatter long-run demand curve shows a large response to the same rise" width="100%"><rect x="6" y="8" width="330" height="314" rx="10" fill="#fffdf5" stroke="#5eead4" stroke-width="1.2"/><line x1="56" y1="250" x2="310" y2="250" stroke="#1c1917" stroke-width="1.4"/><line x1="56" y1="250" x2="56" y2="46" stroke="#1c1917" stroke-width="1.4"/><text x="183" y="290" text-anchor="middle" font-size="11.5" fill="#1c1917">Quantity (units)</text><text x="16" y="30" font-size="11.5" fill="#1c1917">Price (₹)</text><line x1="56" y1="110" x2="306" y2="110" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/><text x="314" y="114" font-size="11.5" font-weight="600" fill="#dc2626">₹80</text><line x1="56" y1="170" x2="306" y2="170" stroke="#1c1917" stroke-width="1.2" stroke-dasharray="4 3"/><text x="314" y="174" font-size="11.5" fill="#1c1917">₹60</text><line x1="56" y1="110" x2="56" y2="170" stroke="#dc2626" stroke-width="1.4"/><line x1="56" y1="90" x2="276" y2="200" stroke="#0f766e" stroke-width="2.2"/><text x="282" y="208" font-size="12" font-weight="600" fill="#0f766e">D short run</text><circle cx="116" cy="140" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.4"/><circle cx="146" cy="170" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.4"/><line x1="116" y1="140" x2="116" y2="250" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="146" y1="170" x2="146" y2="250" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="4 3"/><text x="116" y="266" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">20</text><text x="146" y="266" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">17</text><text x="183" y="60" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">short run: quantity falls 20 → 17</text><rect x="364" y="8" width="330" height="314" rx="10" fill="#fffdf5" stroke="#5eead4" stroke-width="1.2"/><line x1="414" y1="250" x2="668" y2="250" stroke="#1c1917" stroke-width="1.4"/><line x1="414" y1="250" x2="414" y2="46" stroke="#1c1917" stroke-width="1.4"/><text x="541" y="290" text-anchor="middle" font-size="11.5" fill="#1c1917">Quantity (units)</text><text x="374" y="30" font-size="11.5" fill="#1c1917">Price (₹)</text><line x1="414" y1="110" x2="664" y2="110" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/><text x="672" y="114" font-size="11.5" font-weight="600" fill="#dc2626">₹80</text><line x1="414" y1="170" x2="664" y2="170" stroke="#1c1917" stroke-width="1.2" stroke-dasharray="4 3"/><text x="672" y="174" font-size="11.5" fill="#1c1917">₹60</text><line x1="414" y1="110" x2="414" y2="170" stroke="#dc2626" stroke-width="1.4"/><line x1="414" y1="90" x2="504" y2="290" stroke="#16a34a" stroke-width="2.2"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="502" y="288" font-size="12" font-weight="600" fill="#16a34a">D long run</text><circle cx="454" cy="140" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.4"/><circle cx="524" cy="170" r="4.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.4"/><line x1="454" y1="140" x2="454" y2="250" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="524" y1="170" x2="524" y2="250" stroke="#16a34a" stroke-width="1.1" stroke-dasharray="4 3"/><text x="454" y="266" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">20</text><text x="524" y="266" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">10</text><text x="541" y="60" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">long run: quantity falls 20 → 10</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the two panels together. The same ₹20 price rise, the same starting point, two different quantity responses: three units in the short run, ten in the long run. The short-run curve is steeper because the locked responses are still locked; the long-run curve is flatter because they have moved. If this looks like the difference between a movement and a shift from Lesson 3.1, it should: the long run does not slide further down the same curve — habits, equipment and capacity *change*, and the whole relationship moves.',
    },
    {
      kind: 'heading',
      text: 'Why The Horizon Matters To Policy',
    },
    {
      kind: 'para',
      text: 'Two policy readings follow, one from each side of the trap. First, a change whose short-run effect looks small can be large in the long run. A fuel tax barely deters driving in its first month — and still reshapes car purchases, commutes and industrial furnaces over a decade, which is exactly why long-horizon policy is argued about so fiercely. Second, a change whose short-run effect looks dramatic can fade. A price spike draws a burst of new supply within a few years — new capacity, new entry — and the price retreats. Producers planning as if the spike were permanent have been caught by this for as long as markets have existed.',
    },
    {
      kind: 'figure',
      caption: 'A market\'s answer to a price rise, week by week and year by year. In the week of the rise, almost nothing moves — the equipment is owned, the routes are fixed. Within a year, some substitution happens. After five years, habits, durable goods and capacity have all adjusted, and the quantity stands at its long-run level. The arrows mark the drift, not a movement along one curve.',
      svg: '<svg viewBox="0 0 720 300" role="img" aria-label="A time arrow from the week of a price change to five years later, with the quantity response growing at each stage" width="100%"><rect x="10" y="30" width="150" height="120" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/><text x="85" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">The week after</text><text x="85" y="82" text-anchor="middle" font-size="11" fill="#166534">quantity −1.5%</text><text x="85" y="100" text-anchor="middle" font-size="10.5" fill="#166534">the car is owned, the route is set;</text><text x="85" y="116" text-anchor="middle" font-size="10.5" fill="#166534">almost nothing can move</text><rect x="285" y="30" width="150" height="120" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/><text x="360" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">Within a year</text><text x="360" y="82" text-anchor="middle" font-size="11" fill="#166534">quantity −8%</text><text x="360" y="100" text-anchor="middle" font-size="10.5" fill="#166534">some trips re-planned, some</text><text x="360" y="116" text-anchor="middle" font-size="10.5" fill="#166534">equipment replaced at the margin</text><rect x="560" y="30" width="150" height="120" rx="10" fill="#fef3c7" stroke="#16a34a" stroke-width="1.5"/><text x="635" y="58" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">After five years</text><text x="635" y="82" text-anchor="middle" font-size="11" fill="#166534">quantity −25%</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="635" y="100" text-anchor="middle" font-size="10.5" fill="#166534">habits re-formed, durables replaced,</text><text x="635" y="116" text-anchor="middle" font-size="10.5" fill="#166534">capacity and entry re-planned</text><line x1="160" y1="90" x2="283" y2="90" stroke="#ea580c" stroke-width="2.2"/><polygon points="285,90 275,85 275,95" fill="#ea580c"/><line x1="435" y1="90" x2="558" y2="90" stroke="#ea580c" stroke-width="2.2"/><polygon points="560,90 550,85 550,95" fill="#ea580c"/><line x1="85" y1="235" x2="635" y2="235" stroke="#0d9488" stroke-width="2.2"/><polygon points="643,235 633,230 633,240" fill="#0d9488"/><text x="360" y="222" text-anchor="middle" font-size="11.5" fill="#0d9488">time — the horizon over which the locked responses come free</text><text x="85" y="262" text-anchor="middle" font-size="11" fill="#166534">elasticity 0.1</text><text x="360" y="262" text-anchor="middle" font-size="11" fill="#166534">elasticity 0.4</text><text x="635" y="262" text-anchor="middle" font-size="11" fill="#166534">elasticity 1.2</text><text x="360" y="288" text-anchor="middle" font-size="10.5" fill="#1c1917">the same 20% price rise, measured on three horizons (assumed values)</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Timing Trap',
      text: 'The analyst\'s error is not miscomputing the elasticity — it is reading a short-run measurement as if it were the long-run truth. "No response observed yet" is not "no response exists". Before accepting any elasticity as a guide to a long-run decision, ask: which responses were locked when this number was measured? If habits, equipment or capacity were still locked, the long-run elasticity is likely to be larger in size.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Two Runs Are Not Calendar Weeks',
      text: 'Students often ask how many weeks the short run is. The honest answer: it depends on the market. The short run for a vegetable vendor is one morning; for a power plant it is several years; for a railway it can be a decade. Define the run by *what is locked*, never by the calendar — an examiner rewards the definition with the mechanism, not a number of months.',
    },
    {
      kind: 'para',
      text: 'Indian debates speak this lesson\'s language constantly, even when they do not use its terms. Electricity tariffs are argued about with both horizons in view: a tariff rise barely deters use in the first month, but shapes appliance purchases and building design for years. Fare revisions on railways and metros are weighed the same way. And fuel pricing is the standing case: short-run use is captive, long-run choices — the vehicle bought, the home located, the plant built — are not. In each case the policy number that matters is not the first month\'s response but the fifth year\'s.',
    },
    {
      kind: 'para',
      text: 'A final placement note, in the spirit of the no-duplication rule this book keeps. This lesson is the first pass: the full apparatus of cost curves and entry that makes long-run supply elastic — or not — is Chapter 6\'s business and, beyond it, Microeconomics\'; the habits that make long-run demand slow are named properly in the Behavioural Economics book. Here we needed only the honest statement and its mechanism.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination Corner',
      text: 'The exam-style shapes for this lesson: explain with a diagram why the same price rise gives a small short-run and a large long-run quantity response; explain why supply to a hotel market is inelastic over a weekend and elastic over five years; discuss a policy (a fuel tax, an electricity tariff rise) naming which effects belong to which horizon. Every answer should name the locked response — habit, durable, capacity — that defines the short run.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Short run',
          def: 'The horizon over which at least one important response — equipment, habit, capacity, contract — is fixed.',
        },
        {
          term: 'Long run',
          def: 'The horizon over which all responses, including capacity and entry, can adjust.',
        },
        {
          term: 'Short-run elasticity',
          def: 'The response measured while the locked inputs are still locked — typically small in size.',
        },
        {
          term: 'Long-run elasticity',
          def: 'The response measured after equipment, habits and capacity have adjusted — typically larger in size than the short-run value.',
        },
        {
          term: 'Durable equipment',
          def: 'Goods already owned that keep a household using a complementary input whatever its current price — the classic short-run lock.',
        },
        {
          term: 'Switching cost',
          def: 'The time, effort or money needed to move to an alternative, which delays the long-run response into the long run.',
        },
        {
          term: 'Fixed capacity',
          def: 'The plant, land, rooms or licences a supplier cannot change this period — the classic short-run lock on the supply side.',
        },
        {
          term: 'Entry',
          def: 'New firms arriving in a market attracted by profits — the supply side\'s long-run response.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The price of electricity rises. Which response belongs to the SHORT run?',
          options: ['Households replacing geysers with efficient ones.', 'Factories shifting production to off-peak hours gradually.', 'Almost no change in use this month — the appliances are owned and in use.', 'New power-efficient buildings being designed and built.'],
          answer: 2,
          explain: 'In the short run the stock of appliances is fixed, so use changes very little. Equipment replacement, load-shifting and new building design are all long-run responses that take months or years to arrive.',
        },
        {
          q: 'Why is short-run supply of hotel rooms in a fully booked hill station inelastic?',
          options: ['Because builders are lazy.', 'Because rooms and licences are fixed within the season — capacity cannot be added quickly.', 'Because tourists do not care about price.', 'Because the demand curve is steep.'],
          answer: 1,
          explain: 'Inelastic supply means quantity supplied responds little to price. Over a weekend or a season, the stock of rooms is what it is; over years, new wings and new hotels arrive. The demand curve\'s steepness is a different question entirely.',
        },
        {
          q: 'A city debates a big rise in parking charges. In the first month, car use barely falls. A councillor concludes parking charges never reduce car use. What is the error?',
          options: ['The councillor measured the wrong price.', 'The councillor read a short-run response as the long-run truth — the timing trap.', 'The councillor should have looked at supply instead.', 'The councillor forgot to compute the revenue test.'],
          answer: 1,
          explain: 'The first month\'s response is measured while habits and routines are locked. Over the long run, commuters re-plan: some shift mode, some re-locate, some consolidate trips. "No response observed yet" is not "no response exists".',
        },
        {
          q: 'For MOST goods, how do short-run and long-run price elasticities of demand compare?',
          options: ['The long-run elasticity is typically larger in size than the short-run one.', 'The short-run elasticity is typically larger in size.', 'They are always equal — elasticity is a property of the good.', 'The long-run elasticity is always zero.'],
          answer: 0,
          explain: 'Habits, owned equipment and switching costs lock the short run; over the long run they all adjust, so the quantity responds more. Elasticity is a property of a situation, not of the good — which is also why "always" answers deserve suspicion.',
        },
        {
          q: 'A price spike draws a burst of new supply within three years and the price falls back. Which mechanism made supply elastic in the long run?',
          options: ['Habit formation', 'Entry and investment in new capacity', 'The law of demand', 'A shift of the demand curve'],
          answer: 1,
          explain: 'Fixed capacity limits the short-run supply response; entry and investment — new plantings, new factories, new hotels — are the long-run response that brings the price back down. Habits belong to demand, and the law of demand works the other side of the market.',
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
              q: 'State, in one line each, what locks the SHORT-run response of (a) a household\'s demand for cooking gas and (b) a farm\'s supply of mangoes.',
              solution: [
                'For the household: the stove and the cooking habits are already in place, and substitutes for cooking gas are not at hand within the month.',
                'So the short-run quantity demanded of gas falls very little even when its price rises.',
                'For the farm: the orchard is planted; the trees that exist this season are the trees that will fruit.',
                'So the short-run quantity supplied responds very little even when the price of mangoes rises.',
                'Hence (a) is locked by durable equipment and habit, and (b) by fixed capacity — the same lesson on the two sides of the market.',
              ],
              answer: '(a) owned equipment and habit; (b) planted capacity — the standing orchard.',
            },
            {
              q: 'A metro city raises fuel prices 25%. In the first quarter, fuel use falls 2.5%. Estimate the short-run elasticity, and say whether the long-run elasticity should be expected to be larger or smaller in size.',
              solution: [
                'Compute the short-run elasticity directly: $-2.5 \\div 25 = -0.1$.',
                'So measured on this horizon, demand is strongly inelastic.',
                'Now ask what was locked during the quarter: vehicles owned, commutes arranged, appliances installed.',
                'Over the long run those all adjust — vehicles are replaced, commutes re-planned, locations re-chosen.',
                'Hence the long-run elasticity should be expected to be larger in size than 0.1.',
              ],
              answer: 'Short-run elasticity −0.1; the long-run value should be larger in size.',
            },
            {
              q: 'Name the horizon — short run or long run — for each response: (i) a restaurant cannot serve more customers tonight; (ii) three new restaurants open over two years; (iii) a smoker cuts down after several years of price rises.',
              solution: [
                'Take (i): tonight the seating and kitchen are fixed capacity — the short run.',
                'Then (ii): opening new restaurants is entry and investment — the long run.',
                'And (iii): cutting down after years is habit slowly adjusting — a long-run demand response.',
                'So the register is: (i) short run, (ii) long run, (iii) long run.',
                'Hence capacity and entry define the supply-side runs, and habit formation the demand-side one.',
              ],
              answer: '(i) short run; (ii) long run; (iii) long run.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A state government argues: "The modest first-year fall in electricity use after our tariff rise proves households do not respond to price, so we can raise tariffs freely for revenue." Write the honest economic reply in four steps.',
              solution: [
                'First grant the measurement: a first-year fall of a few percent does imply a small short-run elasticity.',
                'But now name the lock: appliances, wiring and building design were all fixed during that year, so the short-run response could not have been large even if households were fully responsive.',
                'And warn about the long run: efficient appliances at replacement time, solar rooftops at installation time and industrial processes at upgrade time all respond to the tariff — the long-run elasticity is larger.',
                'So a revenue plan built on a short-run elasticity alone will overstate the revenue and understate the fall in use over the years.',
                'Hence the reply: the first-year evidence measures the locked response only; the revenue forecast must use the long-run elasticity too.',
              ],
              answer: 'The first year measures the locked response only; long-run elasticities are larger, so revenue plans built on short-run numbers overstate what tariffs will raise.',
            },
            {
              q: 'The price of a metal rises 40%. Within two years, world output of the metal rises 12%. Which elasticity did the world just reveal, and why did it take two years to appear?',
              solution: [
                'Identify the response: a 12% quantity response to a 40% price change gives a supply elasticity of about $12 \\div 40 = 0.3$.',
                'Now classify the horizon: two years is long enough for mines to re-open and smelters to extend — this is closer to a long-run reading.',
                'But notice the mechanism: opening or extending a mine needs prospecting, permits, machinery and finance — that is why the response did not appear in weeks.',
                'So the world revealed a long-run supply elasticity of roughly 0.3, with the two-year lag being the time entry and investment take to arrive.',
                'Hence the price spike was large precisely because the response was slow — the two facts are the same fact.',
              ],
              answer: 'A long-run supply elasticity of about 0.3; the lag is the time new capacity takes to come online.',
            },
            {
              q: 'Why is "the elasticity of demand for water is 0.2" an incomplete sentence? State it fully, in the form this lesson would insist on.',
              solution: [
                'Spot the missing part: the sentence names no horizon and no market.',
                'Now supply the horizon: for the town measured, over the first year after a tariff change, the elasticity is 0.2 — habit, plumbing and garden planting still largely fixed.',
                'Then supply the market: the same town\'s new housing colonies with metered supply and drip gardens will show a different number.',
                'So the honest sentence reads: "the one-year price elasticity of demand for metered water in this town was measured at 0.2".',
                'Hence elasticity is a property of a situation — good, market, place and horizon all belong inside the sentence.',
              ],
              answer: 'It must read: the elasticity *of this market, over this horizon, after this change* — 0.2 is the number, not the sentence.',
            },
          ],
        },
      ],
    },
    {
      kind: 'formula',
      name: 'The two-horizon reading',
      latex: '|E_{long}| > |E_{short}| \\quad \\text{(the usual finding)}',
      note: 'Sizes, not signs: long-run demand and supply typically respond more because habits, equipment and capacity have come free.',
    },
  ],
}

const lesson5: Lesson = {
  id: 'fecon-percentage-changes-and-elasticities',
  number: '4.5',
  title: 'Percentage Changes and Elasticities',
  concepts: [
    'the base problem of percentage changes',
    'why direction changes the measured percentage',
    'the midpoint (arc) elasticity method',
    'symmetry of the midpoint formula',
    'elasticity along a linear demand curve',
    'unit-free measurement',
  ],
  objectives: [
    'Compute a percentage change correctly, stating the base used, and show why the same distance gives different percentages in the two directions.',
    'Explain when the simple percentage formula is acceptable and when it becomes ambiguous.',
    'Compute the midpoint (arc) elasticity of demand between two points, and verify that it gives the same value in both directions.',
    'Show that elasticity varies along a straight-line demand curve — elastic at the top, unit at the middle, inelastic at the bottom — by computing it on all three segments.',
    'Verify that elasticity is unit-free: the same price-quantity table in rupees and paise gives the same elasticity.',
  ],
  prerequisites: ['fecon-computing-elasticity'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 4.1 divided one percentage by another and moved on quickly. This lesson slows down on the percentages themselves, because they are where most marks are lost. A percentage change needs a base — the starting value it is measured against — and the innocent-looking choice of base quietly changes the number. Fix that problem once, honestly, and the elasticity computations of this whole chapter become mechanical.',
    },
    {
      kind: 'heading',
      text: 'The Base Problem',
    },
    {
      kind: 'para',
      text: 'Watch a price move from ₹100 to ₹120 and back. The rise is ₹20 measured against ₹100: a 20% increase. The fall is the same ₹20 measured against ₹120: a fall of about 16.7%. The distance is identical; the percentage is not, because the base moved. There is no trick here — only arithmetic doing what it is told. The figure below draws the round trip.',
    },
    {
      kind: 'figure',
      caption: 'The same ₹20 distance, two different percentages. Rising from ₹100 to ₹120, the change is measured on the base ₹100 and reads +20%. Falling back from ₹120 to ₹100, the same distance is measured on the base ₹120 and reads −16.7%. The percentage a change reports depends on which end of the move you measure from — this is the base problem.',
      svg: '<svg viewBox="0 0 640 240" role="img" aria-label="A price line from 100 to 120 and back, showing plus 20 percent up and minus 16.7 percent down" width="100%"><line x1="50" y1="160" x2="580" y2="160" stroke="#1c1917" stroke-width="1.4"/><polygon points="588,160 578,155.5 578,164.5" fill="#1c1917"/><text x="604" y="164" font-size="11.5" fill="#1c1917">time</text><circle cx="150" cy="160" r="6" fill="#16a34a" stroke="#ffffff" stroke-width="1.6"/><text x="150" y="190" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">₹100</text><circle cx="370" cy="160" r="6" fill="#ea580c" stroke="#ffffff" stroke-width="1.6"/><text x="370" y="190" text-anchor="middle" font-size="12" font-weight="600" fill="#166534">₹120</text><circle cx="590" cy="160" r="0" fill="none"/><line x1="150" y1="120" x2="364" y2="120" stroke="#ea580c" stroke-width="2.2"/><polygon points="370,120 360,115.5 360,124.5" fill="#ea580c"/><text x="258" y="106" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ea580c">+20% (base ₹100)</text><text x="258" y="140" text-anchor="middle" font-size="11" fill="#166534">the rise: 20 on 100</text><line x1="370" y1="70" x2="196" y2="70" stroke="#dc2626" stroke-width="2.2"/><polygon points="190,70 200,65.5 200,74.5" fill="#dc2626"/><text x="282" y="56" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">−16.7% (base ₹120)</text><text x="282" y="90" text-anchor="middle" font-size="11" fill="#166534">the fall: 20 on 120</text><text x="320" y="222" text-anchor="middle" font-size="10.5" fill="#1c1917">the same ₹20, but the two directions report different percentages</text></svg>',
    },
    {
      kind: 'para',
      text: 'For elasticity this matters immediately. Recall the definition: the percentage change in quantity divided by the percentage change in price. Between two points on a demand curve, which price is the base for the price change, and which quantity the base for the quantity change? The starting point, or the ending point? The two choices give two different elasticities for the very same pair of points — and an examiner will notice which one you used.',
    },
    {
      kind: 'example',
      title: 'On the demand curve of a bus service, at a fare of ₹20 ridership is 1,000 a day and at ₹30 it is 800 a day. Compute the price elasticity of demand (a) taking the starting values as the base, (b) taking the ending values as the base.',
      steps: [
        'Take the move from ₹20 to ₹30: the price change is ₹10 on a base of ₹20, which is +50%.',
        'And ridership falls from 1,000 to 800: a change of 200 on a base of 1,000, which is −20%.',
        'So the elasticity on the starting base is $-20 \\div 50 = -0.4$.',
        'Now reverse the roles and measure the same two points the other way, from ₹30 down to ₹20: the price change is −₹10 on a base of ₹30, which is −33.3%.',
        'And ridership rises from 800 to 1,000: a change of 200 on a base of 800, which is +25%.',
        'So the elasticity on the ending base is $25 \\div (-33.3) \\approx -0.75$.',
        'Hence the same pair of points gives −0.4 or −0.75 depending only on which end was chosen as the base — the ambiguity this lesson exists to remove.',
      ],
      answer: 'Starting base: −0.4. Ending base: −0.75. Same points, two answers.',
    },
    {
      kind: 'para',
      text: 'Neither answer is wrong; each answers a slightly different question. When the change is small — a rupee or two on a large price — the two answers are close, and the simple formula is a reasonable shorthand: state the base and proceed. When the change is large, as above, the gap between the two readings is too wide to shrug off, and something better is needed.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Never Write A Baseless Percentage',
      text: 'A percentage change without a stated base is not a number — it is half a number. In an examination answer, write "measured on the starting value" or "measured by the midpoint method" before dividing. Half the lost marks in elasticity questions are lost for silent, inconsistent bases, not for wrong division.',
    },
    {
      kind: 'heading',
      text: 'The Midpoint Method',
    },
    {
      kind: 'para',
      text: 'The clean resolution is to stop taking sides: measure the change against the *average* of the two values. The price change is ₹10 measured against the average of ₹20 and ₹30, which is ₹25; the quantity change of 200 is measured against the average of 1,000 and 800, which is 900. This is the **midpoint** or **arc** method, and because both ends of the move are averaged, the formula no longer cares which end you started from.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Midpoint (Arc) Elasticity',
      text: 'The **midpoint elasticity** between two points measures each change on the average of its two values. Thus, $E = \\dfrac{\\Delta Q / \\bar{Q}}{\\Delta P / \\bar{P}}$, where $\\bar{Q}$ is the average of the two quantities and $\\bar{P}$ is the average of the two prices. The same two points give the same elasticity in either direction.',
    },
    {
      kind: 'example',
      title: 'Compute the midpoint elasticity for the bus fare: ₹20 with 1,000 riders and ₹30 with 800 riders, and verify that reversing the direction leaves the answer unchanged.',
      steps: [
        'Take the average price: $(20 + 30) \\div 2 = ₹25$.',
        'And the average quantity: $(1{,}000 + 800) \\div 2 = 900$ riders.',
        'Now the price change on the average base: $10 \\div 25 = 0.4$, that is 40%.',
        'And the quantity change on its average base: $200 \\div 900 \\approx 0.222$, that is about 22.2%.',
        'So the midpoint elasticity is $-22.2 \\div 40 \\approx -0.56$.',
        'Check, now, by reversing the direction: the price change is −₹10 on the same average ₹25, and the quantity change is +200 on the same average 900 — the two percentages change sign together, and the elasticity is again $-0.56$.',
        'Hence the midpoint reading is −0.56 from either end, the ambiguity removed by construction.',
      ],
      answer: 'Midpoint elasticity ≈ −0.56, identical in both directions.',
    },
    {
      kind: 'para',
      text: 'The symmetry is not luck. Reversing the direction flips the sign of both numerator and denominator while leaving their sizes — and the averages — untouched, so the ratio is unchanged. The midpoint method is also unit-free in a way the next section will verify with numbers: measure prices in rupees or in paise, quantities in kilos or in grams, and the elasticity comes out the same, because each percentage is a pure ratio.',
    },
    {
      kind: 'heading',
      text: 'Elasticity Along A Straight Line',
    },
    {
      kind: 'para',
      text: 'One further surprise finishes the arithmetic. Take the book\'s standing demand curve, $P = 100 - 2Q$, and travel down it. The slope never changes — every step of ₹10 in price buys the same 5 units. But the elasticity changes at every step, because the *base* changes: near the top a ₹10 move is a small percentage of a large price and a large percentage of a small quantity; near the bottom the roles reverse.',
    },
    {
      kind: 'example',
      title: 'On the demand curve P = 100 − 2Q, compute the midpoint elasticity on the top segment (from Q = 5 to Q = 10), the middle segment (from Q = 20 to Q = 25), and the bottom segment (from Q = 40 to Q = 45).',
      steps: [
        'Take the top segment first: at $Q = 5$, $P = 90$; at $Q = 10$, $P = 80$. The averages are $\\bar{Q} = 7.5$ and $\\bar{P} = 85$.',
        'So the quantity change is $5 \\div 7.5 \\approx 66.7\\%$ and the price change is $10 \\div 85 \\approx 11.8\\%$.',
        'Hence the top-segment elasticity is $66.7 \\div 11.8 \\approx 5.7$ — strongly elastic.',
        'Now the middle: at $Q = 20$, $P = 60$; at $Q = 25$, $P = 50$. The averages are $\\bar{Q} = 22.5$ and $\\bar{P} = 55$.',
        'So the quantity change is $5 \\div 22.5 \\approx 22.2\\%$ and the price change is $10 \\div 55 \\approx 18.2\\%$.',
        'Hence the middle-segment elasticity is $22.2 \\div 18.2 \\approx 1.2$ — near unit.',
        'And the bottom: at $Q = 40$, $P = 20$; at $Q = 45$, $P = 10$. The averages are $\\bar{Q} = 42.5$ and $\\bar{P} = 15$.',
        'So the quantity change is $5 \\div 42.5 \\approx 11.8\\%$ and the price change is $10 \\div 15 \\approx 66.7\\%$.',
        'Hence the bottom-segment elasticity is $11.8 \\div 66.7 \\approx 0.18$ — strongly inelastic.',
        'Hence one straight line carries elastic at the top, near-unit in the middle, and inelastic at the bottom, with constant slope throughout.',
      ],
      answer: 'Top ≈ 5.7 (elastic); middle ≈ 1.2 (near unit); bottom ≈ 0.18 (inelastic).',
    },
    {
      kind: 'figure',
      caption: 'The demand curve P = 100 − 2Q, one constant slope, three elasticities. The top segment measured by the midpoint method gives about 5.7 — elastic: a ₹10 cut is a small percentage of a high price but 5 units is a large percentage of a small quantity. The middle segment gives about 1.2, near unit. The bottom segment gives about 0.18 — inelastic: the same ₹10 is now a large percentage of a low price. The revenue rectangles hint at Lesson 4.2: cuts raise revenue near the top and cut it near the bottom.',
      svg: '<svg viewBox="0 0 620 400" role="img" aria-label="A linear demand curve marked at three segments with midpoint elasticities 5.7 at the top, 1.2 in the middle and 0.18 at the bottom" width="100%"><line x1="70" y1="330" x2="540" y2="330" stroke="#1c1917" stroke-width="1.5"/><line x1="70" y1="330" x2="70" y2="40" stroke="#1c1917" stroke-width="1.5"/><text x="305" y="372" text-anchor="middle" font-size="12" fill="#1c1917">Quantity (units per week)</text><text x="8" y="26" font-size="12" fill="#1c1917">Price (₹)</text><line x1="70" y1="50" x2="470" y2="250" stroke="#0f766e" stroke-width="2.4"/><text x="478" y="258" font-size="12.5" font-weight="600" fill="#0f766e">D: P = 100 − 2Q</text><circle cx="120" cy="80" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/><circle cx="170" cy="130" r="5" fill="#16a34a" stroke="#ffffff" stroke-width="1.5"/><text x="150" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">top: E ≈ 5.7</text><text x="150" y="96" text-anchor="middle" font-size="10.5" fill="#166534">elastic — cut price, revenue rises</text><circle cx="270" cy="180" r="5" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/><circle cx="320" cy="230" r="5" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/><text x="330" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">middle: E ≈ 1.2</text><text x="330" y="221" text-anchor="middle" font-size="10.5" fill="#166534">near unit — revenue nearly still</text><circle cx="420" cy="280" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="470" cy="330" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="470" y="288" text-anchor="end" font-size="12" font-weight="700" fill="#dc2626">bottom: E ≈ 0.18</text><text x="470" y="304" text-anchor="end" font-size="10.5" fill="#166534">inelastic — cut price, revenue falls</text><line x1="70" y1="130" x2="170" y2="130" stroke="#5eead4" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="170" y1="130" x2="170" y2="330" stroke="#5eead4" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="70" y1="230" x2="320" y2="230" stroke="#5eead4" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="320" y1="230" x2="320" y2="330" stroke="#5eead4" stroke-width="1.1" stroke-dasharray="4 3"/><text x="120" y="346" text-anchor="middle" font-size="11" fill="#1c1917">5</text><text x="170" y="346" text-anchor="middle" font-size="11" fill="#1c1917">10</text><text x="270" y="346" text-anchor="middle" font-size="11" fill="#1c1917">20</text><text x="320" y="346" text-anchor="middle" font-size="11" fill="#1c1917">25</text><text x="420" y="346" text-anchor="middle" font-size="11" fill="#1c1917">40</text><text x="470" y="346" text-anchor="middle" font-size="11" fill="#1c1917">45</text><text x="66" y="84" text-anchor="end" font-size="11" fill="#1c1917">90</text><text x="66" y="134" text-anchor="end" font-size="11" fill="#1c1917">80</text><text x="66" y="234" text-anchor="end" font-size="11" fill="#1c1917">50</text><text x="66" y="284" text-anchor="end" font-size="11" fill="#1c1917">20</text><text x="66" y="334" text-anchor="end" font-size="11" fill="#1c1917">10</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the figure as a whole story. The same line, the same slope, and yet a seller near the top of this demand curve faces a market that rewards price cuts (elastic), a seller near the middle faces a market indifferent to them (unit), and a seller near the bottom faces a market that punishes them (inelastic). The revenue test of Lesson 4.2 was never a fact about the good; it was a fact about *where on the curve you are standing*. That single sentence is the most examined idea in this chapter.',
    },
    {
      kind: 'heading',
      text: 'Unit-Free, Once And For All',
    },
    {
      kind: 'para',
      text: 'One more verification earns the midpoint method its keep. Because each percentage is a ratio of same-united quantities, the elasticity carries no units at all — and it must not matter which unit the data arrived in. Check: the bus fare reading was −0.56 with fares in rupees and riders in heads. Restate the fares in paise — ₹20 is 2,000 paise, ₹30 is 3,000 paise — and recompute. The price change is 1,000 paise on an average base of 2,500 paise: 40%, exactly as before. The elasticity is again −0.56. An examiner\'s favourite trap — switching units mid-problem to see whether the candidate understands what the number is made of — dissolves on contact.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination Corner',
      text: 'The exam-style shapes of this lesson: compute a percentage change with an explicit base; compute the midpoint elasticity between two price-quantity pairs and confirm it is direction-free; place three segments of a linear demand curve as elastic, unit and inelastic with the arithmetic shown; explain in one sentence why a good measured in rupees and paise gives the same elasticity. In every answer, write the base before dividing — that habit alone earns the marks.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Base of a percentage change',
          def: 'The starting value against which a change is measured; the same distance gives different percentages on different bases.',
        },
        {
          term: 'Midpoint (arc) elasticity',
          def: 'The elasticity between two points computed with the average of the two prices and the average of the two quantities as the bases, giving the same value in either direction.',
        },
        {
          term: 'Simple (point) percentage',
          def: 'A change divided by its starting value; acceptable for small changes or when the base is stated, ambiguous for large ones.',
        },
        {
          term: 'Unit-free measure',
          def: 'A number that does not change when the units of the data change; elasticity is one, because each percentage is a ratio of same-united quantities.',
        },
        {
          term: 'Elastic segment',
          def: 'The stretch of a demand curve where the measured elasticity exceeds 1 — typically the upper end of a linear curve, where price is high and quantity low.',
        },
        {
          term: 'Inelastic segment',
          def: 'The stretch of a demand curve where the measured elasticity is below 1 — typically the lower end of a linear curve, where price is low and quantity high.',
        },
        {
          term: 'Direction-free measure',
          def: 'A computation whose result does not depend on which end of a move is treated as the start; the midpoint elasticity is the standard direction-free measure.',
        },
        {
          term: 'Elasticity at a point',
          def: 'The value the elasticity takes at a single price-quantity pair; on a linear demand curve it falls as quantity rises, passing unit elasticity at the curve\'s midpoint.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A price falls from ₹60 to ₹50. Measured on the starting value, the percentage fall is:',
          options: ['10%', '16.7%', '20%', '−16.7%'],
          answer: 1,
          explain: 'The fall of ₹10 measured on the starting base of ₹60 is $10 \\div 60 \\approx 16.7\\%$. Measured on the ending base ₹50 it would read 20% — the two readings disagree, which is exactly the base problem. The sign is separately handled when computing elasticity.',
        },
        {
          q: 'Why does the midpoint method give the same elasticity whichever direction you measure from?',
          options: ['Because it uses the larger value as the base.', 'Because reversing the direction flips the signs of both numerator and denominator while leaving the averages — and the ratio — unchanged.', 'Because it rounds to one decimal place.', 'Because it assumes the demand curve is flat.'],
          answer: 1,
          explain: 'The averages are the same two points whichever end you start from, and both percentages change sign together, so the division lands on the same number. The method assumes nothing about the curve\'s shape and does not round anything away.',
        },
        {
          q: 'On a straight-line demand curve, where is demand most elastic?',
          options: ['At the middle, where revenue is stable.', 'At the lower end, where quantity is large.', 'At the upper end, where price is high and quantity small.', 'Everywhere — a straight line has one elasticity.'],
          answer: 2,
          explain: 'Near the top, a given price change is a small percentage of a high price while the quantity change is a large percentage of a small quantity, so the ratio exceeds 1. Constant slope does NOT mean constant elasticity — that confusion is the classic slip.',
        },
        {
          q: 'Between two points, the simple formula gives −0.4 measured one way and −0.75 measured the other. The midpoint method will give:',
          options: ['−0.4', '−0.75', 'a single value between the two, the same in both directions', 'the average of the two absolute values only when the curve is straight'],
          answer: 2,
          explain: 'The midpoint reading averages the bases, landing between the two one-sided readings — about −0.56 in the lesson\'s bus example — and by construction is identical whichever end you measure from.',
        },
        {
          q: 'A candidate computes an elasticity as −0.56 with prices in rupees, then recomputes with the same data in paise. The second reading is:',
          options: ['−560, because paise are a hundredth of a rupee', '−0.0056, because the values grew a hundredfold', '−0.56, because each percentage is a ratio of same-united quantities and the units cancel', 'impossible to compute without converting quantities too'],
          answer: 2,
          explain: 'Every percentage divides a change by a base measured in the SAME unit, so the unit cancels inside each ratio; the elasticity is unit-free. No conversion of quantities is needed — riders were already heads in both readings.',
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
              q: 'Quantity rises from 400 to 460. State the percentage rise measured on (a) the starting value and (b) the midpoint method.',
              solution: [
                'Take (a): the change is 60 on a base of 400, which is $60 \\div 400 = 15\\%$.',
                'Then (b): the average quantity is $(400 + 460) \\div 2 = 430$.',
                'So the change of 60 on the midpoint base is $60 \\div 430 \\approx 14\\%$.',
                'Hence 15% on the starting base and about 14% by the midpoint — close here, because the change is small.',
              ],
              answer: '(a) +15%; (b) about +14%.',
            },
            {
              q: 'A cinema cuts its ticket price from ₹250 to ₹200 and weekly sales rise from 800 to 1,000. Compute the midpoint price elasticity of demand.',
              solution: [
                'Take the average price: $(250 + 200) \\div 2 = ₹225$.',
                'And the average quantity: $(800 + 1{,}000) \\div 2 = 900$ tickets.',
                'Now the price change: ₹50 on ₹225 is $50 \\div 225 \\approx 22.2\\%$.',
                'And the quantity change: 200 on 900 is $200 \\div 900 \\approx 22.2\\%$.',
                'So the elasticity is $22.2 \\div 22.2 = 1.0$ at the midpoint — unit elastic over this stretch.',
                'Hence the cut leaves weekly revenue almost exactly where it was, on the boundary the revenue test marks.',
              ],
              answer: 'Midpoint elasticity = 1.0 (unit elastic).',
            },
            {
              q: 'The same ₹10 change is measured on a ₹40 base and on a ₹400 base. Which gives the larger percentage, and why does the comparison matter for elasticity?',
              solution: [
                'Compute on ₹40: $10 \\div 40 = 25\\%$.',
                'And on ₹400: $10 \\div 400 = 2.5\\%$.',
                'So the smaller base gives the larger percentage — the same change is a big share of a small base and a small share of a big one.',
                'That is why a fixed rupee change reads elastic near the top of a demand curve and inelastic near the bottom: the base travels.',
                'Hence elasticity depends on the base, not just the change — the whole reason one straight line carries three elasticities.',
              ],
              answer: 'The ₹40 base gives 25%; the ₹400 base gives 2.5%; small bases make changes read large.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'On the demand curve P = 120 − 4Q, compute the midpoint elasticity from Q = 10 to Q = 15, and from Q = 20 to Q = 25. Classify both segments.',
              solution: [
                'Take the first segment: at $Q = 10$, $P = 80$; at $Q = 15$, $P = 60$. Averages: $\\bar{Q} = 12.5$, $\\bar{P} = 70$.',
                'So the quantity change is $5 \\div 12.5 = 40\\%$ and the price change is $20 \\div 70 \\approx 28.6\\%$.',
                'Hence the first segment\'s elasticity is $40 \\div 28.6 \\approx 1.4$ — elastic.',
                'Now the second: at $Q = 20$, $P = 40$; at $Q = 25$, $P = 20$. Averages: $\\bar{Q} = 22.5$, $\\bar{P} = 30$.',
                'So the quantity change is $5 \\div 22.5 \\approx 22.2\\%$ and the price change is $20 \\div 30 \\approx 66.7\\%$.',
                'Hence the second segment\'s elasticity is $22.2 \\div 66.7 \\approx 0.33$ — inelastic.',
                'Hence the curve is elastic at the first stretch and inelastic at the second — the same line again, and the unit point sits between them, near $Q = 15$.',
              ],
              answer: 'First segment ≈ 1.4 (elastic); second ≈ 0.33 (inelastic).',
            },
            {
              q: 'A rival claims: "The two readings −0.4 and −0.75 for the same pair of points prove that elasticity is meaningless." Write the correct reply in a short chain.',
              solution: [
                'Grant the observation: the simple formula really does give −0.4 one way and −0.75 the other.',
                'But name the cause: the two readings use different bases for the percentage changes, and a percentage is half a number without a base.',
                'Then supply the fix: the midpoint method measures both changes on the averages of the two values, giving one reading — about −0.56 here — the same in both directions.',
                'So the disagreement is a property of the careless formula, not of the concept.',
                'Hence the honest reply: state the base and the ambiguity vanishes; elasticity is meaningful precisely once its arithmetic is done completely.',
              ],
              answer: 'The two readings came from two bases; the midpoint method gives one direction-free number — the concept is fine, the shorthand was incomplete.',
            },
            {
              q: 'A seller stands near the BOTTOM of a linear demand curve and wants more revenue. Should the seller cut the price or raise it? Justify with the elasticity arithmetic of a curve, not a slogan.',
              solution: [
                'Locate the position: near the bottom, price is low and quantity large, so any price change is a big percentage and any quantity change a small one — the segment is inelastic.',
                'Compute on the book\'s standing curve: the bottom segment measured $11.8 \\div 66.7 \\approx 0.18$, far below 1.',
                'Now apply the revenue test: on an inelastic segment a price RISE raises revenue, because quantity falls proportionately far less than price rose.',
                'And a cut would do the opposite — price falls by a big percentage while quantity gains a small one, so revenue falls.',
                'Hence the seller should RAISE the price while the segment stays inelastic, and stop before the unit point.',
              ],
              answer: 'Raise the price — the bottom segment is inelastic, so a rise gains more on price than it loses on quantity.',
            },
          ],
        },
      ],
    },
    {
      kind: 'formula',
      name: 'Midpoint (arc) elasticity',
      latex: 'E = \\frac{\\Delta Q / \\bar{Q}}{\\Delta P / \\bar{P}}',
      note: 'Measure each change on the average of its two values; the reading is then identical in either direction.',
    },
    {
      kind: 'formula',
      name: 'Elasticity along a linear demand curve',
      latex: '|E|: \\infty \\text{ at the top} \\;\\to\\; 1 \\text{ at the middle} \\;\\to\\; 0 \\text{ at the bottom}',
      note: 'Constant slope, changing elasticity: the base travels as you move along the line.',
    },
  ],
}

const lesson6: Lesson = {
  id: 'fecon-elasticity-and-its-applications',
  number: '4.6',
  title: 'Elasticity and Its Applications',
  concepts: [
    'the bumper-harvest paradox',
    'inelastic demand and farm revenue',
    'short-run versus long-run tax bases',
    'peak and off-peak pricing',
    'elasticity as a policy number',
    'the revenue arithmetic of price changes',
  ],
  objectives: [
    'Explain and compute why a bumper harvest can lower total revenue on a market whose demand is inelastic.',
    'Compute the revenue effect of a price change from an elasticity: revenue rises or falls as quantity moves against price.',
    'Show why a tax on a short-run-inelastic good raises revenue quickly and erodes slowly as the long-run response arrives.',
    'Distinguish peak from off-peak demand for a transport operator and say which one rewards a fare cut.',
    'Read a policy debate for the elasticity claim inside it, and say what number would have to be measured to settle it.',
  ],
  prerequisites: ['fecon-computing-elasticity', 'fecon-the-revenue-test', 'fecon-the-time-honesty'],
  blocks: [
    {
      kind: 'para',
      text: 'The chapter ends where elasticity earns its keep: the applied questions that cannot be answered without it. Why can a record harvest leave farmers poorer? Why does a fuel tax look like a revenue machine in its first year and a shrinking one by its tenth? Why would a transport operator cut fares on half its routes and raise them on the other half? Each question is the revenue arithmetic of Lesson 4.2 and the horizon honesty of Lesson 4.4 pointed at a real decision.',
    },
    {
      kind: 'heading',
      text: 'The Bumper-Harvest Paradox',
    },
    {
      kind: 'para',
      text: 'Everyone knows a good harvest is good news for farmers. For the farmer with a field, it is — more crop per hectare. For farmers *as a whole*, it can be the opposite, and the reason is elasticity. Staple crops have demand that is strongly inelastic: people buy roughly the same food whether the harvest is fat or thin, so the price must do all the adjusting. When every farm\'s output rises together, the market price falls far, the quantity sold rises little, and price-times-quantity — total revenue — can land *below* where it stood in the lean year. The individual farmer cannot opt out of the plenty: selling at the low price still beats not selling, so each farm\'s private logic holds even while the group outcome disappoints.',
    },
    {
      kind: 'example',
      title: 'A crop market has demand P = 100 − 2Q. A normal year\'s supply is P = Q − 20. A bumper monsoon shifts supply to P = Q − 26. Show what happens to the price, the quantity and total farm revenue.',
      steps: [
        'Find the normal year: set $100 - 2Q = Q - 20$, so $120 = 3Q$ and $Q = 40$ million tonnes.',
        'Then the normal price: $P = 100 - 2(40) = ₹20$ a kilogram-equivalent.',
        'So normal-year revenue is $20 \\times 40 = ₹800$.',
        'Now the bumper year: set $100 - 2Q = Q - 26$, so $126 = 3Q$ and $Q = 42$ million tonnes.',
        'And the bumper price: $P = 100 - 2(42) = ₹16$.',
        'So bumper-year revenue is $16 \\times 42 = ₹672$.',
        'Hence the harvest that grew 5% in quantity (40 → 42) crashed the price 20% (₹20 → ₹16) and cut total revenue by ₹128 — from ₹800 to ₹672.',
      ],
      answer: 'Price ₹20 → ₹16, quantity 40 → 42, revenue ₹800 → ₹672: the bumper harvest lowers farm revenue.',
    },
    {
      kind: 'para',
      text: 'Pause on the mechanism, because it is the revenue test in disguise. The price change of ₹4 measured on the average price of ₹18 is about 22%; the quantity change of 2 on the average 41 is about 5%. The measured elasticity is $5 \\div 22 \\approx 0.22$ — deeply inelastic — and on an inelastic stretch of demand, revenue moves *with* the price. The market\'s price fell, so its revenue fell. Nothing about the harvest failed; the *demand curve* is the whole story.',
    },
    {
      kind: 'figure',
      caption: 'The bumper-harvest diagram. The good monsoon shifts supply from S₁ to S₂ (6 more units at every price). Demand P = 100 − 2Q is steep around the old equilibrium, so the shift moves the crossing down the demand curve a long way in price (₹20 → ₹16) and a short way in quantity (40 → 42). The revenue box, price-times-quantity, shrinks from 800 to 672 square-units — the harvest grew the crop and shrank the till.',
      svg: '<svg viewBox="0 0 620 380" role="img" aria-label="A supply shift right along inelastic demand: price falls from 20 to 16, quantity rises from 40 to 42, revenue falls from 800 to 672" width="100%"><line x1="60" y1="330" x2="530" y2="330" stroke="#1c1917" stroke-width="1.5"/><line x1="60" y1="330" x2="60" y2="26" stroke="#1c1917" stroke-width="1.5"/><text x="295" y="360" text-anchor="middle" font-size="12" fill="#1c1917">Quantity (million tonnes)</text><text x="4" y="18" font-size="12" fill="#1c1917">Price (₹)</text><line x1="60" y1="20" x2="465" y2="308" stroke="#0f766e" stroke-width="2.4"/><text x="472" y="316" font-size="12" font-weight="600" fill="#0f766e">D: P = 100 − 2Q</text><line x1="240" y1="340" x2="465" y2="260" stroke="#ea580c" stroke-width="2.2"/><text x="472" y="268" font-size="12" font-weight="600" fill="#ea580c">S₁</text><line x1="294" y1="340" x2="465" y2="279" stroke="#16a34a" stroke-width="2.2"/><text x="472" y="288" font-size="12" font-weight="600" fill="#16a34a">S₂ (bumper)</text><circle cx="420" cy="276" r="5.5" fill="#ea580c" stroke="#ffffff" stroke-width="1.6"/><line x1="420" y1="276" x2="420" y2="330" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="60" y1="276" x2="420" y2="276" stroke="#ea580c" stroke-width="1.2" stroke-dasharray="4 3"/><text x="424" y="346" text-anchor="middle" font-size="11.5" font-weight="600" fill="#ea580c">40</text><text x="54" y="280" text-anchor="end" font-size="11.5" font-weight="600" fill="#ea580c">₹20</text><circle cx="438" cy="289" r="5.5" fill="#16a34a" stroke="#ffffff" stroke-width="1.6"/><line x1="438" y1="289" x2="438" y2="330" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="60" y1="289" x2="438" y2="289" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="4 3"/><text x="438" y="346" text-anchor="middle" font-size="11.5" font-weight="600" fill="#16a34a">42</text><text x="54" y="293" text-anchor="end" font-size="11.5" font-weight="600" fill="#16a34a">₹16</text><rect x="84" y="118" width="180" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/><text x="174" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Revenue ₹800 → ₹672</text><text x="174" y="160" text-anchor="middle" font-size="10.5" fill="#166534">quantity +5%, price −20%,</text><text x="174" y="174" text-anchor="middle" font-size="10.5" fill="#166534">measured elasticity ≈ 0.22</text><line x1="420" y1="330" x2="438" y2="289" stroke="#ea580c" stroke-width="1.6"/><polygon points="438,289 429,291 434,299" fill="#ea580c"/></svg>',
    },
    {
      kind: 'para',
      text: 'The paradox has a policy shadow that returns in Chapter 9: governments that guarantee minimum prices, or pay to store grain, are trying to manage exactly this arithmetic. The honest first-pass statement is simply that the arithmetic exists: on inelastic demand, plenty is a price problem, not a revenue blessing. The full policy register — support prices, buffer stocks, public distribution — is the government book\'s business, previewed here in one sentence.',
    },
    {
      kind: 'heading',
      text: 'The Two-Horizon Tax',
    },
    {
      kind: 'para',
      text: 'Lesson 4.4 established that the long-run response to a price change is larger than the short-run response. Combine that with the revenue arithmetic and you have the life story of every fuel tax. In its first years, a fuel tax lands on demand that is captive — vehicles owned, distances fixed — with a short-run elasticity far below 1. Price rises a lot; quantity falls a little; the tax collector\'s take grows almost one-for-one with the rate. But the same rise keeps working across the years: cars are replaced with smaller ones, commutes are re-planned, industries re-equip, and some consumption simply stops. The tax base itself — the quantity — erodes.',
    },
    {
      kind: 'example',
      title: 'A fuel price rise of 30% arrives. Its short-run price elasticity of demand is 0.1 and its long-run elasticity is 0.6 (assumed values). Compute the quantity and revenue change on each horizon.',
      steps: [
        'Take the short run: quantity falls $0.1 \\times 30\\% = 3\\%$.',
        'So revenue moves to $1.30 \\times 0.97 = 1.261$ of its old level — up about 26%.',
        'Now the long run: quantity falls $0.6 \\times 30\\% = 18\\%$.',
        'So revenue moves to $1.30 \\times 0.82 = 1.066$ of its old level — up about 7%.',
        'Hence the same rise that looks like a 26% revenue machine in the short run fades to about 7% once the long-run response has arrived, because the base itself has shrunk.',
      ],
      answer: 'Short run: quantity −3%, revenue +26%. Long run: quantity −18%, revenue +7%.',
    },
    {
      kind: 'figure',
      caption: 'The two-horizon ledger of a 30% price rise on demand with short-run elasticity 0.1 and long-run elasticity 0.6 (assumed values). Left: in year one the quantity barely falls (−3%), so revenue climbs to about 1.26 of its old level. Right: by year ten the quantity has fallen 18%, and the same rise delivers only about 1.07. The levy has not changed — the base under it has.',
      svg: '<svg viewBox="0 0 700 300" role="img" aria-label="Two bar panels: revenue up 26 percent after one year of a 30 percent price rise, but only up 7 percent after ten years as quantity falls 18 percent" width="100%"><rect x="6" y="10" width="330" height="280" rx="10" fill="#fffdf5" stroke="#5eead4" stroke-width="1.2"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="171" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">Year one — the short run</text><rect x="70" y="70" width="70" height="180" rx="6" fill="#d97706" stroke="#166534" stroke-width="1.2"/><rect x="160" y="32" width="70" height="218" rx="6" fill="#16a34a" stroke="#166534" stroke-width="1.2"/><line x1="70" y1="70" x2="230" y2="70" stroke="#1c1917" stroke-width="1.1" stroke-dasharray="4 3"/><text x="105" y="62" text-anchor="middle" font-size="11" fill="#1c1917">old revenue</text><text x="195" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">×1.26</text><text x="105" y="270" text-anchor="middle" font-size="11" fill="#166534">quantity −3%</text><text x="105" y="285" text-anchor="middle" font-size="10.5" fill="#1c1917">vehicles owned, routes fixed</text><rect x="364" y="10" width="330" height="280" rx="10" fill="#fffdf5" stroke="#5eead4" stroke-width="1.2"/><text x="529" y="36" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">Year ten — the long run</text><rect x="428" y="70" width="70" height="180" rx="6" fill="#d97706" stroke="#166534" stroke-width="1.2"/><rect x="518" y="77" width="70" height="173" rx="6" fill="#ea580c" stroke="#166534" stroke-width="1.2"/><line x1="428" y1="70" x2="588" y2="70" stroke="#1c1917" stroke-width="1.1" stroke-dasharray="4 3"/><text x="463" y="62" text-anchor="middle" font-size="11" fill="#1c1917">old revenue</text><text x="553" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">×1.07</text><text x="463" y="270" text-anchor="middle" font-size="11" fill="#166534">quantity −18%</text><text x="463" y="285" text-anchor="middle" font-size="10.5" fill="#1c1917">fleet replaced, commutes re-planned</text></svg>',
    },
    {
      kind: 'para',
      text: 'Notice what this does and does not say. It does not say the tax was futile — 7% more revenue with 18% less fuel may be exactly the trade a government wants, and cleaner air besides. It says the *forecast* must use the right horizon\'s elasticity, which is the timing trap of Lesson 4.4 wearing an accountant\'s coat. Every budget document that projects tax revenue from a fuel or tobacco levy is quietly betting on a number; the exam-ready habit is to ask which horizon\'s number it used.',
    },
    {
      kind: 'heading',
      text: 'Peak And Off-Peak — One Operator, Two Elasticities',
    },
    {
      kind: 'para',
      text: 'The same operator can face two different demand curves at different hours of the same day. At 8 a.m. the commuter must get to work: few substitutes, tight schedules, demand that is captive — inelastic. At 11 a.m. the traveller is a shopper or a tourist: flexible, choosy, happy to defer the trip — elastic. Nothing about the vehicle or the fuel differs; the *situation* differs, and Lesson 4.4 taught that elasticity belongs to the situation.',
    },
    {
      kind: 'table',
      caption: 'One operator, two markets (assumed elasticities). A 10% fare cut applied to both.',
      head: ['Route and hour', 'Demand character', 'Elasticity (assumed)', 'Quantity response to −10% fare', 'Revenue response'],
      rows: [
        ['Office corridor, 8 a.m.', 'Captive commuters', '0.4', 'Rises 4%', 'Falls about 6.4%'],
        ['Heritage circuit, 11 a.m.', 'Discretionary visitors', '1.5', 'Rises 15%', 'Rises about 3.5%'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as the operator\'s playbook. On the peak corridor the fare cut buys only a 4% ridership gain at a 10% price sacrifice — revenue falls, so the peak fare is held (or raised, watching capacity). On the heritage circuit the same cut buys a 15% ridership gain, and revenue *rises* — so off-peak discounts, day passes and festival offers are priced with exactly this arithmetic. The transport debate about "should fares be cut" is thus revealed as TWO questions wearing one coat, and the answer to each is its elasticity.',
    },
    {
      kind: 'heading',
      text: 'Reading Policy Debates For Their Hidden Number',
    },
    {
      kind: 'para',
      text: 'Once you can compute revenue responses from elasticities, public arguments start to look different. A claim that "cutting this rate will pay for itself through higher volumes" is a claim that demand elasticity exceeds 1 — a checkable number, not a slogan. A claim that "the levy will not hurt consumption" is a claim that the long-run elasticity is near zero — against Lesson 4.4\'s entire message. The discipline this chapter teaches is to translate every such claim into the number it secretly asserts, then ask: measured where, over what horizon, for whom? The rate-cut argument in the exercises below works the logic in full; the fairness of any of these policies is Chapter 9\'s register, and the deeper treatment of each is Microeconomics\' and Public Economics\' to give.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Elasticity Is A Policy Number',
      text: 'Arguments about taxes, discounts, tariffs and support prices are, underneath, arguments about elasticities. The number decides whether a rate cut costs revenue or raises it, whether a levy dries the base or merely the margin, whether plenty enriches or impoverishes the growers. State the number — with its horizon and its market — and the argument usually narrows to what is actually in dispute.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination Corner',
      text: 'The exam-style shapes: given an elasticity and a price change, compute the revenue change; explain with a diagram why a good harvest can lower farm revenue; explain why a tax\'s revenue grows fast early and slowly later; decide whether a fare cut pays on a peak versus an off-peak route. Every answer should name the horizon and the market of each elasticity used — that sentence separates full marks from half.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Bumper-harvest paradox',
          def: 'The fall in total revenue that a whole market of growers can suffer when a large harvest meets inelastic demand: the price falls by more, proportionately, than the quantity rises.',
        },
        {
          term: 'Tax base erosion',
          def: 'The slow shrinking of the quantity on which a tax is levied as the long-run demand response arrives.',
        },
        {
          term: 'Peak demand',
          def: 'The captive, inelastic demand a service faces at its busiest hours, when users have few alternatives and fixed schedules.',
        },
        {
          term: 'Off-peak demand',
          def: 'The discretionary, more elastic demand a service faces outside its busiest hours, when users can defer, switch or skip the trip.',
        },
        {
          term: 'Revenue effect of a price change',
          def: 'The new revenue as a multiple of the old: price ratio times quantity ratio, each ratio computed from the elasticity and the price change.',
        },
        {
          term: 'Support price',
          def: 'A government-guaranteed floor for a crop\'s price, used in part to manage the revenue arithmetic this lesson draws; the full register belongs to the government chapters.',
        },
        {
          term: 'First-year forecast bias',
          def: 'Projecting a revenue change measured on short-run elasticity over horizons in which the long-run response has had time to arrive and erode the base.',
        },
        {
          term: 'Self-financing rate cut',
          def: 'A tax-rate reduction that raises total revenue because quantity responds more than proportionately than the rate fell — possible only where demand elasticity exceeds 1.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A record harvest meets demand with elasticity 0.25. What happens to total revenue in that market?',
          options: ['It rises, because more is sold.', 'It falls, because the price falls proportionately more than the quantity rises.', 'It is unchanged.', 'It cannot be predicted from the elasticity.'],
          answer: 1,
          explain: 'With elasticity below 1, revenue moves with price. The harvest raises quantity a little and crashes the price a lot, so revenue falls — the bumper-harvest paradox. The elasticity predicts it exactly.',
        },
        {
          q: 'Why does a fuel tax look most rewarding to the exchequer in its first years?',
          options: ['Because fuel demand is elastic in the short run.', 'Because short-run demand is captive — vehicles, routes and habits are fixed — so quantity barely falls while the tax is collected on every unit.', 'Because the tax reduces fuel supply.', 'Because the government indexes the tax to inflation.'],
          answer: 1,
          explain: 'Short-run elasticity is low, so the levy lands on a quantity that has not yet responded. Over the years, equipment is replaced and habits move, the base erodes, and revenue growth fades. Supply and indexation are not the mechanism.',
        },
        {
          q: 'A metro cuts off-peak fares 10% and ridership rises 15%. What can be said about off-peak demand?',
          options: ['It is inelastic, so revenue fell.', 'It is elastic (elasticity about 1.5), so revenue rose — roughly 3.5%.', 'It is unit elastic, so revenue is unchanged.', 'Elasticity cannot be computed from a fare change alone.'],
          answer: 1,
          explain: 'Elasticity is $15 \\div 10 = 1.5$, above 1, so the fare cut grows revenue: $0.90 \\times 1.15 \\approx 1.035$, about +3.5%. The computation needs exactly these two numbers and no more.',
        },
        {
          q: 'A 10% fare rise on a captive peak route with elasticity 0.5 changes revenue by about:',
          options: ['+5%', '+4.5%', '−5%', '0%'],
          answer: 1,
          explain: 'Quantity falls $0.5 \\times 10\\% = 5\\%$, so revenue moves to $1.10 \\times 0.95 = 1.045$ — up about 4.5%. The sign is positive because inelastic demand makes revenue move WITH price; +5% is the quantity answer, not the revenue answer.',
        },
        {
          q: 'A finance minister claims a levy "will not dent consumption". Lesson 4.4 says this claim is most likely wrong because:',
          options: ['taxes always shift demand right.', 'the short-run response is measured while equipment and habits are locked; the long-run elasticity is larger, so consumption responds over the years.', 'the long-run elasticity is always below the short-run one.', 'demand curves are always flat.'],
          answer: 1,
          explain: 'The claim mistakes "no response observed yet" for "no response exists". Locked equipment and habits make the first year quiet; replacement and re-planning make the fifth year responsive. The long-run elasticity is typically LARGER in size, not smaller.',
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
              q: 'In the crop market of this lesson (demand P = 100 − 2Q), a modest harvest improvement shifts supply to P = Q − 23 instead of the normal P = Q − 20. Compute the new equilibrium and the new total revenue, and compare with the normal year.',
              solution: [
                'Set the new curves equal: $100 - 2Q = Q - 23$, so $123 = 3Q$ and $Q = 41$ million tonnes.',
                'Then the new price: $P = 100 - 2(41) = ₹18$.',
                'So the new revenue is $18 \\times 41 = ₹738$, against the normal year\'s $20 \\times 40 = ₹800$.',
                'Hence even a modest harvest gain — quantity up just 1 million tonnes — cuts revenue by ₹62, because the price falls ₹2 on every unit sold.',
              ],
              answer: 'Q = 41, P = ₹18, revenue ₹738 — ₹62 below the normal year.',
            },
            {
              q: 'A bus operator faces peak demand with elasticity 0.4 and off-peak demand with elasticity 1.5 (assumed). It cuts fares by 10% on both. Compute the revenue change on each segment.',
              solution: [
                'Take the peak: quantity rises $0.4 \\times 10\\% = 4\\%$.',
                'So peak revenue moves to $0.90 \\times 1.04 = 0.936$ — down about 6.4%.',
                'Now the off-peak: quantity rises $1.5 \\times 10\\% = 15\\%$.',
                'So off-peak revenue moves to $0.90 \\times 1.15 = 1.035$ — up about 3.5%.',
                'Hence the same cut loses money on the peak corridor and makes money on the heritage circuit.',
              ],
              answer: 'Peak: revenue −6.4%. Off-peak: revenue +3.5%.',
            },
            {
              q: 'A good\'s demand has price elasticity 0.25. Its price rises 10%. Compute the quantity change and the revenue change.',
              solution: [
                'The quantity falls $0.25 \\times 10\\% = 2.5\\%$.',
                'So revenue moves to $1.10 \\times 0.975 = 1.0725$ of its old level.',
                'Hence the rise lifts revenue about 7.3% — on inelastic demand, revenue follows the price.',
              ],
              answer: 'Quantity −2.5%; revenue +7.3%.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A levy raises the price of a good by 30%. Its short-run elasticity is 0.1; its long-run elasticity is 0.6 (assumed). Compute the revenue change on each horizon, and state in one sentence why budget forecasts built only on the first year\'s experience will disappoint.',
              solution: [
                'Short run: quantity falls $0.1 \\times 30\\% = 3\\%$; revenue moves to $1.30 \\times 0.97 \\approx 1.26$ — up about 26%.',
                'Long run: quantity falls $0.6 \\times 30\\% = 18\\%$; revenue moves to $1.30 \\times 0.82 \\approx 1.07$ — up about 7%.',
                'The difference is the base eroding: the same levy collected on a quantity that has shrunk a fifth.',
                'So a forecast from the first year projects the 26% windfall forever, when the settled gain is nearer 7%.',
                'Hence the honest forecast uses the long-run elasticity — the timing trap, this time in a budget document.',
              ],
              answer: 'Short run: +26%; long run: +7%; first-year forecasts miss the erosion of the base.',
            },
            {
              q: 'A government cuts the tax rate on a good by 8%, hoping volumes will pay for it. The good\'s demand elasticity is 1.5 (assumed). Compute the revenue change, and state the condition on elasticity for the cut to raise revenue at all.',
              solution: [
                'The price falls 8%, so quantity rises $1.5 \\times 8\\% = 12\\%$.',
                'Then revenue moves to $0.92 \\times 1.12 = 1.0304$ — up about 3%.',
                'So on this elasticity the cut more than pays for itself in volume terms.',
                'The general condition: with price ratio $(1 + \\Delta P)$ and quantity ratio $(1 + E\\,|\\Delta P|)$, revenue rises exactly when the product exceeds 1.',
                'Hence the cut must sit on ELASTIC demand — elasticity above 1 — for volume to outweigh the rate; on inelastic demand the same cut simply shrinks revenue. (The full tax-rate argument, including the famous curve drawn on it, is Chapter 9\'s register.)',
              ],
              answer: 'Revenue rises about 3%; a rate cut raises revenue only where demand elasticity exceeds 1.',
            },
            {
              q: 'Farm leaders demand support after a record harvest. Using the elasticity logic of this lesson, write the two-sentence briefing a finance officer should give: why the farmers\' anger is arithmetically sound, and why the price floor they demand has a cost the ministry must own.',
              solution: [
                'Take the arithmetic first: with demand elasticity around 0.25, the harvest\'s quantity gain of a few percent comes with a price fall of twenty — revenue falls with the price on inelastic demand, so the anger is sound.',
                'Then the floor: lesson 3.4 showed that a binding floor set above the market price leaves a surplus the government must buy or store.',
                'So the honest briefing reads: the farmers are poorer because plenty moved the price, not because anyone failed; a support floor would restore the price only by putting the surplus — and its storage bill — on the ministry\'s books.',
                'Hence both statements are true, and the choice between them is exactly the positive-versus-normative distinction of Lesson 1.4, priced here in rupees.',
              ],
              answer: 'The anger is sound arithmetic — inelastic demand makes plenty a revenue loss; a floor restores prices only by transferring the surplus cost to the exchequer.',
            },
          ],
        },
      ],
    },
    {
      kind: 'formula',
      name: 'Revenue effect of a price change',
      latex: 'R_{new} = R_{old} \\times (1 + \\Delta P\\%) \\times (1 + E \\times |\\Delta P\\%|)',
      note: 'Price and quantity ratios multiply; on inelastic demand the price ratio dominates, on elastic demand the quantity ratio does.',
    },
    {
      kind: 'formula',
      name: 'The bumper-harvest reading',
      latex: 'E < 1 \\;\\Rightarrow\\; \\text{a rise in } Q \\text{ lowers revenue as } P \\text{ falls along the curve}',
      note: 'Plenty is a price problem when demand barely responds to it.',
    },
  ],
}

export const chapter4: Chapter = {
  number: 4,
  slug: 'elasticities',
  title: 'Elasticities at First Pass',
  summary:
    'Price elasticity of demand computed and classified; the total-revenue test read honestly; income and cross elasticities naming necessity, luxury and the complements-substitutes census; and the short-vs-long-run elasticity honesty.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6],
}
