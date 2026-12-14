import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 5: Perfect Competition
 *
 * LESSONS WRITTEN: 5.1 The Price-Taker’s Condition, 5.2 Shutdown and Exit, 5.3 Industry Supply, 5.4 The Benchmark’s Distance, 5.5 CASE STUDY: Near-Empty Restaurants and Off-Season
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-price-takers-condition',
  number: '5.1',
  title: 'The Price-Taker’s Condition',
  concepts: [
    'perfect competition: the four conditions and their jobs',
    'price-taker',
    'horizontal firm demand versus downward market demand',
    'MR = AR = P for a price-taking firm',
    'the P = MC output rule',
    'the rising-MC (second-order) check',
    'profit as TR − TC at the chosen output',
    'the two-part rule: how much versus whether',
  ],
  objectives: [
    'State the four defining conditions of a perfectly competitive market and say what job each condition does.',
    'Explain why a price-taking firm faces a horizontal demand curve at the market price, and contrast it with the market demand curve.',
    'Derive P = MC from MR = MC, apply the rising-MC check, and find the profit-maximising output on the book’s cost table at P = ₹25.',
    'Compute total revenue, total cost and profit at the chosen output, and state the two-part rule that separates “how much” from “whether”.',
  ],
  prerequisites: ['micro-the-seven-cost-curves'],
  blocks: [
    {
      kind: 'para',
      text: 'The Seven Cost Curves ended with a firm that knew its costs completely and its revenue not at all: we could say what every level of output cost, but nothing about what the firm was paid for it. This chapter supplies the missing half, beginning with the cleanest market structure there is. In perfect competition the firm has exactly one decision — how much to produce — and no decision at all about the price. This lesson establishes that situation, derives the output rule that follows from it, and works the rule on the cost table built earlier.',
    },
    {
      kind: 'heading',
      text: 'What Makes A Market Perfectly Competitive',
    },
    {
      kind: 'para',
      text: '“Perfect competition” is not a compliment; it is a structure with four conditions. A market is perfectly competitive when it contains many small buyers and sellers of a homogeneous good, when entry and exit are free, and when everyone in it has full information. Each condition earns its place by doing a specific job — remove any one of them and somebody, somewhere, gains power over the price. Learned as a list of jobs rather than a chant, the conditions become machinery you can use.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Perfect Competition, Defined',
      text: 'A market is said to be perfectly competitive if it has many small buyers and sellers of a homogeneous good, free entry and exit, and full information about the good and its price. Thus, no single buyer or seller can influence the market price through its own quantity decisions: every participant is a **price-taker**.',
    },
    {
      kind: 'para',
      text: 'In symbols, the definition fixes the price as a constant in the firm’s own decisions: the market price $P$ does not depend on the firm’s output. Thus, $P = 25$ is a fact the firm reads, not a lever it pulls. That flatness is the price-taker’s condition of this lesson’s title, and everything below follows from it.',
    },
    {
      kind: 'list',
      items: [
        'Homogeneity — the units are identical, so no buyer cares from whom they buy. The job: one price must rule the whole market; a seller charging a paisa more loses every buyer.',
        'Smallness — each buyer and seller is a negligible share of the market. The job: no one’s own quantity decision can move the price; one firm’s supply is a drop in the market’s bucket.',
        'Free entry and exit — firms can join or leave at will. The job: any positive profit invites entrants, so profit is competed away in the long run.',
        'Full information — prices and quality are known to all. The job: the single price is enforced, because every buyer knows where the better deal sits.',
      ],
      marker: 'disc',
    },
    {
      kind: 'para',
      text: 'Read that list again and notice what it is about: price. Three of the four conditions guarantee that the market settles on one price and that no individual can budge it; the fourth guarantees the price cannot shelter a profit indefinitely. Perfect competition is best pictured not as a mood of a market but as a machine whose single output is a number — the price — which every participant then treats as data.',
    },
    {
      kind: 'para',
      text: 'For example, consider where the conditions hold and where they break:',
    },
    {
      kind: 'list',
      items: [
        '(i) a wheat farmer delivering to a mandi crowded with thousands of sellers of the same grain: homogeneous good, tiny share, public price — a price-taker;',
        '(ii) a shop buying standard cement from any of dozens of distributors at the posted rate: a price-taking buyer, the mirror image of the seller’s case;',
        '(iii) the maker of a patented medicine: the good is unique rather than homogeneous, so the firm chooses its price instead of taking it — not a price-taker.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Every Condition Guards The Price',
      text: 'Strip the structure to one sentence: in perfect competition, the market makes the price and the firm takes it. Every condition on the list exists to make that sentence true, and the rest of the chapter stands on it.',
    },
    {
      kind: 'heading',
      text: 'The Firm’s Demand Curve Versus The Market’s',
    },
    {
      kind: 'para',
      text: 'Two different curves called “demand” appear from here on, and telling them apart is half of this lesson’s work. The market demand curve slopes downward: it adds up every buyer’s demand, and a larger market quantity can be sold only if the price falls far enough to tempt the extra buyers. The market supply curve slopes upward for the familiar cost reasons. Where the two cross, the market price is set — in the left panel of the figure below, at ₹25.',
    },
    {
      kind: 'para',
      text: 'The individual firm never sees that machinery; it sees one number. At ₹25 the firm can sell every unit it can produce, because buyers are indifferent among identical sellers. At ₹25.01 it sells nothing, because buyers costlessly switch to any other seller. The firm’s own demand curve, always written lowercase d, is therefore a horizontal line at the market price — perfectly elastic. The firm does not choose this; the structure chooses it for the firm. Whether the firm produces 10, 70 or 100 units, the price stays ₹25: its own output decisions cannot move it.',
    },
    {
      kind: 'figure',
      caption:
        'Two levels, one price. Left: the steep market demand D and supply S cross at P* = ₹25, trading 50,000 units — the market, not any single firm, sets this price. Right: the firm reads ₹25 and faces it as its own demand d = MR = AR, a horizontal line — it can sell any amount at ₹25 and nothing above it. The firm’s MC rises through ₹25 at Q = 70, the output this lesson chooses.',
      svg: '<svg viewBox="0 0 780 400" width="100%" style="height:auto" role="img" aria-label="Two-level diagram: market demand and supply cross at 25 rupees; the firm faces that price as a horizontal demand line, and its marginal cost rises through the price at 70 units"><g font-family="sans-serif"><line x1="70" y1="65" x2="70" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="330" x2="365" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="120" y1="100" x2="220" y2="320" stroke="#1e293b" stroke-width="2.4"/><line x1="120" y1="320" x2="220" y2="100" stroke="#2563eb" stroke-width="2.4"/><circle cx="170" cy="210" r="4" fill="#dc2626"/><line x1="170" y1="210" x2="170" y2="330" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 5"/><line x1="170" y1="210" x2="372" y2="210" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="170" y1="330" x2="170" y2="336" stroke="#1e293b" stroke-width="1.4"/><line x1="270" y1="330" x2="270" y2="336" stroke="#1e293b" stroke-width="1.4"/><text x="76" y="200" font-size="11.5" fill="#1e293b">P* = ₹25</text><text x="228" y="322" font-size="12" fill="#1e293b">D</text><text x="228" y="103" font-size="12" fill="#2563eb">S</text><text x="170" y="348" text-anchor="middle" font-size="11" fill="#1e293b">50,000</text><text x="270" y="348" text-anchor="middle" font-size="11" fill="#1e293b">100,000</text><text x="217" y="373" text-anchor="middle" font-size="11" fill="#1e293b">Market quantity (units per day)</text><text x="34" y="197" transform="rotate(-90 34 197)" text-anchor="middle" font-size="11" fill="#1e293b">Price (₹)</text><text x="217" y="80" text-anchor="middle" font-size="12.5" fill="#059669" font-weight="600">The market sets the price</text><line x1="372" y1="210" x2="426" y2="210" stroke="#d97706" stroke-width="2"/><polygon points="436,210 424,204 424,216" fill="#d97706"/><text x="400" y="196" text-anchor="middle" font-size="11" fill="#d97706">one price</text><line x1="450" y1="65" x2="450" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="450" y1="330" x2="745" y2="330" stroke="#1e293b" stroke-width="1.6"/><polyline points="451,282 485,282 534,296 586.5,298 632,293 660,270 681,250 695,210 702,90" fill="none" stroke="#7c3aed" stroke-width="2.6"/><line x1="450" y1="210" x2="735" y2="210" stroke="#334155" stroke-width="2.6"/><text x="688" y="197" text-anchor="end" font-size="11.5" fill="#334155">d = MR = AR</text><text x="708" y="92" font-size="12" fill="#7c3aed">MC</text><circle cx="695" cy="210" r="4" fill="#7c3aed"/><line x1="695" y1="214" x2="695" y2="330" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="695" y1="330" x2="695" y2="336" stroke="#1e293b" stroke-width="1.4"/><line x1="446" y1="210" x2="450" y2="210" stroke="#1e293b" stroke-width="1.4"/><text x="442" y="214" text-anchor="end" font-size="11.5" fill="#1e293b">25</text><text x="695" y="348" text-anchor="middle" font-size="11.5" fill="#1e293b">Q = 70</text><text x="597" y="373" text-anchor="middle" font-size="11" fill="#1e293b">Firm output (units per day)</text><text x="597" y="80" text-anchor="middle" font-size="12.5" fill="#059669" font-weight="600">The firm takes the price</text></g></svg>',
    },
    {
      kind: 'para',
      text: 'The two slopes answer different questions, and the flat line is not a contradiction of the steep one but a magnification of it. Ask what happens if this one firm doubles its output: the answer is nothing, ₹25 still. Ask what happens if every firm in the market doubles output together: market supply shifts right and the price falls along the steep market demand. The firm’s flat line is the market’s steep curve seen through a microscope, at a single point.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Never Draw The Firm’s Demand Downward',
      text: 'The commonest error in this chapter is sketching a downward-sloping demand for the competitive firm “because demand slopes down”. The slope belongs to the **market** demand curve, which sums all buyers. The individual firm’s demand is horizontal at the market price, because the firm is one among many sellers of an identical good.',
    },
    {
      kind: 'example',
      title: 'A market of about 700 identical farms has demand $Q_d = 100{,}000 - 2{,}000P$ and supply $Q_s = 2{,}000P$. Find the price each farm takes, and check that one farm cannot move it.',
      steps: [
        'Set demand equal to supply: $100{,}000 - 2{,}000P = 2{,}000P$.',
        'So $4{,}000P = 100{,}000$, hence $P = 25$.',
        'The market trades $2{,}000 \\times 25 = 50{,}000$ units — about 700 farms of our firm’s size, which sells 70 units.',
        'Now remove one farm entirely: supply falls to $2{,}000P - 70$, and the new equality gives $P = 25.0175$.',
        'Hence a whole farm’s exit lifts the price by under two paisa — a rounding error — and the farm is a price-taker at ₹25.',
      ],
      answer: 'The market price is ₹25, and no single farm can move it by more than a rounding error.',
    },
    {
      kind: 'derivation',
      title: 'Why The Price-Taker’s Marginal Revenue Equals The Price',
      statement: 'For a firm whose sales leave the price unchanged, one more unit sold adds exactly the price to revenue.',
      steps: [
        {
          label: 'Write total revenue',
          formula: 'TR = P \\times Q',
          explanation: 'The firm sells every unit at the market price, which its own sales do not disturb.',
        },
        {
          label: 'Let output rise by one unit',
          formula: '\\Delta TR = P \\times (Q + 1) - P \\times Q',
          explanation: 'Only the quantity changes; the price is the same before and after the extra unit.',
        },
        {
          label: 'Cancel the terms',
          formula: '\\Delta TR = P',
          explanation: 'The price survives the differencing untouched, so each unit brings in exactly the price.',
        },
      ],
      result: 'Hence $MR = \\frac{\\Delta TR}{\\Delta Q} = P$, and the same flat line is average revenue too: $AR = TR/Q = P$. For a price-taker, $d = AR = MR$ — one horizontal line wearing three names.',
    },
    {
      kind: 'para',
      text: 'That horizontal line does three jobs at once, and the figure above labels it accordingly. It is the firm’s demand curve: any amount sells at ₹25. It is its average revenue curve: $AR = TR/Q = 25$ at every output. And it is its marginal revenue curve: $MR = 25$ at every output. A downward-sloping demand never gives a firm this triple identity — it is the price-taker’s condition that welds demand, average revenue and marginal revenue into one flat line.',
    },
    {
      kind: 'equation',
      latex: 'MR = \\frac{\\Delta TR}{\\Delta Q} = \\frac{\\Delta (25 \\times Q)}{\\Delta Q} = 25 = P',
      note: 'At the market price of ₹25, the price passes through the differencing unchanged: every unit sold adds exactly ₹25 to revenue, whatever the firm’s output.',
    },
    {
      kind: 'formula',
      name: 'Marginal Revenue Of A Price-Taker',
      latex: 'MR = P',
      note: 'True only because the firm’s output cannot move the price; no firm facing a downward demand gets this.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style: The Triple Identity',
      text: 'For a price-taking firm, $P = AR = MR$ — one flat line, three names. Examiners test it in reverse as often as forwards: “a firm can sell any amount at ₹25 and nothing at more — what is its marginal revenue at 40 units?” The answer is ₹25, at 40 units and at every other output alike.',
    },
    {
      kind: 'heading',
      text: 'The Rule: Produce Where Price Equals Marginal Cost',
    },
    {
      kind: 'para',
      text: 'Given the price, the firm’s only question is how much, and the answer is marginal. One more unit brings in its price — that was the previous section’s result — and takes out its marginal cost. While the marginal unit adds more to revenue than to cost, profit is still climbing; once it adds more to cost than to revenue, profit is falling. The best output is therefore where the marginal unit just pays for itself, and for a price-taker that pins output where the price equals marginal cost.',
    },
    {
      kind: 'derivation',
      title: 'Deriving The Price-Taker’s Output Rule',
      statement: 'A price-taker chooses output to maximise profit; writing the choice marginally delivers the rule.',
      steps: [
        {
          label: 'State the objective',
          formula: '\\pi = TR - TC',
          explanation: 'Profit is revenue minus total cost, and both move with output.',
        },
        {
          label: 'Take one extra unit',
          formula: '\\Delta \\pi = MR - MC',
          explanation: 'The marginal unit changes revenue by marginal revenue and cost by marginal cost.',
        },
        {
          label: 'Insert the price-taker’s MR',
          formula: '\\Delta \\pi = P - MC',
          explanation: 'From the first derivation, the price-taker’s marginal revenue is the price itself.',
        },
        {
          label: 'Expand while units pay',
          formula: 'MC < P \\Rightarrow \\Delta \\pi > 0',
          explanation: 'Every unit costing less than the price raises profit, so the firm keeps producing.',
        },
        {
          label: 'Stop at equality',
          formula: 'MC = P',
          explanation: 'The last worthwhile unit is the one whose marginal cost exactly equals the price; units after it cost more than they bring.',
        },
      ],
      result: 'A price-taker produces where $P = MC$ — provided MC is rising through the price line, the check stated next.',
    },
    {
      kind: 'para',
      text: 'The rule arrives with a check, and the check is best stated in words. The equality $P = MC$ picks the best output only where MC is rising through the price line — cutting it from below. If MC is falling where it equals the price, the point is a trap: the units just before it cost more than they earn, the units just after earn more than they cost, and profit rises by moving away in either direction. With a U-shaped marginal cost — falling, then rising — the price line is cut twice whenever the price sits above MC’s minimum, and only the rising cut is the answer.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The Price-Taker’s Output Rule',
      text: 'At a taken price, produce where $MC = P$ with MC rising. Producing less leaves profit unclaimed — the next unit earns the price but costs less than it. Producing more destroys profit — the next unit costs more than the price brings in. The rule chooses output; it says nothing yet about producing at all.',
    },
    {
      kind: 'formula',
      name: 'The Price-Taker’s Output Rule',
      latex: 'P = MC \\quad \\text{(MC rising through } P\\text{)}',
      note: 'Chooses how much to produce at a given price; the rising-MC check rules out the falling-crossing trap.',
    },
    {
      kind: 'heading',
      text: 'The Rule At Work On The Cost Table',
    },
    {
      kind: 'para',
      text: 'Now the rule meets the book’s numbers. The Seven Cost Curves built the firm’s short-run costs from a production table with fixed capital: a total fixed cost of ₹500, a wage of ₹100 per worker, and marginal cost computed per unit as $MC = w/MPL$. The table below reproduces the schedule and adds the verdict each row earns at a price of ₹25 — the whole lesson’s arithmetic happens inside it.',
    },
    {
      kind: 'table',
      caption: 'The marginal-cost schedule from the cost table of The Seven Cost Curves (TFC = ₹500, wage ₹100, MC = w/MPL), with each row’s verdict at P = ₹25.',
      head: ['Output Q (units)', 'MPL (units per worker)', 'MC = w/MPL (₹ per unit)', 'Verdict at P = ₹25'],
      rows: [
        ['10', '10', '10.0', 'below 25 — produce'],
        ['24', '14', '7.1', 'below 25 — produce'],
        ['39', '15', '6.7', 'below 25 — produce'],
        ['52', '13', '7.7', 'below 25 — produce'],
        ['60', '8', '12.5', 'below 25 — produce'],
        ['66', '6', '16.7', 'below 25 — produce'],
        ['70', '4', '25.0', 'equal to 25 — last worthwhile block'],
        ['72', '2', '50.0', 'above 25 — rejected'],
      ],
    },
    {
      kind: 'para',
      text: 'Scan the verdict column from the top. Every block of output up to 66 units costs well under ₹25 a unit, so each adds to profit. The worker who lifts output from 66 to 70 units has MPL = 4, so those units cost 100 ÷ 4 = ₹25 each — exactly the price, the last block worth taking. The next worker lifts output from 70 to 72 units with MPL = 2, a marginal cost of 100 ÷ 2 = ₹50 against a price of ₹25: rejected. The firm stops at 70 units for a reason the rule makes precise — not because 70 is memorable, but because unit 71 costs more than it earns.',
    },
    {
      kind: 'example',
      title: 'At a market price of ₹25, find the firm’s best output and its profit from the cost table (TFC = ₹500).',
      steps: [
        'The rule says: produce where MC rises through 25.',
        'Every block up to Q = 66 has MC below 25, and at Q = 70 the table gives MC = w/MPL = 100 ÷ 4 = 25, exactly the price — so the block is worth taking.',
        'Check the next block: at Q = 72, MC = 100 ÷ 2 = 50, which exceeds 25 — stop at Q = 70.',
        'Revenue: TR = P × Q = 25 × 70 = ₹1,750.',
        'Cost: the table’s total variable cost at Q = 70 is ₹800, so TC = TFC + TVC = 500 + 800 = ₹1,300.',
        'Profit: TR − TC = 1,750 − 1,300 = ₹450.',
      ],
      answer: 'Q = 70 units, and profit = ₹450.',
    },
    {
      kind: 'figure',
      caption:
        'The P = MC choice at ₹25. MC falls to about ₹6.7, then rises; the price line is cut where MC is rising — at Q = 70, where MC equals ₹25 exactly. Beyond 70, units cost more than they earn: the next block costs ₹50. The strip between the ₹25 price line and the ₹18.6 average-cost level across 0–70 units is the profit, about (25 − 18.6) × 70 ≈ ₹450 — the same ₹450 that TR − TC = 1,750 − 1,300 gives by subtraction.',
      svg: '<svg viewBox="0 0 760 400" width="100%" style="height:auto" role="img" aria-label="The P equals MC choice at a price of 25 rupees: marginal cost rises through the price line at 70 units, and the strip between the price line and the 18.6 rupee average-cost level is the profit of 450 rupees"><g font-family="sans-serif"><line x1="80" y1="65" x2="80" y2="330" stroke="#1e293b" stroke-width="1.6"/><line x1="80" y1="330" x2="720" y2="330" stroke="#1e293b" stroke-width="1.6"/><rect x="80" y="210" width="560" height="31" fill="#e2e8f0"/><line x1="80" y1="241" x2="640" y2="241" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="80" y1="210" x2="700" y2="210" stroke="#334155" stroke-width="2.6"/><polyline points="82,282 160,282 272,296 392,298 496,293 560,270 608,250 640,210 656,90" fill="none" stroke="#7c3aed" stroke-width="2.6"/><polyline points="272,170 392,219 496,238 560,242 608,243 640,241 656,237" fill="none" stroke="#dc2626" stroke-width="2.4"/><circle cx="640" cy="210" r="4" fill="#7c3aed"/><line x1="640" y1="214" x2="640" y2="330" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="640" y1="330" x2="640" y2="336" stroke="#1e293b" stroke-width="1.4"/><line x1="76" y1="210" x2="80" y2="210" stroke="#1e293b" stroke-width="1.4"/><line x1="76" y1="241" x2="80" y2="241" stroke="#1e293b" stroke-width="1.4"/><text x="72" y="214" text-anchor="end" font-size="11.5" fill="#1e293b">25</text><text x="72" y="245" text-anchor="end" font-size="11.5" fill="#1e293b">18.6</text><text x="640" y="348" text-anchor="middle" font-size="11.5" fill="#1e293b">Q* = 70</text><text x="400" y="373" text-anchor="middle" font-size="11" fill="#1e293b">Output Q (units per day)</text><text x="36" y="197" transform="rotate(-90 36 197)" text-anchor="middle" font-size="11" fill="#1e293b">Price, cost (₹ per unit)</text><text x="630" y="200" text-anchor="end" font-size="11.5" fill="#334155">P = 25 (d = MR)</text><text x="590" y="72" text-anchor="middle" font-size="10.5" fill="#1e293b">beyond 70: MC = 50 &gt; 25</text><text x="662" y="88" font-size="12" fill="#7c3aed">MC</text><text x="664" y="236" font-size="12" fill="#dc2626">AC</text><text x="200" y="192" text-anchor="middle" font-size="11" fill="#334155">TR = 25 × 70 = ₹1,750</text><text x="240" y="230" text-anchor="middle" font-size="11" fill="#1e293b">Profit = (25 − 18.6) × 70 ≈ ₹450</text><text x="200" y="264" text-anchor="middle" font-size="11" fill="#1e293b">TC = 18.6 × 70 ≈ ₹1,300</text></g></svg>',
    },
    {
      kind: 'para',
      text: 'The figure above shows the same ₹450 as a shape. The price line crosses the rising arm of MC exactly at 70 units, where MC = ₹25. At that output the firm’s total cost is ₹1,300, so its average cost is 1,300 ÷ 70 ≈ ₹18.6 a unit, and the strip between ₹18.6 and ₹25 across the 70 units is the profit: about (25 − 18.6) × 70 ≈ ₹450. The two readings agree, as they must — revenue minus cost, or price minus average cost times quantity, is the same money counted twice.',
    },
    {
      kind: 'example',
      title: 'At a market price of ₹12.50, find the same firm’s best output and its total revenue.',
      steps: [
        'Scan the MC column against 12.50: every block up to 60 units costs at most ₹12.50, and at Q = 60 the table gives MC = 12.5 — exactly the price.',
        'The next block, at Q = 66, has MC = 16.7, above the price — stop at Q = 60.',
        'Revenue: TR = 12.5 × 60 = ₹750.',
        'Whether even this output beats producing nothing is a different comparison — price against average variable cost — and it belongs to the next lesson.',
      ],
      answer: 'Q = 60 units; TR = ₹750.',
    },
    {
      kind: 'formula',
      name: 'Profit At The Chosen Output',
      latex: '\\pi = TR - TC = P \\times Q - (TFC + TVC)',
      note: 'Evaluate at the Q where P = MC; at P = ₹25 this is 25 × 70 − 1,300 = ₹450.',
    },
    {
      kind: 'heading',
      text: 'How Much, And Whether: The Two-Part Rule',
    },
    {
      kind: 'para',
      text: 'The rule $P = MC$ answers “how much?”. A logically prior question is “whether at all?”, and it is answered by a different comparison: price against average variable cost. The complete short-run decision therefore has two parts, and this lesson delivers only the first. Part one: at any price worth producing for, choose the output where $P = MC$ with MC rising. Part two: produce at all only if the price covers the variable cost of producing — $P$ against $AVC$ — and that comparison, the shutdown logic, is the next lesson’s business. We say so, and stop.',
    },
    {
      kind: 'para',
      text: 'At ₹25 the second part looks comfortable, and it is worth seeing why. The variable cost of the 70 units is ₹800 — an average variable cost of 800 ÷ 70 ≈ ₹11.4 a unit — and ₹25 clears that easily, so the firm produces. But the comfort should not hide the structure: a firm can obey $P = MC$ exactly and still make a loss, and it is the shutdown test, not the output rule, that separates the firms which produce from the firms which close.',
    },
    {
      kind: 'para',
      text: 'One honesty about the marginal condition before closing. $P = MC$ finds the best point on the cost curves the firm currently has; it says nothing about whether those curves — and the ₹450 they earn — survive the long run. A positive profit at a taken price is a beacon: with free entry, firms with the same costs walk in, the market supply curve shifts right, and the price slides down the market demand. Whether this firm’s short-run ₹450 becomes long-run break-even is the business of entry and exit, later in the chapter. The marginal condition is exact inside the short run and silent beyond it.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Perfect competition',
          def: 'A market with many small buyers and sellers of a homogeneous good, free entry and exit, and full information; its product is a single price no participant can influence.',
        },
        {
          term: 'Price-taker',
          def: 'A buyer or seller whose own quantity decisions cannot move the market price; it treats the price as given data.',
        },
        {
          term: 'Homogeneous good',
          def: 'A good identical across sellers, so no buyer cares from whom to buy; the condition that forces one market price.',
        },
        {
          term: 'Free entry and exit',
          def: 'The absence of barriers to joining or leaving a market; the condition that competes profit away in the long run.',
        },
        {
          term: 'Full information',
          def: 'The condition that all buyers and sellers know the going price and quality, so nobody pays or charges more than the market rate.',
        },
        {
          term: 'Firm’s demand curve',
          def: 'The demand facing one price-taking firm: a horizontal line at the market price, perfectly elastic.',
        },
        {
          term: 'Marginal revenue',
          def: 'The addition to total revenue from selling one more unit; for a price-taker, MR = P at every output.',
        },
        {
          term: 'Average revenue',
          def: 'Total revenue per unit sold; for a price-taker, AR = P, so demand, average revenue and marginal revenue coincide.',
        },
        {
          term: 'Rising-MC check',
          def: 'The second-order condition in words: P = MC maximises profit only where MC cuts the price line from below.',
        },
        {
          term: 'Two-part rule',
          def: 'P = MC chooses how much to produce; the comparison of P with AVC decides whether to produce at all.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A firm can sell any amount it likes at ₹25 and nothing at ₹25.01. Its demand curve is horizontal because:',
          options: [
            'the market demand for the good is horizontal',
            'the good is homogeneous, sellers are many and small, and buyers know the price',
            'its marginal cost is constant at ₹25',
            'the government has fixed this firm’s price',
          ],
          answer: 1,
          explain:
            'The flat line is the structure at work: identical units mean buyers switch sellers at a paisa more, and full information means they know to — option 2 states the cause. The **market** demand slopes downward, so option 1 confuses the two curves. Marginal cost shapes supply, not demand, so option 3 fails; no price-fixing is involved, so option 4 fails.',
        },
        {
          q: 'With the MC schedule 10.0, 7.1, 6.7, 7.7, 12.5, 16.7, 25.0, 50.0 at outputs 10, 24, 39, 52, 60, 66, 70, 72, the profit-maximising output at P = ₹25 is:',
          options: [
            '66 units, where MC is still below 25',
            '70 units, where MC equals 25 and the next block costs 50',
            '72 units, because extra units always add revenue',
            '39 units, where MC is at its minimum',
          ],
          answer: 1,
          explain:
            'The rule produces where MC equals the price with MC rising: at Q = 70, MC = 25 exactly and the next block costs ₹50, so option 2 is correct. Option 1 stops short of the crossing — the units from 66 to 70 cost ₹25 and earn ₹25, and the rule includes them. Option 3 forgets cost: the extra worker brings ₹50 of revenue for ₹100 of wage. Option 4 confuses the cheapest next unit with the best output.',
        },
        {
          q: 'For a price-taking firm, marginal revenue:',
          options: [
            'falls as more is sold, like any demand curve',
            'equals the price at every output',
            'equals marginal cost at every output',
            'is zero, because the price cannot change',
          ],
          answer: 1,
          explain:
            'Each unit sells at the fixed price, so each adds exactly the price to revenue: MR = P — option 2. Option 1 describes a firm facing a downward demand, which must cut price on all units to sell more. Option 3 holds only at the chosen output, where the firm sets MC = P. Option 4 confuses a fixed price with fixed revenue: revenue grows by ₹25 with every unit sold.',
        },
        {
          q: 'The equality P = MC picks the profit-maximising output only if:',
          options: [
            'marginal cost is rising where it equals the price',
            'marginal cost is falling where it equals the price',
            'price exceeds average cost',
            'total fixed cost is zero',
          ],
          answer: 0,
          explain:
            'Rising MC is the second-order condition in words: where MC falls through the price, the units before the crossing cost more than they earn and the units after earn more than they cost, so moving away raises profit — option 2 is the trap. Option 3 is not required: a firm can maximise profit at a loss. Fixed cost never enters the marginal condition, so option 4 fails.',
        },
        {
          q: 'A student says: “The firm should always produce where P = MC.” What the statement leaves out is:',
          options: [
            'nothing — the rule is complete as stated',
            'whether to produce at all, which depends on price versus average variable cost',
            'the slope of the market demand curve',
            'the firm’s total fixed cost',
          ],
          answer: 1,
          explain:
            'P = MC chooses how much, given that producing is worthwhile; the produce-or-not decision is the comparison of price with average variable cost, the shutdown logic of the next lesson — option 2 completes the rule. The market demand curve set the price but plays no role in the output choice, so option 3 fails. Fixed cost changes the size of profit, not the choice of output, so option 4 fails.',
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
              q: 'At a market price of ₹12.50, use the MC schedule of this lesson (10.0, 7.1, 6.7, 7.7, 12.5, 16.7, 25.0, 50.0 at outputs 10, 24, 39, 52, 60, 66, 70, 72) to find the firm’s best output.',
              solution: [
                'Scan the schedule against 12.50: every block up to Q = 60 costs at most ₹12.50 a unit.',
                'At Q = 60 the table gives MC = 12.5, exactly the price — the last block that pays for itself.',
                'Check the next block: at Q = 66, MC = 16.7 exceeds 12.50, so stop.',
                'Hence the firm produces where MC rises through the price: Q = 60 units.',
              ],
              answer: 'Q = 60 units.',
            },
            {
              q: 'At a market price of ₹20 on the same schedule, find the firm’s best output and its total revenue.',
              solution: [
                'Scan against 20: every block up to Q = 66 costs at most ₹20 a unit, and MC at 66 is 16.7.',
                'Check the next block: at Q = 70, MC = 25 exceeds 20, so stop at Q = 66.',
                'Take revenue at the taken price: TR = 20 × 66 = ₹1,320.',
                'Hence the firm sells 66 units for ₹1,320.',
              ],
              answer: 'Q = 66 units; TR = ₹1,320.',
            },
            {
              q: 'At P = ₹25 a rival claims the firm should make 72 units, “because 72 × 25 beats 70 × 25 in revenue”. Refute the claim with marginal arithmetic.',
              solution: [
                'Split the move from 70 to 72 units: it takes one more worker, who adds 2 units.',
                'Take the worker’s revenue: 2 × 25 = ₹50.',
                'Take the worker’s cost: the ₹100 wage.',
                'Compare: ₹50 of new revenue against ₹100 of new cost, so profit falls by ₹50.',
                'Hence 72 units is worse than 70; the firm stays at Q = 70.',
              ],
              answer: 'Moving to 72 units lowers profit by ₹50; stay at 70.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A price-taking firm with TFC = ₹40 finds that producing 10, 20, 30, 40 and 50 units costs ₹95, ₹145, ₹200, ₹275 and ₹375 in total. At a market price of ₹6, find its best output, its profit, and average variable cost at that output.',
              solution: [
                'Split total cost into blocks of ten units and take marginal cost per unit: (95 − 40) ÷ 10 = 5.5, then 5, then 5.5, then 7.5, then 10.',
                'Scan against the price: the first three blocks cost at most ₹6 a unit; the fourth costs ₹7.50.',
                'So the firm produces Q = 30, the last output whose block costs no more than ₹6.',
                'Take revenue: TR = 6 × 30 = ₹180.',
                'Take cost: TC = ₹200, so profit = 180 − 200 = −₹20, a loss of ₹20.',
                'Check the variable side: TVC = 200 − 40 = ₹160, so AVC = 160 ÷ 30 ≈ ₹5.33, below the price.',
                'Hence the output rule gives Q = 30 at a loss of ₹20; whether a loss justifies shutting down is the price-versus-AVC comparison of the next lesson.',
              ],
              answer: 'Q = 30 units; profit = −₹20; AVC ≈ ₹5.33 per unit.',
              figures: [
                {
                  caption:
                    'Marginal-cost steps against the ₹6 price line: the first three blocks cost at most ₹5.50 a unit; the fourth costs ₹7.50, so the firm stops at Q* = 30.',
                  svg: '<svg viewBox="0 0 380 250" width="100%" style="height:auto" role="img" aria-label="Stepped marginal cost against a horizontal price line of 6 rupees: blocks up to 30 units cost at most 5.50 rupees each, the fourth block costs 7.50, so output stops at 30 units"><g font-family="sans-serif"><line x1="60" y1="48" x2="60" y2="200" stroke="#1e293b" stroke-width="1.5"/><line x1="60" y1="200" x2="350" y2="200" stroke="#1e293b" stroke-width="1.5"/><path d="M 60 139.5 L 118 139.5 L 118 145 L 176 145 L 176 139.5 L 234 139.5 L 234 117.5 L 292 117.5 L 292 90 L 350 90" fill="none" stroke="#7c3aed" stroke-width="2.2"/><line x1="60" y1="134" x2="350" y2="134" stroke="#334155" stroke-width="2.2"/><line x1="234" y1="134" x2="234" y2="200" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 4"/><text x="344" y="127" text-anchor="end" font-size="11" fill="#334155">P = 6</text><text x="234" y="217" text-anchor="middle" font-size="11" fill="#1e293b">Q* = 30</text><text x="89" y="153" text-anchor="middle" font-size="10.5" fill="#1e293b">5.5</text><text x="147" y="159" text-anchor="middle" font-size="10.5" fill="#1e293b">5</text><text x="205" y="153" text-anchor="middle" font-size="10.5" fill="#1e293b">5.5</text><text x="263" y="111" text-anchor="middle" font-size="10.5" fill="#1e293b">7.5</text><text x="321" y="84" text-anchor="middle" font-size="10.5" fill="#1e293b">10</text><text x="60" y="40" font-size="10.5" fill="#1e293b">MC, price (₹ per unit)</text><text x="205" y="235" text-anchor="middle" font-size="10.5" fill="#1e293b">Output Q (units)</text></g></svg>',
                },
              ],
            },
            {
              q: 'A market has demand $Q_d = 1{,}200 - 40P$ and supply $Q_s = 80P$. One small firm in it has MC = 4, 6, 8, 10, 14 at outputs 15, 28, 38, 46, 52. Find the market price and the firm’s best output.',
              solution: [
                'Set the market equations equal: $1{,}200 - 40P = 80P$.',
                'So $120P = 1{,}200$, hence $P = 10$ — the price every firm takes.',
                'Scan the firm’s schedule against 10: every block up to Q = 46 costs at most ₹10, and MC at 46 equals 10.',
                'Check the next block: at Q = 52, MC = 14 exceeds 10, so stop.',
                'Hence the market trades $80 \\times 10 = 800$ units, and this firm produces Q = 46 of them.',
              ],
              answer: 'Market price ₹10; firm output 46 units.',
            },
            {
              q: 'Exam-style assertion–reason. Assertion (A): the demand curve facing a single perfectly competitive firm is a horizontal straight line. Reason (R): the firm’s own output is too small a share of market output to change the market price. Decide whether A and R are true, and whether R explains A.',
              solution: [
                'Check A: with a homogeneous good, many sellers and full information, the firm can sell any amount at the going price and nothing above it — a horizontal line at the market price, so A is true.',
                'Check R: one firm’s quantity is a negligible share of market supply, so its output decisions leave the price unchanged, so R is true.',
                'Now check the link: exactly this smallness makes the firm a price-taker, and taking the price is what flattens its demand curve.',
                'Hence both are true, and R is the correct explanation of A.',
              ],
              answer: 'Both A and R are true, and R explains A.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-shutdown-and-exit',
  number: '5.2',
  title: 'Shutdown and Exit',
  concepts: [
    'short-run shutdown rule',
    'shutdown price as minimum AVC',
    'exit price as minimum ATC',
    'sunk cost',
    'firm supply curve above the AVC minimum',
    'market supply by horizontal summation',
  ],
  objectives: [
    'Decide, by comparing revenue with variable cost at the best output, whether a price-taking firm should produce or idle in the short run',
    'Locate the shutdown price and the exit price on a cost table',
    'Distinguish a temporary shutdown from a permanent exit',
    'Assemble a market supply curve by summing firm supply curves horizontally',
  ],
  prerequisites: ['micro-the-price-takers-condition'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.1 left our price-taker with one instruction: choose the output where marginal cost meets the price. At a price of ₹25 that rule picked Q = 70 and earned a profit of ₹450 on the standing cost table. But a competitive firm does not choose its price. The market can hold ₹25 through a good season, sag to ₹12 in a lean one, or collapse to ₹8 in a glut — and at each of those prices the firm faces two different questions. Tonight: should we run the plant at all? And forever: should we be in this business at all?',
    },
    {
      kind: 'para',
      text: 'This lesson derives both answers honestly, on the same cost table, and then does something quietly remarkable with the pieces: it builds the supply curve of the firm, and of the whole market, out of material we already own. The short-run answer is the **shutdown rule**; the long-run answer is the **exit rule**; and the supply curve is the MC rule from Lesson 5.1 with one clause added.',
    },
    { kind: 'heading', text: 'The Short-Run Shutdown Rule' },
    {
      kind: 'para',
      text: 'Fix the short run first. By definition, the short run is the period in which some inputs are locked: the lease is signed, the machines are bolted down, the loan is drawn. The cost of those locked inputs is the fixed cost — ₹500 on our table — and the uncomfortable truth is that it is payable whether or not the firm produces a single unit this period. Variable cost is different: it is incurred only when production actually happens. No output this week means no fuel, no raw material, no overtime.',
    },
    {
      kind: 'para',
      text: 'So compare the two live options at the price on hand. If the firm produces its best output Q, its profit is revenue minus total cost. If it idles, output and revenue are zero, variable cost is zero, and profit is minus the fixed cost. The fixed cost appears in **both** columns of this comparison — it cannot tip the balance. What tips the balance is the difference between the two options: revenue minus variable cost.',
    },
    {
      kind: 'derivation',
      title: 'Why Only Variable Cost Decides',
      statement: 'Derive the short-run rule for choosing between producing the best output Q and shutting down, starting from the two profit expressions.',
      steps: [
        {
          label: 'Write both profits',
          formula: '\\pi(Q) = TR - TVC - TFC',
          explanation: 'Producing the best output earns revenue and pays both variable and fixed cost.',
        },
        {
          label: 'Write the idle alternative',
          formula: '\\pi(0) = -TFC',
          explanation: 'At zero output, revenue and variable cost vanish; only the unavoidable fixed cost remains.',
        },
        {
          label: 'Subtract',
          formula: '\\pi(Q) - \\pi(0) = TR - TVC',
          explanation: 'The fixed cost cancels because it is paid either way, so it cannot decide the question.',
        },
        {
          label: 'Set the test',
          formula: 'TR - TVC \\ge 0',
          explanation: 'Producing wins exactly when it adds at least nothing over idling — that is, when revenue covers variable cost.',
        },
        {
          label: 'Divide by output',
          formula: '\\frac{TR}{Q} \\ge \\frac{TVC}{Q} \\quad \\Rightarrow \\quad P \\ge AVC',
          explanation: 'Revenue per unit is the price; variable cost per unit is the average variable cost.',
        },
      ],
      result: 'Produce only if $P \\ge AVC$ at the best output; if $P < AVC$ there, shut down and lose only the fixed cost.',
    },
    {
      kind: 'equation',
      latex: '\\pi(Q) - \\pi(0) = TR - TVC',
      note: 'One line, whole idea: whatever both options share drops out, and only revenue against variable cost survives to decide.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Shutdown, defined',
      text: 'A firm is said to shut down when it sets output to zero for a period even though its fixed obligations continue. The firm produces only if revenue covers variable cost at its best output — the short-run rule $P \\ge AVC$. Thus, a shut-down firm still pays its fixed cost, and it is still in business.',
    },
    {
      kind: 'para',
      text: 'Thus, the firm produces only if $TR \\ge TVC$ — price at least average variable cost at the chosen output. For example, the fixed payments that keep binding through a shutdown are familiar in every industry:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'a shopfront lease that runs six more months whether or not the shutters go up',
        'an airline that has paid for a full year of airport slots before the lean season begins',
        'a grower who has paid the season land rent before sowing a single seed',
      ],
    },
    {
      kind: 'formula',
      name: 'Short-run shutdown rule',
      latex: 'P \\ge AVC \\Rightarrow \\text{operate}',
      note: 'tested at the P = MC output; below AVC there, idle and lose only the fixed cost',
    },
    {
      kind: 'para',
      text: 'Now put numbers on the rule. The standing cost table from Lesson 5.1 is reproduced below with the column this lesson lives on: AVC, computed as TVC divided by Q at every row. Costs are in rupees; MC is the extra cost per unit between adjacent rows.',
    },
    {
      kind: 'table',
      caption: 'The standing cost table with the AVC column added. AVC = TVC/Q and ATC = TC/Q; MC is the extra cost per unit between adjacent rows. All figures in ₹.',
      head: ['Q', 'TFC', 'TVC', 'TC', 'MC', 'AVC', 'ATC'],
      rows: [
        ['0', '500', '0', '500', '—', '—', '—'],
        ['10', '500', '130', '630', '13.0', '13.0', '63.0'],
        ['20', '500', '240', '740', '11.0', '12.0', '37.0'],
        ['30', '500', '330', '830', '9.0', '11.0', '27.7'],
        ['40', '500', '408', '908', '7.8', '10.2', '22.7'],
        ['52', '500', '500', '1000', '7.7', '9.6', '19.2'],
        ['70', '500', '800', '1300', '16.7', '11.4', '18.6'],
      ],
    },
    {
      kind: 'example',
      title: 'Compute AVC at every row of the standing table and locate the shutdown price',
      steps: [
        'Take AVC = TVC/Q row by row: 130/10 = 13.0, 240/20 = 12.0, 330/30 = 11.0.',
        'Continue down the table: 408/40 = 10.2, then 500/52 ≈ 9.6, and 800/70 ≈ 11.4.',
        'Check the pattern: AVC falls row after row, bottoms at ₹9.6 on Q = 52, then rises to ₹11.4.',
        'Take the marginal stretches around that row: the stretch into Q = 52 costs 7.7 per unit — below AVC — so AVC was still falling; the stretch out of it costs 16.7 — above AVC — so AVC rises after. The minimum sits exactly at Q = 52.',
        'Hence the shutdown price is ₹9.6 (exactly 500/52): below it, no output the table offers covers its own variable cost.',
      ],
      answer: 'Shutdown price = ₹9.6, the minimum AVC, at Q = 52.',
    },
    { kind: 'heading', text: 'Three Prices, Three Verdicts' },
    {
      kind: 'para',
      text: 'One number now does an enormous amount of work. Every price the market can quote falls into one of three zones, and the border between operating and idling is the AVC minimum just found: ₹9.6. A second border — ₹18.6, the lowest ATC on the table — will matter in a few paragraphs. First, let the prices speak: we run the firm at three of them, showing every step of the arithmetic.',
    },
    {
      kind: 'para',
      text: 'Two habits keep the arithmetic honest. First find the best output the table offers at that price — the largest row whose MC sits at or below it — and judge that output, never some other. Second, compare like with like: revenue against variable cost for the tonight question, revenue against full cost for the forever question. The three cases below apply the first habit; the second returns when we reach exit.',
    },
    {
      kind: 'example',
      title: 'Case one — the price holds at 25',
      steps: [
        'Take the MC rule first: the largest row with MC at or below 25 is Q = 70, since MC there is 16.7 and 70 is the top row.',
        'So the firm runs its standing plan, Q = 70.',
        'Compute revenue and cost: TR = 25 × 70 = 1750, and TC = 500 + 800 = 1300.',
        'So profit = 1750 − 1300 = 450.',
        'Check per unit: 25 − 18.6 = 6.4 per unit, and 6.4 × 70 ≈ 450. Hence produce, profitably.',
      ],
      answer: 'Produce Q = 70 and pocket ₹450.',
    },
    {
      kind: 'para',
      text: 'Now the lean season. Suppose the price sags to ₹12 while the firm is holding its committed plan of Q = 70 — think of an airline that has printed its schedule, or a mill that has signed its quarterly contracts. The plan can be run or parked; the question this lesson owns is whether running it beats parking it. Three lines of arithmetic decide.',
    },
    {
      kind: 'example',
      title: 'Case two — the price sags to 12 through the lean season',
      steps: [
        'Take the standing plan: Q = 70, so TR = 12 × 70 = 840.',
        'Check against variable cost: TVC at Q = 70 is 800, and 840 ≥ 800 — the plan pays its own variable cost with ₹40 to spare.',
        'Now the loss if it runs: 840 − 1300 = −460.',
        'Compare with idling: the fixed cost of 500 is lost either way, so idling loses 500.',
        'So, running loses 460 against 500 — ₹40 better. Hence keep the plan running through the lean season.',
      ],
      answer: 'Produce: revenue ₹840 covers variable cost ₹800; the loss ₹460 beats the shutdown loss ₹500.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two classic slips',
      text: 'First, never test the shutdown decision against ATC: at ₹12 the firm loses money (12 < 18.6) and is still right to produce, because the fixed cost is lost either way. Second, do not confuse the shutdown question with the output question: at ₹12 the MC rule would trim the plan toward Q = 52 (MC 7.7) and narrow the loss to ₹376 — a re-tuning, not a closure. The verdict to produce survives at every candidate row.',
    },
    {
      kind: 'para',
      text: 'The price collapses further, to ₹8. Now re-solve from scratch: find the best output at ₹8 — the largest row with MC at or below 8. The table never lands MC exactly on 8, so take the last row that sits under it, and test that row.',
    },
    {
      kind: 'example',
      title: 'Case three — the price collapses to 8',
      steps: [
        'Take the best row: MC is 7.7 at Q = 52, and the next stretch costs 16.7 per unit, well over 8. So the best row is Q = 52.',
        'Compute revenue: TR = 8 × 52 = 416.',
        'Check against variable cost: TVC at Q = 52 is 500, and 416 < 500 — revenue falls ₹84 short.',
        'Now the loss from running anyway: 416 − 1000 = −584, as the bars below show.',
        'Compare with idling: −500, the fixed cost alone.',
        'So, running adds ₹84 of uncovered variable cost to an unavoidable loss. Hence shut down and lose 500, not 584.',
      ],
      answer: 'Shut down: at the best output, revenue ₹416 does not cover variable cost ₹500.',
      figures: [
        {
          caption: 'Loss bars at P = 8. Producing Q = 52 loses ₹584 — the ₹500 fixed cost plus ₹84 of variable cost that revenue fails to cover. Idling loses exactly ₹500. Shutting down is the smaller loss.',
          svg: '<svg viewBox="0 0 380 270" width="100%" role="img" aria-label="Bar chart comparing the loss from producing at Q = 52, which is 584 rupees, with the loss from shutting down, which is 500 rupees, at price 8."><line x1="60" y1="30" x2="60" y2="240" stroke="#1e293b" stroke-width="1.5"/><line x1="60" y1="70" x2="345" y2="70" stroke="#1e293b" stroke-width="1.5"/><text x="54" y="74" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">0</text><line x1="56" y1="205" x2="60" y2="205" stroke="#1e293b" stroke-width="1.2"/><text x="54" y="209" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">500</text><line x1="56" y1="227.7" x2="60" y2="227.7" stroke="#1e293b" stroke-width="1.2"/><text x="54" y="232" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">584</text><rect x="90" y="70" width="70" height="157.7" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/><rect x="220" y="70" width="70" height="135" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="125" y="60" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">produce Q = 52</text><text x="255" y="60" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">shut down</text><text x="125" y="222" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#dc2626">₹584</text><text x="255" y="199" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#1e293b">₹500</text><line x1="60" y1="205" x2="292" y2="205" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5 4"/><text x="298" y="209" font-family="sans-serif" font-size="10.5" fill="#dc2626">TFC = ₹500</text><line x1="166" y1="205" x2="166" y2="227.7" stroke="#dc2626" stroke-width="1.2"/><line x1="162" y1="205" x2="170" y2="205" stroke="#dc2626" stroke-width="1.2"/><line x1="162" y1="227.7" x2="170" y2="227.7" stroke="#dc2626" stroke-width="1.2"/><text x="262" y="40" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹84 extra loss from producing</text><text x="20" y="150" transform="rotate(-90 20 150)" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">loss (₹)</text></svg>',
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The best worst case',
      text: 'Shutting down guarantees a loss of exactly ₹500 — never more, never less, for as long as the lease runs. That is the floor every other option is measured against. Producing is chosen precisely when it beats the floor; and at exactly ₹9.6 the two stories tie, which is why the AVC minimum is called the shutdown point.',
    },
    {
      kind: 'para',
      text: 'The figure below gathers the whole argument on one set of axes. Read it in layers: the curves first — MC cuts AVC at ₹9.6 and ATC at ₹18.6, which is why those two minima carry the verdicts — then the three price lines with their verdicts. A price above ₹18.6 profits; between ₹9.6 and ₹18.6 the firm runs at a loss; below ₹9.6 it idles the plant.',
    },
    {
      kind: 'figure',
      caption: 'The shutdown and exit map for the standing firm. AVC bottoms at ₹9.6 (Q = 52) — that minimum is the shutdown price; ATC bottoms at ₹18.6 (Q = 70) — the exit price. At ₹25 the firm produces and profits ₹450; at ₹12 it produces at a loss of ₹460, because ₹12 sits between the two thresholds; at ₹8, below ₹9.6, it idles and loses only the ₹500 of fixed cost. MC cuts AVC and ATC at their minima; curves are drawn smooth, while the table rows are coarser.',
      svg: '<svg viewBox="0 0 740 460" width="100%" role="img" aria-label="Cost-curve diagram with U-shaped AVC and ATC and rising MC; three price lines at 25, 12 and 8 rupees with verdicts produce profitably, produce at a loss, and shut down; shutdown price at minimum AVC 9.6 rupees and exit price at minimum ATC 18.6 rupees."><line x1="70" y1="30" x2="70" y2="400" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="400" x2="715" y2="400" stroke="#1e293b" stroke-width="1.6"/><line x1="64" y1="150" x2="70" y2="150" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="154" text-anchor="end" font-family="sans-serif" font-size="11" fill="#1e293b">₹25</text><line x1="64" y1="214" x2="70" y2="214" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="218" text-anchor="end" font-family="sans-serif" font-size="11" fill="#1e293b">₹18.6</text><line x1="64" y1="280" x2="70" y2="280" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="284" text-anchor="end" font-family="sans-serif" font-size="11" fill="#1e293b">₹12</text><line x1="64" y1="304" x2="70" y2="304" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="308" text-anchor="end" font-family="sans-serif" font-size="11" fill="#1e293b">₹9.6</text><line x1="64" y1="320" x2="70" y2="320" stroke="#1e293b" stroke-width="1.2"/><text x="60" y="324" text-anchor="end" font-family="sans-serif" font-size="11" fill="#1e293b">₹8</text><line x1="405" y1="400" x2="405" y2="406" stroke="#1e293b" stroke-width="1.2"/><text x="405" y="418" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">52</text><line x1="522" y1="400" x2="522" y2="406" stroke="#1e293b" stroke-width="1.2"/><text x="522" y="418" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">70</text><text x="64" y="418" text-anchor="end" font-family="sans-serif" font-size="11" fill="#1e293b">0</text><text x="392" y="446" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1e293b">Q (units per period)</text><text x="15" y="215" transform="rotate(-90 15 215)" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#1e293b">price (₹ per unit)</text><line x1="70" y1="304" x2="405" y2="304" stroke="#d97706" stroke-width="1.4" stroke-dasharray="2 5"/><line x1="70" y1="214" x2="522" y2="214" stroke="#334155" stroke-width="1.4" stroke-dasharray="2 5"/><line x1="70" y1="150" x2="600" y2="150" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="70" y1="280" x2="600" y2="280" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="70" y1="320" x2="600" y2="320" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="7 5"/><line x1="405" y1="304" x2="405" y2="400" stroke="#64748b" stroke-width="1.2" stroke-dasharray="2 4"/><line x1="522" y1="214" x2="522" y2="400" stroke="#64748b" stroke-width="1.2" stroke-dasharray="2 4"/><path d="M 150 190 C 205 252 262 284 330 297 C 356 301 380 304 405 304 C 462 304 570 292 655 262" fill="none" stroke="#d97706" stroke-width="2.4"/><path d="M 268 60 C 292 100 310 138 330 173 C 358 197 385 207 405 208 C 450 213 490 214 522 214 C 570 213 615 207 655 198" fill="none" stroke="#334155" stroke-width="2.4"/><path d="M 170 265 C 210 295 260 313 330 322 C 355 321 380 312 405 304 C 445 291 490 250 522 214 C 550 182 575 165 600 150" fill="none" stroke="#2563eb" stroke-width="2.6"/><text x="606" y="147" font-family="sans-serif" font-size="12.5" font-weight="600" fill="#2563eb">MC</text><text x="661" y="195" font-family="sans-serif" font-size="12.5" font-weight="600" fill="#334155">ATC</text><text x="661" y="260" font-family="sans-serif" font-size="12.5" font-weight="600" fill="#d97706">AVC</text><circle cx="405" cy="304" r="4.5" fill="#7c3aed"/><circle cx="522" cy="214" r="4.5" fill="#7c3aed"/><line x1="407" y1="308" x2="414" y2="328" stroke="#7c3aed" stroke-width="1.2"/><line x1="524" y1="218" x2="530" y2="227" stroke="#7c3aed" stroke-width="1.2"/><text x="418" y="340" font-family="sans-serif" font-size="11.5" font-weight="600" fill="#7c3aed">shutdown price</text><text x="418" y="355" font-family="sans-serif" font-size="11" fill="#1e293b">min AVC = ₹9.6</text><text x="534" y="238" font-family="sans-serif" font-size="11.5" font-weight="600" fill="#7c3aed">exit price</text><text x="534" y="253" font-family="sans-serif" font-size="11" fill="#1e293b">min ATC = ₹18.6</text><rect x="84" y="40" width="174" height="92" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><text x="96" y="60" font-family="sans-serif" font-size="11.5" font-weight="700" fill="#1e293b">Three verdicts</text><text x="96" y="80" font-family="sans-serif" font-size="11" fill="#1e293b">₹25 → produce, +₹450</text><text x="96" y="100" font-family="sans-serif" font-size="11" fill="#1e293b">₹12 → produce, −₹460</text><text x="96" y="120" font-family="sans-serif" font-size="11" fill="#1e293b">₹8 → shut down, −₹500</text></svg>',
    },
    { kind: 'heading', text: 'Shutdown versus Exit' },
    {
      kind: 'para',
      text: 'Notice what the middle zone implies for a firm stuck in it. At ₹12 the airline flies at a loss and is right to do so — this season. But no commitment lasts forever, and a firm that never covers full cost never returns to its owners what the plant could earn elsewhere. The short run ends when the commitments do, and then the question changes shape.',
    },
    {
      kind: 'para',
      text: 'In the long run every input is a choice again: the lease can lapse unrenewed, the machines can be sold, the loan repaid. There is no fixed cost in the long run — only cost, all of it escapable. A firm that exits stops existing as a producer; the plant is not rebuilt, and returning would be a brand-new entry decision. So exit is judged against full average cost, not the variable slice.',
    },
    {
      kind: 'derivation',
      title: 'Why the Long-Run Test Uses Full Cost',
      statement: 'Derive the exit rule for a firm whose fixed commitments have expired, so that every cost is avoidable.',
      steps: [
        {
          label: 'Write long-run profit',
          formula: '\\pi = TR - C',
          explanation: 'With every commitment expired, cost has no fixed part left — each rupee of it can be avoided by leaving.',
        },
        {
          label: 'Divide by output',
          formula: 'P \\ge \\frac{C}{Q} = ATC',
          explanation: 'Staying in business pays only if the price covers the full average cost of the plant.',
        },
        {
          label: 'Vary the plant',
          formula: 'P < ATC_{\\text{min}} \\Rightarrow \\pi < 0 \\text{ for every } Q',
          explanation: 'Below the minimum ATC of the best plant, no output level breaks even, so no re-tuning can rescue the firm.',
        },
      ],
      result: 'Exit once the price looks permanently stuck below minimum ATC — below ₹18.6 on the standing table.',
    },
    {
      kind: 'formula',
      name: 'Long-run exit rule',
      latex: 'P < ATC_{\\text{min}} \\Rightarrow \\text{exit}',
      note: 'all costs are escapable in the long run; the exit price is the minimum ATC of the best plant',
    },
    {
      kind: 'para',
      text: 'On the standing table, the lowest ATC offered is ₹18.6 at Q = 70 — our reading of the exit price. The map is now complete. Above ₹18.6 the firm produces and profits. Between ₹9.6 and ₹18.6 it produces at a loss and waits. Below ₹9.6 it idles. And if ₹12 is not a bad season but the new normal, the firm exits when its commitments end: at that price no plant of this kind covers its full cost, and the buildings serve better uses.',
    },
    {
      kind: 'para',
      text: 'Keep the two moves apart. A shutdown is a pause: the fixed cost still binds, the licence, the slots and the trained crew are kept, and the engines restart the day price climbs back over ₹9.6. An exit is final: the obligations end, the plant is sold or scrapped, and re-entry means building capacity from scratch. That asymmetry — cheap to return from a shutdown, costly to return from an exit — is why the two rules weigh different costs.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style: two thresholds, three zones',
      text: 'University papers and competitive examinations (UGC NET included) test precisely this map. Fix the two numbers first — minimum AVC ₹9.6, minimum ATC ₹18.6 — then place the price: above 18.6, profit; between 9.6 and 18.6, produce at a loss; below 9.6, shut down. The favourite trap swaps the two minima, so anchor them: AVC, the smaller concept, governs the short run; ATC, the fuller concept, the long run.',
    },
    { kind: 'heading', text: 'From Firm Supply to Market Supply' },
    {
      kind: 'para',
      text: 'The shutdown rule quietly finishes a job Lesson 5.1 started. The MC rule says how much to produce at any price; the shutdown rule says when to produce nothing at all. Bolt them together and the firm\'s entire short-run behaviour toward price is a single curve: the short-run supply curve is the MC curve above the minimum of AVC — below that price the firm offers nothing, so the supply curve runs down the price axis to the origin.',
    },
    {
      kind: 'para',
      text: 'On the coarse table this supply curve reads in steps rather than a smooth arc:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'below ₹9.6 the firm supplies 0 units, whatever the MC column says;',
        'from ₹9.6 up to ₹16.7 it supplies 52 units;',
        'at ₹16.7 and above it supplies 70 units.',
      ],
    },
    {
      kind: 'para',
      text: 'What does the market offer at each price? The sum of what every firm offers at that price — the same horizontal summation the foundation book used to build a market demand curve from individual demands: fix a price, add the quantities, repeat. The figure below assembles a market supply curve from two firms: our standing firm A, and firm B, a smaller plant whose own shutdown price is ₹5.',
    },
    {
      kind: 'figure',
      caption: 'Assembling supply. In the left panel the firm supplies along its MC curve only above the shutdown point (₹9.6, Q = 52); the dashed stretch of MC below ₹9.6 is not supply — there the supply curve runs down the price axis to the origin, and it jumps to 52 units at the shutdown price itself. The middle panel adds firm B, a smaller plant (shutdown at ₹5, Q = 30). The right panel sums the two horizontally at every price: B alone up to ₹9.6, then A enters with its jump of 52 units, and the market kinks at each entry price. Curves are drawn smooth; the worked schedules read the nearest step.',
      svg: '<svg viewBox="0 0 760 330" width="100%" role="img" aria-label="Three panels: firm A supplies along its MC curve above the shutdown price 9.6 rupees; firm B, a smaller plant, supplies above 5 rupees; the market panel sums the two horizontally, with B alone up to 9.6 rupees and then A entering with a jump of 52 units."><line x1="52" y1="55" x2="52" y2="270" stroke="#1e293b" stroke-width="1.5"/><line x1="52" y1="270" x2="246" y2="270" stroke="#1e293b" stroke-width="1.5"/><text x="149" y="38" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">Firm A</text><text x="52" y="48" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">P (₹)</text><path d="M 107 130 C 127 165 144 188 161 193 C 187 197 217 185 237 168" fill="none" stroke="#d97706" stroke-width="2.2"/><path d="M 132 235 C 142 220 152 205 161 193" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/><path d="M 161 193 C 177 170 190 152 199 136 C 214 115 230 105 241 98" fill="none" stroke="#2563eb" stroke-width="2.8"/><line x1="52" y1="270" x2="52" y2="193" stroke="#2563eb" stroke-width="3.5"/><line x1="52" y1="193" x2="161" y2="193" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 4"/><circle cx="161" cy="193" r="4" fill="#7c3aed"/><line x1="48" y1="193" x2="52" y2="193" stroke="#1e293b" stroke-width="1.2"/><text x="46" y="197" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹9.6</text><line x1="48" y1="136.4" x2="52" y2="136.4" stroke="#1e293b" stroke-width="1.2"/><text x="46" y="140" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹16.7</text><text x="161" y="284" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">52</text><text x="199" y="284" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">70</text><text x="98" y="122" font-family="sans-serif" font-size="11" font-weight="600" fill="#d97706">AVC</text><text x="243" y="96" font-family="sans-serif" font-size="11" font-weight="600" fill="#2563eb">MC</text><text x="52" y="298" font-family="sans-serif" font-size="10.5" fill="#1e293b">supply = solid MC above ₹9.6</text><line x1="312" y1="55" x2="312" y2="270" stroke="#1e293b" stroke-width="1.5"/><line x1="312" y1="270" x2="500" y2="270" stroke="#1e293b" stroke-width="1.5"/><text x="406" y="38" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">Firm B</text><text x="312" y="48" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">P (₹)</text><path d="M 355 175 C 375 210 394 227 414 230 C 440 231 470 220 492 205" fill="none" stroke="#d97706" stroke-width="2.2"/><path d="M 385 255 C 395 246 405 238 414 230" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/><path d="M 414 230 C 430 220 450 205 465 193 C 478 182 486 170 492 160" fill="none" stroke="#2563eb" stroke-width="2.8"/><line x1="312" y1="270" x2="312" y2="230" stroke="#2563eb" stroke-width="3.5"/><line x1="312" y1="230" x2="414" y2="230" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 4"/><circle cx="414" cy="230" r="4" fill="#7c3aed"/><line x1="308" y1="230" x2="312" y2="230" stroke="#1e293b" stroke-width="1.2"/><text x="306" y="234" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹5</text><line x1="308" y1="193" x2="312" y2="193" stroke="#1e293b" stroke-width="1.2"/><text x="306" y="197" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹9.6</text><text x="414" y="284" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">30</text><text x="465" y="284" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">45</text><text x="340" y="166" font-family="sans-serif" font-size="11" font-weight="600" fill="#d97706">AVC</text><text x="496" y="156" font-family="sans-serif" font-size="11" font-weight="600" fill="#2563eb">MC</text><text x="312" y="298" font-family="sans-serif" font-size="10.5" fill="#1e293b">smaller plant, shutdown at ₹5</text><line x1="545" y1="55" x2="545" y2="270" stroke="#1e293b" stroke-width="1.5"/><line x1="545" y1="270" x2="730" y2="270" stroke="#1e293b" stroke-width="1.5"/><text x="637" y="38" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="700" fill="#1e293b">Market = A + B</text><text x="545" y="48" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">P (₹)</text><line x1="545" y1="270" x2="545" y2="230" stroke="#2563eb" stroke-width="3.5"/><line x1="545" y1="230" x2="584.6" y2="230" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M 584.6 230 C 592 218 598 205 604.4 193.2" fill="none" stroke="#2563eb" stroke-width="2.8"/><line x1="604.4" y1="193.2" x2="673" y2="193.2" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 4"/><path d="M 673 193.2 C 690 176 700 156 708 140" fill="none" stroke="#2563eb" stroke-width="2.8"/><circle cx="584.6" cy="230" r="4" fill="#7c3aed"/><circle cx="673" cy="193.2" r="4" fill="#7c3aed"/><line x1="541" y1="230" x2="545" y2="230" stroke="#1e293b" stroke-width="1.2"/><text x="539" y="234" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹5</text><line x1="541" y1="193.2" x2="545" y2="193.2" stroke="#1e293b" stroke-width="1.2"/><text x="539" y="197" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#1e293b">₹9.6</text><text x="584.6" y="284" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">30</text><text x="673" y="284" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e293b">97</text><text x="590" y="248" font-family="sans-serif" font-size="10.5" fill="#1e293b">B alone</text><text x="620" y="216" font-family="sans-serif" font-size="10.5" fill="#1e293b">A enters at ₹9.6: +52</text><text x="545" y="298" font-family="sans-serif" font-size="10.5" fill="#1e293b">add quantities at each price</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the market panel from the bottom up. Below ₹5 nobody produces. At ₹5 firm B starts, jumping to 30 units. From ₹5 to ₹9.6 the market is B alone, climbing B\'s marginal cost. At ₹9.6 firm A enters — jumping, because its whole stretch of MC below the shutdown price turns into supply at once — adding 52 units to B\'s 45. Above ₹9.6 the market climbs along both firms\' marginal costs together. Every kink in the market curve is somebody\'s shutdown price.',
    },
    {
      kind: 'formula',
      name: 'Firm supply and market supply',
      latex: 'q(P) = MC \\text{ above } AVC_{\\text{min}} \\quad \\text{and} \\quad S(P) = \\sum_i q_i(P)',
      note: 'each firm supplies along its MC above its own shutdown point; the market adds every firm at each price',
    },
    {
      kind: 'example',
      title: 'Sum two firms into a market supply schedule',
      steps: [
        'Take firm A (the standing table) and firm B, a smaller plant whose supply reads: 0 below ₹5; 30 units from ₹5 up to ₹9; 45 units at ₹9 and above.',
        'At ₹6: A supplies 0 (since 6 < 9.6) and B supplies 30. Market = 0 + 30 = 30.',
        'At ₹9: A still supplies 0 (9 < 9.6) and B supplies 45. Market = 45.',
        'At ₹12: A supplies 52 (MC 7.7 sits at or below 12) and B supplies 45. Market = 52 + 45 = 97.',
        'At ₹25: A supplies 70 and B supplies 45. Market = 70 + 45 = 115.',
        'Hence the market offers 30, 45, 97 and 115 units at those four prices.',
      ],
      answer: 'Market supply: 30 at ₹6, 45 at ₹9, 97 at ₹12, 115 at ₹25.',
    },
    {
      kind: 'para',
      text: 'Two firms made that curve. A hundred identical firms would multiply each quantity by fifty, and the same horizontal sum would hold. Where such firms come from — and why long-run competition grinds the price toward the exit price — is the next lesson\'s business.',
    },
    { kind: 'heading', text: 'The Indian Register' },
    {
      kind: 'para',
      text: 'The three-zone map reads like the business pages. An airline does not close a thin monsoon route the moment the route shows a loss. While fares cover fuel, crew, catering and airport handling — the route\'s variable cost — the aircraft keeps flying: the lease and the annual charges are sunk for the season, and a grounded aircraft loses more. Closure is a different decision, taken on the schedule as a whole, when no plausible fare covers the route\'s full cost.',
    },
    {
      kind: 'para',
      text: 'Farm decisions in a price slump run the same arithmetic in a different key. Mid-season, with the crop standing and the land rent already paid, the test for harvesting is the price against the cost of cutting, carting and selling: cover it, and the crop is worth harvesting even at a loss on the season; fall below it, and the crop is left in the field. Sowing again next season sits on the exit margin — land can move to another crop, so a slump that persists quietly reallocates acreage.',
    },
    {
      kind: 'para',
      text: 'Committed fixed cost is the past speaking; price is the present; and the two thresholds — ₹9.6 tonight, ₹18.6 forever — tell the firm exactly when to stop listening to the past. That is the whole discipline of the short run.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Shutdown',
          def: 'A temporary halt to production: output is zero and variable cost is zero, but fixed obligations continue to be paid until the period ends.',
        },
        {
          term: 'Shutdown rule',
          def: 'Operate only if revenue covers variable cost at the best output — that is, only if the price is at least AVC there; otherwise idle and lose only the fixed cost.',
        },
        {
          term: 'Shutdown price',
          def: 'The lowest price at which the firm produces: the minimum of AVC. On the standing table it is ₹9.6 at Q = 52.',
        },
        {
          term: 'Shutdown point',
          def: 'The point on the cost diagram where MC cuts AVC at its minimum; below the corresponding price the firm supplies nothing.',
        },
        {
          term: 'Exit',
          def: 'Permanent closure in the long run, when all costs are escapable; the plant is not rebuilt and the firm returns only as a fresh entry decision.',
        },
        {
          term: 'Exit price',
          def: 'The long-run exit threshold: the minimum ATC of the best plant — ₹18.6 on the standing table. A price persistently below it sends the firm out of the industry.',
        },
        {
          term: 'Sunk cost',
          def: 'A cost already incurred or contractually unavoidable, which no current decision can change; short-run fixed cost behaves as a sunk cost.',
        },
        {
          term: 'Short-run firm supply curve',
          def: 'The MC curve above the minimum of AVC; at lower prices the firm offers nothing, so the curve runs down the price axis to the origin.',
        },
        {
          term: 'Market supply curve',
          def: 'The horizontal sum of the individual firms\' supply curves: the total quantity all firms together offer at each price.',
        },
        {
          term: 'Horizontal summation',
          def: 'Building a market curve by adding quantities at a common price — the same move the foundation book used to assemble market demand.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The standing firm faces P = 9. What should it do?',
          options: [
            'Produce Q = 52, since MC = 7.7 is below 9',
            'Produce Q = 70 to spread the fixed cost over more units',
            'Shut down, since 9 is below the minimum AVC of 9.6',
            'Shut down, since 9 is below ATC = 19.2 at Q = 52',
          ],
          answer: 2,
          explain:
            'At ₹9 the best row is Q = 52, but revenue 9 × 52 = 468 falls short of variable cost 500, so producing loses 532 against 500 from idling. Option 1 applies the MC rule without the shutdown test; option 2 loses even more (630 against 800); option 4 tests the wrong curve — ATC belongs to the exit decision.',
        },
        {
          q: 'TFC rises from ₹500 to ₹900. The shutdown price…',
          options: [
            'rises to ₹11.6',
            'stays at ₹9.6',
            'falls to ₹7.7',
            'becomes ₹18.6',
          ],
          answer: 1,
          explain:
            'The shutdown price is the minimum AVC, and AVC contains no fixed cost, so it stays at ₹9.6. Losses at every output deepen and the exit price (minimum ATC) rises, but the operate-or-idle border never moves — which is the whole point of the rule.',
        },
        {
          q: 'The short-run supply curve of a competitive firm is…',
          options: [
            'its MC curve at every output',
            'its MC curve above the minimum of AVC',
            'its AVC curve above the minimum of ATC',
            'its ATC curve to the right of its minimum',
          ],
          answer: 1,
          explain:
            'Below minimum AVC the firm supplies zero, so the supply curve is MC only above that point, plus the vertical price-axis segment below it. Option 1 includes the stretch where the firm idles; options 3 and 4 name average curves, which never trace the optimal response to price.',
        },
        {
          q: 'Which statement is correct?',
          options: [
            'Shutdown is permanent; exit is temporary',
            'Shutdown means P < minimum ATC; exit means P < minimum AVC',
            'Shutdown is temporary — fixed costs still bind and the firm can return; exit is permanent — the plant is not rebuilt',
            'In exit the firm keeps paying its fixed costs forever',
          ],
          answer: 2,
          explain:
            'A shut-down firm still owes its fixed costs and can restart when price recovers; an exiting firm escapes all costs, and its plant is not rebuilt. Option 2 swaps the two thresholds: AVC governs shutdown, ATC governs exit.',
        },
        {
          q: 'At P = 18, which falls between ₹9.6 and ₹18.6, the standing firm…',
          options: [
            'shuts down, because 18 is below minimum ATC',
            'produces and earns a profit',
            'produces at a loss, because 18 covers AVC but not ATC',
            'exits immediately',
          ],
          answer: 2,
          explain:
            'At ₹18 the MC rule picks Q = 70 (MC 16.7 is at or below 18); revenue 1260 covers variable cost 800, so the firm produces — but 1260 − 1300 = −40, a loss, since 18 sits under the exit price 18.6. Option 1 applies the long-run test to a short-run question; exit needs the low price to persist into the long run.',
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
              q: 'The standing table faces P = 11. Find the best row and decide: produce or idle?',
              solution: [
                'Split the problem: first the best row, then the shutdown test.',
                'Take the largest row with MC at or below 11: MC is 11.0 at Q = 20, 9.0 at 30, 7.8 at 40, 7.7 at 52, and 16.7 at 70. So the best row is Q = 52.',
                'Check revenue against variable cost: TR = 11 × 52 = 572 and TVC = 500.',
                'So, 572 ≥ 500 — variable cost is covered with ₹72 to spare.',
                'Now, the loss from running is 572 − 1000 = −428, against −500 from idling.',
                'Hence produce Q = 52 and lose ₹428 rather than ₹500.',
              ],
              answer: 'Produce Q = 52; the loss ₹428 beats idling at ₹500.',
            },
            {
              q: 'A small plant has TFC = 200 and TVC of 0, 90, 150, 240 at Q = 0, 10, 20, 30. Find its shutdown price, and decide at P = 8.',
              solution: [
                'Compute AVC = TVC/Q row by row: 90/10 = 9.0, 150/20 = 7.5, 240/30 = 8.0.',
                'So, the minimum AVC is 7.5 at Q = 20 — the shutdown price is ₹7.5.',
                'Now, at P = 8 the MC rule picks Q = 20 (MC = 6 there; the next stretch costs 9).',
                'Check TR = 8 × 20 = 160 against TVC = 150: covered, with ₹10 to spare.',
                'Hence produce: the loss 160 − 350 = −190 beats idling at −200.',
              ],
              answer: 'Shutdown price ₹7.5 at Q = 20; at P = 8 produce, losing ₹190 against ₹200.',
            },
            {
              q: 'Suppose the plant in the previous question signs a costlier lease: TFC rises from 200 to 500, TVC unchanged. What happens to the shutdown price and to the decision at P = 8?',
              solution: [
                'Split the two effects: the border first, then the decision.',
                'Take the shutdown price: AVC = TVC/Q contains no fixed cost, so minimum AVC stays ₹7.5 — unchanged.',
                'Check the operating decision at P = 8: TR = 160 against TVC = 150 still leaves ₹10 spare, so the firm still produces.',
                'So, the loss deepens to 160 − 650 = −490, against idling at −500.',
                'Hence the verdict survives — but only by ₹10.',
              ],
              answer: 'Shutdown price unchanged at ₹7.5; at P = 8 still produce, now losing ₹490 against ₹500.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the exact price at which the standing firm is indifferent between producing Q = 52 and shutting down, and show the indifference.',
              solution: [
                'Take the shutdown comparison at Q = 52: produce iff TR ≥ TVC.',
                'Set TR = TVC: P × 52 = 500, so P = 500/52 ≈ 9.62.',
                'Check: at that price TR = (500/52) × 52 = 500 exactly — revenue covers variable cost to the rupee.',
                'So, producing loses 500 − 1000 = −500 and idling loses −500: a tie.',
                'Hence the border sits at P = 500/52 ≈ ₹9.62, the table\'s rounded ₹9.6.',
              ],
              answer: 'P = 500/52 ≈ ₹9.62; the firm loses ₹500 either way.',
            },
            {
              q: 'Firm A supplies 0 below ₹4, 20 units for ₹4 ≤ P < 8, and 30 units at P ≥ 8. Firm B supplies 0 below ₹6, 10 units for ₹6 ≤ P < 10, and 25 units at P ≥ 10. Build the market supply at P = 5, 9 and 12.',
              solution: [
                'At P = 5: A is at 20 (4 ≤ 5 < 8) and B is at 0 (5 < 6). Market = 20 + 0 = 20.',
                'At P = 9: A is at 30 (9 ≥ 8) and B is at 10 (6 ≤ 9 < 10). Market = 30 + 10 = 40.',
                'At P = 12: A is at 30 and B is at 25 (12 ≥ 10). Market = 30 + 25 = 55.',
                'Hence the market schedule reads 20, 40 and 55 at the three prices.',
              ],
              answer: 'Market supply: 20 at ₹5, 40 at ₹9, 55 at ₹12.',
            },
            {
              q: 'The price is expected to sit at ₹16 for the foreseeable future. What does the standing firm do in the short run and in the long run?',
              solution: [
                'Split the horizons.',
                'Short run: take the largest row with MC at or below 16 — that is Q = 52, since the next stretch costs 16.7.',
                'Check TR = 16 × 52 = 832 against TVC = 500: covered, so produce.',
                'So, the short-run loss is 832 − 1000 = −168, far better than idling at −500.',
                'Long run: 16 sits below the exit price, minimum ATC = 1300/70 ≈ 18.6.',
                'Hence operate now, exit when the fixed commitments end.',
              ],
              answer: 'Short run: produce Q = 52 at a loss of ₹168; long run: exit, since ₹16 < ₹18.6.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-industry-supply',
  number: '5.3',
  title: 'Industry Supply',
  concepts: [
    'horizontal summation',
    'short-run industry supply',
    'market equilibrium',
    'entry and exit',
    'constant-cost industry',
    'long-run supply curve',
    'increasing-cost industry',
    'zero economic profit',
  ],
  objectives: [
    'Derive the short-run industry supply curve as a horizontal sum and evaluate it at a price.',
    'Compute a competitive market equilibrium from linear supply and demand, and test nearby prices for shortage and surplus.',
    'Tell the entry and exit story behind a horizontal long-run supply at minimum ATC.',
    'Compute accounting and economic profit and explain why zero economic profit keeps firms in.',
  ],
  prerequisites: ['micro-shutdown-and-exit'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 5.2 ended with a single firm clutching its supply curve: produce where $P = MC$, but only on the stretch of marginal cost above average variable cost, and nothing at all below the shutdown price. Markets are not made of one firm, however. This lesson stacks the firms together into the supply side of the whole market, assembles the demand-and-supply cross, and then lets the number of firms itself adjust. The destination is a quietly powerful result: competition grinds economic profit down to the opportunity cost of staying in business.',
    },
    {
      kind: 'para',
      text: 'The lesson runs in three moves. First the horizontal sum: many firm supply curves become one industry supply curve. Second the cross: supply meets demand, and the equilibrium price and quantity fall out of two lines of algebra. Third the long run: profit calls firms in, losses call them out, and the long-run supply curve of the industry emerges.',
    },
    {
      kind: 'heading',
      text: 'Adding the Firms: The Horizontal Sum',
    },
    {
      kind: 'para',
      text: 'Recall what one firm brings. Lesson 5.2 showed that a price taker produces where price equals marginal cost, but only where MC sits above average variable cost; below minimum AVC it shuts down and supplies zero. Each firm arrives with an upward-sloping supply curve — MC above the shutdown point — and a drop to zero below it.',
    },
    {
      kind: 'para',
      text: 'The industry curve is one act of addition on these pieces. Because every firm is a price taker facing the same market price, the addition happens at each price — horizontally, quantity to quantity. The formal statement is worth boxing.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Short-Run Industry Supply',
      text: 'The short-run supply curve of a perfectly competitive industry is said to be the horizontal sum of its firms\' supply curves if, at every price, industry quantity equals the sum of the firms\' quantities. Thus, $Q_S(P) = \\sum_{i=1}^{N} q_i(P)$, each firm contributing only above its own shutdown price.',
    },
    {
      kind: 'para',
      text: 'Thus, at each price, the industry reads every firm\'s quantity off its own curve and adds them side by side. **Horizontal** is the method: fix a price, add quantities — never fix a quantity and add prices. **Short run** means the firm count $N$ is held at 100 in this section, so all adjustment happens through output per firm; whether the count itself moves is the long-run question below.',
    },
    {
      kind: 'para',
      text: 'For the arithmetic, take each of the 100 identical firms to have the supply schedule $q = 2P - 10$ for $P \\ge 5$, zero below ₹5. The kink at ₹5 is the shutdown price — the standing cost table of Lessons 5.1 and 5.2 had minimum AVC at roughly ₹11.4; a cleaner linear curve is assumed here so every number stays round. The shape survives: upward-sloping above the shutdown price, zero below.',
    },
    {
      kind: 'derivation',
      title: 'The Industry Supply of 100 Identical Firms',
      statement: 'Given that each of 100 identical firms supplies $q = 2P - 10$ for $P \\ge 5$ and zero below, derive the industry supply curve.',
      steps: [
        {
          label: 'Start from one firm',
          formula: 'q = 2P - 10 \\quad (P \\ge 5)',
          explanation: 'The firm supplies along its MC curve above minimum AVC; the kink at ₹5 is the shutdown price where output reaches zero.',
        },
        {
          label: 'Multiply by the firm count',
          formula: 'Q = 100\\,q = 100\\,(2P - 10)',
          explanation: 'At or above ₹5 all 100 identical firms make the same choice, so industry quantity is 100 times firm quantity.',
        },
        {
          label: 'Expand',
          formula: 'Q = 200P - 1000 \\quad (P \\ge 5)',
          explanation: 'Below ₹5 every firm supplies zero, so the industry supplies zero too — the kink survives the summation.',
        },
      ],
      result: 'The industry supply curve is $Q = 200P - 1000$ for $P \\ge 5$, and $Q = 0$ below ₹5.',
    },
    {
      kind: 'formula',
      name: 'Short-run industry supply (horizontal sum)',
      latex: 'Q_S(P) = \\sum_{i=1}^{N} q_i(P)',
      note: 'Add all N firms\' quantities at each price, each along MC above its own shutdown price.',
    },
    {
      kind: 'para',
      text: 'Table 1 evaluates the sum at three prices, and the figure below draws the same summation. Read each row at one fixed price: firm quantity times the firm count. At ₹25 the industry supplies 4,000 units — a number demand is about to meet.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — The horizontal sum at three prices. Each row fixes one price and multiplies one firm\'s quantity by 100.',
      head: ['Price P (₹)', 'Firm output q = 2P − 10 (units)', 'Firms', 'Industry output Q (units)'],
      rows: [
        ['10', '10', '100', '1,000'],
        ['25', '40', '100', '4,000'],
        ['40', '70', '100', '7,000'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — The horizontal sum. Three of the 100 identical firms, and the industry they build. Each firm supplies s: q = 2P − 10 above the shutdown price ₹5 on the axis. One price line at ₹25 runs across all four panels at the same height: every firm reads q = 40, and the industry panel reads Q = 4,000 off S: Q = 200P − 1000. Quantities are added at a common price, never prices at a common quantity.',
      svg: '<svg viewBox="0 0 1060 310" width="100%" role="img" aria-label="Three identical firm supply curves summed horizontally into one industry supply curve, with one price line at 25 across all panels"><rect x="60" y="40" width="180" height="220" fill="#e2e8f0"/><rect x="300" y="40" width="180" height="220" fill="#e2e8f0"/><rect x="540" y="40" width="180" height="220" fill="#e2e8f0"/><rect x="780" y="40" width="210" height="220" fill="#e2e8f0"/><line x1="60" y1="40" x2="60" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="60" y1="260" x2="240" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="300" y1="40" x2="300" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="300" y1="260" x2="480" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="540" y1="40" x2="540" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="540" y1="260" x2="720" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="780" y1="40" x2="780" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="780" y1="260" x2="990" y2="260" stroke="#2563eb" stroke-width="1.6"/><line x1="60" y1="150" x2="240" y2="150" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="300" y1="150" x2="480" y2="150" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="540" y1="150" x2="720" y2="150" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="780" y1="150" x2="990" y2="150" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="60" y1="238" x2="240" y2="62" stroke="#334155" stroke-width="2.4"/><line x1="300" y1="238" x2="480" y2="62" stroke="#334155" stroke-width="2.4"/><line x1="540" y1="238" x2="720" y2="62" stroke="#334155" stroke-width="2.4"/><line x1="780" y1="238" x2="990" y2="62" stroke="#334155" stroke-width="2.4"/><circle cx="60" cy="238" r="3.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><circle cx="300" cy="238" r="3.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><circle cx="540" cy="238" r="3.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><circle cx="780" cy="238" r="3.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><circle cx="150" cy="150" r="4" fill="#7c3aed"/><circle cx="390" cy="150" r="4" fill="#7c3aed"/><circle cx="630" cy="150" r="4" fill="#7c3aed"/><circle cx="885" cy="150" r="4" fill="#7c3aed"/><text x="150" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Firm 1</text><text x="390" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Firm 2</text><text x="630" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Firm 3</text><text x="885" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">Industry (100 firms)</text><text x="52" y="50" text-anchor="end" font-size="11" fill="#64748b">P (₹)</text><text x="292" y="50" text-anchor="end" font-size="11" fill="#64748b">P (₹)</text><text x="532" y="50" text-anchor="end" font-size="11" fill="#64748b">P (₹)</text><text x="772" y="50" text-anchor="end" font-size="11" fill="#64748b">P (₹)</text><text x="54" y="242" text-anchor="end" font-size="11" fill="#1e293b">5</text><text x="294" y="242" text-anchor="end" font-size="11" fill="#1e293b">5</text><text x="534" y="242" text-anchor="end" font-size="11" fill="#1e293b">5</text><text x="774" y="242" text-anchor="end" font-size="11" fill="#1e293b">5</text><text x="66" y="144" font-size="11" font-weight="600" fill="#d97706">P = 25</text><text x="306" y="144" font-size="11" font-weight="600" fill="#d97706">P = 25</text><text x="546" y="144" font-size="11" font-weight="600" fill="#d97706">P = 25</text><text x="786" y="144" font-size="11" font-weight="600" fill="#d97706">P = 25</text><text x="156" y="168" font-size="11" fill="#1e293b">q = 40</text><text x="396" y="168" font-size="11" fill="#1e293b">q = 40</text><text x="636" y="168" font-size="11" fill="#1e293b">q = 40</text><text x="891" y="168" font-size="11" fill="#1e293b">Q = 4,000</text><text x="236" y="56" text-anchor="end" font-size="11" fill="#334155">s: q = 2P − 10</text><text x="476" y="56" text-anchor="end" font-size="11" fill="#334155">s: q = 2P − 10</text><text x="716" y="56" text-anchor="end" font-size="11" fill="#334155">s: q = 2P − 10</text><text x="986" y="56" text-anchor="end" font-size="11" fill="#334155">S: Q = 200P − 1000</text><text x="150" y="282" text-anchor="middle" font-size="11" fill="#1e293b">40</text><text x="390" y="282" text-anchor="middle" font-size="11" fill="#1e293b">40</text><text x="630" y="282" text-anchor="middle" font-size="11" fill="#1e293b">40</text><text x="885" y="282" text-anchor="middle" font-size="11" fill="#1e293b">4,000</text><text x="240" y="282" text-anchor="end" font-size="10.5" fill="#64748b">q (units)</text><text x="480" y="282" text-anchor="end" font-size="10.5" fill="#64748b">q (units)</text><text x="720" y="282" text-anchor="end" font-size="10.5" fill="#64748b">q (units)</text><text x="990" y="282" text-anchor="end" font-size="10.5" fill="#64748b">Q (units)</text><text x="270" y="156" text-anchor="middle" font-size="20" font-weight="700" fill="#d97706">+</text><text x="510" y="156" text-anchor="middle" font-size="20" font-weight="700" fill="#d97706">+</text><text x="750" y="148" text-anchor="middle" font-size="10.5" fill="#d97706">+ 97 more</text><text x="750" y="170" text-anchor="middle" font-size="18" font-weight="700" fill="#d97706">=</text></svg>',
    },
    {
      kind: 'para',
      text: 'The picture also shows why the industry curve is so much flatter. A ₹1 price rise moves one firm by 2 units but 100 firms by 200 units together: the same vertical move in price buys a hundred small output decisions, which is what a market supply curve is.',
    },
    {
      kind: 'example',
      title: 'Verifying the Horizontal Sum at ₹25',
      steps: [
        'Read the firm supply at ₹25: $q = 2(25) - 10 = 40$ units per firm.',
        'Multiply across the 100 identical firms: $Q = 100 \\times 40 = 4000$ units.',
        'Now check the summed curve directly: $Q = 200(25) - 1000 = 5000 - 1000 = 4000$ units.',
        'Hence both routes agree — the industry supplies 4,000 units at a price of ₹25.',
      ],
      answer: 'Q = 4,000 units at P = ₹25.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Add Quantities, Not Prices',
      text: 'The sum is horizontal, not vertical. At each price, multiply each firm\'s quantity by the firm count — never the price by the firm count, never add prices. The slip $25 \\times 100 = 2{,}500$ inflates nothing but the examiner\'s red ink.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Short-run industry supply curve',
          def: 'The curve built by adding, at every price, the quantities supplied by all firms, each contributing its MC curve above its own minimum AVC.',
        },
        {
          term: 'Horizontal summation',
          def: 'Adding quantities at a fixed price across curves, not prices at a fixed quantity; how firm supply curves build an industry supply curve.',
        },
        {
          term: 'Market equilibrium',
          def: 'The price and quantity at which quantity demanded equals quantity supplied, so neither shortage nor surplus puts pressure on the price.',
        },
        {
          term: 'Excess demand',
          def: 'The gap between quantity demanded and supplied when price sits below equilibrium; buyers bid the price up.',
        },
        {
          term: 'Excess supply',
          def: 'The gap between quantity supplied and demanded when price sits above equilibrium; sellers cut the price.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Assembling Market Equilibrium',
    },
    {
      kind: 'para',
      text: 'Supply is half the market. Take the demand side to be $Q_d = 9000 - 200P$ — an assumed schedule for the plans of all buyers: at ₹20 they want 5,000 units per period, at ₹30 only 3,000. The negative slope is the demand chapters\' story; here only the arithmetic matters.',
    },
    {
      kind: 'para',
      text: 'Market equilibrium is the price at which the two schedules agree, so buyers\' plans equal sellers\' plans. At such a price no queue of unsatisfied buyers bids it up and no stockpile of unsold output forces it down. The derivation assembles it move by move.',
    },
    {
      kind: 'derivation',
      title: 'The Equilibrium Price and Quantity',
      statement: 'With industry supply $Q = 200P - 1000$ and market demand $Q_d = 9000 - 200P$, find the equilibrium price and quantity.',
      steps: [
        {
          label: 'Set the sides equal',
          formula: '200P - 1000 = 9000 - 200P',
          explanation: 'Equilibrium requires one price at which the quantity supplied equals the quantity demanded.',
        },
        {
          label: 'Collect the price terms',
          formula: '200P + 200P = 9000 + 1000',
          explanation: 'Add $200P$ to both sides and 1000 to both sides, so every price term sits left and every constant right.',
        },
        {
          label: 'Solve for price',
          formula: '400P = 10000 \\;\\Rightarrow\\; P = 25',
          explanation: 'Divide both sides by 400 to read off the equilibrium price: ₹25.',
        },
        {
          label: 'Back out the quantity',
          formula: 'Q = 200(25) - 1000 = 4000',
          explanation: 'Substitute into supply; demand agrees, since $9000 - 200(25) = 4000$ as well.',
        },
      ],
      result: 'The market clears at $P = 25$ and $Q = 4{,}000$ units.',
    },
    {
      kind: 'para',
      text: 'The equilibrium has gravity. At ₹20 the industry supplies $200(20) - 1000 = 3{,}000$ while buyers demand $9000 - 200(20) = 5{,}000$: a shortage of 2,000, and buyers bid the price up. At ₹30 supply is 5,000 against demand of 3,000: a surplus of 2,000, and sellers cut the price. Both roads end at ₹25, where the market clears at 4,000 units.',
    },
    {
      kind: 'formula',
      name: 'Market equilibrium condition',
      latex: 'Q_d(P^*) = Q_S(P^*)',
      note: 'The price that makes quantity demanded equal quantity supplied; shortages push it up, surpluses push it down.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Marshall\'s Scissors',
      text: 'The demand-and-supply cross entered the textbooks through Alfred Marshall\'s Principles of Economics (1890). Marshall called asking whether demand or supply governs price as idle as asking which blade of scissors does the cutting — both are needed. This lesson has forged both blades from the firm\'s own cost curves.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Price as Messenger',
      text: 'At ₹25 the price carries two messages. To buyers: output is scarce, ration your use. To the 100 incumbents: profit is available here. To outsiders with the same technology it is a billboard advertising entry — the story the next section follows.',
    },
    {
      kind: 'example',
      title: 'The Profit Signal at the Short-Run Equilibrium',
      steps: [
        'Each firm sells $q = 40$ units at ₹25, so revenue is $40 \\times 25 = ₹1{,}000$ per period.',
        'Take total cost at 40 units to be ₹920 (an assumed value), so ATC is $920/40 = ₹23$.',
        'Profit per firm is $1000 - 920 = ₹80$ per period — ₹2 on every unit.',
        'Across the industry, $100 \\times 80 = ₹8{,}000$ per period of economic profit is on display.',
      ],
      answer: '₹80 per firm per period; ₹8,000 across the industry.',
    },
    {
      kind: 'heading',
      text: 'Entry, Exit and the Long-Run Supply',
    },
    {
      kind: 'para',
      text: 'The short run holds the number of firms fixed; the long run lets it change. To tell that story with numbers, rewind to before the demand rise. Let the industry have rested under a smaller demand $Q_d = 5000 - 200P$ with the same 100 firms: equilibrium at $P = 15$ with $Q = 2{,}000$ — check: $200(15) - 1000 = 2000$ and $5000 - 200(15) = 2000$ — and take ₹15 to be each firm\'s minimum ATC, reached at 20 units. Profit is exactly zero: nobody in, nobody out.',
    },
    {
      kind: 'para',
      text: 'Now let demand grow to $Q_d = 9000 - 200P$, the schedule used throughout. In the short run the 100 incumbents still own the supply curve $Q = 200P - 1000$, so the market jumps straight to the equilibrium already derived: ₹25, 4,000 units, ₹80 profit per firm. That profit is the engine of everything that follows: an outsider who can replicate this technology earns ₹80 per period by entering and nothing by staying out — and ₹80 beats zero.',
    },
    {
      kind: 'equation',
      latex: 'P > \\min ATC \\Rightarrow \\text{entry}; \\qquad P < \\min ATC \\Rightarrow \\text{exit}',
      note: 'The long-run rules: positive economic profit calls firms in, losses call them out; the industry rests only in between.',
    },
    {
      kind: 'para',
      text: 'So entrants arrive, each bolting its own supply curve onto the horizontal sum. Industry supply slides right, and the price slides down the demand curve with it: with 150 firms supply is $Q = 300P - 1500$ and price is already down to ₹21; with 200 firms it is about ₹18.3. Entry stays profitable all the way down — the figure below traces the journey — but the profit thins as the price falls, and it reaches zero exactly at ₹15, the minimum of ATC. Below ₹15 an entrant would expect losses and incumbents would begin to leave, so ₹15 is where entry halts.',
    },
    {
      kind: 'derivation',
      title: 'How Many Firms Survive Entry',
      statement: 'Once entry has pushed the price back to minimum ATC of ₹15 with demand $Q_d = 9000 - 200P$, find the number of firms in the industry.',
      steps: [
        {
          label: 'Fix the long-run price',
          formula: 'P = 15',
          explanation: 'Entry continues while price exceeds ₹15 and would reverse below it, so the industry rests only at minimum ATC.',
        },
        {
          label: 'Read each firm\'s output',
          formula: 'q = 2(15) - 10 = 20',
          explanation: 'At ₹15 each firm, old or new, produces where its marginal cost is ₹15.',
        },
        {
          label: 'Read industry output from demand',
          formula: 'Q = 9000 - 200(15) = 6000',
          explanation: 'The whole industry sells 6,000 units at the long-run price.',
        },
        {
          label: 'Divide',
          formula: 'N = \\frac{6000}{20} = 300',
          explanation: 'Industry output is N firms each producing 20 units, so divide 6,000 by 20.',
        },
      ],
      result: 'The industry rests with $N = 300$ firms — 100 incumbents plus 200 entrants — each producing 20 units at $P = 15$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — Entry adjusts the industry back to zero profit. Before entry (left): the industry rests at E₁ (₹15 = min ATC, 2,000 units) under demand D₁; demand rises to D₂ and, with only 100 firms, equilibrium jumps to E₂ (₹25, 4,000) — the gap above the dashed min-ATC line marks economic profit, the billboard that calls entrants. After entry (right): 200 new firms shift supply from S₁ to S₂, price slides down D₂ back to ₹15, and the industry re-rests at E₃ (6,000 units). The dashed line at min ATC is the long-run supply curve of this constant-cost industry.',
      svg: '<svg viewBox="0 0 940 372" width="100%" role="img" aria-label="Two panels: a demand rise raises price and profit before entry; entry then shifts supply right and returns price to minimum ATC"><rect x="60" y="60" width="340" height="280" fill="#e2e8f0"/><rect x="540" y="60" width="370" height="280" fill="#e2e8f0"/><line x1="60" y1="60" x2="60" y2="340" stroke="#2563eb" stroke-width="1.6"/><line x1="60" y1="340" x2="400" y2="340" stroke="#2563eb" stroke-width="1.6"/><line x1="540" y1="60" x2="540" y2="340" stroke="#2563eb" stroke-width="1.6"/><line x1="540" y1="340" x2="910" y2="340" stroke="#2563eb" stroke-width="1.6"/><line x1="60" y1="106.7" x2="272.5" y2="340" stroke="#dc2626" stroke-width="2.2"/><line x1="187.5" y1="60" x2="400" y2="293.3" stroke="#7c3aed" stroke-width="2.2"/><line x1="60" y1="293.3" x2="272.5" y2="60" stroke="#334155" stroke-width="2.2"/><line x1="60" y1="200" x2="400" y2="200" stroke="#d97706" stroke-width="1.5" stroke-dasharray="9 5"/><line x1="62" y1="106.7" x2="362" y2="106.7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 4"/><line x1="355" y1="112" x2="355" y2="194" stroke="#7c3aed" stroke-width="1.8"/><polygon points="350,118 360,118 355,108" fill="#7c3aed"/><polygon points="350,188 360,188 355,198" fill="#7c3aed"/><circle cx="145" cy="200" r="4" fill="#1e293b"/><circle cx="230" cy="106.7" r="4" fill="#7c3aed"/><line x1="678.75" y1="60" x2="910" y2="293.3" stroke="#7c3aed" stroke-width="2.2"/><line x1="540" y1="293.3" x2="771.25" y2="60" stroke="#94a3b8" stroke-width="2.2"/><line x1="540" y1="293.3" x2="910" y2="168.9" stroke="#334155" stroke-width="2.2"/><line x1="540" y1="200" x2="910" y2="200" stroke="#d97706" stroke-width="1.5" stroke-dasharray="9 5"/><path d="M 726 110 Q 790 126 798 168" fill="none" stroke="#d97706" stroke-width="1.8"/><polygon points="800,176 805,163 793,165" fill="#d97706"/><circle cx="817.5" cy="200" r="4" fill="#1e293b"/><circle cx="725" cy="106.7" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><line x1="410" y1="300" x2="522" y2="300" stroke="#d97706" stroke-width="1.8"/><polygon points="530,300 518,295 518,305" fill="#d97706"/><text x="230" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">Before entry</text><text x="725" y="36" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">After entry</text><text x="56" y="56" text-anchor="end" font-size="11" fill="#64748b">P (₹/unit)</text><text x="536" y="56" text-anchor="end" font-size="11" fill="#64748b">P (₹/unit)</text><text x="398" y="358" text-anchor="end" font-size="10.5" fill="#64748b">Q (units)</text><text x="908" y="358" text-anchor="end" font-size="10.5" fill="#64748b">Q (units)</text><text x="54" y="110" text-anchor="end" font-size="11" fill="#1e293b">25</text><text x="54" y="204" text-anchor="end" font-size="11" fill="#1e293b">15</text><text x="534" y="204" text-anchor="end" font-size="11" fill="#1e293b">15</text><text x="145" y="358" text-anchor="middle" font-size="11" fill="#1e293b">2,000</text><text x="230" y="358" text-anchor="middle" font-size="11" fill="#1e293b">4,000</text><text x="725" y="358" text-anchor="middle" font-size="11" fill="#1e293b">4,000</text><text x="817.5" y="358" text-anchor="middle" font-size="11" fill="#1e293b">6,000</text><text x="280" y="334" font-size="11" fill="#dc2626">D₁</text><text x="322" y="188" font-size="11" fill="#7c3aed">D₂</text><text x="86" y="286" font-size="11" fill="#334155">S₁ (100 firms)</text><text x="396" y="194" text-anchor="end" font-size="11" fill="#d97706">min ATC</text><text x="139" y="216" font-size="11" fill="#1e293b">E₁</text><text x="252" y="100" font-size="11" fill="#7c3aed">E₂</text><text x="365" y="146" font-size="11" fill="#7c3aed">P &gt; min ATC</text><text x="365" y="160" font-size="11" fill="#7c3aed">profit draws entry</text><text x="880" y="286" text-anchor="end" font-size="11" fill="#7c3aed">D₂</text><text x="778" y="74" font-size="11" fill="#64748b">S₁ (100 firms)</text><text x="904" y="162" text-anchor="end" font-size="11" fill="#334155">S₂ (300 firms)</text><text x="645" y="216" font-size="11" fill="#d97706">min ATC = ₹15</text><text x="645" y="230" font-size="11" fill="#d97706">LR supply</text><text x="824" y="190" font-size="11" fill="#1e293b">E₃</text><text x="700" y="96" text-anchor="end" font-size="11" fill="#7c3aed">E₂</text><text x="810" y="140" font-size="11" fill="#d97706">entry pushes</text><text x="810" y="154" font-size="11" fill="#d97706">price down D₂</text><text x="466" y="290" text-anchor="middle" font-size="11" fill="#d97706">200 firms enter</text></svg>',
    },
    {
      kind: 'para',
      text: 'Join the two long-run resting points — ₹15 with 2,000 units under the old demand, ₹15 with 6,000 under the new — and the long-run supply curve appears: a horizontal line at minimum ATC. The ₹25 equilibrium was only a station on the way down. And notice who keeps the gain: in the long run buyers get 4,000 more units at an unchanged ₹15 while firms return to zero profit. Competition hands the entire long-run benefit of a demand rise to consumers.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'Long-Run Supply in a Constant-Cost Industry',
      text: 'In a constant-cost industry — one whose input prices do not respond to its own expansion — with free entry and exit, the long-run supply curve is horizontal at minimum ATC. Thus, $P_{LR} = \\min ATC$, and every point on it is a zero-profit point.',
    },
    {
      kind: 'formula',
      name: 'Long-run zero-profit price',
      latex: 'P_{LR} = \\min ATC \\Rightarrow \\pi = 0',
      note: 'In a constant-cost industry, entry and exit hold price at minimum ATC, where economic profit is zero.',
    },
    {
      kind: 'para',
      text: 'The horizontal line is not the only possible long-run answer. Suppose the industry\'s key inputs are in fixed or nearly fixed supply — farmland for wheat, mineral-bearing land for ore, deep-shaft crews for mining. As entry proceeds, new firms bid against incumbents for these scarce registers: land rents climb, ore grades slip, specialist wages rise. Each wave of entrants faces a slightly higher cost structure, so its minimum ATC sits above the last one\'s, and a larger industry output is forthcoming only at a higher price. The long-run supply curve then slopes upward — an increasing-cost industry. Entry still competes profit away, but along a rising line rather than at a single price.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Register',
      text: 'UGC NET and university papers probe the three shapes of long-run supply: constant-cost (horizontal at min ATC), increasing-cost (upward-sloping, from entry bidding up land and mineral registers) and decreasing-cost (downward, from external economies — the rarest). Practise naming the register that justifies each shape.',
    },
    {
      kind: 'table',
      caption: 'Table 2 — One demand shift, three positions of the industry. Profit appears when price leaves min ATC; entry drags it back.',
      head: ['Stage', 'Price (₹)', 'Industry Q (units)', 'Firms', 'Profit per firm'],
      rows: [
        ['Long-run start (demand D₁)', '15', '2,000', '100', '₹0'],
        ['Short run, after demand rises to D₂', '25', '4,000', '100', '₹80'],
        ['Long run, after entry', '15', '6,000', '300', '₹0'],
      ],
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Long-run industry supply curve',
          def: 'The curve traced by long-run equilibria as demand shifts, with the number of firms adjusting freely through entry and exit.',
        },
        {
          term: 'Constant-cost industry',
          def: 'An industry whose input prices do not change as it expands, so its long-run supply is horizontal at minimum ATC.',
        },
        {
          term: 'Increasing-cost industry',
          def: 'An industry whose entry bids up the prices of scarce inputs, so its long-run supply curve slopes upward.',
        },
        {
          term: 'Zero economic profit',
          def: 'The normal-profit situation: revenue equals total economic cost, explicit plus implicit, so the firm earns exactly its opportunity cost.',
        },
        {
          term: 'Free entry and exit',
          def: 'The assumption that outsiders can enter when economic profit is positive and owners can leave when it is negative, without barriers.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'Zero Economic Profit: The Industry at Rest',
    },
    {
      kind: 'para',
      text: 'A horizontal long-run supply delivers a stark bottom line: in long-run equilibrium every firm earns zero economic profit. The phrase startles beginners, so be exact. The Foundation book\'s register of normal profit put it this way: economic cost includes every opportunity cost — the owner\'s forgone salary, the forgone return on the money tied up in the firm. Zero economic profit means revenue covers explicit costs and all these implicit costs, exactly.',
    },
    {
      kind: 'para',
      text: 'Why does the firm stay? Because staying is exactly as good as every alternative the owner can name. Exiting frees resources that earn the same amount elsewhere; entering outsiders calculate a surplus of exactly zero over their next best use. With no profit gap anywhere, no firm moves, and the industry rests — the firm count pinned by demand at the zero-profit price.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Long-Run Equilibrium of a Competitive Industry',
      text: 'A perfectly competitive industry is said to be in long-run equilibrium if price equals minimum ATC, every active firm produces its efficient scale, and economic profit is zero, so no firm wants to enter or exit. Thus, $P = \\min ATC$ and $\\pi = 0$.',
    },
    {
      kind: 'example',
      title: 'Zero Economic Profit at the Long-Run Equilibrium',
      steps: [
        'In the long run each firm sells $q = 20$ units at ₹15, so revenue is $20 \\times 15 = ₹300$ per period.',
        'Take explicit costs to be ₹250 and the owner\'s forgone salary — the implicit cost — to be ₹50 (both assumed).',
        'Accounting profit is $300 - 250 = ₹50$; economic profit is $300 - (250 + 50) = ₹0$.',
        'Hence the owner earns exactly the opportunity cost, and the firm stays.',
      ],
      answer: 'Accounting profit ₹50; economic profit ₹0 — the firm stays.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Zero Economic Profit Is Not Zero Earnings',
      text: 'The owner in the last example books a genuine accounting profit of ₹50 per period. Zero is only the economic profit — the surplus over and above what the owner\'s time and money already earn elsewhere. A firm earning exactly its opportunity cost stays put: there is nowhere better to go.',
    },
    {
      kind: 'para',
      text: 'For example, the resting state this lesson has been building can be checked item by item, and every condition holds at once:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        '(i) $P = \\min ATC = 15$ — the price sits at the very bottom of the ATC curve.',
        '(ii) Each of the 300 firms produces its efficient scale, $q = 20$ units, where ATC is lowest.',
        '(iii) Economic profit is zero, and each owner\'s accounting profit equals the implicit cost.',
        '(iv) The number of firms is pinned by demand: $N = 6000/20 = 300$.',
      ],
    },
    {
      kind: 'heading',
      text: 'The Doorway',
    },
    {
      kind: 'para',
      text: 'This lesson completes the benchmark: price-taking firms, a market supply built as the horizontal sum of their marginal costs, an equilibrium price that clears the market, and a long run in which free entry grinds profit down to the opportunity cost of staying. Every piece was engineered from the cost curves of Lessons 5.1 and 5.2.',
    },
    {
      kind: 'para',
      text: 'No real market looks like this — and that is the point: a yardstick only helps if it is rigid. The next lesson prices the benchmark\'s distance from the real world: what happens when sellers set prices instead of taking them, and how far price can sit above marginal cost. Every deviation is measured against the zero-profit horizon built here.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Each of 100 identical competitive firms has the supply curve q = 2P − 10 (zero below ₹5). At a price of ₹25 the industry supplies:',
          options: ['40 units', '400 units', '4,000 units', '2,500 units'],
          answer: 2,
          explain: 'Each firm reads q = 2(25) − 10 = 40 off its curve, and the sum multiplies quantities by the firm count: 100 × 40 = 4,000. The first option is one firm alone; 400 uses only 10 firms; 2,500 multiplies the price by the firm count, a vertical-sum slip.',
        },
        {
          q: 'Industry supply is Q = 200P − 1000 and market demand is Qd = 9000 − 200P. The equilibrium price is:',
          options: ['₹15', '₹20', '₹25', '₹30'],
          answer: 2,
          explain: 'Set the sides equal: 200P − 1000 = 9000 − 200P, so 400P = 10,000 and P = 25, where both sides read 4,000. At ₹15 supply of 2,000 falls short of demand of 6,000; at ₹20 the shortage is still 2,000; at ₹30 a surplus of 2,000 appears.',
        },
        {
          q: 'In a constant-cost competitive industry, the long-run supply curve is:',
          options: [
            'upward-sloping, along the marginal cost of the last entrant',
            'horizontal at the minimum of average total cost',
            'vertical at the equilibrium quantity',
            'downward-sloping, because entry lowers every cost',
          ],
          answer: 1,
          explain: 'Free entry competes away every positive profit and exit removes every loss, so price can rest only at minimum ATC — a horizontal long-run supply whatever the level of demand. Upward-sloping is the increasing-cost case; vertical would deny entry altogether; falling costs from external economies give the rare decreasing-cost case.',
        },
        {
          q: 'A firm in long-run competitive equilibrium earns zero economic profit. This means the firm:',
          options: [
            'earns exactly its opportunity cost and stays in the industry',
            'should exit at the first opportunity',
            'reports zero accounting profit',
            'produces where price is below average total cost',
          ],
          answer: 0,
          explain: 'Zero economic profit is the normal-profit outcome: revenue covers explicit plus implicit costs, so the owner does as well as in the best alternative and stays. Exit is warranted only below minimum ATC; accounting profit is positive, equal to the implicit costs; price below ATC would contradict equilibrium itself.',
        },
        {
          q: 'Entry into an expanding industry bids up the prices of farmland and mineral deposits. The long-run supply curve of such an industry:',
          options: [
            'is horizontal at minimum ATC',
            'slopes upward',
            'slopes downward',
            'does not exist',
          ],
          answer: 1,
          explain: 'Scarce registers such as land and ore mean each wave of entrants faces higher input prices and cost curves, so a larger output is supplied only at a higher price: the long-run supply slopes upward. Horizontal belongs to constant-cost industries, whose input prices do not respond to the industry\'s size.',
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
              q: 'A competitive industry contains two firms. Firm A supplies $q_A = 3P - 12$ for $P \\ge 4$, zero below; Firm B supplies $q_B = P - 2$ for $P \\ge 2$, zero below. Build the industry supply schedule and evaluate it at $P = 3$ and $P = 6$.',
              solution: [
                'Split the price line at the shutdown prices: Firm B operates from ₹2, Firm A only from ₹4.',
                'Take $2 \\le P < 4$: only Firm B produces, so $Q = P - 2$. At $P = 3$: $Q = 1$ unit.',
                'Take $P \\ge 4$: both produce, so $Q = (3P - 12) + (P - 2) = 4P - 14$.',
                'Now evaluate: at $P = 6$, $Q = 4(6) - 14 = 10$ units.',
                'Check directly: $q_A = 3(6) - 12 = 6$ and $q_B = 6 - 2 = 4$, and $6 + 4 = 10$.',
              ],
              answer: 'Q = P − 2 for ₹2 ≤ P < ₹4 and Q = 4P − 14 for P ≥ ₹4; Q(3) = 1 and Q(6) = 10.',
              figures: [
                {
                  caption: 'The kinked industry supply: below ₹4 only Firm B produces (Q = P − 2); from ₹4 both produce and Q = 4P − 14, so the curve pivots flatter. The dashed line at ₹6 reads Q = 10; the lower dot reads Q = 1 at ₹3.',
                  svg: '<svg viewBox="0 0 280 246" width="100%" role="img" aria-label="Kinked industry supply curve built from two firms, read at prices 3 and 6"><rect x="40" y="30" width="200" height="170" fill="#e2e8f0"/><line x1="40" y1="30" x2="40" y2="200" stroke="#2563eb" stroke-width="1.6"/><line x1="40" y1="200" x2="240" y2="200" stroke="#2563eb" stroke-width="1.6"/><line x1="40" y1="157.5" x2="73.3" y2="115" stroke="#334155" stroke-width="2.2"/><line x1="73.3" y1="115" x2="240" y2="61.9" stroke="#334155" stroke-width="2.2"/><circle cx="73.3" cy="115" r="3.5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><line x1="40" y1="72.5" x2="206.7" y2="72.5" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 4"/><circle cx="56.7" cy="136.3" r="3.2" fill="#7c3aed"/><circle cx="206.7" cy="72.5" r="3.5" fill="#7c3aed"/><text x="36" y="40" text-anchor="end" font-size="10.5" fill="#64748b">P (₹)</text><text x="36" y="161" text-anchor="end" font-size="10.5" fill="#1e293b">2</text><text x="36" y="119" text-anchor="end" font-size="10.5" fill="#1e293b">4</text><text x="46" y="66" font-size="10.5" fill="#d97706">P = 6</text><text x="80" y="138" font-size="10.5" fill="#334155">Q = P − 2</text><text x="80" y="152" font-size="10.5" fill="#334155">(Firm B alone)</text><text x="210" y="102" font-size="10.5" fill="#334155">Q = 4P − 14</text><text x="190" y="90" font-size="10.5" fill="#1e293b">Q = 10</text><text x="56.7" y="218" text-anchor="middle" font-size="10.5" fill="#1e293b">1</text><text x="73.3" y="218" text-anchor="middle" font-size="10.5" fill="#1e293b">2</text><text x="206.7" y="218" text-anchor="middle" font-size="10.5" fill="#1e293b">10</text><text x="240" y="234" text-anchor="end" font-size="10.5" fill="#64748b">Q (units)</text></svg>',
                },
              ],
            },
            {
              q: 'An industry of 500 identical firms has each firm supplying $q = 4P - 20$ for $P \\ge 5$ (zero below). Market demand is $Q_d = 32000 - 1000P$. Find the short-run equilibrium price, the industry quantity and each firm\'s output.',
              solution: [
                'Sum the 500 firms horizontally: $Q_S = 500(4P - 20) = 2000P - 10000$.',
                'Set supply equal to demand: $2000P - 10000 = 32000 - 1000P$.',
                'So, $3000P = 42000$, giving $P = 14$.',
                'Now, $Q = 32000 - 1000(14) = 18000$ units.',
                'Check per firm: $q = 4(14) - 20 = 36$, and $500 \\times 36 = 18000$.',
              ],
              answer: 'P = ₹14, Q = 18,000 units, each firm producing 36 units.',
            },
            {
              q: 'In a constant-cost industry every firm supplies $q = 5P - 60$ for $P \\ge 12$ (zero below) and has minimum ATC of ₹20. Demand is $Q_d = 15000 - 250P$. Find the long-run equilibrium price, industry quantity, firm output and number of firms.',
              solution: [
                'Take the long-run price as the zero-profit price: entry and exit force $P = \\min ATC = 20$.',
                'Each firm then produces $q = 5(20) - 60 = 40$ units.',
                'Industry output comes from demand: $Q = 15000 - 250(20) = 10000$ units.',
                'So the number of firms is $N = 10000/40 = 250$.',
                'Check: 250 firms supply $Q = 250(5P - 60) = 1250P - 15000$, which equals 10,000 at $P = 20$.',
              ],
              answer: 'P = ₹20, Q = 10,000 units, q = 40 units per firm, N = 250 firms.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style. A metro construction boom pulls new builders in, and the prices of sand, cement and skilled crews rise as entry proceeds. State the shape of this industry\'s long-run supply curve and justify it in two sentences.',
              solution: [
                'Recognise the register: key inputs in scarce, nearly fixed supply, whose prices respond to the industry\'s own expansion.',
                'Now, entry raises the demand for sand, cement and crews, so input prices rise and every entrant\'s minimum ATC sits higher than the last.',
                'Hence a larger output is forthcoming only at a higher price: the long-run supply slopes upward.',
              ],
              answer: 'Upward-sloping — an increasing-cost industry: entry bids up scarce input prices, so expanding output requires a higher price.',
            },
            {
              q: 'With industry supply $Q = 200P - 1000$ and demand $Q_d = 9000 - 200P$, compute the excess demand at ₹20 and the excess supply at ₹30, and state which way the price moves in each case.',
              solution: [
                'At $P = 20$: $Q_S = 4000 - 1000 = 3000$ and $Q_d = 9000 - 4000 = 5000$.',
                'So excess demand is $5000 - 3000 = 2000$ units, and frustrated buyers bid the price up toward ₹25.',
                'At $P = 30$: $Q_S = 6000 - 1000 = 5000$ and $Q_d = 9000 - 6000 = 3000$.',
                'So excess supply is $5000 - 3000 = 2000$ units, and competing sellers cut the price toward ₹25.',
              ],
              answer: 'A 2,000-unit shortage at ₹20 (price rises); a 2,000-unit surplus at ₹30 (price falls).',
            },
            {
              q: 'A firm in long-run equilibrium sells 300 units at ₹40 each. Explicit costs are ₹11,000 per period, and the owner gave up a job paying ₹1,000. Compute accounting profit and economic profit, and decide whether the owner stays.',
              solution: [
                'Take revenue first: $300 \\times 40 = 12000$.',
                'Accounting profit ignores implicit costs: $12000 - 11000 = 1000$.',
                'Now add the forgone salary: economic cost $= 11000 + 1000 = 12000$.',
                'So economic profit $= 12000 - 12000 = 0$ — the normal-profit outcome.',
                'Hence the owner stays: the firm earns exactly the opportunity cost of the resources in it.',
              ],
              answer: 'Accounting profit ₹1,000; economic profit ₹0; the owner stays.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'micro-the-benchmarks-distance',
  number: '5.4',
  title: 'The Benchmark’s Distance',
  concepts: [
    'allocative efficiency',
    'consumer and producer surplus',
    'deadweight loss',
    'long-run zero-profit equilibrium',
    'productive efficiency',
    'the four benchmark conditions',
    'monopolistic competition and natural monopoly',
    'mandis as near-benchmark markets',
  ],
  objectives: [
    'Recompute consumer surplus, producer surplus and total surplus for a linear demand-and-supply cross, and evaluate the deadweight loss of any departure from the competitive quantity.',
    'State the long-run condition P = MC = min ATC and interpret each equality — allocative efficiency, productive efficiency and zero economic profit.',
    'For each of the four benchmark conditions, name a characteristic real-world gap and the market structure it produces.',
    'Explain, with the mandi example, why economists keep the benchmark as a measuring rod despite its unrealism.',
  ],
  prerequisites: ['micro-industry-supply'],
  blocks: [
    {
      kind: 'para',
      text: 'Lessons 5.1 to 5.3 assembled the machine: the price taker facing a horizontal demand at the market price, the shutdown and exit rules, the industry supply curve stacking every firm’s choice into a market outcome. The chapter’s market — demand $Q_d = 9000 - 200P$, supply $Q = 200P - 1000$ — clears at ₹25 and 4,000 units. This closing lesson asks the two questions that make the construction worth building: **what does that equilibrium achieve, and how far is the real world from achieving it?**',
    },
    {
      kind: 'para',
      text: 'The first answer is a number, computed twice over: the equilibrium squeezes every rupee of surplus out of the market, and in the long run it delivers the good at the lowest sustainable cost. The second answer is a map: four conditions define the benchmark, each fails somewhere in the real economy, and each failure has a market structure waiting at the end of it. The number and the map together are the chapter’s payoff — the benchmark’s efficiency claim, and the benchmark’s distance.',
    },
    { kind: 'heading', text: 'Allocative Efficiency: What P = 25 = MC Achieves' },
    {
      kind: 'para',
      text: 'Start with the equilibrium reading. Every active firm produces where marginal cost equals the ₹25 price, so the 4,000th unit costs ₹25 to make. Read from the other side, the demand curve is a schedule of marginal willingness to pay: the buyer of the 4,000th unit values it at exactly ₹25. Off that single equality, every buyer who values the good at ₹25 or more buys it, every unit costing ₹25 or less gets made, and no trade that would leave either side worse off takes place.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Allocative efficiency',
      text: 'A market outcome is said to be **allocatively efficient** if every unit whose marginal benefit to some buyer exceeds its marginal cost is produced, and no unit whose marginal cost exceeds its marginal benefit is produced. Thus, $P = MC$ at the margin. The foundation book met this idea as the surplus ledger; here we need only the arithmetic.',
    },
    {
      kind: 'para',
      text: 'For example, read the roster of trades at the chapter’s equilibrium:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'The keenest buyer values the good at ₹45 while the first unit costs ₹5 to make — the trade creates ₹40 of surplus.',
        'The 4,000th buyer values the unit at ₹25 and the 4,000th unit costs ₹25 to make — the trade happens and nothing is left over.',
        'A 4,001st unit would cost just over ₹25 for a buyer who values it at just under ₹25 — it correctly does not happen.',
      ],
    },
    {
      kind: 'equation',
      latex: 'P_d(Q) = P_s(Q): \\quad 45 - \\frac{Q}{200} = 5 + \\frac{Q}{200} \\quad \\Rightarrow \\quad Q = 4000, \\; P = 25',
      note: 'Marginal willingness to pay meets marginal cost only at the competitive quantity.',
    },
    {
      kind: 'formula',
      name: 'Allocative efficiency — the marginal condition',
      latex: 'P = MC',
      note: 'The benchmark in one symbol: the last buyer pays exactly what the last unit cost.',
    },
    {
      kind: 'para',
      text: 'Demand runs from a choke price of ₹45 at zero quantity to ₹20 at 5,000 units; supply starts at ₹5 on the vertical axis. The ledger is therefore a pair of triangles, recomputed below on the chapter’s numbers.',
    },
    {
      kind: 'derivation',
      title: 'The Chapter’s Surplus Ledger',
      statement: 'The total surplus at the chapter’s competitive equilibrium, computed from the two curves.',
      steps: [
        {
          label: 'Choke prices',
          formula: 'Q_d = 0 \\Rightarrow P_{max} = 45; \\qquad Q_s = 0 \\Rightarrow P_{min} = 5',
          explanation: 'The keenest buyer pays up to ₹45 for the first unit; the first unit costs ₹5.',
        },
        {
          label: 'The equilibrium',
          formula: '9000 - 200P = 200P - 1000 \\; \\Rightarrow \\; P^* = 25, \\; Q^* = 4000',
          explanation: 'From Lesson 5.3: industry supply crosses demand at ₹25 and 4,000 units.',
        },
        {
          label: 'Consumer surplus',
          formula: 'CS = \\frac{1}{2} \\times (45 - 25) \\times 4000 = 40{,}000',
          explanation: 'The triangle between the demand curve and the price line.',
        },
        {
          label: 'Producer surplus',
          formula: 'PS = \\frac{1}{2} \\times (25 - 5) \\times 4000 = 40{,}000',
          explanation: 'The triangle between the price line and the supply curve.',
        },
        {
          label: 'Total surplus',
          formula: 'TS = CS + PS = 80{,}000',
          explanation: 'The whole area between the curves up to 4,000 units.',
        },
      ],
      result: 'The competitive equilibrium yields $TS = 40{,}000 + 40{,}000 = 80{,}000$, split evenly only because the two lines are mirror images.',
    },
    {
      kind: 'figure',
      caption: 'The chapter’s market at rest: demand $Q_d = 9000 - 200P$ and supply $Q = 200P - 1000$ cross at $P^* = 25 = MC$, $Q^* = 4000$. The ₹40,000 triangle above the dashed price line is consumer surplus, the triangle below it producer surplus — together they exhaust the ₹80,000 between the curves: the benchmark’s zero mark.',
      svg: '<svg viewBox="0 0 720 470" role="img" aria-label="Competitive equilibrium with consumer surplus and producer surplus triangles of 40,000 each"><polygon points="78,375 78,235 478,235" fill="#e2e8f0"/><polygon points="78,95 78,235 478,235" fill="#e2e8f0"/><line x1="78" y1="60" x2="78" y2="410" stroke="#1e293b" stroke-width="1.6"/><line x1="78" y1="410" x2="698" y2="410" stroke="#1e293b" stroke-width="1.6"/><line x1="78" y1="95" x2="698" y2="312" stroke="#7c3aed" stroke-width="2.2"/><line x1="78" y1="375" x2="698" y2="158" stroke="#2563eb" stroke-width="2.2"/><line x1="78" y1="235" x2="478" y2="235" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><line x1="478" y1="235" x2="478" y2="410" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 4"/><circle cx="478" cy="235" r="4" fill="#1e293b"/><text x="86" y="74" font-size="11" fill="#7c3aed">marginal willingness to pay</text><text x="86" y="88" font-size="13" fill="#7c3aed">Demand</text><text x="86" y="398" font-size="13" fill="#2563eb">Supply = marginal cost</text><text x="200" y="207" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">CS = ₹40,000</text><text x="200" y="312" text-anchor="middle" font-size="14" font-weight="600" fill="#1e293b">PS = ₹40,000</text><text x="690" y="84" text-anchor="end" font-size="13" fill="#334155">Total surplus = ₹80,000</text><text x="88" y="228" font-size="12" fill="#d97706">P* = ₹25 = MC</text><text x="70" y="99" text-anchor="end" font-size="12" fill="#1e293b">45</text><text x="70" y="239" text-anchor="end" font-size="12" fill="#1e293b">25</text><text x="70" y="379" text-anchor="end" font-size="12" fill="#1e293b">5</text><text x="70" y="426" text-anchor="end" font-size="12" fill="#1e293b">0</text><text x="478" y="432" text-anchor="middle" font-size="12" fill="#1e293b">Q* = 4,000</text><text x="388" y="455" text-anchor="middle" font-size="13" fill="#1e293b">Quantity (units)</text><text x="26" y="235" transform="rotate(-90 26 235)" text-anchor="middle" font-size="13" fill="#1e293b">Price (₹ per unit)</text></svg>',
    },
    {
      kind: 'para',
      text: 'The figure above draws the ledger. The exact symmetry of its two triangles is an accident of these lines; the total is not. Between zero and 4,000 units the curves enclose surplus on every unit; beyond 4,000 they cross, so one more unit would cost more than it is worth. The equilibrium quantity is precisely where surplus stops growing — and the next derivation prices the error of stopping early.',
    },
    {
      kind: 'derivation',
      title: 'The Deadweight Loss of Under-Production',
      statement: 'What the market loses when output is held below the competitive quantity — a cap of 3,000 units.',
      steps: [
        {
          label: 'Hold output back',
          formula: 'Q = 3000 < Q^* = 4000',
          explanation: 'A licence cap, a quota, a cartelled supply cut — the cause matters for politics, not geometry.',
        },
        {
          label: 'Prices at the margin',
          formula: 'P_d = 45 - \\frac{3000}{200} = 30; \\qquad P_s = 5 + \\frac{3000}{200} = 20',
          explanation: 'The next unit is worth ₹30 to some buyer and costs ₹20 to make.',
        },
        {
          label: 'The gap',
          formula: 'P_d - P_s = 10 > 0',
          explanation: 'Each forgone unit between 3,000 and 4,000 destroys value equal to the gap, which narrows to zero at equilibrium.',
        },
        {
          label: 'The triangle',
          formula: 'DWL = \\frac{1}{2} \\times (30 - 20) \\times (4000 - 3000) = 5{,}000',
          explanation: 'The gap falls linearly from ₹10 to zero: an average forgone gain of ₹5 on 1,000 units.',
        },
      ],
      result: 'Holding output at $3{,}000$ burns $DWL = 5{,}000$ of the ₹80,000 — a destruction of value, not a transfer.',
    },
    {
      kind: 'example',
      title: 'A licence cap at 3,000 units — who loses what',
      steps: [
        'Suppose a licence cap fixes quantity at 3,000 units, with sellers holding the licences; buyers bid the price up to the demand price $P = 45 - \\frac{3000}{200} = 30$.',
        'Split the consumer side: $CS = \\frac{1}{2} \\times (45 - 30) \\times 3000 = 22{,}500$.',
        'Take the producer side: sellers receive ₹30 while their supply curve rises from ₹5 to ₹20 over these units, so $PS = \\frac{1}{2} \\times \\left[ (30 - 5) + (30 - 20) \\right] \\times 3000 = 52{,}500$ — a trapezium.',
        'Check: $22{,}500 + 52{,}500 = 75{,}000 = 80{,}000 - 5{,}000$, matching the triangle.',
        'Hence consumers lose ₹17,500, licence-holding sellers gain ₹12,500, and ₹5,000 vanishes — destroyed, not transferred.',
      ],
      answer: 'CS = ₹22,500; PS = ₹52,500; TS = ₹75,000; DWL = ₹5,000, destroyed rather than transferred.',
    },
    {
      kind: 'formula',
      name: 'Surplus triangles at a linear cross',
      latex: 'CS = \\frac{1}{2} (P_{max} - P^*) Q^*, \\quad PS = \\frac{1}{2} (P^* - P_{min}) Q^*',
      note: 'Straight-line curves meeting at $(P^*, Q^*)$; the intercepts are the choke prices.',
    },
    {
      kind: 'formula',
      name: 'Deadweight loss of under-production',
      latex: 'DWL = \\frac{1}{2} (P_d - P_s)(Q^* - Q)',
      note: 'The triangle between demand and supply over the forgone units — the price of holding output below equilibrium.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two readings of one equality',
      text: '$P = MC$ says two things at once. Marginal reading: the last unit is worth exactly what it cost, so no mutually profitable trade is missed. Total reading: the ledger stands at its maximum, ₹80,000 here. Welfare economics is the demonstration that these are the same statement.',
    },
    { kind: 'heading', text: 'The Long-Run Rest: Price at Minimum ATC' },
    {
      kind: 'para',
      text: 'The short-run ledger is only half the claim. Lesson 5.2 established that profit invites entry and losses invite exit; run to its end, entry grinds the price down to the minimum of average total cost. At that rest point the consumer buys the good at the cheapest price any firm can sustainably produce it for — not merely cheapest today, but cheapest indefinitely.',
    },
    {
      kind: 'para',
      text: 'The long-run equilibrium also disciplines the industry’s size. Each firm produces at its efficient scale, the bottom of its own ATC. A higher price would over-draw labour and capital into the industry until the excess is competed away; a lower one would idle them until exit stops the bleeding. No resources idle, none over-drawn.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The long-run benchmark',
      text: 'In a perfectly competitive industry in long-run equilibrium, $P = MC = \\min ATC$: every firm earns zero economic profit and produces at its efficient scale — the good is allocated to the right buyers at the lowest sustainable cost.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Zero profit is not penury',
      text: 'Normal profit — the return the owner’s capital and effort could earn in the next-best use — is already a cost inside ATC. Zero economic profit therefore means earning exactly the next-best return; the accountant’s statement would show a positive profit. Exam-style questions test precisely this vocabulary.',
    },
    {
      kind: 'example',
      title: 'The representative firm’s long-run rest',
      steps: [
        'Take a representative firm with total cost $C(q) = q^2 + 100$ — an assumed curve for the illustration.',
        'Split the cost curves: $MC = 2q$ and $ATC = q + \\frac{100}{q}$.',
        'Now find the bottom of the U where $MC = ATC$: $2q = q + \\frac{100}{q}$, so $q^2 = 100$ and $q = 10$.',
        'So the minimum average cost is $10 + 10 = 20$, and entry drives the long-run price to $P = 20$.',
        'Check the firm’s choice at that price: $MC = P$ gives $2q = 20$, so $q = 10$ — the efficient scale.',
        'Hence $TR = 200$, $TC = 100 + 100 = 200$ and profit is exactly zero.',
      ],
      answer: 'P = ₹20 = MC = min ATC; every firm rests at q = 10 with zero economic profit.',
    },
    {
      kind: 'para',
      text: 'Notice what the two readings accomplish together. $P = MC$ allocates the good to the right buyers; $P = \\min ATC$ produces it the right way, at the cheapest sustainable cost, in an industry neither too big nor too small. The first is allocative efficiency, the second **productive efficiency** — and no other market structure in this book claims both.',
    },
    { kind: 'heading', text: 'The Distance: Four Conditions, Honestly Priced' },
    {
      kind: 'para',
      text: 'Perfect competition is a benchmark, not a description. Lesson 5.1 built it on four conditions — a homogeneous product, many small firms, free entry and exit, and full information — and each fails somewhere in the real economy. Each failure has a name, a mechanism and a market structure waiting at its end. The foundation book’s census of market structures catalogued the whole zoo; this lesson needs only the four-fold walk outward.',
    },
    {
      kind: 'table',
      caption: 'The four conditions, their real-world gaps, and the market structure each gap produces.',
      head: ['Benchmark condition', 'The real-world gap', 'Structural consequence'],
      rows: [
        ['Homogeneous product', 'Brands, quality, location differ', 'Monopolistic competition: price above MC'],
        ['Many small price takers', 'Scale economies favour large plants', 'Oligopoly; the extreme is natural monopoly'],
        ['Free entry and exit', 'Licences, patents, sunk capital', 'Price stays above min ATC; rents persist'],
        ['Full information', 'One side of the trade knows more', 'Adverse selection — the lemons problem'],
      ],
    },
    {
      kind: 'para',
      text: 'The table states the walk compactly and the map below draws it arrow by arrow; the paragraphs between slow down at each stop.',
    },
    {
      kind: 'para',
      text: 'First, homogeneity. Most goods are differentiated — by brand, quality, packaging or sheer location — and once buyers can tell one seller’s product from another’s, each seller holds a small loyal clientele and a downward-sloping demand for its own variety: a mini-monopoly that prices above marginal cost. Entry still comes, but as **new varieties** rather than copies. Long-run profit is still ground to zero on average, yet price never falls to MC — the variety on the shelf is bought at the cost of a markup. This is **monopolistic competition**, treated fully in a later chapter.',
    },
    {
      kind: 'para',
      text: 'Second, size. Where the efficient scale of a plant is large relative to the whole market, a handful of firms can supply all demand, and each knows it — so each prices with rivals’ reactions in mind and abandons price-taking. This is **oligopoly**. At the extreme, if one firm can serve the entire market at lower average cost than two could — an electricity network, a rail track, where duplicating the wires helps nobody — the result is a **natural monopoly**: competition would be wasteful, not merely absent.',
    },
    {
      kind: 'para',
      text: 'Third, entry. A licence rationed by auction, a patent, a fleet of aircraft financed before the first ticket sells, a distribution network locked up by incumbents — any of these lets price sit above minimum ATC without calling forth the entry Lesson 5.2 promised. The profit persists, and the licence or patent becomes an asset whose market value is the stream of rents it protects. Entry barriers are why "profit attracts entry" carries an asterisk in the real world.',
    },
    {
      kind: 'para',
      text: 'Fourth, information. Suppose a used-car seller knows whether the car is a peach or a lemon and the buyer cannot tell. The buyer offers a price for average quality; at that price peach owners withdraw; average quality falls; the offer falls with it; and the market can spiral down until only lemons trade, or nothing does. This is **adverse selection** — the selection of who trades is itself the harm. The same logic runs through insurance, where the sick buy the most cover.',
    },
    {
      kind: 'figure',
      caption: 'The benchmark-distance map: each condition has a characteristic gap, and each gap lands the market in a recognisable structure — differentiation in monopolistic competition, scale in oligopoly and natural monopoly, blocked entry in persistent rents, asymmetric information in lemons. The mandi of the next section fails only entry, and only on the buying side.',
      svg: '<svg viewBox="0 0 760 500" role="img" aria-label="Map from the four benchmark conditions of perfect competition through their real-world gaps to the resulting market structures"><defs><marker id="m54a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs><text x="138" y="34" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">The benchmark assumes</text><text x="377" y="34" text-anchor="middle" font-size="12.5" font-weight="600" fill="#dc2626">The real world supplies</text><text x="618" y="34" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">The market becomes</text><rect x="16" y="56" width="244" height="86" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="138" y="94" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">1 · Homogeneous product</text><text x="138" y="116" text-anchor="middle" font-size="11.5" fill="#64748b">every lot interchangeable</text><line x1="270" y1="106" x2="480" y2="106" stroke="#d97706" stroke-width="1.8" marker-end="url(#m54a)"/><text x="377" y="82" text-anchor="middle" font-size="12" fill="#dc2626">Brands, quality and location</text><text x="377" y="98" text-anchor="middle" font-size="12" fill="#dc2626">make sellers distinguishable</text><rect x="492" y="56" width="252" height="86" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><text x="618" y="94" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">Monopolistic competition</text><text x="618" y="116" text-anchor="middle" font-size="11.5" fill="#334155">price above MC, variety on the shelf</text><rect x="16" y="160" width="244" height="86" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="138" y="198" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">2 · Many small firms</text><text x="138" y="220" text-anchor="middle" font-size="11.5" fill="#64748b">no seller moves the price</text><line x1="270" y1="210" x2="480" y2="210" stroke="#d97706" stroke-width="1.8" marker-end="url(#m54a)"/><text x="377" y="186" text-anchor="middle" font-size="12" fill="#dc2626">Scale economies: large plants</text><text x="377" y="202" text-anchor="middle" font-size="12" fill="#dc2626">produce at lower average cost</text><rect x="492" y="160" width="252" height="86" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><text x="618" y="198" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">Oligopoly — at the extreme,</text><text x="618" y="220" text-anchor="middle" font-size="11.5" fill="#334155">natural monopoly</text><rect x="16" y="264" width="244" height="86" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="138" y="302" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">3 · Free entry and exit</text><text x="138" y="324" text-anchor="middle" font-size="11.5" fill="#64748b">profit attracts rivals in</text><line x1="270" y1="314" x2="480" y2="314" stroke="#d97706" stroke-width="1.8" marker-end="url(#m54a)"/><text x="377" y="290" text-anchor="middle" font-size="12" fill="#dc2626">Licences, patents and sunk</text><text x="377" y="306" text-anchor="middle" font-size="12" fill="#dc2626">capital keep rivals out</text><rect x="492" y="264" width="252" height="86" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><text x="618" y="302" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">Price above min ATC;</text><text x="618" y="324" text-anchor="middle" font-size="11.5" fill="#334155">profit and licence rents persist</text><rect x="16" y="368" width="244" height="86" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.6"/><text x="138" y="406" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">4 · Full information</text><text x="138" y="428" text-anchor="middle" font-size="11.5" fill="#64748b">both sides see the same facts</text><line x1="270" y1="418" x2="480" y2="418" stroke="#d97706" stroke-width="1.8" marker-end="url(#m54a)"/><text x="377" y="394" text-anchor="middle" font-size="12" fill="#dc2626">One side of the trade knows</text><text x="377" y="410" text-anchor="middle" font-size="12" fill="#dc2626">more than the other</text><rect x="492" y="368" width="252" height="86" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><text x="618" y="406" text-anchor="middle" font-size="13" font-weight="600" fill="#334155">Adverse selection —</text><text x="618" y="428" text-anchor="middle" font-size="11.5" fill="#334155">the lemons problem</text><text x="380" y="484" text-anchor="middle" font-size="12" fill="#1e293b">A distance, not a scandal — each gap is measured against this benchmark, not excused by it.</text></svg>',
    },
    {
      kind: 'para',
      text: 'The arrows are drawn one to a row for clarity, but real markets miss several conditions at once: an airline seat is sold by a few large firms (row two) behind slots and licences (row three) under fare rules the buyer only partly understands (row four). The distance from the benchmark is a vector with four components, and honest measurement reports all of them.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The lemons paper',
      text: 'George Akerlof’s 1970 paper "The Market for Lemons" showed that a market can collapse entirely when quality is visible to the seller alone — even when both sides would gain from trading good cars. The analysis became a cornerstone of information economics and contributed to his share of the 2001 Nobel Memorial Prize, awarded jointly with Michael Spence and Joseph Stiglitz. The full argument belongs to the shelf’s later chapters.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'What examiners ask of this lesson',
      text: 'Exam-style questions on this unit come in three shapes. Compute: CS, PS and DWL on a linear cross — the two triangles are the whole toolkit. Name the gap: which condition fails and what structure results — the table above is the answer key. Judge: a claim such as "a price ceiling helps consumers at no cost" — test it with the ledger first.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A benchmark is not a promise',
      text: 'The most common essay error is to write as if economists believed real markets perfectly competitive, then attack the model for that belief. The claim is comparative, not descriptive: the benchmark supplies the zero mark, and a real market is reported by its distance — markup over MC, price above min ATC, persistent profits, deadweight triangles. Attack the measurements, not the measuring rod.',
    },
    { kind: 'heading', text: 'Mandis: The Benchmark’s Closest Cousin' },
    {
      kind: 'para',
      text: 'Where does the Indian economy come closest to the benchmark? The agricultural mandi — a regulated market yard under the state’s Agricultural Produce Market Committee (APMC) laws — is the honest answer on the selling side. Hundreds of farmers arrive with lots of a graded, pooled commodity: wheat, paddy, mustard. Produce of the same grade is interchangeable — one quintal of fair-average-quality wheat is like another — and no single farmer can move the quoted price. Rates are discovered by open auction and displayed on the board; the e-NAM platform networks quoted mandi prices online, so the going rate is cheap to learn.',
    },
    {
      kind: 'para',
      text: 'For example, check the four conditions against a wheat mandi:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Homogeneity: pooling and grading by quality lot makes the product a true commodity.',
        'Many small sellers: each farmer is a price taker in the fullest sense of Lesson 5.1.',
        'Full information: the auction price is public, posted, and the same for every buyer present.',
        'Free entry: here the distance begins — a trader or commission agent needs a licence from the market committee, so the buying side is not freely contestable.',
      ],
    },
    {
      kind: 'para',
      text: 'The distance grows from there. Small farmers often must sell at harvest, when the yard is glutted, for want of storage and finance; quality varies within a lot despite grading; and for some crops the state itself enters as a buyer at an announced minimum support price — an administered floor that need not clear the market. The mandi meets the benchmark well on the selling side, imperfectly on the buying side: the distance is measured condition by condition, not with one blunt verdict.',
    },
    { kind: 'heading', text: 'Why Keep the Benchmark?' },
    {
      kind: 'para',
      text: 'If no real market satisfies the four conditions — if even the mandi fails one — why spend four lessons on the model? Because a benchmark earns its keep by being measurable. The efficiency claim gives the yardstick its zero mark: ₹80,000 of surplus where $P = MC$, and a deadweight triangle wherever output falls short. The long-run claim gives a second mark: minimum ATC, the cheapest sustainable cost. A real market is then reported by its distances — the markup over marginal cost, the profit entry fails to compete away, the surplus the triangle says is burning.',
    },
    {
      kind: 'para',
      text: 'That measurement programme is the doorway to the rest of the shelf: the welfare economics of pricing those shortfalls — the deadweight-loss calculus of monopoly, taxes and quotas, and the economics of information — belongs to the later chapters. Keep two numbers and one map: ₹80,000 of surplus at the benchmark, ₹25 = MC at the margin, and four conditions whose failure names the market you are looking at. The chapter ends here; the measuring begins.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The yardstick, not the yard',
      text: 'A surveyor’s plumb line is not a promise that walls stand plumb; it is the instrument that tells you how far off they are. Perfect competition plays exactly that role in the economist’s kit — and a profession that could not measure the lean would have nothing to say about fixing it.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Allocative efficiency', def: 'Every unit worth more than it costs is produced, and no other unit is; equivalently, $P = MC$.' },
        { term: 'Productive efficiency', def: 'Production at the lowest sustainable average cost; in long-run competition, $P = \\min ATC$.' },
        { term: 'Total surplus', def: 'Consumer plus producer surplus: the whole area between demand and supply up to the quantity traded.' },
        { term: 'Deadweight loss', def: 'Surplus destroyed — enjoyed by no one — when output departs from the efficient level.' },
        { term: 'Normal profit', def: 'The opportunity cost of the owner’s capital and effort, a cost inside ATC; zero economic profit just covers it.' },
        { term: 'Monopolistic competition', def: 'Many differentiated varieties, each priced above MC, with entry grinding profit to zero on average.' },
        { term: 'Economies of scale', def: 'Falling average cost as plant size rises; persisting past the whole market, it yields natural monopoly.' },
        { term: 'Natural monopoly', def: 'One firm can serve all demand at lower average cost than two or more could.' },
        { term: 'Entry barrier', def: 'A licence, patent, sunk cost or lock-in that lets price stay above min ATC without attracting entry.' },
        { term: 'Adverse selection', def: 'When quality is known to one side only, the informed side’s choices sort the market adversely and it can unravel.' },
        { term: 'Mandi', def: 'A regulated agricultural market yard (APMC) in India where graded produce is auctioned and prices are quoted publicly; the benchmark’s closest real cousin on the selling side.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'At the chapter’s equilibrium (P = ₹25, Q = 4,000), the 4,000th unit is worth ___ to the marginal buyer and costs ___ to make.',
          options: ['₹25 and ₹25', '₹45 and ₹5', '₹45 and ₹25', '₹25 and ₹5'],
          answer: 0,
          explain: 'At the equilibrium the demand price (marginal willingness to pay) and the supply price (marginal cost) are both ₹25 — the content of P = MC. The pairs with ₹45 or ₹5 are the choke prices: the first unit’s value to the keenest buyer and the first unit’s cost, not the marginal one.',
        },
        {
          q: 'Consumer surplus in this market at equilibrium is',
          options: ['₹40,000', '₹80,000', '₹90,000', '₹20,000'],
          answer: 0,
          explain: 'CS is the triangle between demand and the price line: half of (45 − 25) times 4,000, which is ₹40,000. ₹80,000 is the total surplus; ₹90,000 is the whole demand triangle down to a zero price; ₹20,000 would follow from a ₹10 gap.',
        },
        {
          q: 'In long-run competitive equilibrium, P = min ATC and economic profit is zero. This means',
          options: [
            'the owner earns less than in the next-best use of her capital',
            'the owner earns exactly her next-best return, and accounting profit is positive',
            'the firm is at its shutdown point and should exit',
            'revenue fails to cover variable cost',
          ],
          answer: 1,
          explain: 'Normal profit — the next-best return on the owner’s capital and effort — is already a cost inside ATC, so zero economic profit means it is just covered and the accountant reports a positive profit. The shutdown point is a short-run comparison of price with average variable cost, not this long-run rest.',
        },
        {
          q: 'A market with many sellers whose products are strongly differentiated by brand sits where relative to the benchmark?',
          options: [
            'At the benchmark — many small sellers is the only binding condition',
            'Beyond the benchmark — differentiation beats P = MC',
            'At the monopolistically competitive distance — price above MC, profit zero on average',
            'At the lemons distance — information failure',
          ],
          answer: 2,
          explain: 'Differentiation fails the homogeneity condition: each seller faces a downward-sloping demand for its variety and prices above MC, while entry of new varieties still grinds profit to zero on average. The lemons distance concerns information, not branding.',
        },
        {
          q: 'Why do economists retain the competitive benchmark although few real markets satisfy its conditions?',
          options: [
            'Because most real markets in fact satisfy them',
            'Because it supplies the zero mark against which real shortfalls are measured',
            'Because policy analysis is legally required to assume it',
            'Because it exactly predicts every real market price',
          ],
          answer: 1,
          explain: 'The benchmark is a measuring rod, not a description: its maximised surplus and its minimum-cost price define the zero marks, and real markets are reported by their distance from them. The other options overstate its realism or invent obligations.',
        },
      ],
    },
    {
      kind: 'para',
      text: 'The first set drills the ledger’s arithmetic; the second is exam-style, on the university and UGC NET pattern for this unit.',
    },
    {
      kind: 'exercises',
      title: 'Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'A market has demand $Q_d = 6000 - 100P$ and supply $Q_s = 100P - 1000$. Find the equilibrium, the two choke prices, and CS, PS and TS.',
              solution: [
                'Set the curves against each other: $6000 - 100P = 100P - 1000$.',
                'So, $200P = 7000$, giving $P^* = 35$ and $Q^* = 2500$.',
                'Take the choke prices from the intercepts: demand runs out at $P = 60$; supply starts at $P = 10$.',
                'Now, $CS = \\frac{1}{2} \\times (60 - 35) \\times 2500 = 31{,}250$.',
                'and $PS = \\frac{1}{2} \\times (35 - 10) \\times 2500 = 31{,}250$.',
                'Hence $TS = 62{,}500$ — the whole area between the curves.',
              ],
              answer: 'P* = ₹35, Q* = 2,500; choke prices ₹60 and ₹10; CS = PS = ₹31,250; TS = ₹62,500.',
            },
            {
              q: 'A licensing cap holds the output of that market at $Q = 1500$. Compute the deadweight loss and the total surplus that survives.',
              solution: [
                'Take the marginal prices at the cap: $1500 = 6000 - 100P_d$ gives $P_d = 45$.',
                'and $1500 = 100P_s - 1000$ gives $P_s = 25$.',
                'Check the forgone band: the cap sits 1,000 units below the competitive output.',
                'Now, $DWL = \\frac{1}{2} \\times (45 - 25) \\times 1000 = 10{,}000$.',
                'So, surviving surplus $= 62{,}500 - 10{,}000 = 52{,}500$.',
                'Hence the cap burns ₹10,000 — the triangle between the curves over the 1,000 forgone units.',
              ],
              answer: 'DWL = ₹10,000; surviving total surplus = ₹52,500.',
              figures: [
                {
                  caption: 'The licence cap of Set 1, Exercise 2: output held at 1,500 leaves a ₹20 gap between the ₹45 demand price and the ₹25 supply price over 1,000 forgone units — ₹10,000 destroyed.',
                  svg: '<svg viewBox="0 0 380 250" role="img" aria-label="Deadweight loss triangle from a licence cap holding output at 1,500 units"><polygon points="182,79 275,109 182,139" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4"/><line x1="42" y1="30" x2="42" y2="214" stroke="#1e293b" stroke-width="1.5"/><line x1="42" y1="214" x2="352" y2="214" stroke="#1e293b" stroke-width="1.5"/><line x1="42" y1="34" x2="322" y2="124" stroke="#7c3aed" stroke-width="2"/><line x1="42" y1="184" x2="322" y2="94" stroke="#2563eb" stroke-width="2"/><line x1="42" y1="79" x2="182" y2="79" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="42" y1="139" x2="182" y2="139" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="42" y1="109" x2="275" y2="109" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="275" y1="109" x2="275" y2="214" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="182" y1="64" x2="182" y2="214" stroke="#dc2626" stroke-width="1.5"/><circle cx="275" cy="109" r="3.2" fill="#1e293b"/><text x="221" y="112" text-anchor="middle" font-size="10.5" fill="#dc2626">DWL = ₹10,000</text><text x="36" y="83" text-anchor="end" font-size="10.5" fill="#1e293b">45</text><text x="36" y="113" text-anchor="end" font-size="10.5" fill="#1e293b">35</text><text x="36" y="143" text-anchor="end" font-size="10.5" fill="#1e293b">25</text><text x="182" y="226" text-anchor="middle" font-size="10.5" fill="#1e293b">1,500</text><text x="275" y="226" text-anchor="middle" font-size="10.5" fill="#1e293b">2,500</text><text x="328" y="140" text-anchor="end" font-size="11" fill="#7c3aed">Demand</text><text x="328" y="88" text-anchor="end" font-size="11" fill="#2563eb">Supply</text><text x="240" y="243" text-anchor="middle" font-size="11" fill="#1e293b">Quantity (units)</text><text x="24" y="120" transform="rotate(-90 24 120)" text-anchor="middle" font-size="11" fill="#1e293b">Price (₹)</text></svg>',
                },
              ],
            },
            {
              q: 'A representative firm in a perfectly competitive industry has total cost $C(q) = 2q^2 + 200$. Find the efficient scale, the long-run equilibrium price, and verify that profit is zero there.',
              solution: [
                'Split the cost curves: $MC = 4q$ and $ATC = 2q + \\frac{200}{q}$.',
                'Take the bottom of the U where $MC = ATC$: $4q = 2q + \\frac{200}{q}$.',
                'So, $2q^2 = 200$, giving the efficient scale $q = 10$.',
                'Now, $\\min ATC = 2(10) + \\frac{200}{10} = 40$, so entry drives $P = 40$.',
                'Check at that price: $4q = 40$ gives $q = 10$; $TR = 400$ and $TC = 2(100) + 200 = 400$.',
                'Hence profit is exactly zero and $P = MC = \\min ATC = 40$.',
              ],
              answer: 'Efficient scale q = 10; long-run price ₹40 = min ATC; profit zero at that output.',
              figures: [
                {
                  caption: 'Set 1, Exercise 3: MC crosses ATC at the bottom of the U — the efficient scale q = 10 — and the long-run price line P = ₹40 rests on that minimum, so profit is zero.',
                  svg: '<svg viewBox="0 0 380 250" role="img" aria-label="Marginal cost and average total cost curves with the long-run price line resting on minimum ATC"><line x1="44" y1="28" x2="44" y2="216" stroke="#1e293b" stroke-width="1.5"/><line x1="44" y1="216" x2="352" y2="216" stroke="#1e293b" stroke-width="1.5"/><line x1="44" y1="216" x2="344" y2="36" stroke="#7c3aed" stroke-width="2"/><polyline points="89,52.5 104,85.5 119,103.5 134,114 164,123.7 194,126 224,124.5 269,118.5 314,110 344,103.5" fill="none" stroke="#334155" stroke-width="2"/><line x1="44" y1="126" x2="312" y2="126" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><line x1="194" y1="126" x2="194" y2="216" stroke="#d97706" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="194" cy="126" r="3.5" fill="#1e293b"/><text x="100" y="205" font-size="11" fill="#7c3aed">MC = 4q</text><text x="60" y="56" font-size="11" fill="#334155">ATC</text><text x="250" y="142" text-anchor="middle" font-size="11" fill="#d97706">P = 40 = min ATC</text><text x="38" y="130" text-anchor="end" font-size="10.5" fill="#1e293b">40</text><text x="194" y="230" text-anchor="middle" font-size="10.5" fill="#1e293b">10</text><text x="250" y="243" text-anchor="middle" font-size="11" fill="#1e293b">q (units)</text><text x="24" y="120" transform="rotate(-90 24 120)" text-anchor="middle" font-size="11" fill="#1e293b">Cost (₹)</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Examine the statement: "In long-run competitive equilibrium firms earn no profit, so there is no reason for anyone to remain in the industry." Identify the error and correct it.',
              solution: [
                'Split the two senses of profit: economic and accounting.',
                'Take normal profit as a cost: the owner’s next-best return sits inside ATC.',
                'So, zero economic profit means revenue covers every cost, normal profit included.',
                'Check the owner’s position: she does exactly as well as in the next-best use — no reason to leave, none to enter.',
                'Hence the statement mistakes zero economic profit for an accounting loss; the industry rests, it does not empty.',
              ],
              answer: 'False — zero economic profit includes normal profit; owners earn exactly their next-best return.',
            },
            {
              q: 'Name the condition that fails and the structure that results: (a) branded snacks; (b) the railway track network; (c) used cars whose condition only the seller knows; (d) an industry where the government auctions a fixed number of trading licences.',
              solution: [
                '(a) Branding differentiates the product: homogeneity fails — monopolistic competition, price above MC.',
                '(b) The track is an indivisible network with enormous fixed cost: scale economies at the extreme — natural monopoly.',
                '(c) Quality is visible to the seller alone: information fails — adverse selection, the lemons outcome.',
                '(d) A rationed licence is an entry barrier: price stays above min ATC, and the licence’s auction value is the rent it protects.',
                'Hence each failed condition lands the market in its corresponding structure.',
              ],
              answer: '(a) homogeneity → monopolistic competition; (b) many small firms → natural monopoly; (c) full information → adverse selection; (d) free entry → persistent rents above min ATC.',
            },
            {
              q: 'The chapter’s market clears at $P^* = 25$, $Q^* = 4000$ with total surplus ₹80,000. A commentator writes that a price ceiling of ₹20 would help consumers and cost society nothing. Compute quantity traded, the shortage, CS and PS under efficient rationing, and the deadweight loss — then judge the claim.',
              solution: [
                'Take the ceiling at ₹20: sellers offer $Q = 200(20) - 1000 = 3000$, while buyers demand $9000 - 200(20) = 5000$.',
                'So, 3,000 units trade and the shortage is 2,000.',
                'Assume efficient rationing: the units reach the highest-value buyers, whose marginal willingness at 3,000 units is $P_d = 45 - \\frac{3000}{200} = 30$.',
                'Split the consumer side: value of units bought $= \\frac{1}{2} \\times (45 + 30) \\times 3000 = 112{,}500$; payment $= 60{,}000$; so $CS = 52{,}500$.',
                'Now, $PS = 60{,}000 - \\frac{1}{2} \\times (5 + 20) \\times 3000 = 22{,}500$.',
                'Check: $75{,}000 = 80{,}000 - 5{,}000$, so the deadweight loss is ₹5,000.',
                'Hence consumers gain ₹12,500, producers lose ₹17,500 and society burns ₹5,000 — and under random rationing even consumers would lose.',
              ],
              answer: 'Q = 3,000, shortage 2,000; CS = ₹52,500; PS = ₹22,500; DWL = ₹5,000 — not costless, and it helps consumers only under efficient rationing.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson5: Lesson = {
  id: 'micro-near-empty-restaurants-and-off-season',
  number: '5.5',
  title: 'CASE STUDY: Near-Empty Restaurants and Off-Season',
  concepts: [
    'shutdown rule in application',
    'contribution toward fixed cost',
    'variable-cost test',
    'off-season and seasonality',
    'shutdown versus exit',
    'two-horizon decision',
    'producing at an accounting loss',
    'exam-style shutdown arithmetic',
  ],
  objectives: [
    'Decide, with two lines of arithmetic, whether a loss-making firm should operate in a given month',
    'Compute the contribution toward fixed cost and compare the loss from opening with the loss from shutting',
    'Distinguish the short-run shutdown test from the long-run exit test and apply each to a seasonal business',
    'Recognise the shutdown rule in unfamiliar registers and solve standard exam-style applications',
  ],
  prerequisites: ['micro-shutdown-and-exit'],
  blocks: [
    {
      kind: 'para',
      text: 'It is a Tuesday afternoon in the middle of February. The restaurant on a hill-station promenade has four tables occupied out of twenty, fog down for a week, terrace chairs stacked. Yet the kitchen is lit, the head cook at his station, a waiter polishing glasses nobody will use. Rough arithmetic — count the covers, guess the rent — says the owner is burning money in public, every day of the off-season.',
    },
    {
      kind: 'para',
      text: 'Either the owner is irrational, or the arithmetic that looks like failure answers the wrong question — this lesson argues the second. The shutdown rule of Lesson 5.2 was derived for an abstract price-taking firm. Run on a fog-bound ledger, it explains a family of puzzling sights: near-empty restaurants on weekdays, shops open through a resort town\'s dead months, dawn flights with eleven passengers, matinees in empty halls. None of them is sentimental; each is two lines of arithmetic.',
    },
    { kind: 'heading', text: 'The Puzzle: Open Doors and Red Ink' },
    {
      kind: 'para',
      text: 'The puzzlement comes from a habit: judging the decision by the accounting statement. Total cost exceeds revenue, says the instinct, so close and stop the bleeding. But the decision in front of the manager is not "should this business exist forever?" It is "should these doors be open this month?" — and the statement silently mixes two kinds of cost that behave differently when the shutters stay down.',
    },
    {
      kind: 'para',
      text: 'Lesson 5.2 built the distinction. In the short run some commitments cannot be undone, so fixed cost is paid in both scenarios, opening and shutting alike. Hence the strange-looking rule: judge the month by variable cost alone, $TR$ against $VC$, and leave fixed cost out — not because it does not matter, but because it is identical on both sides.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Shutdown Rule, Recalled',
      text: 'A firm that cannot influence price should operate in a given period if and only if revenue covers variable cost, $TR \\ge VC$, equivalently $P \\ge AVC$. When $TR < VC$, shutting limits the loss to fixed cost. Lesson 5.2 derived it; this case runs it on a real ledger.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Shutdown (short run)', def: 'Producing zero output for a period while fixed obligations continue; rational when revenue fails to cover variable cost.' },
        { term: 'Exit (long run)', def: 'Leaving the industry permanently when expected revenue over the planning horizon fails to cover total cost.' },
        { term: 'Variable cost (VC)', def: 'Costs that change with output and fall to zero when output is zero.' },
        { term: 'Fixed cost (FC)', def: 'Costs committed for the period regardless of output — rent, retainers, licences, loan repayments.' },
        { term: 'Contribution toward fixed cost', def: 'The surplus of revenue over variable cost, $TR - VC$; what opening pays toward the fixed bill.' },
        { term: 'Shutdown rule', def: 'Operate in a period iff $TR \\ge VC$, equivalently $P \\ge AVC$; shut when revenue fails to cover variable cost.' },
        { term: 'Exit test', def: 'The long-run viability check: expected revenue against total cost over the planning horizon.' },
        { term: 'Seasonality', def: 'The regular within-year rhythm of demand that makes monthly ledgers unrepresentative of the year.' },
        { term: 'Off-season', def: 'The low-demand months of a seasonal business, when revenue may cover variable cost but not total cost.' },
        { term: 'Avoidable cost', def: 'A cost eliminated by the action considered: shutting avoids variable cost; only exit avoids fixed cost.' },
      ],
    },
    { kind: 'heading', text: 'The Case: A Hill-Station Restaurant in the Off-Season' },
    {
      kind: 'para',
      text: 'Take a hill-station restaurant whose season runs with the summer traffic. Take the off-season month as an assumed case: revenue ₹3.5 lakh; variable costs — ingredients, casual staff, power and gas — ₹2.8 lakh; fixed costs — rent under a year\'s lease, the cook\'s retainer, licences, the loan\'s EMI — ₹1.5 lakh a month. Every number is a stipulation; the structure is what a small hospitality ledger looks like.',
    },
    {
      kind: 'table',
      caption: 'The off-season monthly ledger, ₹ lakh',
      head: ['Ledger line', '₹ lakh a month', 'Behaviour'],
      rows: [
        ['Revenue', '+3.5', 'thin local trade'],
        ['Ingredients', '−1.6', 'variable'],
        ['Casual staff', '−0.8', 'variable'],
        ['Power and gas', '−0.4', 'variable'],
        ['Variable cost, total', '−2.8', 'avoidable by closing'],
        ['Rent', '−0.6', 'fixed'],
        ['Head cook retainer', '−0.45', 'fixed'],
        ['Licences and insurance', '−0.2', 'fixed'],
        ['Loan EMI', '−0.25', 'fixed'],
        ['Fixed cost, total', '−1.5', 'unavoidable this month'],
        ['Total cost', '−4.3', '2.8 + 1.5'],
        ['Accounting profit', '−0.8', '3.5 − 4.3'],
      ],
    },
    {
      kind: 'para',
      text: 'The accountant\'s verdict is immediate and correct: revenue of ₹3.5 lakh falls short of total cost of ₹4.3 lakh, so the month loses ₹0.8 lakh. The instinctive next step — close for the off-season — is where the error creeps in. Before accepting it, ask which parts of the ₹4.3 lakh disappear if the shutters stay down. Walk the ledger: flour is not ordered, daily-wage staff is not called, the power meter slows — ₹2.8 lakh saved. But the rent falls due under the lease, the retainer is contractual, licences were paid, the bank wants its EMI: ₹1.5 lakh walks on regardless.',
    },
    {
      kind: 'para',
      text: 'That asymmetry is the whole case: closing worsens the loss. The honest comparison is the loss from opening against the loss from shutting — both contain the same ₹1.5 lakh of fixed cost, which cancels.',
    },
    {
      kind: 'example',
      title: 'Should the hill-station restaurant open in the off-season month?',
      steps: [
        'Set up the month: $TR = 3.5$ lakh, $VC = 2.8$ lakh, $FC = 1.5$ lakh, total cost ₹4.3 lakh.',
        'Check the variable-cost test: $TR - VC = 3.5 - 2.8 = 0.7$ lakh toward the unavoidable fixed bill.',
        'Compare the losses: open, $3.5 - 4.3 = -0.8$ lakh; shut, $-1.5$ lakh.',
        'Hence stay open: ₹0.8 lakh lost beats ₹1.5 lakh lost, the ₹0.7 lakh difference being exactly the contribution.',
      ],
      answer: 'Stay open — the month loses ₹0.8 lakh rather than ₹1.5 lakh, because revenue covers variable cost with ₹0.7 lakh to spare.',
    },
    {
      kind: 'para',
      text: 'The figure below puts the month on one canvas. The revenue bar is a stack on purpose: its lower block, ₹2.8 lakh, is exactly the height of the variable-cost bar — the restaurant earns precisely what it takes to run the kitchen — and the orange cap above is the ₹0.7 lakh contribution toward the fixed bill, the dashed link marking the equality. To the right, variable and fixed costs stack into the ₹4.3 lakh total, and the red bracket between the two tops is the ₹0.8 lakh loss.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — The off-season month in ₹ lakh. Revenue ₹3.5 lakh splits into a block matching variable cost ₹2.8 lakh (dashed link) and an orange cap of ₹0.7 lakh toward fixed cost. Total cost ₹4.3 lakh stacks variable on fixed; the red bracket marks the ₹0.8 lakh loss, smaller than the ₹1.5 lakh loss of closing.',
      svg: '<svg viewBox="0 0 660 400" role="img" aria-label="Bar chart of the off-season monthly ledger: revenue 3.5 lakh split into 2.8 variable-cost cover and 0.7 contribution; variable cost 2.8; fixed cost 1.5; total cost 4.3; loss 0.8" width="100%" style="height:auto"><g font-family="sans-serif"><rect x="95" y="14" width="14" height="14" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.4"/><text x="115" y="26" font-size="11" fill="#7c3aed">orange cap on revenue = ₹0.7 lakh contribution toward fixed cost</text><text x="74" y="48" font-size="11" fill="#1e293b">₹ lakh / month</text><line x1="70" y1="44" x2="70" y2="310" stroke="#1e293b" stroke-width="1.4"/><line x1="70" y1="310" x2="630" y2="310" stroke="#1e293b" stroke-width="1.4"/><line x1="70" y1="70" x2="630" y2="70" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="130" x2="630" y2="130" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="190" x2="630" y2="190" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="250" x2="630" y2="250" stroke="#94a3b8" stroke-width="1.2"/><text x="62" y="74" font-size="10.5" fill="#64748b" text-anchor="end">4</text><text x="62" y="134" font-size="10.5" fill="#64748b" text-anchor="end">3</text><text x="62" y="194" font-size="10.5" fill="#64748b" text-anchor="end">2</text><text x="62" y="254" font-size="10.5" fill="#64748b" text-anchor="end">1</text><rect x="95" y="142" width="92" height="168" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/><rect x="95" y="100" width="92" height="42" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="141" y="92" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">3.5</text><text x="141" y="126" font-size="11" font-weight="bold" fill="#7c3aed" text-anchor="middle">0.7</text><text x="141" y="232" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">2.8</text><line x1="187" y1="142" x2="215" y2="142" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><rect x="215" y="142" width="92" height="168" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="261" y="134" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">2.8</text><rect x="335" y="220" width="92" height="90" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="381" y="212" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">1.5</text><rect x="455" y="142" width="92" height="168" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><rect x="455" y="52" width="92" height="90" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="501" y="44" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">4.3</text><text x="501" y="102" font-size="11" font-weight="bold" fill="#d97706" text-anchor="middle">1.5</text><text x="501" y="232" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">2.8</text><line x1="553" y1="52" x2="565" y2="52" stroke="#dc2626" stroke-width="1.6"/><line x1="553" y1="100" x2="565" y2="100" stroke="#dc2626" stroke-width="1.6"/><line x1="559" y1="52" x2="559" y2="100" stroke="#dc2626" stroke-width="1.6"/><text x="571" y="68" font-size="11" fill="#dc2626">loss</text><text x="571" y="84" font-size="11.5" font-weight="bold" fill="#dc2626">₹0.8</text><text x="141" y="332" font-size="11.5" fill="#1e293b" text-anchor="middle">Revenue</text><text x="261" y="332" font-size="11.5" fill="#1e293b" text-anchor="middle">Variable cost</text><text x="381" y="332" font-size="11.5" fill="#1e293b" text-anchor="middle">Fixed cost</text><text x="501" y="332" font-size="11.5" fill="#1e293b" text-anchor="middle">Total cost</text><text x="141" y="348" font-size="10.5" fill="#64748b" text-anchor="middle">3.5 = 2.8 + 0.7</text><text x="261" y="348" font-size="10.5" fill="#64748b" text-anchor="middle">food, staff, power</text><text x="381" y="348" font-size="10.5" fill="#64748b" text-anchor="middle">rent, cook, loan</text><text x="501" y="348" font-size="10.5" fill="#64748b" text-anchor="middle">2.8 + 1.5</text><text x="350" y="372" font-size="11" fill="#059669" text-anchor="middle">one off-season month, ₹ lakh</text></g></svg>',
    },
    {
      kind: 'para',
      text: 'Notice what the picture does not say. It does not say the restaurant is doing well; the loss bracket is right there. It says the loss from opening is ₹0.7 lakh smaller than the loss from shutting, and in a month that pays ₹1.5 lakh either way, that is the entire decision. Had revenue slipped to ₹2.6 lakh, the same arithmetic would say: close the kitchen.',
    },
    {
      kind: 'derivation',
      title: 'Why closing cannot beat covering variable cost',
      statement: 'For a single period with unavoidable fixed cost, opening beats shutting exactly when revenue covers variable cost.',
      steps: [
        { label: 'Write profit when open', formula: '\\pi_{\\text{open}} = TR - VC - FC', explanation: 'Revenue minus both cost classes.' },
        { label: 'Write profit when shut', formula: '\\pi_{\\text{shut}} = -FC', explanation: 'Zero output kills revenue and variable cost, not the fixed bill.' },
        { label: 'Subtract', formula: '\\pi_{\\text{open}} - \\pi_{\\text{shut}} = TR - VC', explanation: 'Fixed cost cancels; it cannot decide the month.' },
        { label: 'Conclude', formula: '\\pi_{\\text{open}} \\ge \\pi_{\\text{shut}} \\iff TR \\ge VC', explanation: 'Opening is weakly better iff revenue covers variable cost.' },
      ],
      result: 'Operate iff $TR \\ge VC$; the surplus $TR - VC$ is the **contribution toward fixed cost** — the whole gain from opening.',
    },
    {
      kind: 'equation',
      latex: '\\pi_{\\text{open}} = 3.5 - 2.8 - 1.5 = -0.8 \\text{ lakh}, \\qquad \\pi_{\\text{shut}} = -1.5 \\text{ lakh}',
      note: '₹ lakh, one off-season month; ₹1.5 lakh of fixed cost sits in both.',
    },
    {
      kind: 'formula',
      name: 'Shutdown rule (short run)',
      latex: '\\text{Operate} \\iff TR \\ge VC \\iff P \\ge AVC',
      note: 'The test for one period with unavoidable fixed cost; equality means indifference.',
    },
    {
      kind: 'formula',
      name: 'Contribution toward fixed cost',
      latex: 'C = TR - VC',
      note: 'What opening adds over shutting; if negative, shut and lose only fixed cost.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Classic Error: Loss Means Close',
      text: 'The ₹0.8 lakh loss is real, but closing for the month does not collect it as a saving: ₹1.5 lakh of fixed cost is payable whether the kitchen is hot or cold. The month\'s only comparison is ₹3.5 lakh against ₹2.8 lakh of variable cost; judging by total cost applies the exit test to a month that cannot avoid fixed cost.',
    },
    { kind: 'heading', text: 'The Honest Long Run: If the Off-Season Were the Whole Year' },
    {
      kind: 'para',
      text: 'A skeptic asks: if every month looked like February, would the restaurant be rational? The honest answer is no — and seeing why is the second half of the case. Over a longer horizon the word "fixed" loses its grip: the lease can be surrendered at renewal, the cook\'s contract can lapse, licences need not be renewed. In the long run every one of these costs becomes avoidable, so the long-run test cannot exempt them — revenue over the horizon must cover total cost. That is the exit test of Lesson 5.2.',
    },
    {
      kind: 'para',
      text: 'Run the counterfactual honestly. If the off-season were the only season, annual revenue would be ₹42 lakh ($12 \\times 3.5$) against annual total cost of ₹51.6 lakh ($12 \\times 4.3$) — a loss of ₹9.6 lakh every year, no season to make it back. The exit test fails, and the restaurant should leave the industry: sell, surrender the lease, redeploy. The shutdown rule was never a licence to stay in business; it is a rule about months, not years.',
    },
    {
      kind: 'para',
      text: 'What saves this restaurant is not the shutdown rule but the calendar: the off-season is only half the year. Take the season, April to June, to earn ₹8 lakh a month against the same costs, as an assumed value. Each season month clears $8 - 4.3 = 3.7$ lakh of profit, and the question that decides the business is whether the strong half carries the weak: the annual ledger.',
    },
    {
      kind: 'example',
      title: 'The annual ledger, computed honestly',
      steps: [
        'Season revenue: six months at ₹8 lakh, $6 \\times 8 = 48$ lakh.',
        'Off-season revenue: six months at ₹3.5 lakh, $6 \\times 3.5 = 21$ lakh.',
        'Annual revenue: $48 + 21 = 69$ lakh.',
        'Annual variable cost: $12 \\times 2.8 = 33.6$ lakh; annual fixed cost: $12 \\times 1.5 = 18$ lakh.',
        'Annual total cost: $33.6 + 18 = 51.6$ lakh.',
        'Exit test: $69 > 51.6$, a surplus of $69 - 51.6 = 17.4$ lakh.',
        'Cross-check by months: six season months at $3.7$ and six off months at $-0.8$ give $22.2 - 4.8 = 17.4$ lakh.',
        'Hence the business passes: the season pays for the whole year, off-season included.',
      ],
      answer: 'Annual revenue ₹69 lakh against annual total cost ₹51.6 lakh — a ₹17.4 lakh surplus, so the restaurant stays in the industry.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the two horizons side by side. The left panel is the monthly shutdown test: revenue of ₹3.5 lakh stands above variable cost of ₹2.8 lakh, the ₹0.7 lakh gap bracketed in orange, the fixed-cost bar apart, paid either way. The right panel is the annual exit test: the year\'s revenue of ₹69 lakh, stacked from the season\'s ₹48 lakh and the off-season\'s ₹21 lakh, crosses the dashed threshold of ₹51.6 lakh with ₹17.4 lakh to spare. The hollow bar beside it is the counterfactual: an off-season-only year would earn ₹42 lakh and fail.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — Two horizons, two tests. Left: the off-season month passes the shutdown test — revenue ₹3.5 lakh covers variable cost ₹2.8 lakh, contributing ₹0.7 lakh, while the ₹1.5 lakh fixed bill is paid either way. Right: annual revenue ₹69 lakh (season ₹48 lakh on off-season ₹21 lakh) crosses the exit threshold ₹51.6 lakh of total cost with ₹17.4 lakh to spare; the hollow off-season-only bar of ₹42 lakh falls short.',
      svg: '<svg viewBox="0 0 680 400" role="img" aria-label="Two panels: monthly shutdown test with revenue 3.5 above variable cost 2.8 and fixed cost 1.5; annual exit test where actual revenue 69 crosses the 51.6 total-cost threshold while an off-season-only 42 falls below" width="100%" style="height:auto"><g font-family="sans-serif"><text x="175" y="30" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">One off-season month: shutdown test</text><text x="44" y="52" font-size="10.5" fill="#1e293b">₹ lakh / month</text><line x1="40" y1="60" x2="40" y2="310" stroke="#1e293b" stroke-width="1.4"/><line x1="40" y1="310" x2="350" y2="310" stroke="#1e293b" stroke-width="1.4"/><line x1="40" y1="86" x2="350" y2="86" stroke="#94a3b8" stroke-width="1.2"/><line x1="40" y1="142" x2="350" y2="142" stroke="#94a3b8" stroke-width="1.2"/><line x1="40" y1="198" x2="350" y2="198" stroke="#94a3b8" stroke-width="1.2"/><line x1="40" y1="254" x2="350" y2="254" stroke="#94a3b8" stroke-width="1.2"/><text x="34" y="90" font-size="10.5" fill="#64748b" text-anchor="end">4</text><text x="34" y="146" font-size="10.5" fill="#64748b" text-anchor="end">3</text><text x="34" y="202" font-size="10.5" fill="#64748b" text-anchor="end">2</text><text x="34" y="258" font-size="10.5" fill="#64748b" text-anchor="end">1</text><rect x="70" y="114" width="64" height="196" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/><text x="102" y="106" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">3.5</text><rect x="175" y="153" width="64" height="157" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="207" y="145" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">2.8</text><rect x="280" y="226" width="64" height="84" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="312" y="218" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">1.5</text><line x1="136" y1="114" x2="148" y2="114" stroke="#7c3aed" stroke-width="1.6"/><line x1="136" y1="153" x2="148" y2="153" stroke="#7c3aed" stroke-width="1.6"/><line x1="142" y1="114" x2="142" y2="153" stroke="#7c3aed" stroke-width="1.6"/><text x="152" y="139" font-size="10.5" font-weight="bold" fill="#7c3aed">+0.7</text><text x="102" y="332" font-size="11" fill="#1e293b" text-anchor="middle">Revenue</text><text x="207" y="332" font-size="11" fill="#1e293b" text-anchor="middle">Variable cost</text><text x="312" y="332" font-size="11" fill="#1e293b" text-anchor="middle">Fixed cost</text><text x="312" y="347" font-size="10.5" fill="#64748b" text-anchor="middle">(paid anyway)</text><text x="195" y="374" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">3.5 &gt; 2.8 → stay open</text><line x1="365" y1="20" x2="365" y2="385" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 4"/><text x="520" y="30" font-size="12.5" font-weight="bold" fill="#1e293b" text-anchor="middle">The whole year: exit test</text><text x="392" y="52" font-size="10.5" fill="#1e293b">₹ lakh / year</text><line x1="388" y1="60" x2="388" y2="310" stroke="#1e293b" stroke-width="1.4"/><line x1="388" y1="310" x2="650" y2="310" stroke="#1e293b" stroke-width="1.4"/><line x1="388" y1="246" x2="650" y2="246" stroke="#94a3b8" stroke-width="1.2"/><line x1="388" y1="182" x2="650" y2="182" stroke="#94a3b8" stroke-width="1.2"/><line x1="388" y1="118" x2="650" y2="118" stroke="#94a3b8" stroke-width="1.2"/><text x="382" y="250" font-size="10.5" fill="#64748b" text-anchor="end">20</text><text x="382" y="186" font-size="10.5" fill="#64748b" text-anchor="end">40</text><text x="382" y="122" font-size="10.5" fill="#64748b" text-anchor="end">60</text><line x1="392" y1="145" x2="648" y2="145" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="7 5"/><text x="648" y="112" font-size="11" fill="#dc2626" text-anchor="end">exit threshold</text><text x="648" y="127" font-size="11" fill="#dc2626" text-anchor="end">total cost ₹51.6 lakh</text><rect x="430" y="89" width="64" height="154" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/><rect x="430" y="243" width="64" height="67" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="462" y="82" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">69</text><text x="462" y="170" font-size="10.5" fill="#1e293b" text-anchor="middle">season 48</text><text x="462" y="281" font-size="10.5" fill="#d97706" text-anchor="middle">21</text><line x1="494" y1="89" x2="506" y2="89" stroke="#1e293b" stroke-width="1.4"/><line x1="494" y1="145" x2="506" y2="145" stroke="#1e293b" stroke-width="1.4"/><line x1="500" y1="89" x2="500" y2="145" stroke="#1e293b" stroke-width="1.4"/><text x="508" y="117" font-size="10.5" font-weight="bold" fill="#1e293b">+17.4</text><rect x="560" y="176" width="64" height="134" fill="#ffffff" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="6 4"/><text x="592" y="168" font-size="12" font-weight="bold" fill="#dc2626" text-anchor="middle">42</text><text x="462" y="332" font-size="11" fill="#1e293b" text-anchor="middle">actual year</text><text x="592" y="332" font-size="11" fill="#1e293b" text-anchor="middle">off-season only</text><text x="462" y="347" font-size="10.5" fill="#64748b" text-anchor="middle">season 48 + off-season 21</text><text x="592" y="347" font-size="10.5" fill="#dc2626" text-anchor="middle">fails: 42 &lt; 51.6</text><text x="520" y="374" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">69 &gt; 51.6 → stays in the industry</text></g></svg>',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two Clocks, Two Questions',
      text: 'The month asks a shutdown question — does revenue cover variable cost? The year asks an exit question — does revenue cover total cost? A firm can pass the first every month yet fail the second, like an off-season-only restaurant; or fail the first in lean months yet pass the second, like a seasonal resort.',
    },
    {
      kind: 'para',
      text: 'The honest conclusion is double-edged: the restaurant is not secretly profitable in the off-season, nor is its owner stubborn. It is a year-long operation whose profitable half pays for its unprofitable half. The month passes the shutdown test, so the doors open; the year passes the exit test, so the business exists. If the season moved away, the surplus would erode — and the exit test, not the shutdown rule, would deliver the verdict.',
    },
    { kind: 'heading', text: 'The Same Logic in Three More Registers' },
    {
      kind: 'para',
      text: 'The hill-station restaurant is not special. Wherever capacity is committed in advance and demand is thin in some period — an hour, a show, a month — the same two lines of arithmetic decide whether to run. Three registers follow, each an exam-style favourite.',
    },
    {
      kind: 'example',
      title: 'Register 1 — the airline\'s dawn route',
      steps: [
        'Take the month: revenue ₹18 lakh against ₹15 lakh of variable cost — fuel, catering, handling, crew allowances; ₹40 lakh of fleet and overhead is committed either way.',
        'Check: $18 - 15 = 3$ lakh, so the month moves from $-40$ if parked to $18 - 15 - 40 = -37$ if flown.',
        'Hence the dawn flight flies: an idle aircraft still costs ₹40 lakh, and flying recovers ₹3 lakh of it.',
      ],
      answer: 'Fly the route — it contributes ₹3 lakh a month toward committed fleet costs that parking cannot avoid.',
    },
    {
      kind: 'example',
      title: 'Register 2 — the matinee in an empty hall',
      steps: [
        'Take the week: revenue ₹2.4 lakh against ₹1.9 lakh of variable cost — film hire, part-time staff, projection power; the lease and salaried staff cost ₹3 lakh either way.',
        'Check: $2.4 - 1.9 = 0.5$ lakh, so the week moves from $-3$ if dark to $2.4 - 1.9 - 3.0 = -2.5$ if run.',
        'Hence the noon show runs: the hall exists anyway, and the show trims the lease bill by ₹0.5 lakh.',
      ],
      answer: 'Run the matinee — ₹0.5 lakh a week toward the fixed hall.',
    },
    {
      kind: 'example',
      title: 'Register 3 — the dairy at sixty per cent of capacity in winter',
      steps: [
        'Take the winter month: revenue ₹42 lakh at sixty per cent of capacity, against ₹36 lakh of variable cost — procurement, packaging, power; plant, cold chain and loan cost ₹12 lakh either way.',
        'Check: $42 - 36 = 6$ lakh, so the month moves from $-12$ if idle to $42 - 36 - 12 = -6$ if run.',
        'Hence the plant processes: idling saves ₹36 lakh but forfeits ₹42 lakh, and the difference halves the fixed bill.',
      ],
      answer: 'Keep processing — the winter month contributes ₹6 lakh toward unavoidable plant costs.',
    },
    {
      kind: 'para',
      text: 'Read across the four cases — the table gathers them — the pattern is striking: the industries share nothing else. Scales run from lakhs to tens of lakhs; the periods and fixed commitments differ wildly. In every row the decision reads the same, because the same split does the work: revenue above variable cost, fixed cost unavoidable in the period. And in every row the verdict would flip if the contribution turned negative. The rule has no loyalty; it has arithmetic.',
    },
    {
      kind: 'table',
      caption: 'Four registers of the same rule (₹ lakh in each period)',
      head: ['Register (period)', 'TR', 'VC', 'Contribution TR − VC', 'Loss if open', 'Loss if shut', 'Decision'],
      rows: [
        ['Hill-station restaurant (month)', '3.5', '2.8', '0.7', '−0.8', '−1.5', 'stay open'],
        ['Airline dawn route (month)', '18', '15', '3', '−37', '−40', 'fly it'],
        ['Cinema matinee (week)', '2.4', '1.9', '0.5', '−2.5', '−3.0', 'run it'],
        ['Winter dairy (month)', '42', '36', '6', '−6', '−12', 'process'],
      ],
    },
    { kind: 'heading', text: 'The General Lesson and the Examination Register' },
    {
      kind: 'para',
      text: 'Step back: **open and losing money is not automatically irrational — the fixed and variable split decides.** If revenue covers variable cost, opening is the cheaper way to lose money in a period whose fixed bill is committed; if not, shutting is. The twin for the long run: whether the business should exist at all is a separate question, decided by revenue against total cost. Two tests, two horizons, no shortcuts.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Short run, asked of the month: does revenue cover variable cost? If yes, open — the contribution trims the fixed bill; if no, shut and lose only fixed cost.',
        'Long run, asked of the year: does expected revenue cover total cost? If yes, stay; if no, exit — in the long run every cost is avoidable.',
        'Never let one test answer the other\'s question: an off-season-only restaurant passes monthly shutdown tests yet fails the annual exit test; a resort may close lean months yet pass the annual test.',
      ],
    },
    {
      kind: 'para',
      text: 'For the examination register, this case is the standard application of the shutdown rule. In university intermediate microeconomics, in UGC NET unit 1 and in competitive papers, it is examined almost exclusively through firms like these — a railway cafeteria, a night bus, a hotel in the rains — with revenue, variable cost and fixed cost given, and the candidate asked whether to produce, shut down or exit.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam Register — the Standard Application',
      text: 'This case is THE standard exam-style application of the shutdown rule. Expect a firm with revenue, variable cost and fixed cost given, and the question "should it produce?" Answer in two lines: compare $TR$ with $VC$ for the month, then the loss from operating against the loss from shutting. Traps: judging by average total cost, treating fixed cost as avoidable for the month, forgetting the exit horizon.',
    },
    {
      kind: 'para',
      text: 'When April comes, the fog lifts, and the restaurant that lost ₹0.8 lakh a month in winter earns ₹3.7 lakh a month in season. Nothing about the winter was a mistake. The open doors of February were not defiance of the loss; they were the cheapest way to wait for April — the shutdown rule and the exit test working exactly as drawn.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The restaurant earns ₹3.5 lakh in an off-season month against variable cost ₹2.8 lakh and fixed cost ₹1.5 lakh. What should it do that month?',
          options: [
            'Close, since the month shows an accounting loss',
            'Stay open, since revenue covers variable cost with ₹0.7 lakh to spare',
            'Close, since price is below average total cost',
            'Stay open, since revenue covers fixed cost',
          ],
          answer: 1,
          explain: 'Opening contributes $3.5 - 2.8 = 0.7$ lakh, so the month loses ₹0.8 lakh open against ₹1.5 lakh shut. Options 1 and 3 judge by total cost, the exit test; option 4 is wrong: ₹3.5 lakh covers neither fixed nor total cost.',
        },
        {
          q: 'At what price is a firm exactly indifferent between operating and shutting down for a period?',
          options: [
            '$P = ATC$',
            '$P = AVC$',
            '$P = AFC$',
            'Any price above zero',
          ],
          answer: 1,
          explain: 'Indifference means $TR = VC$, per unit $P = AVC$; the contribution is zero. $P = ATC$ is the break-even of the exit test; $P = AFC$ has no role; below AVC, shutting is strictly better.',
        },
        {
          q: 'Suppose the off-season lasted all year: revenue ₹3.5 lakh, total cost ₹4.3 lakh every month. What does the annual exit test show?',
          options: [
            'The year passes, because every month passes the shutdown test',
            'The year is decided by fixed cost alone',
            'The year fails: revenue ₹42 lakh is short of total cost ₹51.6 lakh, so the firm should exit',
            'The shutdown rule guarantees survival',
          ],
          answer: 2,
          explain: 'Annual revenue $12 \\times 3.5 = 42$ lakh against total cost $12 \\times 4.3 = 51.6$ lakh — a ₹9.6 lakh yearly loss — so exit. Option 1 confuses the tests; option 2 is backwards, the long run can avoid fixed cost; option 4 mistakes a rule for a verdict.',
        },
        {
          q: 'A dawn route earns ₹18 lakh a month against ₹15 lakh of variable cost; ₹40 lakh of fleet and overhead is committed either way. Flying changes the airline\'s month from:',
          options: [
            'a loss of ₹40 lakh to a loss of ₹37 lakh',
            'a loss of ₹37 lakh to a loss of ₹40 lakh',
            'a profit of ₹3 lakh to a loss of ₹37 lakh',
            'no change, since fixed cost dominates',
          ],
          answer: 0,
          explain: 'Grounded, the airline loses the full ₹40 lakh; flown, $18 - 15 - 40 = -37$ lakh. Option 2 reverses the gain; option 3 credits parking with revenue it never earns; option 4 ignores the ₹3 lakh contribution.',
        },
        {
          q: 'Which statement is correct for a price-taking firm in the short run?',
          options: [
            'It should never produce while reporting an accounting loss',
            'It may rationally produce at a loss whenever revenue covers variable cost and fixed cost is unavoidable',
            'The shutdown and exit decisions apply the same test',
            'Fixed cost can always be ignored',
          ],
          answer: 1,
          explain: 'That is the shutdown rule: the contribution $TR - VC$ trims the unavoidable bill. Option 1 is the error this case demolishes; options 3 and 4 fail because the exit test restores fixed cost.',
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
              q: 'A city gym\'s 6-to-8 a.m. slot brings ₹22,000 a month in fees; the extra trainers, power and laundry cost ₹18,000 a month. Rent, retainers and EMIs of ₹1.4 lakh are committed either way. Should the gym keep the early opening?',
              solution: [
                'Split: the slot adds ₹22,000 of revenue, ₹18,000 of variable cost; the ₹1.4 lakh is committed either way.',
                'Check: $22{,}000 - 18{,}000 = 4{,}000 > 0$, so the slot pays ₹4,000 toward the fixed bill.',
                'Compare: dropping it saves ₹18,000 but forfeits ₹22,000, leaving the gym ₹4,000 worse.',
                'Hence keep the 6 a.m. opening.',
              ],
              answer: 'Keep the early slot — it contributes ₹4,000 a month toward fixed costs.',
            },
            {
              q: 'A beach café\'s monsoon month: revenue ₹1.9 lakh, variable costs ₹2.1 lakh, fixed costs ₹1.2 lakh. Should it stay open through the monsoon?',
              solution: [
                'Check the test: $1.9 < 2.1$, so the contribution is $1.9 - 2.1 = -0.2$ lakh.',
                'Compare: open, $1.9 - 2.1 - 1.2 = -1.4$ lakh; shut, $-1.2$ lakh.',
                'So shutting is ₹0.2 lakh cheaper for the month.',
                'Hence shut for the monsoon and reopen with the tourists.',
              ],
              answer: 'Shut for the monsoon — lose ₹1.2 lakh of fixed cost, not ₹1.4 lakh.',
            },
            {
              q: 'A ski resort\'s four-month winter earns ₹20 lakh a month against variable cost ₹9 lakh; its eight lean months would earn ₹2 lakh against variable cost ₹2.4 lakh. Fixed costs are ₹3 lakh a month all year. (a) Should it open in the lean months? (b) Does the year pass the exit test?',
              solution: [
                'Lean check: $2 < 2.4$, contribution $2 - 2.4 = -0.4$ lakh — see the figure below — so shut those months.',
                'Annual revenue: only winter operates, $4 \\times 20 = 80$ lakh.',
                'Annual cost: variable $4 \\times 9 = 36$, fixed $12 \\times 3 = 36$, total ₹72 lakh.',
                'Compare: $80 > 72$, a surplus of ₹8 lakh.',
                'Hence close the lean months but stay in the industry.',
              ],
              answer: 'Shut for the lean months; the year passes the exit test with an ₹8 lakh surplus.',
              figures: [
                {
                  caption: 'Lean-month check: revenue ₹2 lakh falls ₹0.4 lakh short of variable cost ₹2.4 lakh, so those months close.',
                  svg: '<svg viewBox="0 0 480 306" role="img" aria-label="Lean-month shutdown test for the ski resort: revenue 2.0 lakh falls short of variable cost 2.4 lakh by 0.4 lakh" width="100%" style="height:auto"><g font-family="sans-serif"><text x="120" y="58" font-size="10.5" fill="#1e293b">₹ lakh / month</text><line x1="115" y1="40" x2="115" y2="250" stroke="#1e293b" stroke-width="1.4"/><line x1="115" y1="250" x2="440" y2="250" stroke="#1e293b" stroke-width="1.4"/><line x1="115" y1="40" x2="440" y2="40" stroke="#94a3b8" stroke-width="1.2"/><line x1="115" y1="110" x2="440" y2="110" stroke="#94a3b8" stroke-width="1.2"/><line x1="115" y1="180" x2="440" y2="180" stroke="#94a3b8" stroke-width="1.2"/><text x="108" y="44" font-size="10.5" fill="#64748b" text-anchor="end">3</text><text x="108" y="114" font-size="10.5" fill="#64748b" text-anchor="end">2</text><text x="108" y="184" font-size="10.5" fill="#64748b" text-anchor="end">1</text><rect x="130" y="110" width="70" height="140" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.5"/><text x="165" y="102" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">2.0</text><rect x="280" y="82" width="70" height="168" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/><text x="315" y="74" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">2.4</text><line x1="352" y1="82" x2="364" y2="82" stroke="#dc2626" stroke-width="1.6"/><line x1="352" y1="110" x2="364" y2="110" stroke="#dc2626" stroke-width="1.6"/><line x1="358" y1="82" x2="358" y2="110" stroke="#dc2626" stroke-width="1.6"/><text x="370" y="101" font-size="10.5" font-weight="bold" fill="#dc2626">short by ₹0.4</text><text x="165" y="272" font-size="11" fill="#1e293b" text-anchor="middle">Revenue</text><text x="315" y="272" font-size="11" fill="#1e293b" text-anchor="middle">Variable cost</text><text x="278" y="294" font-size="11.5" font-weight="bold" fill="#1e293b" text-anchor="middle">2.0 &lt; 2.4 → shut for the lean months</text></g></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A firm sells 8,000 units a month at ₹120 a unit; variable cost ₹6.4 lakh, fixed cost ₹4 lakh. (a) Does it pass the shutdown test? (b) At what price would it be exactly indifferent?',
              solution: [
                'Take revenue: $8{,}000 \\times 120 = 9.6$ lakh a month.',
                'Check: $9.6 > 6.4$, contribution $3.2$ lakh, so operate — even though the month loses $-0.8$ lakh.',
                'Indifference means $TR = VC$, that is $P = AVC$.',
                'Compute: $AVC = 6{,}40{,}000 / 8{,}000 = 80$ rupees per unit.',
                'Hence operate at ₹120; the shutdown price is ₹80.',
              ],
              answer: 'Operates, contributing ₹3.2 lakh despite a ₹0.8 lakh loss; shutdown price ₹80.',
            },
            {
              q: 'A night bus route earns ₹6.2 lakh a month against ₹5.9 lakh of crew, fuel and tolls; its allocated lease and EMI share is ₹7 lakh a month, committed for the year. (a) Should it run this month? (b) At the annual review, when leases end, what comparison decides the route\'s fate?',
              solution: [
                'Run the month: $6.2 > 5.9$, contribution $0.3$ lakh, so running loses $6.2 - 5.9 - 7 = -6.7$ lakh against ₹7 lakh grounded.',
                'So run this month — grounding saves nothing now.',
                'Review: the lease can end, so all cost is avoidable; compare annual revenue with annual total cost.',
                'Compute: revenue $12 \\times 6.2 = 74.4$ lakh; total cost $12 \\times 12.9 = 154.8$ lakh.',
                'Compare: $74.4 < 154.8$, short by ₹80.4 lakh a year.',
                'Hence run tonight, wind up at the review.',
              ],
              answer: 'Run this month (₹6.7 lakh lost beats ₹7 lakh); exit at the review: annual revenue ₹74.4 lakh, total cost ₹154.8 lakh.',
            },
            {
              q: 'Exam-style assertion-reason. Assertion (A): a firm may keep producing through a loss-making period. Reason (R): its revenue, short of total cost, still covers variable cost and contributes toward fixed cost. Choose: (i) both true, R explains A; (ii) both true, R not the reason; (iii) A true, R false; (iv) A false, R true.',
              solution: [
                'Check A: true — the restaurant loses ₹0.8 lakh a month yet opens, since $3.5 > 2.8$.',
                'Check R: true — that is the shutdown rule itself.',
                'Check the link: R is the mechanism behind A.',
                'Hence both are true and R explains A.',
              ],
              answer: 'Both A and R are true, and R is the correct explanation of A.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter5: Chapter = {
  number: 5,
  slug: 'perfect-competition',
  title: 'Perfect Competition',
  summary:
    'The market’s benchmark solved: the price-taking firm’s P = MC condition; the short-run shutdown and long-run entry-exit arithmetic; the industry supply curve assembled; and the benchmark’s efficiency honesty with its real-world distance told.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
}
