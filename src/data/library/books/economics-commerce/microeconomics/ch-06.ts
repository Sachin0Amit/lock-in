import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 6: Monopoly
 *
 * LESSONS WRITTEN: 6.1 The Mark-Up Arithmetic, 6.2 The Deadweight Ledger, 6.3 Discrimination Degrees, 6.4 Regulation Remedies, 6.5 15-1 Why Monopolies Arise, 6.6 CASE STUDY: The Microsoft Case
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-mark-up-arithmetic',
  number: '6.1',
  title: 'The Mark-Up Arithmetic',
  concepts: [
    'marginal revenue of linear demand',
    'two-effects decomposition',
    'MR = MC optimum',
    'Lerner index',
    'markup and elasticity',
    'double-slope rule',
    'price maker versus price taker',
  ],
  objectives: [
    'Derive marginal revenue from a linear demand curve by differentiation and by the two-effects arithmetic',
    'Compute the monopolist quantity, price and profit from the MR = MC condition',
    'State the Lerner index and verify it numerically at a monopoly optimum',
    'Explain why the markup shrinks as demand grows more elastic, and why competition is the limiting case',
  ],
  prerequisites: ['micro-the-tangency-derived', 'micro-the-price-takers-condition'],
  blocks: [
    { kind: 'para', text: 'Chapter 5 solved the price-taker: the market quotes a price, the firm decides only how much to produce, and the answer was to produce where $P = MC$. A monopoly is the mirror image. One seller faces the entire downward-sloping demand curve for the good, so the price is no longer a given — it is a choice, and every choice of quantity drags a price along with it. This lesson does one job: the arithmetic of that choice. We derive marginal revenue two ways, solve for the profit-maximising price and quantity, and finish with the markup rule that ties price to cost through elasticity.' },
    { kind: 'heading', text: 'One Seller, One Demand Curve' },
    { kind: 'para', text: 'The word monopoly means one seller, but the economics is in the demand curve, not the headcount. The competitive firm of Chapter 5 faced a horizontal demand at the going price: any amount could be sold at that price, none above it. A monopolist faces the whole market demand curve, and it slopes down. To sell one more unit, the monopolist must lower the price — and under uniform pricing the price cut applies to every unit sold, not just the last one. That single fact drives everything else in this chapter.' },
    { kind: 'para', text: 'Put numbers on it. Let the market demand be $P = 100 - 2Q$. To sell 10 units the price must be $100 - 2(10) = 80$. To sell 11 units the price must fall to $100 - 2(11) = 78$ — and then all 11 units sell at 78, not just the eleventh. Selling more is a mixed blessing: the new unit brings cash in, while the price cut takes cash away from every unit sold before it.' },
    { kind: 'callout', tone: 'definition', title: 'Monopoly (Uniform Pricing)', text: 'A market is said to be a monopoly if it has a single seller of a good with no close substitute, so that the seller faces the entire downward-sloping demand curve and sets one price for all units. Thus, the monopolist is a price maker: it chooses a point on the demand curve rather than accepting a price from the market.' },
    { kind: 'para', text: 'Two pieces of vocabulary do the work. Revenue is $R = P \\times Q$; substituting the demand curve turns it into a function of quantity alone, $R = (100 - 2Q)Q$. Marginal revenue is the change in revenue when one more unit is sold. For the price-taker, marginal revenue was simply the price, because extra units never forced a price cut. For a monopolist it is not, and the gap between marginal revenue and price is the whole story of this lesson.' },
    {
      kind: 'terms',
      items: [
        { term: 'Monopoly', def: 'A market with one seller of a good with no close substitute; the seller faces the entire downward-sloping demand curve.' },
        { term: 'Uniform pricing', def: 'Selling every unit at one price, so a cut made to sell an extra unit applies to all units, old and new.' },
        { term: 'Price maker', def: 'A firm that faces the whole demand curve and chooses its price or quantity, rather than taking the price as given.' },
        { term: 'Revenue', def: 'Total receipts, $R = P \\times Q$; along a demand curve it depends on quantity alone.' },
        { term: 'Marginal revenue', def: 'The extra revenue from selling one more unit, $MR = \\Delta R / \\Delta Q$; it lies below the price whenever demand slopes down.' },
      ],
    },
    { kind: 'para', text: 'For example — the figure below shows them to scale — watch the two effects as this monopolist moves from 10 units to 11:' },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Gain on the new unit: the eleventh unit sells at the new price 78, adding $78 \\times 1 = 78$ to revenue.',
        'Loss on all old units: the price falls from 80 to 78, so each of the 10 existing units earns 2 less — a loss of $2 \\times 10 = 20$.',
        'Net effect: the step adds $78 - 20 = 58$ to revenue, well below the new price of 78.',
      ],
    },
    { kind: 'figure', caption: 'The two effects of selling one more unit under uniform pricing, on the demand curve P = 100 − 2Q. Moving from Q = 10 (price 80) to Q = 11 (price 78): the shaded gain rectangle adds 78 × 1 = 78 on the new unit, while the thin red strip subtracts (80 − 78) × 10 = 20 from the ten old units. The net change in revenue is +58. The price axis is broken at 70 so that the thin loss strip stays visible.', svg: '<svg viewBox="0 0 720 500" width="100%" role="img" aria-label="Two effects of selling one more unit: a gain rectangle of 78 on the eleventh unit and a loss strip of 20 on the ten old units, on the demand curve P = 100 minus 2Q"><rect x="80" y="293.3" width="400" height="21.4" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4"/><rect x="480" y="314.7" width="40" height="85.3" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><line x1="80" y1="400" x2="576" y2="400" stroke="#1e293b" stroke-width="1.6"/><polygon points="576,400 566,396.5 566,403.5" fill="#1e293b"/><line x1="80" y1="400" x2="80" y2="74" stroke="#1e293b" stroke-width="1.6"/><polygon points="80,74 76,84 84,84" fill="#1e293b"/><line x1="75" y1="378" x2="87" y2="370" stroke="#1e293b" stroke-width="1.4"/><line x1="75" y1="388" x2="87" y2="380" stroke="#1e293b" stroke-width="1.4"/><line x1="80" y1="400" x2="80" y2="406" stroke="#1e293b" stroke-width="1.2"/><line x1="280" y1="400" x2="280" y2="406" stroke="#1e293b" stroke-width="1.2"/><line x1="480" y1="400" x2="480" y2="406" stroke="#1e293b" stroke-width="1.2"/><line x1="520" y1="400" x2="520" y2="406" stroke="#1e293b" stroke-width="1.2"/><line x1="560" y1="400" x2="560" y2="406" stroke="#1e293b" stroke-width="1.2"/><line x1="74" y1="84" x2="80" y2="84" stroke="#1e293b" stroke-width="1.2"/><line x1="74" y1="186.7" x2="80" y2="186.7" stroke="#1e293b" stroke-width="1.2"/><line x1="74" y1="293.3" x2="80" y2="293.3" stroke="#1e293b" stroke-width="1.2"/><line x1="74" y1="314.7" x2="80" y2="314.7" stroke="#1e293b" stroke-width="1.2"/><line x1="80" y1="80" x2="560" y2="336" stroke="#1e293b" stroke-width="2.6"/><circle cx="480" cy="293.3" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><circle cx="520" cy="314.7" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><g font-family="sans-serif"><text x="216" y="116" font-size="12" fill="#1e293b" text-anchor="middle">D: P = 100 − 2Q</text><text x="280" y="308" font-size="11" fill="#dc2626" text-anchor="middle">Loss: −20 = (80 − 78) × 10 on the 10 old units</text><text x="280" y="345" font-size="13" fill="#1e293b" font-weight="bold" text-anchor="middle">ΔR = +78 − 20 = +58</text><text x="280" y="364" font-size="11.5" fill="#334155" text-anchor="middle">(= MR = 100 − 4Q at Q = 10.5)</text><text x="528" y="358" font-size="13" fill="#2563eb" font-weight="bold">Gain: +78</text><text x="528" y="376" font-size="11.5" fill="#1e293b">= 78 × 1 on the new unit</text><text x="80" y="420" font-size="11.5" fill="#1e293b" text-anchor="middle">0</text><text x="280" y="420" font-size="11.5" fill="#1e293b" text-anchor="middle">5</text><text x="480" y="420" font-size="11.5" fill="#2563eb" font-weight="bold" text-anchor="middle">10</text><text x="520" y="420" font-size="11.5" fill="#2563eb" font-weight="bold" text-anchor="middle">11</text><text x="560" y="420" font-size="11.5" fill="#1e293b" text-anchor="middle">12</text><text x="70" y="88" font-size="11.5" fill="#1e293b" text-anchor="end">100</text><text x="70" y="190.7" font-size="11.5" fill="#1e293b" text-anchor="end">90</text><text x="70" y="297.3" font-size="11.5" fill="#1e293b" font-weight="bold" text-anchor="end">80</text><text x="70" y="318.7" font-size="11.5" fill="#dc2626" font-weight="bold" text-anchor="end">78</text><text x="70" y="404" font-size="11.5" fill="#1e293b" text-anchor="end">70</text><text x="320" y="448" font-size="12.5" fill="#1e293b" text-anchor="middle">Quantity Q (units)</text><text x="26" y="240" font-size="12.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 240)">Price P</text></g></svg>' },
    { kind: 'para', text: 'The figure makes the asymmetry visible. The gain rectangle is tall but only one unit wide; the loss strip is razor-thin in price but ten units wide. Which effect wins depends on where you stand: at $Q = 10$ the gain of 78 swamps the loss of 20. Further along, the price is lower and the pile of old units is bigger, so the gain shrinks and the loss grows — marginal revenue falls on both counts.' },
    { kind: 'heading', text: 'Deriving Marginal Revenue Step by Step' },
    { kind: 'para', text: 'Compress the two effects into one function. Revenue along the demand curve is $R = 100Q - 2Q^2$, and marginal revenue is the rate at which revenue changes as quantity changes. The derivation is two lines of algebra, checked afterwards by the two-effects bookkeeping.' },
    { kind: 'para', text: 'The shape of the answer is worth anticipating. MR must start where demand starts: at $Q = 0$ there are no old units to suffer a price cut, so the first unit earns the full price. And MR must fall faster than demand, because each extra unit both lowers the price earned on itself and enlarges the pile of old units that feel the cut. Both will be confirmed.' },
    {
      kind: 'derivation',
      title: 'Marginal Revenue from a Linear Demand',
      statement: 'Derive the marginal revenue that goes with the demand curve $P = 100 - 2Q$.',
      steps: [
        { label: 'Write revenue as a function of quantity', formula: 'R = P \\times Q = (100 - 2Q)Q = 100Q - 2Q^{2}', explanation: 'Substitute the demand curve into $R = P \\times Q$ so that revenue depends on $Q$ alone.' },
        { label: 'Differentiate', formula: 'MR = \\frac{dR}{dQ} = 100 - 4Q', explanation: 'The derivative of $100Q$ is $100$; the derivative of $-2Q^2$ is $-4Q$. This slope is the extra revenue of the next unit in the smooth limit.' },
        { label: 'State the result', formula: 'MR = 100 - 4Q', explanation: 'Same intercept as demand, but MR falls by 4 per unit of $Q$ while demand falls by only 2.' },
      ],
      result: 'The marginal revenue of $P = 100 - 2Q$ is $MR = 100 - 4Q$.',
    },
    { kind: 'equation', latex: 'R = 100Q - 2Q^{2}', note: 'Revenue along the demand curve; MR is its slope with respect to Q.' },
    {
      kind: 'example',
      title: 'Check the formula against the two effects, from Q = 10 to Q = 11',
      steps: [
        'Set up: revenue is $R = 100Q - 2Q^2$.',
        'At $Q = 10$: $R = 1000 - 200 = 800$.',
        'At $Q = 11$: $R = 1100 - 242 = 858$.',
        'Take the change: $\\Delta R = 858 - 800 = 58$.',
        'Check against the two effects: $78 - 20 = 58$, so the totals and the decomposition agree exactly.',
        'Check against the formula: $MR = 100 - 4(10.5) = 58$ at the midpoint of the step. Hence all three routes give 58.',
      ],
      answer: '$\\Delta R = 58$, matching both the two-effects arithmetic and $MR = 100 - 4Q$.',
    },
    { kind: 'para', text: 'One honest detail: because revenue contains a squared term, the change over a full unit — 58 — equals the smooth MR at the midpoint of the step, $Q = 10.5$, not at its left edge. As the step shrinks, the distinction vanishes; MR at a point is the limit of the two-effects arithmetic.' },
    {
      kind: 'table',
      caption: 'Revenue and marginal revenue along the demand curve P = 100 − 2Q. Revenue peaks exactly where MR hits zero.',
      head: ['Q', 'P = 100 − 2Q', 'R = 100Q − 2Q²', 'MR = 100 − 4Q'],
      rows: [
        ['0', '100', '0', '100'],
        ['5', '90', '450', '80'],
        ['10', '80', '800', '60'],
        ['15', '70', '1050', '40'],
        ['20', '60', '1200', '20'],
        ['25', '50', '1250', '0'],
      ],
    },
    { kind: 'para', text: 'Read down the MR column: it hits zero at $Q = 25$, and that is precisely where revenue peaks at 1250. Beyond it MR is negative — at $Q = 30$, revenue has slid back to 1200 — because the price cut on old units outweighs the price of the new one. Any monopolist with a positive marginal cost therefore stops short of $Q = 25$; where it stops is next.' },
    { kind: 'heading', text: 'The Optimum: Set MR Equal to MC' },
    { kind: 'para', text: 'The marginal logic is Chapter 5\'s logic with one substitution. If $MR > MC$, the next unit adds more to revenue than to cost, so sell it. If $MR < MC$, the last unit cost more than it brought in, so cut back. The profit-maximising monopolist produces where marginal revenue equals marginal cost. Note carefully: it is MR, not price, that must equal MC — the condition $P = MC$ belongs to the price-taker, not to the price maker.' },
    { kind: 'para', text: 'Take marginal cost as flat at $MC = 20$ per unit, which suits a firm operating well inside its capacity. The demand curve supplies the price once the quantity is chosen, so the calculation runs in order: MR = MC pins down the quantity, and the demand curve converts the quantity into the price. The figure below assembles the whole picture.' },
    {
      kind: 'derivation',
      title: 'The Monopoly Optimum',
      statement: 'With demand $P = 100 - 2Q$ and constant $MC = 20$, find the profit-maximising quantity, price and profit.',
      steps: [
        { label: 'Impose the first-order condition', formula: 'MR = MC: \\quad 100 - 4Q = 20', explanation: 'MR falls in $Q$ while MC is flat, so the two lines cross exactly once.' },
        { label: 'Solve for quantity', formula: '4Q = 80 \\Rightarrow Q^{*} = 20', explanation: 'Rearrange; this is the profit-maximising output.' },
        { label: 'Read the price off the demand curve', formula: 'P^{*} = 100 - 2(20) = 60', explanation: 'Demand, not MR, sets the price buyers actually pay for the 20 units.' },
        { label: 'Compute profit', formula: '\\pi = (P^{*} - MC) \\times Q^{*} = (60 - 20) \\times 20 = 800', explanation: 'With constant MC, each unit earns $P^{*} - MC = 40$, and 20 units are sold.' },
      ],
      result: '$Q^{*} = 20$, $P^{*} = 60$, and profit $= (60 - 20) \\times 20 = 800$.',
    },
    { kind: 'figure', caption: 'The monopoly optimum for P = 100 − 2Q with constant marginal cost MC = 20. MR = MC fixes the monopoly quantity Q = 20 (open circle where the MR curve meets MC); the demand curve turns that quantity into the price P = 60 (green point). The shaded rectangle is profit = (60 − 20) × 20 = 800. The teal point (40, 20) marks the competitive outcome, where the demand curve meets MC — twice the quantity at one-third of the price.', svg: '<svg viewBox="0 0 640 480" width="100%" role="img" aria-label="Monopoly optimum diagram: demand P = 100 minus 2Q, marginal revenue 100 minus 4Q, flat MC = 20, monopoly point at Q = 20 and P = 60 with profit rectangle 800, and competitive point at Q = 40, P = 20"><rect x="70" y="190" width="216" height="160" fill="#e2e8f0" fill-opacity="0.85"/><line x1="70" y1="430" x2="620" y2="430" stroke="#1e293b" stroke-width="1.6"/><polygon points="620,430 610,426 610,434" fill="#1e293b"/><line x1="70" y1="430" x2="70" y2="24" stroke="#1e293b" stroke-width="1.6"/><polygon points="70,24 66,34 74,34" fill="#1e293b"/><line x1="178" y1="430" x2="178" y2="436" stroke="#1e293b" stroke-width="1.2"/><line x1="286" y1="430" x2="286" y2="436" stroke="#1e293b" stroke-width="1.2"/><line x1="394" y1="430" x2="394" y2="436" stroke="#1e293b" stroke-width="1.2"/><line x1="502" y1="430" x2="502" y2="436" stroke="#1e293b" stroke-width="1.2"/><line x1="610" y1="430" x2="610" y2="436" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="110" x2="70" y2="110" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="190" x2="70" y2="190" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="270" x2="70" y2="270" stroke="#1e293b" stroke-width="1.2"/><line x1="64" y1="350" x2="70" y2="350" stroke="#1e293b" stroke-width="1.2"/><line x1="286" y1="190" x2="286" y2="430" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70" y1="190" x2="286" y2="190" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="502" y1="350" x2="502" y2="430" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="70" y1="30" x2="610" y2="430" stroke="#1e293b" stroke-width="2.6"/><line x1="70" y1="30" x2="340" y2="430" stroke="#7c3aed" stroke-width="2.6"/><line x1="70" y1="350" x2="610" y2="350" stroke="#dc2626" stroke-width="2.6"/><circle cx="286" cy="350" r="5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.4"/><circle cx="286" cy="190" r="5.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.6"/><circle cx="502" cy="350" r="5.5" fill="#334155" stroke="#ffffff" stroke-width="1.6"/><line x1="280" y1="358" x2="274" y2="396" stroke="#d97706" stroke-width="1.2"/><g font-family="sans-serif"><text x="160" y="70" font-size="12" fill="#1e293b">D: P = 100 − 2Q</text><text x="158" y="136" font-size="12" fill="#7c3aed">MR = 100 − 4Q</text><text x="470" y="342" font-size="12" fill="#dc2626" text-anchor="end">MC = 20</text><text x="300" y="180" font-size="12" fill="#2563eb" font-weight="bold">Monopoly (20, 60)</text><text x="512" y="322" font-size="11.5" fill="#334155" font-weight="bold">Competitive</text><text x="512" y="338" font-size="11.5" fill="#334155">(40, 20)</text><text x="272" y="412" font-size="11.5" fill="#7c3aed" text-anchor="end">MR = MC</text><text x="160" y="268" font-size="13" fill="#1e293b" font-weight="bold" text-anchor="middle">Profit = 800</text><text x="160" y="288" font-size="11.5" fill="#1e293b" text-anchor="middle">= (60 − 20) × 20</text><text x="178" y="448" font-size="11.5" fill="#1e293b" text-anchor="middle">10</text><text x="286" y="448" font-size="11.5" fill="#2563eb" font-weight="bold" text-anchor="middle">20</text><text x="394" y="448" font-size="11.5" fill="#1e293b" text-anchor="middle">30</text><text x="502" y="448" font-size="11.5" fill="#334155" font-weight="bold" text-anchor="middle">40</text><text x="610" y="448" font-size="11.5" fill="#1e293b" text-anchor="middle">50</text><text x="60" y="34" font-size="11.5" fill="#1e293b" text-anchor="end">100</text><text x="60" y="114" font-size="11.5" fill="#1e293b" text-anchor="end">80</text><text x="60" y="194" font-size="11.5" fill="#2563eb" font-weight="bold" text-anchor="end">60</text><text x="60" y="274" font-size="11.5" fill="#1e293b" text-anchor="end">40</text><text x="60" y="354" font-size="11.5" fill="#1e293b" text-anchor="end">20</text><text x="340" y="470" font-size="12.5" fill="#1e293b" text-anchor="middle">Quantity Q (units)</text><text x="26" y="235" font-size="12.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 235)">Price P</text></g></svg>' },
    {
      kind: 'example',
      title: 'The competitive benchmark on the same curves',
      steps: [
        'Set price equal to marginal cost: $100 - 2Q = 20$.',
        'Solve: $2Q = 80$, so $Q_c = 40$.',
        'The price is $P_c = 20$, which is marginal cost itself.',
        'Profit $= (20 - 20) \\times 40 = 0$: competition leaves no margin above cost.',
        'Hence the same demand curve delivers twice the quantity (40 against 20) at one-third of the price (20 against 60).',
      ],
      answer: '$Q_c = 40$, $P_c = 20$, and zero profit above cost.',
    },
    { kind: 'para', text: 'Both points sit on the same demand curve in the figure, and the gap between them is the economics of monopoly. The monopolist sells half the competitive quantity at triple the price, converting buyers\' surplus into 800 of profit. The signature of monopoly is that price exceeds marginal cost: the good is priced above what it costs society to produce at the margin, so some buyers who value a unit above its cost are priced out. The deadweight triangle between $Q = 20$ and $Q = 40$ belongs to a later lesson.' },
    { kind: 'callout', tone: 'warn', title: 'Two Classic Traps', text: 'First, never write $P = MC$ for a monopolist: on these curves that yields the competitive answer, $Q = 40$, with zero profit. Second, never maximise revenue: revenue peaks at $Q = 25$ where $MR = 0$, the price there is 50, and profit is $(50 - 20) \\times 25 = 750$ — fifty short of the true optimum 800. Profit, not revenue, is the objective.' },
    { kind: 'heading', text: 'The Markup Rule: What Elasticity Permits' },
    { kind: 'para', text: 'The condition MR = MC contains a general result worth extracting once. Marginal revenue can be rewritten in terms of price and elasticity, and once it is, the monopoly optimum becomes a rule for the markup of price over marginal cost — a rule in which elasticity does all the talking.' },
    { kind: 'para', text: 'Recall that the point elasticity of demand at a price–quantity pair is $|E| = |dQ/dP| \\times P/Q$: it measures how strongly quantity responds to a small change in price. Elastic demand means $|E| > 1$; inelastic means $|E| < 1$. Keep that scale at hand.' },
    {
      kind: 'derivation',
      title: 'The Lerner Index',
      statement: 'Derive the markup rule that holds at any monopoly optimum, starting from MR written in elasticity form.',
      steps: [
        { label: 'Express MR with price and elasticity', formula: 'MR = \\frac{d(PQ)}{dQ} = P + Q\\frac{dP}{dQ} = P(1 - \\frac{1}{|E|})', explanation: 'The extra unit earns $P$ but pushes the price down on every unit; $Q(dP/dQ)/P = -1/|E|$ along a demand curve.' },
        { label: 'Impose the optimum', formula: 'P(1 - \\frac{1}{|E|}) = MC', explanation: 'Substitute the MR = MC condition of the previous section.' },
        { label: 'Rearrange', formula: 'P - MC = \\frac{P}{|E|} \\Rightarrow \\frac{P - MC}{P} = \\frac{1}{|E|}', explanation: 'Move MC across and divide by P; the left side is the markup as a share of the price.' },
      ],
      result: 'At any monopoly optimum, $\\frac{P - MC}{P} = \\frac{1}{|E|}$ — the Lerner index.',
    },
    { kind: 'formula', name: 'Lerner index (markup rule)', latex: '\\frac{P - MC}{P} = \\frac{1}{|E|}', note: 'Holds at the monopoly optimum: the markup share of price is the reciprocal of demand elasticity at that point.' },
    { kind: 'formula', name: 'Pricing form of the markup rule', latex: 'P = \\frac{MC}{1 - \\frac{1}{|E|}}', note: 'The Lerner index rearranged for price; usable only where demand is elastic, $|E| > 1$, and it returns $P = MC$ as $|E|$ grows without bound.' },
    {
      kind: 'example',
      title: 'Verify the Lerner index at the optimum Q = 20',
      steps: [
        'Point elasticity: $|E| = |dQ/dP| \\times P/Q$ evaluated at $(Q, P) = (20, 60)$.',
        'From $P = 100 - 2Q$, $dQ/dP = -1/2$, so $|dQ/dP| = 0.5$.',
        'So $|E| = 0.5 \\times 60/20 = 1.5$.',
        'Lerner prediction: the markup share is $1/1.5 = 2/3 \\approx 0.667$.',
        'Direct check: $(60 - 20)/60 = 40/60 \\approx 0.667$. Hence the rule verifies exactly at the optimum.',
      ],
      answer: '$|E| = 1.5$, and the markup share $1/1.5 = 0.667$ equals $(60 - 20)/60$.',
    },
    { kind: 'para', text: 'A word on method. The point formula gives $|E| = 1.5$ exactly at $Q = 20$. A one-unit arc from $Q = 20$ to $Q = 21$, price falling from 60 to 58, computed by the midpoint method gives $0.5 \\times 59/20.5 \\approx 1.44$ — close, and converging to 1.5 as the step shrinks. Quote the point value unless a question explicitly asks for an arc.' },
    { kind: 'para', text: 'Now read the rule as a permission slip. The monopolist would love to charge any price it can name; the demand curve permits a markup of exactly $1/|E|$ of the price. Where demand is nearly vertical — inelastic, with $|E|$ barely above 1 — the fraction $1/|E|$ is close to 1: nearly the whole price can be markup. Where buyers are footloose and $|E|$ is large, $1/|E|$ is close to zero and price is pinned to marginal cost. In the limit, as $|E| \\to \\infty$, the demand curve is effectively flat and the rule returns $P = MC$: perfect competition, the Chapter 5 world, is the limiting case of monopoly.' },
    { kind: 'callout', tone: 'insight', title: 'Elasticity Measures Escape Routes', text: 'The deeper reading of $(P - MC)/P = 1/|E|$: monopoly power is not about size or malice, it is about facing an inelastic demand. Elasticity measures how easily buyers escape — to substitutes, to other sellers, or to doing without. Many escape routes squeeze the markup toward zero; their absence is what lets price drift far above cost.' },
    {
      kind: 'table',
      caption: 'The markup shrinks as elasticity rises; marginal cost is 20 throughout, so the last row is the competitive price.',
      head: ['Elasticity ∣E∣ at the optimum', 'Markup share 1/∣E∣', 'Price P = MC/(1 − 1/∣E∣)', 'Markup P − MC'],
      rows: [
        ['1.2', '0.833', '120', '100'],
        ['1.5', '0.667', '60', '40'],
        ['2', '0.5', '40', '20'],
        ['5', '0.2', '25', '5'],
        ['∞', '0', '20', '0'],
      ],
    },
    { kind: 'para', text: 'Walk down the table: as elasticity rises from 1.2 to infinity, the optimal price collapses from 120 to 20 — the competitive price — and the markup share from 0.833 to 0. Our monopolist, with $|E| = 1.5$, sits near the inelastic end, which is why its price is three times its marginal cost.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-Style Notes', text: 'Markup questions are routine in exam-style papers: given $|E|$ and MC, invert the rule as $P = MC/(1 - 1/|E|)$. Also remember the inelasticity trap: where $|E| < 1$, the expression $MR = P(1 - 1/|E|)$ is negative, so no firm with $MC \\ge 0$ ever operates there — a monopolist on the inelastic stretch always raises price until elasticity exceeds one.' },
    { kind: 'callout', tone: 'historical', title: 'Abba Lerner, 1934', text: 'The index is named for Abba P. Lerner, who proposed it in 1934 in the journal Economica as a measure of the deviation of price from marginal cost. It remains the standard yardstick of monopoly power in industrial organisation because it needs only two numbers, price and marginal cost.' },
    { kind: 'heading', text: 'Why MR Falls Twice as Fast' },
    { kind: 'para', text: 'Look again at the optimum figure above: demand and MR leave the price axis from the same point, 100, but MR dives to zero at $Q = 25$ while demand does not reach zero until $Q = 50$. That is no accident. Any linear demand $P = a - bQ$ produces revenue $aQ - bQ^2$, and the slope of that revenue is $a - 2bQ$.' },
    { kind: 'para', text: 'The two-effects story explains the doubling. At $Q = 0$ there are no old units, so the loss effect is absent and MR equals the price — both curves share one intercept. As quantity grows, the price effect (the intercept $a$ wearing down at rate $b$) is compounded by the pile effect ($b$ more lost per old unit, on a pile that keeps growing), and together they drag MR down at rate $2b$.' },
    {
      kind: 'derivation',
      title: 'The Double-Slope Rule',
      statement: 'For a general linear demand, derive MR and compare its slope with the slope of demand.',
      steps: [
        { label: 'Form revenue', formula: 'R = (a - bQ)Q = aQ - bQ^{2}', explanation: 'Substitute the linear demand into $R = P \\times Q$.' },
        { label: 'Differentiate', formula: 'MR = \\frac{dR}{dQ} = a - 2bQ', explanation: 'The linear term contributes $a$; the squared term contributes $-2bQ$.' },
        { label: 'Compare the two lines', formula: 'D: a - bQ \\qquad MR: a - 2bQ', explanation: 'Same intercept $a$; the slope of MR is twice the slope of demand.' },
      ],
      result: 'For $P = a - bQ$, $MR = a - 2bQ$: same intercept, twice the slope, so MR reaches zero at half the quantity at which demand does.',
    },
    { kind: 'formula', name: 'Marginal revenue of linear demand', latex: 'MR = a - 2bQ', note: 'For $P = a - bQ$; MR hits zero at half the quantity at which demand hits zero.' },
    { kind: 'para', text: 'Verify on this lesson\'s numbers at the two checkpoints. At $Q = 0$: demand is 100 and MR is 100 — they coincide, the no-old-units case. At $Q = 20$: demand is $100 - 40 = 60$, but MR is $100 - 80 = 20$; starting from the shared intercept, demand has fallen 40 while MR has fallen 80 — exactly twice as far. Geometrically, at every price height the MR curve lies horizontally halfway between the price axis and the demand curve, which is why its quantity intercept, 25, is half of demand\'s, 50.' },
    {
      kind: 'terms',
      items: [
        { term: 'Lerner index', def: 'The ratio $(P - MC)/P$; at a monopoly optimum it equals $1/|E|$. It is zero under competition and rises as demand grows inelastic.' },
        { term: 'Markup', def: 'The amount $P - MC$ by which price exceeds marginal cost; its share of the price is $1/|E|$ at the optimum.' },
        { term: 'Point elasticity', def: 'The elasticity $|E| = |dQ/dP| \\times P/Q$ evaluated at a single point of the demand curve.' },
        { term: 'Inelastic stretch', def: 'The portion of the demand curve where $|E| < 1$; MR is negative there, so a seller with positive MC never operates on it.' },
        { term: 'Double-slope rule', def: 'For linear demand $P = a - bQ$, the marginal revenue $MR = a - 2bQ$ has the same intercept and twice the slope.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'For the demand curve $P = 100 - 2Q$, marginal revenue at $Q = 10$ is',
          options: ['80', '60', '40', '20'],
          answer: 1,
          explain: '$MR = 100 - 4Q = 100 - 40 = 60$. The value 80 is the price at $Q = 10$, not the marginal revenue — the price cut on the ten old units eats the difference. The value 40 is how far the demand price has fallen over ten units, $2 \\times 10$, and 20 is the marginal cost used later; neither is MR.',
        },
        {
          q: 'With $MC = 20$ and demand $P = 100 - 2Q$, the monopolist produces',
          options: ['40 units', '25 units', '20 units', '10 units'],
          answer: 2,
          explain: '$MR = MC$ gives $100 - 4Q = 20$, so $Q = 20$. The choice 40 comes from $P = MC$, the competitive condition. The choice 25 sets $MR = 0$ and maximises revenue, not profit. At 10 units, $MR = 60$ far exceeds $MC = 20$, so the firm should expand.',
        },
        {
          q: 'At its optimum a monopolist faces demand elasticity $|E| = 2$. Its Lerner index, $(P - MC)/P$, equals',
          options: ['2', '0.5', '1', '0.25'],
          answer: 1,
          explain: 'The index is $1/|E| = 1/2 = 0.5$. The value 2 is the elasticity itself, not its reciprocal. The value 1 would require $|E| = 1$, where $MR = 0$ and no firm with positive marginal cost would operate. The value 0.25 would require $|E| = 4$.',
        },
        {
          q: 'A monopolist discovers that its current output sits where demand is inelastic, $|E| < 1$. The profit-maximising response is to',
          options: ['raise the price and sell less', 'lower the price and sell more', 'leave price and output unchanged', 'shut down immediately'],
          answer: 0,
          explain: 'Where $|E| < 1$, $MR = P(1 - 1/|E|)$ is negative: one more unit lowers total revenue, so cutting back raises revenue and saves cost at the same time — raise the price. Lowering price would add units with negative MR. Standing still leaves MR negative, which cannot equal a positive MC. Shutting down is not implied: after raising the price the firm lands where $|E| > 1$ and may earn healthy profit.',
        },
        {
          q: 'If a linear demand curve is $P = 60 - 2Q$, its marginal revenue is',
          options: ['MR = 60 − 2Q', 'MR = 60 − 4Q', 'MR = 30 − 2Q', 'MR = 60 − Q'],
          answer: 1,
          explain: 'The double-slope rule converts $P = a - bQ$ into $MR = a - 2bQ$; with $a = 60$ and $b = 2$ this is $MR = 60 - 4Q$. The first option is the demand curve itself; the third halves the intercept; the fourth halves the slope instead of doubling it.',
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
              q: 'A monopolist faces the demand curve $P = 120 - 3Q$ and has constant marginal cost $MC = 30$ per unit. Find its marginal revenue, its optimum quantity and price, and its profit.',
              solution: [
                'Write revenue: $R = (120 - 3Q)Q = 120Q - 3Q^2$.',
                'Differentiate: $MR = 120 - 6Q$, the double-slope rule at work.',
                'Impose $MR = MC$: $120 - 6Q = 30$, so $6Q = 90$.',
                'Hence $Q^{*} = 15$.',
                'Read the price off the demand curve: $P^{*} = 120 - 3(15) = 75$.',
                'So profit $= (75 - 30) \\times 15 = 45 \\times 15 = 675$.',
              ],
              answer: '$MR = 120 - 6Q$; optimum $Q^{*} = 15$, $P^{*} = 75$, profit $= 675$.',
            },
            {
              q: 'For the monopoly in the previous question, compute the elasticity of demand at the optimum and verify the Lerner index.',
              solution: [
                'Take the point elasticity: $|E| = |dQ/dP| \\times P/Q$ at $(Q, P) = (15, 75)$.',
                'From $P = 120 - 3Q$, $dQ/dP = -1/3$, so $|dQ/dP| = 1/3$.',
                'So $|E| = (1/3) \\times 75/15 = 75/45 = 5/3 \\approx 1.67$.',
                'Lerner prediction: the markup share is $1/|E| = 3/5 = 0.6$.',
                'Check: $(75 - 30)/75 = 45/75 = 0.6$. Hence the index verifies.',
              ],
              answer: '$|E| = 5/3 \\approx 1.67$, and the markup share 0.6 equals both $1/|E|$ and $(75 - 30)/75$.',
            },
            {
              q: 'For the demand curve $P = 120 - 3Q$, verify the two-effects arithmetic for the move from $Q = 10$ to $Q = 11$, and check it against the marginal revenue formula.',
              solution: [
                'Old price: $P(10) = 120 - 30 = 90$; new price: $P(11) = 120 - 33 = 87$.',
                'Gain on the new unit: $87 \\times 1 = 87$.',
                'Loss on the ten old units: $(90 - 87) \\times 10 = 30$.',
                'So $\\Delta R = 87 - 30 = 57$.',
                'Check with totals: $R(10) = 1200 - 300 = 900$ and $R(11) = 1320 - 363 = 957$, so $\\Delta R = 957 - 900 = 57$.',
                'Check with the formula: $MR = 120 - 6(10.5) = 57$ at the midpoint of the step. Hence all three routes agree.',
              ],
              answer: '$\\Delta R = 57 = 87 - 30$, matching $MR = 120 - 6Q$ at $Q = 10.5$.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An exam-style question: a firm with constant $MC = 10$ faces demand elasticity $|E| = 2.5$ at its profit-maximising price. Find the price, the markup in money, and the markup as a share of the price.',
              solution: [
                'Invert the Lerner rule: $P = MC/(1 - 1/|E|)$.',
                'Take $1/|E| = 1/2.5 = 0.4$.',
                'So $P = 10/(1 - 0.4) = 10/0.6 \\approx 16.7$.',
                'Markup in money: $P - MC \\approx 16.7 - 10 = 6.7$.',
                'Check the share: $6.7/16.7 = 0.4 = 1/|E|$. Hence consistent.',
              ],
              answer: '$P \\approx 16.7$, markup $\\approx 6.7$, markup share $= 0.4 = 1/|E|$.',
            },
            {
              q: 'Show that no monopolist with a positive marginal cost ever produces on the inelastic stretch of its demand curve.',
              solution: [
                'Start from marginal revenue in elasticity form: $MR = P(1 - 1/|E|)$.',
                'Where $|E| < 1$, the bracket $1 - 1/|E|$ is negative.',
                'So $MR < 0$: selling one more unit lowers total revenue.',
                'Since $MC > 0$, the condition $MR = MC$ cannot hold while MR is negative.',
                'Hence the optimum always lies on the elastic stretch, where $|E| > 1$.',
              ],
              answer: 'On the inelastic stretch MR is negative while MC is positive, so the optimum requires $|E| > 1$.',
            },
            {
              q: 'For this lesson\'s curves, $P = 100 - 2Q$ with $MC = 20$, collect the three outcomes — monopoly optimum, competitive outcome, revenue-maximising output — and rank the profits.',
              solution: [
                'Monopoly: $MR = MC$ gives $Q^{*} = 20$, $P^{*} = 60$, and profit $(60 - 20) \\times 20 = 800$.',
                'Competition: $P = MC$ gives $100 - 2Q = 20$, so $Q_c = 40$, $P_c = 20$, and profit $(20 - 20) \\times 40 = 0$.',
                'Revenue maximum: $MR = 0$ at $Q = 25$, where the price is 50 and profit is $(50 - 20) \\times 25 = 750$.',
                'Rank: 800 for the monopolist, 750 for the revenue chaser, 0 for the competitive firm.',
                'Hence chasing revenue instead of profit costs 50.',
              ],
              answer: 'Profits rank 800 (monopoly) > 750 (revenue maximum) > 0 (competition).',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-the-deadweight-ledger',
  number: '6.2',
  title: 'The Deadweight Ledger',
  concepts: [
    'consumer surplus',
    'producer surplus',
    'deadweight loss',
    'transfer versus destruction',
    'lost trades',
    'rent-seeking',
    'allocative efficiency',
    'natural monopoly',
  ],
  objectives: [
    'Compute consumer surplus and producer surplus for a monopoly and for the competitive benchmark on a linear demand curve',
    'Split the monopoly loss of consumer surplus into the transfer and the deadweight loss, and verify the two add up',
    'Explain the deadweight loss as the surplus of mutually beneficial trades that monopoly pricing prevents',
    'Keep the transfer and the deadweight loss apart in words, numbers and diagrams',
    'Describe rent-seeking as a social cost of monopoly beyond the measured triangle',
  ],
  prerequisites: ['micro-the-mark-up-arithmetic'],
  blocks: [
    { kind: 'heading', text: 'Where Lesson 6.1 Left the Numbers' },
    {
      kind: 'para',
      text: 'Lesson 6.1 ended with two prices on one market. Demand is $P = 100 - 2Q$, marginal cost is a flat ₹20, and there are no fixed costs. The monopolist equates marginal revenue with marginal cost: $Q = 20$ units at $P = 60$, profit $(60 - 20) \\times 20 = 800$ rupees. Competition with the same cost prices at marginal cost: $P = 20$, $Q = 40$. Same buyers, same technology: half the output at three times the price.',
    },
    {
      kind: 'para',
      text: 'This lesson changes the question: not how the monopolist chooses, but who ends up with what, and how much of that matters to society. The tool is a ledger: consumer surplus records what buyers gain, producer surplus what the seller gains. Lay the monopoly column beside the competition column and ₹1,200 of consumer surplus disappears — ₹800 of it merely changes hands, ₹400 evaporates. That ₹400 is the deadweight loss, the number every remedy in this book is aimed at.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why Keep a Ledger',
      text: 'A single number cannot say the two things that matter about monopoly: who lost, and whether the loss was a movement or a destruction. A ledger can: every rupee below is tagged kept, moved or destroyed, and the tags decide what policy should do.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Consumer surplus', def: 'Willingness to pay minus the price paid, over the units sold; the area between demand and the price line.' },
        { term: 'Producer surplus', def: 'Price received minus marginal cost, over the units sold; with constant marginal cost and no fixed cost, equal to profit.' },
        { term: 'Total surplus', def: 'Consumer surplus plus producer surplus: the market pie society receives.' },
        { term: 'Deadweight loss', def: 'Surplus destroyed because mutually beneficial trades do not occur; the triangle over the unserved units.' },
        { term: 'Transfer', def: 'A movement of surplus between parties that leaves the total unchanged, such as the monopoly profit rectangle.' },
        { term: 'Rent-seeking', def: 'Spending real resources — lobbying, licence-chasing, litigation — to win or keep market power.' },
        { term: 'Allocative efficiency', def: 'Producing every unit valued above its marginal cost and no others.' },
        { term: 'Marginal-cost pricing', def: 'Setting price equal to marginal cost; the competitive benchmark.' },
        { term: 'Natural monopoly', def: 'An industry one firm can serve at lower average cost than two or more could; the next lesson\'s subject.' },
        { term: 'Welfare economics', def: 'The study of market outcomes by total surplus and its distribution.' },
      ],
    },
    { kind: 'heading', text: 'Consumer Surplus Under Two Regimes' },
    {
      kind: 'para',
      text: 'The demand curve is a queue of willingness to pay: the buyer of the first unit would pay up to ₹100, the tenth ₹80, the twentieth ₹60. Consumer surplus is what these buyers keep — willingness to pay minus price — over the units sold. At the ₹60 monopoly price, the eager early buyers pay far less than they would have, and the triangle between demand and the ₹60 line over twenty units is their combined gain.',
    },
    {
      kind: 'para',
      text: 'Two regimes, two price lines, two triangles. Under monopoly at ₹60, twenty units trade and buyers keep the triangle above ₹60. Under competition at ₹20, forty units trade and buyers keep the far larger triangle above ₹20. Measure both areas first; every judgement in this lesson stands on them.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Consumer Surplus',
      text: 'Consumer surplus is said to be the excess of willingness to pay over the price actually paid, summed over the units sold. Thus, $CS$ is the area between the demand curve and the price line, up to the quantity sold.',
    },
    {
      kind: 'example',
      title: 'Compute consumer surplus under monopoly and under competition on the demand curve $P = 100 - 2Q$.',
      steps: [
        'Setup: with linear demand, consumer surplus is a triangle of height $100 - P^*$ and base $Q^*$.',
        'Monopoly: $P^* = 60$, $Q^* = 20$, so height $100 - 60 = 40$ and base 20.',
        'Compute: $CS_M = \\frac{1}{2} \\times 40 \\times 20 = 400$ rupees.',
        'Competition: $P^* = 20$, $Q^* = 40$, so height $100 - 20 = 80$ and base 40.',
        'Compute: $CS_C = \\frac{1}{2} \\times 80 \\times 40 = 1{,}600$ rupees.',
        'Hence the fall is $1{,}600 - 400 = 1{,}200$ rupees.',
      ],
      answer: 'Consumer surplus is ₹400 under monopoly against ₹1,600 under competition: buyers lose ₹1,200.',
    },
    {
      kind: 'para',
      text: 'Notice what the ₹1,200 does not say. It is not yet a claim that society lost ₹1,200 — that needs the seller\'s side of the ledger. Nor is it about rupees that vanished: part of what buyers lose lands in the monopolist\'s pocket. Whether it is a problem for society depends on where the rupees went.',
    },
    { kind: 'heading', text: 'Producer Surplus: When Profit Is a Rectangle' },
    {
      kind: 'para',
      text: 'On the seller\'s side the accounting is unusually clean: marginal cost is a constant ₹20 and there are no fixed costs, so every rupee of price above cost on a sold unit drops straight into profit. Producer surplus is not merely related to profit here — it is profit, to the rupee.',
    },
    {
      kind: 'para',
      text: 'Why a rectangle? Producer surplus is the area above the marginal-cost line and below the price line, over the units sold. With a flat cost line at ₹20, that area is a rectangle of height $P^* - 20$ and base $Q^*$. Under competition the price is ₹20, the rectangle has zero height, and producers keep nothing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Producer Surplus',
      text: 'Producer surplus is said to be the excess of the price received over marginal cost, summed over the units sold. Thus, with constant marginal cost and no fixed cost, $PS = (P^* - MC) \\times Q^*$, a rectangle equal to profit.',
    },
    {
      kind: 'derivation',
      title: 'Profit Equals Producer Surplus',
      statement: 'With constant marginal cost and no fixed cost, producer surplus and profit are the same number.',
      steps: [
        { label: 'Revenue', formula: 'R = P \\times Q', explanation: 'the ruling price on every unit sold.' },
        { label: 'Total cost', formula: 'C = MC \\times Q', explanation: 'every unit costs ₹20; there is no fixed cost.' },
        { label: 'Profit', formula: '\\pi = R - C = (P - MC) \\times Q', explanation: 'each unit contributes its mark-up over cost.' },
        { label: 'Producer surplus', formula: 'PS = (P - MC) \\times Q', explanation: 'the area above cost and below price over the units sold.' },
      ],
      result: 'Hence $\\pi = PS$: the seller\'s rectangle is $(60 - 20) \\times 20 = 800$ rupees.',
    },
    {
      kind: 'example',
      title: 'Compute producer surplus under monopoly and under competition on the lesson numbers.',
      steps: [
        'Setup: producer surplus is the rectangle $(P^* - 20) \\times Q^*$ in either regime.',
        'Monopoly: $(60 - 20) \\times 20 = 800$ rupees.',
        'Competition: price equals marginal cost at ₹20, so the rectangle has zero height and $(20 - 20) \\times 40 = 0$.',
        'Hence competition hands the whole surplus to buyers; monopoly splits it: ₹400 to buyers, ₹800 to the seller.',
      ],
      answer: 'Producer surplus is ₹800 under monopoly and ₹0 under competition.',
    },
    { kind: 'heading', text: 'Transfer Versus Destruction: Splitting the ₹1,200' },
    {
      kind: 'para',
      text: 'Follow the rupees. Each of the twenty buyers still served pays ₹60 instead of ₹20 — ₹40 more on twenty units, $40 \\times 20 = 800$ rupees — and every rupee lands in the monopolist\'s pocket as profit. That ₹800 is a **transfer**: surplus moved from buyers to seller, the total unchanged. The buyers priced out between $Q = 20$ and $Q = 40$ lose their entire surplus, and no one receives it; that loss stacks into the deadweight triangle.',
    },
    {
      kind: 'para',
      text: 'Put the two sides together, as the table and the figure below dissect. Monopoly total surplus: $400 + 800 = 1{,}200$ rupees. Competition: $1{,}600 + 0 = 1{,}600$. Society\'s pie shrinks by exactly ₹400, while buyers alone are poorer by ₹1,200 — and the ₹800 gap between the two statements is what this section is about.',
    },
    {
      kind: 'table',
      caption: 'The monopoly welfare ledger on demand P = 100 − 2Q with MC = ₹20 (rupees per period)',
      head: ['Line item', 'Monopoly (Q = 20, P = 60)', 'Competition (Q = 40, P = 20)', 'Change'],
      rows: [
        ['Consumer surplus', '400', '1,600', '−1,200'],
        ['Producer surplus (= profit)', '800', '0', '+800'],
        ['Total surplus', '1,200', '1,600', '−400'],
        ['of which: transferred to seller', '—', '—', '800'],
        ['of which: destroyed (deadweight loss)', '—', '—', '400'],
      ],
    },
    {
      kind: 'equation',
      latex: '\\Delta CS = (P_m - P_c) \\times Q_m + \\frac{1}{2} \\times (P_m - P_c) \\times (Q_c - Q_m)',
      note: 'the fall in consumer surplus equals the transfer rectangle plus the deadweight triangle; here 1,200 = 800 + 400.',
    },
    {
      kind: 'derivation',
      title: 'The Deadweight Triangle',
      statement: 'The deadweight loss of the lesson\'s monopoly, and why it is a triangle.',
      steps: [
        { label: 'Missing units', formula: 'Q_c - Q_m = 40 - 20 = 20', explanation: 'competition would produce twenty more units than the monopolist sells.' },
        { label: 'First missing unit', formula: 'P(Q_m) - MC = 60 - 20 = 40', explanation: 'the buyer just past the monopoly output values a unit at ₹60 against a ₹20 cost.' },
        { label: 'Last missing unit', formula: 'P(Q_c) - MC = 20 - 20 = 0', explanation: 'the buyer at Q = 40 values a unit at exactly its cost.' },
        { label: 'Stack the losses', formula: 'DWL = \\frac{1}{2} \\times 40 \\times 20 = 400', explanation: 'lost surplus per unit falls straight from ₹40 to ₹0 across twenty units.' },
      ],
      result: 'Hence $DWL = 400$ rupees, and the ledger closes: transfer $800$ plus deadweight $400$ equals the ₹1,200 fall in consumer surplus.',
    },
    {
      kind: 'figure',
      caption: 'The full welfare ledger on demand P = 100 − 2Q with MC = ₹20. The monopolist picks M (20 units, ₹60) where MR = MC; competition would pick C (40 units, ₹20). Buyers keep the cream triangle CS = 400. The orange rectangle is the profit 800 — surplus moved to the seller: the transfer. The red triangle between Q = 20 and Q = 40 is surplus destroyed: the deadweight loss 400. Since 800 + 400 = 1,200, the pieces reassemble the whole fall in consumer surplus.',
      svg: '<svg viewBox="0 0 720 520" role="img" aria-label="Monopoly welfare ledger: consumer surplus 400, transfer 800 and deadweight loss 400 on demand P = 100 minus 2Q with marginal cost 20" style="width:100%;height:auto"><polygon points="80,110 304,250 80,250" fill="#e2e8f0"/><rect x="80" y="250" width="224" height="140" fill="#e2e8f0"/><polygon points="304,250 528,390 304,390" fill="#dc2626" fill-opacity="0.12"/><line x1="80" y1="460" x2="658" y2="460" stroke="#1e293b" stroke-width="1.6"/><line x1="80" y1="460" x2="80" y2="42" stroke="#1e293b" stroke-width="1.6"/><polygon points="668,460 654,454 654,466" fill="#1e293b"/><polygon points="80,32 74,46 86,46" fill="#1e293b"/><line x1="80" y1="110" x2="640" y2="460" stroke="#2563eb" stroke-width="2.6"/><line x1="80" y1="110" x2="360" y2="460" stroke="#d97706" stroke-width="2.4"/><line x1="80" y1="390" x2="640" y2="390" stroke="#334155" stroke-width="2.4"/><line x1="304" y1="250" x2="304" y2="460" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="80" y1="250" x2="304" y2="250" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="528" y1="390" x2="528" y2="460" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="304" cy="250" r="4.5" fill="#1e293b"/><circle cx="304" cy="390" r="4.5" fill="#ffffff" stroke="#d97706" stroke-width="2"/><circle cx="528" cy="390" r="4.5" fill="#7c3aed"/><line x1="304" y1="460" x2="304" y2="466" stroke="#1e293b" stroke-width="1.4"/><line x1="528" y1="460" x2="528" y2="466" stroke="#1e293b" stroke-width="1.4"/><line x1="74" y1="390" x2="80" y2="390" stroke="#1e293b" stroke-width="1.4"/><line x1="74" y1="250" x2="80" y2="250" stroke="#1e293b" stroke-width="1.4"/><line x1="74" y1="110" x2="80" y2="110" stroke="#1e293b" stroke-width="1.4"/><text x="304" y="480" text-anchor="middle" font-size="12" fill="#1e293b">20</text><text x="528" y="480" text-anchor="middle" font-size="12" fill="#1e293b">40</text><text x="70" y="394" text-anchor="end" font-size="12" fill="#1e293b">20</text><text x="70" y="254" text-anchor="end" font-size="12" fill="#1e293b">60</text><text x="70" y="114" text-anchor="end" font-size="12" fill="#1e293b">100</text><text x="72" y="478" text-anchor="end" font-size="12" fill="#1e293b">0</text><text x="360" y="504" text-anchor="middle" font-size="13" fill="#1e293b">Q (units per period)</text><text x="34" y="250" text-anchor="middle" font-size="13" fill="#1e293b" transform="rotate(-90 34 250)">P (₹ per unit)</text><text x="88" y="98" font-size="13" font-weight="600" fill="#1e293b">D: P = 100 − 2Q</text><text x="368" y="452" font-size="13" font-weight="600" fill="#d97706">MR</text><text x="638" y="378" text-anchor="end" font-size="13" font-weight="600" fill="#334155">MC = 20</text><text x="120" y="243" font-size="12" font-weight="600" fill="#1e293b">CS = 400</text><text x="95" y="310" font-size="12" font-weight="600" fill="#7c3aed">Profit = 800</text><text x="95" y="332" font-size="12" fill="#7c3aed">(transfer)</text><text x="378" y="345" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626">DWL = 400</text><text x="310" y="238" font-size="12" font-weight="600" fill="#1e293b">M (Q = 20, P = 60)</text><text x="296" y="406" text-anchor="end" font-size="12" font-weight="600" fill="#d97706">MR = MC</text><text x="522" y="406" text-anchor="end" font-size="12" font-weight="600" fill="#7c3aed">C (Q = 40, P = 20)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the figure as three claims. The cream triangle on the vertical axis is what buyers keep — ₹400. The orange rectangle between the ₹60 and ₹20 lines is the seller\'s ₹800 profit: consumer surplus that became producer surplus, moved, not destroyed. The red triangle from $Q = 20$ to $Q = 40$ belongs to no one — ₹400 that existed under competition and exists nowhere now.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Classic Exam Slip',
      text: 'Writing that monopoly reduces welfare by ₹1,200 — or adding the ₹800 profit to the ₹400 triangle — conflates a transfer with a destruction. The ₹800 is received by the seller; only the ₹400 triangle is received by no one. Report: buyers lose ₹1,200, the seller gains ₹800, society loses ₹400.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Distributional Honesty',
      text: 'Efficiency arithmetic cannot tell you whether the transfer is acceptable — that is a value judgement. What it can insist on is that the two are different kinds of fact: the transfer changes who holds rupees, the deadweight loss deletes them. State both, then argue about either.',
    },
    {
      kind: 'example',
      title: 'An exam-style summary: what does society lose?',
      steps: [
        'Setup: society\'s loss is the fall in total surplus, not the fall in consumer surplus.',
        'Monopoly: $TS = 400 + 800 = 1{,}200$ rupees.',
        'Competition: $TS = 1{,}600 + 0 = 1{,}600$ rupees.',
        'Compute the fall: $1{,}600 - 1{,}200 = 400$ — the deadweight triangle.',
        'Hence society loses ₹400, buyers ₹1,200, the seller gains ₹800: an ₹800 transfer plus a ₹400 destruction.',
      ],
      answer: 'Society is ₹400 poorer; the ₹800 is a transfer to the seller.',
    },
    { kind: 'heading', text: 'The Trades That Never Happen' },
    {
      kind: 'para',
      text: 'Where does a destroyed rupee go? Nowhere — that is the point. Between $Q = 20$ and $Q = 40$ stands a queue of buyers, each willing to pay more than the ₹20 cost of serving them, each with a valuation stamped on the demand curve. Not one is served. Each is a trade both sides would have gained from, priced out of existence; the deadweight loss is the sum of those unrealised gains.',
    },
    {
      kind: 'para',
      text: 'For example, walk up the demand curve past the monopoly output; the figure below names three of the lost buyers and their valuations:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'the buyer at $Q = 25$ values a unit at $100 - 2 \\times 25 = 50$ rupees, above the ₹20 cost — a ₹30 win-win trade that never happens;',
        'the buyer at $Q = 30$ values a unit at ₹40 — a ₹20 surplus destroyed;',
        'the buyer at $Q = 35$ values a unit at ₹30 — a ₹10 surplus destroyed;',
        'the buyer at $Q = 40$ values a unit at exactly ₹20 — the last trade competition would just make.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The lost trades magnified. From Q = 20, the last unit sold at a value of ₹60, to Q = 40, where value just equals cost, every buyer values a unit above the ₹20 cost line, yet none is served. Three are named: Q = 25 (value ₹50, ₹30 destroyed), Q = 30 (value ₹40, ₹20 destroyed), Q = 35 (value ₹30, ₹10 destroyed). Their lost surpluses stack into the triangle DWL = ½ × 40 × 20 = 400.',
      svg: '<svg viewBox="0 0 840 460" role="img" aria-label="Lost trades: buyers between quantity 20 and 40 value units above the ₹20 cost but are not served, and their lost surpluses stack into the deadweight triangle" style="width:100%;height:auto"><polygon points="181.7,140 548.3,300 181.7,300" fill="#dc2626" fill-opacity="0.1"/><line x1="90" y1="380" x2="90" y2="48" stroke="#1e293b" stroke-width="1.6"/><line x1="90" y1="380" x2="708" y2="380" stroke="#1e293b" stroke-width="1.6"/><polygon points="718,380 704,374 704,386" fill="#1e293b"/><polygon points="90,38 84,52 96,52" fill="#1e293b"/><line x1="90" y1="100" x2="640" y2="340" stroke="#2563eb" stroke-width="2.6"/><line x1="90" y1="300" x2="640" y2="300" stroke="#334155" stroke-width="2.4"/><line x1="181.7" y1="140" x2="181.7" y2="380" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="273.3" y1="180" x2="273.3" y2="300" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="365" y1="220" x2="365" y2="300" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="456.7" y1="260" x2="456.7" y2="300" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="181.7" cy="140" r="4.5" fill="#1e293b"/><circle cx="273.3" cy="180" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="365" cy="220" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="456.7" cy="260" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="548.3" cy="300" r="4.5" fill="#7c3aed"/><line x1="191" y1="322" x2="539" y2="322" stroke="#7c3aed" stroke-width="2"/><polygon points="181.7,322 194,316.5 194,327.5" fill="#7c3aed"/><polygon points="548.3,322 536,316.5 536,327.5" fill="#7c3aed"/><line x1="181.7" y1="380" x2="181.7" y2="386" stroke="#1e293b" stroke-width="1.4"/><line x1="273.3" y1="380" x2="273.3" y2="386" stroke="#1e293b" stroke-width="1.4"/><line x1="365" y1="380" x2="365" y2="386" stroke="#1e293b" stroke-width="1.4"/><line x1="456.7" y1="380" x2="456.7" y2="386" stroke="#1e293b" stroke-width="1.4"/><line x1="548.3" y1="380" x2="548.3" y2="386" stroke="#1e293b" stroke-width="1.4"/><line x1="84" y1="140" x2="90" y2="140" stroke="#1e293b" stroke-width="1.4"/><line x1="84" y1="220" x2="90" y2="220" stroke="#1e293b" stroke-width="1.4"/><line x1="84" y1="300" x2="90" y2="300" stroke="#1e293b" stroke-width="1.4"/><text x="181.7" y="400" text-anchor="middle" font-size="12" fill="#1e293b">20</text><text x="273.3" y="400" text-anchor="middle" font-size="12" fill="#1e293b">25</text><text x="365" y="400" text-anchor="middle" font-size="12" fill="#1e293b">30</text><text x="456.7" y="400" text-anchor="middle" font-size="12" fill="#1e293b">35</text><text x="548.3" y="400" text-anchor="middle" font-size="12" fill="#1e293b">40</text><text x="84" y="144" text-anchor="end" font-size="12" fill="#1e293b">60</text><text x="84" y="224" text-anchor="end" font-size="12" fill="#1e293b">40</text><text x="84" y="304" text-anchor="end" font-size="12" fill="#1e293b">20</text><text x="400" y="428" text-anchor="middle" font-size="13" fill="#1e293b">Q (units)</text><text x="24" y="220" text-anchor="middle" font-size="13" fill="#1e293b" transform="rotate(-90 24 220)">P (₹ per unit)</text><text x="98" y="88" font-size="13" font-weight="600" fill="#1e293b">D: P = 100 − 2Q</text><text x="98" y="290" font-size="13" font-weight="600" fill="#334155">MC = ₹20</text><text x="196" y="122" font-size="12" font-weight="600" fill="#1e293b">last unit sold: ₹60</text><text x="556" y="296" font-size="12" font-weight="600" fill="#7c3aed">competition stops here</text><text x="279" y="166" font-size="12.5" font-weight="600" fill="#dc2626">₹50</text><text x="371" y="206" font-size="12.5" font-weight="600" fill="#dc2626">₹40</text><text x="463" y="243" font-size="12.5" font-weight="600" fill="#dc2626">₹30</text><text x="267" y="244" text-anchor="end" font-size="12" fill="#dc2626">₹30 lost</text><text x="359" y="264" text-anchor="end" font-size="12" fill="#dc2626">₹20 lost</text><text x="450" y="284" text-anchor="end" font-size="12" fill="#dc2626">₹10 lost</text><text x="224" y="206" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626">DWL = 400</text><text x="365" y="344" text-anchor="middle" font-size="12" fill="#7c3aed">the 20 units from Q = 20 to Q = 40 are never produced</text></svg>',
    },
    {
      kind: 'derivation',
      title: 'The Triangle as a Sum of Lost Trades',
      statement: 'The deadweight triangle computed the long way: add the lost surplus of every unserved unit.',
      steps: [
        { label: 'Per-unit loss', formula: '(100 - 2Q) - 20 = 80 - 2Q', explanation: 'the Q-th unserved unit was worth $100 - 2Q$ and cost ₹20; the gap is its would-be surplus.' },
        { label: 'Add across units', formula: '\\int_{20}^{40} (80 - 2Q) \\, dQ', explanation: 'stack the per-unit losses over the twenty missing units.' },
        { label: 'Antiderivative', formula: '80Q - Q^2', explanation: 'the standard integral of a linear expression.' },
        { label: 'Evaluate', formula: '(80 \\times 40 - 40^2) - (80 \\times 20 - 20^2) = 1{,}600 - 1{,}200', explanation: 'the top end minus the bottom end.' },
      ],
      result: 'Hence $DWL = 400$ rupees — the same triangle, verified rupee by rupee as the surpluses of trades never made.',
    },
    {
      kind: 'para',
      text: 'This is the charge against monopoly, stated precisely: the missing trades were win-win, and their absence helps nobody. A price of ₹20 would have admitted every buyer valuing a unit at ₹20 or more, since each trade covers its cost. The monopolist stops twenty units short for the reason lesson 6.1 made mechanical: serving the twenty-first buyer means cutting the price on all twenty before it.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Efficiency Means No Win-Win Trade Left Behind',
      text: 'The competitive outcome is the benchmark not because competition is virtuous, but because it is where price equals marginal cost and every unit valued above cost gets produced. Allocative efficiency: stop where the value of the last unit equals its cost — ₹20, at Q = 40 here. The monopolist stops twenty win-win trades early.',
    },
    { kind: 'heading', text: 'Beyond the Triangle: Rent-Seeking' },
    {
      kind: 'para',
      text: 'Everything so far prices what the monopolist does inside the market: charge ₹60, sell twenty units, destroy ₹400. But a position worth ₹800 per period attracts spending from outside too — lobbyists to win licences, lawyers to defend exclusive rights, consultants to shape rules that keep rivals out. This is rent-seeking, and the surplus diagram cannot show it: the rupees spent are received by no one as surplus. They are burned.',
    },
    {
      kind: 'para',
      text: 'How large can it get? A firm would rationally pay up to the full ₹800 per period to win or keep this position, because that is what the position is worth; when rivals bid against one another for the licence, the contest can burn the entire prize. The measured triangle therefore understates the social cost of monopoly — exercise set 2 works out one concrete case.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Rent-Seeking',
      text: 'Rent-seeking is said to be the expenditure of real resources to win or keep a position of market power. Thus, every rupee spent capturing or defending monopoly profit is a social cost: it buys influence, not a good or service.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Who Named Rent-Seeking',
      text: 'The logic was set out by Gordon Tullock in 1967, in a study of the welfare costs of tariffs, monopolies and theft; the term rent-seeking was coined by Anne Krueger in 1974. Both made the point this ledger needs: competing for a monopoly position consumes real resources.',
    },
    {
      kind: 'para',
      text: 'Rent-seeking sharpens the distributional point. Tolerate the ₹800 transfer on efficiency grounds, and you can still object to the contest around it: when firms compete for the transfer, part of it — in the limit, all of it — turns into waste. The judgement about the transfer and the accounting of the waste stay separate, but they point the same way: positions worth capturing are expensive to police.',
    },
    { kind: 'heading', text: 'The Doorway to Remedies' },
    {
      kind: 'para',
      text: 'The diagnosis now has a number: this monopoly destroys ₹400 of trades per period, and possibly more once rent-seeking is counted. The obvious cure is the competitive prescription — price at marginal cost. Set $P = 20$ and quantity rises to $Q = 40$; the red triangle vanishes; every win-win trade happens. If the cure were always harmless, the chapter could end here.',
    },
    {
      kind: 'para',
      text: 'It is not, and lesson 6.3 prices the cures. Forcing marginal-cost pricing on a firm whose average cost falls with output — a natural monopoly such as a water utility — makes it price below average cost and take losses: the cure kills the patient. So regulators reach for second-best tools — average-cost pricing, rate-of-return caps, price caps — each leaving a smaller unserved triangle of its own. The next lesson audits every remedy against this ledger.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'What a Full-Mark Answer Contains',
      text: 'Exam-style questions on monopoly welfare almost always test the split. A complete answer reports four labelled numbers: consumer surplus falls by ₹1,200; producer surplus rises by ₹800 — a transfer; ₹400 of surplus is destroyed — the deadweight loss; total surplus falls by ₹400. Add rent-seeking, if at all, as a one-line extension beyond the triangle.',
    },
    {
      kind: 'formula',
      name: 'Consumer surplus under linear demand',
      latex: 'CS = \\frac{1}{2} \\times (P_{max} - P^*) \\times Q^*',
      note: 'Buyers keep the triangle between demand and price over the units sold: ½ × 40 × 20 = ₹400 at P = 60.',
    },
    {
      kind: 'formula',
      name: 'Monopoly deadweight loss',
      latex: 'DWL = \\frac{1}{2} \\times (P_m - P_c) \\times (Q_c - Q_m)',
      note: 'The triangle over the unserved units: ½ × (60 − 20) × (40 − 20) = ₹400.',
    },
    {
      kind: 'formula',
      name: 'The ledger identity',
      latex: '\\Delta CS = \\text{transfer} + DWL',
      note: 'Lost consumer surplus = seller\'s gain + destroyed triangle: 800 + 400 = 1,200.',
    },
    {
      kind: 'para',
      text: 'One demand curve and one flat cost line carried this lesson, but the ledger travels: any linear demand and constant marginal cost produce the same three shapes — a kept triangle, a moved rectangle, a destroyed triangle — with the same identity to check before you conclude.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'On the demand curve $P = 100 - 2Q$ with marginal cost ₹20, the monopolist charges ₹60 and sells 20 units. Consumer surplus is:',
          options: ['₹200', '₹400', '₹800', '₹1,600'],
          answer: 1,
          explain: 'Consumer surplus is the triangle between demand and the ₹60 price over twenty units: $\\frac{1}{2} \\times (100 - 60) \\times 20 = 400$ rupees. ₹200 halves the triangle; ₹800 is the profit rectangle; ₹1,600 is the competitive consumer surplus at the ₹20 price.',
        },
        {
          q: 'The ₹1,200 fall in consumer surplus when this monopolist replaces competition splits into:',
          options: [
            '₹1,200 of deadweight loss',
            '₹800 transferred to the seller and ₹400 destroyed',
            '₹400 transferred to the seller and ₹800 destroyed',
            '₹800 destroyed and ₹400 spent on rent-seeking',
          ],
          answer: 1,
          explain: 'Buyers still trading pay $40 \\times 20 = 800$ rupees extra, received by the seller — a transfer; the priced-out buyers lose the triangle $\\frac{1}{2} \\times 40 \\times 20 = 400$, received by no one. Option three swaps the areas; option four invents rent-seeking not in the model.',
        },
        {
          q: 'The deadweight loss of monopoly arises because:',
          options: [
            'the monopolist earns positive profit',
            'buyers valuing a unit above its marginal cost are priced out',
            'price exceeds marginal cost on the units sold',
            'advertising raises the monopolist\'s costs',
          ],
          answer: 1,
          explain: 'Deadweight loss is the surplus of the missing win-win trades from $Q = 20$ to $Q = 40$. Profit is the transfer; price above marginal cost on units sold merely collects it; advertising plays no role in this model.',
        },
        {
          q: 'Which statement is the honest welfare summary of this monopoly?',
          options: [
            'Society is ₹1,200 poorer because buyers pay more',
            'Society is ₹400 poorer; the other ₹800 becomes the seller\'s profit',
            'Society is ₹800 poorer because profit is waste',
            'Nothing is lost, since profit is someone\'s income',
          ],
          answer: 1,
          explain: 'Total surplus falls from ₹1,600 to ₹1,200 — ₹400, the triangle alone; the ₹800 is received by the seller. Option one conflates the buyers\' loss with society\'s; two counts a transfer as waste; four ignores the destroyed trades.',
        },
        {
          q: 'Rent-seeking is best described as:',
          options: [
            'charging a high price once one is a monopolist',
            'spending real resources to win or keep monopoly power',
            'the deadweight loss triangle itself',
            'a regulator\'s effort to cap prices',
          ],
          answer: 1,
          explain: 'Rent-seeking is expenditure — lobbying, licence-chasing, litigation — to capture or defend market power, and the spending is itself a social cost. A high mark-up exercises power already won; the triangle is the measured loss; price caps are the remedy.',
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
              q: 'On the demand curve $P = 100 - 2Q$ with constant marginal cost ₹20 and no fixed cost, verify that monopoly costs buyers ₹1,200 of consumer surplus relative to competition.',
              solution: [
                'Setup: competition prices at $P_c = 20$, so $Q_c = 40$; the monopolist sells $Q_m = 20$ at $P_m = 60$.',
                'Take the competitive triangle: $CS_c = \\frac{1}{2} \\times (100 - 20) \\times 40 = 1{,}600$ rupees.',
                'Now the monopoly triangle: $CS_m = \\frac{1}{2} \\times (100 - 60) \\times 20 = 400$ rupees.',
                'So the loss is $1{,}600 - 400 = 1{,}200$ rupees.',
              ],
              answer: 'Consumer surplus falls from ₹1,600 to ₹400, a loss of ₹1,200.',
            },
            {
              q: 'Split the ₹1,200 loss into the transfer to the monopolist and the deadweight loss, and check the two parts add up.',
              solution: [
                'Split the served buyers: the 20 units still sold each cost $60 - 20 = 40$ rupees more, so the transfer is $40 \\times 20 = 800$.',
                'Take the priced-out buyers: a triangle of height $60 - 20 = 40$ and base $40 - 20 = 20$.',
                'So $DWL = \\frac{1}{2} \\times 40 \\times 20 = 400$ rupees.',
                'Check: $800 + 400 = 1{,}200$ — the ledger closes.',
              ],
              answer: 'Transfer ₹800, deadweight loss ₹400, and 800 + 400 = 1,200.',
            },
            {
              q: 'A monopolist faces $P = 60 - Q$ with constant marginal cost ₹10 and no fixed cost. Find the monopoly and competitive outcomes, and split the loss of consumer surplus into transfer and deadweight loss.',
              solution: [
                'Setup: $MR = 60 - 2Q = 10$ gives $Q_m = 25$ and $P_m = 35$.',
                'Take profit: $(35 - 10) \\times 25 = 625$ rupees — with flat marginal cost, also producer surplus.',
                'Now competition: $P_c = 10$, so $Q_c = 50$.',
                'Split the loss: transfer $= (35 - 10) \\times 25 = 625$; $DWL = \\frac{1}{2} \\times (35 - 10) \\times (50 - 25) = 312.5$.',
                'Check: $\\frac{1}{2} \\times 50 \\times 50 - \\frac{1}{2} \\times 25 \\times 25 = 1{,}250 - 312.5 = 937.5 = 625 + 312.5$.',
              ],
              answer: 'Monopoly: 25 units at ₹35, profit ₹625; competition: 50 units at ₹10; transfer ₹625, deadweight loss ₹312.50.',
              figures: [
                {
                  caption: 'The ledger on P = 60 − Q with MC = ₹10: transfer rectangle 625, deadweight triangle 312.5, and 625 + 312.5 = 937.5, the whole fall in consumer surplus.',
                  svg: '<svg viewBox="0 0 480 340" role="img" aria-label="Transfer rectangle 625 and deadweight triangle 312.5 for demand P = 60 minus Q with marginal cost 10" style="width:100%;height:auto"><polygon points="60,77.1 218.3,170 60,170" fill="#e2e8f0"/><rect x="60" y="170" width="158.3" height="92.9" fill="#e2e8f0"/><polygon points="218.3,170 376.7,262.9 218.3,262.9" fill="#dc2626" fill-opacity="0.12"/><line x1="60" y1="300" x2="448" y2="300" stroke="#1e293b" stroke-width="1.6"/><line x1="60" y1="300" x2="60" y2="40" stroke="#1e293b" stroke-width="1.6"/><polygon points="456,300 444,295.5 444,304.5" fill="#1e293b"/><polygon points="60,32 55,44 65,44" fill="#1e293b"/><line x1="60" y1="77.1" x2="440" y2="300" stroke="#2563eb" stroke-width="2.4"/><line x1="60" y1="77.1" x2="250" y2="300" stroke="#d97706" stroke-width="2.2"/><line x1="60" y1="262.9" x2="440" y2="262.9" stroke="#334155" stroke-width="2.2"/><line x1="218.3" y1="170" x2="218.3" y2="300" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="60" y1="170" x2="218.3" y2="170" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="218.3" cy="170" r="4" fill="#1e293b"/><circle cx="218.3" cy="262.9" r="4" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/><circle cx="376.7" cy="262.9" r="4" fill="#7c3aed"/><line x1="218.3" y1="300" x2="218.3" y2="305" stroke="#1e293b" stroke-width="1.2"/><line x1="376.7" y1="300" x2="376.7" y2="305" stroke="#1e293b" stroke-width="1.2"/><line x1="54" y1="262.9" x2="60" y2="262.9" stroke="#1e293b" stroke-width="1.2"/><line x1="54" y1="170" x2="60" y2="170" stroke="#1e293b" stroke-width="1.2"/><text x="218.3" y="318" text-anchor="middle" font-size="11" fill="#1e293b">25</text><text x="376.7" y="318" text-anchor="middle" font-size="11" fill="#1e293b">50</text><text x="50" y="266.9" text-anchor="end" font-size="11" fill="#1e293b">10</text><text x="50" y="174" text-anchor="end" font-size="11" fill="#1e293b">35</text><text x="50" y="81" text-anchor="end" font-size="11" fill="#1e293b">60</text><text x="250" y="328" text-anchor="middle" font-size="12" fill="#1e293b">Q (units)</text><text x="24" y="190" text-anchor="middle" font-size="12" fill="#1e293b" transform="rotate(-90 24 190)">P (₹)</text><text x="66" y="68" font-size="12" font-weight="600" fill="#1e293b">D: P = 60 − Q</text><text x="256" y="288" font-size="11.5" font-weight="600" fill="#d97706">MR</text><text x="66" y="277" font-size="11.5" font-weight="600" fill="#334155">MC = 10</text><text x="66" y="163" font-size="11" font-weight="600" fill="#1e293b">CS = 312.5</text><text x="72" y="215" font-size="11" font-weight="600" fill="#7c3aed">PS = 625</text><text x="72" y="232" font-size="11" fill="#7c3aed">(transfer)</text><text x="277" y="243" text-anchor="middle" font-size="11" font-weight="600" fill="#dc2626">DWL = 312.5</text><text x="224" y="164" font-size="11" font-weight="600" fill="#1e293b">M</text><text x="383" y="250" font-size="11" font-weight="600" fill="#7c3aed">C</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: a monopolist faces $P = 50 - Q$ with constant marginal cost ₹10. Compute the deadweight loss relative to marginal-cost pricing.',
              solution: [
                'Setup: $MR = 50 - 2Q = 10$ gives $Q_m = 20$ and $P_m = 30$.',
                'Take competition: $P_c = 10$, so $Q_c = 40$.',
                'Now the triangle: height $= 30 - 10 = 20$; base $= 40 - 20 = 20$.',
                'So $DWL = \\frac{1}{2} \\times 20 \\times 20 = 200$ rupees.',
              ],
              answer: 'The deadweight loss is ₹200.',
            },
            {
              q: 'A commentator writes: the monopolist extracts ₹800 from consumers, so the nation is ₹800 poorer. Correct the claim.',
              solution: [
                'Setup: the ₹800 is the rectangle $(60 - 20) \\times 20$ — extra payment by buyers who still purchase.',
                'Split the ₹1,200: the ₹800 is received by the seller as profit — a transfer, not a destruction.',
                'Take the true national loss: the ₹400 triangle of trades that never happen; total surplus falls from ₹1,600 to ₹1,200.',
                'Hence the claim counts a movement as a loss: buyers lose ₹1,200, the seller gains ₹800, society loses ₹400.',
              ],
              answer: 'The nation is ₹400 poorer; the ₹800 is a transfer from buyers to the seller.',
            },
            {
              q: 'Suppose the lesson\'s monopolist spends ₹300 per period on lobbying to keep its licence, with no effect on price or cost. Compute total surplus now and the total social loss.',
              solution: [
                'Setup: lobbying changes neither the monopoly outcome ($Q = 20$, $P = 60$) nor cost, but burns ₹300.',
                'Take consumer surplus: still ₹400, since price and quantity are unchanged.',
                'Take the seller: gross profit ₹800 minus ₹300 burned leaves $800 - 300 = 500$.',
                'So $TS = 400 + 500 = 900$ rupees, against $1{,}600$ under competition.',
                'Hence the social loss is $1{,}600 - 900 = 700$: ₹400 triangle plus ₹300 rent-seeking waste.',
              ],
              answer: 'Total surplus is ₹900; society loses ₹700 = ₹400 deadweight loss + ₹300 rent-seeking.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-discrimination-degrees',
  number: '6.3',
  title: 'Discrimination Degrees',
  concepts: [
    'price discrimination',
    'conditions for discrimination',
    'first-degree (perfect) discrimination',
    'second-degree block tariffs',
    'third-degree segment pricing',
    'self-selection',
    'inverse-elasticity markup rule',
    'surplus transfer versus efficiency',
  ],
  objectives: [
    'State the definition of price discrimination and the three feasibility conditions, naming the failure mode of each',
    'Classify a pricing practice as first, second or third degree with an everyday example of each',
    'Solve a two-segment third-degree problem by setting MR = MC in each segment, and compute both prices and total profit',
    'Compute the perfectly discriminating seller\'s output, revenue and profit on a linear demand, and show it equals the competitive quantity with no deadweight loss',
    'Separate the efficiency effect of discrimination from its fairness effect using a surplus ledger',
  ],
  prerequisites: ['micro-the-mark-up-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 6.1 built the single-price monopolist on the standing demand $P = 100 - 2Q$ with marginal cost 20: the markup rule $MR = MC$ sells 20 units at 60 and earns 800. Lesson 6.2 priced the harm in the deadweight ledger — 400 of surplus lost on the units between 20 and the efficient 40. Both lessons quietly quote one price to everybody. This lesson drops that assumption and watches what happens to profit, to output and to the division of surplus.',
    },
    {
      kind: 'para',
      text: 'The everyday world never believed in one price. The village vegetable seller sizes up each customer and opens the haggling high or low. The electricity board charges by the slab. The cinema sells the same seat at three prices depending on the hour and the ticket-holder. All of this is price discrimination: this lesson defines it, classifies its three degrees, and works the two arithmetic cases that examinations love most.',
    },
    { kind: 'heading', text: 'What Price Discrimination Means' },
    {
      kind: 'para',
      text: 'Begin formally. A seller practises discrimination when it sells the same good at different prices to different buyers, or at different unit-prices for different quantities, when the price gap does not reflect a cost gap. The good must be the same and the buyers equally cheap to serve — only then is the difference in price a genuine discrimination rather than an honest invoice.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Price Discrimination',
      text: 'A seller is said to practise **price discrimination** when it sells the same good at different prices to different buyers, or at different unit-prices for different quantities, when those differences do not reflect differences in cost. Thus, $P_i \\ne P_j$ for two buyers $i$ and $j$ who cost the same to serve.',
    },
    {
      kind: 'para',
      text: 'Thus the test is always the ratio of price to marginal cost, never the price alone. The 5-kilogram bag that costs five times the small bag is honest packaging — the price gap tracks a cost gap. The identical cinema seat sold cheaper to a student is discrimination: the seat costs the same whoever sits in it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Not Every Price Gap Is Discrimination',
      text: 'Examiners test the definition by counter-example. Freight to a remote town, peak-hour pricing, a big pack sold cheaper per gram — in each case ask whether the price gap tracks a cost gap. If it does, the pricing is cost-based; if it does not, discrimination may be present.',
    },
    {
      kind: 'para',
      text: 'Feasibility is stricter than the definition. Discrimination is possible only when three conditions hold at once, and each has a characteristic failure mode.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        '**Market power.** The seller must face a downward-sloping demand, so that price is a choice. Failure mode: the wheat farmer at a competitive mandi who asks one rupee above the market price loses the sale entirely — a price taker cannot discriminate.',
        '**Separable buyers.** The seller must tell buyers apart and keep the groups apart, by identity, timing or purchase history. Failure mode: a cinema that never checks cards at the door finds its student price becoming everybody\'s price.',
        '**No resale.** The low-price buyer must not be able to undercut the seller in the dear market. Failure mode: students who buy discounted textbooks for the whole hostel are arbitrageurs, and the discount shrinks until it is not worth offering.',
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'price discrimination', def: 'selling the same good at different prices to different buyers, or at different unit-prices for different quantities, when the gap does not reflect a cost gap.' },
        { term: 'market power', def: 'the ability to set price above marginal cost; a price taker has none and cannot discriminate.' },
        { term: 'buyer separation', def: 'the ability to tell buyers apart and keep the groups apart, by identity, timing or quantity bought.' },
        { term: 'arbitrage', def: 'buying in the cheap market to resell in the dear one; possible resale unravels a discriminatory price gap.' },
        { term: 'uniform price', def: 'one price per unit for every buyer and every unit — the benchmark discrimination is measured against.' },
      ],
    },
    { kind: 'heading', text: 'The Three Degrees' },
    {
      kind: 'para',
      text: 'Hold the classification by what the seller must know. In the first degree the seller must know each buyer\'s exact willingness to pay. In the third degree it must know only which visible group a buyer belongs to. In the second degree it need know nothing at all — it posts a menu, and the buyer\'s own choice reveals the rest.',
    },
    {
      kind: 'para',
      text: 'For example, meet each degree at street level. The village negotiator who haggles separately with every customer, quoting high to the prosperous farmer and low to the student, reaches for the first degree: each buyer pays near what he will actually pay. The electricity board\'s slab tariff is the second degree: the per-unit price depends only on how many units have been bought, never on who buys. The cinema\'s matinee, student and senior concessions are the third degree: posted prices for groups anyone can verify. The tailor discovers a price; the cinema announces two.',
    },
    {
      kind: 'table',
      caption: 'The three degrees classified by what varies and what the seller must know.',
      head: ['Degree', 'What varies', 'Everyday example', 'Seller must know'],
      rows: [
        ['First (perfect)', 'the price of every single unit', 'a village negotiator\'s haggling', 'each buyer\'s exact willingness to pay'],
        ['Second (by quantity)', 'the per-unit price by block bought', 'electricity slab tariffs, bulk discounts', 'nothing — the buyer self-selects'],
        ['Third (by segment)', 'the price across buyer groups', 'matinee, student and senior concessions', 'which group the buyer belongs to'],
      ],
    },
    {
      kind: 'para',
      text: 'One honest footnote on electricity. The classical second-degree tariff is declining — the per-unit price falls as quantity rises, as with bulk discounts. Many household slabs in India run the other way, a cheap lifeline block first and dearer blocks after; that is slab pricing used for recovery and conservation rather than surplus extraction. Both share the structural fact that defines the degree: the price varies with quantity bought, never with the buyer\'s identity. Our arithmetic uses the classical declining form.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Where The Names Come From',
      text: 'A. C. Pigou\'s Economics of Welfare (1920) divided price discrimination into the three degrees textbooks still use, and Joan Robinson\'s Economics of Imperfect Competition (1933) worked out much of the geometry. The numbering is a historical accident, not a ranking: the third degree is the one you meet daily, and the second — reborn as nonlinear pricing — is where most modern research lives.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'first-degree price discrimination', def: 'charging each unit exactly the buyer\'s maximum willingness to pay, so the seller captures the entire surplus; also called perfect discrimination.' },
        { term: 'second-degree price discrimination', def: 'unit-prices that vary with the quantity bought, through a posted block tariff or menu, so buyers self-select.' },
        { term: 'third-degree price discrimination', def: 'separate uniform prices for identifiable segments, such as students, seniors or off-peak cinema-goers.' },
        { term: 'block tariff', def: 'a price schedule in which the per-unit price falls by steps with quantity — the structure of slab tariffs and bulk discounts.' },
        { term: 'self-selection', def: 'designing a menu so that each type of buyer freely chooses the option meant for it; the engine of second-degree pricing.' },
      ],
    },
    { kind: 'heading', text: 'Third Degree: Two Segments, Two Prices' },
    {
      kind: 'para',
      text: 'Third degree is the workhorse of the family because its information requirement is modest: sort buyers into visible groups — students against the rest, off-peak against peak, home against export — then run each segment as its own little monopoly. A shared constant marginal cost keeps the two problems separate, and each segment gets the Lesson 6.1 markup arithmetic on its own demand curve.',
    },
    {
      kind: 'para',
      text: 'The separation deserves one line of proof rather than an assumption, because the proof delivers the rule that examiners ask for.',
    },
    {
      kind: 'derivation',
      title: 'Why Each Segment Runs Its Own Monopoly',
      statement: 'A seller with two segments and constant marginal cost c maximises profit by equating marginal revenue to marginal cost in each segment separately.',
      steps: [
        { label: 'Write the objective', formula: '\\pi = (P_1(Q_1) - c)Q_1 + (P_2(Q_2) - c)Q_2', explanation: 'profit is the sum of two independent profits; no term links the two quantities.' },
        { label: 'Differentiate in each quantity', formula: 'MR_1(Q_1) - c = 0, \\quad MR_2(Q_2) - c = 0', explanation: 'each condition stands alone because the segments do not interact.' },
        { label: 'Collect the rule', formula: 'MR_1(Q_1) = MR_2(Q_2) = c', explanation: 'if one segment\'s marginal revenue exceeded the other\'s, shifting a unit of sales there would raise profit — so at the optimum both equal marginal cost.' },
      ],
      result: 'Each segment is priced as its own little monopoly: $MR_1 = MR_2 = MC$.',
    },
    {
      kind: 'formula',
      name: 'Third-Degree Pricing Rule',
      latex: 'MR_1(Q_1) = MR_2(Q_2) = MC',
      note: 'run every segment as its own monopoly: equate that segment\'s marginal revenue with the common marginal cost.',
    },
    {
      kind: 'example',
      title: 'Worked case 1 (third degree): with MC = 20, segment 1 has P₁ = 80 − Q₁ and segment 2 has P₂ = 60 − 2Q₂ — find each segment\'s price and quantity, and the total profit.',
      steps: [
        'Setup: profit is $(P_1 - 20)Q_1 + (P_2 - 20)Q_2$, and the rule says to maximise each segment separately.',
        'Take segment 1: revenue $80Q_1 - Q_1^2$ gives $MR_1 = 80 - 2Q_1$.',
        'Set $MR_1 = MC$: $80 - 2Q_1 = 20$, so $Q_1 = 30$.',
        'Price from the demand curve: $P_1 = 80 - 30 = 50$.',
        'Now, segment 2: revenue $60Q_2 - 2Q_2^2$ gives $MR_2 = 60 - 4Q_2$.',
        'Set $MR_2 = MC$: $60 - 4Q_2 = 20$, so $Q_2 = 10$.',
        'Price from the demand curve: $P_2 = 60 - 2 \\times 10 = 40$.',
        'Check the markups: $(50 - 20) \\times 30 = 900$ and $(40 - 20) \\times 10 = 200$.',
        'Hence total profit is $900 + 200 = 1{,}100$ on total sales of 40 units.',
      ],
      answer: 'Segment 1: 30 units at 50; segment 2: 10 units at 40; profit 1,100.',
    },
    {
      kind: 'para',
      text: 'The figure below gives each segment its own panel — demand, marginal revenue and the common marginal cost — with each optimum marked. In both panels the marginal-revenue curve cuts MC exactly where the dashed guide lands: 30 units in segment 1, 10 in segment 2. The shaded rectangles are the profit contributions, and their heights tell the story: the seller lifts 30 per unit from segment 1 but only 20 from segment 2.',
    },
    {
      kind: 'figure',
      caption: 'Third-degree discrimination in two panels. Segment 1 (P₁ = 80 − Q₁) buys 30 units at 50; segment 2 (P₂ = 60 − 2Q₂) buys 10 units at 40. Each optimum sits where the segment\'s MR curve meets MC = 20. The profit rectangles are 30 × 30 = 900 and 20 × 10 = 200, and the less elastic segment 1 pays the higher price.',
      svg: '<svg viewBox="0 0 880 400" width="100%" role="img" aria-label="Two panel diagram of third degree price discrimination with the optimum marked in each segment" font-family="Helvetica, Arial, sans-serif"><line x1="90" y1="320" x2="90" y2="50" stroke="#1e293b" stroke-width="1.6"/><polygon points="86,58 90,48 94,58" fill="#1e293b"/><line x1="90" y1="320" x2="430" y2="320" stroke="#1e293b" stroke-width="1.6"/><polygon points="422,316 432,320 422,324" fill="#1e293b"/><text x="250" y="38" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">Segment 1: P₁ = 80 − Q₁</text><rect x="90" y="160" width="120" height="96" fill="#e2e8f0"/><line x1="90" y1="64" x2="410" y2="320" stroke="#2563eb" stroke-width="2.4"/><line x1="90" y1="64" x2="250" y2="320" stroke="#d97706" stroke-width="2.4"/><line x1="90" y1="256" x2="426" y2="256" stroke="#dc2626" stroke-width="2.4"/><line x1="210" y1="160" x2="210" y2="320" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="210" y1="160" x2="90" y2="160" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="210" cy="160" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><circle cx="210" cy="256" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><text x="354" y="246" font-size="11.5" font-weight="600" fill="#dc2626">MC = 20</text><text x="218" y="150" font-size="11.5" font-weight="600" fill="#1e293b">P₁ = 50</text><text x="140" y="216" text-anchor="middle" font-size="11" fill="#334155">profit 900</text><text x="82" y="72" text-anchor="end" font-size="11" fill="#1e293b">80</text><text x="82" y="164" text-anchor="end" font-size="11" fill="#1e293b">50</text><text x="82" y="260" text-anchor="end" font-size="11" fill="#1e293b">20</text><text x="84" y="56" text-anchor="end" font-size="11.5" font-weight="600" fill="#1e293b">P₁</text><text x="200" y="338" text-anchor="middle" font-size="11.5" fill="#1e293b">Q₁ = 30</text><text x="260" y="338" text-anchor="middle" font-size="11.5" font-weight="600" fill="#d97706">MR₁</text><text x="406" y="338" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563eb">D₁</text><text x="250" y="362" text-anchor="middle" font-size="11.5" fill="#1e293b">Q₁ (units)</text><line x1="490" y1="320" x2="490" y2="50" stroke="#1e293b" stroke-width="1.6"/><polygon points="486,58 490,48 494,58" fill="#1e293b"/><line x1="490" y1="320" x2="810" y2="320" stroke="#1e293b" stroke-width="1.6"/><polygon points="802,316 812,320 802,324" fill="#1e293b"/><text x="650" y="38" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">Segment 2: P₂ = 60 − 2Q₂</text><rect x="490" y="192" width="100" height="64" fill="#e2e8f0"/><line x1="490" y1="128" x2="790" y2="320" stroke="#2563eb" stroke-width="2.4"/><line x1="490" y1="128" x2="640" y2="320" stroke="#d97706" stroke-width="2.4"/><line x1="490" y1="256" x2="806" y2="256" stroke="#dc2626" stroke-width="2.4"/><line x1="590" y1="192" x2="590" y2="320" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="590" y1="192" x2="490" y2="192" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="590" cy="192" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><circle cx="590" cy="256" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><text x="742" y="246" font-size="11.5" font-weight="600" fill="#dc2626">MC = 20</text><text x="598" y="180" font-size="11.5" font-weight="600" fill="#1e293b">P₂ = 40</text><text x="528" y="232" text-anchor="middle" font-size="11" fill="#334155">profit 200</text><text x="482" y="132" text-anchor="end" font-size="11" fill="#1e293b">60</text><text x="482" y="196" text-anchor="end" font-size="11" fill="#1e293b">40</text><text x="482" y="260" text-anchor="end" font-size="11" fill="#1e293b">20</text><text x="484" y="56" text-anchor="end" font-size="11.5" font-weight="600" fill="#1e293b">P₂</text><text x="583" y="338" text-anchor="middle" font-size="11.5" fill="#1e293b">Q₂ = 10</text><text x="648" y="338" text-anchor="middle" font-size="11.5" font-weight="600" fill="#d97706">MR₂</text><text x="786" y="338" text-anchor="middle" font-size="11.5" font-weight="600" fill="#2563eb">D₂</text><text x="650" y="362" text-anchor="middle" font-size="11.5" fill="#1e293b">Q₂ (units)</text></svg>',
    },
    {
      kind: 'para',
      text: 'Why does segment 1 pay more? Measure elasticity at each optimum: $|e_1| = 50/30 = 5/3 \\approx 1.67$ for segment 1 against $|e_2| = (1/2) \\times (40/10) = 2$ for segment 2. Segment 1\'s buyers are less responsive, and the Lesson 6.1 markup rule holds segment by segment: $(50 - 20)/50 = 3/5 = 1/(5/3)$ and $(40 - 20)/40 = 1/2$. Students and matinee audiences get concessions precisely because they are the elastic segments — the quickest to walk away.',
    },
    {
      kind: 'formula',
      name: 'Inverse-Elasticity Markup Per Segment',
      latex: '\\frac{P_i - MC}{P_i} = \\frac{1}{|e_i|}',
      note: 'the less elastic segment carries the higher markup: $|e_1| = 5/3$ pays 50, while $|e_2| = 2$ pays 40.',
    },
    {
      kind: 'para',
      text: 'What did separation earn? Had the same seller posted one price for both segments, the best single price is about 46.67 on 40 units, earning about 1,067 — the final exercise set builds that arithmetic. Discrimination lifts profit to 1,100, charges the inelastic segment more (50) and the elastic segment less (40), and leaves total output at 40 either way. Keep that last fact in view; it returns at the end.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Equal Marginal Revenue Does Not Mean Equal Price',
      text: 'The rule equalises marginal revenues, not prices: $MR_1 = MR_2 = MC$ yields 50 and 40 because the elasticities differ. The common error is to stop a step early and charge one price in both segments — that is the uniform answer, not the discriminating pair.',
    },
    { kind: 'heading', text: 'First Degree: Selling Every Unit At Its Own Price' },
    {
      kind: 'para',
      text: 'Now imagine the negotiator perfected. In the first degree the seller charges each unit exactly the maximum its buyer would pay — not one rupee less, so nobody walks away; not one rupee more, so no surplus is left on the table. The demand curve now does double duty: it is the schedule of willingness to pay and, simultaneously, the seller\'s marginal revenue curve, because each unit brings in its own price instead of a price dragged down by the units before it.',
    },
    {
      kind: 'para',
      text: 'With every unit priced individually, the classic trade-off between price and quantity vanishes; only the stopping point remains. The answer is the competitive rule — sell every unit whose price covers its marginal cost, and stop where $P = MC$. On the standing demand that is $100 - 2Q = 20$, the efficient quantity of 40.',
    },
    {
      kind: 'example',
      title: 'Worked case 2 (first degree): a perfect discriminator on the standing demand P = 100 − 2Q with MC = 20 — find output, revenue, cost and profit, and compare with the single-price monopolist.',
      steps: [
        'Setup: every unit sells at its own price, so revenue is the whole area under the demand curve up to the last unit sold.',
        'Choose the last unit: sell while willingness to pay covers MC, so stop where $100 - 2Q = 20$.',
        'So, $Q = 40$ — the competitive quantity of the Lesson 6.2 ledger.',
        'Take revenue as the trapezoid under demand: $\\frac{1}{2} \\times (100 + 20) \\times 40 = 2{,}400$.',
        'Cost is the rectangle $20 \\times 40 = 800$.',
        'Profit: $2{,}400 - 800 = 1{,}600$.',
        'Compare: the single-price monopolist of Lesson 6.1 sold 20 units at 60, earning $(60 - 20) \\times 20 = 800$.',
        'Hence perfect discrimination exactly doubles profit here, and the 400 of deadweight loss has not evaporated — it has changed hands into seller profit.',
      ],
      answer: 'Q = 40, revenue 2,400, cost 800, profit 1,600 — double the single-price 800, with zero deadweight loss.',
    },
    {
      kind: 'equation',
      latex: 'R = \\frac{1}{2} \\times (100 + 20) \\times 40 = 2{,}400',
      note: 'the perfect discriminator\'s revenue: the full trapezoid under the demand curve up to the last unit sold.',
    },
    {
      kind: 'para',
      text: 'The figure below shades the trapezoid whole — that is the revenue 2,400. Inside it, the strip below the MC line is the cost rectangle of 800, and everything between demand and MC is profit: 1,600, the entire surplus the market can generate. The hollow circle marks where the single-price monopolist stopped, at 20 units and a price of 60.',
    },
    {
      kind: 'figure',
      caption: 'First-degree discrimination on P = 100 − 2Q. The whole shaded trapezoid is revenue, ½ × (100 + 20) × 40 = 2,400; the strip below MC is the cost rectangle 20 × 40 = 800; the region between demand and MC is profit 1,600 — the entire surplus. Selling runs to Q = 40, the competitive quantity, so no deadweight loss remains: the 400 of Lesson 6.2 is now seller profit. The hollow circle marks the single-price optimum (Q = 20, P = 60, profit 800).',
      svg: '<svg viewBox="0 0 560 400" width="100%" role="img" aria-label="Perfect price discrimination on the standing demand with the revenue trapezoid, cost rectangle and profit marked" font-family="Helvetica, Arial, sans-serif"><line x1="70" y1="330" x2="70" y2="60" stroke="#1e293b" stroke-width="1.6"/><polygon points="66,68 70,58 74,68" fill="#1e293b"/><line x1="70" y1="330" x2="486" y2="330" stroke="#1e293b" stroke-width="1.6"/><polygon points="478,326 488,330 478,334" fill="#1e293b"/><polygon points="70,70 390,278 390,330 70,330" fill="#e2e8f0"/><rect x="70" y="278" width="320" height="52" fill="#e2e8f0"/><line x1="70" y1="70" x2="470" y2="330" stroke="#2563eb" stroke-width="2.4"/><line x1="70" y1="278" x2="486" y2="278" stroke="#dc2626" stroke-width="2.4"/><line x1="390" y1="278" x2="390" y2="330" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="390" cy="278" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><circle cx="230" cy="174" r="4.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.2"/><text x="80" y="58" font-size="12" font-weight="600" fill="#2563eb">D: P = 100 − 2Q</text><text x="428" y="270" font-size="11.5" font-weight="600" fill="#dc2626">MC = 20</text><text x="95" y="252" font-size="11.5" fill="#1e293b">Revenue = 2,400</text><text x="160" y="190" text-anchor="middle" font-size="12" font-weight="600" fill="#334155">Profit = 1,600</text><text x="160" y="208" text-anchor="middle" font-size="10.5" fill="#334155">(the entire surplus)</text><text x="230" y="308" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Cost = 800</text><text x="240" y="168" font-size="10.5" fill="#64748b">single-price monopoly: Q = 20, P = 60</text><text x="62" y="74" text-anchor="end" font-size="11" fill="#1e293b">100</text><text x="62" y="282" text-anchor="end" font-size="11" fill="#1e293b">20</text><text x="390" y="346" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">Q = 40</text><text x="390" y="362" text-anchor="middle" font-size="10.5" fill="#1e293b">(the competitive quantity)</text><text x="56" y="54" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">P</text><text x="496" y="335" font-size="11.5" fill="#1e293b">Q (units)</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Welfare Surprise',
      text: 'Perfect discrimination produces the competitive quantity — 40 units — so the deadweight loss is zero. Yet buyers keep nothing: all 1,600 flows to the seller. Efficiency and fairness have come apart, because they answer different questions: how big the pie is, and who holds the slices.',
    },
    {
      kind: 'derivation',
      title: 'The Doubling Of Profit Under Perfect Discrimination',
      statement: 'For linear demand $P = a - bQ$ and constant marginal cost c, perfect discrimination exactly doubles the single-price profit.',
      steps: [
        { label: 'Recall the single-price optimum', formula: 'Q_m = \\frac{a - c}{2b}, \\quad \\pi_m = \\frac{(a - c)^2}{4b}', explanation: 'from Lesson 6.1: marginal revenue meets marginal cost halfway down the demand curve.' },
        { label: 'Find the discriminating output', formula: 'Q_d = \\frac{a - c}{b}', explanation: 'sell while willingness to pay covers marginal cost; stop where the demand price equals c.' },
        { label: 'Compute revenue and cost', formula: 'R = \\frac{(a + c)(a - c)}{2b}, \\quad C = \\frac{c(a - c)}{b}', explanation: 'revenue is the trapezoid under demand; cost is the rectangle of height c on the same base.' },
        { label: 'Subtract and simplify', formula: '\\pi_d = \\frac{(a - c)^2}{2b} = 2\\pi_m', explanation: 'the trapezoid minus the rectangle collapses to exactly twice the single-price profit.' },
      ],
      result: 'With linear demand and constant marginal cost, $\\pi_d = 2\\pi_m$: on the standing numbers, $800 \\to 1{,}600$.',
    },
    {
      kind: 'formula',
      name: 'The Doubling Rule',
      latex: '\\pi_d = \\frac{(a - c)^2}{2b} = 2\\pi_m',
      note: 'for linear demand and constant marginal cost — check: $6{,}400/8 = 800$ and $6{,}400/4 = 1{,}600$.',
    },
    {
      kind: 'para',
      text: 'Collect the chapter into one ledger. Four regimes on the same standing demand — single price, the block tariff worked below, perfect discrimination, and the competitive benchmark — differ in quantity, in profit and in who holds the surplus.',
    },
    {
      kind: 'table',
      caption: 'The surplus ledger of the standing demand, P = 100 − 2Q with MC = 20.',
      head: ['Regime', 'Q', 'Price(s) charged', 'Profit', 'Buyer surplus', 'DWL', 'Total surplus'],
      rows: [
        ['Single-price monopoly', '20', '60', '800', '400', '400', '1,200'],
        ['Block tariff (second degree)', '30', '80, 60, 40 by block', '1,200', '300', '100', '1,500'],
        ['Perfect discrimination (first degree)', '40', '100 down to 20, unit by unit', '1,600', '0', '0', '1,600'],
        ['Competition (benchmark)', '40', '20', '0', '1,600', '0', '1,600'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the ledger both ways. Down the rows, output climbs from 20 to the efficient 40, deadweight loss melts from 400 to zero, and profit climbs from 800 to 1,600. Across the buyer-surplus column the movement reverses — 400, 300, 0 — until competition flips the whole 1,600 to the buyers\' side. The size of the pie depends on the quantity sold; its division depends on the pricing regime. Those are separate judgements.',
    },
    { kind: 'heading', text: 'Second Degree: Pricing By The Block' },
    {
      kind: 'para',
      text: 'Between the extremes sits the degree that runs on no buyer information at all. A seller who cannot see who is at the counter — an electricity board cannot look into your kitchen — can let the quantity bought do the sorting. Post a block tariff: a published schedule in which the per-unit price falls with quantity, first block dearest, later blocks cheaper. Heavy users walk deep into the cheap blocks; light users stay near the top. The same self-selection powers bulk discounts, and a close cousin — the two-part tariff of a joining fee plus a low per-unit price — powers gyms and clubs.',
    },
    {
      kind: 'para',
      text: 'The buyer\'s rule fits in one line: take every block whose price is still below the value of its units, and stop where the schedule overtakes the demand curve.',
    },
    {
      kind: 'example',
      title: 'A declining block tariff on the standing demand: 80 per unit on the first 10 units, 60 on the next 10, and 40 beyond 20 — find output, revenue, profit and buyer surplus (MC = 20).',
      steps: [
        'Setup: the schedule steps down through 80, 60 and 40 against the demand $P = 100 - 2Q$.',
        'Walk the blocks: the 10th unit is worth exactly 80, the 20th exactly 60, the 30th exactly 40 — each block ends where demand crosses its price, as the stepped diagram below tracks.',
        'So, the buyer takes 30 units and stops: the 31st unit is worth only 38, below the 40 block price.',
        'Take revenue: $10 \\times 80 + 10 \\times 60 + 10 \\times 40 = 800 + 600 + 400 = 1{,}800$.',
        'Cost is $20 \\times 30 = 600$, so profit is $1{,}800 - 600 = 1{,}200$.',
        'Check the buyer: 30 units are worth $\\frac{1}{2} \\times (100 + 40) \\times 30 = 2{,}100$, so the buyer keeps $2{,}100 - 1{,}800 = 300$.',
        'Hence profit lands between the single-price 800 and the perfect 1,600, and the ten units from 30 to 40 stay unsold — a deadweight loss of 100.',
      ],
      answer: 'Q = 30; revenue 1,800; cost 600; profit 1,200; buyer surplus 300; deadweight loss 100.',
      figures: [
        {
          caption: 'The declining block tariff on P = 100 − 2Q. The stepped schedule charges 80, then 60, then 40; the buyer walks down it to Q = 30. The stepped area is revenue 1,800, the strip below MC is cost 600, and between them sits profit 1,200. Each block leaves the buyer a small surplus triangle of 100 (300 in all), and the units from 30 to 40 are the deadweight loss of 100.',
          svg: '<svg viewBox="0 0 480 380" width="100%" role="img" aria-label="Declining block tariff with three price blocks on the standing demand curve" font-family="Helvetica, Arial, sans-serif"><line x1="60" y1="330" x2="60" y2="60" stroke="#1e293b" stroke-width="1.6"/><polygon points="56,68 60,58 64,68" fill="#1e293b"/><line x1="60" y1="330" x2="458" y2="330" stroke="#1e293b" stroke-width="1.6"/><polygon points="450,326 460,330 450,334" fill="#1e293b"/><rect x="60" y="122" width="80" height="208" fill="#e2e8f0"/><rect x="140" y="174" width="80" height="156" fill="#e2e8f0"/><rect x="220" y="226" width="80" height="104" fill="#e2e8f0"/><rect x="60" y="278" width="240" height="52" fill="#e2e8f0"/><polygon points="60,70 140,122 60,122" fill="#94a3b8"/><polygon points="140,122 220,174 140,174" fill="#94a3b8"/><polygon points="220,174 300,226 220,226" fill="#94a3b8"/><polygon points="300,226 380,278 300,278" fill="#dc2626" fill-opacity="0.18"/><line x1="60" y1="70" x2="460" y2="330" stroke="#2563eb" stroke-width="2.2"/><line x1="60" y1="278" x2="458" y2="278" stroke="#dc2626" stroke-width="2.2"/><path d="M 60,122 L 140,122 L 140,174 L 220,174 L 220,226 L 300,226" fill="none" stroke="#d97706" stroke-width="2.6"/><line x1="300" y1="226" x2="300" y2="330" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="300" cy="226" r="4" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><text x="87" y="108" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">100</text><text x="160" y="158" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">100</text><text x="240" y="210" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">100</text><text x="180" y="250" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">profit 1,200</text><text x="180" y="308" text-anchor="middle" font-size="11" fill="#1e293b">cost 600</text><text x="390" y="270" font-size="11.5" font-weight="600" fill="#dc2626">MC = 20</text><text x="70" y="58" font-size="11.5" font-weight="600" fill="#2563eb">D: P = 100 − 2Q</text><text x="54" y="74" text-anchor="end" font-size="11" fill="#1e293b">100</text><text x="54" y="126" text-anchor="end" font-size="11" fill="#1e293b">80</text><text x="54" y="178" text-anchor="end" font-size="11" fill="#1e293b">60</text><text x="54" y="230" text-anchor="end" font-size="11" fill="#1e293b">40</text><text x="54" y="282" text-anchor="end" font-size="11" fill="#1e293b">20</text><text x="140" y="346" text-anchor="middle" font-size="11.5" fill="#1e293b">10</text><text x="220" y="346" text-anchor="middle" font-size="11.5" fill="#1e293b">20</text><text x="300" y="346" text-anchor="middle" font-size="11.5" fill="#1e293b">30</text><text x="380" y="346" text-anchor="middle" font-size="11.5" fill="#1e293b">40</text><text x="44" y="52" text-anchor="middle" font-size="11.5" font-weight="600" fill="#1e293b">P</text><text x="260" y="372" text-anchor="middle" font-size="11.5" fill="#1e293b">Q (units)</text></svg>',
        },
      ],
    },
    {
      kind: 'para',
      text: 'The nesting is the lesson: 800, then 1,200, then 1,600. Moving from a single price to the block tariff raises profit by 400 — of which 300 is deadweight loss recovered and 100 is surplus lifted from the buyer — and the seller never asked a question: the buyer\'s own demand did the sorting. The 300 of buyer surplus left in place and the 100 of deadweight loss are the price of not knowing who is buying.',
    },
    { kind: 'heading', text: 'The Two-Sided Honesty' },
    {
      kind: 'para',
      text: 'One pattern is common to every scheme: profit rises. That is the point of the exercise — a seller who cannot gain by discriminating simply posts the uniform price. On the standing demand profit climbs 800, 1,200, 1,600 as pricing grows finer; on the two-segment market, discrimination earns 1,100 against the best single price\'s 1,067.',
    },
    {
      kind: 'para',
      text: 'The pie itself is a different story, and honesty requires both sides. Degrees that push output toward the efficient 40 — first degree all the way, the block tariff to 30 — grow total surplus from 1,200 to 1,600 and 1,500. Third degree on our numbers kept output at 40 in both regimes: it re-sorted the units between segments, raised profit by about 33, cut buyer surplus by 50, and shrank the total by about 17. A classical result for linear demands says just this: when both segments are served either way, third-degree discrimination leaves output unchanged and moves surplus from buyers to the seller.',
    },
    {
      kind: 'para',
      text: 'Then there is fairness, which none of these numbers measures by itself. Perfect discrimination is the extreme case: the efficient quantity, zero deadweight loss, and every rupee of surplus in the seller\'s pocket. A judge who cares only about the size of the pie prefers it to single-price monopoly; a judge who cares about who eats prefers nearly anything else. The efficiency question and the fairness question are separate, and a full verdict on discrimination must answer both.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Transfer Device First',
      text: 'Compare the two ledgers. First degree: profit up 800, buyer surplus down 400, deadweight loss down 400 — the pie grows and the seller takes the growth and more. Third degree here: profit up 33, buyer surplus down 50, total surplus down 17 — the pie shrinks while the seller\'s slice grows.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Moves To Make Automatic',
      text: 'Make four moves automatic. Classify the degree from the scenario — haggling first, slabs and bulk discounts second, concessions and off-peak pricing third. Compute a two-segment optimum by setting MR = MC in each segment. State the perfect-discrimination facts — competitive quantity, zero deadweight loss, entire surplus to the seller, doubled profit under linear demand. Never call a cost-justified price gap discrimination.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of these is NOT one of the three conditions that make price discrimination possible?',
          options: [
            'The seller has market power',
            'Buyers can be separated into groups',
            'Resale can be prevented',
            'The good has a low marginal cost',
          ],
          answer: 3,
          explain: 'The three conditions are market power, buyer separation and prevented resale. The level of marginal cost decides how much surplus there is to fight over, not whether different prices are feasible — a high-cost seller can discriminate just as well.',
        },
        {
          q: 'A cinema charges less for the morning show, and less again for students on showing a card. Which degree is this, and what does the card mainly enforce?',
          options: [
            'First degree — the price matches each buyer\'s willingness to pay',
            'Second degree — the price varies with the quantity bought',
            'Third degree — separate prices for identifiable segments; the card keeps them separate and blocks resale',
            'Third degree — the card makes student demand more elastic',
          ],
          answer: 2,
          explain: 'Time-of-day and student pricing are third degree: separate uniform prices for visible segments. The card enforces separation and stops a student buying cheap tickets for non-students — that would be resale. First degree would mean haggling with every customer; second degree varies the price with quantity, not with the buyer.',
        },
        {
          q: 'With P₁ = 80 − Q₁, P₂ = 60 − 2Q₂ and MC = 20, third-degree pricing yields which total output and total profit?',
          options: [
            'Q = 40 and profit 1,100',
            'Q = 40 and profit about 1,067',
            'Q = 30 and profit 900',
            'Q = 20 and profit 800',
          ],
          answer: 0,
          explain: 'Per segment, $80 - 2Q_1 = 20$ gives $Q_1 = 30$ with $P_1 = 50$, and $60 - 4Q_2 = 20$ gives $Q_2 = 10$ with $P_2 = 40$; profit is $(50 - 20) \\times 30 + (40 - 20) \\times 10 = 1{,}100$ on 40 units. About 1,067 is the best single price; 900 is segment 1 alone; 800 is Lesson 6.1\'s single-price monopoly on the standing demand.',
        },
        {
          q: 'Under perfect discrimination on P = 100 − 2Q with MC = 20, which statement is exactly right?',
          options: [
            'Output is 20 and a deadweight loss of 400 remains',
            'Output is 40 — the competitive quantity — with no deadweight loss, and the seller holds all 1,600 of surplus',
            'Output is 40 and buyers keep the same surplus as under competition',
            'Output is 40 and total surplus exceeds the competitive level',
          ],
          answer: 1,
          explain: 'The perfect discriminator sells until P = MC, so Q = 40 — exactly the competitive quantity — and the 400 of deadweight loss disappears. But the seller captures the entire surplus, so buyer surplus is zero, not the competitive 1,600; and total surplus can only equal, never exceed, the competitive 1,600.',
        },
        {
          q: 'In the two-segment case, segment 1 (elasticity 5/3 at its optimum) pays 50 while segment 2 (elasticity 2) pays 40. Which general rule is at work?',
          options: [
            'The larger segment always pays the higher price',
            'The markup follows (P − MC)/P = 1/|e|, so less responsive buyers sustain higher markups',
            'Marginal cost is higher in segment 1',
            'Elasticity is irrelevant once MR = MC holds in each segment',
          ],
          answer: 1,
          explain: 'This is the inverse-elasticity rule: $(50 - 20)/50 = 3/5 = 1/(5/3)$ and $(40 - 20)/40 = 1/2$. Size does not matter — a small but stubborn segment would also pay more; marginal cost is 20 in both segments; and MR = MC is exactly what generates the elasticity markup.',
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
              q: 'An institute sells recorded lectures: serious aspirants demand $P_1 = 60 - Q_1$ and casual learners $P_2 = 40 - Q_2$ (rupees per subscription), with MC = 10 per subscription. Find each segment\'s price and quantity and the total profit, and confirm that the less elastic segment pays more.',
              solution: [
                'Setup: with constant MC the segments are independent — set each segment\'s MR equal to 10.',
                'Take segment 1: $MR_1 = 60 - 2Q_1 = 10$ gives $Q_1 = 25$ and $P_1 = 60 - 25 = 35$.',
                'Now, segment 2: $MR_2 = 40 - 2Q_2 = 10$ gives $Q_2 = 15$ and $P_2 = 40 - 15 = 25$.',
                'Check the markups: $(35 - 10) \\times 25 = 625$ and $(25 - 10) \\times 15 = 225$.',
                'Hence total profit is $625 + 225 = 850$, and segment 1 pays more — it is the less elastic: $|e_1| = 35/25 = 1.4$ against $|e_2| = 25/15 \\approx 1.67$.',
              ],
              answer: 'Q₁ = 25 at P₁ = 35; Q₂ = 15 at P₂ = 25; total profit 850.',
            },
            {
              q: 'Name the condition that fails — or holds — in each case, and why: (i) a wheat farmer at a competitive mandi tries to charge her neighbour a premium over the mandi price; (ii) a bookshop offers a student discount on a bestselling paperback; (iii) a dentist quotes different fees to different patients.',
              solution: [
                '(i) Market power fails: the farmer is a price taker, and her neighbour can buy identical wheat at the mandi price.',
                '(ii) Resale prevention fails: a paperback is easy to resell, so students could buy at the discount and undercut the shop to full-price readers until the gap closes.',
                '(iii) All three hold: the dentist has market power, meets buyers one at a time, and a filling cannot be resold — personalised fees are first-degree-style pricing.',
                'Hence feasibility is a property of the market, not of the seller\'s ambition.',
              ],
              answer: '(i) no market power; (ii) resale cannot be prevented; (iii) all three conditions hold.',
            },
            {
              q: 'A monopolist with demand $P = 120 - 2Q$ and MC = 20 can charge every unit its own price. Find output, revenue, cost and profit, and verify the doubling rule against the single-price profit.',
              solution: [
                'Setup: sell while the price covers MC, so stop where $120 - 2Q = 20$, giving $Q = 50$.',
                'Take revenue as the trapezoid under demand: $\\frac{1}{2} \\times (120 + 20) \\times 50 = 3{,}500$.',
                'So, cost is $20 \\times 50 = 1{,}000$ and profit is $3{,}500 - 1{,}000 = 2{,}500$.',
                'Now, the single price: $MR = 120 - 4Q = 20$ gives $Q = 25$, $P = 70$ and profit $(70 - 20) \\times 25 = 1{,}250$.',
                'Hence $2{,}500 = 2 \\times 1{,}250$ — the doubling rule for linear demand with constant marginal cost.',
              ],
              answer: 'Q = 50, revenue 3,500, cost 1,000, profit 2,500 — exactly double the single-price 1,250.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A gym with MC = 20 per session faces a member with demand $P = 100 - 2Q$. It charges a joining fee of 400 plus 20 per session. Find attendance, the gym\'s profit, the member\'s surplus, and the fee that would extract the entire surplus.',
              solution: [
                'Setup: the per-session price equals MC, so the member attends until willingness to pay falls to 20: $100 - 2Q = 20$, so $Q = 40$.',
                'Payments: the fee 400 plus usage $20 \\times 40 = 800$, a total of 1,200.',
                'Take profit: cost is $20 \\times 40 = 800$, so profit is $1{,}200 - 800 = 400$ — exactly the joining fee.',
                'Check the member: 40 sessions are worth $\\frac{1}{2} \\times (100 + 20) \\times 40 = 2{,}400$; paying 1,200 leaves surplus 1,200.',
                'So, a fee of 1,600 — the full triangle above the per-session price — leaves the member nothing and the gym the whole 1,600.',
                'Hence attendance is the efficient 40 throughout: the marginal session is priced at MC, exactly as perfect discrimination prices it.',
              ],
              answer: 'Q = 40; profit 400; member surplus 1,200; a fee of 1,600 captures the entire surplus.',
            },
            {
              q: 'Return to the lesson\'s segments, $P_1 = 80 - Q_1$ and $P_2 = 60 - 2Q_2$, with MC = 20. Show that the best single price earns about 1,067, compute buyer surplus under both regimes, and show that total surplus falls by about 17 under discrimination.',
              solution: [
                'Setup: at one price P (below 60, so both segments buy), total demand is $Q = (80 - P) + (60 - P)/2 = 110 - 1.5P$.',
                'Invert: $P = \\frac{220 - 2Q}{3}$, so $MR = \\frac{220 - 4Q}{3}$; setting this equal to 20 gives $Q = 40$.',
                'So, $P = \\frac{140}{3} \\approx 46.67$ and profit $= \\frac{80}{3} \\times 40 \\approx 1{,}066.67$ — below the 1,100 of discrimination.',
                'Check quantities: $Q_1 = \\frac{100}{3} \\approx 33.3$ and $Q_2 = \\frac{20}{3} \\approx 6.7$ — the uniform price sits between 50 and 40.',
                'Buyer surplus, single price: $\\frac{1}{2} \\times \\frac{100}{3} \\times \\frac{100}{3} + \\frac{1}{2} \\times \\frac{40}{3} \\times \\frac{20}{3} = \\frac{5{,}000}{9} + \\frac{400}{9} = 600$.',
                'Buyer surplus, discrimination: $\\frac{1}{2} \\times 30 \\times 30 + \\frac{1}{2} \\times 20 \\times 10 = 450 + 100 = 550$.',
                'So, profit rises by $\\frac{100}{3} \\approx 33$ while buyer surplus falls by 50; total surplus falls by $\\frac{50}{3} \\approx 16.7$ at unchanged output.',
                'Hence third-degree discrimination here reshuffles surplus rather than enlarging the pie.',
              ],
              answer: 'Single price: profit about 1,067 and buyer surplus 600; discrimination: 1,100 and 550; total surplus falls by 50/3, about 17.',
            },
            {
              q: 'Verify the inverse-elasticity rule in the lesson\'s third-degree case: compute each segment\'s elasticity at its optimum, check that $(P_i - 20)/P_i = 1/|e_i|$ in both, and name the segment that bears the larger markup.',
              solution: [
                'Setup: for direct demand, $e = \\frac{dQ}{dP} \\cdot \\frac{P}{Q}$.',
                'Take segment 1: $Q_1 = 80 - P_1$ gives $\\frac{dQ}{dP} = -1$, and at $P_1 = 50$, $Q_1 = 30$: $|e_1| = \\frac{50}{30} = \\frac{5}{3}$.',
                'Now, segment 2: $Q_2 = 30 - \\frac{P_2}{2}$ gives $\\frac{dQ}{dP} = -\\frac{1}{2}$, and at $P_2 = 40$, $Q_2 = 10$: $|e_2| = 2$.',
                'Check segment 1: Lerner $\\frac{50 - 20}{50} = \\frac{3}{5}$, and $\\frac{1}{5/3} = \\frac{3}{5}$.',
                'Check segment 2: Lerner $\\frac{40 - 20}{40} = \\frac{1}{2}$, and $\\frac{1}{2}$.',
                'Hence the less elastic segment 1 (5/3 against 2) bears the larger markup, 30 against 20 — less responsive buyers sustain higher markups.',
              ],
              answer: 'Segment 1: |e| = 5/3 with Lerner 3/5; segment 2: |e| = 2 with Lerner 1/2; the rule holds in both, so the less elastic segment pays more.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'micro-regulation-remedies',
  number: '6.4',
  title: 'Regulation Remedies',
  concepts: [
    'marginal-cost pricing',
    'average-cost pricing',
    'natural monopoly',
    'public provision',
    'antitrust law',
    'regulatory capture',
    'Averch-Johnson effect',
    'residual deadweight loss',
  ],
  objectives: [
    'Compute a monopolist\'s profit under a marginal-cost price cap and state exactly when the cap is sustainable.',
    'Locate an average-cost price cap numerically and compute the residual deadweight loss it leaves behind.',
    'Define a natural monopoly with the subadditivity condition and explain the regulate-or-own choice with Indian examples.',
    'Name the three standard failure modes of regulation and match each remedy to the market condition that favours it.',
  ],
  prerequisites: ['micro-the-deadweight-ledger'],
  blocks: [
    { kind: 'para', text: 'Lesson 6.2 ended with a diagnosis, not a prescription. On the standing model — demand $P = 100 - 2Q$ with $MC = 20$ — the monopolist produces $Q = 20$, sells at $P = 60$, and earns 800; the competitive benchmark produces $Q = 40$ at $P = 20$. The ledger recorded two grievances: a **transfer** of 800, consumer surplus that became profit, and a **deadweight loss** of 400, the surplus on units 21 through 40 that nobody received. Lesson 6.3 showed a discriminating monopolist can claw part of the 400 back. This lesson asks the complementary question: when the firm must charge one price, what can a **regulator** do?' },
    { kind: 'para', text: 'The answer is not one instrument but four, and the choice turns on a number we have kept at zero so far: the fixed cost $F$. A price rule lives or dies by whether the firm can pay its fixed costs out of the allowed price. So we keep $P = 100 - 2Q$ and $MC = 20$, but from here on the technology requires $F = 300$ whenever the arithmetic needs one, and each switch is announced.' },
    { kind: 'heading', text: 'The Disease and the Remedy Map' },
    { kind: 'para', text: 'First restate the disease with the fixed cost present, because the 400 is immune to $F$. With $F = 300$ the monopolist still picks $Q = 20$ and $P = 60$: a lump-sum cost never touches $MR = MC$. Profit falls from 800 to $800 - 300 = 500$, so the firm operates. Consumers still keep 400 and still hand over the transfer of 800; the deadweight loss is untouched. The derivation below shows why $F$ cancels out of the harm ledger — which is why it cannot cancel out of the remedy choice.' },
    { kind: 'para', text: 'The remedy map below organises everything this lesson computes. Read each branch as a sentence: apply this rule, when this condition holds, accepting this failure mode. Two branches keep the firm private and regulate its price; one changes ownership; one changes structure.' },
    { kind: 'derivation', title: 'A fixed cost cancels out of the deadweight ledger', statement: 'Show that the deadweight loss of 400 on the standing model is unchanged when the firm must pay a fixed cost F.', steps: [
      { label: 'Write total surplus', formula: 'TS(Q) = 100Q - Q^2 - 20Q - F', explanation: 'Gross willingness to pay is the area under demand, $100Q - Q^2$; the firm pays $20Q$ variable plus $F$ fixed.' },
      { label: 'Evaluate at each output', formula: 'TS(40) = 1600 - F, \\quad TS(20) = 1200 - F', explanation: 'Efficiency is still $Q = 40$: a lump-sum $F$ touches neither marginal cost nor marginal value.' },
      { label: 'Subtract', formula: 'TS(40) - TS(20) = 400', explanation: 'The $-F$ appears in both and cancels: the monopoly DWL is 400 whatever the fixed cost.' },
    ], result: 'The DWL of 400 is independent of $F$; the fixed cost changes only who can survive which remedy.' },
    { kind: 'figure', caption: 'Figure 1 — The remedy map. Each branch states its rule, the condition under which it is the right tool, and its failure mode; the numbers are the standing model with $F = 300$.', svg: '<svg viewBox="0 0 920 300" width="100%" role="img" aria-label="Map of four monopoly remedies with their rules and failure modes"><rect x="330" y="16" width="260" height="56" rx="10" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/><text x="460" y="40" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">The monopoly problem</text><text x="460" y="60" text-anchor="middle" font-size="11.5" fill="#1e293b">Q = 20, P = 60, profit 800, DWL 400</text><path d="M460,72 V118 H120 V170" fill="none" stroke="#d97706" stroke-width="1.6"/><path d="M460,72 V118 H340 V170" fill="none" stroke="#d97706" stroke-width="1.6"/><path d="M460,72 V118 H580 V170" fill="none" stroke="#d97706" stroke-width="1.6"/><path d="M460,72 V118 H800 V170" fill="none" stroke="#d97706" stroke-width="1.6"/><rect x="20" y="170" width="200" height="122" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/><text x="120" y="192" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">1 · Marginal-cost pricing</text><text x="120" y="214" text-anchor="middle" font-size="10.5" fill="#1e293b">Rule: cap P = MC = 20</text><text x="120" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b">Result: Q = 40, DWL = 0</text><text x="120" y="254" text-anchor="middle" font-size="10.5" fill="#1e293b">Needs: F = 0, or a subsidy</text><text x="120" y="274" text-anchor="middle" font-size="10.5" fill="#1e293b">Fails: F &gt; 0 → loss -300</text><rect x="240" y="170" width="200" height="122" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.8"/><text x="340" y="192" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563eb">2 · Average-cost pricing</text><text x="340" y="214" text-anchor="middle" font-size="10.5" fill="#1e293b">Rule: cap P = ATC ≈ 28.4</text><text x="340" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b">Result: Q ≈ 35.8, profit 0</text><text x="340" y="254" text-anchor="middle" font-size="10.5" fill="#1e293b">Needs: no subsidy at all</text><text x="340" y="274" text-anchor="middle" font-size="10.5" fill="#1e293b">Fails: residual DWL ≈ 18</text><rect x="480" y="170" width="200" height="122" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.8"/><text x="580" y="192" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#d97706">3 · Public provision</text><text x="580" y="214" text-anchor="middle" font-size="10.5" fill="#1e293b">Rule: the state owns it</text><text x="580" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b">Result: price set by policy</text><text x="580" y="254" text-anchor="middle" font-size="10.5" fill="#1e293b">Needs: natural monopoly</text><text x="580" y="274" text-anchor="middle" font-size="10.5" fill="#1e293b">Fails: costs drift, politics</text><rect x="700" y="170" width="200" height="122" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="800" y="192" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#7c3aed">4 · Antitrust law</text><text x="800" y="214" text-anchor="middle" font-size="10.5" fill="#1e293b">Rule: break up or police it</text><text x="800" y="234" text-anchor="middle" font-size="10.5" fill="#1e293b">Result: rivalry restored</text><text x="800" y="254" text-anchor="middle" font-size="10.5" fill="#1e293b">Needs: no scale economies</text><text x="800" y="274" text-anchor="middle" font-size="10.5" fill="#1e293b">Fails: slow; loses scale</text></svg>' },
    { kind: 'heading', text: 'Remedy One — Marginal-Cost Pricing' },
    { kind: 'para', text: 'The efficiency complaint was that the monopolist sells too little. The direct cure caps the price at marginal cost and lets demand decide quantity. A **price cap** is a legal maximum: the firm may charge less, never more. Set the cap at $P = MC = 20$ and the firm sells every unit for which demand exceeds 20, up to $Q = 40$. The cap turns the monopolist into a price taker: the deadweight loss of 400 vanishes and consumer surplus returns to its full 1600 — the competitive benchmark of lesson 6.2.' },
    { kind: 'para', text: 'But a remedy graded only on efficiency is being graded on a curve. The regulator must also ask: can the firm live at this price? That is a question about the firm\'s finances, and its answer depends entirely on the fixed cost.' },
    { kind: 'formula', name: 'Marginal-cost pricing rule', latex: 'P^{\\text{cap}} = MC', note: 'Cap the price at marginal cost; output settles where demand crosses MC, the competitive output. Survivable only with F = 0 or a separate fund for F.' },
    { kind: 'derivation', title: 'Break-even under a marginal-cost cap', statement: 'Compute the monopolist\'s profit under the cap P = 20 on the standing model with no fixed cost.', steps: [
      { label: 'Revenue', formula: 'TR = 20 \\times 40 = 800', explanation: 'At the capped price demand gives $Q = 40$ units at 20 each.' },
      { label: 'Cost', formula: 'TC = 20 \\times 40 + 0 = 800', explanation: 'Variable cost is $MC \\times Q$; the standing model has $F = 0$.' },
      { label: 'Profit', formula: '\\pi = 800 - 800 = 0', explanation: 'The firm exactly breaks even: the price covers marginal cost and there is no fixed cost on top.' },
    ], result: 'With $F = 0$, marginal-cost pricing delivers $Q = 40$, zero deadweight loss and exactly zero profit.' },
    { kind: 'para', text: 'So on the standing model the remedy is free: the monopolist is squeezed to zero economic profit and no tax money changes hands. Pause on why. At $Q = 40$ the firm\'s average total cost is $ATC = (0 + 20 \\times 40)/40 = 20$, exactly the capped price. The cap is survivable because average cost falls all the way to marginal cost — which happens only with no fixed cost at all.' },
    { kind: 'example', title: 'Marginal-cost pricing with a fixed cost of 300', steps: [
      'Take the same firm but with $F = 300$: the cap still forces $P = 20$ and $Q = 40$.',
      'Revenue is $TR = 20 \\times 40 = 800$.',
      'Total cost is $TC = 300 + 20 \\times 40 = 1100$.',
      'So profit is $800 - 1100 = -300$: the deficit equals the fixed cost, because the price covers variable cost per unit and nothing more.',
      'Hence the firm exits unless the state pays a subsidy of 300.',
    ], answer: 'Under $P = MC$ with $F = 300$, profit is $-300$; the efficient point survives only with a 300 subsidy.' },
    { kind: 'callout', tone: 'warn', title: 'The zero-fixed-cost coincidence', text: 'Marginal-cost pricing looks free on the standing model only because lesson 6.1 gave the monopolist no fixed cost. For any technology with $F > 0$, average cost sits above marginal cost at every output, so a price equal to MC never covers total cost. The efficient price and the break-even price are different numbers whenever fixed costs exist — that fact drives every remaining remedy.' },
    { kind: 'para', text: 'The state could pay the 300. A lump-sum subsidy leaves the margin untouched — the firm still faces $P = MC$ and still produces 40 — so total surplus is maximised at $1600 - 300 = 1300$ net of the tax. Whether that beats the alternatives depends on what raising 300 costs elsewhere; Public Economics owns that question. The honest summary: perfectly efficient, and perfectly unaffordable for any firm with fixed costs, unless somebody else writes the cheque.' },
    { kind: 'heading', text: 'Remedy Two — Average-Cost Pricing' },
    { kind: 'para', text: 'If the cap cannot sit at marginal cost without bankrupting the firm, the next question is: what is the lowest price at which the firm survives unaided? The answer is the price that just equals average total cost. **Average-cost pricing** caps the price where demand crosses ATC: the firm earns exactly zero economic profit and stays in business. With $F = 300$ the average cost curve is $ATC = 20 + 300/Q$, a rectangular hyperbola falling toward 20 as $Q$ grows, never reaching marginal cost.' },
    { kind: 'para', text: 'Finding the cap is now a piece of numerical detective work, because the condition $P = ATC$ along demand is not a linear equation. The derivation below solves it twice: once by bracketing, as you would check it with no calculator, and once exactly, with the quadratic formula.' },
    { kind: 'formula', name: 'Average-cost pricing rule', latex: 'P^{\\text{cap}} = ATC = MC + \\frac{F}{Q}', note: 'Cap the price where demand meets average total cost: the firm covers all costs including F and earns zero profit, at the cost of a small residual deadweight loss.' },
    { kind: 'equation', latex: '100 - 2Q = 20 + \\frac{300}{Q}', note: 'The average-cost cap on the standing model with F = 300: the demand price must equal average total cost.' },
    { kind: 'derivation', title: 'Locating the average-cost cap', statement: 'Find where the demand curve P = 100 - 2Q crosses average total cost ATC = 20 + 300/Q.', steps: [
      { label: 'Set up', formula: '100 - 2Q = 20 + \\frac{300}{Q}', explanation: 'The cap price must lie on both curves at once.' },
      { label: 'Bracket', formula: 'Q = 35: \; 30 > 28.6 \\quad Q = 36: \; 28 < 28.3', explanation: 'At $Q = 35$ demand is above ATC, so profit is positive; at $Q = 36$ it is below, a loss. The crossing lies between 35 and 36.' },
      { label: 'Clear the fraction', formula: '80Q - 2Q^2 = 300 \;\\Rightarrow\; Q^2 - 40Q + 150 = 0', explanation: 'Multiply by $Q$ and collect terms.' },
      { label: 'Solve the quadratic', formula: 'Q = \\frac{40 + \\sqrt{1600 - 600}}{2} = \\frac{40 + \\sqrt{1000}}{2} \\approx 35.8', explanation: 'Take the larger root; the smaller root near 4.2 sits where ATC is enormous.' },
      { label: 'Read off the price', formula: 'P = 100 - 2(35.8) \\approx 28.4', explanation: 'Check: $ATC = 20 + 300/35.8 = 28.4$, so profit is zero.' },
    ], result: 'The average-cost cap sits at $Q \\approx 35.8$, $P \\approx 28.4$; the firm survives with zero profit.' },
    { kind: 'para', text: 'Two things were given up to buy that survival. The price sits above marginal cost, so output stops short of 40 and a deadweight loss returns — but a small one. The figure below assembles the comparison: the monopoly point from lesson 6.1, the marginal-cost cap at $(40, 20)$, and the average-cost cap near $(35.8, 28.4)$, each regime\'s deadweight region shaded.' },
    { kind: 'figure', caption: 'Figure 2 — The two price caps on the standing diagram, with $F = 300$. The marginal-cost cap lands at $(40, 20)$ where demand crosses MC: zero deadweight loss, but the price sits below ATC and the firm needs a subsidy. The average-cost cap lands near $(35.8, 28.4)$ where demand crosses ATC: the firm breaks even unaided, and only the small shaded triangle from 35.8 to 40 — about 18 — stays dead. The pale large triangle is the unregulated monopoly\'s 400.', svg: '<svg viewBox="0 0 760 470" width="100%" role="img" aria-label="Demand, marginal cost and average cost curves with the marginal-cost cap at (40, 20) and the average-cost cap near (35.8, 28.4), with deadweight regions shaded"><polygon points="334,200 334,340 578,340" fill="#dc2626" fill-opacity="0.07"/><polygon points="527,310.6 527,340 578,340" fill="#7c3aed" fill-opacity="0.32" stroke="#7c3aed" stroke-width="1.4"/><line x1="90" y1="60" x2="90" y2="410" stroke="#1e293b" stroke-width="1.8"/><line x1="90" y1="410" x2="700" y2="410" stroke="#1e293b" stroke-width="1.8"/><line x1="86" y1="60" x2="90" y2="60" stroke="#1e293b" stroke-width="1.2"/><line x1="86" y1="200" x2="90" y2="200" stroke="#1e293b" stroke-width="1.2"/><line x1="86" y1="340" x2="90" y2="340" stroke="#1e293b" stroke-width="1.2"/><line x1="334" y1="410" x2="334" y2="414" stroke="#1e293b" stroke-width="1.2"/><line x1="578" y1="410" x2="578" y2="414" stroke="#1e293b" stroke-width="1.2"/><line x1="90" y1="60" x2="700" y2="410" stroke="#1e293b" stroke-width="2.4"/><line x1="90" y1="340" x2="700" y2="340" stroke="#334155" stroke-width="2.4"/><polyline points="138.8,77.5 151,130 163.2,165 187.6,208.8 212,235 248.6,259.2 285.2,274.4 334,287.5 395,298 456,305 517,310 578,313.8 639,316.7 700,319" fill="none" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/><line x1="138.8" y1="77.5" x2="131" y2="62" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3"/><circle cx="334" cy="200" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="578" cy="340" r="4.5" fill="#334155" stroke="#ffffff" stroke-width="1.5"/><circle cx="527" cy="310.6" r="4.5" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/><line x1="344" y1="192" x2="337" y2="197" stroke="#dc2626" stroke-width="1.2"/><line x1="584" y1="358" x2="579" y2="346" stroke="#334155" stroke-width="1.2"/><line x1="588" y1="286" x2="530" y2="308" stroke="#d97706" stroke-width="1.2"/><line x1="605" y1="374" x2="577" y2="345" stroke="#7c3aed" stroke-width="1.2"/><text x="92" y="48" font-size="11.5" fill="#1e293b">P (price per unit)</text><text x="695" y="430" text-anchor="end" font-size="11.5" fill="#1e293b">Q (units)</text><text x="84" y="64" text-anchor="end" font-size="10.5" fill="#1e293b">100</text><text x="84" y="204" text-anchor="end" font-size="10.5" fill="#1e293b">60</text><text x="84" y="344" text-anchor="end" font-size="10.5" fill="#1e293b">20</text><text x="334" y="428" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="578" y="428" text-anchor="middle" font-size="10.5" fill="#1e293b">40</text><text x="205" y="112" font-size="12" fill="#1e293b">Demand: P = 100 - 2Q</text><text x="96" y="331" font-size="12" fill="#334155">MC = 20</text><text x="326" y="305" text-anchor="end" font-size="12" fill="#d97706">ATC = 20 + 300/Q</text><text x="348" y="186" font-size="12" fill="#dc2626">Monopoly: (20, 60)</text><text x="572" y="362" text-anchor="end" font-size="12" fill="#334155">MC cap (40, 20): DWL = 0</text><text x="592" y="266" font-size="12" fill="#d97706">AC cap</text><text x="592" y="282" font-size="11" fill="#d97706">(Q ≈ 35.8, P ≈ 28.4)</text><text x="520" y="330" text-anchor="end" font-size="11.5" fill="#dc2626">DWL = 400 (monopoly)</text><text x="600" y="388" text-anchor="end" font-size="11.5" fill="#7c3aed">Residual DWL ≈ 18</text></svg>' },
    { kind: 'example', title: 'The residual deadweight loss of the average-cost cap', steps: [
      'Take the cap price $P \\approx 28.4$ against marginal cost 20: the margin over cost is $8.4$.',
      'Take the shortfall from the efficient output: $40 - 35.8 = 4.2$ units.',
      'The deadweight loss is the triangle: $\\frac{1}{2} \\times 8.4 \\times 4.2 = 17.64$.',
      'Check a coarser rounding — stopping the bracket at $Q \\approx 35.6$, $P \\approx 28.8$ — which gives $\\frac{1}{2} \\times 8.8 \\times 4.4 \\approx 19.4$: under 20 on any honest rounding, and 4 to 5 percent of the original 400.',
      'Hence roughly 18 of the 400 stays dead; about 382 is recovered without a rupee of subsidy.',
    ], answer: 'Residual DWL $\\approx 17.6$ — under 5 percent of the monopoly\'s 400.' },
    { kind: 'formula', name: 'Deadweight loss under a price cap', latex: 'DWL = \\frac{1}{2} \\times (P^{\\text{cap}} - MC) \\times (Q_c - Q^{\\text{cap}})', note: 'The triangle between the capped and competitive outputs, priced at the gap between the cap and marginal cost.' },
    { kind: 'para', text: 'Notice the shape of the trade. Marginal-cost pricing buys perfect efficiency at the cost of a 300 subsidy; average-cost pricing buys about 96 percent of the efficiency for free. Under the subsidised MC cap consumers get 1600 and taxpayers lose 300, so total surplus is 1300. Under the AC cap consumers keep $\\frac{1}{2} \\times (100 - 28.4) \\times 35.8 \\approx 1282$ untaxed, and 1300 minus 1282 is 18 — the residual loss to within rounding. The accounts reconcile, the sign of an honest ledger. (Lesson 6.3\'s discriminating monopolist could do better still — an entry fee can cover $F$ while the usage price stays at MC — but a single-price regulator cannot write two-part tariffs; that design belongs to the industrial-organization register.)' },
    { kind: 'callout', tone: 'insight', title: 'Second-best arithmetic', text: 'Average-cost pricing is the textbook second-best remedy: it knowingly accepts a small efficiency loss — about 18 here — to avoid a larger problem, financing the fixed cost through taxation or losing the firm altogether. When the first-best price cannot lawfully be charged, the best sustainable price is the one that just covers total cost.' },
    { kind: 'para', text: 'One honest caveat: the average-cost cap is sustainable, but it is also a licence to relax. A firm guaranteed zero profit at a price built from its own costs has little incentive to hold costs down — every rupee of cost inflation passes into the allowed price. That is the seed of the regulator\'s problems at the end of this lesson.' },
    { kind: 'heading', text: 'Remedy Three — Public Provision and Natural Monopoly' },
    { kind: 'para', text: 'Both price caps keep the firm private and the regulator outside it. For a large class of markets — water, the electricity grid, rail track — a single provider exists for a deeper reason, and the menu changes from manage-the-price to regulate-or-own.' },
    { kind: 'para', text: 'The standing model with $F = 300$ is already a miniature of that case. Fixed cost is paid once to serve any number of units; split the market in two and the fixed cost is paid twice. The check below makes it concrete, and it explains why "just break it up and let them compete" can be the most expensive remedy of all for a grid: duplication multiplies the one cost that was lumpy to begin with.' },
    { kind: 'callout', tone: 'definition', title: 'Natural monopoly', text: 'A market is said to be a natural monopoly if one firm can serve the whole of market demand at lower total cost than any combination of two or more firms. Thus, $C(Q) < C(Q_1) + C(Q_2)$ whenever $Q_1 + Q_2 = Q$ with both parts positive — the cost function is subadditive over the relevant range.' },
    { kind: 'example', title: 'Two half-size water firms cost more than one', steps: [
      'Take the standing firm at its average-cost output: $TC = 300 + 20 \\times 35.8 = 1016$.',
      'Split the same 35.8 units between two firms, each serving 17.9.',
      'Each firm pays its own fixed cost: $300 + 20 \\times 17.9 = 658$ each.',
      'Two firms together cost $2 \\times 658 = 1316$.',
      'Hence duplication costs $1316 - 1016 = 300$ — exactly one extra copy of $F$.',
    ], answer: 'One firm: 1016; two firms: 1316; the difference is exactly one extra $F = 300$.' },
    { kind: 'para', text: 'For example, the Indian registers where this case is made qualitatively:' },
    { kind: 'list', items: [
      '(i) State electricity boards and the transmission grid: one set of wires carries whoever generates the power.',
      '(ii) Municipal water and sewerage: the pipe network is nearly the whole cost, and nobody lays a second set of pipes on the same street.',
      '(iii) Rail track and, historically, the landline telephone network: the fixed infrastructure dwarfs the marginal cost of one more user.',
    ], ordered: false, marker: 'roman' },
    { kind: 'para', text: 'Where the natural-monopoly condition holds, the choice is **regulate or own**. Regulating means the two caps of this lesson applied to a private concession. Owning means **public provision**: the state supplies the service and sets the price politically, often at average cost or below with budget support for the gap. India\'s registers contain both — electricity distribution runs largely through state electricity boards and distribution companies, while municipal water is run by city and state utilities. Public provision does not abolish this lesson\'s arithmetic; it relocates it inside the ministry: someone still covers $F$, and the cost question does not vanish because the shareholder is now the state.' },
    { kind: 'heading', text: 'Remedy Four — Antitrust Law' },
    { kind: 'para', text: 'The first three remedies accept the monopoly and manage its price or ownership. The fourth attacks its existence. **Antitrust law** — competition law — polices how monopoly positions are built and used: it can break up a dominant firm, block the mergers that would create one, or punish exclusionary conduct, pricing and contracting designed to drive rivals out. Antitrust suits a monopoly assembled by merger or misconduct where scale economies are modest; against a genuine natural monopoly, splitting one firm means paying for two grids.' },
    { kind: 'para', text: 'In India the register is the Competition Commission of India (CCI), constituted under the Competition Act, 2002, which investigates cartels, abuse of dominance and combinations — mergers above threshold sizes. The classical tradition behind it is American: the Sherman Act of 1890 supplied the first general antitrust statute, and the break-up of Standard Oil in 1911, into 34 companies, remains the emblematic structural remedy. The next lesson takes up a modern conduct case, Microsoft, and asks why prosecuting behaviour proved more workable than splitting the firm.' },
    { kind: 'callout', tone: 'historical', title: 'The break-up tradition', text: 'Structural antitrust reached its height in the United States: Standard Oil was dissolved into 34 companies in 1911, and AT&T was separated into seven regional companies in 1984, after which new entrants competed long-distance rates down for years. The lesson was double-edged — a break-up restores rivalry where no scale economy binds, and destroys value where one does.' },
    { kind: 'heading', text: 'The Regulator\'s Own Problems' },
    { kind: 'para', text: 'Every remedy above was computed by an economist who could see the demand curve and the cost curve. A real regulator sees neither, and the first failure follows at once: **information asymmetry**. The firm knows its true costs; the regulator sees only reports. A firm that persuades its overseer that $F$ is 500 rather than 300 gets the average-cost cap lifted from about 28.4 to about 35.5 — the whole arithmetic is hostage to a number nobody outside the firm can verify.' },
    { kind: 'para', text: 'The second failure is **regulatory capture**. George Stigler\'s 1971 theory of economic regulation argued that regulated industries bend the agencies that police them — through appointments, privileged information and the revolving door — until the agency protects the industry it oversees. A captured regulator fails silently.' },
    { kind: 'para', text: 'The third failure has a name: the **Averch-Johnson effect**. If regulation caps the firm\'s rate of return on capital and the allowed return exceeds the true cost of capital, the firm earns a margin on every rupee of capital it holds, so it overinvests — gold-plating the network beyond the cost-minimising mix. Averch and Johnson identified the incentive in 1962; the full treatment belongs to Public Economics and the industrial-organization register. The point to carry: a cost-based cap does not discipline costs, it reimburses them.' },
    { kind: 'list', items: [
      'Information asymmetry — the regulator sees only the firm\'s cost reports, so cost-based caps price the firm\'s own claims.',
      'Regulatory capture — the agency comes to serve the industry it polices.',
      'Averch-Johnson overcapitalization — a return cap above the cost of capital rewards holding more capital than production needs.',
    ], ordered: true, marker: 'decimal' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style pointer', text: 'University and UGC NET style papers return to one comparison: marginal-cost pricing is allocatively efficient but leaves a fixed-cost deficit (profit −300 here), while average-cost pricing breaks even but leaves a small residual loss (about 18 here). Practise reproducing both computations from bare demand and cost data, and be ready to define a natural monopoly with the subadditivity condition.' },
    { kind: 'table', caption: 'The standing ledger, completed, with fixed cost F = 300. The unsubsidised marginal-cost row is the counterfactual the cap creates before the firm responds by exiting.', head: ['Regime', 'Q', 'P', 'Profit', 'Consumer surplus', 'DWL', 'Taxpayer cost'], rows: [
      ['Unregulated monopoly', '20', '60', '500', '400', '400', '0'],
      ['MC cap, no subsidy', '40', '20', '−300 (firm exits)', '1600', '0', '0'],
      ['MC cap, with subsidy', '40', '20', '0', '1600', '0', '300'],
      ['AC cap', '≈ 35.8', '≈ 28.4', '0', '≈ 1282', '≈ 17.6', '0'],
    ] },
    { kind: 'para', text: 'The chapter now has its arc. Lesson 6.1 derived the markup optimum, 6.2 priced the harm, 6.3 let the discriminating monopolist recover part of it, and this lesson laid the regulator\'s four answers on the same numbers: efficient but needy, self-financing but imperfect, public, or broken up. What the arithmetic cannot do is make the regulator see the firm\'s costs — which is why the next lesson studies antitrust in action.' },
    { kind: 'terms', items: [
      { term: 'price cap', def: 'A legal maximum price a regulated firm may charge; it may price below but never above.' },
      { term: 'marginal-cost pricing', def: 'A rule that caps the price at marginal cost, so price and output match the competitive benchmark; sustainable only with F = 0 or separate funding.' },
      { term: 'average-cost pricing', def: 'A rule that caps the price where demand meets average total cost; the firm earns zero profit and survives unaided, leaving a small residual deadweight loss.' },
      { term: 'residual deadweight loss', def: 'The small triangle of surplus that survives under an average-cost cap, between the capped and competitive outputs.' },
      { term: 'natural monopoly', def: 'A market one firm can serve at lower total cost than any two or more, because the cost function is subadditive.' },
      { term: 'subadditivity', def: 'The property that C(Q) is less than the summed costs of any partition of Q across separate firms; the formal condition for natural monopoly.' },
      { term: 'public provision', def: 'Supply of a service directly by a government-owned entity, chosen where the natural-monopoly condition makes regulate-or-own the live question.' },
      { term: 'antitrust law', def: 'Statute policing the creation and use of monopoly power — cartels, abuse of dominance, anticompetitive mergers; in India the Competition Act, 2002 under the CCI.' },
      { term: 'regulatory capture', def: 'The failure mode in which the agency policing an industry comes to serve that industry\'s interests instead of the public.' },
      { term: 'information asymmetry', def: 'The situation in which the firm knows its true costs while the regulator sees only reports, so cost-based caps price the firm\'s claims.' },
      { term: 'Averch-Johnson effect', def: 'The incentive of a rate-regulated firm to overinvest in capital when its allowed return exceeds the cost of capital.' },
    ] },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'On the standing model ($P = 100 - 2Q$, $MC = 20$, no fixed cost) the regulator caps the price at marginal cost. The monopolist\'s profit at the capped outcome is:', options: ['0', '800', '400', '−300'], answer: 0, explain: 'At the cap demand gives $Q = 40$: revenue $20 \\times 40 = 800$ equals cost $20 \\times 40 = 800$, so profit is 0. The 800 is the unregulated profit; the 400 is the deadweight loss the cap removes; −300 appears only when $F = 300$, which this question excludes.' },
      { q: 'Keep the cap at $P = MC = 20$ but now suppose $F = 300$. What keeps the efficient outcome alive?', options: ['Raising the cap back to 60', 'A state subsidy of 300', 'The deadweight loss of 400', 'Nothing can save it'], answer: 1, explain: 'Revenue 800 covers variable cost exactly, leaving the fixed cost uncovered: profit is −300 and the firm exits unless the state pays a lump-sum 300. The price 60 is the monopoly price, not a remedy; the 400 is dead surplus, not cash anyone can spend; and the subsidy arithmetic does work.' },
      { q: 'With $F = 300$, the average-cost cap on the standing model sits closest to:', options: ['$Q = 40$, $P = 20$', '$Q \\approx 35.8$, $P \\approx 28.4$', '$Q = 20$, $P = 60$', '$Q \\approx 32.2$, $P \\approx 35.5$'], answer: 1, explain: 'The cap solves $100 - 2Q = 20 + 300/Q$, whose larger root is $Q \\approx 35.8$ with $P \\approx 28.4$. The point $(40, 20)$ is the marginal-cost cap; $(20, 60)$ the unregulated monopoly; $(32.2, 35.5)$ is the average-cost cap when $F = 500$.' },
      { q: 'The residual deadweight loss left by the average-cost cap ($F = 300$) is about:', options: ['0', '17.6', '400', '800'], answer: 1, explain: 'The cap price 28.4 exceeds MC by 8.4 and output falls short of 40 by 4.2, so the triangle is $\\frac{1}{2} \\times 8.4 \\times 4.2 \\approx 17.6$. Zero is the marginal-cost cap\'s record; 400 is the unregulated loss; 800 is the transfer, which is redistribution, not deadweight loss.' },
      { q: 'A market is a natural monopoly when:', options: ['One firm can serve total demand at lower total cost than any two or more firms', 'The monopolist owns all essential inputs', 'Demand is perfectly inelastic', 'Marginal cost rises throughout'], answer: 0, explain: 'The condition is subadditive cost: $C(Q) < C(Q_1) + C(Q_2)$ for any split of output. Input ownership explains how monopoly is acquired, not why one firm is cheapest; inelastic demand raises the markup but says nothing about costs; rising marginal cost works against single-firm advantage.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'A second market has demand $P = 120 - 3Q$, $MC = 30$ and $F = 180$. The regulator caps the price at marginal cost. Find the capped output, the firm\'s profit, and the subsidy that sustains the cap.', solution: [
          'Set the cap at $P = 30$ and read demand: $120 - 3Q = 30$, so $Q = 30$.',
          'Revenue is $TR = 30 \\times 30 = 900$.',
          'Total cost is $TC = 180 + 30 \\times 30 = 1080$.',
          'So profit is $900 - 1080 = -180$.',
          'Check the pattern: the deficit equals the fixed cost, since price covers variable cost per unit and nothing more.',
          'Hence an 180 lump-sum subsidy sustains the cap.',
        ], answer: '$Q = 30$, profit $= -180$; a subsidy of 180 keeps the point alive.' },
        { q: 'On the standing demand $P = 100 - 2Q$ with $MC = 20$, the fixed cost is now $F = 500$. Find the average-cost cap, to one decimal, and the residual deadweight loss.', solution: [
          'Write the cap condition: $100 - 2Q = 20 + 500/Q$.',
          'Clear the fraction: $80Q - 2Q^2 = 500$, so $Q^2 - 40Q + 250 = 0$.',
          'Solve: $Q = (40 + \\sqrt{600})/2 \\approx 32.2$, taking the larger root.',
          'Take the price from demand: $P = 100 - 2(32.2) \\approx 35.5$.',
          'Check the cost curve: $ATC = 20 + 500/32.2 = 35.5$ — zero profit, as the sketch beside this solution shows.',
          'Now, the margin over cost is 15.5 and the shortfall from 40 is 7.8.',
          'So the residual loss is $\\frac{1}{2} \\times 15.5 \\times 7.8 \\approx 60$.',
        ], answer: 'AC cap at $Q \\approx 32.2$, $P \\approx 35.5$; residual DWL $\\approx 60$.', figures: [
          { caption: 'Average-cost pricing with F = 500: the cap lands where demand meets the higher ATC, at Q ≈ 32.2 and P ≈ 35.5; the shaded triangle next to the competitive point (40, 20) is the residual loss of about 60.', svg: '<svg viewBox="0 0 440 320" width="100%" role="img" aria-label="Average-cost cap with fixed cost 500 on the standing demand, at Q about 32.2 and P about 35.5, with residual deadweight triangle shaded"><polygon points="282,195 282,232 338,232" fill="#7c3aed" fill-opacity="0.25" stroke="#7c3aed" stroke-width="1.3"/><line x1="50" y1="40" x2="50" y2="280" stroke="#1e293b" stroke-width="1.6"/><line x1="50" y1="280" x2="410" y2="280" stroke="#1e293b" stroke-width="1.6"/><line x1="46" y1="40" x2="50" y2="40" stroke="#1e293b" stroke-width="1.2"/><line x1="46" y1="136" x2="50" y2="136" stroke="#1e293b" stroke-width="1.2"/><line x1="46" y1="232" x2="50" y2="232" stroke="#1e293b" stroke-width="1.2"/><line x1="194" y1="280" x2="194" y2="284" stroke="#1e293b" stroke-width="1.2"/><line x1="338" y1="280" x2="338" y2="284" stroke="#1e293b" stroke-width="1.2"/><line x1="50" y1="40" x2="410" y2="280" stroke="#1e293b" stroke-width="2.2"/><line x1="50" y1="232" x2="410" y2="232" stroke="#334155" stroke-width="2.2"/><polyline points="107.6,82 122,112 143.6,139.6 165.2,157 194,172 230,184 266,192 282,195 338,202 410,208" fill="none" stroke="#d97706" stroke-width="2" stroke-linejoin="round"/><circle cx="194" cy="136" r="3.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.3"/><circle cx="282" cy="195" r="4" fill="#d97706" stroke="#ffffff" stroke-width="1.3"/><circle cx="338" cy="232" r="3.5" fill="#334155" stroke="#ffffff" stroke-width="1.3"/><line x1="297" y1="177" x2="285" y2="192" stroke="#d97706" stroke-width="1.1"/><text x="52" y="30" font-size="10.5" fill="#1e293b">P (price per unit)</text><text x="405" y="298" text-anchor="end" font-size="10.5" fill="#1e293b">Q (units)</text><text x="45" y="44" text-anchor="end" font-size="10.5" fill="#1e293b">100</text><text x="45" y="140" text-anchor="end" font-size="10.5" fill="#1e293b">60</text><text x="45" y="236" text-anchor="end" font-size="10.5" fill="#1e293b">20</text><text x="194" y="296" text-anchor="middle" font-size="10.5" fill="#1e293b">20</text><text x="338" y="296" text-anchor="middle" font-size="10.5" fill="#1e293b">40</text><text x="330" y="92" font-size="10.5" fill="#1e293b">Demand</text><text x="56" y="224" font-size="10.5" fill="#334155">MC = 20</text><text x="60" y="262" font-size="10.5" fill="#d97706">ATC = 20 + 500/Q</text><text x="204" y="128" font-size="10.5" fill="#dc2626">Monopoly (20, 60)</text><text x="305" y="164" font-size="10.5" fill="#d97706">AC cap: Q ≈ 32.2,</text><text x="305" y="180" font-size="10.5" fill="#d97706">P ≈ 35.5</text><text x="300" y="250" font-size="10.5" fill="#7c3aed">DWL ≈ 60</text></svg>' },
        ] },
        { q: 'With $F = 300$ on the standing model, compare total surplus under the three regimes — unregulated monopoly, subsidised marginal-cost cap, average-cost cap — and state which is largest.', solution: [
          'Take the monopoly: consumer surplus 400 plus profit $(60 - 20) \\times 20 - 300 = 500$, so $TS = 900$.',
          'Take the subsidised MC cap: consumers get 1600, taxpayers pay 300, so $TS = 1300$.',
          'Take the AC cap: consumers keep $\\frac{1}{2} \\times (100 - 28.4) \\times 35.8 \\approx 1282$ untaxed, so $TS \\approx 1282$.',
          'Check the gap: $1300 - 1282 = 18$, the residual loss to within rounding.',
          'Hence the subsidised MC cap is largest, provided the tax is raised without distortion of its own.',
        ], answer: 'Monopoly 900 < AC cap ≈ 1282 < MC cap with subsidy 1300.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A regulator allows a utility a 12 percent annual return on its capital base while the utility\'s true cost of capital is 8 percent. Show that the firm profits from buying a machine worth 1000 even if the machine adds nothing to output, and name the effect.', solution: [
          'Spot the gap: the allowed return exceeds the cost of capital by 4 percentage points.',
          'The machine adds 1000 to the capital base, so allowed profit rises by $0.12 \\times 1000 = 120$.',
          'But financing it on the market costs only $0.08 \\times 1000 = 80$.',
          'So the firm clears $120 - 80 = 40$ a year merely by owning the machine.',
          'Hence it pads the capital base beyond the cost-minimising mix — the Averch-Johnson effect.',
        ], answer: 'Net gain 40 per 1000 of capital; the firm overinvests — the Averch-Johnson effect.' },
        { q: 'Exam-style. Distinguish marginal-cost from average-cost pricing as monopoly remedies on the standing model ($P = 100 - 2Q$, $MC = 20$, $F = 300$): state each rule, each outcome, and when each is the right choice.', solution: [
          'Define the first rule: cap $P = MC = 20$, so $Q = 40$ and deadweight loss is zero.',
          'Check its finances: revenue 800 against cost 1100, so profit is $-300$ — it survives only with a 300 subsidy.',
          'Define the second: cap $P = ATC$; solving $100 - 2Q = 20 + 300/Q$ gives $Q \\approx 35.8$, $P \\approx 28.4$, zero profit.',
          'Take its efficiency cost: residual $DWL = \\frac{1}{2} \\times 8.4 \\times 4.2 \\approx 17.6$.',
          'So MC pricing is first-best but needs funding; AC pricing is the self-financing second-best.',
          'Hence choose MC pricing when the state will cover $F$; AC pricing when it will not.',
        ], answer: 'MC cap: efficient, needs 300; AC cap: self-financing, leaves about 17.6 dead.' },
        { q: 'A grid operator has $F = 400$ and $MC = 20$ on the standing demand. (a) Find the average-cost cap for a single provider. (b) Compare the total cost of serving the capped output with one grid and with two. (c) Which remedy fits a subadditive cost structure?', solution: [
          'Write the cap condition: $100 - 2Q = 20 + 400/Q$, so $Q^2 - 40Q + 200 = 0$.',
          'Solve: $Q = (40 + \\sqrt{800})/2 \\approx 34.1$, and $P = 100 - 2(34.1) \\approx 31.7$.',
          'Check: $ATC = 20 + 400/34.1 = 31.7$, so the single provider breaks even.',
          'Now, one grid serving 34.1 units costs $400 + 20 \\times 34.1 \\approx 1083$.',
          'Two grids cost $800 + 682 \\approx 1483$ — one extra 400.',
          'Hence with subadditive costs, regulate or own; a break-up pays for the grid twice.',
        ], answer: '(a) $Q \\approx 34.1$, $P \\approx 31.7$; (b) 1083 versus 1483; (c) regulate or own, not break up.' },
      ] },
    ] },
  ],
}

const lesson5: Lesson = {
  id: 'micro-why-monopolies-arise',
  number: '6.5',
  title: '15-1 Why Monopolies Arise',
  concepts: [
    'Barrier to entry',
    'Resource and input control',
    'Natural monopoly and subadditivity',
    'Government-created barriers',
    'Patents, licences and quotas',
    'Network effects and tipping',
    'Barrier persistence',
    'Antitrust versus regulation',
  ],
  objectives: [
    'Define a barrier to entry and classify the three classic families plus the modern fourth.',
    'Compute average total cost with a fixed cost and constant marginal cost, and test a cost function for subadditivity.',
    'Explain the patent as a deliberate trade of temporary monopoly for the fixed cost of invention.',
    'Calculate a tipping threshold for a market with network effects.',
    'Match each barrier family to its remedy regime and its expected persistence.',
  ],
  prerequisites: ['micro-the-mark-up-arithmetic', 'micro-the-benchmarks-distance'],
  blocks: [
    {
      kind: 'para',
      text: 'Lessons 6.1 to 6.4 took the monopoly as given: the markup on $P = 100 - 2Q$, the deadweight ledger, the discrimination degrees, the remedies of 6.4. The standing question: why is there a sole seller at all? In competition, positive profit is a standing invitation — firms enter, price falls, profit dies. A monopoly holding its markup year after year announces a blocked door. This lesson, section 15-1 of the canon, studies the door.',
    },
    {
      kind: 'para',
      text: 'What blocks it is a **barrier to entry**. The canon names three families — control of a key input, economies of scale that make one firm the cheapest supplier, and barriers the government creates — and this book adds a fourth, the network effect, which protects platforms rather than mines. The sorting is not pedantry: each family has its own economics, life span and remedy.',
    },
    {
      kind: 'heading',
      text: 'Why Entry Fails: The Barrier Families',
    },
    {
      kind: 'para',
      text: 'Recall lesson 6.1: a monopoly is the sole seller of a good with no close substitutes, facing the market demand curve itself. On the running numbers it sells at $P = 60$, a full ₹40 above marginal cost — a beacon: a rival entering at ₹59 would capture the whole market. Entry fails only when something makes it unprofitable: profit behind the door, loss in front of it.',
    },
    {
      kind: 'para',
      text: 'Size is not the test. A huge firm with open entry is disciplined by the threat of arrival; a tiny firm on the only licence may be perfectly protected. What matters is the entrant\'s profit, not the incumbent\'s scale. The canon names three families; this book adds a fourth.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Barrier to Entry',
      text: 'A market is said to have a **barrier to entry** if a new firm cannot enter profitably even though the incumbent earns positive economic profit. Thus, $\\pi_{\\text{entrant}} < 0$ while $\\pi_{\\text{incumbent}} > 0$ — the door is blocked exactly where the profit lives.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        '(i) **Resource and input control** — one seller owns the whole supply of an input the good cannot be made without: a mine, a route, a licence.',
        '(ii) **Economies of scale** — one firm serving the whole market has lower average cost than any split of it; the limit is the **natural monopoly**.',
        '(iii) **Government-created barriers** — patents, copyrights, licences and quotas, where the law grants or denies the exclusive right.',
        '(iv) **Network effects** (the modern fourth) — each user makes the product more valuable to the next, so the installed base protects the incumbent.',
      ],
    },
    {
      kind: 'para',
      text: 'Read the families as answers to one question: what stops the ₹59 entrant? In (i) it cannot obtain the input; in (ii) entry doubles the wire; in (iii) the law excludes it; in (iv) it cannot import the users.',
    },
    {
      kind: 'heading',
      text: 'Family One: Resource and Input Control',
    },
    {
      kind: 'para',
      text: 'The bluntest barrier is literal ownership. If one seller controls the entire supply of an input the good cannot be made without — the only mine, the only route, the only licence — no rival can enter at any price that seller refuses. And ownership bites exactly when the input has no close substitute: a coal seam nobody can bypass is a barrier; one buyers route around with gas is a hole in the ground.',
    },
    {
      kind: 'para',
      text: 'The historical exhibit is the diamond register. De Beers Consolidated Mines, formed in 1888 out of Cecil Rhodes\' South African claims, owned not just the mines but the channel. Its Central Selling Organisation in London bought rough stones from its own and independent mines, sorted them into matched parcels, and sold the world\'s cutters a controlled flow at set prices; a defecting producer was met with a release of stockpiled stones of exactly its grades.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The De Beers Register',
      text: 'De Beers, formed in 1888, rarely owned every mine on earth. It owned something better: the single desk through which rough diamonds reached the cutters. Buffer stocks steadied the price, matched parcels made the desk the only source of consistent supply, targeted releases punished defectors. A channel can substitute for a resource — no more permanently.',
    },
    {
      kind: 'para',
      text: 'Demand was managed too: the 1947 slogan \'A Diamond Is Forever\' made resale a taboo. Even so, the register eroded. New mines in Russia, Australia and Canada sold outside it; laboratory-grown stones arrived as outright substitutes; by the 2000s the register\'s share of world rough supply was well under half. Input control is the least durable family: the monopoly price itself funds the search for a way around the input.',
    },
    {
      kind: 'heading',
      text: 'Family Two: Economies of Scale and the Natural Monopoly',
    },
    {
      kind: 'para',
      text: 'The second family is not ownership but the shape of the cost curve: a large fixed cost before the first unit — the wire, the pipe, the tunnel — and a small marginal cost after. Average total cost falls with output as the fixed cost is spread over more customers. When that decline runs across the whole demand, the cheapest way to serve the market is one firm: a natural monopoly.',
    },
    {
      kind: 'para',
      text: 'The force of this is best felt as arithmetic. Suppose the wire and transformer cost ₹900 to build, each connection costs a constant ₹10 to serve, and the village has 100 households. The question is not whether the first firm ends up a monopolist; it is whether a second firm, arriving with its own wire, would make the village better off.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Natural Monopoly',
      text: 'A market is said to be a **natural monopoly** if a single firm can supply the entire market demand at a lower average total cost than two or more firms could. Thus, $C(Q_1 + Q_2) < C(Q_1) + C(Q_2)$ — the output is cheapest in one firm\'s hands, a property called **subadditivity**.',
    },
    {
      kind: 'equation',
      latex: 'ATC(Q) = \\frac{F}{Q} + MC',
      note: 'Average total cost when the wire costs $F$ once and each connection $MC$: the wire spread over $Q$ customers plus the constant marginal cost.',
    },
    {
      kind: 'derivation',
      title: 'The Single-Wire Cost Curve',
      statement: 'The average cost of connecting a village when the wire is a one-time cost and connection has a constant marginal cost.',
      steps: [
        {
          label: 'Write total cost',
          formula: 'C(Q) = 900 + 10Q',
          explanation: 'The ₹900 wire is built once whatever the customer count; every connection adds a constant ₹10.',
        },
        {
          label: 'Average over customers',
          formula: 'ATC(Q) = \\frac{900}{Q} + 10',
          explanation: 'Cost per household is the wire spread over the village plus ₹10 of service — it falls as the village grows.',
        },
        {
          label: 'Serve the whole village',
          formula: 'ATC(100) = 9 + 10 = 19',
          explanation: 'One firm connecting all 100 households breaks even at ₹19 per household.',
        },
        {
          label: 'Serve half a village',
          formula: 'ATC(50) = 18 + 10 = 28',
          explanation: 'Each of two rivals must lay its own ₹900 wire over only 50 households.',
        },
      ],
      result: 'One wire costs ₹19 per household and two wires ₹28: the same connections, twice the wire.',
    },
    {
      kind: 'example',
      title: 'The one-wire village grid: ₹900 wire, ₹10 per connection, 100 households',
      steps: [
        'Setup: $C(Q) = 900 + 10Q$; the grid is the fixed cost, the village has 100 households.',
        'One firm: $C(100) = 900 + 1000 = 1900$, so $ATC = 1900/100 = 19$ rupees per household.',
        'Two firms: each serves 50 at $C(50) = 900 + 500 = 1400$, so $ATC = 1400/50 = 28$.',
        'Compare: the two-wire plan costs $2 \\times 1400 = 2800$ against ₹1,900 — ₹900 more for the same connections.',
        'Hence the grid is a natural monopoly: one firm is ₹9 per household cheaper — the wasted second wire of ₹900 over 100 households.',
      ],
      answer: 'One firm: ATC ₹19; two firms: ATC ₹28 each; the second wire wastes ₹900, or ₹9 per household.',
    },
    {
      kind: 'figure',
      caption: 'The one-wire arithmetic of natural monopoly: a ₹900 grid and a ₹10 marginal cost per connection. One firm serving all 100 households averages ₹19 per home; two firms splitting the village, each with its own wire, average ₹28. The ₹9 gap is the duplicated ₹900 wire over the same households — the price of letting two grids compete.',
      svg: '<svg viewBox="0 0 700 400" width="100%" role="img" aria-label="Bar chart: average total cost of 19 rupees per household with one grid versus 28 rupees with two grids, marginal cost 10 rupees dashed" xmlns="http://www.w3.org/2000/svg"><text x="350" y="28" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">The one-wire arithmetic: one grid versus two</text><line x1="400" y1="52" x2="440" y2="52" stroke="#d97706" stroke-width="1.8" stroke-dasharray="7 5"/><text x="450" y="56" font-size="11" fill="#d97706">MC = ₹10 per connection</text><line x1="100" y1="100" x2="670" y2="100" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="180" x2="670" y2="180" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="260" x2="670" y2="260" stroke="#94a3b8" stroke-width="1.2"/><line x1="100" y1="260" x2="670" y2="260" stroke="#d97706" stroke-width="1.8" stroke-dasharray="7 5"/><line x1="100" y1="100" x2="100" y2="340" stroke="#1e293b" stroke-width="1.5"/><line x1="100" y1="340" x2="670" y2="340" stroke="#1e293b" stroke-width="1.5"/><text x="92" y="344" text-anchor="end" font-size="11" fill="#1e293b">0</text><text x="92" y="264" text-anchor="end" font-size="11" fill="#1e293b">10</text><text x="92" y="184" text-anchor="end" font-size="11" fill="#1e293b">20</text><text x="92" y="104" text-anchor="end" font-size="11" fill="#1e293b">30</text><text x="34" y="220" transform="rotate(-90 34 220)" text-anchor="middle" font-size="11" fill="#1e293b">average total cost (₹ per connection)</text><rect x="170" y="188" width="160" height="152" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><rect x="400" y="116" width="160" height="224" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="250" y="212" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">ATC = ₹19</text><text x="480" y="140" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">ATC = ₹28</text><line x1="145" y1="116" x2="396" y2="116" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="152" y1="118" x2="152" y2="186" stroke="#1e293b" stroke-width="1.4"/><polygon points="148,124 156,124 152,116" fill="#1e293b"/><polygon points="148,180 156,180 152,188" fill="#1e293b"/><text x="162" y="146" font-size="11" font-weight="600" fill="#1e293b">₹9 per household</text><text x="162" y="162" font-size="10.5" fill="#1e293b">= the duplicated ₹900 wire</text><text x="250" y="364" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">One wire</text><text x="250" y="380" text-anchor="middle" font-size="10.5" fill="#64748b">one firm · 100 households</text><text x="480" y="364" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">Two wires</text><text x="480" y="380" text-anchor="middle" font-size="10.5" fill="#64748b">two firms · 50 households each</text></svg>',
    },
    {
      kind: 'para',
      text: 'The two bars in the figure above are the whole case, and no cunning produced the gap — the cost curve did. That is why the 6.4 menu was regulate or own, not invite entry: a second wire raises every household\'s cost by ₹9 forever — competition is not the remedy but the disease. The remedies discipline the one firm: price at average cost (₹19), subsidise marginal-cost pricing (₹10 plus a ₹900 subsidy), or own the grid.',
    },
    {
      kind: 'para',
      text: 'Write the general result and the weakness of the barrier appears. With fixed cost $F$ and constant marginal cost, splitting the market between two equal firms adds exactly $F$ to industry cost, or $F/Q$ per customer. The penalty shrinks as the market grows: ₹9 at 100 households, nine paise at 10,000, under a paisa at a million. Natural monopoly is a statement about demand size relative to fixed cost, not about technology alone.',
    },
    {
      kind: 'derivation',
      title: 'The Cost of Splitting the Grid',
      statement: 'How much extra a market pays when two equal firms duplicate a fixed cost.',
      steps: [
        {
          label: 'One firm',
          formula: 'C_1 = F + cQ',
          explanation: 'A single firm pays the fixed cost once and the constant marginal cost on all output.',
        },
        {
          label: 'Two half-scale firms',
          formula: 'C_2 = 2F + cQ',
          explanation: 'Each rival pays its own fixed cost on half the market: the wire is paid twice, the service cost is unchanged.',
        },
        {
          label: 'Subtract',
          formula: 'C_2 - C_1 = F',
          explanation: 'The entire extra cost of splitting is one duplicated wire, whatever the market size.',
        },
      ],
      result: 'Splitting wastes $F$ in total, or $F/Q$ per customer — ₹900 and ₹9 in the village grid.',
    },
    {
      kind: 'formula',
      name: 'Average cost of a single-wire market',
      latex: 'ATC(Q) = \\frac{F}{Q} + MC',
      note: 'Fixed cost spread over Q customers plus constant marginal cost; the grid sets F = 900 and MC = 10.',
    },
    {
      kind: 'formula',
      name: 'Subadditivity test for natural monopoly',
      latex: 'C(Q_1 + Q_2) < C(Q_1) + C(Q_2)',
      note: 'One firm serves combined output cheaper than two; any fixed cost with constant marginal cost passes it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Scale Alone Is Not Enough',
      text: 'A falling average-cost curve does not by itself create a natural monopoly. If demand is huge relative to the fixed cost, two firms\' average costs nearly touch. The barrier bites only when demand is small enough to make the one-firm advantage decisive — why the village has one grid and a metropolis can host overlapping networks.',
    },
    {
      kind: 'heading',
      text: 'Family Three: Government-Created Monopoly',
    },
    {
      kind: 'para',
      text: 'The third family is the state itself. Patents and copyrights are deliberate monopolies: an exclusive right, granted for a fixed term, on purpose. The trade rests on a cost shape we have already met: a large fixed cost to create, a small marginal cost to copy. Were imitation free and instant, price would fall to marginal cost, no inventor could recover the fixed cost, and the good would never be financed. Society buys the existence of the invention with a temporary deadweight toll.',
    },
    {
      kind: 'para',
      text: 'The foundation book on this shelf worked the drug-patent case study in full; here we need only the design logic. During the term the holder is a monopolist of the lesson 6.1 kind, pricing by the markup arithmetic; when the term ends, generic entry pulls price toward marginal cost. The deadweight triangle of lesson 6.2 is not an oversight — it is the fee.',
    },
    {
      kind: 'example',
      title: 'A patent pays for the fixed cost of invention',
      steps: [
        'Setup: suppose a molecule costs ₹450 crore to develop and ₹40 a strip to make; during its patent it sells at ₹190.',
        'Margin over marginal cost: $190 - 40 = 150$ rupees per strip to repay development.',
        'Break-even volume: $450 \\text{ crore} \\div 150 = 3$ crore strips over the term.',
        'At 4 crore strips, recovery is $150 \\times 4 = 600$ crore against the ₹450 crore spent, leaving ₹150 crore of profit.',
        'Hence the term converts a fixed cost into a toll stream; without it, an imitator at ₹41 sinks the original before it recovers a rupee.',
      ],
      answer: 'Margin ₹150 a strip; break-even 3 crore strips; ₹150 crore of profit at 4 crore strips.',
    },
    {
      kind: 'para',
      text: 'Not every government barrier pays for invention. Licences — taxi permits, spectrum, banking charters — and quotas on imports or output simply cap the number of sellers. The rent accrues to the licence holder, and to the treasury only when permissions are auctioned. These barriers carry no innovation trade; their defence rests on safety, standards or revenue — the weakest case in the family.',
    },
    {
      kind: 'para',
      text: 'Patents expire, and the expiry is the design, not a defect. In India as under the world trading rules, a patent runs about twenty years from filing; when it lapses the invention joins the competitive commons. Copyright lasts far longer; a licence persists exactly as long as its politics. So patent design — how long, how broad, when to compel licensing — stays a live field: the term is a dial society can turn.',
    },
    {
      kind: 'heading',
      text: 'The Modern Fourth Barrier: Network Effects',
    },
    {
      kind: 'para',
      text: 'The fourth family protects neither a mine, nor a cost curve, nor a statute. For some goods one user\'s willingness to pay rises with the number of other users: a messaging network with a single member is worthless, a payments rail everyone accepts is indispensable. Each user makes the product more valuable to the next — a network effect, also called a network externality: the whole economics of messaging, payments and marketplaces.',
    },
    {
      kind: 'para',
      text: 'The barrier emerges through tipping. Below some critical mass a network cannot grow, because nobody joins where nobody is; above the threshold every new member raises the value of joining for everyone else, so adoption snowballs. Once tipped, the installed base does the work a mine or a patent used to do: a rival can build an equally good product, even price at zero, and still fail to import the users. An empty network is worth less than a full one, however good its code.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Network Effect',
      text: 'A good exhibits a **network effect** if any single user\'s willingness to pay rises with the number of other users. Thus, $WTP_i = f(n_{-i})$ with $f$ increasing — the installed base enters the demand curve itself, and the base, not the price, is what a rival cannot buy.',
    },
    {
      kind: 'para',
      text: 'The shelf\'s later books carry the platform register — two-sided markets, pricing each side, interoperability. Here we only name the barrier: the tipping logic it implies is the modern answer to the ₹59 entrant of family four.',
    },
    {
      kind: 'heading',
      text: 'Which Barriers Erode and Which Persist',
    },
    {
      kind: 'para',
      text: 'Barriers have different clocks, so the honest answer to \'does a monopoly last?\' is \'as long as its barrier\'. Resource control erodes from outside: the monopoly price advertises the prize and funds the search for substitutes — new mines, synthetic stones, wireless for copper. The De Beers register did not fail, exactly; it was replaced.',
    },
    {
      kind: 'para',
      text: 'Patents expire on a statutory timetable; licences with the politics that made them. Network effects can persist indefinitely — the base regenerates itself — until users coordinate on a rival or a mandate makes it interoperable. That is what makes the fourth family hardest for policy: the problem is exit, not entry.',
    },
    {
      kind: 'para',
      text: 'The natural monopoly persists until technology changes the cost curve. The landline was the textbook case — one trench, one copper pair — so the lesson 6.4 regulator was the customer\'s only protection. Then mobile telephony replaced trench-and-copper with towers and spectrum, costs that leave room for several rival networks in the same air. Nothing repealed the economics of the wire; the wire simply stopped being the cheapest technology for the demand.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Barrier Is a Clock, Not a Wall',
      text: 'Ask of any monopoly not \'is it protected?\' but \'when does the protection end?\'. Resource control ends when substitutes arrive; a patent on a statutory date; a licence with the politics; a network effect with coordinated exit; a natural monopoly with the technology. Naming the family tells you which clock you are watching.',
    },
    {
      kind: 'table',
      caption: 'Each barrier family runs on its own clock — what it is, and what ends it.',
      head: ['Barrier family', 'The clock', 'What ends it'],
      rows: [
        ['Resource and input control', 'Decades, at best', 'Substitutes: new mines, synthetic stones, wireless'],
        ['Economies of scale', 'Until technology moves', 'A new cost curve — towers against the landline wire'],
        ['Patent', 'About twenty years', 'Statutory expiry — the design itself'],
        ['Licence or quota', 'As long as the policy', 'Repeal or auction of the permissions'],
        ['Network effect', 'Indefinite, often', 'Coordinated exit, or mandated interoperability'],
      ],
    },
    {
      kind: 'heading',
      text: 'The Policy Doorway: A Remedy for Each Family',
    },
    {
      kind: 'para',
      text: 'Because the families differ, the remedies differ, and misdiagnosis is expensive in both directions. The matching rule: antitrust for acquired control, regulation for natural monopoly, patent design for the innovation trade, interoperability for network effects. The map below gathers the pairings.',
    },
    {
      kind: 'para',
      text: 'Antitrust — competition law — is the regime for family one: block the merger that would corner the input, order divestiture, or mandate access to the bottleneck on fair terms. Regulation is the regime for family two — the whole point of lesson 6.4: price at average cost, subsidise marginal-cost pricing, or own the network. Patent design is the regime for family three: term length and claim breadth trade the deadweight toll against inventions that would otherwise never be financed, with compulsory licensing as the escape valve.',
    },
    {
      kind: 'figure',
      caption: 'The barrier-families map. Four families explain why entry fails; each panel carries a canonical example, the remedy it demands, and the clock that ends it. Match the family before choosing the tool — breaking a natural monopoly duplicates the grid, while regulating a patent holder blunts the innovation trade.',
      svg: '<svg viewBox="0 0 700 470" width="100%" role="img" aria-label="Map of the four barrier families with examples, remedies and clocks" xmlns="http://www.w3.org/2000/svg"><text x="350" y="32" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">Why Monopolies Arise — the four barrier families</text><text x="350" y="52" text-anchor="middle" font-size="11" fill="#64748b">each family, a canonical example, the remedy it demands, and the clock that ends it</text><rect x="18" y="68" width="322" height="184" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><rect x="360" y="68" width="322" height="184" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><rect x="18" y="262" width="322" height="184" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><rect x="360" y="262" width="322" height="184" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="36" y="98" font-size="12.5" font-weight="700" fill="#1e293b">1 · RESOURCE AND INPUT CONTROL</text><line x1="36" y1="106" x2="120" y2="106" stroke="#2563eb" stroke-width="1.2"/><text x="36" y="132" font-size="11"><tspan fill="#7c3aed" font-weight="600">Example </tspan><tspan fill="#1e293b">— the De Beers diamond register,</tspan></text><text x="36" y="148" font-size="11" fill="#1e293b">one desk for the world’s rough stones</text><text x="36" y="186" font-size="11"><tspan fill="#334155" font-weight="600">Remedy </tspan><tspan fill="#334155">— antitrust: unwind the cornered</tspan></text><text x="36" y="202" font-size="11" fill="#334155">input, or mandate access to it</text><text x="36" y="234" font-size="10.5" fill="#64748b">Clock: erodes as substitutes appear</text><text x="378" y="98" font-size="12.5" font-weight="700" fill="#1e293b">2 · ECONOMIES OF SCALE</text><line x1="378" y1="106" x2="462" y2="106" stroke="#2563eb" stroke-width="1.2"/><text x="378" y="132" font-size="11"><tspan fill="#7c3aed" font-weight="600">Example </tspan><tspan fill="#1e293b">— the village grid: one wire at</tspan></text><text x="378" y="148" font-size="11" fill="#1e293b">₹19 per home, two wires at ₹28</text><text x="378" y="186" font-size="11"><tspan fill="#334155" font-weight="600">Remedy </tspan><tspan fill="#334155">— regulate at ATC, subsidise MC,</tspan></text><text x="378" y="202" font-size="11" fill="#334155">or own the grid (lesson 6.4)</text><text x="378" y="234" font-size="10.5" fill="#64748b">Clock: until technology changes the cost curve</text><text x="36" y="292" font-size="12.5" font-weight="700" fill="#1e293b">3 · GOVERNMENT-CREATED BARRIERS</text><line x1="36" y1="300" x2="120" y2="300" stroke="#2563eb" stroke-width="1.2"/><text x="36" y="326" font-size="11"><tspan fill="#7c3aed" font-weight="600">Example </tspan><tspan fill="#1e293b">— a 20-year patent on a molecule;</tspan></text><text x="36" y="342" font-size="11" fill="#1e293b">taxi licences; import quotas</text><text x="36" y="380" font-size="11"><tspan fill="#334155" font-weight="600">Remedy </tspan><tspan fill="#334155">— patent design: tune the length</tspan></text><text x="36" y="396" font-size="11" fill="#334155">and breadth of the exclusive right</text><text x="36" y="428" font-size="10.5" fill="#64748b">Clock: patents expire on a statutory date</text><text x="378" y="292" font-size="12.5" font-weight="700" fill="#1e293b">4 · NETWORK EFFECTS</text><line x1="378" y1="300" x2="462" y2="300" stroke="#2563eb" stroke-width="1.2"/><text x="378" y="326" font-size="11"><tspan fill="#7c3aed" font-weight="600">Example </tspan><tspan fill="#1e293b">— a payments network after it tips:</tspan></text><text x="378" y="342" font-size="11" fill="#1e293b">users join because users are there</text><text x="378" y="380" font-size="11"><tspan fill="#334155" font-weight="600">Remedy </tspan><tspan fill="#334155">— interoperability and data</tspan></text><text x="378" y="396" font-size="11" fill="#334155">portability (the platform books ahead)</text><text x="378" y="428" font-size="10.5" fill="#64748b">Clock: until users coordinate on a rival</text></svg>',
    },
    {
      kind: 'para',
      text: 'For the fourth family the toolbox is younger: interoperability mandates and data portability try to lower the cost of coordinated exit, so that an installed base stops being a wall. The unifying line: name the family, and the remedy follows. Treat a natural monopoly with antitrust and you duplicate the grid; treat a patent with price regulation and you blunt the innovation trade.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style: Diagnose the Family',
      text: 'University intermediate and UGC NET unit 1 papers favour diagnosis stimuli: a firm buying the only spring, a patent near expiry, a tipped payments app. The marks are in matching family, remedy and persistence. Read the stimulus for the fixed cost — the patent story always has one; the quota story never does.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Barrier to entry',
          def: 'Anything — a cost structure, an ownership, a law or a network base — that keeps entry unprofitable for new firms while the incumbent earns positive economic profit.',
        },
        {
          term: 'Resource and input control',
          def: 'One seller owns the whole supply of an input the good cannot be made without — a mine, a route, a licence.',
        },
        {
          term: 'Natural monopoly',
          def: 'A market where a single firm can serve the entire demand at lower average total cost than two or more firms.',
        },
        {
          term: 'Subadditive cost function',
          def: 'One firm can produce the combined output more cheaply than two: $C(Q_1 + Q_2) < C(Q_1) + C(Q_2)$.',
        },
        {
          term: 'Economies of scale',
          def: 'Long-run average total cost falls as output grows, typically because a fixed cost is spread over more units.',
        },
        {
          term: 'Duplication penalty',
          def: 'The extra cost per customer when two equal firms split a fixed-cost market: $F/Q$, the fixed cost over the market.',
        },
        {
          term: 'Patent',
          def: 'A government-granted exclusive right to an invention, about twenty years from filing, pricing above marginal cost to recover development cost.',
        },
        {
          term: 'Copyright',
          def: 'A government-granted exclusive right to an expressive work, far longer than a patent, with the same toll-for-incentive trade.',
        },
        {
          term: 'Licence',
          def: 'A government permission required to operate; capped permissions make the licence itself a barrier and its scarcity a rent.',
        },
        {
          term: 'Quota',
          def: 'A legal limit on the number of sellers or the quantity sold, capping competition by statute.',
        },
        {
          term: 'Network effect',
          def: 'The rise in each user\'s willingness to pay with the number of other users, making the installed base itself a barrier.',
        },
        {
          term: 'Tipping',
          def: 'The moment in a network market when adoption becomes self-reinforcing and collapses toward one dominant platform.',
        },
        {
          term: 'Antitrust (competition law)',
          def: 'The policy regime against acquired or abused market power: blocking cornering mergers, ordering divestiture, mandating access to bottlenecks.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of these is NOT one of the three classic barrier families of the principles canon?',
          options: [
            'Resource and input control',
            'Economies of scale',
            'Government-created barriers',
            'Network effects',
          ],
          answer: 3,
          explain: 'Network effects are the modern fourth barrier — the installed base protects the platform; the first three options are the classic families the canon names.',
        },
        {
          q: 'A grid: fixed cost ₹900, marginal cost ₹10 per connection, 100 households. If two firms split the village 50 households each, each firm\'s average total cost per household is',
          options: ['₹19', '₹28', '₹18', '₹10'],
          answer: 1,
          explain: 'Each firm spreads its own ₹900 wire over 50 households: $900/50 = 18$ plus ₹10 of service is ₹28. ₹19 is the single-firm average; ₹18 forgets the marginal cost; ₹10 forgets the wire.',
        },
        {
          q: 'Why does society grant patents although the holder prices above marginal cost?',
          options: [
            'To reward political supporters',
            'To let inventors recover development costs that free imitation would wipe out',
            'Because one firm always produces at lower cost',
            'To keep the price level rising',
          ],
          answer: 1,
          explain: 'The patent is a trade: temporary exclusivity so the fixed cost of invention is recovered from a markup, with free use after expiry. The third option is a natural monopoly; the others describe no mechanism.',
        },
        {
          q: 'A landline telephone utility is a natural monopoly. Its barrier persists',
          options: [
            'forever, because copper is physical',
            'until the patent on the wire expires',
            'until technology changes the cost curve, as mobile telephony did',
            'only while its profit is positive',
          ],
          answer: 2,
          explain: 'A natural monopoly lasts as long as one firm is the cheapest way to serve demand; mobile telephony replaced trench-and-copper with a cost structure that leaves room for rivals. Wire carries no patent; profit is a symptom, not the barrier.',
        },
        {
          q: 'Which pairing of barrier family and remedy regime is correct?',
          options: [
            'Natural monopoly — break it into two firms',
            'Acquired control of a key input — antitrust',
            'Patent — permanent term extension',
            'Network effects — ignore the installed base',
          ],
          answer: 1,
          explain: 'Antitrust handles cornered inputs: block, divest or mandate access. Breaking a natural monopoly duplicates the fixed cost — the ₹9 of the grid; patent design tunes length and breadth rather than extending terms; network remedies centre on interoperability.',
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
              q: 'A hill village grid: line ₹1,800 (fixed), ₹6 per connection (marginal), 120 households. Find the average total cost per household with one firm; with two firms at 60 households each; and the extra cost per household and in total of the second line.',
              solution: [
                'Take $C(Q) = 1800 + 6Q$, the line being the fixed cost.',
                'One firm: $C(120) = 1800 + 720 = 2520$, so $ATC = 2520/120 = 21$ rupees per household.',
                'Split: each pays $C(60) = 1800 + 360 = 2160$, so $ATC = 2160/60 = 36$.',
                'Check the gap: $36 - 21 = 15$ per household, exactly $F/Q = 1800/120$.',
                'Hence the bill rises from ₹2,520 to $2 \\times 2160 = 4320$: the second line is pure duplication, as the bars show.',
              ],
              answer: 'One firm ₹21; two firms ₹36 each; penalty ₹15 per household, ₹1,800 in total.',
              figures: [
                {
                  caption: 'ATC per household with F = ₹1,800, MC = ₹6: one firm at 120 homes averages ₹21; two firms at 60 each ₹36 — the ₹15 gap is the duplicated line.',
                  svg: '<svg viewBox="0 0 480 300" width="100%" role="img" aria-label="Bar chart: average total cost 21 rupees for one firm versus 36 rupees each for two firms" xmlns="http://www.w3.org/2000/svg"><text x="240" y="20" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">FC ₹1,800 · MC ₹6 · 120 households</text><text x="240" y="44" text-anchor="middle" font-size="10.5" fill="#1e293b">₹15 per home = the duplicated ₹1,800 line</text><line x1="80" y1="70" x2="460" y2="70" stroke="#94a3b8" stroke-width="1.2"/><line x1="80" y1="120" x2="460" y2="120" stroke="#94a3b8" stroke-width="1.2"/><line x1="80" y1="170" x2="460" y2="170" stroke="#94a3b8" stroke-width="1.2"/><line x1="80" y1="220" x2="460" y2="220" stroke="#94a3b8" stroke-width="1.2"/><line x1="80" y1="70" x2="80" y2="270" stroke="#1e293b" stroke-width="1.4"/><line x1="80" y1="270" x2="460" y2="270" stroke="#1e293b" stroke-width="1.4"/><text x="72" y="74" text-anchor="end" font-size="10.5" fill="#1e293b">40</text><text x="72" y="124" text-anchor="end" font-size="10.5" fill="#1e293b">30</text><text x="72" y="174" text-anchor="end" font-size="10.5" fill="#1e293b">20</text><text x="72" y="224" text-anchor="end" font-size="10.5" fill="#1e293b">10</text><text x="72" y="274" text-anchor="end" font-size="10.5" fill="#1e293b">0</text><text x="24" y="170" transform="rotate(-90 24 170)" text-anchor="middle" font-size="10.5" fill="#1e293b">ATC (₹ per home)</text><rect x="120" y="165" width="70" height="105" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><rect x="300" y="90" width="70" height="180" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><text x="155" y="158" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">₹21</text><text x="335" y="83" text-anchor="middle" font-size="11" font-weight="600" fill="#1e293b">₹36</text><line x1="100" y1="90" x2="292" y2="90" stroke="#1e293b" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="106" y1="94" x2="106" y2="161" stroke="#1e293b" stroke-width="1.3"/><polygon points="102,97 110,97 106,90" fill="#1e293b"/><polygon points="102,158 110,158 106,165" fill="#1e293b"/><text x="155" y="289" text-anchor="middle" font-size="10.5" fill="#1e293b">one firm · 120 homes</text><text x="335" y="289" text-anchor="middle" font-size="10.5" fill="#1e293b">two firms · 60 homes each</text></svg>',
                },
              ],
            },
            {
              q: 'A molecule costs ₹450 crore to develop and ₹40 a strip to make; during its patent it sells at ₹190. Find the margin, the break-even volume, the profit at 4 crore strips, and the price path at expiry.',
              solution: [
                'Take the margin: $190 - 40 = 150$ rupees per strip to repay development.',
                'Cover the fixed cost: break-even is $450 \\text{ crore} \\div 150 = 3$ crore strips.',
                'Check 4 crore strips: $150 \\times 4 = 600$ crore recovered, less ₹450 crore spent, leaves ₹150 crore.',
                'So, the patent converts a fixed cost into a toll of ₹150 a strip — that is what makes the molecule financible.',
                'Now, at expiry the right ends and generic entry pulls price toward the ₹40 marginal cost, by design.',
              ],
              answer: 'Margin ₹150; break-even 3 crore strips; profit ₹150 crore at 4 crore strips.',
            },
            {
              q: 'A messaging service charges ₹6 a month; each user values it at $1 + 0.05n$ rupees, where $n$ is the number of other users (an assumed linear form). Write the joining rule, find the tipping threshold, and explain the snowball past it.',
              solution: [
                'A user facing $n$ members has willingness to pay $1 + 0.05n$ rupees a month.',
                'Join when $1 + 0.05n \\ge 6$, so $0.05n \\ge 5$.',
                'Solve: $n \\ge 100$ — the service is worth ₹6 only once 100 others have joined.',
                'Hence below 100 the network stalls; past 100 every new member raises everyone\'s willingness to pay, and adoption snowballs.',
              ],
              answer: 'Rule $1 + 0.05n \\ge 6$; threshold $n = 100$; stalls below, self-reinforcing above.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A water utility has $C(Q) = 2400 + 8Q$; city demand is 300 households. Find the cost and average cost of a single utility, then of two utilities at 150 each; state the general result and name the cost-function property.',
              solution: [
                'One utility: $C(300) = 2400 + 2400 = 4800$, so $ATC = 4800/300 = 16$ rupees per household.',
                'Split the city: $2 \\times (2400 + 8 \\times 150) = 7200$ in total, or ₹24 per household.',
                'Check the saving: $7200 - 4800 = 2400 = F$, spread as $F/Q = 8$ per household — the $24 - 16$ gap.',
                'Hence splitting raises industry cost by exactly $F$, or $F/Q$ per customer: the cost function is subadditive, one utility cheapest at any demand.',
              ],
              answer: 'Single: ₹4,800, ATC ₹16; two: ₹7,200, ATC ₹24; splitting costs $F$ more in total — subadditivity.',
            },
            {
              q: 'Return to the chapter grid (F = ₹900, MC = ₹10, 100 households). Find the average-cost price, the loss under marginal-cost pricing, and the 6.4 remedies; say why entry is not one of them.',
              solution: [
                'Break-even: $ATC = 900/100 + 10 = 19$, so ₹19 covers every cost with zero economic profit.',
                'Now, marginal-cost pricing sets $P = MC = 10$ against a cost of ₹19, so the loss is $(19 - 10) \\times 100 = 900$ rupees — the whole wire.',
                'Check the 6.4 menu: price at average cost, subsidise the ₹900 loss, or own the grid publicly.',
                'Hence entry is not on the menu: a second wire costs ₹9 per household forever, the penalty $F/Q$.',
              ],
              answer: 'Average-cost price ₹19; marginal-cost price ₹10 with a ₹900 loss; remedies: ATC pricing, subsidy, or public ownership — never a second wire.',
            },
            {
              q: 'Exam-style diagnosis: name the barrier family, the remedy regime, and what ends the barrier. (a) A drinks firm buys the region\'s only mineral spring. (b) A landline utility in a city now covered by mobile towers. (c) A patent with one year to run. (d) A payments app nearly everyone uses.',
              solution: [
                'Take (a): a cornered input is resource control; the remedy is antitrust — block, unwind or mandate access — and it erodes as substitutes appear.',
                'Take (b): the landline was a natural monopoly, but mobile towers changed the cost curve, so regulate-or-own gives way to ordinary competition.',
                'Take (c): a patent near its end needs no remedy — statutory expiry is the design.',
                'Take (d): a tipped payments network is protected by network effects; the remedy debated is interoperability, and it lasts until users coordinate on a rival.',
              ],
              answer: '(a) resource control — antitrust, erodes with substitutes; (b) natural monopoly — was regulated, ends with the technology; (c) patent — expires by design; (d) network effect — interoperability, until coordinated exit.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson6: Lesson = {
  id: 'micro-the-microsoft-case',
  number: '6.6',
  title: 'CASE STUDY: The Microsoft Case',
  concepts: [
    'network effects as a barrier to entry',
    'the applications barrier to entry',
    'bundling and tying as monopoly leverage',
    'the single monopoly profit argument',
    'behavioural versus structural remedies',
    'abuse of dominance under Indian competition law',
    'the deadweight ledger applied to platforms',
  ],
  objectives: [
    'State the core allegations and the settlement-era outcome of the United States antitrust case against Microsoft, without invented figures',
    'Explain why network effects make an operating-system monopoly harder to displace than a conventional monopoly',
    'Model bundling as leverage from a dominant market into an adjacent market, and state the single-monopoly-profit counterargument',
    'Present the prosecution and defence cases on tying, exclusive terms and integration, and map the remedy debate onto the case',
    'Describe, qualitatively, how the Competition Commission of India examines abuse of dominance, including tying and bundling',
  ],
  prerequisites: ['micro-why-monopolies-arise', 'micro-regulation-remedies'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapter 6 built a full toolkit — markup optimum, deadweight ledger, remedies register, barriers census — and this closing lesson takes it to the most famous antitrust case of the software economy: United States v. Microsoft, filed in 1998.',
    },
    { kind: 'heading', text: 'The Case, Factually' },
    {
      kind: 'para',
      text: 'In May 1998 the Department of Justice, joined by state attorneys general, sued Microsoft in the federal district court in Washington, D.C. under the Sherman Act of 1890, which forbids maintaining monopoly power by exclusion rather than merit. The findings of fact of November 1999 found the company\'s share of Intel-compatible PC operating systems above ninety per cent, protected by what the court called the applications barrier to entry.',
    },
    {
      kind: 'para',
      text: 'The allegations concerned conduct, not size: law does not punish monopoly as such. Three threads ran through the case. First, tying: Internet Explorer was bound to Windows in licence terms and design, so a PC maker who licensed Windows, as every major maker effectively had to, also received the browser and could not readily remove it. Second, restrictive contracts raising PC makers\' costs of promoting rivals. Third, agreements rewarding providers and developers for distributing Internet Explorer over the rival, Netscape Navigator.',
    },
    {
      kind: 'para',
      text: 'The case moved fast. In April 2000 the court held the monopoly unlawfully maintained; in June 2000 it ordered a breakup into an operating-system company and a separate applications company. In 2001 the Court of Appeals for the District of Columbia Circuit affirmed the core findings in part and set the breakup aside, citing procedural missteps in the remedy proceeding. The parties settled late in 2001; in 2002 the court entered their consent decree — conduct remedies, not a breakup.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The case in four dates',
      text: 'Filed May 1998; liability found April 2000; breakup ordered June 2000, set aside 2001; consent decree of conduct remedies 2002. Allegation, liability, reversal, settlement.',
    },
    { kind: 'heading', text: 'The Economics Inside the Case' },
    {
      kind: 'para',
      text: 'Begin with the barrier. Lesson 6.5\'s census ended with the fourth, most modern barrier: the network effect. A market exhibits a network effect if willingness to pay rises with the number of other users. An operating system is the textbook instance: applications are written for it because users are there, and vice versa. That is the applications barrier: not a patent or a plant, but the weight of everyone already coordinated on one standard.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Tying, bundling and leverage',
      text: 'A sale is said to be *tied* if the seller conditions purchase of one product on the buyer taking a second, the tied product. *Bundling* is the weaker cousin: two goods at a single price. The antitrust question in both is *leverage* — converting dominance in one market into an unearned position in an adjacent one. Thus, if the buyer must take the OS, monopoly there becomes a head start in browsers.',
    },
    {
      kind: 'para',
      text: 'For example, the case\'s allegations, sorted into the boxes above:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'tying — licence terms under which PC makers who licensed Windows also received Internet Explorer, irremovable;',
        'bundling — the browser shipped inside the installation, no separate price;',
        'leverage — the browser was free, so its point was distribution: placement on every PC the OS already owned.',
      ],
    },
    {
      kind: 'formula',
      name: 'Network value of a platform',
      latex: 'V(n) = v_0 + b\\,n',
      note: 'a member\'s value has a standalone part $v_0$ plus $b$ rupees per lakh of fellow members',
    },
    {
      kind: 'para',
      text: 'Network effects do more than block entry — they make platform markets tip: every user who joins raises the value of joining for everyone after her, as the example below shows.',
    },
    {
      kind: 'example',
      title: 'Tipping: why a 500-500 split cannot last',
      steps: [
        'Take 1,000 lakh users, each joining one platform, A or B; a platform with $n$ lakh members is worth $0.5n$ rupees to each member.',
        'Check all-on-A: each member gets $0.5 \\times 1000 = 500$ rupees, a deviant $0$ — stable.',
        'Now, a 500-500 split: each member gets $250$ rupees.',
        'Take one B member: staying pays $250$, switching pays $0.5 \\times 501 = 250.5$ rupees — a little more.',
        'So every member of the smaller side gains by moving, and the split unravels toward all-A.',
        'Hence platform markets tip: any strict majority grows into the whole market.',
      ],
      answer: 'A 500-500 split is not stable — strict majorities grow into dominance.',
    },
    {
      kind: 'derivation',
      title: 'The Entry Hurdle on a Platform',
      statement: 'We derive the condition for an entrant to win one user from an incumbent platform.',
      steps: [
        {
          label: 'Value on the incumbent',
          formula: 'V_I = v_0 + b\\,n_I',
          explanation: 'A user on the incumbent gets $v_0$ plus $b$ rupees per lakh of its $n_I$ fellow users.',
        },
        {
          label: 'Value on the entrant',
          formula: 'V_E = v_0 + \\Delta + b\\,n_E',
          explanation: 'The entrant is better by $\\Delta$ rupees of standalone quality, but its base is small.',
        },
        {
          label: 'Subtract the switching cost',
          formula: 'V_E - s \\ge V_I',
          explanation: 'Switch only if the entrant\'s value net of switching cost $s$ still wins.',
        },
        {
          label: 'Rearrange',
          formula: '\\Delta \\ge b\\,(n_I - n_E) + s',
          explanation: 'The quality lead must beat not the product but the installed base, plus friction.',
        },
      ],
      result: 'The entrant needs $\\Delta \\ge b\\,(n_I - n_E) + s$: the hurdle is the installed base itself.',
    },
    {
      kind: 'formula',
      name: 'Entry hurdle on a platform market',
      latex: '\\Delta \\ge b\\,(n_I - n_E) + s',
      note: 'the advantage must exceed the network value of the installed base plus switching costs',
    },
    {
      kind: 'para',
      text: 'Now the leverage story, which the figure below draws. The installed base is an asset no browser rival can buy: it arrives on every new PC automatically. Attach the browser to the operating system — one licence, one installation, zero separate price — and the browser inherits that arrival. What does the work is not price or quality but automatic arrival on the installed base.',
    },
    {
      kind: 'figure',
      caption: 'Bundling as leverage: the installed base of the dominant operating system carries the bundled browser into the adjacent market. The advantage is not price or quality but automatic arrival on every new PC; the standalone rival must be chosen and installed.',
      svg: '<svg viewBox="0 0 760 400" width="100%" role="img" aria-label="Bundling as leverage: the installed base of the dominant operating system market carries the bundled browser into the adjacent browser market through a labelled leverage arrow."><rect x="16" y="40" width="282" height="252" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="157" y="64" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">Dominant market</text><text x="157" y="82" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1e293b">PC operating systems</text><circle cx="46" cy="100" r="4.5" fill="#2563eb"/><circle cx="76" cy="100" r="4.5" fill="#2563eb"/><circle cx="106" cy="100" r="4.5" fill="#2563eb"/><circle cx="136" cy="100" r="4.5" fill="#2563eb"/><circle cx="166" cy="100" r="4.5" fill="#2563eb"/><circle cx="196" cy="100" r="4.5" fill="#2563eb"/><circle cx="226" cy="100" r="4.5" fill="#2563eb"/><circle cx="256" cy="100" r="4.5" fill="#2563eb"/><circle cx="46" cy="118" r="4.5" fill="#2563eb"/><circle cx="76" cy="118" r="4.5" fill="#2563eb"/><circle cx="106" cy="118" r="4.5" fill="#2563eb"/><circle cx="136" cy="118" r="4.5" fill="#2563eb"/><circle cx="166" cy="118" r="4.5" fill="#2563eb"/><circle cx="196" cy="118" r="4.5" fill="#2563eb"/><circle cx="226" cy="118" r="4.5" fill="#2563eb"/><circle cx="256" cy="118" r="4.5" fill="#2563eb"/><circle cx="46" cy="136" r="4.5" fill="#2563eb"/><circle cx="76" cy="136" r="4.5" fill="#2563eb"/><circle cx="106" cy="136" r="4.5" fill="#2563eb"/><circle cx="136" cy="136" r="4.5" fill="#2563eb"/><circle cx="166" cy="136" r="4.5" fill="#2563eb"/><circle cx="196" cy="136" r="4.5" fill="#2563eb"/><circle cx="226" cy="136" r="4.5" fill="#2563eb"/><circle cx="256" cy="136" r="4.5" fill="#2563eb"/><text x="157" y="162" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">Installed base: the PCs that</text><text x="157" y="178" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">already run the OS</text><text x="157" y="202" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">Developers write applications</text><text x="157" y="218" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">for this base — and only for it</text><text x="157" y="244" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#334155">Network-effect moat:</text><text x="157" y="260" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#334155">Lesson 6.5, barrier (iv)</text><text x="384" y="128" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#7c3aed">LEVERAGE</text><text x="384" y="147" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#7c3aed">bundling: the OS bundle</text><line x1="306" y1="166" x2="442" y2="166" stroke="#7c3aed" stroke-width="5"/><polygon points="442,157 462,166 442,175" fill="#7c3aed"/><text x="384" y="194" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#7c3aed">carries the browser onto</text><text x="384" y="210" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#7c3aed">every new PC</text><rect x="462" y="40" width="282" height="252" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="603" y="64" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">Adjacent market</text><text x="603" y="82" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1e293b">Web browsers</text><rect x="480" y="98" width="116" height="66" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/><text x="538" y="118" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">Rival browser</text><text x="538" y="134" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#dc2626">must be chosen,</text><text x="538" y="149" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#dc2626">downloaded, installed</text><rect x="610" y="98" width="116" height="66" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/><text x="668" y="118" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e293b">Bundled browser</text><text x="668" y="134" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">arrives already on</text><text x="668" y="149" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">the PC — no install</text><text x="603" y="186" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">Zero incremental price: the browser is</text><text x="603" y="202" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">part of what the PC maker already pays for</text><text x="603" y="228" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#dc2626">The standalone rival must beat a product</text><text x="603" y="244" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#dc2626">that is pre-installed and priced at zero</text><rect x="16" y="312" width="728" height="70" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.2"/><text x="380" y="338" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">Notice what carries the entry: not price or quality in the browser market, but the installed base</text><text x="380" y="356" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">of the dominant market. The bundle rides the moat — that is the leverage the case tested.</text></svg>',
    },
    {
      kind: 'para',
      text: 'This is the standards question: why is an operating-system monopoly harder to displace than a soap monopoly? My soap does not improve because others wash with it; a better one wins at the shelf. An operating system is a standard: its value depends on how many have joined, and leaving strands my files and counterparties. For platforms the fourth barrier is the whole moat, as the table shows.',
    },
    {
      kind: 'table',
      caption: 'Soap monopoly versus standards monopoly',
      head: ['Dimension', 'Soap monopoly', 'Operating-system monopoly'],
      rows: [
        ['Source of the moat', 'Brand, cost curves', 'Network effects; the applications barrier'],
        ['Value of joining', 'Independent of users', 'Rises with users and developers'],
        ['A better rival must', 'Win each buyer separately', 'Move all buyers together'],
        ['A superior product achieves', 'Share, item by item', 'Nothing, if the base stays put'],
        ['Policy worry', 'Price above cost', 'Foreclosure; durable dominance'],
      ],
    },
    {
      kind: 'para',
      text: 'One more fact: the browser fight was never only about browsers. The trial record described the leading browser, with cross-platform Java, as potential middleware — a layer on which applications could run on any system. Had it flourished, the applications barrier would have weakened, and PC buyers would no longer have been captive to the Windows applications library.',
    },
    {
      kind: 'derivation',
      title: 'When Leverage Pays',
      statement: 'We verify the single-monopoly-profit logic, then find when bundling to exclude pays.',
      steps: [
        {
          label: 'Sell the parts separately',
          formula: '\\Pi = P_M - c_M',
          explanation: 'The monopolist sells at $P_M$ with cost $c_M$; the browser market is competitive.',
        },
        {
          label: 'Sell the bundle at the sum',
          formula: '\\Pi = (P_M + c_B) - (c_M + c_B)',
          explanation: 'With the browser at its competitive price $c_B$, the bundle margin equals the parts\' margin.',
        },
        {
          label: 'Undercut to exclude',
          formula: '\\Pi = P_M - (c_M + c_B)',
          explanation: 'Excluding an equally efficient rival means giving the browser away, sacrificing $c_B$ per unit.',
        },
        {
          label: 'Pure leverage never pays',
          formula: '\\text{loss} = c_B \\times Q',
          explanation: 'Into a competitive adjacent market, leverage buys no second profit.',
        },
        {
          label: 'Unless the moat is at stake',
          formula: 'p \\times \\Pi_M > D \\times Q',
          explanation: 'If exclusion protects the primary monopoly, worth $\\Pi_M$ with probability $p$, against discount $D$ on $Q$ units, it pays.',
        },
      ],
      result: 'Exclusion is irrational if the adjacent market is merely profitable, and rational when it threatens the primary moat: $p\\,\\Pi_M > D\\,Q$.',
    },
    {
      kind: 'formula',
      name: 'Exclusion pays when the moat is at stake',
      latex: 'p \\times \\Pi_M > D \\times Q',
      note: 'rational when probability-weighted profit at stake exceeds the discount cost $D \\times Q$',
    },
    {
      kind: 'example',
      title: 'One monopoly profit, with assumed figures',
      steps: [
        'Take, as assumed values, an operating system at ₹8,000 a licence, marginal cost ₹500, and a browser whose competitive price equals its marginal cost, ₹300.',
        'Sell separately: the margin is $8000 - 500 = 7500$ rupees per PC.',
        'Now, bundle at the sum, ₹8,300, against combined cost $800$: the margin is $8300 - 800 = 7500$ — identical.',
        'So, to exclude, price the bundle at ₹8,000 with the browser free: the margin falls to $7200$ rupees.',
        'Hence exclusion costs $300$ rupees per PC and buys nothing.',
      ],
      answer: 'Bundling at the sum keeps the margin at ₹7,500; exclusion cuts it to ₹7,200.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The moat, not the price',
      text: 'The case was not about high prices; both sides agreed the browser was free. It was about the barrier: protecting it protects a stream of monopoly profit, and a rational firm spends real money defending a moat. A price test alone cannot see this harm.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Antitrust (competition law)',
          def: 'Law policing monopoly, agreements and mergers to protect competition.',
        },
        {
          term: 'Network effect',
          def: 'Willingness to pay rises with the number of other users.',
        },
        {
          term: 'Installed base',
          def: 'Users already committed to a product or standard.',
        },
        {
          term: 'Applications barrier to entry',
          def: 'Applications written only for the dominant platform block entrants.',
        },
        {
          term: 'Middleware',
          def: 'A layer, such as a browser with cross-platform Java, on which applications could run anywhere.',
        },
        {
          term: 'Tying',
          def: 'Conditioning the sale of one product on the purchase of a second.',
        },
        {
          term: 'Bundling',
          def: 'Offering two or more products together at a single price.',
        },
        {
          term: 'Leverage',
          def: 'Converting dominance in one market into an unearned position in another.',
        },
        {
          term: 'Foreclosure',
          def: 'Excluding rivals from the customers or inputs they need.',
        },
      ],
    },
    { kind: 'heading', text: 'The Case for the Prosecution' },
    {
      kind: 'para',
      text: 'The prosecution\'s case had three claims. Claim one: tying foreclosed the browser market. Every major PC maker had to license Windows, and the licence delivered an installed, irremovable browser, so the rival was left to fight for users who would download and install an alternative. The share was determined at the factory, not chosen by consumers.',
    },
    {
      kind: 'para',
      text: 'Claim two: the contracts raised rivals\' costs — terms punishing PC makers who promoted rivals made distribution dearer, not the product worse. Claim three, the deepest: the conduct protected the barrier. A flourishing middleware layer would have dissolved the applications barrier, so the tying was about the operating system\'s durability, not browser profit. The harm was long-run: a market kept uncompetitive in exchange for a free browser today.',
    },
    { kind: 'heading', text: 'The Case for the Defence' },
    {
      kind: 'para',
      text: 'The defence answered with economics of its own. On tying: integration is product design — an operating system that displays web pages, like a car with a radio, is better; redrawing component boundaries risks freezing design. On leverage: the single-monopoly-profit argument above — bundling into a competitive browser market cannot win a second profit, and the free browser was simply competitive pricing.',
    },
    {
      kind: 'para',
      text: 'On consumer harm: Windows was priced, the defence argued, far below what a pure monopolist would charge, and the browser was free — the visible ledger looked good. On the market: software is fast and contestable; the desktop browser was later eroded by new rivals, and computing shifted to the smartphone, where the defendant was not the platform. The argument map below sets both columns side by side.',
    },
    {
      kind: 'figure',
      caption: 'The argument map: the prosecution\'s three claims left, the defence\'s three answers right. Both columns are coherent economics — tying versus integration, exclusion versus low prices, barrier protection versus dynamic competition — the dispute is empirical.',
      svg: '<svg viewBox="0 0 780 432" width="100%" role="img" aria-label="Argument map: the prosecution claims of tying, exclusive terms and protected monopoly on the left, against the defence answers of integration, low prices and dynamic competition on the right."><text x="202" y="52" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#dc2626">The prosecution\'s case</text><text x="578" y="52" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">The defence\'s case</text><rect x="24" y="70" width="356" height="82" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/><text x="42" y="92" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">Claim 1 · Tying</text><text x="42" y="110" font-family="sans-serif" font-size="11" fill="#1e293b">Internet Explorer was tied to Windows in licence</text><text x="42" y="125" font-family="sans-serif" font-size="11" fill="#1e293b">and design: PC makers could not remove it, so the</text><text x="42" y="140" font-family="sans-serif" font-size="11" fill="#1e293b">browser market was closed before buyers chose.</text><rect x="400" y="70" width="356" height="82" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="418" y="92" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Answer 1 · Integration</text><text x="418" y="110" font-family="sans-serif" font-size="11" fill="#1e293b">Adding the browser was genuine product design;</text><text x="418" y="125" font-family="sans-serif" font-size="11" fill="#1e293b">integrated software benefits consumers, as cars</text><text x="418" y="140" font-family="sans-serif" font-size="11" fill="#1e293b">ship with radios.</text><rect x="24" y="164" width="356" height="82" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/><text x="42" y="186" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">Claim 2 · Exclusive terms</text><text x="42" y="204" font-family="sans-serif" font-size="11" fill="#1e293b">Contracts with PC makers and internet providers</text><text x="42" y="219" font-family="sans-serif" font-size="11" fill="#1e293b">punished those who featured rival browsers,</text><text x="42" y="234" font-family="sans-serif" font-size="11" fill="#1e293b">raising rivals\' costs of distribution.</text><rect x="400" y="164" width="356" height="82" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="418" y="186" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Answer 2 · Low prices</text><text x="418" y="204" font-family="sans-serif" font-size="11" fill="#1e293b">Windows was priced well below what a pure</text><text x="418" y="219" font-family="sans-serif" font-size="11" fill="#1e293b">monopolist would charge, and the browser was</text><text x="418" y="234" font-family="sans-serif" font-size="11" fill="#1e293b">free — where, then, is the consumer harm?</text><rect x="24" y="258" width="356" height="82" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.5"/><text x="42" y="280" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">Claim 3 · A protected monopoly</text><text x="42" y="298" font-family="sans-serif" font-size="11" fill="#1e293b">Windows was shielded by the applications barrier,</text><text x="42" y="313" font-family="sans-serif" font-size="11" fill="#1e293b">not by merit; the conduct preserved the barrier</text><text x="42" y="328" font-family="sans-serif" font-size="11" fill="#1e293b">against the middleware threat.</text><rect x="400" y="258" width="356" height="82" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="418" y="280" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e293b">Answer 3 · Dynamic competition</text><text x="418" y="298" font-family="sans-serif" font-size="11" fill="#1e293b">Software markets move fast; rivals rose and fell</text><text x="418" y="313" font-family="sans-serif" font-size="11" fill="#1e293b">without the court\'s help, and remedies risked</text><text x="418" y="328" font-family="sans-serif" font-size="11" fill="#1e293b">slowing innovation.</text><rect x="24" y="356" width="732" height="60" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.2"/><text x="390" y="380" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#059669">Both columns are coherent economics; the dispute is empirical, not verbal.</text><text x="390" y="398" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#059669">This lesson states each side and leaves the verdict to the courts.</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three errors that lose marks',
      text: 'Never quote a market-share figure from memory — attribute it to the court or stay qualitative. Never claim the case decided the browser wars. Never infer no harm from low prices: the ledger runs long, and a free product can be the price of a foreclosed market.',
    },
    { kind: 'heading', text: 'The Remedy Debate' },
    {
      kind: 'para',
      text: 'Lesson 6.4 built the remedy register: conduct rules policing behaviour, structural measures changing the industry\'s shape. The trial judge chose structure — a breakup — reasoning that an earlier conduct decree had failed and that the incentive to defend the moat would outlive any list of rules. The appellate court set the breakup aside; the settlement chose conduct, in the register the table shows.',
    },
    {
      kind: 'table',
      caption: 'The two remedy registers applied to the case',
      head: ['Register', 'What it does here', 'Strength', 'Weakness'],
      rows: [
        [
          'Behavioural (conduct)',
          'Interface disclosure; PC-maker freedom; no retaliation; oversight',
          'Keeps integration benefits; reversible',
          'Needs monitoring; the incentive remains',
        ],
        [
          'Structural (breakup)',
          'Split OS from applications businesses',
          'Removes the incentive at root',
          'Sacrifices integration economies; irreversible',
        ],
      ],
    },
    {
      kind: 'para',
      text: 'In outline, the 2002 decree\'s obligations were of a piece with that register:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'disclose the interfaces other software needed to interoperate with Windows;',
        'license Windows on uniform terms, with freedom to customise and feature rival software;',
        'refrain from retaliating against makers and developers for shipping rivals;',
        'accept technical and judicial oversight while the decree ran.',
      ],
    },
    {
      kind: 'para',
      text: 'The choice between registers is a choice about which model of the harm is true. If the harm was bad contracts, conduct rules cure it. If it was the barrier itself — dominance defended forever — only structure removes the incentive, at the price of losing real integration economies. Economics cannot settle the choice; it makes the stakes legible.',
    },
    { kind: 'heading', text: 'The Indian Register' },
    {
      kind: 'para',
      text: 'India polices the same economics with its own institutions. The Competition Act, 2002 established the Competition Commission of India; the modern regime became operational in 2009. The Act\'s design mirrors this lesson: dominance is not an offence. It prohibits abuse of a dominant position, examined in stages — define the relevant market, assess dominance, then ask whether the conduct is abusive.',
    },
    {
      kind: 'para',
      text: 'Tying and bundling sit squarely inside that examination. Tie-in arrangements appear in the Act\'s vertical-agreements chapter, and imposing supplementary obligations unconnected to the contract\'s subject is enumerated abuse. An inquiry in the Microsoft mould would ask: is the firm dominant, does the bundle extend dominance into an adjacent market, does it foreclose equally efficient rivals, and is there an objective justification?',
    },
    {
      kind: 'para',
      text: 'The Commission\'s remedies are behavioural first: cease-and-desist orders, modified conduct, and penalties where the statute provides. Two cautions: describe the register, not invented cases — this lesson names no Indian matter — and keep the order, dominance first, abuse second; punishing size without conduct inverts the statute.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Behavioural remedy',
          def: 'An order constraining conduct — disclosure, non-discrimination, non-retaliation.',
        },
        {
          term: 'Structural remedy',
          def: 'A remedy reorganising the firm, such as a breakup.',
        },
        {
          term: 'Abuse of dominance',
          def: 'A dominant enterprise imposing unfair conditions, denying access or tying.',
        },
        {
          term: 'Single monopoly profit theorem',
          def: 'Leverage into a competitive adjacent market buys no second monopoly profit.',
        },
        {
          term: 'Raising rivals\' costs',
          def: 'Conduct raising a rival\'s costs rather than lowering its quality.',
        },
      ],
    },
    { kind: 'heading', text: 'Exam Relevance and Method' },
    {
      kind: 'para',
      text: 'The case is not examined as legal history. It is the chapter\'s transfer test: run the census and the ledger on an unseen platform, state both cases, and choose a remedy register with reasons. A candidate who can do that on payments, app stores or marketplaces owns the chapter.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How this case is examined',
      text: 'Exam-style questions ask you to apply the barriers census and the deadweight ledger to a platform market: explain the dominance, write both sides of the ledger, state both cases, then defend a remedy register.',
    },
    {
      kind: 'para',
      text: 'The method, compactly, is four moves:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Locate the dominant market and name its barrier — network effects as the applications barrier.',
        'Ask what the conduct carries across — here, the installed base, carried by the bundle.',
        'Write both sides of the ledger — free bundled product today against foreclosed market tomorrow.',
        'Choose a remedy register, behavioural or structural, and defend it.',
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Why is an operating-system monopoly harder to displace than a monopoly in detergent?',
          options: [
            'Software firms have lower marginal costs.',
            'Software sellers patent all their formulas.',
            'Each user and developer raises the platform\'s value to every other, so rivals must move everyone at once.',
            'Detergent buyers are locked in by contracts.',
          ],
          answer: 2,
          explain: 'The network effect: value rises with membership, so switching must be coordinated. Costs and patents are not the difference.',
        },
        {
          q: 'What was the core leverage allegation against Microsoft?',
          options: [
            'It priced Windows below cost.',
            'It acquired every rival browser maker.',
            'It charged different prices in different states.',
            'It used the Windows installed base, by bundling and restrictive PC-maker terms, to push Internet Explorer into browsers.',
          ],
          answer: 3,
          explain: 'Leverage: the browser rode the installed base into the adjacent market through tying and restrictive contracts. Predatory pricing was not the theory.',
        },
        {
          q: 'What did the settlement-era outcome impose?',
          options: [
            'A breakup of the company into two firms.',
            'Conduct remedies — interface disclosure, PC-maker freedom, no retaliation — under oversight, not a breakup.',
            'Dismissal before findings of fact.',
            'A flat fine with no change in conduct.',
          ],
          answer: 1,
          explain: 'The breakup was ordered but set aside on appeal; the decree that entered imposed behavioural obligations with oversight.',
        },
        {
          q: 'On the prosecution\'s theory, what broke the single-monopoly-profit argument that bundling into a competitive market adds no profit?',
          options: [
            'The browser with Java threatened the applications barrier, so exclusion protected the primary moat.',
            'Browsers had rising marginal costs.',
            'PC makers preferred buying piece by piece.',
            'The adjacent market had too few consumers.',
          ],
          answer: 0,
          explain: 'Middleware would let applications run anywhere, so exclusion defends the primary monopoly and $p \\times \\Pi_M > D \\times Q$ can hold.',
        },
        {
          q: 'On the Indian register, what does the Competition Act, 2002 examine?',
          options: [
            'The mere size of a dominant firm.',
            'All bundling by any firm.',
            'Whether a dominant firm abused its position, with tying and bundling among the examined conduct.',
            'Only mergers and combinations.',
          ],
          answer: 2,
          explain: 'Dominance is lawful; the Act examines abuse of dominance, and tie-ins are examined conduct. Size is not an offence; merger control is separate.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises: The Case Applied',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'A rival operating system is better engineered by ₹120 per user. The incumbent\'s base is 5 crore users, the entrant\'s 20 lakh; each lakh of fellow users is worth ₹0.30 a year, and switching costs are ₹50. Does the entrant win a user?',
              solution: [
                'Take the hurdle: the entrant wins a user only if $\\Delta \\ge b\\,(n_I - n_E) + s$.',
                'Compute the network term: $0.30 \\times (500 - 20) = 144$ rupees a year.',
                'Add the switching cost: the hurdle is $144 + 50 = 194$ rupees.',
                'Check the entrant: $120$, short by $194 - 120 = 74$ rupees.',
                'Hence the better product loses — it is 74 rupees short of the installed base.',
              ],
              answer: 'The entrant fails: ₹120 below the ₹194 hurdle; users stay.',
            },
            {
              q: 'A monopolist sells OS licences at ₹12,000, marginal cost ₹1,000; a browser\'s competitive price and marginal cost are both ₹200. Show why giving the browser away in the bundle adds no profit.',
              solution: [
                'Sell separately: the margin per PC is $12000 - 1000 = 11000$ rupees, nothing in browsers.',
                'Now, bundle at the sum, ₹12,200, against combined cost $1200$: the margin is $12200 - 1200 = 11000$ — unchanged.',
                'So, to exclude, price the bundle at ₹12,000 with the browser free: the margin falls to $10800$ rupees.',
                'Hence exclusion costs $200$ rupees per PC and buys nothing — no second profit exists.',
              ],
              answer: 'Margin ₹11,000 either way; exclusion cuts it to ₹10,800 — pure leverage is pure loss.',
            },
            {
              q: 'A platform bundles a free tool, foreclosing an adjacent market. Today consumers buy 2,00,000 units of the rival tool at ₹60; after foreclosure the market is monopolised at ₹90 against a cost of ₹40, at which only 1,00,000 units sell. How many periods does the gain last?',
              solution: [
                'Split the ledger into today and tomorrow.',
                'Take today: consumers save $60 \\times 200000 = 12000000$ rupees — ₹1.2 crore, a one-off.',
                'Take tomorrow: the deadweight loss per period is $\\frac{1}{2} \\times 50 \\times 100000 = 2500000$ rupees, ₹25 lakh.',
                'Divide: $12000000 \\div 2500000 = 4.8$ periods.',
                'Hence the gain lasts 4.8 periods, as the figure shows; later periods are pure loss.',
              ],
              answer: 'One-off gain ₹1.2 crore; recurring loss ₹25 lakh per period; the gain lasts 4.8 periods.',
              figures: [
                {
                  caption: 'The two-sided ledger: a one-off gain of ₹1.2 crore against a recurring ₹25 lakh deadweight loss per period, exhausted after 4.8 periods.',
                  svg: '<svg viewBox="0 0 560 230" width="100%" role="img" aria-label="Ledger chart: one tall green gain bar of 120 lakh rupees against six small red loss bars of 25 lakh rupees per period, with a dashed line marking exhaustion after 4.8 periods."><text x="60" y="16" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">surplus (₹ lakh)</text><line x1="60" y1="24" x2="60" y2="190" stroke="#1e293b" stroke-width="1.5"/><line x1="60" y1="190" x2="530" y2="190" stroke="#1e293b" stroke-width="1.5"/><text x="295" y="210" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">periods after the bundle</text><rect x="82" y="70" width="36" height="120" fill="#2563eb"/><text x="100" y="62" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹120 lakh</text><text x="100" y="204" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">now</text><rect x="140" y="165" width="30" height="25" fill="#dc2626"/><rect x="180" y="165" width="30" height="25" fill="#dc2626"/><rect x="220" y="165" width="30" height="25" fill="#dc2626"/><rect x="260" y="165" width="30" height="25" fill="#dc2626"/><rect x="300" y="165" width="30" height="25" fill="#dc2626"/><rect x="340" y="165" width="30" height="25" fill="#dc2626"/><text x="255" y="156" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#dc2626">₹25 lakh lost each period</text><line x1="76" y1="70" x2="470" y2="70" stroke="#334155" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="324" y1="60" x2="324" y2="190" stroke="#334155" stroke-width="1.4" stroke-dasharray="6 4"/><text x="324" y="48" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">4.8 periods</text><text x="470" y="62" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#334155">gain exhausted</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style. A dominant app store bundles its payments service with marketplace access; rivals claim abuse of dominance. Write the structured answer: census, leverage, ledger, remedy.',
              solution: [
                'Run the census: two-sided network effects — buyers for sellers, sellers for buyers — make the base the barrier.',
                'Ask what the bundle carries: merchants cannot avoid marketplace access, so attaching payments carries that captivity into the adjacent market at zero incremental price.',
                'Write both ledgers: the defence\'s — integration, one checkout, no fee; the prosecution\'s — a foreclosed market losing ₹25 lakh a period.',
                'State both cases: foreclosure and raised rivals\' costs against integration and contestability.',
                'Hence: census, leverage, both ledgers, both cases, then a remedy register chosen and defended.',
              ],
              answer: 'Four steps: census, leverage, both ledgers and both cases, then a defended remedy choice.',
            },
            {
              q: 'A firm considers giving its browser away inside its monopoly bundle to exclude a middleware threat. The protected operating-system profit is ₹480 crore a year, the bundle discount costs ₹40 a licence across 25 lakh licences, and the middleware threatens the moat with probability 3 per cent. Is exclusion rational? Find the break-even probability.',
              solution: [
                'Take the cost: the discount costs $40 \\times 2500000 = 100000000$ rupees — ₹10 crore a year.',
                'Take the benefit: the expected moat saving is $0.03 \\times 480 = 14.4$ crore.',
                'Check: $14.4$ crore exceeds ₹10 crore, so exclusion is rational.',
                'Now, the break-even: $p = 10 \\div 480 \\approx 0.021$, about 2.1 per cent.',
                'Hence even a small threat justifies large spending in the adjacent market.',
              ],
              answer: 'Exclusion is rational: ₹14.4 crore expected saving above the ₹10 crore cost; break-even about 2.1 per cent.',
            },
            {
              q: 'Exam-style. A dominant Indian platform bundles its logistics arm with marketplace listing; a rival logistics firm complains. Set out, in order, what a competition authority applying the Indian register would examine, and which remedies it could order. Invent no cases.',
              solution: [
                'Define the relevant market first: the platform\'s, and separately the adjacent logistics market.',
                'Assess dominance: share, barriers such as network effects, countervailing power.',
                'Examine the conduct: does listing condition access on bundled logistics — a tie — and does it foreclose equally efficient rivals?',
                'Hear the objective justification: integration, quality, proportionality.',
                'Hence, if abuse is found, remedies are behavioural first — cease and desist, non-discrimination, penalties — as the figure sets out.',
              ],
              answer: 'Market definition, dominance, abuse, justification, then behavioural remedies — the register, not any named case.',
              figures: [
                {
                  caption: 'The two remedy registers applied to a platform: conduct rules left, structural separation right; the first reached for is behavioural.',
                  svg: '<svg viewBox="0 0 560 210" width="100%" role="img" aria-label="Two remedy register boxes: behavioural conduct rules on the left and structural breakup on the right, applied to a dominant platform."><rect x="14" y="30" width="262" height="150" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="145" y="54" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">Behavioural (conduct)</text><text x="145" y="76" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">rules of behaviour under oversight:</text><text x="145" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">– disclose interfaces</text><text x="145" y="108" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">– let PC makers customise</text><text x="145" y="124" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">– no retaliation</text><text x="145" y="148" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">chosen by the 2002 decree</text><rect x="284" y="30" width="262" height="150" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="415" y="54" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">Structural (breakup)</text><text x="415" y="76" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">reorganise the firm itself:</text><text x="415" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">– split OS from applications</text><text x="415" y="108" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">– removes the incentive at root</text><text x="415" y="124" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">– irreversible, line hard to draw</text><text x="415" y="148" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155">ordered 2000, set aside 2001</text></svg>',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'monopoly',
  title: 'Monopoly',
  summary:
    'The price-maker’s arithmetic: MR = MC with the markup rule; the deadweight ledger of monopoly told and drawn; price discrimination’s degrees classified; the natural-monopoly register with the regulation remedies priced; and the monopoly’s sources census.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6],
}
