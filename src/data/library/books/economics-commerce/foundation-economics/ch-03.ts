import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 3: Demand and Supply: First Equilibrium
 *
 * LESSONS WRITTEN: 3.1 The Demand Law, 3.2 The Supply Law, 3.3 The Clearing Price, 3.4 Supply, Demand and Government Policies, 3.5 CASE STUDY: Adam Smith Would Have Loved Uber
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-the-demand-law',
  number: '3.1',
  title: 'The Demand Law',
  concepts: [
    'quantity demanded',
    'the law of demand',
    'income effect and substitution effect',
    'demand schedule and demand curve',
    'market demand as a horizontal sum',
    'movement along a demand curve',
    'shift of a demand curve',
    'determinants of demand',
  ],
  objectives: [
    'Define quantity demanded and distinguish it from demand itself.',
    'State the law of demand and explain it using the income effect and the substitution effect.',
    'Convert a demand schedule into a demand curve and read price and quantity off it.',
    'Build a market demand curve by adding individual demand curves horizontally.',
    'Classify any event as a movement along the demand curve or a shift of the curve, and state its direction.',
  ],
  prerequisites: ['fecon-marginal-analysis', 'fecon-the-model-craft'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 2 ended with the circular flow: households sell labour and capital to firms, and the incomes they receive return to firms as spending. That diagram shows how a market economy keeps going, but it says nothing about price. It cannot explain why a cup of tea sells for Rs 20 rather than Rs 200. To say anything about price we must study the two sides of a market separately. This lesson builds the buyer\'s side, which economists call demand; Lesson 3.2 builds the seller\'s side, supply; and Lesson 3.3 puts the two curves together.',
    },
    {
      kind: 'heading',
      text: 'Quantity Demanded and Demand',
    },
    {
      kind: 'para',
      text: 'The phrase quantity demanded looks innocent and causes most of the trouble in examinations. It is not a synonym for need or want. A student may need a laptop; if laptops sell for Rs 80,000 and she holds Rs 5,000, her quantity demanded at that price is zero. Quantity demanded combines a willingness to buy with an ability to buy, and it is always read at a particular price over a particular period. Change the price, or the period, and the number changes: sixty cups a day is a far larger demand than sixty cups a week.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Quantity Demanded',
      text: 'The quantity demanded of a good is said to be the amount that buyers are willing and able to buy at a particular price, over a given period, other things equal. Thus, to each price $P$ there corresponds exactly one quantity $Q_d$, and we write $Q_d = f(P)$.',
    },
    {
      kind: 'list',
      items: [
        'At a particular price. A quantity demanded without a price is not a number anyone can check.',
        'Over a given period. Sixty cups a day and sixty cups a week are different quantities.',
        'Willing and able. Desire without purchasing power is a wish, not a demand.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'para',
      text: 'Economists reserve the word demand for something larger: the whole relationship between price and quantity demanded, the complete list of pairs, not any single pair. When we speak of the demand for tea in a canteen we mean the entire schedule, how much would be bought at Rs 10, at Rs 20, at Rs 30 and so on. Quantity demanded is a point; demand is the curve.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Number or a Whole Relationship',
      text: 'A single point on the demand curve is a quantity demanded. The curve itself, the whole schedule of points, is demand. Almost every error in this chapter comes from confusing the two.',
    },
    {
      kind: 'table',
      caption: 'A demand schedule for cups of tea in a college canteen, over one day',
      head: ['Price (Rs per cup)', 'Quantity demanded (cups per day)'],
      rows: [
        ['10', '100'],
        ['20', '80'],
        ['30', '60'],
        ['40', '40'],
        ['50', '20'],
      ],
    },
    {
      kind: 'equation',
      latex: 'Q_d = 120 - 2P',
      note: 'where $Q_d$ is cups per day and $P$ is rupees per cup; the schedule above is this line at $P = 10, 20, 30, 40, 50$.',
    },
    {
      kind: 'para',
      text: 'Read the schedule from the top down. At Rs 10 the buyers take 100 cups a day, at Rs 20 they take 80, at Rs 30 they take 60, at Rs 40 they take 40, and at Rs 50 only 20. Every rise of Rs 10 removes exactly 20 cups. That steady response makes the schedule a straight line, and it is the visual signature of the law of demand.',
    },
    {
      kind: 'derivation',
      title: 'Reading a Schedule as a Straight Line',
      statement: 'We show that the five pairs in the demand schedule lie on one straight line and write down its equation.',
      steps: [
        {
          label: 'List the pairs',
          formula: '(P, Q_d) = (10, 100), (20, 80), (30, 60), (40, 40), (50, 20)',
          explanation: 'Each row gives one point.',
        },
        {
          label: 'Measure the run',
          formula: '\\Delta P = 20 - 10 = 10',
          explanation: 'The price rises by Rs 10 per row.',
        },
        {
          label: 'Measure the fall',
          formula: '\\Delta Q_d = 80 - 100 = -20',
          explanation: 'Quantity demanded falls by 20 cups per row.',
        },
        {
          label: 'Take the ratio',
          formula: '\\frac{\\Delta Q_d}{\\Delta P} = \\frac{-20}{10} = -2',
          explanation: 'The ratio is the same for every pair of rows, so the line is linear with slope $-2$.',
        },
        {
          label: 'Fix the intercept',
          formula: 'Q_d = 120 - 2P',
          explanation: 'At $P = 0$ the line gives $Q_d = 120$, and at $P = 10$ it gives 100.',
        },
      ],
      result: 'The schedule is the straight line $Q_d = 120 - 2P$, along which quantity demanded falls by 2 cups for every one-rupee rise in price.',
    },
    {
      kind: 'figure',
      caption: 'A movement along a demand curve. The schedule is plotted as the downward-sloping line D. A rise in the price of tea from Rs 20 to Rs 30 moves the buyer from A to B, and quantity demanded falls from 80 cups to 60. The curve has not moved: only the price changed.',
      svg: `<svg viewBox="0 0 560 400" role="img" aria-label="Downward-sloping demand curve with an arrow showing a movement from point A at Rs 20 to point B at Rs 30">
<rect width="560" height="400" fill="#ffffff"/>
<defs><marker id="ar31a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker></defs>
<g stroke="#94a3b8" stroke-width="1">
<line x1="80" y1="80" x2="520" y2="80"/>
<line x1="80" y1="130" x2="520" y2="130"/>
<line x1="80" y1="180" x2="520" y2="180"/>
<line x1="80" y1="230" x2="520" y2="230"/>
<line x1="80" y1="280" x2="520" y2="280"/>
</g>
<line x1="80" y1="330" x2="520" y2="330" stroke="#1e293b" stroke-width="1.8"/>
<line x1="80" y1="30" x2="80" y2="330" stroke="#1e293b" stroke-width="1.8"/>
<line x1="290" y1="180" x2="290" y2="330" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/>
<line x1="150" y1="80" x2="430" y2="280" stroke="#1e293b" stroke-width="2.4"/>
<path d="M 360 230 L 296 184" stroke="#7c3aed" stroke-width="4" fill="none" marker-end="url(#ar31a)"/>
<circle cx="360" cy="230" r="4.5" fill="#1e293b"/>
<circle cx="290" cy="180" r="4.5" fill="#1e293b"/>
<g font-size="12" fill="#1e293b" text-anchor="end">
<text x="72" y="284">10</text>
<text x="72" y="234">20</text>
<text x="72" y="184">30</text>
<text x="72" y="134">40</text>
<text x="72" y="84">50</text>
</g>
<g stroke="#1e293b" stroke-width="1.2">
<line x1="76" y1="280" x2="84" y2="280"/>
<line x1="76" y1="230" x2="84" y2="230"/>
<line x1="76" y1="180" x2="84" y2="180"/>
<line x1="76" y1="130" x2="84" y2="130"/>
<line x1="76" y1="80" x2="84" y2="80"/>
</g>
<g font-size="12" fill="#1e293b" text-anchor="middle">
<text x="150" y="350">20</text>
<text x="220" y="350">40</text>
<text x="290" y="350">60</text>
<text x="360" y="350">80</text>
<text x="430" y="350">100</text>
</g>
<g stroke="#1e293b" stroke-width="1.2">
<line x1="150" y1="326" x2="150" y2="334"/>
<line x1="220" y1="326" x2="220" y2="334"/>
<line x1="290" y1="326" x2="290" y2="334"/>
<line x1="360" y1="326" x2="360" y2="334"/>
<line x1="430" y1="326" x2="430" y2="334"/>
</g>
<text x="374" y="222" font-size="12" fill="#334155">A (Rs 20, 80 cups)</text>
<text x="272" y="204" font-size="12" fill="#334155" text-anchor="end">B (Rs 30, 60 cups)</text>
<text x="440" y="288" font-size="13" fill="#1e293b" font-weight="600">D</text>
<text x="96" y="52" font-size="12" fill="#059669">A higher price moves the buyer up along the curve:</text>
<text x="96" y="70" font-size="12" fill="#059669">Rs 20 to Rs 30 cuts quantity demanded from 80 to 60 cups.</text>
<text x="300" y="376" font-size="13" fill="#334155" text-anchor="middle">Quantity demanded (cups per day)</text>
<text transform="translate(26 180) rotate(-90)" font-size="13" fill="#334155" text-anchor="middle">Price (Rs per cup)</text>
</svg>`,
    },
    {
      kind: 'para',
      text: 'Two conventions deserve a note. Price sits on the vertical axis and quantity on the horizontal, the reverse of the way a mathematician would plot a function, a habit that dates from Alfred Marshall\'s Principles of Economics of 1890. The slope is negative: the line falls Rs 10 for every extra 20 cups, or Rs 0.50 per cup.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Quantity demanded', def: 'The amount buyers are willing and able to buy at a particular price over a given period.' },
        { term: 'Demand', def: 'The whole relationship between price and quantity demanded, shown as a schedule or a curve.' },
        { term: 'Demand schedule', def: 'A table listing the quantity demanded of a good at each of several prices.' },
        { term: 'Demand curve', def: 'The graph of the demand schedule, price on the vertical axis, quantity on the horizontal.' },
        { term: 'Ceteris paribus', def: 'Other things equal; every other influence is held constant.' },
        { term: 'Law of demand', def: 'Other things equal, quantity demanded falls when the price rises.' },
      ],
    },
    {
      kind: 'heading',
      text: 'The Law of Demand',
    },
    {
      kind: 'para',
      text: 'The schedule has a direction, and the direction is the point. Quantity demanded falls as the price rises and rises as the price falls. This is not an accident of the five numbers we chose for tea; it is a regularity that survives changes of good, country and century, and it is important enough to be called a law.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Law of Demand',
      text: 'Other things equal, the quantity demanded of a good falls when its price rises and rises when its price falls. Thus, $\\Delta Q_d < 0$ whenever $\\Delta P > 0$, other things equal.',
    },
    {
      kind: 'para',
      text: 'The qualifying phrase, other things equal, carries real weight. It is usually written in Latin as ceteris paribus, and it means: hold constant every other influence on buying, such as income, the prices of other goods, tastes and expectations, and let only the price of this good move. Two forces then explain the fall, and both are familiar from ordinary life.',
    },
    {
      kind: 'list',
      items: [
        'The income effect. A higher price reduces the purchasing power of the buyer\'s money income, so the buyer feels poorer and buys less.',
        'The substitution effect. A higher price makes the good dearer relative to its substitutes, so buyers switch spending towards those substitutes.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'para',
      text: 'Take the income effect first. Suppose a student spends Rs 600 a month on tea at Rs 20 a cup, which buys 30 cups. If the price rises to Rs 30, the same 30 cups would cost Rs 900, and her Rs 600 no longer buys what it did. Her money income is unchanged, but what it can buy has fallen, so she buys less. For a normal good this pushes the same way as the substitution effect.',
    },
    {
      kind: 'para',
      text: 'Now the substitution effect. Tea is not the only drink on sale. When its price rises to Rs 30 while coffee stays at Rs 25, tea has become dearer relative to coffee, and some buyers who were almost indifferent between the two now switch. They may not switch completely, but enough do to make the quantity of tea demanded smaller.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two Curiosities, Not the Rule',
      text: 'The theory allows two famous exceptions. A Giffen good is a cheap staple that dominates the budget of a very poor household, where a price rise so sharply cuts real income that the household buys more of it. A Veblen good is bought for display, so a higher price makes it more attractive. Both are curiosities rather than rules.',
    },
    {
      kind: 'heading',
      text: 'Individual Demand and Market Demand',
    },
    {
      kind: 'para',
      text: 'The schedule above belongs to a single buyer. A market contains many buyers, each with an income, a taste and a willingness to pay of their own. The market demand curve is obtained by adding the individual curves, and the way we add them is the point of this section.',
    },
    {
      kind: 'para',
      text: 'The rule is simple to state and easy to get wrong. At each price, add the quantities demanded by all the buyers. Do not add the prices: every buyer in the same market faces the same price, so the price column is common to all and only the quantities differ. Because we add quantities along the horizontal axis, the operation is called a horizontal sum.',
    },
    {
      kind: 'table',
      caption: 'Market demand as the horizontal sum of two buyers, over one day',
      head: ['Price (Rs per cup)', 'Buyer A (cups per day)', 'Buyer B (cups per day)', 'Market (cups per day)'],
      rows: [
        ['10', '60', '40', '100'],
        ['20', '48', '32', '80'],
        ['30', '36', '24', '60'],
        ['40', '24', '16', '40'],
        ['50', '12', '8', '20'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Adding Two Buyers into a Market Curve',
      statement: 'We derive the market demand curve of two buyers and check it against the schedule.',
      steps: [
        {
          label: 'Take the two curves',
          formula: 'Q_A = 72 - 1.2P, \\qquad Q_B = 48 - 0.8P',
          explanation: 'The buyers have different intercepts and slopes.',
        },
        {
          label: 'Add at one price',
          formula: 'P = 30: \\; 36 + 24 = 60',
          explanation: 'At Rs 30 buyer A wants 36 cups and buyer B wants 24, so the market wants 60.',
        },
        {
          label: 'Add in general',
          formula: 'Q_M = Q_A + Q_B = 120 - 2P',
          explanation: 'Collecting like terms gives $72 + 48 = 120$ and $-1.2P - 0.8P = -2P$.',
        },
        {
          label: 'Check against the table',
          formula: 'P = 10: \\; 60 + 40 = 100 = 120 - 2 \\times 10',
          explanation: 'The schedule is reproduced exactly.',
        },
      ],
      result: 'Market demand is the horizontal sum, $Q_M = Q_A + Q_B = 120 - 2P$.',
    },
    {
      kind: 'figure',
      caption: 'Market demand as a horizontal sum. Buyer A and buyer B face the same prices but want different quantities. At Rs 30 a cup A wants 36 cups and B wants 24, so the market wants 60. All three panels share one scale.',
      svg: `<svg viewBox="0 0 760 340" role="img" aria-label="Three panels showing the demand of buyer A, the demand of buyer B and their horizontal sum">
<rect width="760" height="340" fill="#ffffff"/>
<g stroke="#1e293b" stroke-width="1.6">
<line x1="40" y1="240" x2="240" y2="240"/>
<line x1="40" y1="30" x2="40" y2="240"/>
<line x1="270" y1="240" x2="470" y2="240"/>
<line x1="270" y1="30" x2="270" y2="240"/>
<line x1="500" y1="240" x2="700" y2="240"/>
<line x1="500" y1="30" x2="500" y2="240"/>
</g>
<g stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4">
<line x1="40" y1="120" x2="104.8" y2="120"/>
<line x1="104.8" y1="120" x2="104.8" y2="240"/>
<line x1="270" y1="120" x2="313.2" y2="120"/>
<line x1="313.2" y1="120" x2="313.2" y2="240"/>
<line x1="500" y1="120" x2="608" y2="120"/>
<line x1="608" y1="120" x2="608" y2="240"/>
</g>
<line x1="61.6" y1="40" x2="148" y2="200" stroke="#1e293b" stroke-width="2.4"/>
<line x1="284.4" y1="40" x2="342" y2="200" stroke="#1e293b" stroke-width="2.4"/>
<line x1="536" y1="40" x2="680" y2="200" stroke="#2563eb" stroke-width="2.4"/>
<circle cx="104.8" cy="120" r="4" fill="#1e293b"/>
<circle cx="313.2" cy="120" r="4" fill="#1e293b"/>
<circle cx="608" cy="120" r="4" fill="#2563eb"/>
<g font-size="13" fill="#334155" text-anchor="middle" font-weight="600">
<text x="140" y="22">Buyer A</text>
<text x="370" y="22">Buyer B</text>
<text x="600" y="22">Market (A + B)</text>
</g>
<g font-size="11.5" fill="#1e293b" text-anchor="end">
<text x="32" y="204">10</text>
<text x="32" y="124">30</text>
<text x="32" y="44">50</text>
</g>
<g font-size="11.5" fill="#1e293b" text-anchor="middle">
<text x="104.8" y="258">36</text>
<text x="148" y="258">60</text>
<text x="313.2" y="258">24</text>
<text x="342" y="258">40</text>
<text x="608" y="258">60</text>
<text x="680" y="258">100</text>
</g>
<text x="370" y="288" font-size="13" fill="#334155" text-anchor="middle">Quantity demanded (cups per day)</text>
<text transform="translate(14 135) rotate(-90)" font-size="13" fill="#334155" text-anchor="middle">Price (Rs per cup)</text>
<text x="370" y="316" font-size="12" fill="#059669" text-anchor="middle">At Rs 30 a cup: 36 cups plus 24 cups gives 60 cups</text>
</svg>`,
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the Sum Is Horizontal',
      text: 'Buyers share a price, never a quantity. Since the price axis is common to everybody, the only things we can add are the quantities measured along the horizontal axis. That is why the market curve lies further right than either individual curve.',
    },
    {
      kind: 'heading',
      text: 'Movement Along the Curve or a Shift of the Curve',
    },
    {
      kind: 'para',
      text: 'Everything so far has kept the schedule still and moved along it. But the schedule itself can move. If the buyers become richer, or if the price of coffee doubles, they will buy a different quantity of tea at every price, and the whole curve slides to a new position. Telling these two situations apart is the most examined skill in the chapter.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The Most Examined Distinction in the Chapter',
      text: 'A movement along the demand curve is caused by a change in the price of the good itself, other things equal, and it changes the quantity demanded. A shift of the curve is caused by anything else that affects buying, such as income, the prices of related goods, tastes, expectations or the number of buyers, and it changes demand at every price.',
    },
    {
      kind: 'para',
      text: 'The test is a single question: did the price of this good change? If it did, the curve has not moved and the reader has travelled along it, up to the left when the price rose and down to the right when it fell. If the price did not change, the curve itself shifted, right if buyers now want more at every price and left if they want less.',
    },
    {
      kind: 'example',
      title: 'A Price Cut in the Canteen',
      steps: [
        'Take $Q_d = 120 - 2P$, with $Q_d$ in cups per day and $P$ in rupees per cup.',
        'At Rs 30: $Q_d = 120 - 60 = 60$ cups per day.',
        'At Rs 20: $Q_d = 120 - 40 = 80$ cups per day.',
        'So quantity demanded rises by $80 - 60 = 20$ cups per day.',
        'Only the price changed, so the curve has not moved.',
        'Hence the cut raises quantity demanded from 60 to 80 cups a day, a movement along the curve.',
      ],
      answer: 'Quantity demanded rises from 60 to 80 cups a day; the curve itself does not move.',
    },
    {
      kind: 'figure',
      caption: 'A shift of the demand curve. The original curve D1 and the new curve D2 share the same axes. After a rise in income buyers want 30 more cups a day at every price, so at Rs 30 quantity demanded rises from 60 to 90. The curves are parallel because the shift is the same size at every price.',
      svg: `<svg viewBox="0 0 560 400" role="img" aria-label="Two demand curves, the second shifted to the right of the first">
<rect width="560" height="400" fill="#ffffff"/>
<defs><marker id="ar31b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#7c3aed"/></marker></defs>
<g stroke="#94a3b8" stroke-width="1">
<line x1="80" y1="80" x2="520" y2="80"/>
<line x1="80" y1="130" x2="520" y2="130"/>
<line x1="80" y1="180" x2="520" y2="180"/>
<line x1="80" y1="230" x2="520" y2="230"/>
<line x1="80" y1="280" x2="520" y2="280"/>
</g>
<line x1="80" y1="330" x2="520" y2="330" stroke="#1e293b" stroke-width="1.8"/>
<line x1="80" y1="30" x2="80" y2="330" stroke="#1e293b" stroke-width="1.8"/>
<g stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4">
<line x1="80" y1="180" x2="350" y2="180"/>
<line x1="260" y1="180" x2="260" y2="330"/>
<line x1="350" y1="180" x2="350" y2="330"/>
</g>
<line x1="140" y1="80" x2="380" y2="280" stroke="#1e293b" stroke-width="2.4"/>
<line x1="230" y1="80" x2="470" y2="280" stroke="#2563eb" stroke-width="2.4"/>
<path d="M 292 200 L 366 200" stroke="#7c3aed" stroke-width="3.5" fill="none" marker-end="url(#ar31b)"/>
<circle cx="260" cy="180" r="4" fill="#1e293b"/>
<circle cx="350" cy="180" r="4" fill="#2563eb"/>
<text x="368" y="296" font-size="13" fill="#1e293b" font-weight="600" text-anchor="end">D1</text>
<text x="458" y="296" font-size="13" fill="#2563eb" font-weight="600" text-anchor="end">D2</text>
<g font-size="12" fill="#1e293b" text-anchor="end">
<text x="72" y="284">10</text>
<text x="72" y="234">20</text>
<text x="72" y="184">30</text>
<text x="72" y="134">40</text>
<text x="72" y="84">50</text>
</g>
<g stroke="#1e293b" stroke-width="1.2">
<line x1="76" y1="280" x2="84" y2="280"/>
<line x1="76" y1="230" x2="84" y2="230"/>
<line x1="76" y1="180" x2="84" y2="180"/>
<line x1="76" y1="130" x2="84" y2="130"/>
<line x1="76" y1="80" x2="84" y2="80"/>
</g>
<g font-size="12" fill="#1e293b" text-anchor="middle">
<text x="170" y="350">30</text>
<text x="260" y="350">60</text>
<text x="350" y="350">90</text>
<text x="440" y="350">120</text>
</g>
<g stroke="#1e293b" stroke-width="1.2">
<line x1="170" y1="326" x2="170" y2="334"/>
<line x1="260" y1="326" x2="260" y2="334"/>
<line x1="350" y1="326" x2="350" y2="334"/>
<line x1="440" y1="326" x2="440" y2="334"/>
</g>
<text x="285" y="162" font-size="12" fill="#7c3aed" text-anchor="middle" font-weight="600">shift right</text>
<text x="96" y="44" font-size="12" fill="#059669">A rise in income shifts the demand curve to the right:</text>
<text x="96" y="62" font-size="12" fill="#059669">at every price, buyers now want 30 more cups a day.</text>
<text x="300" y="376" font-size="13" fill="#334155" text-anchor="middle">Quantity demanded (cups per day)</text>
<text transform="translate(26 180) rotate(-90)" font-size="13" fill="#334155" text-anchor="middle">Price (Rs per cup)</text>
</svg>`,
    },
    {
      kind: 'example',
      title: 'Reading a Shift',
      steps: [
        'Take $Q_d = 120 - 2P$ and the news that at Rs 30 quantity demanded has risen from 60 to 90 cups a day.',
        'The price is still Rs 30, so this cannot be a movement along the original curve.',
        'Buyers want more at the same price, so the whole curve has shifted to the right.',
        'Add the shift of 30 cups at every price to the original function: $Q_d = 150 - 2P$.',
        'Check at Rs 30: $150 - 60 = 90$, as given.',
        'Hence demand has shifted right by 30 cups at every price, and the new curve is $Q_d = 150 - 2P$.',
      ],
      answer: 'A rightward shift of 30 cups at every price; the new curve is $Q_d = 150 - 2P$.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Never Say That Demand Falls When the Price Rises',
      text: 'When the price of tea rises, the quantity demanded of tea falls; demand, meaning the curve, is unchanged. Writing demand falls when you mean quantity demanded falls costs marks, because it describes a shift of the curve when nothing of the kind has happened.',
    },
    {
      kind: 'para',
      text: 'The vocabulary is fixed. A change in the price of the good changes the quantity demanded and moves us along the curve. A change in anything else changes demand and shifts the curve. Economists speak of an extension and a contraction of demand for a movement along the curve, and of an increase and a decrease in demand for a shift.',
    },
    {
      kind: 'heading',
      text: 'The Determinants of Demand',
    },
    {
      kind: 'para',
      text: 'Five influences shift the demand curve. Each changes the amount buyers wish to buy at some or at all prices, and each has a direction that can be worked out in advance.',
    },
    {
      kind: 'list',
      items: ['Income', 'The prices of related goods', 'Tastes and preferences', 'Expectations about the future', 'The number of buyers'],
      ordered: false,
      marker: 'disc',
    },
    {
      kind: 'para',
      text: 'Begin with income. For most goods a rise in income raises demand: people buy better food, more clothes and more entertainment when they become richer. Such goods are called normal goods. For some goods the opposite happens, and a rise in income lowers demand; these are inferior goods, and the name is a description, not a judgement. Coarse cereals and long bus rides can be inferior goods, because richer buyers switch to superior cereals and to train travel.',
    },
    {
      kind: 'para',
      text: 'Next come the prices of related goods, which fall into two families. Substitutes stand in for one another, like tea and coffee. When the price of one rises, buyers shift towards the other, so the demand curve for the other shifts right. Complements are used together, like tea and sugar. When the price of one rises, buyers buy less of it and therefore less of its partner, so the demand curve for the partner shifts left.',
    },
    {
      kind: 'para',
      text: 'The remaining three determinants work the same way, with less arithmetic. Tastes shift the curve when preferences change, as when a health campaign turns buyers against sugary drinks. Expectations work through the future: buyers who expect prices to fall next month postpone their purchases, so demand today shifts left, while buyers who expect a shortage buy now. And the number of buyers changes the size of the market itself: when a new hostel opens beside the canteen, the market curve shifts right.',
    },
    {
      kind: 'table',
      caption: 'What shifts the demand curve, and in which direction',
      head: ['Determinant', 'Change', 'Shift of the curve', 'Example'],
      rows: [
        ['Income', 'Rises, normal good', 'Right', 'Higher salaries raise demand for meals out'],
        ['Income', 'Rises, inferior good', 'Left', 'Higher salaries cut demand for bus travel'],
        ['Price of a substitute', 'Rises', 'Right', 'Costlier coffee raises demand for tea'],
        ['Price of a complement', 'Rises', 'Left', 'Costlier sugar cuts demand for tea'],
        ['Tastes', 'Turn favourable', 'Right', 'A fitness craze raises demand for fruit'],
        ['Expected future price', 'Expected to fall', 'Left', 'Buyers wait for a sale next month'],
        ['Number of buyers', 'Rises', 'Right', 'A new hostel opens beside the canteen'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Income effect', def: 'The part of the response to a price change that works through purchasing power.' },
        { term: 'Substitution effect', def: 'The part of the response to a price change that works through relative prices.' },
        { term: 'Market demand', def: 'The horizontal sum of all the individual demand curves.' },
        { term: 'Normal good', def: 'A good whose demand rises when income rises.' },
        { term: 'Inferior good', def: 'A good whose demand falls when income rises.' },
        { term: 'Substitutes', def: 'Goods that replace one another, so a costlier one raises demand for the other.' },
        { term: 'Complements', def: 'Goods used together, so a costlier one lowers demand for the other.' },
        { term: 'Change in quantity demanded', def: 'A movement along a fixed demand curve, caused by a change in the good\'s own price.' },
        { term: 'Change in demand', def: 'A shift of the whole curve, caused by a change in a determinant other than price.' },
      ],
    },
    {
      kind: 'para',
      text: 'Carry three habits forward: say quantity demanded for a number at a price and demand for the curve; ask whether the price of the good itself changed before deciding that a curve has shifted; and always state the period.',
    },
    {
      kind: 'formula',
      name: 'Linear demand function',
      latex: 'Q_d = a - bP',
      note: 'Use when quantity demanded falls by the constant $b$ for every one-rupee rise in price; $b > 0$ gives the curve its downward slope.',
    },
    {
      kind: 'formula',
      name: 'Market demand as a horizontal sum',
      latex: 'Q_M(P) = \\sum_{i=1}^{n} Q_i(P)',
      note: 'Add the quantities demanded by every buyer at each price; never add the prices themselves.',
    },
    {
      kind: 'formula',
      name: 'Slope of the demand curve',
      latex: '\\frac{\\Delta Q_d}{\\Delta P} = -b < 0',
      note: 'The negative sign is the law of demand in symbols; $b$ is the fall in quantity per one-rupee rise in price.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The quantity demanded of a good is best described as:',
          options: [
            'the amount buyers would like to own, whatever the price',
            'the amount buyers are willing and able to buy at a particular price over a given period',
            'the amount sellers are willing to sell at the going price',
            'the total amount bought over a year at every possible price',
          ],
          answer: 1,
          explain: 'Willingness, ability, one price and one period define it. The first option is a want without purchasing power, the third is quantity supplied, and the fourth is a whole schedule.',
        },
        {
          q: 'Other things equal, a rise in the price of coffee will most likely:',
          options: [
            'shift the demand curve for tea to the left',
            'shift the demand curve for tea to the right',
            'cause a movement along the demand curve for tea',
            'shift the supply curve for tea to the right',
          ],
          answer: 1,
          explain: 'Coffee and tea are substitutes, so costlier coffee makes tea relatively cheaper and the demand curve for tea shifts right. A movement along that curve would need a change in the price of tea itself.',
        },
        {
          q: 'A movement along a demand curve is caused by:',
          options: [
            'a change in the income of buyers',
            'a change in the price of the good itself',
            'a change in the tastes of buyers',
            'a change in the number of buyers',
          ],
          answer: 1,
          explain: 'Only a change in the own price of the good moves the reader along a given curve. Income, tastes and the number of buyers shift the whole curve instead.',
        },
        {
          q: 'Buyers expect the price of a good to fall next month. Today the demand curve for the good will:',
          options: ['shift to the right', 'shift to the left', 'stay fixed while quantity demanded rises', 'become vertical'],
          answer: 1,
          explain: 'Buyers who expect a lower price next month postpone their purchases, so less is bought at every price today and the curve shifts left; it cannot rise along a fixed curve when no price has changed.',
        },
        {
          q: 'Buyer A demands $Q_A = 72 - 1.2P$ cups a day and buyer B demands $Q_B = 48 - 0.8P$. At a price of Rs 30, the market quantity demanded is:',
          options: ['36 cups', '24 cups', '60 cups', '120 cups'],
          answer: 2,
          explain: 'At Rs 30 buyer A wants $72 - 36 = 36$ cups and buyer B wants $48 - 24 = 24$, so the market quantity is $36 + 24 = 60$ cups. The first two options are individual quantities.',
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
              q: 'The demand for cups of tea in a canteen is $Q_d = 120 - 2P$, where $P$ is the price in rupees per cup. Find the quantity demanded at Rs 25, and the price at which the quantity demanded falls to zero.',
              solution: [
                'Take $Q_d = 120 - 2P$.',
                'At $P = 25$: $Q_d = 120 - 50 = 70$.',
                'Set $Q_d = 0$, so $120 - 2P = 0$ and $P = 60$.',
                'Hence 70 cups a day at Rs 25, and none at Rs 60.',
              ],
              answer: '70 cups a day at Rs 25; the quantity demanded is zero at Rs 60.',
            },
            {
              q: 'Buyer A demands $Q_A = 72 - 1.2P$ cups a day and buyer B demands $Q_B = 48 - 0.8P$. Find the market demand function and the market quantity demanded at Rs 15.',
              solution: [
                'Take the two individual demand functions.',
                'Add them: $Q_M = (72 - 1.2P) + (48 - 0.8P) = 120 - 2P$.',
                'At $P = 15$: buyer A wants $72 - 18 = 54$ cups and buyer B wants $48 - 12 = 36$.',
                'So the market quantity is $54 + 36 = 90$ cups, which also equals $120 - 30$.',
                'Hence $Q_M = 120 - 2P$, and 90 cups a day at Rs 15.',
              ],
              answer: 'Market demand $Q_M = 120 - 2P$; 90 cups a day at Rs 15.',
            },
            {
              q: 'State whether each event causes a movement along the demand curve for tea or a shift of the curve, and in which direction: (a) the price of tea rises; (b) the price of coffee rises; (c) incomes rise and tea is a normal good; (d) the price of sugar rises.',
              solution: [
                'Ask of each event whether the price of tea itself changed.',
                '(a) The price of tea changed, so buyers move up along the same curve.',
                '(b) Coffee is a substitute, so costlier coffee shifts demand right.',
                '(c) Tea is a normal good, so higher income shifts demand right.',
                '(d) Sugar is a complement, so costlier sugar shifts demand left.',
                'Hence (a) is a movement and (b), (c) and (d) are shifts.',
              ],
              answer: '(a) movement up along the curve; (b) rightward shift; (c) rightward shift; (d) leftward shift.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The market demand for notebooks is $Q_d = 300 - 5P$. A rise in the number of students shifts demand to the right by 60 notebooks at every price. Write the new demand function and find the quantity demanded at Rs 20 before and after the shift.',
              solution: [
                'Take $Q_d = 300 - 5P$.',
                'At $P = 20$: $Q_d = 300 - 100 = 200$ notebooks.',
                'A rightward shift of 60 adds 60 at every price, so the new function is $Q_d = 360 - 5P$.',
                'At $P = 20$: $Q_d = 360 - 100 = 260$ notebooks.',
                'Check: $260 - 200 = 60$, the size of the shift.',
                'Hence the new function is $Q_d = 360 - 5P$, and the quantity rises from 200 to 260.',
              ],
              answer: 'New demand $Q_d = 360 - 5P$; quantity at Rs 20 rises from 200 to 260 notebooks.',
            },
            {
              q: 'Buyer C demands $Q_C = 100 - 4P$ cups a day and buyer D demands $Q_D = 60 - 2P$, and no buyer demands a negative quantity. (a) Find the market demand at Rs 20 and at Rs 28. (b) At what price does buyer C leave the market, and what is the market quantity there?',
              solution: [
                'Add the two functions, treating a negative quantity as zero.',
                'At $P = 20$: $Q_C = 20$ and $Q_D = 20$, so the market quantity is 40 cups.',
                'At $P = 28$: $Q_C = -12$, so C buys nothing, while $Q_D = 4$.',
                'So the market quantity at Rs 28 is 4 cups.',
                'C leaves where $100 - 4P = 0$, that is at $P = 25$.',
                'At $P = 25$ buyer D demands 10 cups, the whole market quantity.',
                'Hence 40 cups at Rs 20, 4 cups at Rs 28, and C leaves at Rs 25 where 10 cups are demanded.',
              ],
              answer: '40 cups at Rs 20 and 4 cups at Rs 28; buyer C leaves the market at Rs 25, where 10 cups are demanded.',
              figures: [
                {
                  caption: 'The market demand curve of the exercise. It is a straight line until the price reaches Rs 25, where buyer C drops out, and it becomes steeper beyond that point.',
                  svg: `<svg viewBox="0 0 420 300" role="img" aria-label="Kinked market demand curve that becomes steeper above Rs 25">
<rect width="420" height="300" fill="#ffffff"/>
<line x1="60" y1="250" x2="400" y2="250" stroke="#1e293b" stroke-width="1.6"/>
<line x1="60" y1="30" x2="60" y2="250" stroke="#1e293b" stroke-width="1.6"/>
<g stroke="#94a3b8" stroke-width="1">
<line x1="60" y1="195" x2="400" y2="195"/>
<line x1="60" y1="140" x2="400" y2="140"/>
<line x1="60" y1="85" x2="400" y2="85"/>
<line x1="60" y1="30" x2="400" y2="30"/>
</g>
<line x1="396" y1="250" x2="81" y2="112.5" stroke="#1e293b" stroke-width="2.4"/>
<line x1="81" y1="112.5" x2="60" y2="85" stroke="#1e293b" stroke-width="2.4"/>
<circle cx="81" cy="112.5" r="4" fill="#7c3aed"/>
<g font-size="11.5" fill="#1e293b" text-anchor="end">
<text x="52" y="199">10</text>
<text x="52" y="144">20</text>
<text x="52" y="89">30</text>
<text x="52" y="34">40</text>
</g>
<g font-size="11.5" fill="#1e293b" text-anchor="middle">
<text x="144" y="268">40</text>
<text x="228" y="268">80</text>
<text x="312" y="268">120</text>
<text x="396" y="268">160</text>
</g>
<text x="95" y="104" font-size="12" fill="#7c3aed">C drops out at Rs 25</text>
<text x="240" y="120" font-size="12" fill="#334155">Market demand</text>
<text x="230" y="288" font-size="12" fill="#334155" text-anchor="middle">Quantity demanded (cups per day)</text>
<text transform="translate(16 140) rotate(-90)" font-size="12" fill="#334155" text-anchor="middle">Price (Rs per cup)</text>
</svg>`,
                },
              ],
            },
            {
              q: 'At Rs 20 a cup, buyer A buys 48 cups a day and buyer B buys 32. When the price falls to Rs 10, buyer A buys 60 cups and buyer B buys 40. Find the market quantity at each price and state whether the change is a movement along the market curve or a shift of it.',
              solution: [
                'Take the horizontal sum at each price.',
                'At Rs 20: $48 + 32 = 80$ cups a day.',
                'At Rs 10: $60 + 40 = 100$ cups a day.',
                'Only the price changed, so the market curve has not moved.',
                'Hence the quantity rises from 80 to 100 cups a day, a movement down the curve.',
              ],
              answer: '80 cups a day at Rs 20 rising to 100 cups a day at Rs 10, a movement along the market demand curve.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-supply-law',
  number: '3.2',
  title: 'The Supply Law',
  concepts: [
    'quantity supplied',
    'law of supply',
    'supply schedule and supply curve',
    'rising marginal cost',
    'market supply by horizontal summation',
    'movement along versus shift of the curve',
    'determinants of supply',
  ],
  objectives: [
    'Define quantity supplied precisely, with a price and a period attached, and distinguish it from supply as a whole schedule',
    'Explain in plain words why a higher price raises quantity supplied: it covers the rising marginal cost of the next unit',
    'Build the market supply curve by horizontally summing the supplies of two sellers',
    'Classify any event as a movement along the supply curve or a shift of it, and name the determinant at work',
  ],
  prerequisites: ['fecon-the-demand-law', 'fecon-marginal-analysis'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 3.1 built one half of every market: the demand curve, recording how much buyers plan to buy at each price. Markets have a second half. Someone must milk the cows, mill the flour and stack the shelves before anything can be bought. This lesson builds the sellers\' side — the supply curve — and at first sight it looks like a mirror image of the demand curve: it slopes upward where demand sloped down, and for an entirely different reason.',
    },
    {
      kind: 'para',
      text: 'By the end you will be able to read a supply schedule, draw its curve, explain in plain words why it slopes upward, add two sellers into one market curve, and — the distinction this chapter is examined on — tell a movement along a supply curve from a shift of it. Lesson 3.3 then lays demand and supply on the same axes and finds the equilibrium. That crossing cannot be read without both curves, so every minute spent here is spent twice.',
    },
    { kind: 'heading', text: 'Quantity Supplied and the Supply Schedule' },
    {
      kind: 'para',
      text: 'Follow one good — the milk of a single dairy — and start with a phrase smaller than it sounds. The quantity supplied of a good is the amount sellers are willing and able to sell at a given price, over a given period. It is one number, and it is meaningless until a price and a period have been fixed.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Quantity supplied',
      text: 'Quantity supplied is said to be the amount of a good that sellers are willing and able to sell at a particular price during a given period. Thus, $q_S(P)$ is a number of units per period, defined only after a price $P$ has been named.',
    },
    {
      kind: 'para',
      text: 'Every word earns its place. **Willing**: at that price, the seller wants to sell. **Able**: the seller has the units or can produce them — a shopkeeper may want to sell 500 litres at Rs 50, but if her cows can yield only 100, her quantity supplied at Rs 50 is 100. **At a given price**: 60 litres of what, at which price? **Over a given period**: 60 litres per day is a plan for a flow; 60 litres, full stop, cannot be checked.',
    },
    {
      kind: 'para',
      text: 'For example, fix the period as one day and read the dairy\'s selling plans at three prices:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) at Rs 20 per litre, the dairy is willing and able to sell 40 litres;',
        '(ii) at Rs 30 per litre, 60 litres;',
        '(iii) at Rs 50 per litre, 100 litres.',
      ],
    },
    {
      kind: 'para',
      text: 'Each statement pairs one price with one number of litres per day; strip either away and nothing testable remains. Now zoom out. **Supply** — the noun without \'quantity\' in front of it — is the whole schedule of such statements: every price the seller might face, each paired with the quantity supplied at it. Quantity supplied is one entry in that list; supply is the entire list. Confusing the two is the classic error of this chapter, and this lesson returns to it with both hands.',
    },
    {
      kind: 'para',
      text: 'A **supply schedule** sets the whole list out as a table. Here is the dairy\'s, for one day, at prices from Rs 10 to Rs 50 per litre.',
    },
    {
      kind: 'table',
      caption: 'The dairy\'s supply schedule: the litres per day it is willing and able to sell at each price.',
      head: ['Price (Rs per litre)', 'Quantity supplied (litres per day)'],
      rows: [
        ['10', '20'],
        ['20', '40'],
        ['30', '60'],
        ['40', '80'],
        ['50', '100'],
      ],
    },
    {
      kind: 'para',
      text: 'Read down the table: each Rs 10 rise in price calls forth 20 more litres — a pattern so regular it can be written as a rule, a **supply function**, instead of a table. Read across it: no row says the dairy sold anything; each row says what it would supply at that price. A schedule is a set of plans, one per price — not a record of sales.',
    },
    {
      kind: 'equation',
      latex: 'q_S = 2P',
      note: 'the dairy\'s supply function: at a price of $P$ rupees per litre it offers $2P$ litres per day (assumed for $10 \\le P \\le 50$ rupees)',
    },
    {
      kind: 'para',
      text: 'Plot the schedule and the **supply curve** appears — price on the vertical axis, quantity per day on the horizontal, the same convention as Lesson 3.1. The five rows become five dots on one straight upward-sloping line, as the figure below shows. The arrow on the curve shows a price rise from Rs 30 to Rs 40: the dairy slides up its own curve from point E, offering 60 litres, to point F, offering 80. Notice what did not happen — the curve stayed exactly where it was. Only the price moved, and the movement ran along the curve. Hold that thought; it becomes the central distinction of this lesson.',
    },
    {
      kind: 'figure',
      caption: 'The dairy\'s supply curve, plotted from the schedule. Each green dot is one row of the table; the arrow from E to F shows the price rising from Rs 30 to Rs 40, so quantity supplied rises from 60 to 80 litres per day. The slide happens along one fixed curve S: the price changed, the curve did not (L = litres).',
      svg: '<svg viewBox="0 0 560 400" width="100%" role="img" aria-label="The dairy supply curve rises from left to right through five points; an arrow from E to F shows quantity supplied rising from 60 to 80 litres as price rises from Rs 30 to Rs 40"><defs><marker id="f1a" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0 L 8 3 L 0 6 Z" fill="#7c3aed"/></marker></defs><line x1="70" y1="330" x2="521" y2="330" stroke="#1e293b" stroke-width="1.6"/><polygon points="527,330 517,325.6 517,334.4" fill="#1e293b"/><line x1="70" y1="330" x2="70" y2="42" stroke="#1e293b" stroke-width="1.6"/><polygon points="70,32 65.6,42 74.4,42" fill="#1e293b"/><line x1="140" y1="330" x2="140" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="210" y1="330" x2="210" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="280" y1="330" x2="280" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="350" y1="330" x2="350" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="420" y1="330" x2="420" y2="336" stroke="#1e293b" stroke-width="1.2"/><text x="140" y="350" font-size="11" fill="#1e293b" text-anchor="middle">20</text><text x="210" y="350" font-size="11" fill="#1e293b" text-anchor="middle">40</text><text x="280" y="350" font-size="11" fill="#1e293b" text-anchor="middle">60</text><text x="350" y="350" font-size="11" fill="#1e293b" text-anchor="middle">80</text><text x="420" y="350" font-size="11" fill="#1e293b" text-anchor="middle">100</text><line x1="64" y1="282" x2="70" y2="282" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="234" x2="70" y2="234" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="186" x2="70" y2="186" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="138" x2="70" y2="138" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="90" x2="70" y2="90" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="286" font-size="11" fill="#1e293b" text-anchor="end">10</text><text x="60" y="238" font-size="11" fill="#1e293b" text-anchor="end">20</text><text x="60" y="190" font-size="11" fill="#1e293b" text-anchor="end">30</text><text x="60" y="142" font-size="11" fill="#1e293b" text-anchor="end">40</text><text x="60" y="94" font-size="11" fill="#1e293b" text-anchor="end">50</text><text x="297" y="374" font-size="11.5" fill="#1e293b" text-anchor="middle">Quantity (litres per day)</text><text x="26" y="186" font-size="11.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 186)">Price (Rs per litre)</text><line x1="70" y1="186" x2="280" y2="186" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="280" y1="186" x2="280" y2="330" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="70" y1="138" x2="350" y2="138" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="350" y1="138" x2="350" y2="330" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="140" y1="282" x2="420" y2="90" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><circle cx="140" cy="282" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="210" cy="234" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="420" cy="90" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="280" cy="186" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><circle cx="350" cy="138" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><text x="426" y="86" font-size="13" font-weight="700" fill="#2563eb">S</text><text x="426" y="101" font-size="10.5" fill="#1e293b">dairy supply</text><text x="272" y="172" font-size="11" font-weight="600" fill="#7c3aed" text-anchor="end">E (Rs 30, 60 L)</text><text x="342" y="128" font-size="11" font-weight="600" fill="#7c3aed" text-anchor="end">F (Rs 40, 80 L)</text><path d="M 288 198 Q 323 174 351 146" fill="none" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#f1a)"/><text x="365" y="190" font-size="11" fill="#1e293b">Price rises Rs 30 → Rs 40:</text><text x="365" y="206" font-size="11" fill="#1e293b">quantity supplied 60 → 80 L</text></svg>',
    },
    {
      kind: 'para',
      text: 'Because the curve is a rule, it reads in both directions — from a price to the quantity it calls forth, and from a quantity back to the price that would call it forth. The first worked example does both.',
    },
    {
      kind: 'example',
      title: 'Read the supply rule in both directions',
      steps: [
        'Take the rule $q_S = 2P$, price in rupees per litre, quantity in litres per day.',
        'Read price to quantity: substitute $P = 25$ to get $q_S = 2 \\times 25 = 50$ litres per day.',
        'Read quantity to price: set $q_S = 90$, so $90 = 2P$, and solve to get $P = 45$ rupees per litre.',
        'Hence Rs 25 calls forth 50 litres, and 90 litres appear only once the price reaches Rs 45.',
      ],
      answer: 'At Rs 25 the dairy supplies 50 litres per day; it offers 90 litres per day only at Rs 45.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Quantity supplied', def: 'the amount of a good sellers are willing and able to sell at a given price over a given period — one number, not the whole schedule.' },
        { term: 'Supply', def: 'the whole schedule of price and quantity supplied pairs — every plan, at every price.' },
        { term: 'Supply schedule', def: 'a table listing quantity supplied at each of several prices, over a fixed period.' },
        { term: 'Supply function', def: 'the schedule written as a rule, such as $q_S = 2P$ litres per day at a price of $P$ rupees.' },
        { term: 'Supply curve', def: 'the schedule plotted with price vertical and quantity per period horizontal; it slopes upward.' },
        { term: 'Ceteris paribus', def: 'Latin for other things equal — the promise that every influence except the one under study is held fixed.' },
      ],
    },
    { kind: 'heading', text: 'The Law of Supply' },
    {
      kind: 'para',
      text: 'The upward slope is not an accident of one dairy in one town. Across goods, countries and centuries, sellers offer more at higher prices — a regularity strong enough to be called a law.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The law of supply',
      text: 'Other things equal, the quantity supplied of a good rises when its price rises, and falls when its price falls. Thus, $\\Delta P > 0 \\Rightarrow \\Delta q_S > 0$, ceteris paribus.',
    },
    {
      kind: 'para',
      text: 'The tag ceteris paribus is doing real work here. It means: no cost has changed, no machine was bought, no seller entered or left, no tax appeared. Only the good\'s own price moved, and everything else stood still.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'A Latin habit',
      text: 'Ceteris paribus is Latin for \'other things equal\'. Alfred Marshall made the device standard in his Principles of Economics (1890): the world is too tangled to study every cause at once, so the economist freezes all but one and moves that one alone. The law of demand from Lesson 3.1 is wrapped in the same phrase.',
    },
    {
      kind: 'para',
      text: 'Why should a higher price call forth more milk? Not because sellers grow greedier as prices climb — greed is not measurable and explains nothing. The reason is cost, and marginal analysis supplies it.',
    },
    {
      kind: 'para',
      text: 'Recall the logic of marginal cost. The first litres of the day are cheap: the cows\' ordinary yield, feed at ordinary prices, workers already on the payroll. Pushing further is dearer: overtime hours, extra feed bought at the margin, the least productive animals milked anyway, the vet called out more often. Marginal cost — the cost of producing the next unit — rises as output expands. A seller takes every unit whose price at least covers its marginal cost, and stops where the two are equal.',
    },
    {
      kind: 'para',
      text: 'Now let the price rise. The bar is higher, and units that failed it before — the costly 61st litre, the costlier 62nd — clear it now. **A higher price makes additional units worth producing because it covers the rising marginal cost of the next unit.** That sentence is the law of supply in plain words. The price lowers nobody\'s costs; it decides how far up the rising staircase of marginal costs the seller can profitably climb.',
    },
    {
      kind: 'derivation',
      title: 'The supply curve is the marginal cost curve',
      statement: 'The dairy\'s marginal cost of producing the $q$-th litre per day is $MC(q) = 0.5q$ rupees (an assumed cost rule). Derive the supply schedule from the decision rule: supply every litre whose marginal cost the price covers.',
      steps: [
        { label: 'Compare price with marginal cost', formula: 'P \\ge MC(q)', explanation: 'the q-th litre is worth producing exactly when it fetches at least what it costs.' },
        { label: 'Stop at the last worthwhile litre', formula: 'P = MC(q) = 0.5q', explanation: 'at the best quantity the next litre\'s marginal cost has just risen to meet the price.' },
        { label: 'Solve for the quantity', formula: 'q = 2P', explanation: 'multiply both sides by 2: each price calls forth twice as many litres.' },
        { label: 'Check against the table', formula: 'P = 30 \\Rightarrow q = 60', explanation: 'the rule returns 60 litres at Rs 30 and 80 at Rs 40 — exactly the rows above.' },
      ],
      result: 'The supply schedule $q_S = 2P$ is the marginal cost curve read in reverse: at each price the dairy supplies every litre whose marginal cost falls below that price, and stops where $P = MC$.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A supply curve is a cost summary',
      text: 'Every point on a supply curve answers one question: at this price, how far up the rising staircase of marginal costs will sellers climb? The good\'s own price decides which steps clear the bar — a movement along the curve. A change in costs rebuilds the staircase itself — a shift of the whole curve.',
    },
    {
      kind: 'formula',
      name: 'The seller\'s supply rule',
      latex: 'P = MC(q)',
      note: 'expand quantity supplied until the marginal cost of the next unit equals the market price; supply stops where price meets marginal cost.',
    },
    { kind: 'heading', text: 'From One Seller to Many: Market Supply' },
    {
      kind: 'para',
      text: 'One dairy is not a market. To build the market supply curve, gather every seller under one precise rule: at each price, add the quantities supplied by all of them. Because quantities add up along the horizontal axis, the market curve is the **horizontal sum** of the individual curves. The price axis is shared and never added; the quantity axis stretches to fit the total.',
    },
    {
      kind: 'para',
      text: 'Meet a second dairy, seller B, with a smaller herd and higher costs: its marginal cost of the $q$-th litre is $MC(q) = 10 + q$ rupees. Running the same derivation as above, B supplies every litre whose marginal cost the price covers, so $P = 10 + q$, or $q_B = P - 10$ for prices of Rs 10 and above. Below Rs 10, B supplies nothing at all — not even its cheapest litre clears the bar.',
    },
    {
      kind: 'para',
      text: 'Add the two dairies at every price, and the market schedule appears:',
    },
    {
      kind: 'table',
      caption: 'Building market supply: seller A\'s litres plus seller B\'s litres at each common price.',
      head: ['Price (Rs per litre)', 'Seller A (litres per day)', 'Seller B (litres per day)', 'Market supply (litres per day)'],
      rows: [
        ['10', '20', '0', '20'],
        ['20', '40', '10', '50'],
        ['30', '60', '20', '80'],
        ['40', '80', '30', '110'],
        ['50', '100', '40', '140'],
      ],
    },
    {
      kind: 'derivation',
      title: 'Market supply as the horizontal sum',
      statement: 'Seller A supplies $q_A = 2P$ litres per day; seller B supplies $q_B = P - 10$ litres per day at prices of Rs 10 and above, nothing below. Derive the market supply rule.',
      steps: [
        { label: 'Fix one price', formula: 'P = 30', explanation: 'horizontal summation adds quantities at one common price, never prices at one quantity.' },
        { label: 'Read each seller there', formula: 'q_A = 60, \\quad q_B = 20', explanation: 'A supplies $2 \\times 30 = 60$ litres, B supplies $30 - 10 = 20$ litres.' },
        { label: 'Add the quantities', formula: 'Q_S = q_A + q_B = 80', explanation: 'the market offers 80 litres per day at Rs 30.' },
        { label: 'Repeat at every price', formula: 'Q_S = 3P - 10', explanation: 'adding the two rules gives the market rule, valid for $P \\ge 10$ because below Rs 10 only A supplies anything.' },
        { label: 'Check two prices', formula: 'P = 10 \\Rightarrow Q_S = 20, \\quad P = 50 \\Rightarrow Q_S = 140', explanation: 'at Rs 10 the market is A alone; at Rs 50 it reaches 140 litres.' },
      ],
      result: 'Market supply is $Q_S = 3P - 10$ litres per day for $P \\ge 10$ — the horizontal sum of the two sellers\' curves.',
    },
    {
      kind: 'para',
      text: 'The figure below turns the sum into a picture. All three panels share one price axis, so the dashed line at Rs 30 cuts all three curves at the same height: it meets seller A\'s curve at 60 litres and seller B\'s at 20, and the market panel plots their sum, 80. The dashed vertical lines land exactly on the quantities the table promised.',
    },
    {
      kind: 'figure',
      caption: 'Market supply as the horizontal sum of seller A and seller B. The three panels share one price axis. At the common price of Rs 30 (dashed line) seller A offers 60 litres and seller B offers 20, so the market panel shows 80. Quantities are added at the same price; prices are never added.',
      svg: '<svg viewBox="0 0 780 300" width="100%" role="img" aria-label="Three panels sharing one price axis: seller A supplies 60 litres at Rs 30, seller B supplies 20 litres, and the market panel shows their sum of 80 litres"><text x="166" y="30" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle">Seller A</text><text x="412" y="30" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle">Seller B</text><text x="673" y="30" font-size="12.5" font-weight="700" fill="#1e293b" text-anchor="middle">Market (A + B)</text><line x1="70" y1="240" x2="70" y2="54" stroke="#1e293b" stroke-width="1.5"/><polygon points="70,44 66,54 74,54" fill="#1e293b"/><line x1="70" y1="240" x2="258" y2="240" stroke="#1e293b" stroke-width="1.5"/><polygon points="264,240 254,236 254,244" fill="#1e293b"/><line x1="330" y1="240" x2="330" y2="54" stroke="#1e293b" stroke-width="1.5"/><polygon points="330,44 326,54 334,54" fill="#1e293b"/><line x1="330" y1="240" x2="490" y2="240" stroke="#1e293b" stroke-width="1.5"/><polygon points="496,240 486,236 486,244" fill="#1e293b"/><line x1="590" y1="240" x2="590" y2="54" stroke="#1e293b" stroke-width="1.5"/><polygon points="590,44 586,54 594,54" fill="#1e293b"/><line x1="590" y1="240" x2="752" y2="240" stroke="#1e293b" stroke-width="1.5"/><polygon points="758,240 748,236 748,244" fill="#1e293b"/><text x="24" y="148" font-size="10.5" fill="#334155" text-anchor="middle" transform="rotate(-90 24 148)">Price (Rs per litre)</text><text x="284" y="148" font-size="10.5" fill="#334155" text-anchor="middle" transform="rotate(-90 284 148)">Price (Rs per litre)</text><text x="544" y="148" font-size="10.5" fill="#334155" text-anchor="middle" transform="rotate(-90 544 148)">Price (Rs per litre)</text><text x="166" y="278" font-size="10.5" fill="#334155" text-anchor="middle">Litres per day</text><text x="412" y="278" font-size="10.5" fill="#334155" text-anchor="middle">Litres per day</text><text x="673" y="278" font-size="10.5" fill="#334155" text-anchor="middle">Litres per day</text><line x1="102" y1="240" x2="102" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="134" y1="240" x2="134" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="166" y1="240" x2="166" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="198" y1="240" x2="198" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="230" y1="240" x2="230" y2="245" stroke="#1e293b" stroke-width="1.2"/><text x="102" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">20</text><text x="134" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">40</text><text x="166" y="258" font-size="10.5" font-weight="700" fill="#7c3aed" text-anchor="middle">60</text><text x="198" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">80</text><text x="230" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">100</text><line x1="349" y1="240" x2="349" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="368" y1="240" x2="368" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="387" y1="240" x2="387" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="406" y1="240" x2="406" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="425" y1="240" x2="425" y2="245" stroke="#1e293b" stroke-width="1.2"/><text x="349" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">10</text><text x="368" y="258" font-size="10.5" font-weight="700" fill="#7c3aed" text-anchor="middle">20</text><text x="387" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">30</text><text x="406" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">40</text><text x="425" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">50</text><line x1="612.6" y1="240" x2="612.6" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="635.2" y1="240" x2="635.2" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="657.8" y1="240" x2="657.8" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="680.4" y1="240" x2="680.4" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="703" y1="240" x2="703" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="725.6" y1="240" x2="725.6" y2="245" stroke="#1e293b" stroke-width="1.2"/><line x1="748.2" y1="240" x2="748.2" y2="245" stroke="#1e293b" stroke-width="1.2"/><text x="612.6" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">20</text><text x="635.2" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">40</text><text x="657.8" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">60</text><text x="680.4" y="258" font-size="10.5" font-weight="700" fill="#7c3aed" text-anchor="middle">80</text><text x="703" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">100</text><text x="725.6" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">120</text><text x="748.2" y="258" font-size="10.5" fill="#1e293b" text-anchor="middle">140</text><line x1="64" y1="204" x2="70" y2="204" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="168" x2="70" y2="168" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="132" x2="70" y2="132" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="96" x2="70" y2="96" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="60" x2="70" y2="60" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="208" font-size="10.5" fill="#1e293b" text-anchor="end">10</text><text x="60" y="172" font-size="10.5" fill="#1e293b" text-anchor="end">20</text><text x="60" y="136" font-size="10.5" fill="#1e293b" text-anchor="end">30</text><text x="60" y="100" font-size="10.5" fill="#1e293b" text-anchor="end">40</text><text x="60" y="64" font-size="10.5" fill="#1e293b" text-anchor="end">50</text><text x="320" y="208" font-size="10.5" fill="#1e293b" text-anchor="end">10</text><text x="320" y="172" font-size="10.5" fill="#1e293b" text-anchor="end">20</text><text x="320" y="136" font-size="10.5" fill="#1e293b" text-anchor="end">30</text><text x="320" y="100" font-size="10.5" fill="#1e293b" text-anchor="end">40</text><text x="320" y="64" font-size="10.5" fill="#1e293b" text-anchor="end">50</text><text x="580" y="208" font-size="10.5" fill="#1e293b" text-anchor="end">10</text><text x="580" y="172" font-size="10.5" fill="#1e293b" text-anchor="end">20</text><text x="580" y="136" font-size="10.5" fill="#1e293b" text-anchor="end">30</text><text x="580" y="100" font-size="10.5" fill="#1e293b" text-anchor="end">40</text><text x="580" y="64" font-size="10.5" fill="#1e293b" text-anchor="end">50</text><line x1="70" y1="132" x2="166" y2="132" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="166" y1="132" x2="166" y2="240" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="330" y1="132" x2="368" y2="132" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="368" y1="132" x2="368" y2="240" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="590" y1="132" x2="680.4" y2="132" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="680.4" y1="132" x2="680.4" y2="240" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="102" y1="204" x2="230" y2="60" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/><line x1="330" y1="204" x2="406" y2="60" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/><line x1="612.6" y1="204" x2="748.2" y2="60" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/><circle cx="166" cy="132" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><circle cx="368" cy="132" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><circle cx="680.4" cy="132" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><text x="100" y="222" font-size="11.5" font-weight="600" fill="#2563eb">S<tspan dy="3">A</tspan></text><text x="334" y="222" font-size="11.5" font-weight="600" fill="#2563eb">S<tspan dy="3">B</tspan></text><text x="616" y="222" font-size="11.5" font-weight="600" fill="#2563eb">S<tspan dy="3">M</tspan></text></svg>',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Add quantities, never prices',
      text: 'Horizontal summation runs at a fixed price: at Rs 30, 60 + 20 = 80 litres. Adding the curves vertically — adding the two prices behind one quantity — answers a question nobody asked and yields a market curve that is far too steep. Lock the price first, then add.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The market curve is flatter',
      text: 'At every price the market offers more than any single seller, so the market curve lies to the right of every individual one — and it is flatter: a Rs 10 rise calls 20 extra litres from seller A but 30 from the market, because it also draws B\'s litres in. Markets respond to price more strongly than any single seller does.',
    },
    {
      kind: 'example',
      title: 'Find market supply at Rs 30',
      steps: [
        'Take seller A with $q_A = 2P$ and seller B with $q_B = P - 10$ (the second rule holds for $P \\ge 10$).',
        'Substitute the common price $P = 30$: A supplies $2 \\times 30 = 60$ litres, B supplies $30 - 10 = 20$ litres.',
        'Add the quantities at that price: $Q_S = 60 + 20 = 80$ litres per day.',
        'Check against the market rule: $Q_S = 3P - 10 = 3 \\times 30 - 10 = 80$, matching.',
        'Hence at Rs 30 the market supplies 80 litres per day — the horizontal sum of the two offers.',
      ],
      answer: 'Market supply at Rs 30 is 80 litres per day (60 from seller A plus 20 from seller B).',
    },
    {
      kind: 'formula',
      name: 'Market supply (horizontal summation)',
      latex: 'Q_S(P) = q_A(P) + q_B(P)',
      note: 'add the quantity every seller supplies at one common price; never add prices across sellers.',
    },
    { kind: 'heading', text: 'Movement Along the Curve or a Shift of the Curve' },
    {
      kind: 'para',
      text: 'So far only one thing has ever changed in our dairy town: the price of milk itself, while the curve stood still. The most examined distinction in elementary economics is now within reach, and it deserves to be stated with complete precision.',
    },
    {
      kind: 'para',
      text: 'Two sentences carry it. **When the good\'s own price changes and nothing else, the seller slides along a fixed supply curve**: quantity supplied changes; supply — the curve — does not. This is a movement along the supply curve, also called a change in quantity supplied. **When anything other than the good\'s own price changes, the whole curve relocates**: at every price a different quantity is offered. This is a shift of the supply curve, also called a change in supply.',
    },
    {
      kind: 'table',
      caption: 'The distinction at a glance.',
      head: ['What changed', 'What you see', 'What it is called'],
      rows: [
        ['Only the good\'s own price', 'A slide along the same curve S', 'Change in quantity supplied'],
        ['A non-price change, for the better', 'A new curve to the right of S', 'Increase in supply'],
        ['A non-price change, for the worse', 'A new curve to the left of S', 'Decrease in supply'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic slip',
      text: '\'The price of milk rose, so supply rose.\' It did not. The price rise slid the dairy up its unchanged curve — quantity supplied rose, from 60 to 80 litres in the first figure. Supply, the whole curve, stayed exactly where it was. Whenever the cause contains the good\'s own price, think movement, never shift.',
    },
    {
      kind: 'para',
      text: 'A true shift looks different. Let the price of cattle feed fall, cutting the cost of every litre at every level of output. The dairy now offers 15 more litres per day at every price: its rule changes from $q_S = 2P$ to $q_S\' = 2P + 15$. The whole curve travels right, from S to S′, as the figure below shows. At the unchanged price of Rs 30, quantity supplied rises from 60 litres to 75 — with no price change anywhere in sight.',
    },
    {
      kind: 'figure',
      caption: 'An increase in supply: the whole curve moves. Cheaper feed lowers cost at every output, so at every price the dairy offers 15 more litres per day and the curve shifts right from S to S′. At the unchanged price of Rs 30 (dashed line) quantity supplied rises from 60 litres to 75. Contrast the first figure, where a price change slid the dairy along a fixed curve.',
      svg: '<svg viewBox="0 0 560 400" width="100%" role="img" aria-label="Two supply curves: the original curve S and a new curve S shifted right, with quantity supplied rising from 60 to 75 litres at the unchanged price of Rs 30"><defs><marker id="f2a" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0 L 8 3 L 0 6 Z" fill="#d97706"/></marker></defs><line x1="70" y1="330" x2="521" y2="330" stroke="#1e293b" stroke-width="1.6"/><polygon points="527,330 517,325.6 517,334.4" fill="#1e293b"/><line x1="70" y1="330" x2="70" y2="42" stroke="#1e293b" stroke-width="1.6"/><polygon points="70,32 65.6,42 74.4,42" fill="#1e293b"/><line x1="140" y1="330" x2="140" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="210" y1="330" x2="210" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="280" y1="330" x2="280" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="350" y1="330" x2="350" y2="336" stroke="#1e293b" stroke-width="1.2"/><line x1="420" y1="330" x2="420" y2="336" stroke="#1e293b" stroke-width="1.2"/><text x="140" y="350" font-size="11" fill="#1e293b" text-anchor="middle">20</text><text x="210" y="350" font-size="11" fill="#1e293b" text-anchor="middle">40</text><text x="280" y="350" font-size="11" fill="#1e293b" text-anchor="middle">60</text><text x="350" y="350" font-size="11" fill="#1e293b" text-anchor="middle">80</text><text x="420" y="350" font-size="11" fill="#1e293b" text-anchor="middle">100</text><line x1="64" y1="282" x2="70" y2="282" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="234" x2="70" y2="234" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="186" x2="70" y2="186" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="138" x2="70" y2="138" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="90" x2="70" y2="90" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="286" font-size="11" fill="#1e293b" text-anchor="end">10</text><text x="60" y="238" font-size="11" fill="#1e293b" text-anchor="end">20</text><text x="60" y="190" font-size="11" fill="#1e293b" text-anchor="end">30</text><text x="60" y="142" font-size="11" fill="#1e293b" text-anchor="end">40</text><text x="60" y="94" font-size="11" fill="#1e293b" text-anchor="end">50</text><text x="297" y="374" font-size="11.5" fill="#1e293b" text-anchor="middle">Quantity (litres per day)</text><text x="26" y="186" font-size="11.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 186)">Price (Rs per litre)</text><line x1="70" y1="186" x2="332.5" y2="186" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="280" y1="186" x2="280" y2="330" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="332.5" y1="186" x2="332.5" y2="330" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="140" y1="282" x2="420" y2="90" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><line x1="192.5" y1="282" x2="472.5" y2="90" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/><circle cx="280" cy="186" r="4" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="332.5" cy="186" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><line x1="332.5" y1="330" x2="332.5" y2="336" stroke="#1e293b" stroke-width="1.2"/><text x="332.5" y="350" font-size="11" font-weight="700" fill="#7c3aed" text-anchor="middle">75</text><text x="426" y="86" font-size="13" font-weight="700" fill="#2563eb">S</text><text x="426" y="101" font-size="10.5" fill="#1e293b">original</text><text x="478" y="86" font-size="13" font-weight="700" fill="#7c3aed">S′</text><text x="478" y="101" font-size="10.5" fill="#1e293b">new</text><text x="214" y="204" font-size="11" font-weight="600" fill="#2563eb" text-anchor="end">old: 60 L</text><text x="342" y="204" font-size="11" font-weight="600" fill="#7c3aed">new: 75 L</text><line x1="214" y1="234" x2="258" y2="234" stroke="#d97706" stroke-width="2.2" marker-end="url(#f2a)"/><line x1="354" y1="138" x2="398" y2="138" stroke="#d97706" stroke-width="2.2" marker-end="url(#f2a)"/><text x="452" y="142" font-size="11" fill="#d97706">+15 litres</text><text x="452" y="158" font-size="11" fill="#d97706">at every price</text></svg>',
    },
    {
      kind: 'example',
      title: 'Cheaper feed: movement or shift?',
      steps: [
        'Take the original rule $q_S = 2P$: at Rs 30 the dairy offers $2 \\times 30 = 60$ litres per day.',
        'Now let cheaper feed add 15 litres at every price, so the new rule is $q_S\' = 2P + 15$.',
        'Compare at the same price of Rs 30: the new quantity is $2 \\times 30 + 15 = 75$ litres per day.',
        'The price is unchanged yet the quantity rose, so the curve itself has moved — from S to S′, an increase in supply.',
        'Hence only the good\'s own price moves a seller along the curve; every other force shifts the curve.',
      ],
      answer: 'Cheaper feed shifts the supply curve right: at Rs 30, quantity supplied rises from 60 to 75 litres per day.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style phrasing',
      text: 'Marks are paid for exact wording. Write \'an increase in quantity supplied\' when the good\'s own price rises; write \'an increase in supply\' only when a non-price determinant shifts the curve. An exam-style one-marker: state whether each event is a movement along, or a shift of, the supply curve of tea — (i) the price of tea rises; (ii) tea pickers\' wages fall; (iii) a frost destroys part of the crop. Answers: movement up along the curve; shift right; shift left.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Law of supply', def: 'other things equal, quantity supplied rises with price: $\\Delta P > 0 \\Rightarrow \\Delta q_S > 0$, ceteris paribus.' },
        { term: 'Individual supply', def: 'the supply schedule or curve of one single seller.' },
        { term: 'Market supply', def: 'the schedule built by adding every seller\'s quantity at each common price.' },
        { term: 'Horizontal summation', def: 'adding quantities supplied by all sellers at the same price to build the market curve.' },
        { term: 'Movement along the supply curve', def: 'a change in quantity supplied caused only by a change in the good\'s own price; the curve stays fixed.' },
        { term: 'Shift of the supply curve', def: 'a change in supply caused by a non-price determinant; the whole curve moves left or right.' },
        { term: 'Determinants of supply', def: 'the non-price forces that shift the curve: input prices, technology, expectations, number of sellers, taxes and subsidies.' },
        { term: 'Subsidy', def: 'a payment per unit to producers; it lowers the effective cost of every unit sold and shifts supply right.' },
        { term: 'Per-unit tax', def: 'a charge on each unit sold; it raises the effective cost of every unit and shifts supply left.' },
      ],
    },
    { kind: 'heading', text: 'The Determinants of Supply' },
    {
      kind: 'para',
      text: 'Ceteris paribus held the \'other things\' still while price worked alone. The supply curve shifts whenever one of those other things gives way. Notice, before meeting them, what is not on the list: the good\'s own price never shifts the supply curve, because it is built into the curve — every point on it already answers to one price. The determinants are exactly the forces outside the curve that move it whole.',
    },
    {
      kind: 'para',
      text: 'Five groups do most of the work in this course, and each direction can be reasoned out rather than memorised: ask only whether the event makes selling the next unit cheaper or dearer at the margin.',
    },
    {
      kind: 'list',
      items: [
        '**Input prices.** Cattle feed becomes cheaper, so every litre costs less to produce and more is offered at every price: supply shifts right. Dearer inputs shift it left.',
        '**Technology.** A milking machine cuts the time needed per litre: more milk at every price, a rightward shift. Better technology is why supply curves drift right over the long run.',
        '**Expectations.** Expecting higher prices next month, sellers hold back stock today: current supply shifts left. Expecting lower prices, they sell more now: current supply shifts right.',
        '**Number of sellers.** A second dairy opens in the town and the market offers more at every price: market supply shifts right. Exit shifts it left.',
        '**Taxes and subsidies.** A tax per litre attaches an extra cost to every litre sold: supply shifts left. A subsidy per litre removes cost: supply shifts right.',
      ],
    },
    {
      kind: 'table',
      caption: 'Determinants of supply: which way each one shifts the curve.',
      head: ['Determinant', 'Example event', 'Direction'],
      rows: [
        ['Input prices', 'Cattle feed becomes cheaper', 'Right'],
        ['Technology', 'A machine cuts time per litre', 'Right'],
        ['Expectations', 'Higher price expected next month', 'Left (current supply)'],
        ['Number of sellers', 'A second dairy enters the town', 'Right'],
        ['Taxes', 'A tax per litre on producers', 'Left'],
        ['Subsidies', 'A payment per litre to producers', 'Right'],
      ],
    },
    {
      kind: 'para',
      text: 'Keep taxes and subsidies directional for now. A per-litre tax behaves like an extra cost strapped onto every litre; a subsidy behaves like a cost removed. Who finally bears a tax — buyers, sellers, or both — is the question of tax incidence, and it needs the demand curve standing beside the supply curve. Lesson 3.4 settles it; here we need only the arrow, and the arrow says: tax left, subsidy right.',
    },
    {
      kind: 'para',
      text: 'Direction, not memory, is what matters: for each event, ask whether the next unit became cheaper or dearer to sell, and the curve moves the way the answer points.',
    },
    { kind: 'heading', text: 'What You Carry Forward' },
    {
      kind: 'para',
      text: 'The sellers\' side of the market is built. A supply schedule lists the quantities sellers are willing and able to sell at each price; the supply curve plots it and slopes upward because a higher price covers the rising marginal cost of the next unit. Market supply is the horizontal sum of individual supplies. The own price moves a seller along the curve; costs, technology, expectations, the number of sellers, taxes and subsidies shift the curve itself.',
    },
    {
      kind: 'para',
      text: 'Marshall likened demand and supply to the two blades of a pair of scissors — neither blade alone cuts the paper. Lesson 3.1 forged one blade; this lesson forged the other. Lesson 3.3 closes the scissors: the two curves cross at the equilibrium price, where the quantity buyers plan to buy equals the quantity sellers plan to supply.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Quantity supplied is best defined as:',
          options: [
            'the total stock of a good a seller happens to hold',
            'the amount sellers are willing and able to sell at a given price over a given period',
            'the amount buyers are willing and able to buy at a given price',
            'the most a seller could ever produce',
          ],
          answer: 1,
          explain: 'The key carries all three parts — willingness, ability, and the two givens, a price and a period. The stock ignores that supply is a plan at a price, not a pile; option three defines quantity demanded, the object of Lesson 3.1; and capacity is not a plan — a seller able to produce 200 litres may still plan to sell only 60 at Rs 30.',
        },
        {
          q: 'Other things equal, quantity supplied rises with price. In plain words, the reason is:',
          options: [
            'sellers grow greedier as prices climb',
            'a higher price covers the rising marginal cost of the next unit',
            'a higher price raises the demand for the good',
            'a higher price lowers the marginal cost of producing',
          ],
          answer: 1,
          explain: 'The law of supply is a cost story: expanding output runs into rising marginal cost, and only a higher price clears the higher bar. Greed names no mechanism; demand falls with price rather than rising, confusing the two sides of the market; and the price does not lower costs — it covers higher ones.',
        },
        {
          q: 'At Rs 20 per litre, seller A supplies 40 litres per day and seller B supplies 10. Market supply at Rs 20 is:',
          options: [
            '50 litres per day',
            '30 litres per day',
            '400 litres per day',
            '25 litres per day, the average of the two',
          ],
          answer: 0,
          explain: 'Market supply is the horizontal sum: add quantities at one common price, 40 + 10 = 50. Subtracting mixes up the axes; multiplying the two numbers fits no summation rule; and the market holds both sellers\' full quantities at the one price, not half of each.',
        },
        {
          q: 'The price of milk rises from Rs 30 to Rs 40, everything else fixed. This causes:',
          options: [
            'an increase in supply — the curve shifts right',
            'an increase in quantity supplied — a movement up the same curve',
            'a decrease in supply — the curve shifts left',
            'no change in either supply or quantity supplied',
          ],
          answer: 1,
          explain: 'The good\'s own price changed, so the seller slides along the fixed curve — quantity supplied rises from 60 to 80 litres. A shift needs a non-price determinant to move; and quantity supplied plainly responds even though the curve itself does not, so the last option is doubly wrong.',
        },
        {
          q: 'Which event shifts the supply curve of milk to the right?',
          options: [
            'a rise in the price of cattle feed',
            'a new tax of Rs 2 per litre on milk',
            'a subsidy of Rs 2 per litre paid to milk producers',
            'sellers expect a higher price next month and hold back milk today',
          ],
          answer: 2,
          explain: 'A subsidy lowers the effective cost of every litre, so more is offered at every price — a rightward shift. Dearer feed and a per-litre tax both raise cost and shift supply left. Expecting higher prices tomorrow makes sellers withhold milk today: current supply shifts left — the direction is the trap.',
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
              q: 'A fruit seller supplies mangoes by the rule $q_S = 3P$ kilograms per day, with $P$ in rupees per kilogram. (a) Find the quantity supplied at Rs 5, Rs 10, Rs 15 and Rs 20. (b) What happens to quantity supplied as the price rises from Rs 10 to Rs 20, and what is this change called?',
              solution: [
                'Take the rule $q_S = 3P$ and substitute each price in turn.',
                'At Rs 5: $3 \\times 5 = 15$ kg; at Rs 10: 30 kg; at Rs 15: 45 kg; at Rs 20: 60 kg.',
                'Now, compare the two prices: quantity supplied rises from 30 kg to 60 kg as price rises from Rs 10 to Rs 20.',
                'Hence the good\'s own price changed, so this is a movement up along the supply curve — an increase in quantity supplied, not an increase in supply.',
              ],
              answer: 'Quantities: 15, 30, 45 and 60 kg per day; the price rise causes an increase in quantity supplied, a movement up the curve.',
            },
            {
              q: 'Two dairies supply a village: dairy A by $q_A = 2P$ and dairy B by $q_B = P - 10$ for $P \\ge 10$ (nothing below Rs 10), with $P$ in rupees per litre and quantities in litres per day. Find market supply at Rs 10, Rs 20 and Rs 40, and the price at which market supply reaches 80 litres.',
              solution: [
                'Take each price in turn and add the quantities at that common price.',
                'At Rs 10: A gives $2 \\times 10 = 20$, B gives $10 - 10 = 0$; so $Q_S = 20$ litres.',
                'At Rs 20: A gives 40, B gives 10; so $Q_S = 50$ litres.',
                'At Rs 40: A gives 80, B gives 30; so $Q_S = 110$ litres.',
                'Now, use the market rule $Q_S = 3P - 10$: set $3P - 10 = 80$, so $3P = 90$ and $P = 30$.',
                'Hence market supply is 20, 50 and 110 litres at Rs 10, Rs 20 and Rs 40, and it reaches 80 litres at Rs 30.',
              ],
              answer: 'Market supply is 20, 50 and 110 litres at Rs 10, Rs 20 and Rs 40; it reaches 80 litres at Rs 30.',
            },
            {
              q: 'Classify each event for the rice market as a movement along the supply curve or a shift of it, naming the determinant: (i) the price of rice rises from Rs 30 to Rs 40 per kg; (ii) the price of fertiliser falls; (iii) a new rice mill enters the market; (iv) millers expect rice to be dearer next month.',
              solution: [
                'Check what changed in each case: the good\'s own price, or something else.',
                'So, (i) the own price changed — a movement up along an unchanged curve.',
                'Now, (ii) fertiliser is an input: a cheaper input shifts supply right.',
                'And, (iii) one more seller shifts market supply right.',
                'But, (iv) expecting a higher price later, millers withhold rice today — current supply shifts left.',
                'Hence (i) is a movement; (ii) and (iii) are rightward shifts; (iv) is a leftward shift of current supply.',
              ],
              answer: '(i) movement up the curve (own price); (ii) shift right (input price); (iii) shift right (number of sellers); (iv) shift left of current supply (expectations).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A bakery\'s marginal cost of the $q$-th loaf is $MC(q) = 5 + 0.25q$ rupees. Find the quantity of loaves supplied per day at Rs 15 per loaf and at Rs 25 per loaf, and check that supply rises with price.',
              solution: [
                'Take the supply rule: bake while the price covers the marginal cost of the next loaf, so at the best quantity $P = MC(q)$.',
                'Substitute $P = 15$: $15 = 5 + 0.25q$ gives $0.25q = 10$, so $q = 40$ loaves.',
                'Substitute $P = 25$: $25 = 5 + 0.25q$ gives $0.25q = 20$, so $q = 80$ loaves.',
                'Check: quantity supplied rises from 40 to 80 as price rises from Rs 15 to Rs 25 — the law of supply, straight from rising marginal cost.',
                'Hence the bakery supplies 40 loaves at Rs 15 and 80 loaves at Rs 25.',
              ],
              answer: '40 loaves at Rs 15; 80 loaves at Rs 25 — supply rises with price.',
            },
            {
              q: 'A town\'s daily supply of tomatoes follows $q_S = 4P$ kilograms, with $P$ in rupees per kilogram. An exceptionally good harvest adds 40 kg at every price. (a) Write the new supply rule. (b) Find quantity supplied at Rs 10 before and after the harvest. (c) At what old price would the market have supplied the new Rs 10 quantity? (d) Is the harvest a movement or a shift?',
              solution: [
                'Take the original rule $q_S = 4P$ and the change: 40 extra kilograms offered at every price.',
                'So the new rule is $q_S\' = 4P + 40$ — the same slope, 40 kg to the right at every price.',
                'Now, substitute $P = 10$: before, $4 \\times 10 = 40$ kg; after, $4 \\times 10 + 40 = 80$ kg.',
                'Set the old rule equal to 80: $4P = 80$ gives $P = 20$ rupees per kilogram.',
                'Hence the harvest is a shift: at the unchanged price of Rs 10, quantity supplied rises from 40 kg to 80 kg — a change in supply, not a movement along the curve.',
              ],
              answer: 'New rule $q_S\' = 4P + 40$; at Rs 10 supply rises from 40 kg to 80 kg; the old schedule needed Rs 20 to supply 80 kg; the harvest shifts the curve right.',
              figures: [
                {
                  caption: 'The good harvest shifts the tomato supply curve right by 40 kg: at the unchanged price of Rs 10, quantity supplied rises from 40 kg to 80 kg per day.',
                  svg: '<svg viewBox="0 0 420 310" width="100%" role="img" aria-label="Two tomato supply curves: the original S and a new curve shifted right by 40 kilograms; at Rs 10 quantity supplied rises from 40 to 80 kilograms"><defs><marker id="f4a" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto" markerUnits="userSpaceOnUse"><path d="M 0 0 L 8 3 L 0 6 Z" fill="#d97706"/></marker></defs><line x1="60" y1="260" x2="400" y2="260" stroke="#1e293b" stroke-width="1.5"/><polygon points="406,260 396,256 396,264" fill="#1e293b"/><line x1="60" y1="260" x2="60" y2="39" stroke="#1e293b" stroke-width="1.5"/><polygon points="60,29 56,39 64,39" fill="#1e293b"/><line x1="160" y1="260" x2="160" y2="265" stroke="#1e293b" stroke-width="1.2"/><line x1="260" y1="260" x2="260" y2="265" stroke="#1e293b" stroke-width="1.2"/><line x1="360" y1="260" x2="360" y2="265" stroke="#1e293b" stroke-width="1.2"/><text x="160" y="278" font-size="10.5" font-weight="700" fill="#7c3aed" text-anchor="middle">40</text><text x="260" y="278" font-size="10.5" font-weight="700" fill="#7c3aed" text-anchor="middle">80</text><text x="360" y="278" font-size="10.5" fill="#1e293b" text-anchor="middle">120</text><line x1="54" y1="217" x2="60" y2="217" stroke="#1e293b" stroke-width="1.2"/><line x1="54" y1="174" x2="60" y2="174" stroke="#1e293b" stroke-width="1.2"/><line x1="54" y1="131" x2="60" y2="131" stroke="#1e293b" stroke-width="1.2"/><line x1="54" y1="88" x2="60" y2="88" stroke="#1e293b" stroke-width="1.2"/><line x1="54" y1="45" x2="60" y2="45" stroke="#1e293b" stroke-width="1.2"/><text x="50" y="221" font-size="10.5" fill="#1e293b" text-anchor="end">5</text><text x="50" y="178" font-size="10.5" fill="#1e293b" text-anchor="end">10</text><text x="50" y="135" font-size="10.5" fill="#1e293b" text-anchor="end">15</text><text x="50" y="92" font-size="10.5" fill="#1e293b" text-anchor="end">20</text><text x="50" y="49" font-size="10.5" fill="#1e293b" text-anchor="end">25</text><text x="230" y="296" font-size="10.5" fill="#334155" text-anchor="middle">Quantity (kg per day)</text><text x="20" y="150" font-size="10.5" fill="#334155" text-anchor="middle" transform="rotate(-90 20 150)">Price (Rs per kg)</text><line x1="60" y1="174" x2="260" y2="174" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="160" y1="174" x2="160" y2="260" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="260" y1="174" x2="260" y2="260" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="60" y1="260" x2="310" y2="45" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round"/><line x1="160" y1="260" x2="360" y2="88" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round"/><circle cx="160" cy="174" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="260" cy="174" r="3.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><text x="316" y="50" font-size="12" font-weight="700" fill="#2563eb">S</text><text x="366" y="92" font-size="12" font-weight="700" fill="#7c3aed">S′</text><line x1="114" y1="217" x2="206" y2="217" stroke="#d97706" stroke-width="2.2" marker-end="url(#f4a)"/><text x="296" y="206" font-size="10.5" fill="#d97706">good harvest:</text><text x="296" y="222" font-size="10.5" fill="#d97706">+40 kg at every price</text></svg>',
                },
              ],
            },
            {
              q: 'A report claims: \'Rising tomato prices have increased the supply of tomatoes this season.\' As an economist, correct the sentence, explain what actually rose, and name one event that would genuinely increase supply.',
              solution: [
                'Check the cause in the claim: the good\'s own price rose.',
                'So the correct sentence is: \'Rising tomato prices have increased the quantity supplied\' — sellers moved up along an unchanged curve.',
                'Now, supply itself increases only when a non-price determinant changes: cheaper inputs, better technology, more sellers, a subsidy, or expectations of a lower future price.',
                'For example, a fall in the price of fertiliser would shift the supply curve right — that would be an increase in supply.',
                'Hence the report confuses a movement along the curve with a shift of the curve — the most examined distinction of this chapter.',
              ],
              answer: 'Correct: \'Rising prices have increased the quantity supplied\' — a movement along the curve; a genuine increase in supply needs, for example, cheaper fertiliser.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-the-clearing-price',
  number: '3.3',
  title: 'The Clearing Price',
  concepts: [
    'equilibrium price and quantity',
    'market clearing',
    'surplus (excess supply)',
    'shortage (excess demand)',
    'price adjustment',
    'shifts of demand and supply',
    'simultaneous shifts',
    'the invisible hand',
  ],
  objectives: [
    'Define equilibrium, surplus and shortage, and identify each on a demand and supply diagram.',
    'Solve numerically for the equilibrium price and quantity from linear demand and supply equations, and measure the surplus or shortage at any other price.',
    'Explain why a price above or below the equilibrium is pushed back towards it, and why the movement stops there.',
    'Predict the effect on equilibrium price and quantity of a rise or fall in demand or in supply, and say which variable is uncertain when both curves shift.',
    'Describe the rationing and signalling jobs that the equilibrium price does.',
  ],
  prerequisites: ['fecon-the-demand-law', 'fecon-the-supply-law'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 3.1 drew the demand curve, which shows how much buyers plan to buy at each price, and Lesson 3.2 drew the supply curve, which shows how much sellers plan to sell at each price. Each curve alone answers half a question. Neither tells us the price that will actually rule, because buyers and sellers do not set prices separately: they meet, and the price emerges from their meeting. This lesson puts the two curves on one diagram and finds that price, then uses the diagram to predict what happens when either curve moves.',
    },
    {
      kind: 'heading',
      text: 'Where The Two Curves Meet',
    },
    {
      kind: 'para',
      text: 'Draw the two curves on the same axes, with price vertical and quantity horizontal. Demand slopes downward and supply slopes upward, so the curves cross once. At the height of the crossing, the quantity buyers plan to buy, read off the demand curve, equals the quantity sellers plan to sell, read off the supply curve. At every other price the two plans disagree.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Market Equilibrium',
      text: 'A market is said to be in **equilibrium** at a price at which the quantity buyers plan to buy equals the quantity sellers plan to sell, so that both plans can be carried out and neither side has a reason to change. That price is the **equilibrium price** and the quantity bought and sold at it is the **equilibrium quantity**. Thus, at the equilibrium price $P^*$, quantity demanded equals quantity supplied.',
    },
    {
      kind: 'equation',
      latex: 'Q_d(P^*) = Q_s(P^*)',
      note: 'The equilibrium condition: at $P^*$ the quantity demanded, $Q_d$, equals the quantity supplied, $Q_s$.',
    },
    {
      kind: 'para',
      text: 'A market in equilibrium is said to **clear**. The word belongs to the market stall: at the end of a good day the stall has sold everything it brought and every buyer willing to pay the going price has been served. Hence the other name for the equilibrium price, the **market-clearing price**. Equilibrium does not mean that everyone approves of the price, that the price is fair, or that it will last. It is the resting point of the market given its two curves, and it moves whenever either curve moves.',
    },
    {
      kind: 'figure',
      caption: 'Demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$ cross at the equilibrium point, where the dashed guides read off $P^* = 60$ and $Q^* = 20$. At ₹80 sellers offer 30 units but buyers want only 10, so the amber band is a surplus of 20 units. At ₹40 buyers want 30 units but sellers offer only 10, so the red band is a shortage of 20 units. Each band is the horizontal gap between the curves at a price where the two plans disagree.',
      svg: '<svg viewBox="0 0 590 410" role="img" aria-label="Demand and supply cross with equilibrium at price 60 and quantity 20, a surplus of 20 units at price 80 and a shortage of 20 units at price 40" width="100%"><line x1="90" y1="350" x2="500" y2="350" stroke="#1e293b" stroke-width="1.5"/><polygon points="508,350 498,345.5 498,354.5" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="44" stroke="#1e293b" stroke-width="1.5"/><polygon points="90,36 85.5,46 94.5,46" fill="#1e293b"/><text x="290" y="392" text-anchor="middle" font-size="12.5" fill="#1e293b">Quantity (units per week)</text><text x="10" y="26" font-size="12.5" fill="#1e293b">Price (₹ per unit)</text><line x1="86" y1="230" x2="94" y2="230" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="234" text-anchor="end" font-size="12" fill="#1e293b">40</text><line x1="86" y1="170" x2="94" y2="170" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="174" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">P* = 60</text><line x1="86" y1="110" x2="94" y2="110" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="114" text-anchor="end" font-size="12" fill="#1e293b">80</text><line x1="190" y1="346" x2="190" y2="354" stroke="#1e293b" stroke-width="1.2"/><text x="190" y="368" text-anchor="middle" font-size="12" fill="#1e293b">10</text><line x1="290" y1="346" x2="290" y2="354" stroke="#1e293b" stroke-width="1.2"/><text x="290" y="368" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Q* = 20</text><line x1="390" y1="346" x2="390" y2="354" stroke="#1e293b" stroke-width="1.2"/><text x="390" y="368" text-anchor="middle" font-size="12" fill="#1e293b">30</text><line x1="90" y1="50" x2="490" y2="290" stroke="#334155" stroke-width="2.4"/><text x="498" y="294" font-size="12.5" font-weight="600" fill="#334155">Demand</text><line x1="90" y1="290" x2="490" y2="50" stroke="#7c3aed" stroke-width="2.4"/><text x="498" y="54" font-size="12.5" font-weight="600" fill="#7c3aed">Supply</text><line x1="90" y1="170" x2="290" y2="170" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="290" y1="170" x2="290" y2="350" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="290" cy="170" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><text x="290" y="142" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Equilibrium</text><line x1="90" y1="110" x2="190" y2="110" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="190" y1="110" x2="390" y2="110" stroke="#d97706" stroke-width="6" stroke-linecap="round"/><text x="290" y="100" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Surplus = 30 − 10 = 20 units</text><line x1="90" y1="230" x2="190" y2="230" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="190" y1="230" x2="390" y2="230" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><rect x="203" y="240" width="174" height="16" fill="#ffffff"/><text x="290" y="252" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626">Shortage = 30 − 10 = 20 units</text></svg>',
    },
    {
      kind: 'para',
      text: 'The figure shows the market used throughout this lesson, with price in rupees per unit and quantity in units per week; the numbers are assumed. Demand is $P = 100 - 2Q$ and supply is $P = 20 + 2Q$. The dashed guides from the crossing read off the equilibrium price, ₹60, and the equilibrium quantity, 20 units. At ₹60 both curves give 20 units, so the plans of buyers and sellers agree.',
    },
    {
      kind: 'heading',
      text: 'Surplus And Shortage',
    },
    {
      kind: 'para',
      text: 'Suppose the price were ₹80 instead. The demand curve says that buyers plan to buy 10 units; the supply curve says that sellers plan to sell 30. Sellers have brought twenty units more than buyers want, and those units go unsold. Now suppose the price were ₹40. Buyers plan to buy 30 units and sellers plan to sell only 10, so twenty units of buyers\' plans go unmet. Both situations have a name.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Surplus And Shortage',
      text: 'A **surplus**, or **excess supply**, is said to exist at a price if the quantity supplied exceeds the quantity demanded. A **shortage**, or **excess demand**, is said to exist if the quantity demanded exceeds the quantity supplied. Thus, a surplus is $Q_s(P) - Q_d(P)$ when $Q_s(P) > Q_d(P)$, and a shortage is $Q_d(P) - Q_s(P)$ when $Q_d(P) > Q_s(P)$.',
    },
    {
      kind: 'equation',
      latex: '\\text{Shortage} = Q_d - Q_s > 0 \\quad \\text{when } P < P^*, \\qquad \\text{Surplus} = Q_s - Q_d > 0 \\quad \\text{when } P > P^*',
      note: 'With a downward-sloping demand curve and an upward-sloping supply curve, a price below the equilibrium price creates a shortage and a price above it creates a surplus.',
    },
    {
      kind: 'para',
      text: 'In the figure the surplus is the horizontal gap between the curves at ₹80 and the shortage is the same kind of gap at ₹40. Both are differences in quantity at a given price. A vertical gap at a given quantity would instead be the difference between what a buyer is willing to pay and what a seller asks, an idea that returns in Chapter 5.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Shortage Is Not Scarcity',
      text: 'Scarcity, introduced in Chapter 1, means that people would like more of a good than is available at a zero price, and it is permanent. A shortage means that at the current price buyers want more than sellers offer, and it disappears when the price rises. Every good is scarce; only a good priced below its equilibrium is in shortage.',
    },
    {
      kind: 'derivation',
      title: 'Measuring The Surplus And The Shortage',
      statement: 'In the market with demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$, measure the surplus at a price of ₹80 and the shortage at a price of ₹40.',
      steps: [
        {
          label: 'Rewrite both curves as quantities',
          formula: 'Q_d = \\frac{100 - P}{2} = 50 - \\frac{P}{2}, \\qquad Q_s = \\frac{P - 20}{2} = \\frac{P}{2} - 10',
          explanation: 'Solve each curve for quantity, so that a price can be turned into a quantity demanded and a quantity supplied.',
        },
        {
          label: 'Evaluate both at the price 80',
          formula: 'Q_d = 50 - 40 = 10, \\qquad Q_s = 40 - 10 = 30',
          explanation: 'At ₹80 buyers plan to buy 10 units and sellers plan to sell 30.',
        },
        {
          label: 'Subtract to find the surplus',
          formula: '\\text{Surplus} = Q_s - Q_d = 30 - 10 = 20',
          explanation: 'Supply exceeds demand, so the excess is a surplus of 20 units.',
        },
        {
          label: 'Evaluate both at the price 40 and subtract',
          formula: 'Q_d = 50 - 20 = 30, \\quad Q_s = 20 - 10 = 10, \\quad \\text{Shortage} = 30 - 10 = 20',
          explanation: 'At ₹40 demand exceeds supply, so the excess is a shortage of 20 units.',
        },
      ],
      result: 'At ₹80 there is a surplus of 20 units; at ₹40 there is a shortage of 20 units.',
    },
    {
      kind: 'heading',
      text: 'The Push Back To Equilibrium',
    },
    {
      kind: 'para',
      text: 'A surplus or a shortage is not a resting state, because each creates a pressure on the price. Start with the surplus at ₹80. Sellers left holding unsold units can cut the price to attract buyers or cut back production, and both responses move the market towards equilibrium. A seller who charges a little less than ₹80 sells units that a neighbour at ₹80 cannot, so each seller has a reason to cut, and the market price falls. As it falls, buyers move down their demand curve and the quantity demanded rises from 10 towards 20, while sellers move down their supply curve and the quantity supplied falls from 30 towards 20. The surplus shrinks from both ends.',
    },
    {
      kind: 'para',
      text: 'The shortage at ₹40 produces the opposite pressure. Buyers who find the shelf empty can offer a little more than ₹40 to secure a unit or stop looking. A buyer who offers ₹41 is served ahead of a buyer who waits at ₹40, so each buyer has a reason to bid, and the market price rises. As it rises, the quantity demanded falls from 30 towards 20 and the quantity supplied rises from 10 towards 20, so again the gap narrows.',
    },
    {
      kind: 'para',
      text: 'Why does the movement stop at ₹60? Because the pressure comes from the gap between the curves, and the gap is zero at the crossing. Above ₹60 unsold stock still pressures sellers to cut. Below ₹60 unserved buyers still pressure the price upwards. At ₹60 every unit brought is sold and every buyer willing to pay ₹60 is served, so no seller has a reason to cut further and no buyer has a reason to bid more.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Gap Drives The Price',
      text: 'The size of the surplus or the shortage is the size of the pressure on the price. Far from equilibrium the gap is wide and the push is strong; near equilibrium the gap is narrow and the push is gentle. The adjustment slows down as it approaches the equilibrium and stops when it arrives.',
    },
    {
      kind: 'para',
      text: 'The story assumes that prices can move. In a market with many buyers and many sellers, none large enough to dictate terms, they usually can: a seller who does not cut the price when goods pile up loses sales to one who does. Where prices are fixed by law, the pressure remains but cannot act on the price, and it shows up as queues or unsold stock instead. Lesson 3.4 examines those cases.',
    },
    {
      kind: 'heading',
      text: 'Solving For Equilibrium',
    },
    {
      kind: 'para',
      text: 'The diagram shows where the equilibrium is and arithmetic finds it. The equilibrium condition says that quantity demanded equals quantity supplied, so write both curves in a form in which the same quantity lies on both, solve, and recover the price.',
    },
    {
      kind: 'derivation',
      title: 'Finding The Equilibrium Price And Quantity',
      statement: 'The demand curve of a market is $P = 100 - 2Q$ and the supply curve is $P = 20 + 2Q$, with price in rupees per unit and quantity in units per week. Find the equilibrium price $P^*$ and the equilibrium quantity $Q^*$.',
      steps: [
        {
          label: 'State the equilibrium condition',
          formula: 'Q_d = Q_s',
          explanation: 'At equilibrium the quantity buyers plan to buy equals the quantity sellers plan to sell, so the same $Q$ lies on both curves.',
        },
        {
          label: 'Set the two prices equal',
          formula: '100 - 2Q = 20 + 2Q',
          explanation: 'Both curves give price as a function of quantity. Where the two quantities are equal, the two curves must give the same price.',
        },
        {
          label: 'Collect the quantity terms',
          formula: '100 - 20 = 2Q + 2Q',
          explanation: 'Add $2Q$ to both sides and subtract 20 from both sides, so that the terms in $Q$ are on the right and the numbers on the left.',
        },
        {
          label: 'Simplify both sides',
          formula: '80 = 4Q',
          explanation: 'One hundred minus twenty is eighty, and two $Q$ plus two $Q$ is four $Q$.',
        },
        {
          label: 'Divide by 4',
          formula: 'Q^* = \\frac{80}{4} = 20',
          explanation: 'The equilibrium quantity is 20 units per week.',
        },
        {
          label: 'Substitute into the demand curve',
          formula: 'P^* = 100 - 2(20) = 100 - 40 = 60',
          explanation: 'Putting the equilibrium quantity into either curve gives the equilibrium price; the demand curve gives ₹60.',
        },
        {
          label: 'Check with the supply curve',
          formula: 'P = 20 + 2(20) = 20 + 40 = 60',
          explanation: 'The supply curve gives the same price, which confirms that the point lies on both curves.',
        },
      ],
      result: 'The market clears at $P^* = 60$ rupees per unit and $Q^* = 20$ units per week.',
    },
    {
      kind: 'para',
      text: 'The last step is worth making a habit. The two curves agree on the price only at the equilibrium, so if the two substitutions disagree, the error is in the algebra and not in the diagram.',
    },
    {
      kind: 'example',
      title: 'Find the equilibrium of the same market when its curves are given as $Q_d = 50 - \\frac{P}{2}$ and $Q_s = \\frac{P}{2} - 10$.',
      steps: [
        'These are the same two curves rearranged to give quantity as a function of price, so now set the quantities equal: $50 - \\frac{P}{2} = \\frac{P}{2} - 10$.',
        'Add $\\frac{P}{2}$ to both sides: $50 = P - 10$.',
        'Add 10 to both sides: $P^* = 60$.',
        'Now substitute into supply: $Q^* = \\frac{60}{2} - 10 = 30 - 10 = 20$.',
        'Check with demand: $50 - \\frac{60}{2} = 50 - 30 = 20$, which agrees.',
        'Hence the equilibrium is again $P^* = 60$ and $Q^* = 20$: set prices equal when the curves give price, and quantities equal when they give quantity.',
      ],
      answer: '$P^* = 60$ rupees per unit and $Q^* = 20$ units per week.',
    },
    {
      kind: 'formula',
      name: 'Equilibrium Condition',
      latex: 'Q_d(P^*) = Q_s(P^*)',
      note: 'Write both curves so that the two quantities, or the two prices, can be set equal, then solve.',
    },
    {
      kind: 'formula',
      name: 'Surplus And Shortage',
      latex: '\\text{Surplus} = Q_s - Q_d \\ (P > P^*), \\qquad \\text{Shortage} = Q_d - Q_s \\ (P < P^*)',
      note: 'Evaluate both curves at the stated price and subtract the smaller quantity from the larger; the name depends on which curve gives the larger quantity.',
    },
    {
      kind: 'heading',
      text: 'When One Curve Shifts',
    },
    {
      kind: 'para',
      text: 'Lesson 3.1 listed the events that shift the demand curve: income, the prices of substitutes and complements, tastes, the number of buyers, expectations. Lesson 3.2 listed the events that shift the supply curve: input prices, technology, the number of sellers, expectations. None of these moves the market along a curve; each moves a whole curve, and with it the crossing point. The recipe for predicting the effect has three steps.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Decide which curve shifts. An event that changes the plans of buyers shifts demand; one that changes the plans of sellers shifts supply. A change in the price of the good itself shifts neither.',
        'Decide the direction. Buyers planning to buy more at every price shift demand to the right; sellers planning to offer more at every price shift supply to the right.',
        'Compare the new crossing with the old. Move along the curve that did not shift to the new crossing and read off the new price and quantity.',
      ],
    },
    {
      kind: 'para',
      text: 'Take a rise in demand first. Suppose incomes rise and the good is a normal good, so buyers plan to buy more at every price. The demand curve shifts to the right, from $D_1$ to $D_2$ in the figure below. Supply has not moved, so the new crossing lies on the original supply curve, up and to the right of the old one. Both the equilibrium price and the equilibrium quantity rise.',
    },
    {
      kind: 'figure',
      caption: 'A rise in demand shifts the curve from $D_1$ to $D_2$, ₹20 higher at every quantity, while supply stays where it was; the straight amber arrow shows the shift. The crossing with the supply curve moves up and to the right, from ₹60 and 20 units to ₹70 and 25 units, and the curved arrow shows that movement along the supply curve. A rise in demand raises both the equilibrium price and the equilibrium quantity.',
      svg: '<svg viewBox="0 0 600 420" role="img" aria-label="A rise in demand from D1 to D2 moves the equilibrium along the supply curve from price 60 and 20 units to price 70 and 25 units" width="100%"><line x1="90" y1="350" x2="510" y2="350" stroke="#1e293b" stroke-width="1.5"/><polygon points="518,350 508,345.5 508,354.5" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="44" stroke="#1e293b" stroke-width="1.5"/><polygon points="90,36 85.5,46 94.5,46" fill="#1e293b"/><text x="300" y="392" text-anchor="middle" font-size="12.5" fill="#1e293b">Quantity (units per week)</text><text x="10" y="26" font-size="12.5" fill="#1e293b">Price (₹ per unit)</text><line x1="86" y1="200" x2="94" y2="200" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="204" text-anchor="end" font-size="12" fill="#1e293b">60</text><line x1="86" y1="175" x2="94" y2="175" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="179" text-anchor="end" font-size="12" fill="#1e293b">70</text><line x1="290" y1="346" x2="290" y2="354" stroke="#1e293b" stroke-width="1.2"/><text x="290" y="368" text-anchor="middle" font-size="12" fill="#1e293b">20</text><line x1="340" y1="346" x2="340" y2="354" stroke="#1e293b" stroke-width="1.2"/><text x="340" y="368" text-anchor="middle" font-size="12" fill="#1e293b">25</text><line x1="90" y1="300" x2="490" y2="100" stroke="#7c3aed" stroke-width="2.4"/><text x="498" y="104" font-size="12.5" font-weight="600" fill="#7c3aed">Supply</text><line x1="90" y1="100" x2="490" y2="300" stroke="#334155" stroke-width="2.4"/><text x="498" y="304" font-size="12.5" font-weight="600" fill="#334155">Demand D₁</text><line x1="90" y1="50" x2="490" y2="250" stroke="#334155" stroke-width="2.4"/><text x="498" y="254" font-size="12.5" font-weight="600" fill="#334155">Demand D₂</text><line x1="90" y1="200" x2="290" y2="200" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5 4"/><line x1="290" y1="200" x2="290" y2="350" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="5 4"/><circle cx="290" cy="200" r="5" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><line x1="90" y1="175" x2="340" y2="175" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="340" y1="175" x2="340" y2="350" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="340" cy="175" r="5.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><line x1="140" y1="119" x2="140" y2="86" stroke="#d97706" stroke-width="2"/><polygon points="140,76 135.5,86 144.5,86" fill="#d97706"/><path d="M 300 195 Q 316 171 328 181" fill="none" stroke="#d97706" stroke-width="1.8"/><polygon points="331.6,182.8 326.4,184.1 329.6,177.9" fill="#d97706"/><circle cx="385" cy="58" r="5" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><text x="396" y="62" font-size="12" fill="#1e293b">Old equilibrium: ₹60, 20 units</text><circle cx="385" cy="80" r="5.5" fill="#2563eb"/><text x="396" y="84" font-size="12" fill="#1e293b">New equilibrium: ₹70, 25 units</text></svg>',
    },
    {
      kind: 'para',
      text: 'In the figure the new demand curve is $P = 120 - 2Q$, so buyers are willing to pay ₹20 more than before at every quantity, while supply is unchanged at $P = 20 + 2Q$. The higher price is the market\'s way of telling sellers that the good has become more valuable to buyers, and the larger quantity is their response.',
    },
    {
      kind: 'example',
      title: 'Demand rises from $P = 100 - 2Q$ to $P = 120 - 2Q$ while supply stays at $P = 20 + 2Q$. Find the new equilibrium.',
      steps: [
        'Supply is unchanged, so set the new demand price equal to the supply price: $120 - 2Q = 20 + 2Q$.',
        'Collect the terms: $120 - 20 = 2Q + 2Q$, so $100 = 4Q$.',
        'Divide by 4: $Q^* = 25$ units per week.',
        'Substitute into supply: $P^* = 20 + 2(25) = 20 + 50 = 70$.',
        'Check with demand: $120 - 2(25) = 120 - 50 = 70$, which agrees.',
        'Hence the equilibrium price rises from ₹60 to ₹70 and the equilibrium quantity rises from 20 to 25 units.',
      ],
      answer: 'New equilibrium $P^* = 70$ rupees per unit and $Q^* = 25$ units per week; both have risen.',
    },
    {
      kind: 'para',
      text: 'The other three single shifts follow the same recipe. A fall in demand shifts the demand curve to the left, and the crossing moves down and to the left along the supply curve, so price and quantity both fall. A rise in supply, perhaps from a better technology, shifts the supply curve to the right, and the crossing moves down and to the right along the demand curve, so the quantity rises and the price falls. A fall in supply, perhaps from a rise in the price of an input, shifts the supply curve to the left, and the crossing moves up and to the left along the demand curve, so the quantity falls and the price rises.',
    },
    {
      kind: 'table',
      caption: 'The four single shifts and their predicted effects on the equilibrium price and quantity',
      head: ['Shift', 'Cause, For Example', 'Equilibrium Price', 'Equilibrium Quantity'],
      rows: [
        ['Demand rises (shifts right)', 'A rise in the income of buyers of a normal good', 'Rises', 'Rises'],
        ['Demand falls (shifts left)', 'A fall in the price of a substitute good', 'Falls', 'Falls'],
        ['Supply rises (shifts right)', 'An improvement in technology', 'Falls', 'Rises'],
        ['Supply falls (shifts left)', 'A rise in the price of an input', 'Rises', 'Falls'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Learn The Table, Then Draw The Curve',
      text: 'The table is the most examined result of this chapter. Learn it as two rules rather than four rows: a shift of demand moves price and quantity in the same direction, and a shift of supply moves them in opposite directions. In an exam-style question, name the curve that shifts, name the direction, state the two effects, and sketch the shift so that the new crossing is visible.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Change In Price Shifts Neither Curve',
      text: 'A rise in the price of the good itself does not shift the demand curve or the supply curve. It moves buyers along their demand curve and sellers along their supply curve. If a question says that the price has risen and asks what happens to demand, the correct answer is that the quantity demanded falls; demand, the whole curve, is unchanged unless some other event has moved it.',
    },
    {
      kind: 'heading',
      text: 'When Both Curves Shift',
    },
    {
      kind: 'para',
      text: 'Events rarely arrive one at a time. Incomes may rise in the same season that a new technology lowers the cost of production, so the demand curve and the supply curve both shift. The three-step recipe still works, but it has to be applied twice, once for each curve, and the two effects have to be combined.',
    },
    {
      kind: 'para',
      text: 'Combining them is a matter of counting directions. If the two shifts push the price in the same direction, the price effect is certain and the quantity effect is not, because one shift raises the quantity and the other lowers it. If the two shifts push the price in opposite directions, the quantity effect is certain, because both shifts move the quantity the same way, and the price effect depends on which shift is larger. At least one of price and quantity always moves in a predictable direction.',
    },
    {
      kind: 'table',
      caption: 'Simultaneous shifts: which effect is certain',
      head: ['Demand', 'Supply', 'Equilibrium Price', 'Equilibrium Quantity'],
      rows: [
        ['Rises', 'Rises', 'Uncertain: rises if the demand shift is larger, falls if the supply shift is larger', 'Rises'],
        ['Falls', 'Falls', 'Uncertain', 'Falls'],
        ['Rises', 'Falls', 'Rises', 'Uncertain'],
        ['Falls', 'Rises', 'Falls', 'Uncertain'],
      ],
    },
    {
      kind: 'example',
      title: 'In the market with demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$, demand rises by ₹8 at every quantity and supply rises by ₹12 at every quantity. Find the new equilibrium and say what was certain in advance.',
      steps: [
        'A rise in demand of ₹8 at every quantity gives the new demand curve $P = 108 - 2Q$.',
        'A rise in supply of ₹12 at every quantity means that sellers accept ₹12 less at every quantity, so the new supply curve is $P = 8 + 2Q$.',
        'Set the prices equal: $108 - 2Q = 8 + 2Q$.',
        'Collect the terms: $108 - 8 = 2Q + 2Q$, so $100 = 4Q$ and $Q^* = 25$.',
        'Substitute into demand: $P^* = 108 - 2(25) = 108 - 50 = 58$.',
        'Check with supply: $8 + 2(25) = 8 + 50 = 58$, which agrees.',
        'Compare with the old equilibrium of ₹60 and 20 units: the quantity has risen from 20 to 25 and the price has fallen from ₹60 to ₹58.',
        'Hence the quantity was certain to rise because both curves shifted right, and the price fell only because the supply shift was the larger.',
      ],
      answer: 'New equilibrium $P^* = 58$ rupees per unit and $Q^* = 25$ units; quantity certainly rises, and the price fell because supply rose by more than demand.',
    },
    {
      kind: 'para',
      text: 'Change the sizes of the shifts and the price changes direction while the quantity does not. Had demand risen by ₹12 and supply by ₹8, the new curves would be $P = 112 - 2Q$ and $P = 12 + 2Q$, and the equilibrium would be ₹62 and 25 units: the same quantity and a higher price. Had both risen by ₹20, the curves would be $P = 120 - 2Q$ and $P = 2Q$, and the equilibrium would be ₹60 and 30 units: a larger quantity and an unchanged price. The quantity rose in every case because both shifts raise it; the price rose, fell or stayed the same according to the relative size of the two shifts.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Say What Is Certain Before You Calculate',
      text: 'When both curves shift, a diagram alone cannot show whether the price rises or falls, because the answer depends on the size of the two shifts. State first which variable is certain and which is not; then, if numbers are given, calculate the new equilibrium to settle the uncertain one. An answer that says the price rises when both demand and supply rise has assumed, without saying so, that the demand shift was the larger.',
    },
    {
      kind: 'heading',
      text: 'The Invisible Hand, Drawn',
    },
    {
      kind: 'para',
      text: 'Chapter 1 introduced Adam Smith\'s phrase, the invisible hand: the idea that buyers and sellers, each pursuing a private purpose, are led to an outcome that works for the market as a whole. The equilibrium diagram is where that idea becomes visible. The price does two jobs at once, and it does both without anyone commanding it.',
    },
    {
      kind: 'para',
      text: 'The first job is rationing. The good is scarce: at the equilibrium price the quantity available is the equilibrium quantity and no more, and the price decides who gets it. Buyers who value a unit at ₹60 or more buy; buyers who value it at less than ₹60 do not. Each buyer compares the price with their own willingness to pay and decides for themselves, and the price rations the good to the buyers who value it most highly.',
    },
    {
      kind: 'para',
      text: 'The second job is signalling. A price is a message about scarcity. When demand rises, the higher price tells sellers that buyers want the good more urgently, and sellers respond by offering more, moving up their supply curve. When a harvest fails, the higher price tells buyers to economise and tells sellers in other places to bring their goods to this market. No survey of buyers and no circular to sellers is needed; the price carries the information.',
    },
    {
      kind: 'para',
      text: 'Put the two jobs together and the equilibrium is a coordinated outcome. Suppose a festival raises the demand for a good in a town. At the old price there is a shortage, and the price rises. The rise rations the available units to the buyers who want them most, and it signals producers to bring more. The quantity rises until, at the new equilibrium, the quantity sellers supply at the new price equals the quantity buyers buy at it. The market has solved a problem of allocation that a planner would need a great deal of information to solve.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Two Blades Of A Pair Of Scissors',
      text: 'The demand and supply cross was drawn by Alfred Marshall in his Principles of Economics, first published in 1890. Marshall insisted that neither curve alone explains a price. Asking whether demand or supply governs value, he argued, is like asking which blade of a pair of scissors does the cutting. The equilibrium of this lesson is his point in a picture: the price is set where the two blades meet.',
    },
    {
      kind: 'para',
      text: 'The invisible hand works through the equilibrium price, and only as well as the price works. If prices cannot move, the hand can neither ration nor signal; if one seller controls the market, the price no longer balances two independent plans. Later chapters study those cases against this benchmark. Lesson 3.4 begins by asking what happens when the government sets a price by law, or adds a tax or a subsidy.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Equilibrium price', def: 'The price at which the quantity buyers plan to buy equals the quantity sellers plan to sell, so that the market clears; also called the market-clearing price.' },
        { term: 'Equilibrium quantity', def: 'The quantity bought and sold at the equilibrium price; the quantity at which the demand and supply curves cross.' },
        { term: 'Market clearing', def: 'The state of a market in equilibrium, in which every unit offered at the going price is bought and every buyer willing to pay that price is served.' },
        { term: 'Surplus', def: 'The amount by which the quantity supplied exceeds the quantity demanded at a given price; also called excess supply. It arises when the price is above the equilibrium price.' },
        { term: 'Shortage', def: 'The amount by which the quantity demanded exceeds the quantity supplied at a given price; also called excess demand. It arises when the price is below the equilibrium price.' },
        { term: 'Price adjustment', def: 'The process by which a surplus pushes the price down and a shortage pushes the price up until the market reaches its equilibrium.' },
        { term: 'Single shift', def: 'A change in one curve only, which moves the equilibrium along the curve that did not shift and changes both price and quantity in a predictable direction.' },
        { term: 'Simultaneous shift', def: 'A shift of the demand curve and of the supply curve at the same time, so that either price or quantity moves with certainty and the other depends on the relative size of the two shifts.' },
        { term: 'Invisible hand', def: 'Adam Smith\'s name for the way in which buyers and sellers pursuing their own plans are led by market prices to an outcome that coordinates the market.' },
        { term: 'Rationing function of price', def: 'The job of the equilibrium price in deciding who receives a scarce good: those willing to pay at least the price buy, and the others do not.' },
        { term: 'Signalling function of price', def: 'The job of a change in the equilibrium price in carrying information about scarcity between buyers and sellers, so that the quantity offered adjusts without a coordinator.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'At the equilibrium price of a market, which statement is true?',
          options: ['Sellers earn the largest possible profit.', 'The quantity demanded equals the quantity supplied.', 'Every buyer who wants the good can afford it.', 'The price equals every seller\'s cost.'],
          answer: 1,
          explain: 'Equilibrium is defined by the equality of the quantity buyers plan to buy and the quantity sellers plan to sell. Profit is studied later, some buyers go without at the equilibrium price, and the equilibrium price is set by the crossing of the curves, not by any seller\'s cost.',
        },
        {
          q: 'In a market with demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$, the price is fixed at ₹80. What is the result?',
          options: ['A shortage of 20 units', 'A surplus of 20 units', 'A shortage of 10 units', 'A surplus of 10 units'],
          answer: 1,
          explain: 'At ₹80 the quantity demanded is $(100 - 80) \\div 2 = 10$ and the quantity supplied is $(80 - 20) \\div 2 = 30$, a surplus of 20 units. A shortage needs a price below ₹60, and the gap is 20 units, not 10.',
        },
        {
          q: 'Incomes rise and the good is a normal good; nothing else changes. What happens in the market?',
          options: ['Price falls and quantity rises.', 'Price rises and quantity falls.', 'Price and quantity both rise.', 'Price and quantity both fall.'],
          answer: 2,
          explain: 'Higher incomes shift demand to the right. With supply unchanged, the new crossing lies up and to the right along the supply curve, so price and quantity both rise. The first two options describe shifts of supply and the fourth a fall in demand.',
        },
        {
          q: 'Demand rises and supply falls at the same time. What can be said with certainty?',
          options: ['Price rises; the effect on quantity is uncertain.', 'Quantity rises; the effect on price is uncertain.', 'Both price and quantity rise.', 'Both price and quantity fall.'],
          answer: 0,
          explain: 'A rise in demand raises both price and quantity; a fall in supply raises price and lowers quantity. Both shifts raise price, so that is certain, while they pull quantity in opposite directions, so the quantity change depends on which shift is larger.',
        },
        {
          q: 'Why does the price stop falling once a market has reached equilibrium from above?',
          options: ['Sellers agree among themselves to stop cutting.', 'The surplus has fallen to zero, so no unsold stock remains to pressure sellers.', 'Buyers can no longer afford the good.', 'The government fixes the price at that level.'],
          answer: 1,
          explain: 'The pressure to cut prices comes from unsold stock. As the price falls the quantity demanded rises and the quantity supplied falls, and at the equilibrium price the surplus is zero, so the pressure disappears. No agreement, loss of affordability or government action is involved.',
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
              q: 'The demand curve of a market is $P = 60 - 2Q$ and the supply curve is $P = 20 + 2Q$. Find the equilibrium price and quantity.',
              solution: [
                'At equilibrium the two curves give the same price, so set $60 - 2Q = 20 + 2Q$.',
                'Now collect the terms: $60 - 20 = 2Q + 2Q$, so $40 = 4Q$.',
                'So $Q^* = 40 \\div 4 = 10$ units.',
                'Substitute into demand: $P^* = 60 - 2(10) = 60 - 20 = 40$.',
                'Check with supply: $20 + 2(10) = 40$, which agrees.',
                'Hence the market clears at ₹40 and 10 units.',
              ],
              answer: '$P^* = 40$ rupees per unit and $Q^* = 10$ units.',
            },
            {
              q: 'In the same market, find the surplus or the shortage at a price of ₹50 and at a price of ₹30.',
              solution: [
                'Rewrite demand as $Q_d = (60 - P) \\div 2$ and supply as $Q_s = (P - 20) \\div 2$.',
                'Take the price ₹50: $Q_d = (60 - 50) \\div 2 = 5$ and $Q_s = (50 - 20) \\div 2 = 15$.',
                'So at ₹50 there is a surplus of $15 - 5 = 10$ units.',
                'Take the price ₹30: $Q_d = (60 - 30) \\div 2 = 15$ and $Q_s = (30 - 20) \\div 2 = 5$.',
                'So at ₹30 there is a shortage of $15 - 5 = 10$ units.',
                'Hence ₹50 leaves a surplus of 10 units and ₹30 a shortage of 10 units.',
              ],
              answer: 'At ₹50 a surplus of 10 units; at ₹30 a shortage of 10 units.',
            },
            {
              q: 'Demand now rises to $P = 80 - 2Q$ while supply stays at $P = 20 + 2Q$. Find the new equilibrium and compare it with the old one.',
              solution: [
                'The old equilibrium, from the first question, is ₹40 and 10 units.',
                'Set the new demand price equal to the supply price: $80 - 2Q = 20 + 2Q$.',
                'Now collect the terms: $80 - 20 = 2Q + 2Q$, so $60 = 4Q$.',
                'So $Q^* = 60 \\div 4 = 15$ units.',
                'Substitute into supply: $P^* = 20 + 2(15) = 50$.',
                'Hence the price rises from ₹40 to ₹50 and the quantity from 10 to 15 units, as a rise in demand predicts.',
              ],
              answer: 'New equilibrium $P^* = 50$ rupees per unit and $Q^* = 15$ units; both have risen.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The demand curve of a market is $P = 120 - 3Q$ and the supply curve is $P = 30 + 3Q$. Find the equilibrium, then the surplus or the shortage at a price of ₹90.',
              solution: [
                'Set the prices equal: $120 - 3Q = 30 + 3Q$.',
                'Now collect the terms: $120 - 30 = 3Q + 3Q$, so $90 = 6Q$.',
                'So $Q^* = 90 \\div 6 = 15$ units.',
                'Substitute into demand: $P^* = 120 - 3(15) = 75$.',
                'Check with supply: $30 + 3(15) = 75$, which agrees.',
                'Now take the price ₹90: $Q_d = (120 - 90) \\div 3 = 10$ and $Q_s = (90 - 30) \\div 3 = 20$.',
                'So the surplus is $20 - 10 = 10$ units.',
                'Hence the market clears at ₹75 and 15 units, and ₹90 leaves a surplus of 10 units.',
              ],
              answer: 'Equilibrium $P^* = 75$ and $Q^* = 15$ units; at ₹90 a surplus of 10 units.',
            },
            {
              q: 'In the market of the previous question, demand rises to $P = 150 - 3Q$ and supply rises to $P = 18 + 3Q$. Find the new equilibrium and state which change was certain in advance.',
              solution: [
                'Both curves shift to the right, so the quantity is certain to rise and the price depends on the relative size of the shifts.',
                'Set the new prices equal: $150 - 3Q = 18 + 3Q$.',
                'Now collect the terms: $150 - 18 = 3Q + 3Q$, so $132 = 6Q$.',
                'So $Q^* = 132 \\div 6 = 22$ units, up from 15.',
                'Substitute into demand: $P^* = 150 - 3(22) = 150 - 66 = 84$.',
                'Check with supply: $18 + 3(22) = 84$, which agrees.',
                'Hence the new equilibrium is ₹84 and 22 units: the quantity rose as predicted, and the price rose from ₹75 because demand shifted more than supply.',
              ],
              answer: 'New equilibrium $P^* = 84$ and $Q^* = 22$ units; the rise in quantity was certain, and the price rose because demand shifted more.',
            },
            {
              q: 'In the same market, with the original curves $P = 120 - 3Q$ and $P = 30 + 3Q$, demand rises to $P = 150 - 3Q$ while supply falls to $P = 48 + 3Q$. Find the new equilibrium. A student says the quantity must fall because supply fell. Explain the error.',
              solution: [
                'A rise in demand raises both price and quantity; a fall in supply raises price and lowers quantity, so the price rise is certain and the quantity change is not.',
                'Set the new prices equal: $150 - 3Q = 48 + 3Q$.',
                'Now collect the terms: $150 - 48 = 3Q + 3Q$, so $102 = 6Q$.',
                'So $Q^* = 102 \\div 6 = 17$ units, up from 15.',
                'Substitute into demand: $P^* = 150 - 3(17) = 150 - 51 = 99$.',
                'Check with supply: $48 + 3(17) = 99$, which agrees.',
                'Hence the new equilibrium is ₹99 and 17 units: the price rose as certain, and the quantity rose because the demand shift outweighed the supply shift, so the student confused a certain price effect with an uncertain quantity effect.',
              ],
              answer: 'New equilibrium $P^* = 99$ and $Q^* = 17$ units; the quantity rose because the rise in demand outweighed the fall in supply.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-supply-demand-and-government-policies',
  number: '3.4',
  title: 'Supply, Demand and Government Policies',
  concepts: [
    'price ceiling',
    'price floor',
    'binding and non-binding controls',
    'shortage and surplus under controls',
    'per-unit tax',
    'tax wedge',
    'statutory versus economic incidence',
    'subsidy',
  ],
  objectives: [
    'Define a price ceiling and a price floor, and say when each one binds and when it does nothing.',
    'Compute the shortage a binding ceiling creates and the surplus a binding floor creates from linear demand and supply equations.',
    'Show on a diagram and with arithmetic how a per-unit tax on sellers or on buyers creates a wedge between the price buyers pay and the price sellers keep.',
    'State and apply the incidence rule: the side of the market that responds less bears more of the tax.',
    'Show that a subsidy is the mirror image of a tax, and compute the budget cost of one.',
  ],
  prerequisites: ['fecon-the-clearing-price'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 3.3 found the price a free market settles at: the one where the quantity buyers plan to buy equals the quantity sellers plan to sell. Governments often step in, not because the arithmetic is wrong, but because they dislike where it lands. A city may judge the clearing rent too high for tenants to bear; a parliament may judge the clearing wage too low for workers to live on; a finance ministry may want revenue. This lesson applies the demand-and-supply apparatus of the chapter to these policies. The market stays the one from Lesson 3.3 throughout: demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$, clearing at a price of ₹60 and a quantity of 20 units a week.',
    },
    {
      kind: 'heading',
      text: 'The Government At The Market',
    },
    {
      kind: 'para',
      text: 'Government policy towards a market usually takes one of four shapes. A **price ceiling** sets a legal maximum. A **price floor** sets a legal minimum. A **per-unit tax** takes a fixed amount from each unit traded. A **subsidy** pays a fixed amount for each unit traded. The first two forbid certain prices; the second two change them. All four are analysed the same way: ask what each does to the demand curve, the supply curve, or neither, then read the new equilibrium off the diagram.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Price ceiling',
          def: 'A legal maximum on the price at which a good may be sold. Sellers may charge at or below the ceiling, never above it.',
        },
        {
          term: 'Price floor',
          def: 'A legal minimum on the price at which a good may be sold. Sellers may charge at or above the floor, never below it.',
        },
        {
          term: 'Binding price control',
          def: 'A ceiling set below the equilibrium price, or a floor set above it — a control that actually stops the market from clearing at its own price.',
        },
        {
          term: 'Non-binding price control',
          def: 'A ceiling set above the equilibrium price, or a floor set below it. The market clears at its own price, which already satisfies the law, so the control changes nothing.',
        },
        {
          term: 'Rent control',
          def: 'A price ceiling on residential rents, used in many cities to keep housing affordable for sitting tenants.',
        },
        {
          term: 'Minimum support price',
          def: 'A price floor the government guarantees to farmers for certain crops, committing to buy at that price when the market will not.',
        },
        {
          term: 'Per-unit tax',
          def: 'A tax of a fixed rupee amount on every unit of the good sold, whether written on the seller or on the buyer.',
        },
        {
          term: 'Statutory incidence',
          def: 'The side of the market on which a tax is legally levied — who is required to hand the money to the government.',
        },
        {
          term: 'Economic incidence',
          def: 'The side of the market that actually bears a tax, measured as the change in the price it pays or receives — independent of the statutory incidence.',
        },
        {
          term: 'Tax wedge',
          def: 'The gap between the price buyers pay and the price sellers keep after a per-unit tax, equal to the tax per unit.',
        },
        {
          term: 'Subsidy',
          def: 'A payment of a fixed rupee amount for every unit of the good traded, which pulls the price buyers pay and the price sellers receive apart in the opposite direction to a tax.',
        },
        {
          term: 'Black market',
          def: 'Illegal trading at prices a control forbids, which appears when a binding ceiling leaves buyers willing to pay more than the law allows.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Price Ceilings — The Legal Maximum',
    },
    {
      kind: 'para',
      text: 'A price ceiling is a promise to buyers that the price will not rise above a chosen level. Its effect depends entirely on where the level sits relative to the equilibrium. A ceiling of ₹80 in this market forbids nothing that the market wanted to do, because the market was already going to clear at ₹60; such a ceiling is **non-binding**. A ceiling of ₹40 is different: it forbids the very price at which the market would have cleared. The law cannot repeal the curves; it can only stop the price from doing its job.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'A Binding Ceiling Creates A Shortage',
      text: 'A price ceiling set below the equilibrium price is said to be **binding**. Thus, at a binding ceiling price $P_c$, the quantity demanded exceeds the quantity supplied, and the difference is the shortage the control creates. The market no longer clears.',
    },
    {
      kind: 'example',
      title: 'A price ceiling of ₹40 a unit is imposed on this market. Find the shortage it creates and the quantity actually traded.',
      steps: [
        'Recall the equilibrium without any policy: demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$ give a price of ₹60 and a quantity of 20 units a week.',
        'Now, take the ceiling price ₹40 and read the demand side: $Q_d = (100 - 40) \\div 2 = 30$ units.',
        'Then read the supply side at the same price: $Q_s = (40 - 20) \\div 2 = 10$ units.',
        'So the shortage is $30 - 10 = 20$ units a week, and only the sellers\' 10 units change hands.',
        'Hence the ceiling cuts the price by ₹20, shrinks the quantity from 20 units to 10, and leaves 20 units of unmet demand standing.',
      ],
      answer: 'A shortage of 20 units a week; 10 units are actually traded.',
    },
    {
      kind: 'figure',
      caption: 'The market of Lesson 3.3 with a price ceiling of ₹40 drawn as the red dashed line. The ceiling sits below the equilibrium at ₹60, so it binds. At ₹40 sellers offer only 10 units while buyers want 30: the red band is the shortage of 20 units, and the dashed guides mark the two quantities. The market\'s own crossing at ₹60 and 20 units sits above, unreached.',
      svg: '<svg viewBox="0 0 590 410" role="img" aria-label="Demand and supply cross at price 60 and quantity 20; a price ceiling at 40 creates a shortage of 20 units" width="100%"><line x1="90" y1="350" x2="500" y2="350" stroke="#1e293b" stroke-width="1.5"/><polygon points="508,350 498,345.5 498,354.5" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="44" stroke="#1e293b" stroke-width="1.5"/><polygon points="90,36 85.5,46 94.5,46" fill="#1e293b"/><text x="290" y="392" text-anchor="middle" font-size="12.5" fill="#1e293b">Quantity (units per week)</text><text x="10" y="26" font-size="12.5" fill="#1e293b">Price (₹ per unit)</text><line x1="86" y1="110" x2="94" y2="110" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="114" text-anchor="end" font-size="12" fill="#1e293b">80</text><line x1="86" y1="170" x2="94" y2="170" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="174" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">60</text><line x1="86" y1="230" x2="94" y2="230" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="234" text-anchor="end" font-size="12" font-weight="600" fill="#dc2626">40</text><line x1="90" y1="50" x2="490" y2="290" stroke="#334155" stroke-width="2.4"/><text x="498" y="294" font-size="12.5" font-weight="600" fill="#334155">Demand</text><line x1="90" y1="290" x2="490" y2="50" stroke="#7c3aed" stroke-width="2.4"/><text x="498" y="54" font-size="12.5" font-weight="600" fill="#7c3aed">Supply</text><line x1="90" y1="170" x2="290" y2="170" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 4" stroke-opacity="0.45"/><line x1="290" y1="170" x2="290" y2="350" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 4" stroke-opacity="0.45"/><circle cx="290" cy="170" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><text x="290" y="148" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Equilibrium ₹60</text><line x1="90" y1="230" x2="500" y2="230" stroke="#dc2626" stroke-width="2" stroke-dasharray="7 5"/><text x="494" y="222" text-anchor="end" font-size="12.5" font-weight="600" fill="#dc2626">Price ceiling ₹40</text><line x1="190" y1="230" x2="390" y2="230" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/><line x1="190" y1="230" x2="190" y2="350" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="390" y1="230" x2="390" y2="350" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/><text x="190" y="368" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">10</text><text x="390" y="368" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">30</text><text x="290" y="368" text-anchor="middle" font-size="12" fill="#1e293b" opacity="0.55">20</text><rect x="185" y="242" width="210" height="17" fill="#ffffff"/><text x="290" y="255" text-anchor="middle" font-size="12" font-weight="600" fill="#dc2626">Shortage = 30 − 10 = 20 units</text></svg>',
    },
    {
      kind: 'para',
      text: 'The figure shows the whole story: the ceiling line passes below the crossing, and at its height the horizontal gap between the curves — 20 units wide — is the shortage. What happens next is not in the diagram but follows from it. The good must be **rationed** by something other than price: a queue, a waiting list, a first-come-first-served rule, or a seller\'s choice among customers. Sellers who cannot raise prices may let quality fall instead — smaller portions, slower service, older stock. And because buyers would gladly pay more than the law allows, a **black market** can appear at prices above the ceiling. None of this is a failure of the analysis; it is what the curves predict when the price is held below the crossing.',
    },
    {
      kind: 'para',
      text: 'Two Indian ceilings are worth naming. Rent control in many cities caps what landlords may charge sitting tenants, and the standard objection to it is exactly the diagram\'s: at the capped rent, the quantity of rental housing supplied falls short of the quantity demanded, and rationing by queue and connections replaces rationing by price. Caps on the prices of essential medicines work through the same geometry, with a judgement attached: the cap widens access to those who obtain the medicine at the capped price, at the cost of some supply going missing. Whether that trade is worth making is a normative question of the kind Lesson 1.4 taught; the positive part — the shortage the ceiling creates — is what this diagram shows.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Control Does Not Move The Curves',
      text: 'A ceiling fixes a price; it does not create a single extra unit of the good. The curves, which summarise buyers\' willingness to pay and sellers\' costs, are untouched — only the price is pinned, and the market is forced to live with the gap between the curves at that price. Policies that want to change the shortage must change a curve: shift supply right, or shift demand left.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Rent Control\'s Long Shadow',
      text: 'Rent ceilings spread widely during and after the two world wars, when housing was scarce and public patience for high rents was shorter still. Many cities never fully lifted them. Economists across the political spectrum have long used rent control as the textbook case of a policy whose stated goal — affordable housing — and its diagrammed effect — a shortage of housing — point in opposite directions, which is why it remains a favourite examination example.',
    },
    {
      kind: 'heading',
      text: 'Price Floors — The Legal Minimum',
    },
    {
      kind: 'para',
      text: 'A price floor is the mirror policy: a legal minimum below which the price may not fall. A floor of ₹40 in this market would bind nothing, because the market clears at ₹60, above it; a floor set below the equilibrium is **non-binding**. A floor of ₹80 forbids the market\'s own answer. Sellers who would have been glad to sell at ₹60 are now unable to offer the good for less than ₹80, and the buyers withdraw.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'A Binding Floor Creates A Surplus',
      text: 'A price floor set above the equilibrium price is said to be **binding**. Thus, at a binding floor price $P_f$, the quantity supplied exceeds the quantity demanded, and the difference is the surplus the control creates.',
    },
    {
      kind: 'example',
      title: 'A price floor of ₹80 a unit is imposed on this market. Find the surplus it creates and the quantity actually traded.',
      steps: [
        'Take the floor price ₹80 and read the supply side: $Q_s = (80 - 20) \\div 2 = 30$ units.',
        'Then read the demand side at the same price: $Q_d = (100 - 80) \\div 2 = 10$ units.',
        'So the surplus is $30 - 10 = 20$ units a week, and only the buyers\' 10 units change hands.',
        'Hence the floor lifts the price by ₹20, shrinks the quantity from 20 units to 10, and leaves 20 units of unsold output standing.',
      ],
      answer: 'A surplus of 20 units a week; 10 units are actually traded.',
    },
    {
      kind: 'figure',
      caption: 'The same market with a price floor of ₹80 drawn as the red dashed line, sitting above the equilibrium at ₹60. At ₹80 sellers offer 30 units while buyers take only 10: the amber band is the surplus of 20 units between the dashed guides. The floor raises the price for the 10 units that sell and leaves the rest unsold.',
      svg: '<svg viewBox="0 0 590 410" role="img" aria-label="Demand and supply cross at price 60 and quantity 20; a price floor at 80 creates a surplus of 20 units" width="100%"><line x1="90" y1="350" x2="500" y2="350" stroke="#1e293b" stroke-width="1.5"/><polygon points="508,350 498,345.5 498,354.5" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="44" stroke="#1e293b" stroke-width="1.5"/><polygon points="90,36 85.5,46 94.5,46" fill="#1e293b"/><text x="290" y="392" text-anchor="middle" font-size="12.5" fill="#1e293b">Quantity (units per week)</text><text x="10" y="26" font-size="12.5" fill="#1e293b">Price (₹ per unit)</text><line x1="86" y1="110" x2="94" y2="110" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="114" text-anchor="end" font-size="12" font-weight="600" fill="#dc2626">80</text><line x1="86" y1="170" x2="94" y2="170" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="174" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">60</text><line x1="86" y1="230" x2="94" y2="230" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="234" text-anchor="end" font-size="12" fill="#1e293b">40</text><line x1="90" y1="50" x2="490" y2="290" stroke="#334155" stroke-width="2.4"/><text x="498" y="294" font-size="12.5" font-weight="600" fill="#334155">Demand</text><line x1="90" y1="290" x2="490" y2="50" stroke="#7c3aed" stroke-width="2.4"/><text x="498" y="54" font-size="12.5" font-weight="600" fill="#7c3aed">Supply</text><line x1="90" y1="170" x2="290" y2="170" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 4" stroke-opacity="0.45"/><line x1="290" y1="170" x2="290" y2="350" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 4" stroke-opacity="0.45"/><circle cx="290" cy="170" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><text x="290" y="192" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Equilibrium ₹60</text><line x1="90" y1="110" x2="500" y2="110" stroke="#dc2626" stroke-width="2" stroke-dasharray="7 5"/><text x="494" y="128" text-anchor="end" font-size="12.5" font-weight="600" fill="#dc2626">Price floor ₹80</text><line x1="190" y1="110" x2="390" y2="110" stroke="#d97706" stroke-width="6" stroke-linecap="round"/><line x1="190" y1="110" x2="190" y2="350" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="390" y1="110" x2="390" y2="350" stroke="#d97706" stroke-width="1.2" stroke-dasharray="4 3"/><text x="190" y="368" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">10</text><text x="390" y="368" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">30</text><text x="290" y="368" text-anchor="middle" font-size="12" fill="#1e293b" opacity="0.55">20</text><text x="290" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="#d97706">Surplus = 30 − 10 = 20 units</text></svg>',
    },
    {
      kind: 'para',
      text: 'The two great Indian floors are the **minimum support price** for crops and the **minimum wage** for labour. A support price above the market price helps every farmer who sells at it — and creates a surplus the government must then store, export or otherwise absorb, because the floor does not create buyers. A minimum wage above the market wage helps every worker who keeps a job at it — and, on the textbook diagram, prices some workers out of employment, leaving them the surplus side of the market. In both cases the honest statement is the same: a floor raises the price received on the units that trade, and leaves a gap between the quantity supplied and the quantity demanded. Whether the gain to those who sell outweighs the loss to those who cannot is, again, a question the diagram frames but does not settle.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Do Not Confuse The Two Gaps',
      text: 'A **shortage** is quantity demanded exceeding quantity supplied — the ceiling\'s signature, the price being held too **low**. A **surplus** is quantity supplied exceeding quantity demanded — the floor\'s signature, the price being held too **high**. Students who memorise the words but not the mechanism often swap them; anchor each to its policy and the error disappears.',
    },
    {
      kind: 'heading',
      text: 'Taxes — The Wedge',
    },
    {
      kind: 'para',
      text: 'A per-unit tax does not forbid a price; it takes a fixed rupee amount out of every unit traded. The first question everyone asks — who really pays it? — has a famous answer: not necessarily the side written on the tax notice. The side the law names bears the **statutory incidence**; the side the market actually charges bears the **economic incidence**. The tool that links them is the supply shift.',
    },
    {
      kind: 'para',
      text: 'Suppose a tax of ₹10 a unit is levied on sellers. A seller who needed ₹20 to bring the first unit to market now needs ₹30 for the same unit — ₹20 for the cost and ₹10 for the tax collector. Every point on the supply curve rises by exactly ₹10: the curve shifts up, parallel to itself. Demand does not move; buyers see none of the paperwork. The new crossing of demand and shifted supply gives the price buyers pay, and taking the tax off it gives the price sellers keep.',
    },
    {
      kind: 'derivation',
      title: 'The Tax Equilibrium Solved',
      statement: 'A tax of ₹10 a unit is levied on sellers in the market with demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$. Find the price buyers pay, the price sellers keep, and the quantity traded.',
      steps: [
        {
          label: 'Shift the supply curve up by the tax',
          formula: 'P = (20 + 2Q) + 10 = 30 + 2Q',
          explanation: 'Every quantity now costs sellers ₹10 more to offer, so the whole supply curve moves up by the tax.',
        },
        {
          label: 'Set demand equal to the shifted supply',
          formula: '100 - 2Q = 30 + 2Q',
          explanation: 'The new crossing is where the quantity buyers want equals the quantity sellers now offer.',
        },
        {
          label: 'Solve for the quantity',
          formula: '70 = 4Q \\Rightarrow Q = 17.5',
          explanation: 'The quantity traded falls from 20 units to 17.5 units a week — the tax shrinks the market.',
        },
        {
          label: 'Read off the buyers price',
          formula: 'P_b = 100 - 2(17.5) = 65',
          explanation: 'Buyers now pay ₹65 a unit, read off the demand curve at the new quantity.',
        },
        {
          label: 'Take away the tax for the sellers price',
          formula: 'P_s = 65 - 10 = 55',
          explanation: 'Sellers collect ₹65 but hand ₹10 to the collector, keeping ₹55 — ₹5 less than before.',
        },
      ],
      result: 'The buyers pay $P_b = ₹65$ and the sellers keep $P_s = ₹55$, at a quantity of $Q = 17.5$ units a week.',
    },
    {
      kind: 'figure',
      caption: 'The tax wedge. The ₹10 per-unit tax on sellers lifts the supply curve to the upper orange line. The new crossing with demand gives the buyers\' price of ₹65; taking the tax off gives the sellers\' ₹55; the red vertical segment between the two dashed price lines is the wedge, exactly ₹10 tall. The quantity falls from 20 to 17.5 units, and the government collects ₹10 on each of them.',
      svg: '<svg viewBox="0 0 640 410" role="img" aria-label="A 10-rupee per-unit tax shifts supply up; buyers pay 65, sellers keep 55, quantity falls to 17.5" width="100%"><line x1="90" y1="350" x2="500" y2="350" stroke="#1e293b" stroke-width="1.5"/><polygon points="508,350 498,345.5 498,354.5" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="44" stroke="#1e293b" stroke-width="1.5"/><polygon points="90,36 85.5,46 94.5,46" fill="#1e293b"/><text x="290" y="392" text-anchor="middle" font-size="12.5" fill="#1e293b">Quantity (units per week)</text><text x="10" y="26" font-size="12.5" fill="#1e293b">Price (₹ per unit)</text><line x1="86" y1="155" x2="94" y2="155" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="159" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">65</text><line x1="86" y1="170" x2="94" y2="170" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="174" text-anchor="end" font-size="12" fill="#1e293b" opacity="0.6">60</text><line x1="86" y1="185" x2="94" y2="185" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="189" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">55</text><line x1="90" y1="50" x2="490" y2="290" stroke="#334155" stroke-width="2.4"/><text x="498" y="294" font-size="12.5" font-weight="600" fill="#334155">Demand</text><line x1="90" y1="290" x2="490" y2="50" stroke="#7c3aed" stroke-width="2.2" stroke-opacity="0.45"/><text x="498" y="68" font-size="12.5" font-weight="600" fill="#7c3aed" opacity="0.7">Supply</text><line x1="90" y1="260" x2="490" y2="20" stroke="#7c3aed" stroke-width="2.4"/><text x="498" y="26" font-size="12.5" font-weight="600" fill="#7c3aed">Supply after ₹10 tax</text><circle cx="265" cy="155" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><circle cx="290" cy="170" r="4" fill="#1e293b" fill-opacity="0.3" stroke="#ffffff" stroke-width="1.2"/><text x="300" y="192" text-anchor="start" font-size="11.5" fill="#1e293b" opacity="0.72">was ₹60, 20 units</text><line x1="90" y1="155" x2="265" y2="155" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="90" y1="185" x2="265" y2="185" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="265" y1="155" x2="265" y2="185" stroke="#dc2626" stroke-width="2.5"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="273" y="174" text-anchor="start" font-size="12" font-weight="600" fill="#dc2626">Tax = ₹10</text><line x1="265" y1="155" x2="265" y2="350" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/><text x="265" y="368" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">17.5</text><text x="290" y="368" text-anchor="middle" font-size="12" fill="#1e293b" opacity="0.55">20</text><text x="265" y="134" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Buyers pay ₹65</text><text x="265" y="210" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Sellers keep ₹55</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the outcome honestly. Buyers pay ₹65, five rupees more than before; sellers keep ₹55, five rupees less. The ₹10 tax has been split exactly in half — not because the law said so, but because in this market the two curves are mirror images, each equally steep, so neither side can shift more of the burden onto the other. The government collects $10 \\times 17.5 = ₹175$ a week. And the market itself is smaller: 2.5 fewer units a week are traded. The full welfare ledger of that shrinkage — who loses more than the tax collector gains — is chapter 5\'s business.',
    },
    {
      kind: 'para',
      text: 'Had the very same ₹10 tax been written on buyers instead, nothing of substance would change. Buyers would offer sellers ₹10 less at every quantity, so the demand curve would shift down by ₹10, and the same crossing would emerge: buyers pay ₹65 in total (₹55 to the seller plus ₹10 to the collector), sellers keep ₹55, quantity 17.5. The statutory incidence moved; the economic incidence did not.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Who Pays Is Not Who Bears',
      text: 'The commonest examination error is to read a tax "on sellers" and conclude sellers bear it. The statutory incidence says who hands over the money; the economic incidence says who ends up with less. They coincide only by accident of the curves. Compute the two prices and compare them with the old equilibrium — never reason from the wording of the law.',
    },
    {
      kind: 'para',
      text: 'Now change the market\'s shape and watch the split move. Take a market where buyers respond less to price — a steeper demand curve, $P = 130 - 3Q$ — with the same supply $P = 20 + 2Q$. Without any tax, $130 - 3Q = 20 + 2Q$ gives $110 = 5Q$, so the market clears at $Q = 22$ units at a price of ₹64. Impose the same ₹10 tax on sellers and the shifted supply is $P = 30 + 2Q$, so $100 = 5Q$ and the new quantity is $Q = 20$. The buyers\' price is $130 - 3(20) = ₹70$, and the sellers keep $70 - 10 = ₹60$. Buyers pay ₹6 more than before; sellers keep ₹4 less. The same tax, the same law — but the steeper, less responsive side of the market now bears the larger share.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Incidence Rule',
      text: 'The side of the market that responds less to price bears more of a per-unit tax. A demand curve that barely slopes down — buyers who must have the good whatever it costs — passes most of the tax to them; a supply curve that barely slopes up — sellers who will sell at any price covering cost — takes most of it back. Chapter 4 gives this "responding less" its formal name and measure: **elasticity**.',
    },
    {
      kind: 'heading',
      text: 'Subsidies — The Mirror',
    },
    {
      kind: 'para',
      text: 'A subsidy is a tax run backwards: the government pays a fixed rupee amount for every unit traded. A subsidy of ₹10 a unit to sellers lowers every price on the supply curve by ₹10, shifting it down to $P = 10 + 2Q$. Setting demand equal to it: $100 - 2Q = 10 + 2Q$, so $90 = 4Q$ and $Q = 22.5$ units a week. Buyers pay $100 - 2(22.5) = ₹55$; sellers receive that plus the ₹10 subsidy, ₹65. The buyers\' price has fallen by ₹5, the sellers\' receipt has risen by ₹5, the quantity has grown by 2.5 units, and the budget pays $10 \\times 22.5 = ₹225$ a week. Every arrow of the tax diagram points the other way.',
    },
    {
      kind: 'figure',
      caption: 'The subsidy wedge. The ₹10 per-unit subsidy to sellers lowers the supply curve to the lower orange line. The new crossing gives the buyers\' price of ₹55; adding the subsidy gives the sellers\' ₹65; the red segment is the ₹10 wedge, now paid by the budget. The quantity rises from 20 to 22.5 units.',
      svg: '<svg viewBox="0 0 640 410" role="img" aria-label="A 10-rupee per-unit subsidy shifts supply down; buyers pay 55, sellers receive 65, quantity rises to 22.5" width="100%"><line x1="90" y1="350" x2="500" y2="350" stroke="#1e293b" stroke-width="1.5"/><polygon points="508,350 498,345.5 498,354.5" fill="#1e293b"/><line x1="90" y1="350" x2="90" y2="44" stroke="#1e293b" stroke-width="1.5"/><polygon points="90,36 85.5,46 94.5,46" fill="#1e293b"/><text x="290" y="392" text-anchor="middle" font-size="12.5" fill="#1e293b">Quantity (units per week)</text><text x="10" y="26" font-size="12.5" fill="#1e293b">Price (₹ per unit)</text><line x1="86" y1="155" x2="94" y2="155" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="159" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">65</text><line x1="86" y1="170" x2="94" y2="170" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="174" text-anchor="end" font-size="12" fill="#1e293b" opacity="0.6">60</text><line x1="86" y1="185" x2="94" y2="185" stroke="#1e293b" stroke-width="1.2"/><text x="80" y="189" text-anchor="end" font-size="12" font-weight="600" fill="#1e293b">55</text><line x1="90" y1="50" x2="490" y2="290" stroke="#334155" stroke-width="2.4"/><text x="498" y="294" font-size="12.5" font-weight="600" fill="#334155">Demand</text><line x1="90" y1="290" x2="490" y2="50" stroke="#7c3aed" stroke-width="2.2" stroke-opacity="0.45"/><text x="498" y="54" font-size="12.5" font-weight="600" fill="#7c3aed" opacity="0.7">Supply</text><line x1="90" y1="320" x2="490" y2="80" stroke="#7c3aed" stroke-width="2.4"/><text x="498" y="88" font-size="12.5" font-weight="600" fill="#7c3aed">Supply after ₹10 subsidy</text><circle cx="315" cy="185" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><circle cx="290" cy="170" r="4" fill="#1e293b" fill-opacity="0.3" stroke="#ffffff" stroke-width="1.2"/><text x="232" y="150" text-anchor="end" font-size="11.5" fill="#1e293b" opacity="0.72">was ₹60, 20 units</text><line x1="90" y1="155" x2="315" y2="155" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="90" y1="185" x2="315" y2="185" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="315" y1="155" x2="315" y2="185" stroke="#dc2626" stroke-width="2.5"/><text x="323" y="174" text-anchor="start" font-size="12" font-weight="600" fill="#dc2626">Subsidy = ₹10</text><line x1="315" y1="185" x2="315" y2="350" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/><text x="315" y="368" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">22.5</text><text x="290" y="368" text-anchor="middle" font-size="12" fill="#1e293b" opacity="0.55">20</text><text x="315" y="140" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Sellers receive ₹65</text><text x="315" y="210" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Buyers pay ₹55</text></svg>',
    },
    {
      kind: 'para',
      text: 'The subsidy\'s incidence follows the same rule as the tax\'s, with the signs reversed: the side that responds less to price keeps more of the payment. In this symmetric market the ₹10 is again split evenly — ₹5 to each side — but the budget, not the market, provides every rupee of it. That is the standing objection to subsidies as policy: they are paid by taxpayers at large, and the arithmetic of who finally collects them is set by the curves, not by the announcement.',
    },
    {
      kind: 'table',
      caption: 'The four policies on the one market (demand P = 100 − 2Q, supply P = 20 + 2Q, equilibrium ₹60 and 20 units).',
      head: ['Policy', 'Where it sits', 'Price buyers pay', 'Quantity traded', 'The standing side effect'],
      rows: [
        ['Ceiling ₹40', 'Below ₹60 — binding', '₹40', '10 units', 'Shortage of 20 units; queues and black markets'],
        ['Floor ₹80', 'Above ₹60 — binding', '₹80', '10 units', 'Surplus of 20 units someone must absorb'],
        ['Tax ₹10 a unit', 'Wedges the two prices', '₹65', '17.5 units', 'Sellers keep ₹55; buyers bear ₹5, sellers ₹5'],
        ['Subsidy ₹10 a unit', 'Wedges them the other way', '₹55', '22.5 units', 'Sellers receive ₹65; budget pays ₹225 a week'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Examination Corner',
      text: 'This lesson is the classic source of exam-style questions: compute the shortage or surplus a control creates; solve for the two prices after a per-unit tax; split a tax between buyers and sellers and explain the split; state why a subsidy\'s benefit may not reach the side it was announced for. Practise by redrawing the same diagram for a ceiling of ₹50 or a tax of ₹20 until every line\'s job is automatic. The labels to use are exactly these: binding, non-binding, wedge, statutory and economic incidence.',
    },
    {
      kind: 'list',
      items: [
        'A ceiling binds only below the equilibrium; a floor only above it.',
        'A binding ceiling creates a shortage; a binding floor creates a surplus.',
        'A per-unit tax wedges the buyers\' price above the sellers\', shrinking the market.',
        'Economic incidence depends on the curves, never on the wording of the law.',
        'A subsidy is a tax in a mirror: wedge, quantity and payment all reverse.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In this market (equilibrium ₹60, 20 units), a price ceiling of ₹80 a unit is imposed. What happens?',
          options: ['A shortage of 20 units appears.', 'A surplus of 20 units appears.', 'Nothing — the market still clears at ₹60.', 'The price rises to ₹80.'],
          answer: 2,
          explain: 'A ceiling forbids prices above ₹80, and the market\'s own price is ₹60, so the law forbids nothing the market wanted. A non-binding ceiling changes nothing; shortages need a ceiling below ₹60, and no force pushes the price up to ₹80.',
        },
        {
          q: 'With the ceiling set at ₹40 instead, the shortage created is:',
          options: ['10 units', '20 units', '30 units', '40 units'],
          answer: 1,
          explain: 'At ₹40, quantity demanded is $(100 - 40) \\div 2 = 30$ and quantity supplied is $(40 - 20) \\div 2 = 10$, so the shortage is $30 - 10 = 20$ units. The other numbers confuse the gap with a single side\'s quantity.',
        },
        {
          q: 'A ₹10 per-unit tax is levied on SELLERS in this market. Who bears it?',
          options: ['The sellers bear all of it, since they hand over the money.', 'The buyers bear all of it, since they pay the higher price.', 'Each side bears ₹5 of it.', 'The government bears it, since it must collect the money.'],
          answer: 2,
          explain: 'The shifted supply gives a buyers\' price of ₹65 (up ₹5) and a sellers\' net of ₹55 (down ₹5), so the ₹10 splits evenly in this symmetric market. Statutory incidence names sellers, but economic incidence is the ₹5-and-₹5 split.',
        },
        {
          q: 'The same ₹10 tax is levied in a market whose demand is P = 130 − 3Q with the same supply. Buyers now pay ₹6 more and sellers keep ₹4 less. Why?',
          options: ['Buyers respond less to price in this market, so they absorb more of the tax.', 'Sellers respond less to price, so they absorb more of the tax.', 'The law charged the buyers this time.', 'Taxes always fall more on buyers.'],
          answer: 0,
          explain: 'The steeper demand curve means buyers walk away less as the price rises, so more of the tax can be passed to them: ₹6 of the ₹10. The law was unchanged — it is the curves, not the statute, that set the split.',
        },
        {
          q: 'A ₹10 per-unit subsidy is paid to sellers in the original market. Which row is correct?',
          options: ['Buyers pay ₹55, sellers receive ₹65, quantity 22.5 units, budget pays ₹225.', 'Buyers pay ₹50, sellers receive ₹60, quantity 25 units, budget pays ₹250.', 'Buyers pay ₹55, sellers receive ₹65, quantity 17.5 units, budget pays ₹175.', 'Buyers pay ₹60, sellers receive ₹70, quantity 20 units, budget pays ₹200.'],
          answer: 0,
          explain: 'The subsidy shifts supply to $P = 10 + 2Q$, so $90 = 4Q$ gives 22.5 units; buyers pay $100 - 45 = ₹55$; sellers receive $55 + 10 = ₹65$; the budget pays $10 \\times 22.5 = ₹225$. The other rows misplace the split or the quantity.',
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
              q: 'In the market with demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$, a price ceiling of ₹30 a unit is imposed. Find the shortage and the quantity actually traded.',
              solution: [
                'Take the ceiling price and read the demand side: $Q_d = (100 - 30) \\div 2 = 35$ units.',
                'Then read the supply side at the same price: $Q_s = (30 - 20) \\div 2 = 5$ units.',
                'So the shortage is $35 - 5 = 30$ units a week.',
                'Only the sellers\' 5 units can change hands, since buyers cannot buy what is not offered.',
                'Hence the ceiling of ₹30 cuts the quantity traded from 20 units to 5 and leaves 30 units of demand unmet.',
              ],
              answer: 'Shortage 30 units a week; 5 units traded.',
              figures: [
                {
                  caption: 'The ₹30 ceiling: demand at 35 units, supply at 5, the red band the 30-unit shortage between the dashed guides.',
                  svg: '<svg viewBox="0 0 460 300" role="img" aria-label="At a price ceiling of 30, quantity demanded 35 exceeds quantity supplied 5, a shortage of 30 units" width="100%"><line x1="60" y1="250" x2="400" y2="250" stroke="#1e293b" stroke-width="1.4"/><line x1="60" y1="250" x2="60" y2="30" stroke="#1e293b" stroke-width="1.4"/><text x="230" y="288" text-anchor="middle" font-size="11.5" fill="#1e293b">Quantity (units per week)</text><text x="6" y="20" font-size="11.5" fill="#1e293b">Price (₹)</text><line x1="60" y1="30" x2="375" y2="184" stroke="#334155" stroke-width="2.2"/><text x="382" y="188" font-size="11.5" font-weight="600" fill="#334155">D</text><line x1="60" y1="206" x2="375" y2="52" stroke="#7c3aed" stroke-width="2.2"/><text x="382" y="56" font-size="11.5" font-weight="600" fill="#7c3aed">S</text><line x1="60" y1="184" x2="400" y2="184" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="6 4"/><text x="394" y="176" text-anchor="end" font-size="11.5" font-weight="600" fill="#dc2626">Ceiling ₹30</text><line x1="105" y1="184" x2="375" y2="184" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><line x1="105" y1="184" x2="105" y2="250" stroke="#d97706" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="375" y1="184" x2="375" y2="250" stroke="#d97706" stroke-width="1.1" stroke-dasharray="4 3"/><text x="105" y="264" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">5</text><text x="375" y="264" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">35</text><text x="240" y="200" text-anchor="middle" font-size="11" font-weight="600" fill="#dc2626">Shortage = 30 units</text></svg>',
                },
              ],
            },
            {
              q: 'The same market has a price floor of ₹40 a unit instead. What happens, if anything?',
              solution: [
                'Compare the floor with the market\'s own answer: the equilibrium price is ₹60 and the equilibrium quantity is 20 units.',
                'Now, check the floor: ₹40 sits BELOW the equilibrium price.',
                'So the floor forbids prices the market was never going to charge — it is non-binding.',
                'Hence the market clears exactly as before: ₹60 and 20 units a week.',
              ],
              answer: 'Nothing — the floor is non-binding; the market still clears at ₹60 and 20 units.',
            },
            {
              q: 'A subsidy of ₹6 a unit is paid to sellers in this market. Find the price buyers pay, the price sellers receive, the quantity traded, and the cost to the budget.',
              solution: [
                'The subsidy lowers every supply price by ₹6: the supply curve becomes $P = 14 + 2Q$.',
                'Set demand equal to it: $100 - 2Q = 14 + 2Q$, so $86 = 4Q$ and $Q = 21.5$ units.',
                'Then the buyers pay $100 - 2(21.5) = ₹57$, which is ₹3 less than the ₹60 of the free market.',
                'And the sellers receive $57 + 6 = ₹63$, ₹3 more than before.',
                'So the ₹6 subsidy splits ₹3 to each side, and the budget pays $6 \\times 21.5 = ₹129$ a week.',
              ],
              answer: 'Buyers pay ₹57, sellers receive ₹63, quantity 21.5 units, budget cost ₹129 a week.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A per-unit tax of ₹12 is levied on sellers in the market with demand $P = 100 - 2Q$ and supply $P = 20 + 2Q$. Find the buyers\' price, the sellers\' net price, the quantity, and the government\'s weekly revenue. Who bears more?',
              solution: [
                'Shift the supply curve up by the tax: $P = 32 + 2Q$.',
                'Set demand equal to it: $100 - 2Q = 32 + 2Q$, so $68 = 4Q$ and $Q = 17$ units.',
                'Then the buyers pay $100 - 2(17) = ₹66$ and the sellers keep $66 - 12 = ₹54$.',
                'So the government collects $12 \\times 17 = ₹204$ a week.',
                'Now compare with the old equilibrium ₹60: buyers pay ₹6 more, sellers keep ₹6 less.',
                'Hence the ₹12 tax splits evenly — ₹6 each — because the two curves are mirror images of one another.',
              ],
              answer: 'Buyers ₹66, sellers ₹54, quantity 17 units, revenue ₹204; each side bears ₹6.',
            },
            {
              q: 'A market has demand $P = 130 - 3Q$ and supply $P = 20 + 2Q$. A ₹10 per-unit tax is levied on buyers. Find the price sellers receive, the price buyers pay in total, and the split of the burden.',
              solution: [
                'First find the free market: $130 - 3Q = 20 + 2Q$ gives $110 = 5Q$, so $Q = 22$ at a price of $130 - 66 = ₹64$.',
                'A tax on buyers lowers what they offer sellers by ₹10, so the demand curve as sellers see it becomes $P = 120 - 3Q$.',
                'Set it equal to supply: $120 - 3Q = 20 + 2Q$, so $100 = 5Q$ and $Q = 20$ units.',
                'Then sellers receive $20 + 2(20) = ₹60$ a unit.',
                'And buyers pay that plus the ₹10 tax: $60 + 10 = ₹70$ in total.',
                'Now compare with ₹64 before: buyers pay ₹6 more, sellers receive ₹4 less.',
                'Hence buyers bear ₹6 of the ₹10 and sellers ₹4 — the steeper, less responsive side bears more, exactly as the incidence rule says.',
              ],
              answer: 'Sellers receive ₹60, buyers pay ₹70 in total; buyers bear ₹6, sellers ₹4.',
            },
            {
              q: 'A city caps ride fares during a festival week, when demand for rides is far higher than usual. Using the supply and demand model, explain in a short chain of reasoning what happens to the number of rides actually available.',
              solution: [
                'Take the festival demand as a rightward shift of the demand curve, which would raise the equilibrium price and quantity of rides.',
                'Now, cap the fare below that new equilibrium: the cap is binding.',
                'Then read the supply side at the capped fare: fewer drivers come out than the festival crowd wants, since the fare no longer covers the trouble of the peak.',
                'And read the demand side at the capped fare: more riders want a ride than at the high equilibrium price.',
                'So a shortage of rides appears, and some riders go unserved no matter how long they wait.',
                'Hence the cap lowers the number of rides actually traded below even the pre-festival level on the supply side, however fair the low fare looks on the meter.',
              ],
              answer: 'The cap makes the fare binding: quantity supplied falls, quantity demanded rises, and rides become scarce.',
            },
          ],
        },
      ],
    },
    {
      kind: 'formula',
      name: 'Shortage under a binding ceiling',
      latex: '\\text{Shortage} = Q_d(P_c) - Q_s(P_c)',
      note: 'The ceiling price $P_c$ sits below the equilibrium, so the difference is positive.',
    },
    {
      kind: 'formula',
      name: 'Surplus under a binding floor',
      latex: '\\text{Surplus} = Q_s(P_f) - Q_d(P_f)',
      note: 'The floor price $P_f$ sits above the equilibrium, so the difference is positive.',
    },
    {
      kind: 'formula',
      name: 'The tax wedge',
      latex: 'P_b - P_s = t',
      note: 'After a per-unit tax $t$, the buyers\' price exceeds the sellers\' net price by exactly the tax.',
    },
    {
      kind: 'formula',
      name: 'Tax revenue',
      latex: 'R = t \\times Q_t',
      note: 'Revenue is the tax per unit times the quantity traded after the tax — a smaller quantity than before.',
    },
  ],
}

const lesson5: Lesson = {
  id: 'fecon-adam-smith-would-have-loved-uber',
  number: '3.5',
  title: 'CASE STUDY: Adam Smith Would Have Loved Uber',
  concepts: [
    'dynamic pricing',
    'surge pricing and the surge multiplier',
    'rationing by price',
    'movement along the supply curve',
    'the invisible hand',
    'price ceiling on a peak fare',
    'excess demand',
    'market power',
  ],
  objectives: [
    'Given assumed linear demand and supply curves, compute the new equilibrium fare and rides per hour after a demand shift, and state the surge multiplier.',
    'Split an increase in rides wanted at the old fare into the part met by new supply and the part rationed away by the higher fare.',
    'Use the price-ceiling analysis of Lesson 3.4 to compute the shortage a cap on the surge multiplier would create.',
    'State the efficiency and fairness arguments for and against surge pricing without deciding between them.',
  ],
  prerequisites: ['fecon-the-clearing-price', 'fecon-supply-demand-and-government-policies'],
  blocks: [
    {
      kind: 'para',
      text: 'It is seven in the evening, the sky breaks over the city, and within ten minutes every third pedestrian is looking at a phone and wishing for a car. On a ride-hailing app that wish becomes a number: requests pile up while the cars on the road stay exactly as many as before. Anyone who has stood in that rain knows what happens next — a fare appears with "1.4×" beside it, and a decision to make.',
    },
    {
      kind: 'para',
      text: 'This closing lesson runs the whole machine you built in this chapter — demand, supply, the clearing price, and policy analysis — on one modern market: app-based rides. We use assumed numbers so every step can be checked, and we take seriously what the machine leaves out: fairness, transparency, and the power of the platform that owns the rule.',
    },
    { kind: 'heading', text: 'A Rainy Evening in the Model' },
    {
      kind: 'para',
      text: 'Fix the scene with assumptions, stated openly, because every number in this lesson is an **assumed value** for one city zone — chosen to keep the arithmetic clean, not collected from any real platform. Take a dry evening. The base fare is ₹150 per ride.',
    },
    {
      kind: 'para',
      text: 'The dry evening clears exactly where Lesson 3.3 said it must: rides wanted equal rides supplied. The equation block below carries the two assumed curves.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Dynamic Pricing',
      text: 'Dynamic pricing is said to be in force if the seller resets its price automatically by a fixed rule that tracks demand or supply conditions, so that the price changes without any person approving each change. The rule is chosen in advance; the price that emerges from it is not.',
    },
    {
      kind: 'para',
      text: 'Thus, if the rule sets the fare at $m$ times the base fare, a rider pays $m \\times 150$ rupees on a ₹150 base: $m = 1$ in normal hours and $m = 1.2$ in the rain. The number $m$ is the **surge multiplier**.',
    },
    {
      kind: 'para',
      text: 'For example, dynamic pricing is not a taxi invention — you have already met it in:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'airline seats, which cost more as a holiday weekend fills up and less on a quiet Tuesday noon flight,',
        'hotel rooms, which cost more in peak season and drop the week after,',
        'electricity, which many utilities price higher in the evening peak to discourage use when the grid is strained,',
        'app-based rides, where the fare multiplier is the same idea with a screen and a stopwatch.',
      ],
    },
    {
      kind: 'equation',
      latex: 'Q_d = 1800 - 8P \\quad \\text{and} \\quad Q_s = 4P',
      note: 'the assumed dry-evening demand and supply for one city zone; P is the fare per ride in rupees, Q is rides per hour',
    },
    {
      kind: 'example',
      title: 'Find the dry-evening fare in the assumed zone.',
      steps: [
        'Setup: take the dry-evening curves $Q_d = 1800 - 8P$ and $Q_s = 4P$.',
        'At the clearing fare the two are equal: $1800 - 8P = 4P$.',
        'So $1800 = 12P$, and the fare is $P = 150$ rupees.',
        'Then the rides are $Q = 4 \\times 150 = 600$ per hour.',
        'Hence the dry evening clears at ₹150 with 600 rides per hour.',
      ],
      answer: 'fare ₹150 per ride, 600 rides per hour completed.',
    },
    {
      kind: 'para',
      text: 'Now let the rain arrive. At every fare more rides are wanted: walkers give up walking, and two-wheeler riders want four wheels. Take the new demand as $Q_d = 2160 - 8P$ — 360 more rides per hour wanted at every fare, a clean shift of the demand curve to the right.',
    },
    {
      kind: 'example',
      title: 'Find the rainy-evening fare and the surge multiplier.',
      steps: [
        'Setup: rain shifts demand to $Q_d = 2160 - 8P$ while supply stays $Q_s = 4P$.',
        'Set wanted equal to supplied: $2160 - 8P = 4P$, so $2160 = 12P$.',
        'So the fare is $P = 180$ rupees and the rides are $Q = 4 \\times 180 = 720$ per hour.',
        'The multiplier is $180/150 = 1.2$, a twenty per cent rise over base.',
        'Hence the rainy evening clears at ₹180 with 720 rides per hour, at a multiplier of 1.2×.',
      ],
      answer: 'fare ₹180 per ride, 720 rides per hour, multiplier 1.2×.',
    },
    {
      kind: 'example',
      title: 'How large is the excess demand at the old fare?',
      steps: [
        'Setup: in the first minutes of the rain the fare on the screen is still ₹150.',
        'Rides wanted at ₹150: $2160 - 8 \\times 150 = 2160 - 1200 = 960$ per hour.',
        'Rides supplied at ₹150: $4 \\times 150 = 600$ per hour.',
        'So the excess demand is $960 - 600 = 360$ rides per hour.',
        'Hence at the old fare the rain leaves 360 rides per hour unmet.',
      ],
      answer: 'excess demand of 360 rides per hour at the ₹150 fare.',
    },
    {
      kind: 'para',
      text: 'A platform solves no equations, of course. Its rule hunts for the clearing price by trial: nudge the multiplier up, watch requests and waiting times, nudge again while cars are still scarce. The equations describe where that hunt converges.',
    },
    { kind: 'heading', text: 'One Price Doing Two Jobs' },
    {
      kind: 'para',
      text: 'The fare of ₹180 does two jobs at once. Job one is **rationing**. At ₹150 the rainy evening wants 960 rides and can supply 600; at ₹180 the new demand curve says only 720 are still wanted. The 240 riders who drop out are those for whom a ride was worth less than ₹180. Rationing by price is not a moral verdict; it is a sorting device: the scarce cars flow to riders who still want them at the going fare.',
    },
    {
      kind: 'para',
      text: 'Job two is calling the cars. The same ₹180 that thins the queue of riders thickens the queue of drivers, because driving is an option for thousands of people. A driver having dinner sees the multiplier and logs on. In curve language the fare has risen, so quantity supplied rises along the supply curve, from 600 rides per hour at ₹150 to 720 at ₹180. Nothing shifted the curve; the price moved the market **along it**.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Along the Curve, Not a Shift',
      text: 'When the fare rises and drivers log on, do not draw a new supply curve. The drivers are responding to the price itself, so the market slides along the existing curve. Draw a shifted supply curve only when something other than the fare changes — a bonus, fuel costs, road closures.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the whole mechanism in one picture. Demand shifts right, the equilibrium climbs from E₀ to E₁ along the supply curve, and both fare and rides completed rise. The two arrows carry the two jobs: the demand shift itself, and the slide along the supply curve that answers it.',
    },
    {
      kind: 'figure',
      caption:
        'The mechanism in one picture (assumed numbers). Rain shifts demand from D₀ to D₁; the equilibrium climbs along the supply curve S from E₀ (₹150, 600 rides per hour) to E₁ (₹180, 720 rides per hour). Both fare and quantity rise — and the second arrow shows supply responding along the supply curve, not shifting.',
      svg: '<svg viewBox="0 0 720 470" width="100%" role="img" aria-label="Demand and supply diagram: rain shifts the demand curve from D0 to D1 and the equilibrium moves along the supply curve from E0 at fare ₹150 and 600 rides per hour to E1 at fare ₹180 and 720 rides per hour."><line x1="90" y1="405" x2="690" y2="405" stroke="#1e293b" stroke-width="1.6"/><polygon points="690,405 680,400.5 680,409.5" fill="#1e293b"/><line x1="90" y1="405" x2="90" y2="88" stroke="#1e293b" stroke-width="1.6"/><polygon points="90,88 85.5,98 94.5,98" fill="#1e293b"/><line x1="90" y1="225" x2="400" y2="225" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="400" y1="225" x2="400" y2="405" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="90" y1="189" x2="460" y2="189" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="460" y1="189" x2="460" y2="405" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="400" y1="405" x2="400" y2="411" stroke="#1e293b" stroke-width="1.4"/><line x1="460" y1="405" x2="460" y2="411" stroke="#1e293b" stroke-width="1.4"/><line x1="84" y1="225" x2="90" y2="225" stroke="#1e293b" stroke-width="1.4"/><line x1="84" y1="189" x2="90" y2="189" stroke="#1e293b" stroke-width="1.4"/><line x1="260" y1="309" x2="580" y2="117" stroke="#334155" stroke-width="2.4"/><line x1="160" y1="153" x2="560" y2="273" stroke="#64748b" stroke-width="2.4"/><line x1="220" y1="117" x2="600" y2="231" stroke="#2563eb" stroke-width="2.4"/><text x="590" y="121" font-size="12" fill="#334155">S</text><text x="570" y="279" font-size="12" fill="#64748b">D₀</text><text x="610" y="236" font-size="12" fill="#2563eb">D₁</text><circle cx="400" cy="225" r="4" fill="#64748b" stroke="#ffffff" stroke-width="1.2"/><circle cx="460" cy="189" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><text x="418" y="252" font-size="11.5" fill="#1e293b" text-anchor="middle">E₀</text><text x="474" y="209" font-size="11.5" fill="#1e293b" text-anchor="middle">E₁</text><line x1="196" y1="160" x2="338" y2="160" stroke="#7c3aed" stroke-width="2"/><polygon points="348,160 336,154.5 336,165.5" fill="#7c3aed"/><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="320" y="176" font-size="11" fill="#7c3aed" text-anchor="middle">rain shifts demand right</text><line x1="406" y1="237" x2="448" y2="212" stroke="#d97706" stroke-width="2"/><polygon points="455,208 448.4,216.5 444.4,209.7" fill="#d97706"/><text x="525" y="228" font-size="11" fill="#d97706" text-anchor="middle">more drivers log on</text><text x="525" y="244" font-size="11" fill="#d97706" text-anchor="middle">movement along S</text><text x="400" y="425" font-size="11" fill="#1e293b" text-anchor="middle">600</text><text x="460" y="425" font-size="11" fill="#1e293b" text-anchor="middle">720</text><text x="82" y="229" font-size="11" fill="#1e293b" text-anchor="end">₹150</text><text x="82" y="193" font-size="11" fill="#1e293b" text-anchor="end">₹180</text><text x="390" y="449" font-size="11.5" fill="#1e293b" text-anchor="middle">rides per hour (assumed numbers)</text><text transform="rotate(-90 30 250)" x="30" y="250" font-size="11.5" fill="#1e293b" text-anchor="middle">fare per ride (₹)</text></svg>',
    },
    {
      kind: 'derivation',
      title: 'Accounting for the Extra Riders',
      statement:
        'show where the 360 extra rides wanted at the old fare go.',
      steps: [
        {
          label: 'Extra riders at the old fare',
          formula: '960 - 600 = 360',
          explanation: 'at ₹150 the rainy demand curve wants 960 rides but only 600 drivers are out',
        },
        {
          label: 'New drivers drawn in',
          formula: '720 - 600 = 120',
          explanation: 'the fare rises to ₹180 and supply responds along its own curve',
        },
        {
          label: 'Riders priced out',
          formula: '960 - 720 = 240',
          explanation: 'these riders value a ride at less than ₹180',
        },
        {
          label: 'Check the split',
          formula: '120 + 240 = 360',
          explanation: 'every extra rider is accounted for exactly once',
        },
      ],
      result:
        'of the $360$ extra riders, $120$ are carried by new drivers who log on and $240$ are priced out by the higher fare.',
    },
    {
      kind: 'table',
      caption:
        'The assumed evening, before and after the rain: fare and rides completed both rise, and at the old fare 360 rides per hour would go unmet.',
      head: ['Quantity', 'Dry evening', 'Rainy evening'],
      rows: [
        ['fare per ride', '₹150', '₹180'],
        ['surge multiplier', '1.0×', '1.2×'],
        ['rides supplied per hour', '600', '720'],
        ['rides wanted at the ₹150 fare', '600', '960'],
        ['excess demand at the ₹150 fare', '0 rides', '360 rides'],
      ],
    },
    {
      kind: 'equation',
      latex: 'P_{\\text{surge}} = m \\times P_{\\text{base}}',
      note: 'the surge fare equals the multiplier times the base fare; m = 1.2 on a ₹150 base fare gives ₹180',
    },
    {
      kind: 'formula',
      name: 'Clearing condition',
      latex: 'Q_d(P^{*}) = Q_s(P^{*})',
      note: 'the fare that makes rides wanted equal rides supplied; use it to locate any equilibrium',
    },
    {
      kind: 'formula',
      name: 'Surge multiplier',
      latex: 'm = \\frac{P_{\\text{surge}}}{P_{\\text{base}}}',
      note: 'the peak fare as a multiple of the base fare; use it to convert a fare into a multiplier and back',
    },
    {
      kind: 'para',
      text: 'The figure below replays the same evening hour by hour. Read any hour top to bottom: rides wanted at the ₹150 base fare, the multiplier on the screen, and rides the drivers on the road can complete at that fare. All three panels rise together through the rain and subside after it; the gap between the top and bottom panels at 7:00 PM — 240 rides — is the rationing the fare performs.',
    },
    {
      kind: 'figure',
      caption:
        'One assumed rainy evening, hour by hour: rides wanted per hour at the ₹150 base fare (top), the surge multiplier (middle) and rides supplied per hour at the going fare (bottom) rise and fall together. The top-minus-bottom gap of 240 rides at 7:00 PM is the rationing done by the ₹180 fare.',
      svg: '<svg viewBox="0 0 720 514" width="100%" role="img" aria-label="Three aligned bar charts over one rainy evening: rides wanted per hour at the ₹150 base fare peak at 960, the surge multiplier peaks at 1.20, and rides supplied per hour peak at 720; all values assumed."><rect x="216" y="36" width="352" height="440" rx="8" fill="#e2e8f0" fill-opacity="0.55"/><text x="222" y="52" font-size="11" fill="#1e293b">rainy stretch</text><text x="360" y="74" font-size="11" fill="#1e293b" text-anchor="middle">rides wanted per hour at the ₹150 base fare</text><rect x="122" y="124" width="56" height="60" fill="#7c3aed"/><rect x="242" y="100" width="56" height="84" fill="#7c3aed"/><rect x="362" y="88" width="56" height="96" fill="#7c3aed"/><rect x="482" y="100" width="56" height="84" fill="#7c3aed"/><rect x="602" y="124" width="56" height="60" fill="#7c3aed"/><text x="150" y="139" font-size="11" fill="#ffffff" text-anchor="middle">600</text><text x="270" y="115" font-size="11" fill="#ffffff" text-anchor="middle">840</text><text x="390" y="103" font-size="11" fill="#ffffff" text-anchor="middle">960</text><text x="510" y="115" font-size="11" fill="#ffffff" text-anchor="middle">840</text><text x="630" y="139" font-size="11" fill="#ffffff" text-anchor="middle">600</text><line x1="100" y1="184" x2="680" y2="184" stroke="#1e293b" stroke-width="1.4"/><text x="360" y="218" font-size="11" fill="#1e293b" text-anchor="middle">surge multiplier (×)</text><rect x="122" y="272" width="56" height="50" fill="#d97706"/><rect x="242" y="265" width="56" height="57" fill="#d97706"/><rect x="362" y="262" width="56" height="60" fill="#d97706"/><rect x="482" y="265" width="56" height="57" fill="#d97706"/><rect x="602" y="272" width="56" height="50" fill="#d97706"/><text x="150" y="287" font-size="11" fill="#ffffff" text-anchor="middle">1.00×</text><text x="270" y="280" font-size="11" fill="#ffffff" text-anchor="middle">1.13×</text><text x="390" y="277" font-size="11" fill="#ffffff" text-anchor="middle">1.20×</text><text x="510" y="280" font-size="11" fill="#ffffff" text-anchor="middle">1.13×</text><text x="630" y="287" font-size="11" fill="#ffffff" text-anchor="middle">1.00×</text><line x1="100" y1="322" x2="680" y2="322" stroke="#1e293b" stroke-width="1.4"/><text x="360" y="356" font-size="11" fill="#1e293b" text-anchor="middle">rides supplied per hour at the going fare</text><rect x="122" y="398" width="56" height="60" fill="#2563eb"/><rect x="242" y="390" width="56" height="68" fill="#2563eb"/><rect x="362" y="386" width="56" height="72" fill="#2563eb"/><rect x="482" y="390" width="56" height="68" fill="#2563eb"/><rect x="602" y="398" width="56" height="60" fill="#2563eb"/><text x="150" y="413" font-size="11" fill="#ffffff" text-anchor="middle">600</text><text x="270" y="405" font-size="11" fill="#ffffff" text-anchor="middle">680</text><text x="390" y="401" font-size="11" fill="#ffffff" text-anchor="middle">720</text><text x="510" y="405" font-size="11" fill="#ffffff" text-anchor="middle">680</text><text x="630" y="413" font-size="11" fill="#ffffff" text-anchor="middle">600</text><line x1="100" y1="458" x2="680" y2="458" stroke="#1e293b" stroke-width="1.6"/><text x="150" y="478" font-size="11" fill="#1e293b" text-anchor="middle">5:00 PM</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="270" y="478" font-size="11" fill="#1e293b" text-anchor="middle">6:00 PM</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="390" y="478" font-size="11" fill="#1e293b" text-anchor="middle">7:00 PM</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="510" y="478" font-size="11" fill="#1e293b" text-anchor="middle">8:00 PM</text><text x="630" y="478" font-size="11" fill="#1e293b" text-anchor="middle">9:00 PM</text><text x="360" y="500" font-size="11" fill="#1e293b" text-anchor="middle">one rainy evening, hour by hour (all values assumed)</text></svg>',
    },
    { kind: 'heading', text: 'The Invisible Hand, Live' },
    {
      kind: 'para',
      text: 'Who chose the multiplier of 1.2? Nobody. Not the transport commissioner, not a platform executive, not the drivers. The platform chose a **rule** — raise the multiplier when requests pile up faster than cars, ease it when they clear — and each driver chose whether the fare on screen was worth coming out for. Out of those choices a price emerged that no one picked. That is the **invisible hand** of Chapter 1 running live: coordination without a coordinator.',
    },
    {
      kind: 'para',
      text: 'Look at what the emergent price achieves. The zone has 960 people wanting rides at the old fare and cars for 600. An hour later 720 rides an hour are completing, and the extra drivers have steered themselves to where riders are thickest — no orders, no meetings, no dispatcher. Each driver acted on private information — a free evening, an idle car, a loan to pay — that no planner could have collected.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Adam Smith, 1776',
      text: 'In The Wealth of Nations (1776), Adam Smith argued that the butcher and the baker supply our dinner not from benevolence but from regard for their own interest, and he called the resulting coordination the invisible hand. A rainstorm raising the fare until cars appear is his example running on a phone.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Multiplier Is a Message',
      text: 'A surge multiplier is information compressed into a number. It tells every driver, at the same instant, where an extra hour of driving currently pays best — and tells every rider what a ride costs right now. No announcement could reach that many people that fast.',
    },
    { kind: 'heading', text: 'The Honest Critique' },
    {
      kind: 'para',
      text: 'Now the part the diagram cannot settle. To a rider in the rain watching the fare climb, the two jobs of the price sound like one job being done to somebody else. Ability to pay is not need: the rider going home from a hospital and the rider going to a party see the same ₹180, and only one of them shrugs. In a real emergency — a flood, an evacuation — the objection hardens into the word **gouging**, and most legal systems treat sudden price spikes in emergencies as a special wrong.',
    },
    {
      kind: 'para',
      text: 'The defence does not dismiss fairness; it redefines the alternative. A ₹150 fare in the rain would not have produced 720 rides at ₹150 — it would have produced the 600 cars that ₹150 calls out, plus a queue. A cheap ride you cannot get is not cheap. Nor is the queue neutral: it rations by waiting, which costs the rider on a schedule far more than the rider who can wait. Both devices ration; the question is which rationing we prefer, and for whom.',
    },
    {
      kind: 'para',
      text: "Two further worries sit outside the competitive story. First, transparency: the multiplier comes from a rule the platform writes — a rider cannot check whether 1.2× reflects scarcity or a nudge, and the platform may keep a slice of the surge. Second, market power: the textbook mechanism assumes many competing sellers, but one app matching most of a zone's riders and drivers is close to being the market, and can within limits shape the fare the market is said to discover. Where apps compete, that power is checked; where one app owns the zone, the invisible hand wears a company badge.",
    },
    {
      kind: 'table',
      caption:
        'The honest scorecard: every row is one trade-off in different clothes — more completed rides against a different way of choosing who is left out.',
      head: ['What defenders point to', 'What critics reply'],
      rows: [
        ['the higher fare rations scarce cars to riders who value them most', 'rationing by ability to pay is not rationing by need'],
        ['higher fares call extra drivers onto the road within minutes', 'in a flood or an emergency, supply may not respond at all'],
        ['a capped fare keeps rides cheap for those who get one', 'a guaranteed shortage at midnight is its own kind of unfairness'],
      ],
    },
    {
      kind: 'para',
      text: "This book will not pick a side. Which device rations a rainy evening — the fare or the queue — is a question about values as much as curves. Economists call the model's share of the work positive analysis: statements about what happens, checkable against evidence. Whether the outcome is fair is normative: a judgement, not a curve. Keep the two apart and you can argue about either clearly.",
    },
    { kind: 'heading', text: 'Surge Pricing on Indian Roads' },
    {
      kind: 'para',
      text: 'The case is not an import. In most large Indian cities, app-based taxis, app-based autos and, in many places, app-based two-wheelers are ordinary ways to move — for airport runs, late shifts, and the last kilometre from the metro. The mechanics are the same everywhere: a base fare, a multiplier or its equivalent, and drivers deciding hour by hour whether the fare on screen is worth it.',
    },
    {
      kind: 'para',
      text: "The Indian demand spikes keep a calendar. When the first heavy showers flood a low-lying road, walking and two-wheelers leave the menu at once; everyone with a phone wants four wheels. Festival evenings do the same to whole cities at the same hour — Dussehra and Diwali shopping, pandal-hopping in Kolkata, New Year's Eve everywhere. On the supply side, drivers log off for dinner, prayers or the school run, and platforms answer with incentive screens for drivers — peak-hour bonuses, rewards for a target of rides — which is the platform paying to shift the supply curve right in these very hours, rather than letting the fare work alone.",
    },
    {
      kind: 'para',
      text: 'None of this changes the geometry; it only colours it. The numbers stay assumed, and the monsoon, the festivals and the incentive screens are the local weather through which the same two curves move.',
    },
    { kind: 'heading', text: 'Should the Multiplier Be Capped?' },
    {
      kind: 'para',
      text: 'Every city with app fares has debated capping the multiple, Indian regulators among them. The analysis is a straight application of Lesson 3.4. A **price ceiling** below the equilibrium price does not deliver the equilibrium at a lower price; it makes the equilibrium unreachable, and the market settles at the ceiling with a shortage.',
    },
    {
      kind: 'para',
      text: 'Run the assumed numbers for a 1.1× cap: the fare cannot cross ₹165 on the ₹150 base. The derivation below works out what the cap leaves behind on the rainy evening.',
    },
    {
      kind: 'derivation',
      title: 'The Shortage Created by a Fare Cap',
      statement:
        'derive the shortage per hour if the rainy-evening fare is capped at ₹165, with demand $Q_d = 2160 - 8P$ and supply $Q_s = 4P$.',
      steps: [
        {
          label: 'Rides wanted at the cap',
          formula: '2160 - 8 \\times 165 = 840',
          explanation: 'at ₹165 the rainy demand curve still wants 840 rides per hour',
        },
        {
          label: 'Rides supplied at the cap',
          formula: '4 \\times 165 = 660',
          explanation: 'at ₹165 only 660 rides per hour can be supplied, because the cap sits below the ₹180 clearing fare',
        },
        {
          label: 'Take the gap',
          formula: '840 - 660 = 180',
          explanation: 'the shortage is wanted minus supplied at the capped fare',
        },
        {
          label: 'Check against the free outcome',
          formula: '720 - 660 = 60',
          explanation: 'rides completed fall from 720 to 660, because the fare no longer calls the extra drivers out',
        },
      ],
      result:
        'the cap holds the fare at $165$ rupees but creates a shortage of $180$ rides per hour and removes $60$ rides per hour of supply.',
    },
    {
      kind: 'para',
      text: "The 660 riders who get a ride pay ₹165 instead of ₹180. The other 180 would-be riders per hour get nothing, because the cars that would have carried them never come out — 60 rides per hour of supply vanish with the fare that was calling them. The shortage must still be rationed somehow: by queue, by 'no cars available' screens. The cap does not abolish scarcity; it re-prices it in a currency other than money. Whether that trade is worth it is a judgement; that it is this trade is the model's verdict.",
    },
    {
      kind: 'formula',
      name: 'Shortage under a fare cap',
      latex: 'Q_d(P_{\\text{cap}}) - Q_s(P_{\\text{cap}})',
      note: 'the gap between rides wanted and rides supplied when a cap holds the fare below its clearing level',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How Examiners See This Case',
      text: 'Exam-style questions on this case rarely name a platform. They describe a market where demand spikes and ask you to apply the supply and demand model: the demand shift, the higher price and quantity, the rationing, the supply response, and sometimes a cap, exactly as in Lesson 3.4. Draw the diagram even when the question only says "explain".',
    },
    {
      kind: 'para',
      text: 'This is where the chapter hands you the tools and stops. You can now read a surge screen as a demand curve shifted right, a supply curve being climbed, and a rationing device in action. Adam Smith would have loved the sight of his invisible hand running on a phone. The riders still standing in the rain are why the argument continues. Both sentences are true; the model you now carry is what lets you hold them together.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Dynamic pricing',
          def: 'a rule that resets a price automatically as demand or supply conditions change, with no person approving each change',
        },
        {
          term: 'Surge pricing',
          def: 'dynamic pricing on a ride-hailing platform: the fare is multiplied above the base fare when waiting riders greatly outnumber nearby drivers',
        },
        {
          term: 'Base fare',
          def: 'the normal-time fare per ride before any multiplier is applied',
        },
        {
          term: 'Surge multiplier',
          def: 'the number by which the base fare is multiplied during a surge; 1.2 means the fare is twenty per cent above base',
        },
        {
          term: 'Excess demand',
          def: 'the amount by which quantity demanded exceeds quantity supplied at a given price; also called a shortage',
        },
        {
          term: 'Rationing by price',
          def: 'allocating a scarce good to those willing and able to pay the going price, rather than by queue or lottery',
        },
        {
          term: 'Movement along the supply curve',
          def: 'a change in quantity supplied caused by a change in the price itself, as opposed to a shift of the whole curve',
        },
        {
          term: 'Invisible hand',
          def: "Adam Smith's name for the way the self-interested choices of many buyers and sellers can coordinate an outcome none of them planned",
        },
        {
          term: 'Price gouging',
          def: 'raising prices sharply during an emergency to exploit buyers who have little choice',
        },
        {
          term: 'Market power',
          def: "a seller's ability to raise its price above the competitive level without losing all its customers",
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Rain shifts the demand curve for rides to the right and nothing else changes. Compared with the dry evening, in the new equilibrium the fare and the rides completed…',
          options: [
            'both rise',
            'the fare rises and the rides fall',
            'the fare falls and the rides rise',
            'both fall',
          ],
          answer: 0,
          explain:
            'The rightward demand shift raises the fare, and the higher fare calls drivers onto the road, so rides rise along the supply curve. A falling fare would need a supply shift; both falling would need demand to shift left.',
        },
        {
          q: 'The base fare is ₹150 and the rainy-evening fare is ₹180. The surge multiplier is…',
          options: ['0.83×', '1.2×', '1.5×', '20×'],
          answer: 1,
          explain:
            'The multiplier is the new fare divided by the base fare: $180/150 = 1.2$. The 0.83× option inverts the division, $150/180$; 20 is the percentage rise, not the multiple; 1.5× would mean a fare of ₹225.',
        },
        {
          q: 'When the fare rises from ₹150 to ₹180, drivers who were offline log on and complete more rides per hour. In curve language this is…',
          options: [
            'a rightward shift of the supply curve',
            'a movement along the supply curve',
            'a rightward shift of the demand curve',
            'a movement along the demand curve',
          ],
          answer: 1,
          explain:
            'The supply curve has not moved: the fare changed, so the market slides along it. A shifted supply curve would need a non-price change such as a bonus or cheaper fuel; the demand curve describes riders, not drivers.',
        },
        {
          q: 'With rainy-evening demand $Q_d = 2160 - 8P$ and supply $Q_s = 4P$, a cap holds the fare at ₹165. The shortage is…',
          options: [
            '0 rides per hour',
            '60 rides per hour',
            '180 rides per hour',
            '360 rides per hour',
          ],
          answer: 2,
          explain:
            'At ₹165 rides wanted are $2160 - 8 \\times 165 = 840$ and rides supplied are $4 \\times 165 = 660$, so the shortage is $840 - 660 = 180$. Zero would need a cap at ₹180 or above; 60 is the fall in rides completed; 360 is the shortage at the ₹150 base fare.',
        },
        {
          q: 'No official chooses the surge multiplier on a busy evening. The number that emerges is the result of…',
          options: [
            'a government notification fixed each morning',
            'a platform rule that reacts to waiting riders, and drivers who react to the fare',
            'a vote among the drivers on the road',
            'a random draw refreshed every few minutes',
          ],
          answer: 1,
          explain:
            'The platform sets a rule, not a number; the multiplier moves as the rule responds to excess demand, and the fare it produces pulls drivers onto the road. The other options replace an emergent price with a command or with chance.',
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
              q: 'At 6:00 PM on the assumed rainy evening of the timeline, 840 rides per hour are wanted at the ₹150 base fare, the fare shown is ₹170, and 680 rides are being completed. Split the extra riders into those who get a ride and those who do not, and check.',
              solution: [
                'Split the 240 extra riders into those served by new supply and those priced out.',
                'New supply: rides completed rise from 600 to 680, so $680 - 600 = 80$ extra riders get a car.',
                'Priced out: at ₹170 only 680 rides are wanted on the 6:00 PM demand curve, so $840 - 680 = 160$ riders drop out.',
                'Check: $80 + 160 = 240$, the whole of the extra demand at ₹150.',
                'Hence 80 extra riders are carried by new drivers and 160 are priced out.',
              ],
              answer: '80 served by new supply, 160 priced out; 80 + 160 = 240.',
              figures: [
                {
                  caption:
                    'The 240 extra riders at 6:00 PM, accounted for: 80 met by new drivers logging on and 160 priced out at the ₹170 fare (assumed numbers).',
                  svg: '<svg viewBox="0 0 560 180" width="100%" role="img" aria-label="A bar of 240 extra riders split into 80 met by new supply and 160 priced out at the higher fare (assumed numbers)."><text x="280" y="26" font-size="11" fill="#1e293b" text-anchor="middle">the 240 extra riders at 6:00 PM, accounted for (assumed)</text><text x="156" y="54" font-size="11" fill="#1e293b" text-anchor="middle">more rides supplied</text><text x="357" y="54" font-size="11" fill="#1e293b" text-anchor="middle">riders priced out at ₹170</text><rect x="90" y="64" width="132" height="40" fill="#2563eb"/><rect x="224" y="64" width="266" height="40" fill="#7c3aed"/><text x="156" y="89" font-size="11" fill="#ffffff" text-anchor="middle">80</text><text x="357" y="89" font-size="11" fill="#ffffff" text-anchor="middle">160</text><path d="M 90 116 V 122 H 490 V 116" fill="none" stroke="#1e293b" stroke-width="1.3"/><text x="290" y="140" font-size="11" fill="#1e293b" text-anchor="middle">240 more riders wanted a ride at the ₹150 fare</text></svg>',
                },
              ],
            },
            {
              q: 'Later in the evening the rain is easing, and demand has fallen to $Q_d = 1920 - 8P$. Supply is still $Q_s = 4P$ and the base fare is still ₹150. Find the equilibrium fare, the rides per hour, and the multiplier to two decimal places.',
              solution: [
                'Take the clearing condition: $1920 - 8P = 4P$.',
                'So $1920 = 12P$, and the fare is $P = 160$.',
                'Now the rides: $Q = 4 \\times 160 = 640$ per hour.',
                'The multiplier is $160/150 = 1.07$ to two decimal places.',
                'Hence ₹160 per ride, 640 rides per hour, multiplier about 1.07×.',
              ],
              answer: 'fare ₹160, rides 640 per hour, multiplier ≈ 1.07×.',
            },
            {
              q: 'On a quiet Sunday afternoon, take demand as $Q_d = 1200 - 8P$ with the same supply $Q_s = 4P$ and the same ₹150 base fare. Find the equilibrium fare, rides and multiplier, and say what the platform would show.',
              solution: [
                'Take the clearing condition: $1200 - 8P = 4P$.',
                'So $1200 = 12P$, and the fare is $P = 100$.',
                'Now the rides: $Q = 4 \\times 100 = 400$ per hour.',
                'The multiplier is $100/150 = 0.67$ to two decimal places — below one.',
                'Hence ₹100 per ride and 400 rides per hour; a multiplier below one shows up as discounts and off-peak fares, not a 0.67× tag.',
              ],
              answer: 'fare ₹100, rides 400 per hour, multiplier ≈ 0.67×.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Exam-style. The transport authority caps the surge multiplier at 1.1×, so the fare cannot exceed ₹165. With rainy-evening demand $Q_d = 2160 - 8P$ and supply $Q_s = 4P$, find the shortage at the capped fare and the rides completed, and compare with the uncapped outcome.',
              solution: [
                'Split the work: rides wanted at ₹165, then rides supplied, then the gap.',
                'Wanted: $2160 - 8 \\times 165 = 2160 - 1320 = 840$ rides per hour.',
                'Supplied: $4 \\times 165 = 660$ rides per hour, and the cap binds because ₹165 is below the ₹180 clearing fare.',
                'So the shortage is $840 - 660 = 180$ rides per hour and only 660 rides are completed.',
                'Compare: without the cap 720 rides are completed, so the cap removes $720 - 660 = 60$ rides per hour.',
                'Hence a shortage of 180 rides per hour and 660 rides completed, 60 fewer than 720.',
              ],
              answer: 'shortage 180 rides per hour; 660 rides completed, 60 fewer than 720.',
              figures: [
                {
                  caption:
                    'A 1.1× cap holds the fare at ₹165, below the ₹180 clearing fare E₁: rides wanted (840 per hour) exceed rides supplied (660), a shortage of 180 rides per hour (assumed numbers).',
                  svg: '<svg viewBox="0 0 600 345" width="100%" role="img" aria-label="With the fare capped at ₹165, rides wanted per hour are 840 and rides supplied are 660, a shortage of 180 rides per hour (assumed numbers)."><line x1="70" y1="290" x2="570" y2="290" stroke="#1e293b" stroke-width="1.6"/><polygon points="570,290 560,285.5 560,294.5" fill="#1e293b"/><line x1="70" y1="290" x2="70" y2="78" stroke="#1e293b" stroke-width="1.6"/><polygon points="70,78 65.5,88 74.5,88" fill="#1e293b"/><line x1="142" y1="246" x2="408" y2="83" stroke="#334155" stroke-width="2.2"/><line x1="416" y1="158" x2="185" y2="88" stroke="#2563eb" stroke-width="2.2"/><text x="418" y="86" font-size="12" fill="#334155">S</text><text x="424" y="164" font-size="12" fill="#2563eb">D₁</text><line x1="70" y1="145" x2="372" y2="145" stroke="#dc2626" stroke-width="2"/><text x="95" y="137" font-size="11" fill="#dc2626">fare cap ₹165 (1.1× surge)</text><text x="64" y="149" font-size="11" fill="#dc2626" text-anchor="end">₹165</text><line x1="308" y1="145" x2="308" y2="290" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="372" y1="145" x2="372" y2="290" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 3"/><circle cx="308" cy="145" r="3.5" fill="#334155" stroke="#ffffff" stroke-width="1.2"/><circle cx="372" cy="145" r="3.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.2"/><circle cx="329" cy="132" r="3.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.2"/><text x="321" y="122" font-size="11.5" fill="#1e293b" text-anchor="middle">E₁</text><line x1="313" y1="160" x2="367" y2="160" stroke="#dc2626" stroke-width="2"/><polygon points="312,160 322,155.5 322,164.5" fill="#dc2626"/><polygon points="368,160 358,155.5 358,164.5" fill="#dc2626"/><text x="340" y="177" font-size="11" fill="#dc2626" text-anchor="middle">shortage</text><text x="308" y="308" font-size="11" fill="#1e293b" text-anchor="middle">660</text><text x="372" y="308" font-size="11" fill="#1e293b" text-anchor="middle">840</text><text x="340" y="324" font-size="11" fill="#dc2626" text-anchor="middle">shortage = 840 − 660 = 180 rides per hour</text><text x="480" y="310" font-size="11" fill="#1e293b" text-anchor="middle">rides per hour</text><text transform="rotate(-90 24 195)" x="24" y="195" font-size="11" fill="#1e293b" text-anchor="middle">fare per ride (₹)</text></svg>',
                },
              ],
            },
            {
              q: 'Exam-style. Instead of a cap, the platform pays each driver a ₹30 bonus per peak ride from its own pocket, so drivers respond to the fare plus the bonus: supply becomes $Q_s = 4(P + 30)$. Rainy demand stays $Q_d = 2160 - 8P$. Find the fare riders pay, the rides completed, and what a driver receives per ride.',
              solution: [
                'Take the new clearing condition: $2160 - 8P = 4(P + 30)$.',
                'Expand the supply side: $4(P + 30) = 4P + 120$.',
                'So $2160 - 8P = 4P + 120$, hence $2040 = 12P$ and $P = 170$.',
                'Now the rides: $Q = 4 \\times (170 + 30) = 4 \\times 200 = 800$ per hour.',
                'So riders pay ₹170 — a multiplier of $170/150 \\approx 1.13$ — while a driver receives $170 + 30 = 200$ per ride.',
                'Hence riders pay less than the ₹180 of the no-bonus case, drivers earn more, and 800 rides are completed instead of 720.',
              ],
              answer: 'riders pay ₹170, 800 rides per hour, each driver receives ₹200 per ride.',
            },
            {
              q: 'Exam-style. Suppose the platform were forbidden to raise the fare at all, so it stays at ₹150 through the rain. Using $Q_d = 2160 - 8P$ and $Q_s = 4P$, compute the shortage, and explain three ways it would show up to riders other than as a money price.',
              solution: [
                'Compute rides wanted at ₹150: $2160 - 8 \\times 150 = 960$ per hour.',
                'Compute rides supplied at ₹150: $4 \\times 150 = 600$ per hour.',
                'So the shortage is $960 - 600 = 360$ rides per hour.',
                'Now, a shortage must be rationed somehow; without the fare it is rationed by waiting: long queues and no-cars-available screens.',
                'Or drivers ration it themselves: cancellations, and choosing which accepted ride to actually take.',
                'So some riders give up, hunt street taxis or pay informally off the app; the shortage merely moves.',
                'Hence a shortage of 360 rides per hour, rationed by waiting time and selection rather than by fare.',
              ],
              answer: 'shortage 360 rides per hour, rationed by queues, cancellations and waiting time instead of by fare.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter3: Chapter = {
  number: 3,
  slug: 'demand-and-supply',
  title: 'Demand and Supply: First Equilibrium',
  summary:
    'The demand curve\u2019s law with its movement-against-shift discipline; the supply curve the same way; equilibrium as the price that clears the market; surplus and shortage arithmetic; and the everyday market registers — the vegetable stall to the housing ledger.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
}
