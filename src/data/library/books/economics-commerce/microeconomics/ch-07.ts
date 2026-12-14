import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 7: Oligopoly and Game Theory
 *
 * LESSONS WRITTEN: 7.1 The Kinked Honesty, 7.2 Cournot and Bertrand, 7.3 The Stackelberg Leader, 7.4 Nash Introduced, 7.5 CASE STUDY: The Prisoners’ Dilemma Tournament, 7.6 17-3b Controversies over Antitrust Policy
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-the-kinked-honesty',
  number: '7.1',
  title: 'The Kinked Honesty',
  concepts: [
    'Oligopoly and interdependence',
    'Kinked demand curve',
    'Asymmetric rival reactions',
    'Discontinuous marginal revenue',
    'The MR gap',
    'Price rigidity',
    'Sweezy model',
    'Limits of the kinked-demand model',
  ],
  objectives: [
    'Define an oligopoly and explain why interdependence, not mere fewness, is its defining feature.',
    'Build the kinked demand curve from the asymmetric-reaction conjecture and locate the kink point.',
    'Derive the two marginal-revenue branches of a kinked demand and compute the MR gap.',
    'Show why a marginal-cost shift inside the gap leaves price and quantity unchanged.',
    'State the classic criticism of the model and explain why Nash equilibrium is the needed repair.',
  ],
  prerequisites: ['micro-the-mark-up-arithmetic'],
  blocks: [
    {
      kind: 'para',
      text: 'Perfect competition and monopoly, the two poles already studied, make a seller\'s life simple in opposite ways. The competitive firm is a price taker: with rivals too many to see, it accepts the market price as a fact. The monopolist has no rivals at all: it faces the whole market demand curve and picks the best point on it. Most real markets sit between the poles — three petrol pumps on one highway stretch, a few plants making a state\'s cement — where each seller is large enough to matter and few enough to be watched. This chapter studies that middle world, oligopoly, starting from its most famous early result: when sellers watch each other, prices turn strangely stubborn.',
    },
    {
      kind: 'heading',
      text: 'Between Many and One: What Makes an Oligopoly',
    },
    {
      kind: 'para',
      text: 'A market is said to be an **oligopoly** if a small number of sellers, each large enough that its own price and output choices change the profits of all the others, sells to many buyers behind entry barriers strong enough to keep newcomers out. Thus, with $n$ sellers, firm $i$\'s profit is $\\pi_i(p_i, p_{-i})$ — its own price and every rival\'s together, the subscript $-i$ meaning everyone except $i$. Fewness alone is not enough: no seller here can choose sensibly while ignoring the others\' replies.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Oligopoly',
      text: 'A market is an oligopoly when a few sellers, each large enough to affect the others\' profits, sell to many buyers behind meaningful entry barriers, so every seller\'s best move depends on what its rivals do. The two-seller case is a duopoly.',
    },
    {
      kind: 'para',
      text: 'For example, each of the following is an oligopoly for the same reason — the sellers cannot help seeing one another:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Two petrol pumps a kilometre apart on a highway: each reads the other\'s board every morning and matches a cut within hours.',
        'Three cement plants serving one landlocked state: freight costs shield each plant, but every price list is public knowledge.',
        'A few telecom carriers in one country: every tariff change is answered by rivals within days.',
      ],
    },
    {
      kind: 'para',
      text: 'Side by side, the three structures differ exactly here. The price taker ignores rivals not out of modesty but because no single one of them can move the price. The monopolist optimises against a demand curve that no rival shifts. The oligopolist is stuck between: rivals exist, are few, and are alert. Before it sets a price it must forecast their replies — and they are all making the same forecast about each other. This mutual forecasting is **interdependence**, the defining feature of oligopoly.',
    },
    {
      kind: 'para',
      text: 'The products may be identical or close substitutes: cement sellers run a homogeneous oligopoly, where price is the only weapon, while airlines on one route run a differentiated oligopoly, where service matters too. The strategic core is the same — each seller\'s payoff depends on choices it does not control. The first model built on this core targeted one stubborn fact: established oligopoly prices change rarely. That fact is price rigidity, and the model is the kinked demand curve.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Where the Kink Came From',
      text: 'In 1939, within months of each other, R. L. Hall and C. J. Hitch reported Oxford interviews showing firms that priced by cost-plus rules and hesitated to change them, while Paul Sweezy drew the kinked demand curve to rationalise that hesitation. George Stigler\'s 1947 critique — taken up at the end of this lesson — asked where the going price comes from.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Oligopoly',
          def: 'A market with a few mutually visible sellers, each large enough that its moves affect rivals\' profits, sheltered by entry barriers.',
        },
        {
          term: 'Interdependence',
          def: 'The defining feature of oligopoly: each seller\'s best action depends on the actions its rivals choose.',
        },
        {
          term: 'Duopoly',
          def: 'The two-seller oligopoly; the smallest market in which interdependence appears.',
        },
        {
          term: 'Price rigidity',
          def: 'The observed stickiness of oligopoly prices: the going price survives moderate cost and demand changes.',
        },
        {
          term: 'Barrier to entry',
          def: 'Anything — scale economies, licences, sunk costs, brand loyalty — that keeps new sellers out and preserves the fewness.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Kink: A Demand Curve Built From Two Beliefs',
    },
    {
      kind: 'para',
      text: 'Begin from the observation: with a few established sellers, one price usually prevails — the **going price** $P_0$ — and it moves rarely. Sweezy\'s model asks what demand curve one firm believes it faces around $P_0$, on a single asymmetric assumption about rivals. If our firm raises its price above $P_0$, rivals do not follow: they leave their boards where they are and welcome the customers who walk over. If our firm cuts its price, rivals match at once: none will watch its share walk away, and everyone fears the price war an unmatched cut would start. Raises are ignored; cuts are punished.',
    },
    {
      kind: 'para',
      text: 'For example, run the two experiments a firm could perform at the going point:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Raise the price a little above $P_0$. Rivals hold theirs, so buyers switch: quantity falls sharply for a small rise. Above $P_0$ the firm\'s demand is flat — elastic.',
        'Cut the price a little below $P_0$. Rivals match within days, so almost nobody switches: quantity barely rises. Below $P_0$ the firm\'s demand is steep — inelastic.',
        'Put the branches together: they meet at the going point $(Q_0, P_0)$ with different slopes — a kink in the firm\'s perceived demand curve.',
      ],
    },
    {
      kind: 'para',
      text: 'Two cautions keep the construction honest. The kinked curve is not the market demand curve — it is one firm\'s perceived demand under a conjecture. And the conjecture is an assumption, not a fact: the more fiercely cuts are expected to be matched, the sharper the bend at $P_0$. Everything else here follows from this one bent line.',
    },
    {
      kind: 'table',
      caption: 'The asymmetric conjecture behind the kink',
      head: ['Move by the firm', 'Rivals\' reply', 'Effect on market share', 'Branch of perceived demand'],
      rows: [
        ['Raise above the going price', 'Do not follow', 'The firm loses share', 'Flat and elastic'],
        ['Cut below the going price', 'Match at once', 'Nobody gains share', 'Steep and inelastic'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Kink Is a Belief, Not a Technology',
      text: 'Nothing about costs or engineering bends the demand curve — only expected rival behaviour does. If rivals actually follow a rise or shrug at a cut, the firm\'s true demand has no kink and the rigidity result evaporates. The model studies pricing under a belief; hold that fragility in mind for the critique at the end.',
    },
    {
      kind: 'heading',
      text: 'Two Honest Lines and the Kink They Share',
    },
    {
      kind: 'para',
      text: 'To derive anything the branches must be concrete — and honest: they must pass through one common point, or there is no kink, only two unrelated lines. Take the upper branch (a rise, rivals ignoring) as $P = 75 - Q$ and the lower branch (a cut, rivals matching) as $P = 105 - 3Q$, with price in rupees per unit and quantity in thousand units per month. The upper branch is flatter — slope $-1$ against $-3$ — exactly the elasticity contrast the conjecture demands. First task: verify the kink.',
    },
    {
      kind: 'equation',
      latex: '75 - Q = 105 - 3Q \\Rightarrow 2Q = 30 \\Rightarrow Q_0 = 15, \\quad P_0 = 75 - 15 = 60',
      note: 'Both branches deliver the same point: the kink is (Q₀, P₀) = (15, 60) — one point, two slopes.',
    },
    {
      kind: 'para',
      text: 'Read the kink as a manager would: at the going price of ₹60 the firm sells 15 thousand units a month — the flat branch above it, the steep one below. Before using the curve, check the elasticity contrast — the whole model hangs on it.',
    },
    {
      kind: 'example',
      title: 'Verify the kink and read both elasticities at it.',
      steps: [
        'Setup: the perceived demand is $P = 75 - Q$ above the kink and $P = 105 - 3Q$ below it, and the kink must satisfy both branches.',
        'Equate: $75 - Q = 105 - 3Q$ gives $2Q = 30$, so $Q_0 = 15$.',
        'Substitute: $P_0 = 75 - 15 = 60$; the lower branch agrees, since $105 - 3(15) = 60$.',
        'Upper elasticity at the kink: $\\epsilon_1 = (1/1) \\times (60/15) = 4$, elastic.',
        'Lower elasticity: $\\epsilon_2 = (1/3) \\times (60/15) = 4/3 \\approx 1.33$, barely elastic.',
        'Hence the kink sits at $(15, 60)$, where perceived elasticity collapses from 4 to about 1.33.',
      ],
      answer: 'Kink at (15, 60); elasticity falls from 4 above the going price to 4/3 below it.',
    },
    {
      kind: 'para',
      text: 'Profit-maximising logic needs marginal revenue, and here the kink earns its keep. Each branch of demand generates its own MR line — same intercept, twice the slope — as the mark-up arithmetic lesson established. At the kink the two MR branches are asked to meet. They refuse, and the refusal is the model.',
    },
    {
      kind: 'derivation',
      title: 'The Discontinuous Marginal Revenue of a Kinked Demand',
      statement: 'For the perceived demand made of $P = 75 - Q$ above the kink and $P = 105 - 3Q$ below it, derive the MR curve and show that it jumps down at $Q_0 = 15$.',
      steps: [
        {
          label: 'Revenue on the upper branch',
          formula: 'TR_1 = 75Q - Q^2',
          explanation: 'For $Q \\le 15$ the price comes from the flat segment.',
        },
        {
          label: 'Differentiate',
          formula: 'MR_1 = 75 - 2Q',
          explanation: 'An MR line with twice the slope; valid up to the kink.',
        },
        {
          label: 'Revenue on the lower branch',
          formula: 'TR_2 = 105Q - 3Q^2',
          explanation: 'For $Q \\ge 15$ the price comes from the steep segment.',
        },
        {
          label: 'Differentiate again',
          formula: 'MR_2 = 105 - 6Q',
          explanation: 'Twice the slope once more; valid from the kink onward.',
        },
        {
          label: 'Evaluate both at the kink',
          formula: 'MR_1(15) = 45, \\quad MR_2(15) = 15',
          explanation: 'The upper branch lands at 45, the lower at 15 — they do not meet.',
        },
        {
          label: 'Cross-check with the elasticity rule',
          formula: 'MR = P(1 - 1/\\epsilon)',
          explanation: 'The mark-up lesson\'s rule gives $60(1 - 1/4) = 45$ and $60(1 - 3/4) = 15$.',
        },
      ],
      result:
        'The MR curve follows $MR_1 = 75 - 2Q$ up to $Q = 15$, then falls vertically from $45$ to $15$ — a gap of $30$ — and continues as $MR_2 = 105 - 6Q$. Any MC between $15$ and $45$ makes the kink the profit maximum.',
    },
    {
      kind: 'equation',
      latex: 'MR_2(Q_0) \\le MC \\le MR_1(Q_0)',
      note: 'Profit sits at the kink whenever MC passes through the vertical gap; MR need not equal MC anywhere.',
    },
    {
      kind: 'formula',
      name: 'Marginal revenue of a linear demand branch',
      latex: 'P = a - bQ \\Rightarrow MR = a - 2bQ',
      note: 'Each straight branch of a kinked demand generates its own MR line: same intercept, twice the slope.',
    },
    {
      kind: 'para',
      text: 'Now read Figure 1 below: the cost line $MC = 20$ strikes the vertical gap. Left of the kink, $MR_1$ runs from 75 down to 45, always above 20, so every unit on the way adds profit; right of it, $MR_2$ starts at 15, below 20, so every unit past the kink loses money. The optimum is exactly at the kink — quantity 15, price ₹60 — even though MC never equals MR: at a kink, the marginal equality becomes an inequality.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 1 — The kinked demand and its broken marginal revenue. The flat branch P = 75 − Q and the steep branch P = 105 − 3Q meet at the kink (15, 60); each throws off its own MR line, and between MR = 45 and MR = 15 the MR curve is a vertical gap. MC = 20 passes through it, so the optimum is the kink itself: price 60, quantity 15.',
      svg: '<svg viewBox="0 0 640 480" width="100%" style="height:auto" role="img" aria-label="Kinked demand curve with two branches meeting at the kink, a discontinuous marginal revenue with a vertical gap, and a marginal cost line crossing inside the gap"><rect x="0" y="0" width="640" height="480" fill="#ffffff"/><line x1="80" y1="420" x2="596" y2="420" stroke="#1e293b" stroke-width="2"/><polygon points="604,420 592,415 592,425" fill="#1e293b"/><line x1="80" y1="420" x2="80" y2="34" stroke="#1e293b" stroke-width="2"/><polygon points="80,26 75,38 85,38" fill="#1e293b"/><text x="10" y="20" font-family="sans-serif" font-size="12" fill="#1e293b">Price P (₹ per unit)</text><text x="340" y="462" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">Quantity Q (thousand units per month)</text><line x1="80" y1="225" x2="275" y2="225" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="275" y1="225" x2="275" y2="273.75" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="275" y1="371.25" x2="275" y2="420" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="76" y1="176.25" x2="80" y2="176.25" stroke="#1e293b" stroke-width="1.5"/><line x1="76" y1="225" x2="80" y2="225" stroke="#1e293b" stroke-width="1.5"/><line x1="76" y1="273.75" x2="80" y2="273.75" stroke="#1e293b" stroke-width="1.5"/><line x1="76" y1="371.25" x2="80" y2="371.25" stroke="#1e293b" stroke-width="1.5"/><line x1="275" y1="420" x2="275" y2="426" stroke="#1e293b" stroke-width="1.5"/><text x="72" y="180.5" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">75</text><text x="72" y="229" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">P₀ = 60</text><text x="72" y="277.75" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">45</text><text x="72" y="375" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">15</text><text x="275" y="440" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Q₀ = 15</text><line x1="80" y1="176.25" x2="275" y2="225" stroke="#2563eb" stroke-width="3"/><line x1="275" y1="225" x2="535" y2="420" stroke="#2563eb" stroke-width="3"/><line x1="80" y1="176.25" x2="275" y2="273.75" stroke="#334155" stroke-width="2.5"/><line x1="275" y1="371.25" x2="307.5" y2="420" stroke="#334155" stroke-width="2.5"/><line x1="275" y1="273.75" x2="275" y2="371.25" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/><line x1="80" y1="355" x2="560" y2="355" stroke="#dc2626" stroke-width="2.5"/><text x="566" y="347" font-family="sans-serif" font-size="11" fill="#dc2626">MC = 20</text><line x1="258" y1="273.75" x2="258" y2="371.25" stroke="#7c3aed" stroke-width="1.5"/><line x1="253" y1="273.75" x2="263" y2="273.75" stroke="#7c3aed" stroke-width="1.5"/><line x1="253" y1="371.25" x2="263" y2="371.25" stroke="#7c3aed" stroke-width="1.5"/><text x="250" y="326" font-family="sans-serif" font-size="11" fill="#7c3aed" text-anchor="end">MR gap: 45 → 15</text><circle cx="275" cy="225" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><circle cx="275" cy="355" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><text x="287" y="214" font-family="sans-serif" font-size="11" fill="#1e293b">kink (Q₀, P₀)</text><rect x="352" y="34" width="248" height="116" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><line x1="364" y1="54" x2="388" y2="54" stroke="#2563eb" stroke-width="3"/><text x="396" y="58" font-family="sans-serif" font-size="11" fill="#1e293b">D₁ above kink: P = 75 − Q</text><line x1="364" y1="71" x2="388" y2="71" stroke="#2563eb" stroke-width="3"/><text x="396" y="75" font-family="sans-serif" font-size="11" fill="#1e293b">D₂ below kink: P = 105 − 3Q</text><line x1="364" y1="88" x2="388" y2="88" stroke="#334155" stroke-width="2.5"/><text x="396" y="92" font-family="sans-serif" font-size="11" fill="#1e293b">MR₁ = 75 − 2Q</text><line x1="364" y1="105" x2="388" y2="105" stroke="#334155" stroke-width="2.5"/><text x="396" y="109" font-family="sans-serif" font-size="11" fill="#1e293b">MR₂ = 105 − 6Q</text><line x1="364" y1="122" x2="388" y2="122" stroke="#dc2626" stroke-width="2.5"/><text x="396" y="126" font-family="sans-serif" font-size="11" fill="#1e293b">MC = 20 (constant)</text><line x1="364" y1="139" x2="388" y2="139" stroke="#7c3aed" stroke-width="4"/><text x="396" y="143" font-family="sans-serif" font-size="11" fill="#1e293b">MR gap at the kink</text></svg>',
    },
    {
      kind: 'heading',
      text: 'Rigidity: Costs Move, the Price Does Not',
    },
    {
      kind: 'para',
      text: 'Here is the model\'s famous payoff. Let a materials shortage push marginal cost from 20 to 40 — a doubling. The gap runs from 15 to 45, and 40 still lies inside it: $15 \\le 40 \\le 45$, so expanding to the kink still pays and passing it still loses. Quantity stays 15; the price stays 60. The whole cost shock is absorbed by the firm\'s margin, not passed to buyers. Figure 2 below shows both cost lines striking the same gap, the price refusing to move.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 2 — Cost shocks inside the gap change nothing. Marginal cost rises from MC₁ = 20 to MC₂ = 40; both cut the vertical gap at Q₀ = 15, so the optimum stays pinned at the kink and the price stays at P₀ = 60. Only a cost move outside the gap — above 45 or below 15 — moves the price.',
      svg: '<svg viewBox="0 0 640 480" width="100%" style="height:auto" role="img" aria-label="Marginal cost rising from 20 to 40 inside the MR gap leaves the oligopoly price unchanged at the kink"><rect x="0" y="0" width="640" height="480" fill="#ffffff"/><line x1="80" y1="420" x2="596" y2="420" stroke="#1e293b" stroke-width="2"/><polygon points="604,420 592,415 592,425" fill="#1e293b"/><line x1="80" y1="420" x2="80" y2="34" stroke="#1e293b" stroke-width="2"/><polygon points="80,26 75,38 85,38" fill="#1e293b"/><text x="10" y="20" font-family="sans-serif" font-size="12" fill="#1e293b">Price P (₹ per unit)</text><text x="340" y="462" font-family="sans-serif" font-size="12" fill="#1e293b" text-anchor="middle">Quantity Q (thousand units per month)</text><line x1="80" y1="225" x2="275" y2="225" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="275" y1="225" x2="275" y2="273.75" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="275" y1="371.25" x2="275" y2="420" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="76" y1="225" x2="80" y2="225" stroke="#1e293b" stroke-width="1.5"/><line x1="275" y1="420" x2="275" y2="426" stroke="#1e293b" stroke-width="1.5"/><text x="72" y="229" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">P₀ = 60</text><text x="275" y="440" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Q₀ = 15</text><line x1="80" y1="176.25" x2="275" y2="225" stroke="#2563eb" stroke-width="3"/><line x1="275" y1="225" x2="535" y2="420" stroke="#2563eb" stroke-width="3"/><text x="148" y="188" font-family="sans-serif" font-size="11" fill="#1e293b">D₁</text><text x="352" y="270" font-family="sans-serif" font-size="11" fill="#1e293b">D₂</text><line x1="80" y1="176.25" x2="275" y2="273.75" stroke="#334155" stroke-width="1.5" stroke-opacity="0.45"/><line x1="275" y1="371.25" x2="307.5" y2="420" stroke="#334155" stroke-width="1.5" stroke-opacity="0.45"/><line x1="275" y1="273.75" x2="275" y2="371.25" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/><text x="198" y="330" font-family="sans-serif" font-size="11" fill="#7c3aed" text-anchor="end">MR gap</text><line x1="80" y1="355" x2="540" y2="355" stroke="#dc2626" stroke-width="2.5"/><text x="546" y="348" font-family="sans-serif" font-size="11" fill="#dc2626">MC₁ = 20</text><line x1="80" y1="290" x2="540" y2="290" stroke="#dc2626" stroke-width="2.5"/><text x="546" y="283" font-family="sans-serif" font-size="11" fill="#dc2626">MC₂ = 40</text><line x1="470" y1="350" x2="470" y2="302" stroke="#d97706" stroke-width="2.5"/><polygon points="470,294 464,306 476,306" fill="#d97706"/><text x="478" y="330" font-family="sans-serif" font-size="11" fill="#d97706">costs rise</text><circle cx="275" cy="355" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="275" cy="290" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><text x="95" y="405" font-family="sans-serif" font-size="12" font-weight="600" fill="#1e293b">price stays at P₀ = 60</text></svg>',
    },
    {
      kind: 'example',
      title: 'A cost shock absorbed without a price change.',
      steps: [
        'Setup: the gap at the kink runs from $MR_2(15) = 15$ to $MR_1(15) = 45$, and MC is 20, comfortably inside.',
        'Shock: a logistics strike raises MC to 40; check: $15 \\le 40 \\le 45$ still holds.',
        'Left of the kink: $MR_1(15) = 45 \\ge 40$, so units on the way still add profit.',
        'Right of the kink: $MR_2(15) = 15 \\le 40$, so units past it still lose money.',
        'Hence $Q^* = 15$ and $P^* = 60$ after the shock, exactly as before.',
      ],
      answer: 'Nothing changes: quantity 15, price 60; the 20-rupee cost rise comes out of the margin, not the price.',
    },
    {
      kind: 'para',
      text: 'Only when MC climbs past 45 or drops below 15 does the price move — the table below maps the four cases.',
    },
    {
      kind: 'table',
      caption: 'Where MC sits decides whether the price moves',
      head: ['Marginal cost', 'Position', 'Best quantity', 'Price'],
      rows: [
        ['10', 'Below the gap (under 15)', '≈ 15.8', '57.5'],
        ['20', 'Inside the gap', '15', '60'],
        ['40', 'Inside the gap', '15', '60'],
        ['50', 'Above the gap (over 45)', '12.5', '62.5'],
      ],
    },
    {
      kind: 'para',
      text: 'How much shock can the gap absorb? Derive its width once, in general.',
    },
    {
      kind: 'derivation',
      title: 'How Wide the Gap Is',
      statement: 'For a kink at $(Q_0, P_0)$ between branches of slope magnitudes $b_1$ above and $b_2$ below, derive the endpoints and width of the MR gap.',
      steps: [
        {
          label: 'Upper MR at the kink',
          formula: 'MR_1(Q_0) = P_0 - b_1 Q_0',
          explanation: 'Substitute the kink condition $a_1 - b_1 Q_0 = P_0$ into $MR_1 = a_1 - 2b_1 Q_0$.',
        },
        {
          label: 'Lower MR at the kink',
          formula: 'MR_2(Q_0) = P_0 - b_2 Q_0',
          explanation: 'The same substitution with the lower intercept.',
        },
        {
          label: 'Subtract',
          formula: 'MR_1(Q_0) - MR_2(Q_0) = (b_2 - b_1) Q_0',
          explanation: 'The gap is wide exactly when the two conjectured slopes differ sharply.',
        },
        {
          label: 'Evaluate at the worked kink',
          formula: '(3 - 1) \\times 15 = 30',
          explanation: 'With $b_1 = 1$, $b_2 = 3$, $Q_0 = 15$: the gap runs from $60 - 45 = 15$ up to $60 - 15 = 45$.',
        },
      ],
      result:
        'The MR gap at a kink runs from $P_0 - b_2 Q_0$ up to $P_0 - b_1 Q_0$ and is $(b_2 - b_1) Q_0$ wide — here 30 rupees of cost movement the price never notices.',
    },
    {
      kind: 'formula',
      name: 'Endpoints of the MR gap at a kink',
      latex: '\\text{gap runs from } P_0 - b_2 Q_0 \\text{ up to } P_0 - b_1 Q_0',
      note: 'With slopes b₁ = 1 above and b₂ = 3 below at the kink (15, 60): the gap runs from 15 to 45.',
    },
    {
      kind: 'para',
      text: 'The width formula carries the economics: rigidity is large when cuts are matched fiercely ($b_2$ big) while rises are ignored ($b_1$ small), and when the going volume $Q_0$ is large. It matches the 1939 Oxford interviews: managers held prices through cost swings because moving first looked profitable for nobody.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The Standard Exam Task',
      text: 'An exam-style question typically gives two demand branches and asks for the kink, the two MR lines, and the MC range that leaves the price unchanged. Recipe: equate the branches for the kink, double each slope for its MR, evaluate both at $Q_0$ — the price holds for every MC between those two values.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Kinked demand curve',
          def: 'The demand a firm believes it faces when rivals ignore its rises but match its cuts: flat above the going price, steep below.',
        },
        {
          term: 'Going price',
          def: 'The established price $P_0$ at which an oligopolistic market already trades; the kinked-demand model takes it as given.',
        },
        {
          term: 'MR gap',
          def: 'The vertical discontinuity in the firm\'s marginal revenue at $Q_0$, running from $P_0 - b_2 Q_0$ up to $P_0 - b_1 Q_0$.',
        },
        {
          term: 'Price war',
          def: 'Successive matched price cuts that bleed every seller; what each rival fears when a cut goes unanswered.',
        },
        {
          term: 'Asymmetric conjecture',
          def: 'The kinked model\'s assumption: rivals do not follow a price rise but do follow a price cut.',
        },
      ],
    },
    {
      kind: 'heading',
      text: 'The Honest Limits: What the Kink Cannot Do',
    },
    {
      kind: 'para',
      text: 'Everything so far takes the going price $P_0$ as an input: a kink is handed to the model, and it reports what happens around it. Ask it why the price is 60 and not 55, and it has nothing to say. Stigler\'s 1947 critique, stated plainly, is that the kinked demand curve is a theory of price rigidity, not of price determination: the kink simply sits wherever the price already is. A model that explains only persistence and never level has answered half the question.',
    },
    {
      kind: 'para',
      text: 'The empirical record is mixed in a second way. Some oligopoly prices move briskly downward — airlines run fare sales and rivals match within hours, which fits — but rises are sometimes followed too: in cost-push episodes rivals often march upward together behind a price leader, breaking the ignored-rises half of the assumption. And stickiness has rival explanations — price lists cost money to reprint, contracts fix prices for a term — so a rigid price does not by itself prove the kink.',
    },
    {
      kind: 'para',
      text: 'The repair is conceptual. To pin down $P_0$, we need a configuration of prices where every firm\'s price is a best reply to the others\' — no firm wants to move, given what everyone charges. That is a Nash equilibrium, arriving in Lesson 7.4. The kinked-demand model is its anxious first cousin: one firm\'s beliefs about rivals, written down without checking that they are mutually consistent. That is this lesson\'s honesty — truth about one firm\'s reasoning, openly short of the whole market\'s story.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three Classic Slips',
      text: 'First, the kinked curve is one firm\'s perceived demand under a conjecture — never the market demand curve. Second, do not try to fill in the MR gap; the discontinuity is the mechanism, not an error. Third, prices do change when MC exits the gap — only cost moves inside it are absorbed.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which feature distinguishes oligopoly from both perfect competition and monopoly?',
          options: [
            'The number of buyers is small',
            'Each seller\'s best move depends on what its rivals do',
            'The product is always homogeneous',
            'Every firm takes the market price as given',
          ],
          answer: 1,
          explain:
            'Interdependence is the defining feature: an oligopolist\'s profit depends on rivals\' choices, while a price taker\'s rivals cannot move the price and a monopolist has none. Buyers are many in all three structures, and oligopoly products may be homogeneous or differentiated.',
        },
        {
          q: 'In the kinked-demand model, the demand a firm faces above the going price is relatively flat because…',
          options: [
            'rivals match a price rise at once, so quantity barely falls',
            'rivals ignore a price rise, so the firm loses a large share of its buyers',
            'marginal cost falls whenever price rises',
            'any demand curve is flat at high prices',
          ],
          answer: 1,
          explain:
            'A rise goes unmatched, so buyers drift to rivals and quantity collapses for a small increase — high elasticity, a flat branch. Matching would make the upper branch steep, the opposite of the model. Nor does marginal cost fall with price, or any demand curve run flat at the top.',
        },
        {
          q: 'A firm perceives demand as $P = 60 - 0.5Q$ above the kink and $P = 90 - 2Q$ below it. The highest marginal cost at which the going price still holds is:',
          options: ['10', '25', '40', '50'],
          answer: 2,
          explain:
            'Equate the branches: $60 - 0.5Q = 90 - 2Q$ gives $Q_0 = 20$, $P_0 = 50$; the MR lines $60 - Q$ and $90 - 4Q$ are worth 40 and 10 there, so the price holds for MC between 10 and 40 — 40 is the highest. At MC = 50 the firm exits the gap and raises price to 55; 10 is the gap bottom; 25 is merely inside.',
        },
        {
          q: 'In the worked example the MR gap at $Q_0 = 15$ runs from 15 to 45. Marginal cost rises from 20 to 40. Price and quantity:',
          options: [
            'rise, because costs rose by 20',
            'stay at 60 and 15',
            'fall, because MR is discontinuous',
            'cannot be found without knowing fixed cost',
          ],
          answer: 1,
          explain:
            'Both 20 and 40 lie inside the gap, so $15 \\le MC \\le 45$ before and after: the kink stays the optimum, price 60, quantity 15. The discontinuity is exactly why cost moves are absorbed; fixed cost shifts average cost, never the marginal comparison.',
        },
        {
          q: 'The classic criticism of the kinked-demand model (Stigler, 1947) is that it…',
          options: [
            'assumes products are differentiated',
            'cannot explain where the going price sits',
            'predicts that oligopoly prices change too often',
            'requires marginal cost to be zero',
          ],
          answer: 1,
          explain:
            'The model takes $P_0$ as given: it explains why an established price survives shocks, not the level of that price. Differentiated products are allowed but not required; it predicts too little change, not too much; nothing needs zero MC. Pinning $P_0$ down is the job of Nash equilibrium, met in Lesson 7.4.',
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
              q: 'A firm\'s perceived demand is $P = 90 - Q$ above the kink and $P = 130 - 3Q$ below it. Find the kink, both MR branches, and the MC range over which the price does not change. Does $MC = 30$ move it?',
              solution: [
                'Equate the branches: $90 - Q = 130 - 3Q$, so $2Q = 40$ and $Q_0 = 20$.',
                'Take the price: $P_0 = 90 - 20 = 70$; the lower branch agrees: $130 - 3(20) = 70$.',
                'Double each slope: $MR_1 = 90 - 2Q$ above, $MR_2 = 130 - 6Q$ below.',
                'Evaluate at the kink: $MR_1(20) = 50$ and $MR_2(20) = 10$, so the gap runs from 10 to 50.',
                'Check $MC = 30$: it lies between 10 and 50, so the kink stays the optimum and the price stays 70.',
                'Hence the price holds for every MC from 10 to 50; $MC = 30$ changes nothing.',
              ],
              answer: 'Kink at $(20, 70)$; price 70 holds for MC from 10 to 50.',
              figures: [
                {
                  caption: 'The kink at (20, 70), the MR gap from 50 down to 10, and MC = 30 passing through the gap — so the price stays at 70.',
                  svg: '<svg viewBox="0 0 420 320" width="100%" style="height:auto" role="img" aria-label="Exercise solution: kinked demand with MR gap from 50 to 10 and MC 30 passing through the gap so the price stays at 70"><rect x="0" y="0" width="420" height="320" fill="#ffffff"/><line x1="46" y1="272" x2="392" y2="272" stroke="#1e293b" stroke-width="2"/><polygon points="400,272 389,267 389,277" fill="#1e293b"/><line x1="46" y1="272" x2="46" y2="42" stroke="#1e293b" stroke-width="2"/><polygon points="46,34 41,45 51,45" fill="#1e293b"/><text x="10" y="18" font-family="sans-serif" font-size="11" fill="#1e293b">P (₹ per unit)</text><text x="219" y="304" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Q (thousand units)</text><line x1="46" y1="153" x2="218" y2="153" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="218" y1="153" x2="218" y2="187" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="218" y1="255" x2="218" y2="272" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="42" y1="119" x2="46" y2="119" stroke="#1e293b" stroke-width="1.5"/><line x1="42" y1="153" x2="46" y2="153" stroke="#1e293b" stroke-width="1.5"/><line x1="42" y1="187" x2="46" y2="187" stroke="#1e293b" stroke-width="1.5"/><line x1="42" y1="255" x2="46" y2="255" stroke="#1e293b" stroke-width="1.5"/><line x1="218" y1="272" x2="218" y2="277" stroke="#1e293b" stroke-width="1.5"/><text x="38" y="123" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">90</text><text x="38" y="157" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">P₀ = 70</text><text x="38" y="191" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">50</text><text x="38" y="259" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="end">10</text><text x="218" y="290" font-family="sans-serif" font-size="11" fill="#1e293b" text-anchor="middle">Q₀ = 20</text><line x1="46" y1="119" x2="218" y2="153" stroke="#2563eb" stroke-width="2.5"/><line x1="218" y1="153" x2="390" y2="255" stroke="#2563eb" stroke-width="2.5"/><line x1="46" y1="119" x2="218" y2="187" stroke="#334155" stroke-width="2"/><line x1="218" y1="255" x2="232" y2="272" stroke="#334155" stroke-width="2"/><line x1="218" y1="187" x2="218" y2="255" stroke="#7c3aed" stroke-width="3.5" stroke-linecap="round"/><line x1="46" y1="221" x2="360" y2="221" stroke="#dc2626" stroke-width="2"/><circle cx="218" cy="153" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><circle cx="218" cy="221" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><text x="98" y="124" font-family="sans-serif" font-size="11" fill="#1e293b">D₁</text><text x="240" y="156" font-family="sans-serif" font-size="11" fill="#1e293b">D₂</text><text x="224" y="195" font-family="sans-serif" font-size="11" fill="#334155">MR₁</text><text x="236" y="266" font-family="sans-serif" font-size="11" fill="#334155">MR₂</text><text x="190" y="240" font-family="sans-serif" font-size="11" fill="#7c3aed" text-anchor="end">gap</text><text x="250" y="214" font-family="sans-serif" font-size="11" fill="#dc2626">MC = 30</text></svg>',
                },
              ],
            },
            {
              q: 'With the lesson\'s branches $P = 75 - Q$ above and $P = 105 - 3Q$ below the kink at $(15, 60)$: find price and quantity if (a) MC rises to 50, (b) MC falls to 10.',
              solution: [
                'Take stock of the gap: $MR_1(15) = 45$ and $MR_2(15) = 15$, so 50 sits above it and 10 below it.',
                'For (a), ride the upper branch: $75 - 2Q = 50$ gives $Q = 12.5$ and $P = 75 - 12.5 = 62.5$.',
                'For (b), ride the lower branch: $105 - 6Q = 10$ gives $Q = 95/6 \\approx 15.8$ and $P = 105 - 3(95/6) = 57.5$.',
                'Hence the price moves only when MC escapes the gap: up to 62.5 in (a), down to 57.5 in (b).',
              ],
              answer: '(a) $Q = 12.5$, $P = 62.5$; (b) $Q \\approx 15.8$, $P = 57.5$.',
            },
            {
              q: 'At the kink $(15, 60)$ of the lesson\'s example, verify from the two elasticities alone that the MR gap runs from 15 to 45.',
              solution: [
                'Recall the mark-up rule $MR = P(1 - 1/\\epsilon)$: the endpoints are the two MR values at the kink.',
                'Upper elasticity: $\\epsilon_1 = (1/1) \\times (60/15) = 4$, so $MR_1 = 60 \\times 0.75 = 45$.',
                'Lower elasticity: $\\epsilon_2 = (1/3) \\times (60/15) = 4/3$, so $MR_2 = 60 \\times 0.25 = 15$.',
                'Hence the gap runs from 15 to 45 — the elasticity route confirms the differentiation route.',
              ],
              answer: 'The gap runs from 15 to 45; elasticities and slopes agree.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Assertion (A): under kinked demand, a moderate rise in marginal cost leaves the oligopolist\'s price unchanged. Reason (R): marginal revenue is discontinuous at the going quantity, so MC can shift within the gap without disturbing the optimum.',
              solution: [
                'Take (A): any MC inside the gap leaves the optimum at the kink, so (A) is true.',
                'Take (R): the two MR branches do not meet, and the vertical gap at $Q_0$ is what absorbs cost shifts, so (R) is true.',
                'Check the link: (R) is the mechanism of (A) — no gap, no shared optimum.',
                'Hence both are true and (R) correctly explains (A).',
              ],
              answer: 'Both A and R are true, and R correctly explains A.',
            },
            {
              q: 'A firm perceives demand $P = 80 - 0.5Q$ above the kink and $P = 110 - 2Q$ below it. Compute the kink and the MR gap, and decide whether a cost rise from $MC = 35$ to $MC = 55$ moves the price.',
              solution: [
                'Intersect the branches: $80 - 0.5Q = 110 - 2Q$, so $1.5Q = 30$ and $Q_0 = 20$.',
                'Take the price: $P_0 = 80 - 0.5(20) = 70$; check: $110 - 2(20) = 70$.',
                'Double the slopes: $MR_1 = 80 - Q$ and $MR_2 = 110 - 4Q$.',
                'Evaluate at the kink: $MR_1(20) = 60$ and $MR_2(20) = 30$, so the gap runs from 30 to 60.',
                'Check both cost levels: 35 and 55 each lie between 30 and 60, so the price stays 70.',
                'Hence the whole cost rise is absorbed and the price never moves.',
              ],
              answer: 'Kink at $(20, 70)$; gap from 30 to 60; the rise from 35 to 55 leaves the price at 70.',
            },
            {
              q: 'At the going point $(Q_0, P_0) = (24, 40)$ a firm believes its demand elasticity is 5 above the going price and 1.25 below it. Reconstruct both branches and find the MR gap endpoints.',
              solution: [
                'Take the slope–elasticity link for $P = a - bQ$: at the kink $\\epsilon = P_0/(bQ_0)$, so $b = P_0/(\\epsilon Q_0)$.',
                'Compute the slopes: $b_1 = 40/(5 \\times 24) = 1/3$ and $b_2 = 40/(1.25 \\times 24) = 4/3$.',
                'Build the intercepts from $a = P_0 + bQ_0$: $a_1 = 48$ and $a_2 = 72$.',
                'So the branches are $P = 48 - Q/3$ and $P = 72 - 4Q/3$; each gives 40 at $Q = 24$.',
                'Take the gap endpoints: $P_0 - b_1Q_0 = 32$ and $P_0 - b_2Q_0 = 8$.',
                'Hence MR falls from 32 to 8 at $Q_0 = 24$; confirm: $40(1 - 1/5) = 32$ and $40(1 - 1/1.25) = 8$.',
              ],
              answer: 'Branches $P = 48 - Q/3$ and $P = 72 - 4Q/3$; the gap runs from 32 down to 8 at $Q_0 = 24$.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-cournot-and-bertrand',
  number: '7.2',
  title: 'Cournot and Bertrand',
  concepts: [
    'Cournot quantity competition',
    'best-response function',
    'Nash equilibrium in quantities',
    'Bertrand price competition',
    'Bertrand paradox',
    'capacity constraints',
    'product differentiation',
    'repeated interaction',
  ],
  objectives: [
    'Derive the best-response function of each firm in a linear-demand Cournot duopoly and solve for the Nash equilibrium.',
    'Compute the monopoly and competitive benchmarks on the same demand curve and locate the Cournot outcome between them.',
    'Explain why Bertrand price competition with identical goods drives price to marginal cost.',
    'Name the three standard resolutions of the Bertrand paradox and say why each blunts the price collapse.',
    'Compare the Cournot and Bertrand equilibria and explain how the choice of strategic variable drives the difference.',
  ],
  prerequisites: ['micro-the-kinked-honesty'],
  blocks: [
    {
      kind: 'para',
      text: 'In Lesson 7.1 the kinked demand curve described an oligopolist afraid to raise price for fear of matching, and afraid to cut for fear of war — but it never delivered the price itself. The kink was an assumption, not an answer. Pinning down an oligopoly price needs a game: firms choose actions, payoffs interlock, and an equilibrium is a pair of choices from which neither firm wants to move.',
    },
    {
      kind: 'para',
      text: 'Both classic duopoly games are solved here on one shared example: two firms sell an identical good at zero marginal cost, a stand-in for constant unit cost that keeps every number round. Market demand is $P = 120 - Q$, where $Q = q_1 + q_2$ adds the two outputs. The only difference is the strategic variable: in Cournot the firms choose quantities and the market finds the price; in Bertrand they choose prices and the market decides quantities. That difference moves the equilibrium price from 40 to 0.',
    },
    { kind: 'heading', text: 'The Cournot Model: Firms Choose Quantities' },
    {
      kind: 'para',
      text: 'Timing comes first. The firms choose quantities $q_1$ and $q_2$ simultaneously and independently; neither sees the other before committing. Whatever total output appears, the market clears at $P = 120 - Q$, and each firm earns its revenue because cost is zero. Profit depends on both numbers through the shared price — that interdependence makes this a game.',
    },
    {
      kind: 'para',
      text: 'The key to the problem of firm 1 is that it is a monopolist — but not on the market demand curve. If firm 2 will ship $q_2$ units no matter what, the demand left over for firm 1, its residual demand, is $P = (120 - q_2) - q_1$: same slope, intercept lowered by the rival. Firm 1 maximizes on this leftover curve as a monopolist would.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cournot competition',
      text: 'A market is said to operate under **Cournot competition** if each firm independently chooses an output quantity, treats the rival quantity as fixed, and sells at whatever price clears total output. Thus, each firm maximizes $\\pi_i = (120 - q_1 - q_2) q_i$ over its own quantity alone.',
    },
    {
      kind: 'para',
      text: 'For example, suppose firm 2 has committed to 40 units. Then firm 1 faces the following.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Firm 1 faces residual demand $P = 80 - q_1$: the intercept 120 falls by the 40 units of the rival.',
        'As a monopolist on this curve, firm 1 produces half the intercept, $q_1 = 40$, where $80 - 2 q_1$ reaches zero.',
        'Output is then 80 units, priced at $P = 120 - 80 = 40$, for a profit of $40 \\times 40 = 1600$.',
      ],
    },
    {
      kind: 'derivation',
      title: 'The Best Response of Firm 1',
      statement:
        'Given the demand $P = 120 - q_1 - q_2$ and zero marginal cost, find the profit-maximizing output of firm 1 as a function of the output of firm 2.',
      steps: [
        {
          label: 'Write the profit',
          formula: '(120 - q_1 - q_2) q_1 = 120 q_1 - q_1^2 - q_1 q_2',
          explanation:
            'With zero cost, profit is revenue. Each extra unit sells, but drags the price down on every unit firm 1 already sells.',
        },
        {
          label: 'Differentiate and set to zero',
          formula: '120 - 2 q_1 - q_2 = 0',
          explanation:
            'The derivative is the marginal revenue of firm 1: the intercept, minus twice its own output, minus the output of the rival. Profit is a downward-opening parabola, so the maximum sits where the derivative hits zero.',
        },
        {
          label: 'Solve for the reply',
          formula: 'q_1 = \\frac{120 - q_2}{2} = 60 - \\frac{q_2}{2}',
          explanation:
            'The optimal reply is half of the residual intercept: the more the rival ships, the less firm 1 wants to.',
        },
      ],
      result:
        'Firm 1 best-responds with $q_1 = 60 - q_2/2$; by symmetry, firm 2 with $q_2 = 60 - q_1/2$.',
    },
    {
      kind: 'equation',
      latex: 'q_1 = 60 - \\frac{q_2}{2}',
      note: 'The reaction function of firm 1; the formula for firm 2 swaps the subscripts.',
    },
    {
      kind: 'para',
      text: 'The formula reads like a schedule of intentions. If the rival ships nothing, firm 1 produces the pure monopoly output of 60. If the rival ships 60, firm 1 produces 30; if the rival floods the market with 120, firm 1 shuts down. Every two extra units from the rival push firm 1 one unit down.',
    },
    {
      kind: 'para',
      text: 'An equilibrium now needs both schedules to agree. A pair $(q_1, q_2)$ is a Nash equilibrium in quantities if each output is a best response to the other: each firm, optimizing against the actual choice of its rival, has no move left that pays. Off the crossing, at least one firm leaves money on the table.',
    },
    {
      kind: 'derivation',
      title: 'The Cournot Equilibrium',
      statement:
        'Solve the two reaction functions simultaneously for the equilibrium outputs, the price, and the profits.',
      steps: [
        {
          label: 'Impose both',
          formula: 'q_1 = 60 - \\frac{q_2}{2} \\quad \\text{and} \\quad q_2 = 60 - \\frac{q_1}{2}',
          explanation: 'At an equilibrium, both schedules must hold at the actual pair of outputs.',
        },
        {
          label: 'Substitute',
          formula: 'q_1 = 60 - \\frac{1}{2}\\left(60 - \\frac{q_1}{2}\\right) = 30 + \\frac{q_1}{4}',
          explanation:
            'Replace the rival output inside the schedule of firm 1 using the schedule of firm 2; the equilibrium value must survive its own substitution.',
        },
        {
          label: 'Collect',
          formula: '\\frac{3 q_1}{4} = 30 \\quad \\Rightarrow \\quad q_1 = 40',
          explanation: 'Three quarters of the equilibrium output equals 30 units.',
        },
        {
          label: 'Recover firm 2 and the market',
          formula: 'q_2 = 40, \\quad Q = 80, \\quad P = 120 - 80 = 40',
          explanation:
            'Identical firms land on identical outputs; the total of 80 units is priced by the demand curve at 40.',
        },
        {
          label: 'Profits',
          formula: '\\pi_1 = \\pi_2 = 40 \\times 40 = 1600',
          explanation:
            'With zero cost, each firm earns price times its own output; industry profit is 3,200.',
        },
      ],
      result:
        'The Cournot equilibrium is $q_1 = q_2 = 40$, $Q = 80$, $P = 40$, with 1,600 of profit per firm.',
    },
    {
      kind: 'example',
      title: 'Verify that (40, 40) is a Nash equilibrium.',
      steps: [
        'Setup: hold firm 2 at 40 and ask whether firm 1 can beat 1,600 by moving alone.',
        'Take the best response: $q_1 = 60 - 40/2 = 40$ — the prescribed output is exactly the optimal reply.',
        'Check a smaller output: at $q_1 = 30$ the price is $120 - 70 = 50$ and firm 1 earns $50 \\times 30 = 1500$.',
        'Check a larger output: at $q_1 = 50$ the price is $120 - 90 = 30$ and firm 1 earns $30 \\times 50 = 1500$.',
        'Hence both deviations pay 1,500 against 1,600, and by symmetry the same holds for firm 2.',
      ],
      answer: 'No unilateral deviation beats 1,600, so (40, 40) is the Nash equilibrium.',
    },
    {
      kind: 'formula',
      name: 'Cournot best response with unit cost c',
      latex: 'q_1 = \\frac{120 - c - q_2}{2}',
      note: 'Each firm produces half of the residual intercept; with zero cost, q₁ = 60 − q₂/2.',
    },
    {
      kind: 'formula',
      name: 'Cournot duopoly equilibrium, zero cost',
      latex: 'q_1 = q_2 = \\frac{120}{3} = 40, \\quad P = 40',
      note: 'Two symmetric firms each supply one third of the intercept 120; each earns 1,600.',
    },
    { kind: 'heading', text: 'The Best-Response Diagram' },
    {
      kind: 'para',
      text: 'Both schedules are straight lines, so the equilibrium can be seen at a glance. In the figure below, the output of firm 1 runs along the horizontal axis and that of firm 2 along the vertical. The reaction line of firm 1 falls from (0, 120) to (60, 0): an idle rival leaves firm 1 the whole monopoly, while a rival shipping 120 leaves nothing worth producing. The line of firm 2 is the mirror image, and the crossing N is the only pair on both schedules.',
    },
    {
      kind: 'para',
      text: 'The figure also marks M = (30, 30). If both produce 30, industry output is 60 and the price is 60 — the monopoly outcome, with the maximum industry profit of 3,600 split into 1,800 each. This joint-profit point is the natural target of any quiet agreement. But M lies inside both reaction lines: the best response of firm 1 to 30 is 45, not 30. Collusion sits inside the lines; equilibrium is the crossing.',
    },
    {
      kind: 'figure',
      caption:
        'Best responses in the Cournot duopoly. Each line is the reaction function of one firm: firm 1 produces q₁ = 60 − q₂/2, firm 2 produces q₂ = 60 − q₁/2. They cross once, at N = (40, 40), the only pair where each output is a best response to the other. The joint-profit point M = (30, 30) lies inside both lines: at M each firm wants to expand toward 45, so collusion leaks toward N.',
      svg: '<svg viewBox="0 0 680 610" width="100%" role="img" aria-label="Cournot best response diagram: two reaction lines crossing at the equilibrium (40, 40), with the joint profit point (30, 30) inside">\n  <rect x="0" y="0" width="680" height="610" fill="#ffffff"/>\n  <text x="110" y="28" font-size="13.5" font-weight="600" fill="#1e293b">Cournot best responses: the lines cross at N</text>\n  <line x1="110" y1="550" x2="110" y2="52" stroke="#1e293b" stroke-width="2"/>\n  <polygon points="110,40 104,54 116,54" fill="#1e293b"/>\n  <line x1="110" y1="550" x2="624" y2="550" stroke="#1e293b" stroke-width="2"/>\n  <polygon points="636,550 622,544 622,556" fill="#1e293b"/>\n  <line x1="106" y1="430" x2="114" y2="430" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="106" y1="390" x2="114" y2="390" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="106" y1="310" x2="114" y2="310" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="106" y1="70" x2="114" y2="70" stroke="#1e293b" stroke-width="1.4"/>\n  <text x="100" y="434" text-anchor="end" font-size="11.5" fill="#1e293b">30</text>\n  <text x="100" y="394" text-anchor="end" font-size="11.5" fill="#1e293b">40</text>\n  <text x="100" y="314" text-anchor="end" font-size="11.5" fill="#1e293b">60</text>\n  <text x="100" y="74" text-anchor="end" font-size="11.5" fill="#1e293b">120</text>\n  <line x1="230" y1="546" x2="230" y2="554" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="270" y1="546" x2="270" y2="554" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="350" y1="546" x2="350" y2="554" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="590" y1="546" x2="590" y2="554" stroke="#1e293b" stroke-width="1.4"/>\n  <text x="230" y="570" text-anchor="middle" font-size="11.5" fill="#1e293b">30</text>\n  <text x="270" y="570" text-anchor="middle" font-size="11.5" fill="#1e293b">40</text>\n  <text x="350" y="570" text-anchor="middle" font-size="11.5" fill="#1e293b">60</text>\n  <text x="590" y="570" text-anchor="middle" font-size="11.5" fill="#1e293b">120</text>\n  <line x1="230" y1="430" x2="230" y2="550" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 5"/>\n  <line x1="110" y1="430" x2="230" y2="430" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 5"/>\n  <line x1="270" y1="390" x2="270" y2="550" stroke="#d97706" stroke-width="1.5" stroke-dasharray="6 5"/>\n  <line x1="110" y1="390" x2="270" y2="390" stroke="#d97706" stroke-width="1.5" stroke-dasharray="6 5"/>\n  <line x1="110" y1="70" x2="350" y2="550" stroke="#7c3aed" stroke-width="2.6"/>\n  <line x1="110" y1="310" x2="590" y2="550" stroke="#334155" stroke-width="2.6"/>\n  <circle cx="230" cy="430" r="6" fill="#1e293b" stroke="#ffffff" stroke-width="1.6"/>\n  <text x="230" y="410" text-anchor="middle" font-size="12.5" font-weight="600" fill="#1e293b">M (30, 30)</text>\n  <circle cx="270" cy="390" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="1.6"/>\n  <text x="284" y="379" font-size="12.5" font-weight="600" fill="#dc2626">N (40, 40)</text>\n  <text x="165" y="140" font-size="12" font-weight="600" fill="#7c3aed">firm 1: q₁ = 60 − q₂/2</text>\n  <text x="460" y="468" font-size="12" font-weight="600" fill="#334155">firm 2: q₂ = 60 − q₁/2</text>\n  <text x="620" y="596" text-anchor="end" font-size="12.5" fill="#1e293b">q₁ (firm 1 output, units)</text>\n  <text transform="translate(30 300) rotate(-90)" text-anchor="middle" font-size="12.5" fill="#1e293b">q₂ (firm 2 output, units)</text>\n</svg>',
    },
    {
      kind: 'example',
      title: 'Show that the joint-profit point (30, 30) is not an equilibrium.',
      steps: [
        'Setup: at (30, 30) output is 60, the price is 60, and each firm earns $60 \\times 30 = 1800$ — half of the monopoly profit.',
        'Take the temptation: the best response to $q_2 = 30$ is $q_1 = 60 - 15 = 45$.',
        'Compute: output is 75, the price is $120 - 75 = 45$, and firm 1 earns $45 \\times 45 = 2025$.',
        'Hence cheating pays 225 more, and each firm alone would expand to 45 — which is why M sits inside both reaction lines.',
      ],
      answer: 'Cheating to 45 earns 2,025 against 1,800, so collusion at (30, 30) leaks.',
    },
    { kind: 'heading', text: 'Three Benchmarks on One Demand Curve' },
    {
      kind: 'para',
      text: 'Is the Cournot outcome good news or bad? The question has no answer until the duopoly is graded against the two poles of market structure, computed on the same demand curve with the same zero cost: a single monopolist, and a perfectly competitive industry. The monopolist equates marginal revenue with marginal cost; the competitive industry equates price with marginal cost.',
    },
    {
      kind: 'para',
      text: 'Both benchmarks reuse the demand curve and the cost assumption of the duopoly, so only the number of decision-makers changes. Each is a few lines of algebra.',
    },
    {
      kind: 'derivation',
      title: 'The Monopoly Benchmark',
      statement:
        'On the same demand $P = 120 - Q$, find the output, price, and profit of a monopolist with zero marginal cost.',
      steps: [
        {
          label: 'Revenue',
          formula: 'R = (120 - Q) Q = 120 Q - Q^2',
          explanation: 'One seller, so industry output is the output of the monopolist.',
        },
        {
          label: 'Marginal revenue',
          formula: 'MR = 120 - 2 Q',
          explanation: 'Marginal revenue falls twice as fast as the demand curve — the familiar monopoly arithmetic.',
        },
        {
          label: 'Set it equal to marginal cost',
          formula: '120 - 2 Q = 0 \\quad \\Rightarrow \\quad Q = 60',
          explanation: 'With zero cost, the monopolist ships half of the demand intercept.',
        },
        {
          label: 'Price and profit',
          formula: 'P = 120 - 60 = 60, \\quad \\pi = 60 \\times 60 = 3600',
          explanation:
            'Sixty units sell at 60 each; buyers keep the surplus triangle of $\\frac{1}{2} \\times 60 \\times 60 = 1800$.',
        },
      ],
      result: 'Monopoly: $Q = 60$, $P = 60$, profit 3,600, consumer surplus 1,800.',
    },
    {
      kind: 'para',
      text: 'The competitive benchmark is one line. A price-taking industry produces until price equals marginal cost: $120 - Q = 0$, so $Q = 120$. No profit survives at a zero price, and the whole surplus — the triangle under demand above cost, $\\frac{1}{2} \\times 120 \\times 120 = 7200$ — flows to buyers. The figure below puts all three outcomes on one canvas.',
    },
    {
      kind: 'equation',
      latex: 'Q = 120, \\quad P = 0 = MC',
      note: 'The competitive industry prices at marginal cost; buyers keep the entire surplus of 7,200.',
    },
    {
      kind: 'figure',
      caption:
        'Three benchmarks on the demand P = 120 − Q. The monopolist stops at (60, 60): the smallest consumer-surplus triangle, 1,800. The Cournot duopoly lands at (80, 40): the triangle grows to 3,200, industry profit falls to 3,200. Perfect competition prices at (120, 0), handing buyers the entire triangle of 7,200. The shaded regions compare the three consumer-surplus areas on one demand curve.',
      svg: '<svg viewBox="0 0 600 478" width="100%" role="img" aria-label="Three benchmarks on one demand curve: monopoly at (60, 60), Cournot duopoly at (80, 40), and perfect competition at (120, 0), with consumer surplus triangles compared">\n  <rect x="0" y="0" width="600" height="478" fill="#ffffff"/>\n  <text x="90" y="26" font-size="13.5" font-weight="600" fill="#1e293b">Three benchmarks on one demand curve</text>\n  <polygon points="90,300 90,420 450,420 330,300" fill="#94a3b8" opacity="0.35"/>\n  <polygon points="90,240 90,300 330,300 270,240" fill="#e2e8f0" opacity="0.9"/>\n  <polygon points="90,240 90,60 270,240" fill="#e2e8f0" opacity="0.95"/>\n  <line x1="90" y1="420" x2="90" y2="52" stroke="#1e293b" stroke-width="2"/>\n  <polygon points="90,40 84,54 96,54" fill="#1e293b"/>\n  <line x1="90" y1="420" x2="516" y2="420" stroke="#1e293b" stroke-width="2"/>\n  <polygon points="528,420 514,414 514,426" fill="#1e293b"/>\n  <line x1="270" y1="240" x2="270" y2="420" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>\n  <line x1="330" y1="300" x2="330" y2="420" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/>\n  <line x1="90" y1="60" x2="450" y2="420" stroke="#1e293b" stroke-width="3"/>\n  <line x1="86" y1="60" x2="94" y2="60" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="86" y1="240" x2="94" y2="240" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="86" y1="300" x2="94" y2="300" stroke="#1e293b" stroke-width="1.4"/>\n  <text x="80" y="64" text-anchor="end" font-size="11.5" fill="#1e293b">120</text>\n  <text x="80" y="244" text-anchor="end" font-size="11.5" fill="#1e293b">60</text>\n  <text x="80" y="304" text-anchor="end" font-size="11.5" fill="#1e293b">40</text>\n  <line x1="270" y1="416" x2="270" y2="424" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="330" y1="416" x2="330" y2="424" stroke="#1e293b" stroke-width="1.4"/>\n  <line x1="450" y1="416" x2="450" y2="424" stroke="#1e293b" stroke-width="1.4"/>\n  <text x="270" y="440" text-anchor="middle" font-size="11.5" fill="#1e293b">60</text>\n  <text x="330" y="440" text-anchor="middle" font-size="11.5" fill="#1e293b">80</text>\n  <text x="450" y="440" text-anchor="middle" font-size="11.5" fill="#1e293b">120</text>\n  <text x="140" y="192" font-size="11.5" fill="#1e293b">CS = 1,800</text>\n  <text x="150" y="272" font-size="11.5" fill="#1e293b">CS = 3,200</text>\n  <text x="180" y="372" font-size="11.5" fill="#1e293b">CS = 7,200</text>\n  <circle cx="270" cy="240" r="6" fill="#1e293b" stroke="#ffffff" stroke-width="1.6"/>\n  <text x="282" y="233" font-size="12" font-weight="600" fill="#1e293b">Monopoly (60, 60)</text>\n  <circle cx="330" cy="300" r="6" fill="#dc2626" stroke="#ffffff" stroke-width="1.6"/>\n  <text x="342" y="293" font-size="12" font-weight="600" fill="#dc2626">Cournot (80, 40)</text>\n  <circle cx="450" cy="420" r="6" fill="#334155" stroke="#ffffff" stroke-width="1.6"/>\n  <text x="462" y="408" font-size="12" font-weight="600" fill="#334155">Competitive (120, 0)</text>\n  <text x="315" y="195" font-size="12" font-weight="600" fill="#1e293b">demand P = 120 − Q</text>\n  <text x="520" y="464" text-anchor="end" font-size="12.5" fill="#1e293b">Q (industry output, units)</text>\n  <text transform="translate(26 240) rotate(-90)" text-anchor="middle" font-size="12.5" fill="#1e293b">P (price per unit)</text>\n</svg>',
    },
    {
      kind: 'table',
      caption: 'Three benchmarks on the demand curve P = 120 − Q with zero marginal cost',
      head: ['Benchmark', 'Output Q', 'Price P', 'Industry profit', 'Consumer surplus', 'Total surplus'],
      rows: [
        ['Monopoly', '60', '60', '3,600', '1,800', '5,400'],
        ['Cournot duopoly', '80', '40', '3,200', '3,200', '6,400'],
        ['Perfect competition', '120', '0', '0', '7,200', '7,200'],
      ],
    },
    {
      kind: 'para',
      text: 'The duopoly sits between the poles — but not halfway. Output rises from 60 to 80, two thirds of the competitive 120, and the price falls from 60 to 40, so the duopoly keeps two thirds of the monopoly margin. Industry profit drops only from 3,600 to 3,200, yet consumer surplus nearly doubles from 1,800 to 3,200: the second firm transfers far more to buyers than it destroys in profit.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two firms go two thirds of the way',
      text: 'With $n$ identical Cournot firms on this demand, output is $120 n/(n+1)$ and price is $120/(n+1)$: the margin shrinks like one over the number of firms plus one. Two firms deliver two thirds of the competitive output, three firms three quarters — the last stretch is the hardest to win.',
    },
    {
      kind: 'para',
      text: 'Notice what the numbers do not say. On price, the duopoly is closer to monopoly than to competition: 40 is nearer 60 than 0, and total surplus of 6,400 still leaves a deadweight loss of 800 against the competitive 7,200. One more firm does not finish the job.',
    },
    {
      kind: 'formula',
      name: 'The margin with n Cournot firms',
      latex: 'P_n = \\frac{120}{n+1}',
      note: 'Margins shrink with the number of symmetric firms: 60, 40, 30 for one, two, and three firms.',
    },
    { kind: 'heading', text: 'The Bertrand Model: Firms Choose Prices' },
    {
      kind: 'para',
      text: 'Now change exactly one thing: the strategic variable. Each firm simultaneously posts a price, and buyers — facing two identical goods — go to the cheaper seller. If the prices tie, the firms split the demand. Cost is still zero per unit, capacity is unlimited, and the game is played once.',
    },
    {
      kind: 'para',
      text: 'What makes the price game explosive is the winner-takes-all rule. Selling one unit cheaper does not win one extra customer; it wins every customer. A firm that is undercut does not lose a little — it loses its entire clientele.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Bertrand competition',
      text: 'A market is said to operate under **Bertrand competition** if each firm independently sets a price for an identical product, all buyers purchase from the cheaper firm, and equal prices split the demand. Thus, the lower-priced firm serves the entire market demand $Q = 120 - P$.',
    },
    {
      kind: 'para',
      text: 'For example, watch what a posted tie does to profits.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'At a tie of $P_1 = P_2 = 50$, demand is $Q = 120 - 50 = 70$; each firm sells 35 units and earns $50 \\times 35 = 1750$.',
        'If firm 1 quietly posts 49, it captures the whole market: $Q = 120 - 49 = 71$ and revenue $49 \\times 71 = 3479$.',
        'The single-unit cut almost doubles the profit of firm 1 — and firm 2 will not sit still.',
      ],
    },
    {
      kind: 'para',
      text: 'The example generalizes into a ladder. Any common price above cost is blown up by a shave, because whoever undercuts wins all of the market rather than half. Any price below cost bleeds money on every unit. The only resting point is price at marginal cost.',
    },
    {
      kind: 'derivation',
      title: 'Why Price Falls to Marginal Cost',
      statement:
        'With identical goods, unlimited capacity, and unit cost $c = 0$, show that the only Nash equilibrium in prices is $P_1 = P_2 = 0$.',
      steps: [
        {
          label: 'Rule out prices above cost',
          formula: 'P_1 = P_2 = p \\quad \\text{with} \\quad p > 0',
          explanation:
            'The higher-priced firm sells nothing and gains by undercutting; at a tie above cost, either firm can shave slightly, keep a positive margin, and double its sales to the whole market.',
        },
        {
          label: 'Rule out prices below cost',
          formula: 'P_1 = P_2 = p \\quad \\text{with} \\quad p < 0',
          explanation:
            'The cheaper firm sells to everyone and loses on every unit; raising its price back to cost stops the losses.',
        },
        {
          label: 'Check the candidate',
          formula: 'P_1 = P_2 = 0',
          explanation:
            'Undercutting further means selling below cost; raising price alone means losing every buyer to the free alternative.',
        },
        {
          label: 'Read off the outcome',
          formula: 'P = 0, \\quad Q = 120, \\quad \\pi_1 = \\pi_2 = 0',
          explanation:
            'Price equals marginal cost, output reaches the competitive level, and the entire surplus of 7,200 goes to buyers.',
        },
      ],
      result:
        'The unique Nash equilibrium is $P_1 = P_2 = 0 = MC$: two price-setting firms deliver the perfectly competitive outcome.',
    },
    {
      kind: 'example',
      title: 'Break a price tie at 50.',
      steps: [
        'Setup: at a tie of 50 each firm sells half of $Q = 120 - 50 = 70$, so 35 units, earning $50 \\times 35 = 1750$.',
        'Take the cut: firm 1 posts 49, a single unit below the rival.',
        'Compute: firm 1 now serves the whole market, $Q = 120 - 49 = 71$, and earns $49 \\times 71 = 3479$.',
        'Hence the one-unit cut lifts profit from 1,750 to 3,479, and the same arithmetic repeats at every rung down to cost.',
      ],
      answer: 'Undercutting from 50 to 49 raises profit from 1,750 to 3,479.',
    },
    {
      kind: 'para',
      text: 'Step back and register how strange this is. The same two firms, on the same demand, with the same zero cost, priced at 40 and earned 1,600 each when they chose quantities. Let them choose prices instead, and they price at 0, sell 120 units, and earn nothing — the competitive outcome, delivered by two firms.',
    },
    {
      kind: 'formula',
      name: 'Bertrand equilibrium with identical goods',
      latex: 'P_1 = P_2 = c',
      note: 'Price equals unit cost with only two firms; the cheaper seller takes the whole market.',
    },
    { kind: 'heading', text: 'The Bertrand Paradox and Its Resolutions' },
    {
      kind: 'para',
      text: 'The result is called the Bertrand paradox. In an 1883 review of the work of Cournot, Joseph Bertrand objected that price competition between even two firms would crush price to cost — as a criticism of the quantity model, not a discovery. Concentrated markets routinely carry markups, so one of the knife-edge assumptions must be failing. Three failures matter most.',
    },
    {
      kind: 'para',
      text: 'The first resolution is **capacity limits**, the point of Edgeworth from the 1890s. Undercutting promises the whole market — but only if the undercutter can serve it. Suppose each firm can ship at most 60 units: a firm that undercuts to win all 120 willing buyers leaves 60 disappointed buyers to spill back to the higher-priced rival, which sells its own capacity at a positive margin. The cliff becomes a slope, and price can rest above marginal cost — think cement, steel, or hotel rooms.',
    },
    {
      kind: 'para',
      text: 'The second resolution is **product differentiation**. The paradox needs identical goods, because only then does one unit of price separate all buyers from none. When products differ by location, brand, or features, a slightly lower price attracts only some customers of the rival, and a slightly higher one loses only some. Demand responds smoothly to the price gap, the cliff disappears, and prices settle above marginal cost. Two cola brands can both price above cost for exactly this reason.',
    },
    {
      kind: 'para',
      text: 'The third resolution is **repeated interaction**. The one-shot game rewards a price cut with the whole market today and asks nothing about tomorrow. But firms in a concentrated market meet again and again, and a cut today invites a price war tomorrow: the rival can match, and both can linger in the zero-profit region. When firms are patient enough, the threat of future retaliation outweighs the gain from undercutting, and prices above cost become self-enforcing.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two classic mistakes',
      text: 'First, solving the Cournot problem on the market demand curve: each firm maximizes on residual demand, which is why the answer is 40 each, not 30 each. Second, quoting Bertrand as proof that two firms always price at cost: it needs identical goods, ample capacity, constant unit cost, and one-shot play — drop any one and markups can survive.',
    },
    { kind: 'heading', text: 'Cournot versus Bertrand: The Strategic Variable Decides' },
    {
      kind: 'para',
      text: 'The two models now sit side by side on the same example. Choose quantities and the equilibrium is soft: each firm is a sheltered monopolist on whatever demand the rival leaves behind, output is 80, price is 40, and both earn 1,600. Choose prices and the equilibrium is brutal: any margin is contestable, so the margin vanishes, output is 120, and buyers take everything.',
    },
    {
      kind: 'para',
      text: 'Why does the instrument matter so much? In the quantity game, aggressive expansion lowers the price on the units of the aggressor too, so the market itself softens every move. In the price game with identical goods, aggression costs nothing per unit and takes the entire clientele of the rival at a stroke — the reward for a one-unit cut is discontinuous, so the equilibrium must sit where the reward dies, at cost. Predicting conduct means asking what firms actually choose.',
    },
    {
      kind: 'table',
      caption: 'Cournot versus Bertrand on the demand P = 120 − Q with zero marginal cost',
      head: ['Feature', 'Cournot: choose quantities', 'Bertrand: choose prices'],
      rows: [
        ['Strategic variable', 'output shipped', 'price posted'],
        ['Equilibrium price', '40, above marginal cost', '0, equal to marginal cost'],
        ['Industry output', '80 units', '120 units'],
        ['Profit per firm', '1,600', '0'],
        ['Consumer surplus', '3,200', '7,200'],
        ['Character of competition', 'softer: expansion drags the shared price down', 'brutal: a tiny cut steals the entire market'],
        ['Why the margin survives or dies', 'each firm is a monopolist on residual demand', 'any price above cost is undercut by a fraction'],
      ],
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'One model, one review, one century',
      text: 'Antoine Augustin Cournot published the quantity model in 1838 — the first mathematical model of duopoly. Joseph Bertrand attacked it in an 1883 book review, and the price model later took his name; Francis Edgeworth added capacity limits in the 1890s. In 1983, Kreps and Scheinkman showed that building capacity first and then pricing reproduces Cournot.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style drill',
      text: 'Numericals here follow three patterns: derive best responses and solve for the Cournot equilibrium, watching a non-zero unit cost shift the intercept; place the duopoly between the monopoly and competitive benchmarks; and explain in one line why Bertrand yields the competitive price while Cournot does not.',
    },
    {
      kind: 'para',
      text: 'Carry two numbers out of the lesson: 40 with quantities, 0 with prices — the same two firms, the same demand curve, a different instrument. And carry the geometry: collusion sits inside the reaction lines, the equilibrium on their crossing.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Cournot competition',
          def: 'A duopoly model in which each firm chooses an output quantity, taking the quantity of its rival as given; price clears total output.',
        },
        {
          term: 'Best-response function',
          def: 'The profit-maximizing action of a firm as a function of the action of its rival; here, q₁ = 60 − q₂/2.',
        },
        {
          term: 'Residual demand',
          def: 'The demand left to one firm after the rival output is committed: for firm 1, P = (120 − q₂) − q₁.',
        },
        {
          term: 'Nash equilibrium',
          def: 'A profile of actions in which each is a best response to the other, so no firm gains by deviating alone.',
        },
        {
          term: 'Bertrand competition',
          def: 'A duopoly model in which each firm sets a price for an identical good; the cheaper firm serves the whole market, and ties split it.',
        },
        {
          term: 'Bertrand paradox',
          def: 'The finding that two price-setting firms with identical goods and constant unit cost compete price down to marginal cost.',
        },
        {
          term: 'Capacity constraint',
          def: 'An upper bound on output, which stops an undercutter from serving the whole market and lets price rest above marginal cost.',
        },
        {
          term: 'Product differentiation',
          def: 'Rival goods that are imperfect substitutes, so a price cut wins only part of the customers of the rival.',
        },
        {
          term: 'Repeated interaction',
          def: 'Ongoing play of the same market game, in which the threat of future retaliation can discipline price cutting.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In the Cournot model of this lesson (demand P = 120 − Q, zero cost), the best response of firm 1 to q₂ = 20 is',
          options: ['q₁ = 40', 'q₁ = 45', 'q₁ = 50', 'q₁ = 60'],
          answer: 2,
          explain:
            'The reaction function is q₁ = 60 − q₂/2, and 60 − 20/2 = 50. The value 40 is the reply to q₂ = 40; 45 replies to q₂ = 30; 60 replies only to a rival producing nothing.',
        },
        {
          q: 'At the Cournot equilibrium, industry output, price, and profit per firm are',
          options: [
            'Q = 60, P = 60, profit 3,600',
            'Q = 80, P = 40, profit 1,600',
            'Q = 120, P = 0, profit 0',
            'Q = 90, P = 30, profit 1,350',
          ],
          answer: 1,
          explain:
            'Solving the two reaction functions gives 40 each, so Q = 80, P = 40, and each earns 1,600. The first option is the monopoly benchmark, the third the competitive one, the last the result if both cheated to (45, 45) — not an equilibrium.',
        },
        {
          q: 'Why is the joint-profit pair (30, 30) not a Nash equilibrium?',
          options: [
            'The price at that pair would be negative',
            'Firm 1 would gain by shrinking to 20',
            'It is an equilibrium — it is the crossing point N in the figure',
            'Each firm best-responds to 30 by expanding to 45, so each gains by moving alone',
          ],
          answer: 3,
          explain:
            'Holding q₂ = 30, firm 1 maximizes at q₁ = 45 and earns 2,025 instead of 1,800 — a profitable deviation. The price there is 60, not negative; shrinking to 20 earns only 1,400; and N in the figure is (40, 40), not (30, 30).',
        },
        {
          q: 'In the Bertrand model with identical goods and zero unit cost, the Nash equilibrium price is',
          options: [
            '40, the Cournot price',
            '0, equal to marginal cost',
            '60, the monopoly price',
            '30, an even split of the duopoly margin',
          ],
          answer: 1,
          explain:
            'Any tie above cost is broken by a small undercut that captures the entire market, and any price below cost loses money on every sale, so only price at marginal cost survives. The value 40 is the Cournot price; 60 the monopoly price; 30 plays no role.',
        },
        {
          q: 'Which assumption is NOT needed for the Bertrand result that price equals marginal cost?',
          options: [
            'Identical products',
            'Enough capacity to serve the whole market',
            'A large number of firms',
            'One-shot simultaneous price choices',
          ],
          answer: 2,
          explain:
            'The surprise of Bertrand is that two firms suffice. Identical products are needed, since differentiation blunts a price cut; capacity to serve all demand is needed, since a constrained winner cannot absorb the market; one-shot play is needed, since repetition invites cooperation. A large headcount belongs to perfect competition.',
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
              q: 'Two firms with constant unit cost 30 face the demand P = 120 − Q and choose quantities simultaneously. Find the Cournot equilibrium outputs, the price, and the profit per firm.',
              solution: [
                'Write the profit of firm 1: $\\pi_1 = (120 - q_1 - q_2) q_1 - 30 q_1$.',
                'Now, differentiate and set to zero: $120 - 2 q_1 - q_2 - 30 = 0$, so $q_1 = 45 - q_2/2$.',
                'By symmetry $q_2 = 45 - q_1/2$; substituting gives $q_1 = 22.5 + q_1/4$, so $q_1 = 30$ and $q_2 = 30$.',
                'Check the market: $Q = 60$, so $P = 120 - 60 = 60$.',
                'Hence each firm earns $(60 - 30) \\times 30 = 900$.',
              ],
              answer: 'q₁ = q₂ = 30, Q = 60, P = 60, profit 900 per firm.',
            },
            {
              q: 'The two zero-cost firms of this lesson agree to split the monopoly output, each producing 30. Compute the profit from cheating, and the profit of each if both cheat to 45.',
              solution: [
                'Take the deal: at (30, 30), output is 60, the price is 60, and each earns $60 \\times 30 = 1800$.',
                'Check the cheat: the best response to 30 is 45, so output is 75, the price is 45, and cheating earns $45 \\times 45 = 2025$.',
                'Now, if both cheat to 45: output is 90, the price is 30, and each earns $30 \\times 45 = 1350$.',
                'Hence cheating pays only while the other firm honours it, and mutual cheating lands below the Cournot 1,600.',
              ],
              answer: 'Cheating alone earns 2,025 against 1,800; mutual cheating, 1,350 each.',
            },
            {
              q: 'Two firms with constant unit cost 20 sell an identical good facing the demand P = 120 − Q and compete on price. Find the equilibrium price, output, profits, and consumer surplus, and compare with the monopoly outcome.',
              solution: [
                'Take the Bertrand logic: any tie above the unit cost 20 is broken by undercutting, and no firm prices below cost.',
                'So both post $P = 20$, and output is $Q = 120 - 20 = 100$.',
                'Check profits: the margin is zero, so each firm earns nothing.',
                'Compute consumer surplus: $\\frac{1}{2} \\times (120 - 20) \\times 100 = 5000$.',
                'Compare with monopoly: a monopolist with cost 20 sets $120 - 2Q = 20$, so $Q = 50$ and $P = 70$, leaving buyers $\\frac{1}{2} \\times 50 \\times 50 = 1250$.',
                'Hence price competition moves 3,750 of surplus to buyers.',
              ],
              answer: 'P = 20, Q = 100, zero profits, consumer surplus 5,000 — against the monopoly price 70 and surplus 1,250.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'n identical firms with zero unit cost play Cournot on the demand P = 120 − Q. Show that each produces 120/(n + 1) and the price is 120/(n + 1), then evaluate both for n = 3.',
              solution: [
                'Take firm i, treating the combined output of the others, $Q_{-i}$, as fixed: profit is $(120 - q_i - Q_{-i}) q_i$.',
                'Now, the first-order condition is $120 - 2 q_i - Q_{-i} = 0$, so $q_i = (120 - Q_{-i})/2$.',
                'Impose symmetry: every firm produces the same $q$, so $Q_{-i} = (n - 1) q$.',
                'Substitute: $q = (120 - (n - 1) q)/2$, hence $(n + 1) q = 120$ and $q = 120/(n + 1)$.',
                'So output is $120 n/(n + 1)$ and price is $120/(n + 1)$; at n = 3, each firm produces 30, output is 90, the price is 30, and each earns $30 \\times 30 = 900$.',
                'Hence the margin falls from 60 under monopoly toward 0 as n grows.',
              ],
              answer:
                'Each firm produces 120/(n + 1) at a price of 120/(n + 1); with three firms, 30 each, Q = 90, P = 30, profit 900.',
            },
            {
              q: 'Firm 1 has zero unit cost and firm 2 has unit cost 12. Both face the demand P = 120 − Q and choose quantities simultaneously. Find the Cournot equilibrium and both profits.',
              solution: [
                'Take firm 1: with zero cost, the first-order condition gives $q_1 = 60 - q_2/2$ as in the lesson.',
                'Now, firm 2 has cost 12, so $120 - 2 q_2 - q_1 - 12 = 0$, giving $q_2 = 54 - q_1/2$.',
                'Substitute: $q_1 = 60 - (54 - q_1/2)/2 = 33 + q_1/4$, so $q_1 = 44$ and $q_2 = 54 - 22 = 32$.',
                'Check the market: $Q = 76$ and $P = 120 - 76 = 44$.',
                'Compute profits: firm 1 earns $44 \\times 44 = 1936$ and firm 2 earns $(44 - 12) \\times 32 = 1024$.',
                'Hence the cheaper firm produces more and earns nearly double.',
              ],
              answer: 'Firm 1 produces 44, firm 2 produces 32; Q = 76, P = 44; profits 1,936 and 1,024.',
              figures: [
                {
                  caption:
                    'Reaction functions with asymmetric costs: the line of firm 2 sits closer to the origin, and the crossing moves to (44, 32).',
                  svg: '<svg viewBox="0 0 420 342" width="100%" role="img" aria-label="Asymmetric Cournot reaction functions crossing at (44, 32)">\n  <rect x="0" y="0" width="420" height="342" fill="#ffffff"/>\n  <line x1="70" y1="290" x2="70" y2="24" stroke="#1e293b" stroke-width="1.8"/>\n  <polygon points="70,12 65,24 75,24" fill="#1e293b"/>\n  <line x1="70" y1="290" x2="392" y2="290" stroke="#1e293b" stroke-width="1.8"/>\n  <polygon points="402,290 390,285 390,295" fill="#1e293b"/>\n  <line x1="70" y1="26" x2="202" y2="290" stroke="#7c3aed" stroke-width="2.2"/>\n  <line x1="70" y1="171" x2="308" y2="290" stroke="#334155" stroke-width="2.2"/>\n  <line x1="167" y1="220" x2="167" y2="290" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 4"/>\n  <line x1="70" y1="220" x2="167" y2="220" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4 4"/>\n  <circle cx="167" cy="220" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/>\n  <text x="215" y="202" font-size="11.5" font-weight="600" fill="#dc2626">E (44, 32)</text>\n  <text x="108" y="84" font-size="10.5" font-weight="600" fill="#7c3aed">firm 1: q₁ = 60 − q₂/2</text>\n  <text x="258" y="250" font-size="10.5" font-weight="600" fill="#334155">firm 2: q₂ = 54 − q₁/2</text>\n  <line x1="66" y1="220" x2="74" y2="220" stroke="#1e293b" stroke-width="1.3"/>\n  <line x1="66" y1="26" x2="74" y2="26" stroke="#1e293b" stroke-width="1.3"/>\n  <text x="62" y="224" text-anchor="end" font-size="10.5" fill="#1e293b">32</text>\n  <text x="62" y="30" text-anchor="end" font-size="10.5" fill="#1e293b">120</text>\n  <line x1="167" y1="286" x2="167" y2="294" stroke="#1e293b" stroke-width="1.3"/>\n  <line x1="202" y1="286" x2="202" y2="294" stroke="#1e293b" stroke-width="1.3"/>\n  <text x="167" y="306" text-anchor="middle" font-size="10.5" fill="#1e293b">44</text>\n  <text x="202" y="306" text-anchor="middle" font-size="10.5" fill="#1e293b">60</text>\n  <text x="392" y="328" text-anchor="end" font-size="10.5" fill="#1e293b">q₁ (units)</text>\n  <text transform="translate(20 158) rotate(-90)" text-anchor="middle" font-size="10.5" fill="#1e293b">q₂ (units)</text>\n</svg>',
                },
              ],
            },
            {
              q: 'A consultant claims that a market with exactly two sellers will price at marginal cost, because two firms are enough for competition. Evaluate the claim with both models of this lesson.',
              solution: [
                'Split the claim: it is exactly true in Bertrand and false in Cournot.',
                'Take Bertrand: with identical goods, ample capacity, and one-shot price setting, price falls to marginal cost.',
                'Take Cournot: the same two firms, choosing quantities, price at 40, above the zero cost, and earn 1,600 each.',
                'Check the missing assumptions: capacity limits stop the undercutter from serving everyone; differentiation blunts the cut; repetition brings the price war of tomorrow into play.',
                'Hence two firms are enough only in the knife-edge Bertrand environment — the strategic variable and the conditions decide, not the headcount.',
              ],
              answer:
                'The claim holds only for one-shot Bertrand competition with identical goods and ample capacity; under Cournot, the same duopoly prices above marginal cost.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'micro-the-stackelberg-leader',
  number: '7.3',
  title: 'The Stackelberg Leader',
  concepts: [
    'sequential quantity competition',
    'backward induction',
    'the Stackelberg equilibrium',
    'first-mover advantage',
    'commitment and credibility',
    'residual demand',
    'isoprofit tangency',
    'Stackelberg warfare',
  ],
  objectives: [
    'Derive the follower\'s best response and the leader\'s optimal output on the demand curve P = 120 − Q',
    'Compute the full Stackelberg equilibrium and compare it with Cournot in outputs, price and profit',
    'Explain why credible commitment, not timing alone, is what makes leadership profitable',
    'Recognise when the first-mover advantage fails: both firms leading, reversible moves, unjustified timing',
  ],
  prerequisites: ['micro-cournot-and-bertrand'],
  blocks: [
    { kind: 'heading', text: 'From Simultaneous Moves to a Sequence' },
    {
      kind: 'para',
      text: 'In Lesson 7.2 the duopolists chose quantities at the same moment: neither could react to the other, so each maximised profit against a belief that had to be correct in equilibrium. On $P = 120 - Q$ with zero costs, the Cournot game left each firm selling 40 units at a price of 40, for a profit of $40 \\times 40 = 1600$ each.',
    },
    {
      kind: 'para',
      text: 'This lesson changes exactly one rule. The firms still sell an identical product, still face $P = 120 - Q$, and still have zero costs — but **firm 1 now chooses its quantity first**, and firm 2 watches that choice before choosing its own. Timing becomes a strategic variable: whoever moves first, and is believed, can shape the rival\'s reply instead of guessing it.',
    },
    {
      kind: 'para',
      text: 'The stakes are concrete. By the end of the lesson the first mover sells 60 units at a profit of 1,800 — half as much again as its Cournot self — while the second mover is squeezed to 30 units and 900. Nothing about costs or demand has changed; the order of play alone is worth 200 to the leader and costs the follower 700.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Heinrich von Stackelberg, 1934',
      text: 'The leader–follower model is due to the German economist Heinrich von Stackelberg, set out in his 1934 book Marktform und Gleichgewicht. He wanted a general grammar of market structure; the quantity leader who anticipates its rival is the piece that survived.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Stackelberg duopoly',
      text: 'A quantity duopoly is said to be a **Stackelberg duopoly** if one firm, the **leader**, chooses its output irreversibly before the other firm, the **follower**, which observes that output before choosing its own. Thus, the follower\'s quantity is a function of the leader\'s, $q_2 = f(q_1)$, chosen only after $q_1$ is known.',
    },
    { kind: 'heading', text: 'The Follower\'s Problem' },
    {
      kind: 'para',
      text: 'Sequential games are solved from the end backwards, and the recipe is short:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'decimal',
      items: [
        'Solve the last mover\'s problem for every action the earlier mover might take; the answer is the last mover\'s reaction function.',
        'Substitute that reaction function into the earlier mover\'s profit.',
        'Optimise the earlier move, then read the actual reply back off the reaction function.',
      ],
    },
    {
      kind: 'para',
      text: 'The follower moves last, so start there. By the time firm 2 chooses, firm 1\'s $q_1$ units are already on the market — a fact, not a guess. So the follower\'s problem is exactly the one a Cournot duopolist faces, and the derivation below is the Lesson 7.2 best response worked once more. What changes is its status: in Cournot it repaired a guess; here it is a machine the leader can operate.',
    },
    {
      kind: 'derivation',
      title: 'The follower\'s best response',
      statement: 'Derive the follower\'s optimal reply to any observed leader output $q_1$ on the demand curve $P = 120 - Q$ with zero costs.',
      steps: [
        {
          label: 'Write the follower profit',
          formula: '\\pi_2 = (120 - q_1 - q_2)\\, q_2',
          explanation: 'The observed $q_1$ is a fixed number to the follower; only $q_2$ is a choice.',
        },
        {
          label: 'Expand the revenue',
          formula: '\\pi_2 = (120 - q_1)q_2 - q_2^2',
          explanation: 'The follower is a monopolist on the demand left over after the leader sells.',
        },
        {
          label: 'Set marginal revenue to zero',
          formula: '\\frac{\\partial \\pi_2}{\\partial q_2} = 120 - q_1 - 2q_2 = 0',
          explanation: 'Marginal cost is zero, so marginal revenue is set to zero.',
        },
        {
          label: 'Solve for the reply',
          formula: 'q_2 = \\frac{120 - q_1}{2}',
          explanation: 'The reply schedule slopes downward: each extra leader unit removes half a follower unit.',
        },
      ],
      result: 'The follower\'s best response is $q_2 = (120 - q_1)/2$ — the Cournot reaction function, now used as a decision rule after the leader moves.',
    },
    {
      kind: 'para',
      text: 'Notice what the follower cannot do: undo $q_1$. If the leader has shipped 60 units and the reply schedule says sell 30, then 30 is genuinely the follower\'s best move — the follower is not weak, only late.',
    },
    { kind: 'heading', text: 'The Leader\'s Problem: Commit With the Reply in Mind' },
    {
      kind: 'para',
      text: 'The leader does not maximise against a fixed rival output, as in Cournot. It chooses $q_1$ knowing the rule the follower will apply afterwards, and substitutes that rule into its own revenue before maximising — optimising **over** the follower\'s reaction, not around it.',
    },
    {
      kind: 'para',
      text: 'Every unit the leader commits has two effects on its profit: it adds a unit of sales, and it removes half a unit from the follower\'s reply, which props up the price. A Cournot player feels only the first effect, since it takes the rival\'s output as fixed. The leader internalises both — the entire source of its advantage.',
    },
    {
      kind: 'derivation',
      title: 'The leader\'s profit-maximising output',
      statement: 'Derive the leader\'s optimal committed output on $P = 120 - Q$ with zero costs, then compute the full equilibrium — every step shown.',
      steps: [
        {
          label: 'Substitute the reply into price',
          formula: 'P = 120 - q_1 - \\frac{120 - q_1}{2} = 60 - \\frac{q_1}{2}',
          explanation: 'The follower\'s reply follows the leader\'s choice, and the price clears the market — this is the demand curve the leader really faces.',
        },
        {
          label: 'Write the leader revenue',
          formula: 'R_1 = \\left(120 - q_1 - \\frac{120 - q_1}{2}\\right) q_1',
          explanation: 'The follower\'s reply sits inside the bracket; with zero costs, revenue is profit.',
        },
        {
          label: 'Simplify the bracket',
          formula: 'R_1 = \\left(60 - \\frac{q_1}{2}\\right) q_1 = 60q_1 - \\frac{q_1^2}{2}',
          explanation: 'The leader now maximises over a demand curve of its own making.',
        },
        {
          label: 'Set marginal revenue to zero',
          formula: '\\frac{dR_1}{dq_1} = 60 - q_1 = 0',
          explanation: 'Marginal cost is zero, so marginal revenue is set to zero.',
        },
        {
          label: 'Solve for the leader output',
          formula: 'q_1 = 60',
          explanation: 'The leader commits to 60 units — the monopoly quantity on this demand.',
        },
        {
          label: 'Feed the answer back to the follower',
          formula: 'q_2 = \\frac{120 - 60}{2} = 30',
          explanation: 'The follower runs its Cournot arithmetic on 60 and chooses 30.',
        },
        {
          label: 'Compute the market outcome',
          formula: 'Q = 60 + 30 = 90, \\qquad P = 120 - 90 = 30',
          explanation: 'Total output and the clearing price follow immediately.',
        },
        {
          label: 'Compute both profits',
          formula: '\\pi_1 = 30 \\times 60 = 1800, \\qquad \\pi_2 = 30 \\times 30 = 900',
          explanation: 'With zero costs, each profit is price times own quantity.',
        },
      ],
      result: 'The Stackelberg equilibrium is $q_1 = 60$, $q_2 = 30$, $Q = 90$, $P = 30$, with $\\pi_1 = 1800$ and $\\pi_2 = 900$: the leader earns exactly twice the follower.',
    },
    {
      kind: 'equation',
      latex: 'R_1 = \\left(120 - q_1 - \\frac{120 - q_1}{2}\\right) q_1',
      note: 'The leader\'s revenue with the follower\'s reply folded inside the bracket — the single substitution that separates Stackelberg from Cournot.',
    },
    {
      kind: 'formula',
      name: 'Follower\'s best response (general linear form)',
      latex: 'q_2 = \\frac{a - c - b q_1}{2b}',
      note: 'Demand $P = a - bQ$ with marginal cost $c$; the leader must anticipate this reply before choosing.',
    },
    {
      kind: 'formula',
      name: 'Stackelberg outputs (linear demand, constant cost)',
      latex: 'q_1 = \\frac{a-c}{2b}, \\qquad q_2 = \\frac{a-c}{4b}',
      note: 'With $a = 120$, $b = 1$, $c = 0$ this gives 60 and 30.',
    },
    {
      kind: 'formula',
      name: 'Stackelberg profits',
      latex: '\\pi_1 = \\frac{(a-c)^2}{8b}, \\qquad \\pi_2 = \\frac{(a-c)^2}{16b}',
      note: 'Identical costs make the leader\'s profit exactly double the follower\'s.',
    },
    {
      kind: 'para',
      text: 'Pause on the leader\'s number: 60 units is more than the 40 a Cournot duopolist sells on this curve — in fact it is exactly the monopoly quantity. That is no accident: the follower retreats half a unit for every unit the leader adds, so the leader faces the flatter residual demand $P = 60 - q_1/2$, whose best point lands at 60. The leader deliberately produces beyond its simultaneous-move instinct; the follower\'s retreat pays for it.',
    },
    { kind: 'heading', text: 'The Solution on the Reaction Map' },
    {
      kind: 'para',
      text: 'The figure below replays the solution on the best-response diagram of Lesson 7.2. The orange line is the follower\'s reaction function $q_2 = (120 - q_1)/2$ — for the leader, a menu rather than a guess. The green curve is the leader\'s isoprofit contour for 1,600; it peaks exactly at the Cournot point, as far as a simultaneous mover can climb.',
    },
    {
      kind: 'para',
      text: 'The red curve is the leader\'s isoprofit for 1,800. Moving along the orange line away from the Cournot point, the leader\'s profit climbs — 1,600 at $(40, 40)$, 1,750 halfway — and reaches 1,800 where the red contour just touches the reply line: a tangency at $(60, 30)$. That touch is the optimum; on either side the line sits back above the contour, in worse profit.',
    },
    {
      kind: 'figure',
      caption: 'The Stackelberg solution on the best-response map. The orange line is the follower\'s reply q₂ = (120 − q₁)/2; the green and red curves are the leader\'s isoprofit contours for 1,600 and 1,800. At the Cournot point (40, 40) the leader sits at the peak of its 1,600 contour — the best a simultaneous mover can do. Sliding down the orange line reaches the tangency at (60, 30), where the 1,800 contour just touches the reply line: the Stackelberg equilibrium, and the follower\'s response is read off the same line. The dashed teal line is the leader\'s own Cournot reaction function.',
      svg: '<svg viewBox="0 0 640 444" role="img" aria-label="Best-response diagram of the Stackelberg equilibrium" font-family="sans-serif"><g stroke="#94a3b8" stroke-width="1.2" opacity="0.35"><line x1="170" y1="40" x2="170" y2="350"/><line x1="250" y1="40" x2="250" y2="350"/><line x1="330" y1="40" x2="330" y2="350"/><line x1="410" y1="40" x2="410" y2="350"/><line x1="490" y1="40" x2="490" y2="350"/><line x1="90" y1="270" x2="570" y2="270"/><line x1="90" y1="190" x2="570" y2="190"/><line x1="90" y1="110" x2="570" y2="110"/></g><path d="M 250 350 L 250 190 L 90 190" fill="none" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M 330 350 L 330 230 L 90 230" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M 151 350 L 158 314 L 170 270 L 190 226 L 210 203 L 230 193 L 250 190 L 270 192 L 290 198 L 310 206 L 330 217 L 350 228 L 370 241 L 410 270 L 450 301 L 490 334 L 509 350" fill="none" stroke="#2563eb" stroke-width="2.2"/><path d="M 160 350 L 166 325 L 170 310 L 190 258 L 210 230 L 230 216 L 250 210 L 270 210 L 290 214 L 310 221 L 330 230 L 350 241 L 370 253 L 410 280 L 450 310 L 490 342 L 500 350" fill="none" stroke="#dc2626" stroke-width="2.4"/><line x1="90" y1="110" x2="570" y2="350" stroke="#d97706" stroke-width="2.6"/><line x1="210" y1="110" x2="322" y2="334" stroke="#334155" stroke-width="2" stroke-dasharray="7 5"/><circle cx="250" cy="190" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><circle cx="330" cy="230" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><g stroke="#1e293b" stroke-width="1.6"><line x1="90" y1="350" x2="575" y2="350"/><line x1="90" y1="350" x2="90" y2="36"/></g><polygon points="575,344 587,350 575,356" fill="#1e293b"/><polygon points="84,38 90,26 96,38" fill="#1e293b"/><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="170" y="366">20</text><text x="250" y="366" fill="#2563eb">40</text><text x="330" y="366" fill="#dc2626">60</text><text x="410" y="366">80</text><text x="490" y="366">100</text><text x="80" y="114" text-anchor="end">60</text><text x="80" y="194" text-anchor="end" fill="#2563eb">40</text><text x="80" y="234" text-anchor="end" fill="#dc2626">30</text><text x="80" y="274" text-anchor="end">20</text></g><text x="245" y="388" font-size="11.5" fill="#2563eb" text-anchor="middle">Cournot: (40, 40)</text><text x="345" y="408" font-size="11.5" fill="#dc2626" text-anchor="middle">Stackelberg: (60, 30)</text><text x="330" y="432" font-size="11" fill="#1e293b" text-anchor="middle">q₁ (leader\'s output, units)</text><text x="26" y="220" font-size="11" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 220)">q₂ (follower\'s output, units)</text><rect x="402" y="42" width="172" height="88" rx="6" fill="#e2e8f0" stroke="#d97706" stroke-width="1.4"/><line x1="412" y1="58" x2="436" y2="58" stroke="#d97706" stroke-width="2.6"/><text x="442" y="62" font-size="10.5" fill="#1e293b">Follower\'s best response</text><line x1="412" y1="76" x2="436" y2="76" stroke="#334155" stroke-width="2" stroke-dasharray="6 4"/><text x="442" y="80" font-size="10.5" fill="#1e293b">Leader\'s best response</text><line x1="412" y1="94" x2="436" y2="94" stroke="#dc2626" stroke-width="2.4"/><text x="442" y="98" font-size="10.5" fill="#1e293b">Leader isoprofit 1,800</text><line x1="412" y1="112" x2="436" y2="112" stroke="#2563eb" stroke-width="2.2"/><text x="442" y="116" font-size="10.5" fill="#1e293b">Leader isoprofit 1,600</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the two points against the axes: the leader rises from 40 to 60, the follower falls from 40 to 30. The leader does not grow the market — output only rises from 80 to 90 — it takes share. And the dashed teal line shows how far it strays from simultaneous-move logic: the equilibrium sits well right of its own reaction function.',
    },
    { kind: 'heading', text: 'Pricing the First-Mover Advantage' },
    {
      kind: 'para',
      text: 'Now put money on the timing. The table lines up monopoly, Cournot and Stackelberg on the same demand curve, with perfect competition as the benchmark row.',
    },
    {
      kind: 'table',
      caption: 'Four market outcomes on the demand curve P = 120 − Q (zero costs)',
      head: ['Outcome', 'q₁', 'q₂', 'Q', 'P', 'π₁', 'π₂'],
      rows: [
        ['Monopoly (single firm)', '60', '—', '60', '60', '3,600', '—'],
        ['Cournot (simultaneous)', '40', '40', '80', '40', '1,600', '1,600'],
        ['Stackelberg (firm 1 leads)', '60', '30', '90', '30', '1,800', '900'],
        ['Perfect competition', '—', '—', '120', '0', '0', '0'],
      ],
    },
    {
      kind: 'para',
      text: 'Now the comparison this lesson is named for. Against the Cournot benchmark of 1,600 each, the leader gains **200** by moving first, while the follower loses **700** by moving second. The leader produces half as much again as its simultaneous self — 60 against 40 — and earns exactly twice the follower\'s profit. Modest for the winner, brutal for the loser.',
    },
    {
      kind: 'para',
      text: 'The market as a whole moves towards competition: output rises from 80 to 90, price falls from 40 to 30, and on every column the Stackelberg row sits between Cournot and the benchmark. Consumers are the quiet winners — the worked example makes the welfare arithmetic exact.',
    },
    {
      kind: 'example',
      title: 'Price the move from Cournot to Stackelberg for consumers and industry',
      steps: [
        'Take each outcome\'s price and quantity, with the demand intercept at 120.',
        'Under Cournot, $P = 40$ and $Q = 80$, so consumer surplus is the demand triangle $\\frac{1}{2} \\times 80 \\times (120 - 40) = 3200$, and industry profit is $1600 + 1600 = 3200$.',
        'Under Stackelberg, $P = 30$ and $Q = 90$, so consumer surplus is $\\frac{1}{2} \\times 90 \\times (120 - 30) = 4050$, and industry profit is $1800 + 900 = 2700$.',
        'Compare: consumers gain 850, the industry loses 500, and total surplus rises from 6400 to 6750.',
        'Hence the leadership fight raises total surplus by 350 — consumers gain more than the industry gives up.',
      ],
      answer: 'Consumers gain 850, industry profit falls by 500, total surplus rises by 350.',
    },
    {
      kind: 'table',
      caption: 'Welfare on the same demand curve (consumer surplus + industry profit = total surplus)',
      head: ['Outcome', 'P', 'Q', 'Consumer surplus', 'Industry profit', 'Total surplus'],
      rows: [
        ['Monopoly', '60', '60', '1,800', '3,600', '5,400'],
        ['Cournot', '40', '80', '3,200', '3,200', '6,400'],
        ['Stackelberg', '30', '90', '4,050', '2,700', '6,750'],
        ['Perfect competition', '0', '120', '7,200', '0', '7,200'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the first move is worth',
      text: 'Moving first transfers 700 away from the follower: 200 stays with the leader, the industry keeps 500 less, consumers gain 850. Total surplus rises by 350 — the leader\'s advantage is mostly a tax on the follower, and the market edges closer to competition.',
    },
    {
      kind: 'para',
      text: 'The figure below puts all three structures on one demand line. Walking down it: a monopolist stops at $Q = 60$; a simultaneous rival pushes output to 80 and price to 40; a committed leader pushes output to 90 and price to 30. Industry profit falls 3,600, then 3,200, then 2,700, while consumer surplus climbs at every step.',
    },
    {
      kind: 'figure',
      caption: 'Monopoly, Cournot and Stackelberg on the single demand line P = 120 − Q. Each point carries its quantity, price and profits: the monopolist (60, 60) earns 3,600; the Cournot pair (80, 40) earn 1,600 each; the Stackelberg leader (90, 30) earns 1,800 and its follower 900. Notice the pattern: down the line, output rises, price falls, industry profit shrinks and consumer surplus grows; the open circle marks the competitive benchmark (Q = 120, P = 0).',
      svg: '<svg viewBox="0 0 640 400" role="img" aria-label="Monopoly, Cournot and Stackelberg outcomes on one demand line" font-family="sans-serif"><path d="M 90 220 L 330 220 L 330 340" fill="none" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M 90 260 L 410 260 L 410 340" fill="none" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M 90 280 L 450 280 L 450 340" fill="none" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 4"/><path d="M 90 100 L 570 340" fill="none" stroke="#d97706" stroke-width="2.6"/><circle cx="330" cy="220" r="5" fill="#334155" stroke="#ffffff" stroke-width="1.5"/><circle cx="410" cy="260" r="5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><circle cx="450" cy="280" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><circle cx="570" cy="340" r="4.5" fill="#ffffff" stroke="#64748b" stroke-width="2"/><g stroke="#1e293b" stroke-width="1.6"><line x1="90" y1="340" x2="575" y2="340"/><line x1="90" y1="340" x2="90" y2="84"/></g><polygon points="575,334 587,340 575,346" fill="#1e293b"/><polygon points="84,86 90,74 96,86" fill="#1e293b"/><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="90" y="358">0</text><text x="330" y="358" fill="#334155">60</text><text x="410" y="358" fill="#2563eb">80</text><text x="450" y="358" fill="#dc2626">90</text><text x="570" y="358">120</text><text x="80" y="104" text-anchor="end">120</text><text x="80" y="224" text-anchor="end" fill="#334155">60</text><text x="80" y="264" text-anchor="end" fill="#2563eb">40</text><text x="80" y="284" text-anchor="end" fill="#dc2626">30</text></g><text x="240" y="148" font-size="11" fill="#1e293b" text-anchor="middle" transform="rotate(26.57 240 148)">Demand: P = 120 − Q</text><rect x="384" y="112" width="200" height="34" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/><line x1="388" y1="146" x2="336" y2="215" stroke="#334155" stroke-width="1.4" stroke-dasharray="4 4"/><text x="484" y="126" font-size="11" fill="#1e293b" text-anchor="middle">Monopoly: Q = 60, P = 60</text><text x="484" y="140" font-size="10.5" fill="#1e293b" text-anchor="middle">industry profit = 3,600</text><rect x="384" y="156" width="200" height="34" rx="5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.4"/><line x1="410" y1="190" x2="410" y2="254" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 4"/><text x="484" y="170" font-size="11" fill="#1e293b" text-anchor="middle">Cournot: Q = 80, P = 40</text><text x="484" y="184" font-size="10.5" fill="#1e293b" text-anchor="middle">profit = 1,600 per firm</text><rect x="384" y="200" width="200" height="34" rx="5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.4"/><line x1="450" y1="234" x2="450" y2="274" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 4"/><text x="484" y="214" font-size="11" fill="#1e293b" text-anchor="middle">Stackelberg: Q = 90, P = 30</text><text x="484" y="228" font-size="10.5" fill="#1e293b" text-anchor="middle">profit 1,800 leader · 900 follower</text><text x="300" y="388" font-size="11" fill="#1e293b" text-anchor="middle">Q (market output, units)</text><text x="26" y="210" font-size="11" fill="#1e293b" text-anchor="middle" transform="rotate(-90 26 210)">P (price per unit)</text><text x="560" y="376" font-size="10.5" fill="#64748b" text-anchor="end">competitive benchmark: P = 0</text></svg>',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style drill',
      text: 'Exam-style items here usually give a demand curve such as P = a − bQ, sometimes with a marginal cost, and ask for the equilibrium and the profit comparison. Carry the trio q₁ = (a − c)/2b, q₂ = (a − c)/4b and the 2:1 profit ratio, with the Cournot benchmark (a − c)/3b one line away.',
    },
    { kind: 'heading', text: 'Where the Power Comes From: Commitment' },
    {
      kind: 'para',
      text: 'Why does the leader not simply change its mind? Because the analysis assumed it cannot. The committed 60 is **not** the leader\'s best response to the follower\'s 30 — the check below puts the static best response at 45. If the leader could quietly cut back toward 45, the follower would foresee the cut, stop replying 30, and the outcome would unravel to Cournot. The 200 premium survives only while 60 is genuinely stuck.',
    },
    {
      kind: 'example',
      title: 'Is the leader\'s 60 units a best response to the follower\'s 30?',
      steps: [
        'Take the follower\'s reply as fixed: $q_2 = 30$ units.',
        'Write firm 1\'s static best response: $q_1 = (120 - q_2)/2$.',
        'Substitute the 30: $q_1 = (120 - 30)/2 = 45$.',
        'Compare: the committed output 60 exceeds the best response 45 by 15 units.',
        'So, if revision were possible the leader would cut back — which is exactly why the follower would never believe 60 without commitment.',
        'Hence 60 is not a static best response; it is held in place by commitment alone.',
      ],
      answer: 'The static best response is 45 units; the 60 stands only because it cannot be undone.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Commitment',
      text: 'A move is said to be a **commitment** if it is visible to the rival, hard to reverse, and made before the rival decides. Thus, a committed quantity changes what the follower believes, and so changes its optimal reply.',
    },
    {
      kind: 'para',
      text: 'For example, genuine commitment devices are physical or contractual, not rhetorical:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'a production line or factory whose capacity cannot quietly be switched off;',
        'a long-term supply contract with penalties for shortfall;',
        'a public output announcement staked on the firm\'s reputation.',
      ],
    },
    {
      kind: 'para',
      text: 'The same logic powers **entry deterrence**. An incumbent facing a likely entrant can invest in capacity before entry; once the plant exists, the entrant must treat it as given, and its best reply shrinks. Avinash Dixit formalised this capacity-as-commitment argument in work published in 1979 and 1980: the incumbent may deliberately build beyond the monopoly level, because the threat of the extra output — not the output itself — does the work. Exercise 6 works a clean numerical case.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Moving first is not being big',
      text: 'The model rewards whoever can credibly commit first — not the larger firm, the older firm, or the famous brand. Before using Stackelberg numbers, ask what exactly stops the leader from revising. If the honest answer is nothing, you are looking at Cournot behaviour with Stackelberg labels.',
    },
    { kind: 'heading', text: 'The Honest Limits of Leadership' },
    {
      kind: 'para',
      text: 'What if both firms demand the leader\'s chair? Each commits to the promised 60 units, output hits $Q = 120$, price collapses to zero, and both earn nothing. This is the **Stackelberg warfare** outcome: both would happily return to Cournot\'s 1,600 each, but neither can credibly shrink first, so the leadership premium is destroyed rather than shared. Exercise 5 computes it.',
    },
    {
      kind: 'para',
      text: 'The deeper lesson: the timing structure is a modelling claim and must be argued, not assumed. Here firm 1 moved first because we said so. In an application you must say what makes sequencing true — capacity built earlier, contracts signed earlier, a licence granted earlier — and verify the move really is irreversible.',
    },
    {
      kind: 'para',
      text: 'One honest boundary: the first-mover advantage is a quantity result. Under price competition with differentiated products the advantage can reverse, and a second mover can come out ahead. Committing early pays when the strategic variable is quantity; it is not a law of nature.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Stackelberg model',
          def: 'A duopoly model in which one firm chooses its quantity before the other; the leader anticipates the follower\'s reply.',
        },
        {
          term: 'Leader',
          def: 'The firm that commits to its quantity first, optimising over the rival\'s reaction function rather than a fixed rival output.',
        },
        {
          term: 'Follower',
          def: 'The firm that moves second and best-responds to the leader\'s observed output; its optimal reply is the Cournot reaction function.',
        },
        {
          term: 'First-mover advantage',
          def: 'The extra profit a firm earns by committing before its rival; on P = 120 − Q it is the leader\'s 1,800 against the follower\'s 900.',
        },
        {
          term: 'Backward induction',
          def: 'Solving a sequential game from the end: derive the last mover\'s reaction, then optimise the earlier move knowing it.',
        },
        {
          term: 'Residual demand',
          def: 'The demand curve one firm effectively faces once the rival\'s output is accounted for.',
        },
        {
          term: 'Isoprofit contour',
          def: 'The set of output pairs giving one firm a fixed profit; the Stackelberg optimum is the tangency of the leader\'s isoprofit with the follower\'s reaction line.',
        },
        {
          term: 'Commitment',
          def: 'A move that is visible, costly or impossible to reverse, and made before the rival decides.',
        },
        {
          term: 'Entry deterrence',
          def: 'An incumbent\'s strategic investment, such as capacity built before entry, that shrinks an entrant\'s profitable scale.',
        },
        {
          term: 'Stackelberg warfare',
          def: 'The breakdown when both firms insist on the leader role: outputs pile up, price collapses toward marginal cost, and both earn less than under Cournot.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In the Stackelberg model the follower\'s best response is the same reaction function as in Cournot. Why?',
          options: [
            'Because the follower moves before the leader',
            'Because the follower observes the leader\'s output and maximises against it as fixed — exactly the Cournot problem',
            'Because the two firms collude on total output',
            'Because marginal cost is zero',
          ],
          answer: 1,
          explain: 'Moving last, the follower treats q₁ as known, so its maximisation is literally the Cournot one. The follower moving first is false by definition; there is no collusion in the model; and zero cost only sets the marginal condition to zero.',
        },
        {
          q: 'On the demand curve P = 120 − Q with zero costs, the Stackelberg leader commits to',
          options: ['30 units', '40 units', '60 units', '90 units'],
          answer: 2,
          explain: 'The leader maximises on the residual demand P = 60 − q₁/2, whose marginal revenue 60 − q₁ vanishes at 60. The 40 is the Cournot answer, 30 is the follower\'s reply, and 90 is total market output.',
        },
        {
          q: 'With identical costs, the Stackelberg leader\'s profit is',
          options: [
            'equal to the follower\'s',
            'half the follower\'s',
            'double the follower\'s',
            'four times the follower\'s',
          ],
          answer: 2,
          explain: 'The profits are 1,800 and 900 — exactly 2:1, which the general results π₁ = (a − c)²/8b and π₂ = (a − c)²/16b make automatic. The other ratios would need cost asymmetries the model does not have.',
        },
        {
          q: 'The leader commits to 60 units even though 45 would be its best response to the follower\'s 30. The right explanation is',
          options: [
            'the leader has made an arithmetic error',
            '60 is chosen for its effect on the follower — it pushes the reply down to 30 — and only commitment makes that stick',
            '60 maximises revenue while ignoring the follower',
            'the follower cannot observe the leader\'s output',
          ],
          answer: 1,
          explain: 'Choosing 60 moves the follower down the reply line to 30; the leader internalises that induced contraction, which a simultaneous player cannot. So 60 is no error — cutting to 45 would invite the follower to expand again. And the follower does observe q₁; that observation is the source of the whole effect.',
        },
        {
          q: 'Two firms on P = 120 − Q both insist on the leader role and each commits to 60 units. The outcome is',
          options: [
            'the Stackelberg split, with profits 1,800 and 900',
            'the Cournot equilibrium, with profits 1,600 each',
            'price 0 and zero profit for both — Stackelberg warfare',
            'the monopoly outcome, with profit 3,600',
          ],
          answer: 2,
          explain: 'Total output is 60 + 60 = 120, which clears the market only at P = 0, so each firm earns zero — worse than Cournot. The Stackelberg split needs one committed leader and one responder; the other outcomes belong to different timing structures.',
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
              q: 'Demand is $P = 90 - Q$, zero costs, and firm 1 is the Stackelberg leader. Find both outputs, the price, both profits, and check that the leader earns exactly twice the follower.',
              solution: [
                'Split the game: start with the follower\'s reply.',
                'Take the follower\'s problem, $\\pi_2 = (90 - q_1 - q_2)q_2$, which gives the reply $q_2 = (90 - q_1)/2$.',
                'Now, substitute the reply into price: $P = 90 - q_1 - (90 - q_1)/2 = 45 - q_1/2$.',
                'So, the leader\'s revenue is $R_1 = (45 - q_1/2)q_1 = 45q_1 - q_1^2/2$.',
                'Set marginal revenue to zero: $45 - q_1 = 0$, hence $q_1 = 45$.',
                'Take the follower\'s reply next: $q_2 = (90 - 45)/2 = 22.5$, so $Q = 67.5$ and $P = 90 - 67.5 = 22.5$.',
                'Check the profits: $\\pi_1 = 22.5 \\times 45 = 1012.5$ and $\\pi_2 = 22.5 \\times 22.5 = 506.25$ — exactly half, as the theory promises.',
              ],
              answer: 'q₁ = 45, q₂ = 22.5, P = 22.5, π₁ = 1,012.5, π₂ = 506.25',
            },
            {
              q: 'Keep the demand curve $P = 120 - Q$, but both firms now have constant marginal cost $c = 20$. Firm 1 leads. Find the Stackelberg equilibrium.',
              solution: [
                'Take the follower\'s problem with cost: $\\pi_2 = (100 - q_1 - q_2)q_2$, so the reply is $q_2 = (100 - q_1)/2$.',
                'Now, substitute into the leader\'s price: $P = 120 - q_1 - (100 - q_1)/2 = 70 - q_1/2$.',
                'So, the leader\'s profit is $\\pi_1 = (70 - q_1/2 - 20)q_1 = (50 - q_1/2)q_1$.',
                'Differentiate: $50 - q_1 = 0$, hence $q_1 = 50$.',
                'Take the reply: $q_2 = (100 - 50)/2 = 25$, so $Q = 75$ and $P = 120 - 75 = 45$.',
                'Check: $\\pi_1 = (45 - 20) \\times 50 = 1250$ and $\\pi_2 = (45 - 20) \\times 25 = 625$.',
              ],
              answer: 'q₁ = 50, q₂ = 25, P = 45, π₁ = 1,250, π₂ = 625',
            },
            {
              q: 'Verify algebraically that at the Stackelberg point $(60, 30)$ on $P = 120 - Q$ the leader\'s isoprofit contour is tangent to the follower\'s reaction line.',
              solution: [
                'Write the leader\'s isoprofit through the point: $(120 - q_1 - q_2)q_1 = 1800$.',
                'Rearrange for $q_2$: $q_2 = 120 - q_1 - 1800/q_1$.',
                'Differentiate: $dq_2/dq_1 = -1 + 1800/q_1^2$, which at $q_1 = 60$ gives $-1 + 1800/3600 = -1/2$.',
                'Compare with the reply line $q_2 = (120 - q_1)/2$, whose slope is $-1/2$ everywhere.',
                'Hence both curves have slope −1/2 at $(60, 30)$ — the tangency the diagram draws.',
              ],
              answer: 'Both slopes equal −1/2 at q₁ = 60: the isoprofit is tangent to the reaction line.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Demand is $P = 240 - 2Q$ with zero costs. Find the Stackelberg equilibrium and the Cournot equilibrium, and measure the first-mover advantage.',
              solution: [
                'Split the game: the follower\'s reply is $q_2 = (240 - 2q_1)/4 = 60 - q_1/2$.',
                'Now, substitute into price: $P = 240 - 2(q_1 + 60 - q_1/2) = 120 - q_1$.',
                'So, leader revenue is $R_1 = (120 - q_1)q_1$, and marginal revenue $120 - 2q_1$ vanishes at $q_1 = 60$.',
                'Take the reply: $q_2 = 60 - 30 = 30$, so $Q = 90$ and $P = 240 - 180 = 60$.',
                'Check profits: $\\pi_1 = 60 \\times 60 = 3600$ and $\\pi_2 = 60 \\times 30 = 1800$.',
                'Take Cournot next: symmetry gives $q = 60 - q/2$, so $q = 40$ each, $Q = 80$, $P = 240 - 160 = 80$, and each earns $80 \\times 40 = 3200$.',
                'Hence the leader gains 400 and the follower loses 1,400 against Cournot.',
              ],
              answer:
                'Stackelberg: q₁ = 60, q₂ = 30, P = 60, π₁ = 3,600, π₂ = 1,800. Cournot: 40 each, P = 80, π = 3,200 each. The leader gains 400; the follower loses 1,400.',
              figures: [
                {
                  caption: 'The Cournot and Stackelberg equilibria on the demand curve P = 240 − 2Q: Cournot at (80, 80), Stackelberg at (90, 60).',
                  svg: '<svg viewBox="0 0 340 262" role="img" aria-label="Cournot and Stackelberg points on the demand curve P = 240 minus 2Q" font-family="sans-serif"><path d="M 40 144 L 216 144 L 216 200" fill="none" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M 40 158 L 238 158 L 238 200" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 4"/><path d="M 139 95 L 304 200" fill="none" stroke="#d97706" stroke-width="2.2"/><circle cx="216" cy="144" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.4"/><circle cx="238" cy="158" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.4"/><g stroke="#1e293b" stroke-width="1.4"><line x1="40" y1="200" x2="315" y2="200"/><line x1="40" y1="200" x2="40" y2="84"/></g><polygon points="315,195 325,200 315,205" fill="#1e293b"/><polygon points="35,86 40,76 45,86" fill="#1e293b"/><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="172" y="214">60</text><text x="216" y="214" fill="#2563eb">80</text><text x="238" y="214" fill="#dc2626">90</text><text x="304" y="214">120</text><text x="34" y="119" text-anchor="end">120</text><text x="34" y="148" text-anchor="end" fill="#2563eb">80</text><text x="34" y="162" text-anchor="end" fill="#dc2626">60</text></g><text x="190" y="112" font-size="10.5" fill="#1e293b" text-anchor="middle" transform="rotate(32.5 190 112)">P = 240 − 2Q</text><text x="177" y="232" font-size="10.5" fill="#1e293b" text-anchor="middle">Q (units)</text><text x="14" y="140" font-size="10.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 14 140)">P (price)</text><text x="170" y="250" font-size="10.5" text-anchor="middle"><tspan fill="#2563eb">Cournot (80, 80)</tspan><tspan fill="#1e293b"> · </tspan><tspan fill="#dc2626">Stackelberg (90, 60)</tspan></text></svg>',
                },
              ],
            },
            {
              q: 'Two firms on $P = 120 - Q$ each build irreversible capacity for 60 units, each refusing to move second. Find the price and both profits, and compare with Cournot.',
              solution: [
                'Take both commitments: $Q = 60 + 60 = 120$ units.',
                'Clear the market: $P = 120 - 120 = 0$.',
                'So, each firm sells 60 units at a price of zero and earns nothing.',
                'Compare with Cournot: 1,600 each — both far worse off.',
                'Hence Stackelberg warfare: the leader premium exists only when exactly one firm can credibly commit.',
              ],
              answer: 'P = 0 and both earn zero — Stackelberg warfare, worse than Cournot\'s 1,600 each.',
            },
            {
              q: 'An incumbent (firm 1) faces a potential entrant (firm 2) on $P = 120 - Q$. Both would have zero marginal cost, but entering requires a fixed cost $F = 500$. The incumbent can irrevocably commit to an output level before the entry decision. Show that committing to 80 units deters entry and beats Stackelberg accommodation, which yields 1,800.',
              solution: [
                'Check accommodation first: if $q_1 = 60$, the entrant replies 30 and earns $30 \\times 30 - 500 = 400 > 0$, so it enters.',
                'Now, take commitment to 80: an entrant would reply $q_2 = (120 - 80)/2 = 20$.',
                'So, price would be $P = 120 - 100 = 20$ and entrant profit $20 \\times 20 - 500 = -100 < 0$ — it stays out.',
                'Hence the incumbent sells 80 units alone: $P = 120 - 80 = 40$ and $\\pi_1 = 40 \\times 80 = 3200 > 1800$.',
                'Note, 80 exceeds even the monopoly output of 60 — over-investment is the price of credibility.',
              ],
              answer:
                'Committing to q₁ = 80 deters entry (the entrant would lose 100) and earns 3,200, beating the 1,800 from accommodating.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'micro-nash-introduced',
  number: '7.4',
  title: 'Nash Introduced',
  concepts: [
    'game',
    'payoff matrix',
    'best response',
    'Nash equilibrium',
    'dominant strategy',
    'coordination failure',
    'prisoners\' dilemma',
    'reaction function',
  ],
  objectives: [
    'Define a game by its players, strategies and payoffs, and read payoffs out of a 2×2 matrix',
    'Compute each firm\'s best response to each of the rival\'s choices',
    'Test every cell of a payoff matrix and identify the Nash equilibrium',
    'Verify that the Cournot quantities (40, 40) are mutual best responses on P = 120 − Q',
    'Recognise a dominant strategy and the prisoners\' dilemma structure',
  ],
  prerequisites: ['micro-cournot-and-bertrand'],
  blocks: [
    { kind: 'para', text: 'In Lesson 7.2 you solved a Cournot duopoly without knowing what to call it. You kept one firm\'s quantity fixed and asked what the other would then want to do, and you landed at 40 units each — the point from which neither firm wanted to move. This lesson names that reasoning: the question is best-response thinking, its answer a Nash equilibrium.' },
    { kind: 'para', text: 'The plan is concrete. We build one small price game, read its payoff matrix, compute every best response in it, and test every cell until exactly one survives: the Nash equilibrium. We then verify that the Cournot pair (40, 40) of Lesson 7.2 passes the same test. Finally we name the structure our game has, a dominant strategy for each firm, and meet the prisoners\' dilemma, the doorway to the next lesson.' },
    { kind: 'heading', text: 'The Three Parts of a Game' },
    { kind: 'para', text: 'A game is any situation whose outcome depends on the choices of several decision makers whose interests do not fully coincide. Specifying one takes exactly three things. The players are the decision makers, here the firms. The strategies are the courses of action available to each player, here a price level. The payoffs are the numbers each player receives for every combination of strategies chosen, here profits in ₹ lakh.' },
    { kind: 'para', text: 'Our worked game is a duopoly in which each firm picks one of two price levels, High or Low. Think of two airlines on one route: the products are close substitutes, so whoever prices Low takes a large share of the market, while a firm holding High against an undercutting rival sells little. The table below is the payoff matrix; read each cell as (Firm 1\'s profit, Firm 2\'s profit).' },
    { kind: 'callout', tone: 'definition', title: 'Definition — Game', text: 'A game is said to be specified by its players, its strategies and its payoffs. Thus, a two-player game is the triple $(N, (S_1, S_2), (u_1, u_2))$ — who plays, what each can do, and what each gets for every pair of choices.' },
    { kind: 'table', caption: 'The worked price game: profits in ₹ lakh.', head: ['Profit pair (₹ lakh)', 'Firm 2 prices High', 'Firm 2 prices Low'], rows: [['Firm 1 prices High', '(8, 8)', '(2, 10)'], ['Firm 1 prices Low', '(10, 2)', '(4, 4)']] },
    { kind: 'para', text: 'Read the table as you will read every payoff matrix here: Firm 1 chooses the row, Firm 2 the column, and the cell lists Firm 1\'s payoff first. Top left, both price High, each earns 8. Top right, Firm 1 holds High while Firm 2 undercuts: cutter 10, victim 2. Bottom left mirrors it; bottom right, both have cut, and each earns only 4.' },
    { kind: 'para', text: 'Notice what the numbers whisper. Both pricing High gives joint profit 16; both pricing Low gives 8. The missing 8 ₹ lakh per week is a coordination prize, available only through communication and enforcement, unavailable to either firm alone. Hold that thought — it is the punchline of this lesson.' },
    { kind: 'terms', items: [
      { term: 'Game', def: 'A situation specified by three parts: the players, their strategies, and a payoff to every player for every combination of strategies chosen.' },
      { term: 'Player', def: 'A decision maker in a game; here, a firm choosing a price or a quantity.' },
      { term: 'Strategy', def: 'A complete course of action available to a player; in a one-shot price game, a price level.' },
      { term: 'Payoff', def: 'The number a player receives for a combination of strategies — for a firm, profit in ₹ lakh.' },
      { term: 'Payoff matrix', def: 'A table with one player\'s strategies on the rows, the other\'s on the columns, and the payoff pair in each cell, row player first.' },
    ] },
    { kind: 'heading', text: 'Best Responses, Cell by Cell' },
    { kind: 'para', text: 'Equilibrium reasoning begins with a humbler object. Freeze the rival\'s strategy at one particular choice and ask what you would do facing exactly that. The answer is your best response, the atom from which every equilibrium concept in this chapter is built.' },
    { kind: 'para', text: 'Two cautions. A best response is defined against one fixed strategy of the rival, not against clever play in general; and if two strategies tie at the top, both are best responses, since the definition demands at least as much as any alternative. Our matrix has no ties, so each comparison crowns one winner.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — Best response', text: 'A player\'s strategy is said to be a best response to a given rival strategy if no other strategy of the player yields more against that same rival strategy. Thus, $s_1$ is a best response to $s_2$ when $u_1(s_1, s_2) \\ge u_1(s_1\', s_2)$ for every alternative $s_1\'$.' },
    { kind: 'para', text: 'For example, hold Firm 2 fixed and compare Firm 1\'s two payoffs each time:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      '(i) against Firm 2 pricing High, Firm 1 compares 8 from High with 10 from Low, so its best response is Low;',
      '(ii) against Firm 2 pricing Low, Firm 1 compares 2 from High with 4 from Low, so its best response is again Low;',
      '(iii) swapping roles, Firm 2\'s best response is Low against Firm 1\'s High and Low against Firm 1\'s Low.',
    ] },
    { kind: 'table', caption: 'Best responses in the worked game — the answer is Low for either firm, whatever the rival does.', head: ['If the rival prices…', 'Best response', 'Payoff from it'], rows: [['High', 'Low', '10'], ['Low', 'Low', '4']] },
    { kind: 'para', text: 'The figure below gathers the computation. An orange arrow marks Firm 1\'s payoff when its price is a best response to the column; a teal arrow marks Firm 2\'s payoff when its price is a best response to the row; a red arrow shows the profitable unilateral switch out of a cell. Every cell except one is somebody\'s exit.' },
    { kind: 'figure', caption: 'The worked price game. Orange and teal arrows mark each firm\'s best-response payoff in a cell; red arrows show the unilateral switch each firm would profitably make. Only (Low, Low), highlighted, has no profitable exit — the Nash equilibrium, paying (4, 4).', svg: '<svg viewBox="0 0 660 480" role="img" aria-label="Payoff matrix of the two-firm price game with best responses marked by arrows in each cell and the Nash equilibrium cell highlighted" width="100%"><defs><marker id="nash-o" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 Z" fill="#7c3aed"></path></marker><marker id="nash-t" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 Z" fill="#334155"></path></marker><marker id="nash-r" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 Z" fill="#dc2626"></path></marker></defs><rect x="400" y="260" width="220" height="150" fill="#e2e8f0"></rect><rect x="180" y="110" width="440" height="300" fill="none" stroke="#1e293b" stroke-width="2"></rect><line x1="400" y1="110" x2="400" y2="410" stroke="#1e293b" stroke-width="1.5"></line><line x1="180" y1="260" x2="620" y2="260" stroke="#1e293b" stroke-width="1.5"></line><rect x="400" y="260" width="220" height="150" fill="none" stroke="#2563eb" stroke-width="3.5"></rect><text x="400" y="32" text-anchor="middle" font-size="11" fill="#64748b">Payoffs: (Firm 1\'s profit, Firm 2\'s profit), in ₹ lakh per week</text><text x="400" y="60" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">Firm 2\'s price</text><text x="290" y="92" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#334155">High price</text><text x="510" y="92" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#334155">Low price</text><text x="168" y="190" text-anchor="end" font-size="12.5" font-weight="bold" fill="#334155">High price</text><text x="168" y="340" text-anchor="end" font-size="12.5" font-weight="bold" fill="#334155">Low price</text><text x="26" y="260" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b" transform="rotate(-90 26 260)">Firm 1\'s price</text><text x="254" y="190" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">8</text><text x="290" y="190" text-anchor="middle" font-size="16" fill="#64748b">,</text><text x="326" y="190" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">8</text><text x="474" y="190" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">2</text><text x="510" y="190" text-anchor="middle" font-size="16" fill="#64748b">,</text><text x="546" y="190" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">10</text><text x="254" y="340" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">10</text><text x="290" y="340" text-anchor="middle" font-size="16" fill="#64748b">,</text><text x="326" y="340" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">2</text><text x="474" y="340" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">4</text><text x="510" y="340" text-anchor="middle" font-size="16" fill="#64748b">,</text><text x="546" y="340" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">4</text><line x1="588" y1="185" x2="570" y2="185" stroke="#334155" stroke-width="2.5" marker-end="url(#nash-t)"></line><line x1="212" y1="335" x2="230" y2="335" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#nash-o)"></line><line x1="432" y1="335" x2="450" y2="335" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#nash-o)"></line><line x1="588" y1="335" x2="570" y2="335" stroke="#334155" stroke-width="2.5" marker-end="url(#nash-t)"></line><line x1="205" y1="140" x2="205" y2="266" stroke="#dc2626" stroke-width="2.5" marker-end="url(#nash-r)"></line><text x="218" y="218" text-anchor="start" font-size="11" fill="#dc2626">Firm 1 switches to Low:</text><text x="218" y="234" text-anchor="start" font-size="11" fill="#dc2626">10 beats 8</text><line x1="335" y1="138" x2="452" y2="138" stroke="#dc2626" stroke-width="2.5" marker-end="url(#nash-r)"></line><text x="310" y="126" text-anchor="middle" font-size="11" fill="#dc2626">Firm 2 switches: 10 beats 8</text><line x1="485" y1="215" x2="485" y2="290" stroke="#dc2626" stroke-width="2.5" marker-end="url(#nash-r)"></line><text x="485" y="308" text-anchor="middle" font-size="11" fill="#dc2626">Firm 1 switches: 4 beats 2</text><line x1="330" y1="365" x2="450" y2="365" stroke="#dc2626" stroke-width="2.5" marker-end="url(#nash-r)"></line><text x="312" y="392" text-anchor="middle" font-size="11" fill="#dc2626">Firm 2 switches: 4 beats 2</text><text x="510" y="381" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#1e293b">Nash equilibrium</text><text x="510" y="398" text-anchor="middle" font-size="10.8" fill="#1e293b">no profitable unilateral move</text><line x1="180" y1="436" x2="202" y2="436" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#nash-o)"></line><text x="212" y="440" text-anchor="start" font-size="10.8" fill="#1e293b">marks Firm 1\'s best response</text><line x1="392" y1="436" x2="414" y2="436" stroke="#334155" stroke-width="2.5" marker-end="url(#nash-t)"></line><text x="424" y="440" text-anchor="start" font-size="10.8" fill="#1e293b">marks Firm 2\'s best response</text><line x1="180" y1="462" x2="202" y2="462" stroke="#dc2626" stroke-width="2.5" marker-end="url(#nash-r)"></line><text x="212" y="466" text-anchor="start" font-size="10.8" fill="#1e293b">a profitable deviation: this firm gains by switching alone</text></svg>' },
    { kind: 'para', text: 'One more zoom level. In the quantity game of Lesson 7.2 the rival\'s choice was any quantity, so the best response is a whole line: the reaction function $q_1 = (120 - q_2)/2$ assigns a best quantity to every quantity firm 2 might make. A best response and a reaction function are one idea at two zoom levels.' },
    { kind: 'heading', text: 'The Nash Equilibrium Test' },
    { kind: 'para', text: 'Now assemble the atoms. A Nash equilibrium is a strategy combination in which every player\'s strategy is a best response to the others\'. Underline every: not that Firm 1 responds well to Firm 2, nor the reverse, but both at once. No player can gain by moving alone — which is why nobody moves.' },
    { kind: 'para', text: 'The definition is a mechanical test. Take a cell, hold the other player\'s choice fixed, and ask whether either player would gain by switching. If yes, the cell fails. If no, it passes. The Nash equilibria are precisely the cells that pass.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — Nash equilibrium', text: 'A strategy pair is said to be a Nash equilibrium if each player\'s strategy is a best response to the other\'s. Thus, $(s_1^*, s_2^*)$ is a Nash equilibrium when $u_1(s_1^*, s_2^*) \\ge u_1(s_1, s_2^*)$ for every $s_1$, and $u_2(s_1^*, s_2^*) \\ge u_2(s_1^*, s_2)$ for every $s_2$.' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      '(i) (High, High): Firm 1 earns 8 but would earn 10 by switching to Low while Firm 2 stays High — fails;',
      '(ii) (High, Low): Firm 1 earns 2 but would earn 4 by switching to Low while Firm 2 stays Low — fails;',
      '(iii) (Low, High): Firm 2 earns 2 but would earn 4 by switching to Low while Firm 1 stays Low — fails;',
      '(iv) (Low, Low): Firm 1 earns 4 and would earn only 2 by switching to High alone, and Firm 2 is identical — passes.',
    ] },
    { kind: 'example', title: 'Show that (High, High) is not a Nash equilibrium even though it maximises joint profit', steps: [
      'Setup: at (High, High) both firms earn 8, and 8 + 8 = 16 is the largest total in the matrix.',
      'Take Firm 1 alone: holding Firm 2 at High, Firm 1 compares 8 from High with 10 from Low.',
      'So, Firm 1 gains 2 ₹ lakh by cutting while Firm 2 stands still; Firm 2 is symmetric.',
      'Hence the cell fails: each firm\'s private gain from cutting alone is 2, while the loss when both cut is 4 each.',
    ], answer: '(High, High) is not a Nash equilibrium — either firm gains 2 ₹ lakh by cutting price alone.' },
    { kind: 'para', text: 'The Nash equilibrium is where rational self-interest lands, not where it wishes to land. Both firms would rather live at (8, 8), one cell away — but wishes do not move firms, profitable unilateral moves do, and from (High, High) each firm has one. The pair cannot reach (8, 8) without communication and enforcement, and competition law in most economies forbids that agreement. So they land at (4, 4), and 8 ₹ lakh of joint profit evaporates weekly: a coordination failure, individually stable and collectively disappointing.' },
    { kind: 'callout', tone: 'insight', title: 'Where self-interest lands, not where it wishes to land', text: 'A Nash equilibrium claims nothing about goodness or fairness, only stationarity: given what everyone else does, no single player wants to change. The equilibrium pays each firm 4 where a cooperative agreement would pay 8; the market delivers not the pair\'s wish but the point from which neither firm can profitably walk alone.' },
    { kind: 'callout', tone: 'warn', title: 'Two errors the test does not forgive', text: 'Do not pick the highest-total cell and call it the equilibrium; the test is unilateral moves, not totals, and (8, 8) has the highest total yet fails. And an equilibrium forbids only gains available to one player acting alone: a joint move to (High, High) would help both — the coordination failure, not a contradiction.' },
    { kind: 'callout', tone: 'historical', title: 'From Cournot 1838 to Nash 1950', text: 'Cournot\'s 1838 model already contained the idea for one game: his stable duopoly point is the pair of mutually best-responding quantities. The general concept is John Nash\'s, from his 1950 Princeton dissertation, honoured with a share of the 1994 Nobel Memorial Prize in Economic Sciences. Cournot found the equilibrium inside one model; Nash named the thing itself.' },
    { kind: 'heading', text: 'Cournot Reread as a Nash Equilibrium' },
    { kind: 'para', text: 'Return to the quantity duopoly of Lesson 7.2. Demand is $P = 120 - Q$ with $Q = q_1 + q_2$ and marginal cost zero, the same assumptions as before, so every number transfers unchanged. Firm 1\'s profit is $\\pi_1 = q_1(120 - q_1 - q_2)$, and for every quantity firm 2 might make there is one quantity that maximises it.' },
    { kind: 'para', text: 'The test transfers without modification. Strategies are now quantities, so the matrix has become a continuum of cells, but the question is unchanged: is each firm\'s quantity a best response to the other\'s? If yes, the pair is a Nash equilibrium of the quantity game.' },
    { kind: 'derivation', title: 'The Best-Response Line Behind Cournot', statement: 'Derive firm 1\'s best response to every quantity $q_2$ firm 2 might choose, on demand $P = 120 - Q$ with zero cost.', steps: [
      { label: 'Write the objective', formula: '\\pi_1 = q_1(120 - q_1 - q_2)', explanation: 'Revenue is price times quantity, price is 120 minus total quantity, and cost is zero.' },
      { label: 'Differentiate', formula: '\\frac{\\partial \\pi_1}{\\partial q_1} = 120 - 2q_1 - q_2', explanation: 'Firm 1 controls only its own output; the rival\'s quantity is a constant.' },
      { label: 'Set to zero', formula: '120 - 2q_1 - q_2 = 0', explanation: 'The first-order condition; the second derivative is −2, so the critical point is a maximum.' },
      { label: 'Solve', formula: 'q_1 = \\frac{120 - q_2}{2}', explanation: 'The more firm 2 makes, the less firm 1 should make.' },
    ], result: 'Firm 1\'s reaction function is $q_1 = (120 - q_2)/2$; by symmetry firm 2\'s is $q_2 = (120 - q_1)/2$.' },
    { kind: 'formula', name: 'Cournot best-response function (zero cost)', latex: 'q_1 = \\frac{120 - q_2}{2}', note: 'The profit-maximising output for firm 1 given firm 2\'s output q₂; to test a candidate Nash pair, substitute the rival\'s quantity.' },
    { kind: 'example', title: 'Verify that the Cournot pair (40, 40) is a Nash equilibrium on P = 120 − Q', steps: [
      'Setup: the candidate is $q_1 = 40$, $q_2 = 40$; the test asks whether each is a best response to the other.',
      'Take firm 1: if firm 2 makes 40, firm 1\'s best response is $(120 - 40)/2 = 40$, exactly what it makes.',
      'Check firm 2: by symmetry, $(120 - 40)/2 = 40$ is exactly what it makes.',
      'Hence the Cournot outcome of Lesson 7.2 is a Nash equilibrium — the concept was already running there, unnamed.',
    ], answer: '(40, 40) passes the mutual-best-response test, so the Cournot outcome is a Nash equilibrium.' },
    { kind: 'para', text: 'The figure below performs the check geometrically. The two reaction lines cross at (40, 40), and a crossing is the mutual test in pictures: at a point on both lines, each firm is on its own best-response line given the other\'s quantity. The red arrow stages a unilateral deviation — holding $q_2 = 40$, firm 1 slides to $q_1 = 25$, off its line.' },
    { kind: 'figure', caption: 'Cournot re-read. The reaction lines cross at (40, 40): holding q₂ = 40, firm 1\'s best response is (120 − 40)/2 = 40, and likewise for firm 2. A unilateral cut to q₁ = 25 (red arrow) lands off the reaction line on the lower isoprofit π₁ = 1,375, below the π₁ = 1,600 curve peaking exactly at (40, 40): moving alone cannot help.', svg: '<svg viewBox="0 0 640 512" role="img" aria-label="Cournot reaction lines crossing at the Nash equilibrium point (40, 40), with a unilateral deviation to 25 units landing on a lower isoprofit curve" width="100%"><defs><marker id="cour-r" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 Z" fill="#dc2626"></path></marker></defs><rect x="418" y="18" width="214" height="100" rx="8" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"></rect><line x1="428" y1="38" x2="452" y2="38" stroke="#2563eb" stroke-width="3"></line><text x="460" y="42" text-anchor="start" font-size="10.8" fill="#1e293b">Firm 1\'s reaction line</text><line x1="428" y1="58" x2="452" y2="58" stroke="#334155" stroke-width="3"></line><text x="460" y="62" text-anchor="start" font-size="10.8" fill="#1e293b">Firm 2\'s reaction line</text><line x1="428" y1="78" x2="452" y2="78" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="7 5"></line><text x="460" y="82" text-anchor="start" font-size="10.8" fill="#1e293b">Isoprofit π₁ = 1,600</text><line x1="428" y1="98" x2="452" y2="98" stroke="#d97706" stroke-width="2.2" stroke-dasharray="3.5 4"></line><text x="460" y="102" text-anchor="start" font-size="10.8" fill="#1e293b">Lower isoprofit π₁ = 1,375</text><line x1="80" y1="312" x2="240" y2="312" stroke="#059669" stroke-width="1.5" stroke-dasharray="6 5"></line><line x1="240" y1="312" x2="240" y2="440" stroke="#059669" stroke-width="1.5" stroke-dasharray="6 5"></line><line x1="80" y1="56" x2="320" y2="440" stroke="#2563eb" stroke-width="3"></line><line x1="80" y1="248" x2="560" y2="440" stroke="#334155" stroke-width="3"></line><polyline points="141,440 160,376 180,341 200,323 220,314 240,312 260,314 280,318 300,325 320,333 360,353 400,376 440,401 480,427 499,440" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="7 5"></polyline><polyline points="131,440 144,382 160,340 180,312 200,299 228,293 260,298 280,304 300,312 320,321 360,343 400,367 440,393 480,420 509,440" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="3.5 4"></polyline><line x1="80" y1="440" x2="600" y2="440" stroke="#1e293b" stroke-width="2"></line><polygon points="600,434 612,440 600,446" fill="#1e293b"></polygon><line x1="80" y1="440" x2="80" y2="40" stroke="#1e293b" stroke-width="2"></line><polygon points="74,42 80,30 86,42" fill="#1e293b"></polygon><line x1="240" y1="436" x2="240" y2="444" stroke="#1e293b" stroke-width="1.5"></line><text x="240" y="458" text-anchor="middle" font-size="10.8" fill="#1e293b">40</text><line x1="320" y1="436" x2="320" y2="444" stroke="#1e293b" stroke-width="1.5"></line><text x="320" y="458" text-anchor="middle" font-size="10.8" fill="#1e293b">60</text><line x1="560" y1="436" x2="560" y2="444" stroke="#1e293b" stroke-width="1.5"></line><text x="560" y="458" text-anchor="middle" font-size="10.8" fill="#1e293b">120</text><line x1="76" y1="312" x2="84" y2="312" stroke="#1e293b" stroke-width="1.5"></line><text x="72" y="316" text-anchor="end" font-size="10.8" fill="#1e293b">40</text><line x1="76" y1="248" x2="84" y2="248" stroke="#1e293b" stroke-width="1.5"></line><text x="72" y="252" text-anchor="end" font-size="10.8" fill="#1e293b">60</text><line x1="76" y1="56" x2="84" y2="56" stroke="#1e293b" stroke-width="1.5"></line><text x="72" y="60" text-anchor="end" font-size="10.8" fill="#1e293b">120</text><text x="72" y="444" text-anchor="end" font-size="10.8" fill="#1e293b">0</text><line x1="238" y1="312" x2="186" y2="312" stroke="#dc2626" stroke-width="3" marker-end="url(#cour-r)"></line><circle cx="180" cy="312" r="5" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"></circle><circle cx="240" cy="312" r="5.5" fill="#1e293b" stroke="#ffffff" stroke-width="1.8"></circle><text x="256" y="296" text-anchor="start" font-size="12" font-weight="bold" fill="#1e293b">(40, 40)</text><text x="136" y="266" text-anchor="middle" font-size="11" fill="#1e293b">Firm 1 alone cuts</text><text x="136" y="282" text-anchor="middle" font-size="11" fill="#1e293b">output to q₁ = 25:</text><text x="136" y="298" text-anchor="middle" font-size="11" fill="#1e293b">profit π₁ = 1,375</text><text x="340" y="486" text-anchor="middle" font-size="11.5" fill="#1e293b">q₁ — firm 1\'s output (units per period)</text><text x="26" y="250" text-anchor="middle" font-size="11.5" fill="#1e293b" transform="rotate(-90 26 250)">q₂ — firm 2\'s output (units per period)</text></svg>' },
    { kind: 'para', text: 'Why is leaving the line a losing move? Because the reaction line is the ridge of the profit hill. The dashed curves are isoprofit curves — quantity pairs giving firm 1 the same profit — and each peaks where it touches the reaction line. At (40, 40) firm 1 stands on the peak of its 1,600 isoprofit; sliding to (25, 40) drops onto the lower isoprofit through that point, and the derivation below prices the mistake.' },
    { kind: 'derivation', title: 'Why a Move off the Reaction Line Must Lose', statement: 'Holding firm 2 at $q_2 = 40$, compare firm 1\'s profit at the reaction-line quantity 40 with the off-line quantity 25.', steps: [
      { label: 'Fix the rival', formula: '\\pi_1 = q_1(120 - q_1 - 40) = q_1(80 - q_1)', explanation: 'With firm 2 at 40, price is 80 minus firm 1\'s own quantity.' },
      { label: 'Evaluate at 40', formula: '\\pi_1 = 40 \\times (80 - 40) = 1600', explanation: 'The reaction-line quantity earns the peak profit on this line.' },
      { label: 'Evaluate at 25', formula: '\\pi_1 = 25 \\times (80 - 25) = 1375', explanation: 'Cutting to 25 raises the price to 55 but gives up more revenue; profit falls by 225.' },
      { label: 'Compare', formula: '1375 < 1600', explanation: 'The same holds for any $q_1 \\ne 40$, since $q_1(80 - q_1)$ peaks at 40.' },
    ], result: 'Against $q_2 = 40$, any $q_1 \\ne 40$ earns less than 1,600.' },
    { kind: 'equation', latex: '\\pi_1(40, 40) = 40 \\times (120 - 40 - 40) = 40 \\times 40 = 1600', note: 'each firm\'s profit at the Cournot–Nash point; the price is 120 − 80 = 40.' },
    { kind: 'formula', name: 'Nash equilibrium condition (two players)', latex: 'u_1(s_1^{*}, s_2^{*}) \\ge u_1(s_1, s_2^{*}) \\ \\text{and} \\ u_2(s_1^{*}, s_2^{*}) \\ge u_2(s_1^{*}, s_2)', note: 'Each starred strategy must be a best response to the other; use it to test any candidate cell or quantity pair.' },
    { kind: 'heading', text: 'Dominant Strategies and the Prisoners\' Dilemma' },
    { kind: 'para', text: 'Look back at the best-response table: each firm\'s best response is Low whatever the rival does. When a single strategy is a best response to every one of the rival\'s strategies, it is a dominant strategy. A player holding one need not study the rival at all — though the rival may still have studying to do, as an exercise below shows.' },
    { kind: 'para', text: 'Dominance also makes equilibrium easy to find. If both players have dominant strategies, the cell where they meet is automatically a Nash equilibrium — each is a best response to anything, so in particular to the other\'s dominant choice — and no other cell can be one. That is what happened here: Low dominates for both firms, so (Low, Low) is the equilibrium. The test is the general tool; dominance the shortcut.' },
    { kind: 'callout', tone: 'definition', title: 'Definition — Dominant strategy', text: 'A strategy is said to be a dominant strategy for a player if it is a best response to every strategy of the rival. Thus, $s_1^D$ is dominant when $u_1(s_1^D, s_2) \\ge u_1(s_1, s_2)$ for every rival strategy $s_2$ and every alternative $s_1$.' },
    { kind: 'para', text: 'The worked game has one more property that deserves its own name. Both firms have the dominant strategy Low; both playing it lands them at (4, 4); and another cell, (8, 8), would pay both more. A game of exactly this shape is a prisoners\' dilemma, after the two suspects who each do better by confessing whatever the other does. Our firms are those suspects, and pricing Low is confessing. This dilemma is the doorway to the next lesson, where price strategies — always cut, never cut, cut only if you have been cut before — compete in a tournament.' },
    { kind: 'para', text: 'Nothing in the structure says the game is played only once. If these firms meet again next week and the week after, each knows that cutting today invites the rival to cut back tomorrow, and that shadow of the future can change what self-interest demands — an idea the next lesson develops.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style pointers', text: 'An exam-style item may hand you a 2×2 payoff matrix and ask for each player\'s best responses and the Nash equilibrium; solve cell by cell, never by totals. Another gives a demand curve such as $P = 120 - Q$ and asks whether a quantity pair is an equilibrium — one reaction function and two substitutions.' },
    { kind: 'terms', items: [
      { term: 'Best response', def: 'The strategy giving a player the highest payoff against a given rival strategy; no alternative beats it.' },
      { term: 'Nash equilibrium', def: 'A combination where every player\'s strategy is a best response to the others\', so no one gains by moving alone.' },
      { term: 'Dominant strategy', def: 'A strategy that is a best response to every one of the rival\'s strategies.' },
      { term: 'Reaction function', def: 'The best response as a formula over all rival quantities; in the Cournot game, q₁ = (120 − q₂)/2.' },
      { term: 'Isoprofit curve', def: 'The set of quantity pairs giving a firm the same profit; it peaks on the firm\'s reaction line.' },
      { term: 'Coordination failure', def: 'Self-interest lands the group at an equilibrium worse for all than an outcome reachable only through communication and enforcement.' },
      { term: 'Prisoners\' dilemma', def: 'A game in which each player has a dominant strategy, both playing it is the equilibrium, and another combination would pay both more.' },
      { term: 'Repeated game', def: 'A game in which the same players meet over several periods; the shadow of the future can change best responses.' },
    ] },
    { kind: 'para', text: 'One sentence carries the lesson: an equilibrium is a situation in which nobody wants to move alone. Run the test until it is reflex.' },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'Which triple of items completely specifies a game?', options: ['Players, strategies and payoffs', 'Prices, quantities and profits', 'Players, equilibria and enforcement', 'Strategies, reactions and isoprofits'], answer: 0, explain: 'A game is specified by its players, each player\'s strategy set, and a payoff to every player for every strategy combination. Prices and quantities are examples of strategies, and an equilibrium is computed from a game, not part of specifying it.' },
      { q: 'In the worked price game, if Firm 2 prices Low, Firm 1\'s best response and its payoff are:', options: ['High, earning 2', 'High, earning 10', 'Low, earning 4', 'Low, earning 10'], answer: 2, explain: 'Against Low, Firm 1 compares 2 from High with 4 from Low, so Low is the best response, earning 4. The payoff 10 belongs to cutting against a rival playing High.' },
      { q: 'Which cell of the worked price game is the Nash equilibrium?', options: ['(High, High), because it maximises joint profit', '(High, Low), because Firm 2 earns 10 there', '(Low, High), because Firm 1 earns 10 there', '(Low, Low), because neither firm gains by moving alone'], answer: 3, explain: 'At (Low, Low) each firm earns 4 and would earn only 2 by switching to High alone. (High, High) has the largest total but each firm gains by cutting alone; in the mixed cells the high-price firm earns 2 and would gain by cutting too.' },
      { q: 'Why is (High, High) with payoffs (8, 8) not a Nash equilibrium?', options: ['Because 16 is not the largest total payoff in the matrix', 'Because either firm alone can switch to Low and raise its payoff to 10', 'Because both firms together could move to (4, 4)', 'Because an equilibrium must give the two firms unequal payoffs'], answer: 1, explain: 'The test is unilateral: from (High, High), one firm switching to Low while the other stays High earns 10 against 8. And 16 is the largest total in the matrix — tempting yet unstable; joint moves do not matter, and equilibria may have equal payoffs, as (Low, Low) shows.' },
      { q: 'On the demand curve P = 120 − Q with zero cost, if firm 2 makes 40 units, firm 1\'s best response is:', options: ['20 units', '30 units', '40 units', '60 units'], answer: 2, explain: 'The reaction function gives $q_1 = (120 - 40)/2 = 40$. The output 60 responds to $q_2 = 0$, the monopoly quantity; 30 responds to $q_2 = 60$; 20 responds to $q_2 = 80$.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'Two firms choose between Advertise and Do not advertise. Profits in ₹ lakh: both Advertise (5, 5); Firm 1 alone (9, 2); Firm 2 alone (2, 9); neither (6, 6). Write out each firm\'s best responses and find the Nash equilibrium.', solution: [
          'Setup: Firm 1 picks the row, so compare its payoffs down each column; Firm 2 compares across each row.',
          'Take Firm 2 advertising: Firm 1 compares 5 with 2, so Advertise.',
          'Take Firm 2 not advertising: Firm 1 compares 9 with 6, so Advertise again.',
          'So, Advertise is dominant for Firm 1, and by symmetry for Firm 2.',
          'Hence the only cell where both best-respond is (Advertise, Advertise).',
        ], answer: 'Each firm\'s best response is Advertise whatever the rival does; the Nash equilibrium is (Advertise, Advertise) paying (5, 5), though (6, 6) pays both more.' },
        { q: 'Two firms each choose technology A or B. Profits in ₹ lakh: (A, A) = (8, 8); (A, B) = (0, 0); (B, A) = (0, 0); (B, B) = (6, 6). Find all the Nash equilibria.', solution: [
          'Setup: test each cell against unilateral moves.',
          'Check (A, A): holding Firm 2 at A, Firm 1 compares 8 with 0 and stays; Firm 2 is symmetric, so the cell passes.',
          'Check (B, B): Firm 1 compares 6 with 0 and stays; symmetric again, so it passes.',
          'Check (A, B): Firm 1 earns 0 and would earn 6 by switching to B alone — fails; (B, A) fails by symmetry.',
          'Hence both matching cells pass the test.',
        ], answer: 'Two Nash equilibria: (A, A) paying (8, 8) and (B, B) paying (6, 6) — a coordination game, unlike the lesson\'s prisoners\' dilemma.' },
        { q: 'On the demand curve P = 90 − Q with zero marginal cost, verify whether the quantity pair (30, 30) is a Nash equilibrium, and compute the price and each firm\'s profit.', solution: [
          'Setup: firm 1\'s profit is $q_1(90 - q_1 - q_2)$, so $q_1 = (90 - q_2)/2$.',
          'Check firm 1: if $q_2 = 30$, the best response is $(90 - 30)/2 = 30$, exactly what firm 1 makes.',
          'Check firm 2: by symmetry, $(90 - 30)/2 = 30$ is also firm 2\'s best response.',
          'So, the pair passes; output is 60 and the price is $90 - 60 = 30$.',
          'Hence each firm earns $30 \\times 30 = 900$.',
        ], answer: '(30, 30) is a Nash equilibrium; the price is 30 and each firm earns a profit of 900.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Two firms with zero costs face P = 120 − Q and agree to split the monopoly output equally, 30 units each. Show that the cartel agreement is not a Nash equilibrium, using firm 1\'s best response to q₂ = 30.', solution: [
          'Setup: the monopoly output maximises $(120 - Q)Q$, giving $Q = 60$; split equally, the price is $120 - 60 = 60$.',
          'So, each firm\'s cartel profit is $30 \\times 60 = 1{,}800$.',
          'Take firm 2 keeping $q_2 = 30$: firm 1\'s best response is $(120 - 30)/2 = 45$.',
          'Now, with $q_1 = 45$ and $q_2 = 30$, output is 75 and the price is $120 - 75 = 45$.',
          'So, firm 1\'s profit from cheating is $45 \\times 45 = 2{,}025$, which beats 1,800.',
          'Hence the cartel split is not self-enforcing: each firm wants to deviate alone.',
        ], answer: 'Firm 1\'s best response to q₂ = 30 is 45, earning 2,025 against 1,800, so the cartel is not a Nash equilibrium.', figures: [
          { caption: 'The cartel split (30, 30) lies off both reaction lines. Firm 1\'s best response to 30 is 45 (red arrow, back onto its own line), lifting its profit from 1,800 to 2,025 — the agreement collapses without enforcement.', svg: '<svg viewBox="0 0 460 350" role="img" aria-label="Cartel point (30, 30) off both reaction lines, with firm 1 deviating to its best response of 45 units" width="100%"><defs><marker id="cart-r" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4.5 L0,9 Z" fill="#dc2626"></path></marker></defs><line x1="60" y1="170" x2="225" y2="170" stroke="#059669" stroke-width="1.5" stroke-dasharray="6 5"></line><line x1="225" y1="170" x2="225" y2="290" stroke="#059669" stroke-width="1.5" stroke-dasharray="6 5"></line><line x1="307" y1="175" x2="307" y2="290" stroke="#059669" stroke-width="1.5" stroke-dasharray="6 5"></line><line x1="225" y1="50" x2="390" y2="290" stroke="#2563eb" stroke-width="3"></line><line x1="60" y1="50" x2="390" y2="170" stroke="#334155" stroke-width="3"></line><line x1="60" y1="290" x2="430" y2="290" stroke="#1e293b" stroke-width="2"></line><polygon points="430,284 442,290 430,296" fill="#1e293b"></polygon><line x1="60" y1="290" x2="60" y2="40" stroke="#1e293b" stroke-width="2"></line><polygon points="54,42 60,30 66,42" fill="#1e293b"></polygon><line x1="225" y1="286" x2="225" y2="294" stroke="#1e293b" stroke-width="1.5"></line><text x="225" y="308" text-anchor="middle" font-size="10.8" fill="#1e293b">30</text><line x1="307" y1="286" x2="307" y2="294" stroke="#1e293b" stroke-width="1.5"></line><text x="307" y="308" text-anchor="middle" font-size="10.8" fill="#1e293b">45</text><line x1="390" y1="286" x2="390" y2="294" stroke="#1e293b" stroke-width="1.5"></line><text x="390" y="308" text-anchor="middle" font-size="10.8" fill="#1e293b">60</text><line x1="56" y1="170" x2="64" y2="170" stroke="#1e293b" stroke-width="1.5"></line><text x="52" y="174" text-anchor="end" font-size="10.8" fill="#1e293b">30</text><line x1="56" y1="50" x2="64" y2="50" stroke="#1e293b" stroke-width="1.5"></line><text x="52" y="54" text-anchor="end" font-size="10.8" fill="#1e293b">60</text><text x="52" y="294" text-anchor="end" font-size="10.8" fill="#1e293b">0</text><line x1="228" y1="170" x2="298" y2="170" stroke="#dc2626" stroke-width="2.5" marker-end="url(#cart-r)"></line><circle cx="225" cy="170" r="5" fill="#1e293b" stroke="#ffffff" stroke-width="1.8"></circle><circle cx="307" cy="170" r="5" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"></circle><text x="215" y="196" text-anchor="end" font-size="11" font-weight="bold" fill="#1e293b">cartel split (30, 30)</text><text x="275" y="140" text-anchor="end" font-size="11" fill="#dc2626">Firm 1 cheats</text><text x="275" y="154" text-anchor="end" font-size="11" fill="#dc2626">to q₁ = 45</text><text x="396" y="288" text-anchor="start" font-size="11" font-weight="bold" fill="#2563eb">BR₁</text><text x="396" y="166" text-anchor="start" font-size="11" font-weight="bold" fill="#334155">BR₂</text><text x="250" y="330" text-anchor="middle" font-size="11.5" fill="#1e293b">q₁ (units)</text><text x="20" y="170" text-anchor="middle" font-size="11.5" fill="#1e293b" transform="rotate(-90 20 170)">q₂ (units)</text></svg>' },
        ] },
        { q: 'Firm 1 (rows) chooses A or B; Firm 2 (columns) chooses X or Y. Payoffs (Firm 1, Firm 2) in ₹ lakh: (A, X) = (4, 3); (A, Y) = (1, 5); (B, X) = (2, 1); (B, Y) = (3, 2). Does either firm have a dominant strategy, and what is the Nash equilibrium?', solution: [
          'Setup: compare Firm 1\'s payoffs down each column, Firm 2\'s across each row.',
          'Take X: Firm 1 compares 4 from A with 2 from B, so A is best against X.',
          'Take Y: Firm 1 compares 1 from A with 3 from B, so B is best against Y — no dominance for Firm 1.',
          'Check Firm 2: against A it compares 3 with 5; against B, 1 with 2 — Y wins both.',
          'So, Y is dominant for Firm 2, and Firm 1\'s best response to Y is B.',
          'Hence the equilibrium pairs Firm 2\'s dominant strategy with Firm 1\'s best response to it.',
        ], answer: 'Y is a dominant strategy for Firm 2; the Nash equilibrium is (B, Y) with payoffs (3, 2).' },
        { q: 'Two firms face P = 120 − Q and each has a constant marginal cost of ₹ 12 per unit (an assumed cost level). Is the quantity pair (36, 36) a Nash equilibrium? Find the price and each firm\'s profit.', solution: [
          'Setup: with marginal cost 12, firm 1\'s profit is $q_1(108 - q_1 - q_2)$.',
          'Differentiate: $108 - 2q_1 - q_2 = 0$, so $q_1 = (108 - q_2)/2$.',
          'Check firm 1: if $q_2 = 36$, the best response is $(108 - 36)/2 = 36$, exactly what it makes; firm 2 is symmetric.',
          'So, the pair passes; output is 72 and the price is $120 - 72 = 48$.',
          'So, each margin is $48 - 12 = 36$ on 36 units, a profit of $36 \\times 36 = 1{,}296$.',
        ], answer: '(36, 36) is a Nash equilibrium; the price is 48 and each firm earns 1,296.' },
      ] },
    ] },
  ],
}

const lesson5: Lesson = {
  id: 'micro-the-prisoners-dilemma-tournament',
  number: '7.5',
  title: 'CASE STUDY: The Prisoners\u2019 Dilemma Tournament',
  concepts: [
    'prisoners\u2019 dilemma',
    'dominant strategy',
    'tit-for-tat',
    'repeated game',
    'shadow of the future',
    'critical discount factor',
    'price war',
    'antitrust honesty',
  ],
  objectives: [
    'Define the prisoners\u2019 dilemma with the payoff ranking T > R > P > S and prove that defecting dominates in the one-shot pricing game',
    'Recount the design and outcome of Axelrod\u2019s 1980 tournament and state the four properties that made tit-for-tat win',
    'Compute cooperate-forever and defect-once payoffs over a five-round horizon and find the horizon at which repetition sustains the cartel price',
    'Apply the critical discount factor test to judge whether a repeated cartel price is self-enforcing',
    'Explain why cooperation between rival firms helps the firms and harms buyers, and why competition law polices it',
  ],
  prerequisites: ['micro-nash-introduced'],
  blocks: [
    {
      kind: 'para',
      text: 'Lessons 7.1 to 7.4 built the oligopolist\u2019s toolkit: the kinked demand curve, Cournot and Bertrand rivalry, Stackelberg\u2019s first-mover logic, and the Nash equilibrium — a plan from which no player wants to deviate alone. This closing case study turns it on one question: **can two rival firms keep a cartel price alive when each is tempted to cheat?**',
    },
    {
      kind: 'para',
      text: 'The answer comes in two acts. Meet once, and cheating is a dominant strategy — the cartel collapses. Meet the same rivals again and again, and the shadow of the future can make cooperation the profitable choice. In 1980 Robert Axelrod made this vivid with a computer tournament: game theorists submitted strategies for a repeated prisoners\u2019 dilemma, and the winner was the simplest entry in the field — Anatol Rapoport\u2019s TIT-FOR-TAT.',
    },
    { kind: 'heading', text: 'The Dilemma in Economic Dress' },
    {
      kind: 'para',
      text: 'Cast the tale in economic dress. Two rival firms, Firm A and Firm B, have drifted into a quiet understanding to sell at the same high cartel price. Each chooses its move for the season, simultaneously and in secret. **Cooperate** means holding that price; **Defect** means quietly cutting it to steal the rival\u2019s customers. Take the season\u2019s profits, in assumed payoff units, as: $10$ each if both hold; $12$ for the cutter and $2$ for the holder if one undercuts; $4$ each if both cut. The mirror case swaps the two numbers.',
    },
    {
      kind: 'para',
      text: 'This is the prisoners\u2019 dilemma; the prosecutor\u2019s cells and the confession are retold below. The story is not what matters — the payoff pattern is, and it reappears in every cartel, price war and arms race.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Prisoners\u2019 Dilemma',
      text: 'A two-player game is said to be a prisoners\u2019 dilemma if each player has a strictly dominant strategy and the resulting equilibrium is worse for both than an outcome both prefer. With payoffs in the order temptation $T$ (defect while the rival cooperates), reward $R$ (both cooperate), punishment $P$ (both defect) and sucker $S$ (cooperate while the rival defects), the defining conditions are $T > R > P > S$ and $2R > T + S$. Thus, $12 > 10 > 4 > 2$ is a prisoners\u2019 dilemma.',
    },
    { kind: 'para', text: 'For example, run the dominance check for Firm A, cell by cell.' },
    {
      kind: 'list',
      items: [
        'If Firm B keeps the price, Firm A earns $10$ by keeping and $12$ by cutting.',
        'If Firm B cuts, Firm A earns $2$ by keeping and $4$ by cutting.',
        'The comparison never refers to Firm B\u2019s choice, so cutting dominates for Firm A — and, by symmetry, for Firm B too.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'para',
      text: 'The figure below draws the whole argument. In every cell, a red arrow marks a profitable unilateral switch — one firm changing only its own move. Every arrow points toward Cut price, and none leaves the $(4, 4)$ cell: the Nash equilibrium in dominant strategies.',
    },
    {
      kind: 'figure',
      caption: 'The one-shot pricing dilemma. Each cell shows the season\u2019s payoffs as (Firm A, Firm B), in profit units. Red arrows mark each firm\u2019s profitable unilateral switch: from (10, 10) two leave, each firm eyeing the 12 next door; from (2, 12) and (12, 2) only the loser\u2019s leaves; none leaves (4, 4), the dominant-strategy Nash equilibrium. Both firms would rather sit at (10, 10); neither can hold it alone.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 470" role="img" aria-label="Payoff matrix of the one-shot pricing dilemma with dominant-strategy arrows and the Nash cell highlighted" style="width:100%;height:auto"><defs><marker id="f751a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/></marker></defs><text x="400" y="30" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#059669" letter-spacing="2">FIRM B</text><text x="287" y="56" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" fill="#1e293b">Keep price</text><text x="287" y="73" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" fill="#64748b">(Cooperate)</text><text x="513" y="56" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="600" fill="#1e293b">Cut price</text><text x="513" y="73" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" fill="#64748b">(Defect)</text><text transform="rotate(-90 30 245)" x="30" y="245" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#059669" letter-spacing="2">FIRM A</text><text x="165" y="156" text-anchor="end" font-family="Georgia, serif" font-size="13" font-weight="600" fill="#1e293b">Keep price</text><text x="165" y="173" text-anchor="end" font-family="Georgia, serif" font-size="11.5" fill="#64748b">(Cooperate)</text><text x="165" y="306" text-anchor="end" font-family="Georgia, serif" font-size="13" font-weight="600" fill="#1e293b">Cut price</text><text x="165" y="323" text-anchor="end" font-family="Georgia, serif" font-size="11.5" fill="#64748b">(Defect)</text><rect x="175" y="95" width="450" height="300" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="400" y="245" width="225" height="150" fill="#e2e8f0"/><line x1="400" y1="95" x2="400" y2="395" stroke="#2563eb" stroke-width="1.6"/><line x1="175" y1="245" x2="625" y2="245" stroke="#2563eb" stroke-width="1.6"/><rect x="400" y="245" width="225" height="150" fill="none" stroke="#dc2626" stroke-width="3"/><text x="287" y="151" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#1e293b">(10, 10)</text><text x="287" y="175" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#64748b">reward \u00b7 R = 10 each</text><line x1="230" y1="193" x2="230" y2="223" stroke="#dc2626" stroke-width="2.5" marker-end="url(#f751a)"/><text x="230" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">A: 10 \u2192 12</text><line x1="270" y1="208" x2="310" y2="208" stroke="#dc2626" stroke-width="2.5" marker-end="url(#f751a)"/><text x="335" y="212" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">B: 10 \u2192 12</text><text x="512" y="151" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#1e293b">(2, 12)</text><text x="512" y="175" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#64748b">sucker for A \u00b7 temptation for B</text><line x1="455" y1="193" x2="455" y2="223" stroke="#dc2626" stroke-width="2.5" marker-end="url(#f751a)"/><text x="455" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">A: 2 \u2192 4</text><text x="560" y="212" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#64748b">B: nothing to gain</text><text x="287" y="301" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#1e293b">(12, 2)</text><text x="287" y="325" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#64748b">temptation for A \u00b7 sucker for B</text><text x="230" y="388" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#64748b">A: nothing to gain</text><line x1="270" y1="358" x2="310" y2="358" stroke="#dc2626" stroke-width="2.5" marker-end="url(#f751a)"/><text x="335" y="362" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">B: 2 \u2192 4</text><text x="512" y="301" text-anchor="middle" font-family="Georgia, serif" font-size="20" font-weight="700" fill="#1e293b">(4, 4)</text><text x="512" y="325" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#64748b">punishment \u00b7 P = 4 each</text><text x="512" y="357" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#dc2626" letter-spacing="1">NASH EQUILIBRIUM</text><text x="512" y="377" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">no profitable switch remains</text><line x1="70" y1="415" x2="102" y2="415" stroke="#dc2626" stroke-width="2.5" marker-end="url(#f751a)"/><text x="112" y="419" font-family="Georgia, serif" font-size="11.5" fill="#1e293b">Red arrow: one firm\u2019s profitable switch, holding the rival\u2019s move fixed</text><text x="55" y="439" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#dc2626">Every arrow points toward Cut price, and none leaves (4, 4) \u2014 the dominant-strategy Nash equilibrium</text><text x="55" y="459" font-family="Georgia, serif" font-size="11" fill="#64748b">Payoffs shown as (Firm A, Firm B), in profit units per period</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the arrows cell by cell. From $(10, 10)$ two switches beckon — cooperation is jointly best, individually unstable. From $(2, 12)$ the sucker wants out: cutting too would earn 4, not 2. At $(4, 4)$ the arrows stop: cutting is already the better reply to a cutter. Rational moves deliver 4 each where 10 sat available.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Individually Rational, Collectively Disastrous',
      text: 'Nobody here is stupid or unlucky. Both firms reason flawlessly, each takes the best available action given the other\u2019s move — and that is exactly why they land at $(4, 4)$. When private gain and joint gain point in different directions, self-interest buries a prize both players can see.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'From RAND to Axelrod',
      text: 'The game was framed at the RAND Corporation in 1950 by Merrill Flood and Melvin Dresher; Albert W. Tucker soon named it, dressing the payoffs in a story of two prisoners deciding separately whether to confess. Axelrod\u2019s tournament revealed the game\u2019s other face: repetition can rescue cooperation.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Prisoners\u2019 dilemma',
          def: 'A game in which each player has a dominant strategy and the equilibrium is worse for both than mutual cooperation; payoffs ordered $T > R > P > S$ and $2R > T + S$.',
        },
        { term: 'Dominant strategy', def: 'An action that yields a strictly higher payoff than every alternative, whatever the rivals choose.' },
        { term: 'Dominant-strategy equilibrium', def: 'The outcome in which every player plays a dominant strategy; automatically a Nash equilibrium.' },
        { term: 'Cartel', def: 'An agreement among rival sellers, explicit or tacit, to restrict output or hold prices above the competitive level.' },
      ],
    },
    { kind: 'heading', text: 'Axelrod\u2019s Tournament' },
    {
      kind: 'para',
      text: 'By the late 1970s the one-shot logic was settled; the open question was whether repetition changes it. Axelrod invited game theorists to submit computer programs, each a complete strategy — a rule telling the machine what to play in each round as a function of the history so far. Every entry played every other entry, and itself, in a long fixed series of rounds per pairing; the highest total won.',
    },
    {
      kind: 'para',
      text: 'The field was strikingly varied: some programs modelled their rivals from past play, some probed with test defections hunting for partners to exploit, some were stubborn cooperators. The shortest entry, from the psychologist and game theorist Anatol Rapoport, is stated in full below. Called TIT-FOR-TAT, it won outright — and when Axelrod ran a second round with a larger field built to dethrone the champion, tit-for-tat won again.',
    },
    {
      kind: 'algorithm',
      title: 'Rapoport\u2019s entry: TIT-FOR-TAT',
      lines: [
        { code: 'Round 1: play Cooperate.', note: 'Open with trust \u2014 never be the first to defect.' },
        { code: 'Round 2 onwards: play the rival\u2019s move from the previous round.', note: 'Mirror: reward cooperation, punish defection once.' },
      ],
      note: 'The simplest strategy in the field \u2014 and the winner of both tournaments.',
    },
    {
      kind: 'para',
      text: 'Let the result surprise you: tit-for-tat wins no pairing outright — it draws level with cooperators and loses to defectors, as the example below computes. It wins the tournament, the sum over all pairings, by harvesting the reward 10 from every willing partner while limiting its losses against the rest.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Repeated game', def: 'A game in which the same players face the same situation over multiple rounds, payoffs accumulating.' },
        { term: 'Strategy (repeated)', def: 'A complete plan specifying a player\u2019s move in every round as a function of the history so far.' },
        { term: 'Tit-for-tat', def: 'Cooperate on the first round, then copy the rival\u2019s previous move; winner of Axelrod\u2019s 1980 tournaments.' },
        { term: 'Grim trigger', def: 'Cooperate until the first defection, then defect forever; the harshest punishment a repeated game allows.' },
      ],
    },
    { kind: 'heading', text: 'Why Tit-for-Tat Won' },
    {
      kind: 'para',
      text: 'Axelrod analysed what the winners had in common; the findings read like a commentary on our payoff matrix. Four properties did the work — the table names them, the paragraphs below give each its payoff logic.',
    },
    {
      kind: 'table',
      caption: 'The four winning properties of tit-for-tat and the payoff logic behind each.',
      head: ['Property', 'What it does', 'Payoff logic'],
      rows: [
        ['Nice', 'Never defects first', 'It never drags a willing cooperator into the punishment cell, so both keep collecting the reward 10.'],
        ['Retaliatory', 'Answers a defection at the next round', 'The stab gains 2, but each punishment round then loses 6 (4 instead of 10).'],
        ['Forgiving', 'Returns to cooperation after one punishment', 'A permanent feud locks both at 4; forgiveness reopens the 10 stream once the rival mends its ways.'],
        ['Clear', 'Easy for any rival to read', 'The rival foresees that cooperation is repaid and defection punished, so cooperation becomes its best response.'],
      ],
    },
    {
      kind: 'para',
      text: '**Nice.** A defection only earns the temptation 12 when the rival keeps cooperating — and against another nice strategy that chance never arises. Every top-scoring entry was nice; the exploiters prospered only by damaging their partners, which is no way to win a round-robin.',
    },
    {
      kind: 'para',
      text: '**Retaliatory.** Niceness alone would be eaten alive at $(2, 12)$. Tit-for-tat retaliates at the very next round, moving the pair into the punishment cell: the stab earned 2 extra, and every later round earns 4 instead of 10, until cooperation returns. One punishment round already outweighs the stab; four turn a 2-point gain into a 22-point loss.',
    },
    {
      kind: 'para',
      text: '**Forgiving.** Retaliation without forgiveness is the grim trigger: defect forever after the first offence. That threat is powerful but brittle — against a rival that defects once, by accident or experiment, it locks both at 4 for the rest of the relationship. Tit-for-tat punishes exactly once, then accepts the rival\u2019s return to $(10, 10)$.',
    },
    {
      kind: 'para',
      text: '**Clear.** A strategy can teach only what a rival can read. Tit-for-tat\u2019s rule is transparent: within a round or two, any rival learns that cooperation is answered with cooperation and defection with immediate defection. The rival can see in advance that a stab pays 2 today and costs 6 per round tomorrow — Nash reasoning in slow motion.',
    },
    {
      kind: 'example',
      title: 'Tit-for-tat meets an always-defect rival over five rounds',
      steps: [
        'Set up: Firm A plays tit-for-tat against Firm B playing ALWAYS-DEFECT; the payoffs are those of the matrix above; the game lasts five rounds.',
        'Round 1: Firm A opens with cooperation while Firm B defects \u2014 payoffs $(2, 12)$.',
        'Rounds 2 to 5: Firm A copies the previous defection, so both defect \u2014 payoffs $(4, 4)$ each round.',
        'Totals: Firm A earns $2 + 4 \\times 4 = 18$; Firm B earns $12 + 4 \\times 4 = 28$.',
        'Hence the defector wins this pairing, 28 to 18 \u2014 a thin harvest beside the $10 \\times 5 = 50$ that two cooperators collect from each other.',
      ],
      answer: 'Tit-for-tat loses the pairing 18 to 28, yet the cooperative pairings it harvests across the tournament are worth far more.',
    },
    { kind: 'heading', text: 'The Shadow of the Future' },
    {
      kind: 'para',
      text: 'Now the deep lesson. The one-shot analysis treats every meeting in isolation, but established firms meet the same rivals again and again, and that changes what a defection costs: the defector\u2019s ledger does not close today. Economists call this the shadow of the future. Work the arithmetic: Firm B plays tit-for-tat, and Firm A weighs holding the cartel price for five rounds against cutting in round 1 and taking the punishment afterwards, at a discount factor of 1 — tomorrow counts in full. The display below states the totals; the figure beneath draws the two ledgers round by round.',
    },
    {
      kind: 'equation',
      latex: '10 \\times 5 = 50 \\qquad \\text{versus} \\qquad 12 + 4 \\times 4 = 12 + 16 = 28',
      note: 'Five-round totals at a discount factor of 1: cooperate throughout, against defect once and be punished for the remaining four rounds.',
    },
    {
      kind: 'figure',
      caption: 'The repeated-game ledger over five rounds, Firm A\u2019s view against a tit-for-tat rival, at a discount factor of 1. Top strip: holding the price pays 10 every round \u2014 $10 \\times 5 = 50$. Bottom strip: cutting once pays 12 in round 1, then 4 in each later round \u2014 $12 + 4 \\times 4 = 28$. The gain from the stab is 2; its cost is $6 \\times 4 = 24$; the cartel price survives because 50 beats 28.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 690 512" role="img" aria-label="Five-round bar ledger comparing cooperation, total 50, with defect-once-then-punished, total 28" style="width:100%;height:auto"><text x="130" y="62" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">Path 1 \u00b7 Keep the cartel price \u2014 Cooperate in every round</text><text x="130" y="84" font-family="Georgia, serif" font-size="10.5" fill="#64748b">reward R = 10 in each of the five rounds</text><line x1="118" y1="112" x2="118" y2="200" stroke="#1e293b" stroke-width="1.4"/><text x="112" y="124" text-anchor="end" font-family="Georgia, serif" font-size="10.5" fill="#64748b">10</text><line x1="118" y1="200" x2="556" y2="200" stroke="#1e293b" stroke-width="1.5"/><rect x="130" y="120" width="58" height="80" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/><rect x="218" y="120" width="58" height="80" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/><rect x="306" y="120" width="58" height="80" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/><rect x="394" y="120" width="58" height="80" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/><rect x="482" y="120" width="58" height="80" fill="#2563eb" stroke="#1e293b" stroke-width="1.2"/><text x="159" y="112" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">10</text><text x="247" y="112" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">10</text><text x="335" y="112" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">10</text><text x="423" y="112" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">10</text><text x="511" y="112" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">10</text><text x="159" y="219" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 1</text><text x="247" y="219" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 2</text><text x="335" y="219" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 3</text><text x="423" y="219" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 4</text><text x="511" y="219" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 5</text><text x="159" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 10</text><text x="247" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 20</text><text x="335" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 30</text><text x="423" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 40</text><text x="511" y="238" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 50</text><text x="130" y="294" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e293b">Path 2 \u00b7 Cut price in round 1 \u2014 Defect, then take the punishment</text><text x="159" y="308" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">temptation T = 12</text><text x="423" y="308" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#d97706">punishment P = 4 per round</text><line x1="118" y1="326" x2="118" y2="430" stroke="#1e293b" stroke-width="1.4"/><line x1="114" y1="334" x2="118" y2="334" stroke="#1e293b" stroke-width="1.2"/><line x1="114" y1="398" x2="118" y2="398" stroke="#1e293b" stroke-width="1.2"/><text x="112" y="338" text-anchor="end" font-family="Georgia, serif" font-size="10.5" fill="#64748b">12</text><text x="112" y="402" text-anchor="end" font-family="Georgia, serif" font-size="10.5" fill="#64748b">4</text><line x1="118" y1="430" x2="556" y2="430" stroke="#1e293b" stroke-width="1.5"/><rect x="130" y="334" width="58" height="96" fill="#dc2626" stroke="#dc2626" stroke-width="1.2"/><rect x="218" y="398" width="58" height="32" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="306" y="398" width="58" height="32" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="394" y="398" width="58" height="32" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><rect x="482" y="398" width="58" height="32" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="159" y="328" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#dc2626">12</text><text x="247" y="390" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#d97706">4</text><text x="335" y="390" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#d97706">4</text><text x="423" y="390" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#d97706">4</text><text x="511" y="390" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#d97706">4</text><text x="159" y="449" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 1</text><text x="247" y="449" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 2</text><text x="335" y="449" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 3</text><text x="423" y="449" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 4</text><text x="511" y="449" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#059669">Round 5</text><text x="159" y="468" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 12</text><text x="247" y="468" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 16</text><text x="335" y="468" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 20</text><text x="423" y="468" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 24</text><text x="511" y="468" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#1e293b">\u03a3 28</text><text transform="rotate(-90 40 275)" x="40" y="275" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#64748b">Firm A payoff per round (profit units)</text><text x="622" y="148" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#2563eb">50</text><text x="622" y="170" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#64748b">cooperation total</text><text x="622" y="258" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#64748b">difference</text><text x="622" y="278" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#dc2626">50 \u2212 28 = 22</text><text x="622" y="296" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#dc2626">lost to the price war</text><text x="622" y="376" text-anchor="middle" font-family="Georgia, serif" font-size="30" font-weight="700" fill="#dc2626">28</text><text x="622" y="398" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" fill="#64748b">defect-once total</text><text x="345" y="496" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#64748b">Discount factor \u03b4 = 1: every round\u2019s payoff counts in full</text></svg>',
    },
    {
      kind: 'para',
      text: 'Read the strips together. On the cooperative path the bars stand level at 10 and the total climbs $10, 20, 30, 40, 50$. On the defecting path the first bar stands taller than anything on the cooperative strip, then four bars shrink to 4 and the total crawls $12, 16, 20, 24, 28$. The tall bar is the bait; the short bars are the bill.',
    },
    {
      kind: 'example',
      title: 'The five-round ledger, computed line by line',
      steps: [
        'Set up: Firm B plays tit-for-tat; Firm A either keeps the cartel price in all five rounds or cuts in round 1 and plays out the punishment; the discount factor is 1, so payoffs simply add.',
        'Cooperative stream: $10 + 10 + 10 + 10 + 10 = 10 \\times 5 = 50$.',
        'Defecting stream: $12 + 4 + 4 + 4 + 4 = 12 + 4 \\times 4 = 28$.',
        'Gain from the stab: $12 - 10 = 2$ in round 1.',
        'Cost of the stab: $(10 - 4) \\times 4 = 6 \\times 4 = 24$ across rounds 2 to 5.',
        'Hence defecting nets $2 - 24 = -22$, and holding the cartel price pays 22 payoff units more.',
      ],
      answer: 'Cooperation pays 50 against 28 \u2014 the shadow of the future turns the one-shot incentive inside out.',
    },
    {
      kind: 'derivation',
      title: 'How Many Rounds Does the Cartel Price Need?',
      statement: 'With reward R = 10, temptation T = 12 and punishment P = 4, find every horizon length N for which cooperating throughout beats defecting once and then being punished, at a discount factor of 1.',
      steps: [
        {
          label: 'Write the cooperative stream',
          formula: 'R \\times N = 10N',
          explanation: 'Cooperation earns the reward 10 in each of N rounds; with no discounting, payoffs add.',
        },
        {
          label: 'Write the defecting stream',
          formula: 'T + P \\times (N - 1) = 12 + 4(N - 1)',
          explanation: 'The stab collects 12 in round 1; each of the remaining N \u2212 1 rounds pays the punishment 4.',
        },
        {
          label: 'Set cooperation at least as good',
          formula: '10N \\ge 12 + 4(N - 1)',
          explanation: 'Keep the cartel price when the first stream is worth at least the second.',
        },
        {
          label: 'Expand and collect terms',
          formula: '10N \\ge 4N + 8 \\quad \\Rightarrow \\quad 6N \\ge 8',
          explanation: 'The right side is $12 + 4N - 4 = 4N + 8$; subtracting 4N isolates the comparison in N.',
        },
        {
          label: 'Solve for the horizon',
          formula: 'N \\ge \\tfrac{8}{6} = \\tfrac{4}{3}',
          explanation: 'Divide by 6: any horizon of two or more whole rounds clears the bar.',
        },
      ],
      result: 'Cooperating throughout beats the single stab for every whole horizon $N \\ge 2$ \u2014 a two-round relationship already makes the cartel price profitable.',
    },
    {
      kind: 'formula',
      name: 'Shadow-of-the-future test, finite horizon',
      latex: 'R \\times N \\ge T + P \\times (N - 1)',
      note: 'Keep the price only if the reward stream over N rounds beats the temptation plus N \u2212 1 punishment rounds.',
    },
    {
      kind: 'para',
      text: 'Markets rarely announce a last meeting, and future profit is rarely worth as much as present profit. Introduce the discount factor $\\delta$ — the number between 0 and 1 at which a firm values a payoff one round away. Over an indefinite relationship the cooperative stream is worth $10 + 10\\delta + 10\\delta^2 + \\cdots$ and the defecting stream $12 + 4\\delta + 4\\delta^2 + \\cdots$. The comparison delivers a rule worth memorising.',
    },
    {
      kind: 'derivation',
      title: 'The Critical Discount Factor',
      statement: 'Firm B enforces the price with the grim trigger: cooperate until the first defection, then defect forever. Find the smallest discount factor \u03b4 at which Firm A prefers cooperating throughout.',
      steps: [
        {
          label: 'Value the cooperative stream',
          formula: '\\frac{10}{1 - \\delta}',
          explanation: 'Cooperation pays 10 each round; the discounted stream $10 + 10\\delta + 10\\delta^2 + \\cdots$ is a geometric series.',
        },
        {
          label: 'Value the deviation',
          formula: '12 + \\frac{4\\delta}{1 - \\delta}',
          explanation: 'The stab collects 12 at once; thereafter both defect, a punishment stream worth $4\\delta/(1 - \\delta)$.',
        },
        {
          label: 'Require cooperation to win',
          formula: '\\frac{10}{1 - \\delta} \\ge 12 + \\frac{4\\delta}{1 - \\delta}',
          explanation: 'Firm A keeps the price when the first stream is worth at least the second.',
        },
        {
          label: 'Clear the denominator',
          formula: '10 \\ge 12 - 12\\delta + 4\\delta = 12 - 8\\delta',
          explanation: 'Multiply both sides by $1 - \\delta > 0$ and expand.',
        },
        {
          label: 'Solve for the discount factor',
          formula: '8\\delta \\ge 2 \\quad \\Rightarrow \\quad \\delta \\ge \\tfrac{2}{8} = 0.25',
          explanation: 'The temptation premium of 2 must be covered by eight \u03b4-units of avoided punishment.',
        },
      ],
      result: 'Cooperation is profitable for every discount factor $\\delta \\ge 0.25$ \u2014 the firm needs to value next round at only a quarter of this round.',
    },
    {
      kind: 'formula',
      name: 'Critical discount factor for cartel discipline',
      latex: '\\delta^{*} = \\frac{T - R}{T - P}',
      note: 'The smallest discount factor at which cooperating forever beats defecting once against a grim-trigger rival; here 2/8 = 0.25.',
    },
    {
      kind: 'formula',
      name: 'Payoff ranking that defines a prisoners\u2019 dilemma',
      latex: 'T > R > P > S \\quad \\text{and} \\quad 2R > T + S',
      note: 'The first line makes defecting dominant; the second ensures a cooperating pair out-earns two firms taking turns stabbing \u2014 here, 20 > 14.',
    },
    {
      kind: 'para',
      text: 'One warning. The five-round ledger assumed the punishment actually lands — that rounds remain in which a rival can retaliate. If both firms know the game ends after round 5, the last round has no tomorrow, and the shadow of the future vanishes exactly where it is needed most.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The Known Last Round',
      text: 'With a known final round, cooperation unravels by backward induction: in the last round defecting pays 12 against 10 and no punishment can follow, so both defect; seeing that, round 4 is effectively the last round, and both defect there too — and so on back to round 1. Repetition rescues cooperation only when the horizon is unknown or open-ended, as in Axelrod\u2019s tournament and in real market rivalry.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Shadow of the future', def: 'The influence of future rounds on today\u2019s choice; what makes a defection expensive over the repeated relationship.' },
        { term: 'Discount factor', def: 'The number $\\delta$ between 0 and 1 at which a player values a payoff one round later; $\\delta = 1$ counts the future in full.' },
        { term: 'Critical discount factor', def: 'The smallest $\\delta$ at which cooperating forever beats defecting once: $(T - R)/(T - P)$.' },
        { term: 'Price war', def: 'The punishment state of a repeated pricing game, in which all parties cut price and earn the punishment payoff.' },
      ],
    },
    { kind: 'heading', text: 'OPEC: A Repeated Game in Public' },
    {
      kind: 'para',
      text: 'Set the abstract firms aside and watch the register the whole world reads: OPEC, the Organization of the Petroleum Exporting Countries — national governments that meet repeatedly to set production quotas. The structure is our game. Every member wants the cartel price to hold; every member is tempted to pump above its quota, collecting extra revenue and market share while the others hold the line. If enough members over-produce, supply rises, the price falls, and the group lands in the punishment cell — a price war that hurts every producer.',
    },
    {
      kind: 'para',
      text: 'Why does the cartel hold together at all? Because the members meet again and again: a member that over-produces this quarter can expect its partners — or the whole quota — to give way afterwards, and the shadow of the future is long and heavy in oil. The same logic marks the limits: members under financial stress, or who value the present too intensely (a small effective $\\delta$), are the classic quota-breakers — the repeated game playing out in public.',
    },
    {
      kind: 'para',
      text: 'Now the honesty this chapter owes you. For the two firms, cooperation looked virtuous all lesson: 10 beats 4. But the cooperation of rival firms has a silent third party. When both hold the cartel price, buyers pay more than the competitive level — the entire point of the cartel. What is profitable for the players is expensive for everyone they sell to.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Cooperation Is Not Always a Virtue',
      text: 'Game theory is morally neutral: the shadow of the future rewards cooperation whether the players are friends, governments avoiding war — or rivals fixing prices. That last case is why competition law exists. India\u2019s Competition Act, 2002, like antitrust law elsewhere, prohibits agreements between competitors to fix prices or limit output. The shadow of the future explains why cartels can endure; the law exists because they can.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'How This Lesson Is Examined',
      text: 'Exam-style items here follow three patterns: identify the dominant strategy and Nash equilibrium of a given matrix; compute cooperate-forever versus defect-once totals over a stated horizon, the 50-versus-28 style; and explain in words why repetition, the four properties, or the discount factor sustains a cartel price. The exercises below drill all three — write the arithmetic explicitly; the marks live in the ledger.',
    },
    { kind: 'heading', text: 'What the Tournament Teaches' },
    {
      kind: 'para',
      text: 'Pull the case study together. One-shot, defection dominates and $(4, 4)$ is the only Nash equilibrium — the firms walk away from the 10s they could have shared. Repeated, the ledger flips: a stab that gains 2 today costs 6 per round tomorrow, so a horizon of two rounds or more — or a discount factor above 0.25 — makes the cartel price profitable. The tournament supplied the strategy: niceness, retaliation, forgiveness and clarity.',
    },
    {
      kind: 'para',
      text: 'The bridge to policy is the same ledger read from the buyers\u2019 side: repetition is the cartel\u2019s glue, so the buyers\u2019 protection cannot wait for the cartel to collapse by itself. And the bridge to the rest of economics is one sentence: incentives depend on the shadow of the future. Change how long players expect to deal with each other, and you change what cooperation is worth — the tournament\u2019s real prize.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'In the one-shot pricing game of this lesson, which statement is correct?',
          options: [
            'Cooperate is a dominant strategy for each firm',
            'Neither firm has a dominant strategy',
            'Defect dominates for each firm, so (Defect, Defect) is the Nash equilibrium',
            '(Cooperate, Cooperate) is Nash because it maximises joint profit',
          ],
          answer: 2,
          explain: 'Defecting beats cooperating whether the rival keeps the price (12 against 10) or cuts it (4 against 2), so Defect dominates for both. Option A reverses the comparison; option D confuses joint optimisation with equilibrium — (10, 10) is better for both but unstable; option C fails because dominance settles the game outright.',
        },
        {
          q: 'What exactly does the strategy tit-for-tat do?',
          options: [
            'Defects first, then cooperates if the rival cooperates',
            'Cooperates in the first round, then copies the rival\u2019s move from the previous round',
            'Cooperates forever, whatever the rival does',
            'Cooperates until the first defection, then defects forever',
          ],
          answer: 1,
          explain: 'Rapoport\u2019s rule: open with cooperation, then mirror the previous move. Option C is a pure pacifist, exploitable at (2, 12); option D is the grim trigger, which never forgives; option A inverts the rule.',
        },
        {
          q: 'Against a tit-for-tat rival, defecting in round 1 of a five-round game at a discount factor of 1 earns Firm A what total?',
          options: ['50', '28', '12', '24'],
          answer: 1,
          explain: 'The stab collects 12 in round 1, then four punishment rounds at 4 each: 12 + 4 \u00d7 4 = 28. Option 50 is the cooperative stream 10 \u00d7 5; 24 counts only three punishment rounds; 12 forgets the game continues.',
        },
        {
          q: 'According to Axelrod\u2019s analysis, why did tit-for-tat win the tournament?',
          options: [
            'It elicited cooperation \u2014 it was nice, retaliatory, forgiving and clear',
            'It exploited weaker entries more effectively than any rival',
            'It defected early to build a lead',
            'Its complexity let it model each rival',
          ],
          answer: 0,
          explain: 'Never defecting first, punishing at once, forgiving one round later and being easy to read let tit-for-tat harvest the reward 10 from every willing cooperator while limiting losses against defectors. Options B and D describe the exploitative entries; option C contradicts niceness, shared by every top entry.',
        },
        {
          q: 'Two rival firms interact repeatedly and hold prices well above the competitive level. For society \u2014 the buyers \u2014 this cooperation is:',
          options: [
            'beneficial \u2014 a stable price is always efficient',
            'harmful \u2014 the firms\u2019 cooperation is a cartel that raises buyer prices, hence prohibited by competition law',
            'neutral \u2014 game theory makes no welfare judgements',
            'beneficial \u2014 joint profit maximisation maximises total surplus',
          ],
          answer: 1,
          explain: 'Cooperation for the firms is collusion for their customers: the cartel price transfers surplus from buyers to sellers and restricts output — the reason the Competition Act, 2002 and its counterparts treat price-fixing as a grave offence. Options A and D echo cartel apologetics; option C is false — welfare economics ranks these outcomes.',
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
              q: 'Verify cell by cell that (Defect, Defect) is the only Nash equilibrium of the one-shot game.',
              solution: [
                'Set up: an equilibrium is a pair where neither firm gains by switching alone.',
                'Check (Cooperate, Cooperate): Firm A can switch and earn 12 instead of 10; by symmetry so can Firm B.',
                'Check (Cooperate, Defect) and (Defect, Cooperate): the firm earning 2 gains by switching to 4 \u2014 not equilibria.',
                'Check (Defect, Defect): switching would cost each firm $4 - 2 = 2$ \u2014 neither deviates.',
                'Hence (Defect, Defect) is the unique Nash equilibrium, in dominant strategies.',
              ],
              answer: '(Defect, Defect) with payoffs (4, 4) is the unique Nash equilibrium.',
            },
            {
              q: 'Firm B plays tit-for-tat. Firm A cooperates in rounds 1\u20133, defects in round 4 only, and cooperates in round 5. Find each firm\u2019s total, and Firm A\u2019s shortfall against unbroken cooperation.',
              solution: [
                'Set up: Firm B cooperates in round 1, then copies Firm A\u2019s previous move \u2014 the strip below traces the rounds.',
                'Rounds 1\u20133: both cooperate \u2014 10 each, 30 apiece.',
                'Round 4: Firm A defects while B cooperates \u2014 (12, 2).',
                'Round 5: Firm A cooperates, B copies the defection \u2014 (2, 12).',
                'Totals: Firm A earns $30 + 12 + 2 = 44$; Firm B earns $30 + 2 + 12 = 44$.',
                'So against $5 \\times 10 = 50$ of unbroken cooperation, the stab costs Firm A $50 - 44 = 6$.',
              ],
              answer: 'Both total 44; the stab nets Firm A \u22126 against 50.',
              figures: [
                {
                  caption: 'The five-round trace: Firm A defects only in round 4, and tit-for-tat B punishes exactly once \u2014 both finish on 44.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 190" role="img" aria-label="Round-by-round trace of tit-for-tat punishing a single round-4 defection once" style="width:100%;height:auto"><text x="72" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="700" fill="#059669">Round 1</text><text x="186" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="700" fill="#059669">Round 2</text><text x="300" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="700" fill="#059669">Round 3</text><text x="414" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="700" fill="#059669">Round 4</text><text x="528" y="24" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="700" fill="#059669">Round 5</text><rect x="20" y="34" width="104" height="118" rx="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><rect x="134" y="34" width="104" height="118" rx="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><rect x="248" y="34" width="104" height="118" rx="7" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><rect x="362" y="34" width="104" height="118" rx="7" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><rect x="476" y="34" width="104" height="118" rx="7" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.8"/><text x="72" y="60" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="600" fill="#1e293b">A: Cooperate</text><text x="186" y="60" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="600" fill="#1e293b">A: Cooperate</text><text x="300" y="60" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="600" fill="#1e293b">A: Cooperate</text><text x="414" y="60" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="600" fill="#7c3aed">A: Defect</text><text x="528" y="60" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="600" fill="#1e293b">A: Cooperate</text><text x="72" y="82" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#1e293b">B: Cooperate</text><text x="186" y="82" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#1e293b">B: Cooperate</text><text x="300" y="82" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#1e293b">B: Cooperate</text><text x="414" y="82" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#1e293b">B: Cooperate</text><text x="528" y="82" text-anchor="middle" font-family="Georgia, serif" font-size="11" fill="#dc2626">B: Defect</text><line x1="30" y1="96" x2="114" y2="96" stroke="#94a3b8" stroke-width="1.2"/><line x1="144" y1="96" x2="228" y2="96" stroke="#94a3b8" stroke-width="1.2"/><line x1="258" y1="96" x2="342" y2="96" stroke="#94a3b8" stroke-width="1.2"/><line x1="372" y1="96" x2="456" y2="96" stroke="#94a3b8" stroke-width="1.2"/><line x1="486" y1="96" x2="570" y2="96" stroke="#94a3b8" stroke-width="1.2"/><text x="72" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#1e293b">(10, 10)</text><text x="186" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#1e293b">(10, 10)</text><text x="300" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#1e293b">(10, 10)</text><text x="414" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#1e293b">(12, 2)</text><text x="528" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#1e293b">(2, 12)</text><text x="300" y="174" text-anchor="middle" font-family="Georgia, serif" font-size="11.5" font-weight="600" fill="#dc2626">Totals: Firm A 44 \u00b7 Firm B 44 \u2014 cooperation throughout would have paid 50 each</text></svg>',
                },
              ],
            },
            {
              q: 'With T = 12, R = 10, P = 4, S = 2, verify the two inequalities that define a prisoners\u2019 dilemma and interpret each.',
              solution: [
                'Ranking test: $T > R > P > S$ reads $12 > 10 > 4 > 2$ \u2014 true at every step.',
                'Repetition test: $2R > T + S$ reads $2 \\times 10 = 20 > 12 + 2 = 14$ \u2014 true.',
                'Read the first: defecting pays whatever the rival does, yet mutual defection at 4 is worse than cooperation at 10.',
                'Read the second: taking turns stabbing averages $(12 + 2)/2 = 7$, below the 10 of steady cooperation.',
                'Hence the matrix is a genuine prisoners\u2019 dilemma, and repetition has a prize worth defending.',
              ],
              answer: '12 > 10 > 4 > 2 and 20 > 14 \u2014 both defining inequalities hold.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: with R = 9, T = 13, P = 5, S = 1 and a grim-trigger rival, find the critical discount factor and verify the boundary.',
              solution: [
                'Recall: $\\delta^{*} = (T - R)/(T - P)$ against a grim-trigger rival.',
                'Substitute: $\\delta^{*} = (13 - 9)/(13 - 5) = 4/8 = 0.5$.',
                'Check at the boundary: cooperation is worth $9/(1 - 0.5) = 18$.',
                'Now defecting is worth $13 + 5 \\times 0.5/(1 - 0.5) = 13 + 5 = 18$ \u2014 equal, confirming the cutoff.',
                'Hence the cartel price is self-enforcing for every \u03b4 above one half.',
              ],
              answer: '\u03b4* = 4/8 = 0.5; both streams equal 18 at the boundary.',
            },
            {
              q: 'Using backward induction and the five-round ledger, explain why a cartel with a known end date collapses even though 50 beats 28.',
              solution: [
                'Take round 5: no tomorrow \u2014 defecting pays 12 against 10 and no punishment can follow.',
                'Now round 4: both foresee round-5 defection, so round 4 is effectively last \u2014 both defect there too.',
                'Continue backwards: rounds 3, 2, 1 fall in turn; cooperation unravels to (Defect, Defect) from round 1.',
                'Contrast the ledger: 50 versus 28 assumed punishment rounds arrive after the stab; with a known end, the defector stabs in the final round.',
                'Hence repetition rescues cooperation only when the horizon is unknown or open-ended.',
              ],
              answer: 'A known end date unravels the cartel to defection in every round.',
            },
            {
              q: 'A cartel member values next quarter at \u03b4 = 0.9; the cartel\u2019s critical discount factor is 0.5. Should the member hold its quota \u2014 and why is the cartel\u2019s durability society\u2019s problem?',
              solution: [
                'Compare: \u03b4 = 0.9 exceeds 0.5, so the discounted reward stream beats the temptation plus the punishment stream.',
                'So over-producing buys the temptation today and invites the price war in every later quarter.',
                'But the members\u2019 cooperation is a higher price and lower output for buyers; the payoff matrix says nothing about the buyers\u2019 surplus.',
                'Hence the member holds the quota and the cartel endures; because it can endure, competition law must police it.',
              ],
              answer: 'Hold the quota \u2014 \u03b4 = 0.9 > 0.5 makes cheating unprofitable; the cartel\u2019s durability is why antitrust law prohibits price-fixing.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson6: Lesson = {
  id: 'micro-controversies-over-antitrust-policy',
  number: '7.6',
  title: '17-3b Controversies over Antitrust Policy',
  concepts: [
    'conscious parallelism',
    'facilitating practices',
    'vertical restraints',
    'resale price maintenance',
    'rule of reason',
    'predatory pricing',
    'recoupment requirement',
    'Lerner index screen',
  ],
  objectives: [
    'State why each antitrust controversy turns on whether a practice harms competition or serves efficiency',
    'Explain how interdependence can produce cartel-like prices without any agreement, using kinked-demand and repeated-game logic',
    'Present both readings of vertical restraints and the rule-of-reason weighing they invite',
    'Compute a recoupment break-even horizon from assumed cost and price data, and state the recoupment requirement',
    'Name the three measurement tools modern antitrust borrows from this book: cross elasticities, the Lerner index, and merger simulation',
  ],
  prerequisites: ['micro-nash-introduced', 'micro-why-monopolies-arise'],
  blocks: [
    {
      kind: 'para',
      text: 'The chapter has built one idea: in an oligopoly, no firm chooses wisely in isolation. Lesson 7.1\'s kinked demand curve explained why rivals\' prices cling together; Lesson 7.5\'s repeated prisoners\' dilemma showed patient firms sustaining a shared monopoly price with no contract at all. Antitrust law — competition law in most of the world — protects competition, not competitors, and nearly every hard case turns on one fork: harm to competition, or efficiency?',
    },
    {
      kind: 'para',
      text: 'The fork is genuine, and this lesson will not hide it. Three controversies follow — identical prices without an agreement, restraints manufacturers place on dealers, and pricing below cost to destroy a rival — each argued on both readings with the chapter\'s own tools.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The antitrust register',
      text: 'The Sherman Act of 1890, the founding United States statute, outlawed agreements in restraint of trade (its first section) and unilateral monopolising conduct (its second); the Clayton Act of 1914 reached exclusive dealing and tying where their effect may be to substantially lessen competition. India\'s Competition Act of 2002 created the Competition Commission of India: Section 3 attacks anti-competitive agreements including cartels; Section 4 attacks abuse of dominance, naming predatory pricing and defining it by selling below cost. The three controversies live in all of these statutes.',
    },
    {
      kind: 'heading',
      text: 'Three Controversies, One Question',
    },
    {
      kind: 'para',
      text: 'Strip each controversy to its skeleton and one structure appears. The **anticompetitive reading** sees the practice used to soften, exclude, or discipline rivals — mimicking what a monopolist would do. The **efficiency reading** sees it solving a real problem of information, service, or investment. Between them sits the question a competition authority must answer; the figure below maps all three controversies in this shape.',
    },
    {
      kind: 'para',
      text: 'Notice what the map does not say. It does not call one reading true and the other a lawyer\'s invention — serious economists stand on both sides. Nor are the doctrinal tests laws of economics: they are legal devices that force a policy question into a shape a court can decide.',
    },
    {
      kind: 'figure',
      caption: 'The three controversies of antitrust policy. In each row, the left panel gives the anticompetitive reading, the right panel the efficiency reading, and the box between them the policy question; the doctrinal test under each box is the doorway through which economics enters the courtroom.',
      svg: '<svg viewBox="0 0 940 656" width="100%" role="img" aria-label="Map of the three antitrust controversies, each with an anticompetitive reading, a policy question, and an efficiency reading" font-family="Arial, sans-serif"><defs><marker id="ah1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#d97706"/></marker></defs><text x="470" y="30" text-anchor="middle" font-size="20" font-weight="bold" fill="#1e293b">Three controversies, one question</text><text x="470" y="52" text-anchor="middle" font-size="12.5" fill="#059669">Each practice carries two readings, and between them stands the question a competition authority must answer</text><text x="470" y="84" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">CONTROVERSY 1 · IDENTICAL PRICES WITHOUT AN AGREEMENT</text><rect x="26" y="94" width="292" height="128" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="172" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="#7c3aed">Anticompetitive reading</text><text x="38" y="134" font-size="11" fill="#1e293b">The outcome mimics a cartel:</text><text x="38" y="150" font-size="11" fill="#1e293b">one monopoly price, shared quiet.</text><text x="38" y="166" font-size="11" fill="#1e293b">Interdependence does what a</text><text x="38" y="182" font-size="11" fill="#1e293b">meeting would have done.</text><rect x="622" y="94" width="292" height="128" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="768" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">Efficiency reading</text><text x="634" y="134" font-size="11" fill="#1e293b">Each firm best-responds alone;</text><text x="634" y="150" font-size="11" fill="#1e293b">a kinked curve makes matching</text><text x="634" y="166" font-size="11" fill="#1e293b">the profitable move. Punish it</text><text x="634" y="182" font-size="11" fill="#1e293b">and you punish oligopoly itself.</text><rect x="338" y="104" width="264" height="82" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/><text x="470" y="124" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#64748b">POLICY QUESTION</text><text x="470" y="144" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">Is matching prices collusion</text><text x="470" y="160" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">when nobody ever agreed?</text><line x1="321" y1="145" x2="335" y2="145" stroke="#d97706" stroke-width="2" marker-end="url(#ah1)"/><line x1="619" y1="145" x2="605" y2="145" stroke="#d97706" stroke-width="2" marker-end="url(#ah1)"/><text x="470" y="204" text-anchor="middle" font-size="10.5" fill="#d97706">doctrinal test: the agreement requirement</text><text x="470" y="264" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">CONTROVERSY 2 · VERTICAL RESTRAINTS ON DEALERS (RPM, EXCLUSIVE DEALING, TYING)</text><rect x="26" y="274" width="292" height="128" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="172" y="294" text-anchor="middle" font-size="12" font-weight="bold" fill="#7c3aed">Anticompetitive reading</text><text x="38" y="314" font-size="11" fill="#1e293b">Forecloses rival suppliers</text><text x="38" y="330" font-size="11" fill="#1e293b">from dealers and shelf space;</text><text x="38" y="346" font-size="11" fill="#1e293b">softens price competition</text><text x="38" y="362" font-size="11" fill="#1e293b">at the retail stage.</text><rect x="622" y="274" width="292" height="128" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="768" y="294" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">Efficiency reading</text><text x="634" y="314" font-size="11" fill="#1e293b">Discounters free-ride on the</text><text x="634" y="330" font-size="11" fill="#1e293b">presale service that others</text><text x="634" y="346" font-size="11" fill="#1e293b">pay for; restraints protect</text><text x="634" y="362" font-size="11" fill="#1e293b">service and brand reputation.</text><rect x="338" y="284" width="264" height="82" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/><text x="470" y="304" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#64748b">POLICY QUESTION</text><text x="470" y="324" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">Do limits on dealers restrain</text><text x="470" y="340" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">trade or protect presale service?</text><line x1="321" y1="325" x2="335" y2="325" stroke="#d97706" stroke-width="2" marker-end="url(#ah1)"/><line x1="619" y1="325" x2="605" y2="325" stroke="#d97706" stroke-width="2" marker-end="url(#ah1)"/><text x="470" y="384" text-anchor="middle" font-size="10.5" fill="#d97706">doctrinal test: the rule of reason</text><text x="470" y="444" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#334155">CONTROVERSY 3 · PRICING BELOW COST (PREDATORY PRICING)</text><rect x="26" y="454" width="292" height="128" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.6"/><text x="172" y="474" text-anchor="middle" font-size="12" font-weight="bold" fill="#7c3aed">Anticompetitive reading</text><text x="38" y="494" font-size="11" fill="#1e293b">Deep pockets burn profit to</text><text x="38" y="510" font-size="11" fill="#1e293b">expel the rival, then raise</text><text x="38" y="526" font-size="11" fill="#1e293b">price above the old level</text><text x="38" y="542" font-size="11" fill="#1e293b">to recoup the losses.</text><rect x="622" y="454" width="292" height="128" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.6"/><text x="768" y="474" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563eb">Efficiency reading</text><text x="634" y="494" font-size="11" fill="#1e293b">Low prices are what</text><text x="634" y="510" font-size="11" fill="#1e293b">competition delivers, and</text><text x="634" y="526" font-size="11" fill="#1e293b">consumers gain the whole</text><text x="634" y="542" font-size="11" fill="#1e293b">time the price stays down.</text><rect x="338" y="464" width="264" height="82" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/><text x="470" y="484" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#64748b">POLICY QUESTION</text><text x="470" y="504" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">Is selling below cost</text><text x="470" y="520" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e293b">exclusion — or competition itself?</text><line x1="321" y1="505" x2="335" y2="505" stroke="#d97706" stroke-width="2" marker-end="url(#ah1)"/><line x1="619" y1="505" x2="605" y2="505" stroke="#d97706" stroke-width="2" marker-end="url(#ah1)"/><text x="470" y="564" text-anchor="middle" font-size="10.5" fill="#d97706">doctrinal test: recoupment plausibility</text><rect x="26" y="602" width="888" height="40" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.4"/><text x="470" y="627" text-anchor="middle" font-size="12" fill="#1e293b">One practice, two readings, one question: does the evidence show harm to competition — or efficiency at work?</text></svg>',
    },
    {
      kind: 'heading',
      text: 'Controversy One: Collusion Without a Contract',
    },
    {
      kind: 'para',
      text: 'Cartel law aims at agreements: competitors who fix prices, share markets, or rig bids. The Sherman Act\'s first section condemns conspiracies; India\'s Section 3 attacks agreements, treating cartels as the worst. So what is left to argue when no agreement can be found?',
    },
    {
      kind: 'para',
      text: 'Plenty — Lessons 7.1 and 7.5 together show firms reaching the cartel\'s outcome without one. When each oligopolist knows a price cut will be matched and a rise will not, the kink holds the price rigid at the common level. When the game repeats with no certain end, holding the joint-profit-maximising price becomes each firm\'s own best strategy. To an outsider, the cartel\'s path and the self-interested path are the same path.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Conscious parallelism',
      text: 'Pricing by oligopolists is said to be **consciously parallel** if each firm, acting alone and without communication, adopts the same price and the same changes because interdependence makes matching the best response. Thus, $P_1 = P_2$ can be a Nash equilibrium of noncooperative play — no agreement to find, nothing to punish.',
    },
    {
      kind: 'para',
      text: 'For example, consider three scenes enforcement economists meet routinely:',
    },
    {
      kind: 'list',
      items: [
        '(i) Two fuel stations on opposite corners post identical prices for months, each manager matching the other\'s changes within the hour.',
        '(ii) One large firm announces a rise for the first of next month, and rivals fall in line before the date arrives.',
        '(iii) After a cost shock, all four firms raise prices in the same week, each citing the same published index.',
      ],
      ordered: true,
      marker: 'roman',
    },
    {
      kind: 'para',
      text: 'Here is the honest evidentiary problem: from the price data alone, no statistician can separate those scenes from a cartel, because the equilibrium of the repeated game looks exactly like the outcome of a conspiracy. The law therefore hunts for the agreement itself — testimony, documents, a signal that binds. Between lawful independence and unlawful agreement lies a grey belt of **facilitating practices**:',
    },
    {
      kind: 'list',
      items: [
        'Advance price announcements, which turn a private intention into a public signal.',
        'Exchange of price and sales data, which lets each firm police the understanding.',
        'Most-favoured-customer clauses, which make secret price cuts expensive.',
        'Uniform delivered pricing, which shrinks the room to cheat.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Identical prices do not prove an agreement',
      text: 'The inference — same prices, therefore collusion — is what antitrust law refuses to draw from outcomes alone, because parallel behaviour is what oligopoly structure predicts. Condemning it would punish unilateral profit-seeking, which the law permits. The case must turn on evidence of communication: outcome on one side, agreement on the other.',
    },
    {
      kind: 'para',
      text: 'The derivation below makes the point numerically on the kink of Lesson 7.1, with assumed values kept visible.',
    },
    {
      kind: 'derivation',
      title: 'Why Identical Prices Need No Meeting',
      statement: 'Using the kinked demand curve of Lesson 7.1, show that a firm matching its rival\'s price loses profit by moving either way, so identical prices are a Nash equilibrium without communication.',
      steps: [
        {
          label: 'Baseline',
          formula: '\\pi = (100 - 60) \\times 1000 = 40000',
          explanation: 'Take as assumed: price ₹100, unit cost ₹60, 1,000 units. Profit is ₹40,000.',
        },
        {
          label: 'Test a rise',
          formula: '\\pi_{hi} = (110 - 60) \\times 700 = 35000',
          explanation: 'Raise the price 10% to ₹110; above the kink rivals do not follow, so with elasticity 3 quantity falls 30% to 700.',
        },
        {
          label: 'Test a cut',
          formula: '\\pi_{lo} = (90 - 60) \\times 1033 = 30990',
          explanation: 'Cut the price 10% to ₹90; below the kink rivals match, so with elasticity $1/3$ quantity rises only about 3.3% to 1,033.',
        },
        {
          label: 'Compare',
          formula: '30990 < 40000 \\quad \\text{and} \\quad 35000 < 40000',
          explanation: 'Both deviations lose profit, so staying put is the best response.',
        },
      ],
      result: 'Matching the rival is optimal: $P_1 = P_2 = 100$ is a Nash equilibrium of noncooperative play — no meeting is needed, so none may exist to find.',
    },
    {
      kind: 'para',
      text: 'For policy, the consequence is a dilemma. Condemn the parallel outcome and you condemn oligopoly structure itself, punishing rational behaviour without conspiracy. Insist on proof of agreement, and disciplined industries coordinate through signals that never harden into contracts. Most regimes choose the second horn, policing the facilitating practices: information exchange too current or too detailed becomes the evidence from which agreement is inferred.',
    },
    {
      kind: 'heading',
      text: 'Controversy Two: Vertical Restraints',
    },
    {
      kind: 'para',
      text: 'The second controversy moves upstream. A **vertical restraint** is a limit a manufacturer places on its own dealers — not on competitors, but on the layer between factory and customer. Three practices carry the debate: **resale price maintenance**, fixing the retail price dealers may charge; **exclusive dealing**, carrying only that line; and **tying**, making the purchase of one product conditional on another.',
    },
    {
      kind: 'para',
      text: 'What makes them contested is that the same contract reads two ways: to a rival manufacturer, an exclusive contract is a wall; to the brand that signs it, it is what makes the dealer worth investing in. The table below states each restraint and both readings in one line.',
    },
    {
      kind: 'table',
      caption: 'Three vertical restraints and their two readings.',
      head: ['Restraint', 'Anticompetitive reading', 'Efficiency reading'],
      rows: [
        ['Resale price maintenance — fixes the retail price', 'Removes retail price competition; can support a cartel', 'Protects full-service dealers from free-riders'],
        ['Exclusive dealing — one supplier only', 'Forecloses rival suppliers from the dealers they need', 'Secures dealer effort and investment in the brand'],
        ['Tying — buy product A, must also buy B', 'Leverages power in product A into product B', 'Assures quality and compatibility where the goods work as a system'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the left column with a monopolist\'s toolkit. Exclusive dealing can lock up enough distribution that an efficient rival cannot find a shelf: competition is excluded not by being beaten but by being denied a route to customers. Tying converts dominance in one product into dominance in a second. Resale price maintenance does double duty, softening retail price competition and supplying the uniform price a cartel needs.',
    },
    {
      kind: 'para',
      text: 'Now read the right column with an economist\'s toolkit. Presale service — demonstrations, trained advice, installation — costs real money, and once one dealer provides it, every rival dealer of the same product benefits: customers try the machine at the full-service shop, then buy from the discounter down the road. That is **free-riding**, and its end is a market where nobody serves anyone. A price floor removes the discounter\'s weapon; exclusive dealing protects a dealer who would otherwise hedge with the rival\'s line; tying, in its kindest reading, is system integrity.',
    },
    {
      kind: 'example',
      title: 'Free-riding on dealer service (assumed values)',
      steps: [
        'Take as assumed: the manufacturer sells to retailers at ₹400 wholesale, and a full-service dealer spends ₹50 per unit on demonstrations and advice.',
        'Without a restraint, the no-service discounter can sell at ₹445, while the service dealer needs at least ₹450 to break even.',
        'Customers sample the service, then buy at ₹445.',
        'Impose resale price maintenance at ₹500: the service dealer earns $500 - 400 - 50 = 50$ per unit and survives, and the discounter must compete on something else.',
        'Hence the restraint can be the price of presale service existing at all.',
      ],
      answer: 'At a fixed resale price of ₹500 the full-service dealer keeps ₹50 per unit; without the restraint, the discounter undercuts and the service dies.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The rule of reason in one sentence',
      text: 'The question is not whether trade has been restrained — every contract restrains something — but whether the restraint\'s harm to competition in this market outweighs its efficiency justification. That weighing, not the label, decides vertical-restraint cases.',
    },
    {
      kind: 'para',
      text: 'How does a court choose? Not by the practice\'s name. The modern answer is the **rule of reason**: judge the restraint by its effects in the specific market — shares, entry, duration — weighing the efficiency defence against the foreclosure harm. Hard-core cartels get no such weighing; they are condemned outright. Vertical restraints sit on the reason side of that line, which is why they remain contested.',
    },
    {
      kind: 'heading',
      text: 'Controversy Three: Predatory Pricing',
    },
    {
      kind: 'para',
      text: 'The third controversy is the sharpest. The standard allegation has two acts: first the dominant firm prices below cost long enough to drive the weaker rival out; then, alone in the field, it raises price above the old level and recoups — recovers with interest — everything it sacrificed. India\'s Competition Act names the practice, listing it among the abuses of dominance and defining it by selling below cost. The theory is clean; the difficulty is that act one is also a description of competition itself.',
    },
    {
      kind: 'para',
      text: 'Say it honestly: firms with lower costs are supposed to drive out firms with higher costs, and the mechanism is precisely a price the victim cannot meet — while consumers collect the difference the whole time. A law that condemned every below-cost price would protect competitors rather than competition, the exact inversion of the statute\'s purpose. And the predator bleeds too: every below-cost unit sold is a deliberate loss. Predation is therefore an investment, judged by its expected return — the losses are the stake, the post-exit price rise the payoff, and the only question is whether the payoff can repay the stake in time. The figure below draws that race.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Predatory pricing and recoupment',
      text: 'A dominant firm\'s price is said to be **predatory** if it is set below an appropriate measure of cost with the purpose of excluding rivals, and the exclusion is said to be **recouped** when the firm later recovers the sacrifice through prices above the pre-predation level. Thus the test has two parts: $P < \\text{cost}$ today, and a believable rise tomorrow — the recoupment requirement, where most allegations die.',
    },
    {
      kind: 'derivation',
      title: 'The Recoupment Break-Even',
      statement: 'Derive the condition under which pricing below cost can pay, and express the recoupment time in terms of the predation losses and the post-exit gains.',
      steps: [
        {
          label: 'Sacrifice',
          formula: 'S = (c - P_p) \\cdot Q_p \\cdot T_p',
          explanation: 'For $T_p$ years the predator sells at $P_p$ below unit cost $c$, losing $(c - P_p)$ on each of $Q_p$ units per year.',
        },
        {
          label: 'Annual gain',
          formula: 'G = (P_r - P_0) \\cdot Q_r',
          explanation: 'After rivals leave, price $P_r$ sits above the pre-predation baseline $P_0$, adding $(P_r - P_0)$ per unit on $Q_r$ units.',
        },
        {
          label: 'Break-even',
          formula: 'T_r = S / G',
          explanation: 'The years of post-exit overpricing needed to recover the sacrifice.',
        },
        {
          label: 'Plausibility screen',
          formula: 'T_r \\le T_e',
          explanation: 'Recoupment is plausible only if $T_r$ is no longer than the time $T_e$ a new entrant needs to spoil the rise.',
        },
      ],
      result: 'Predation can pay only when $T_r = \\frac{(c - P_p) Q_p T_p}{(P_r - P_0) Q_r}$ is short relative to re-entry — hence the demand for evidence that recoupment is plausible.',
    },
    {
      kind: 'example',
      title: 'The recoupment arithmetic on assumed numbers',
      steps: [
        'Assume every figure: unit cost ₹85, pre-predation price ₹100, predation price ₹60 for two years, 10,000 units per year.',
        'Sacrifice per unit is $85 - 60 = 25$, so the burn is $25 \\times 10,000 = 250,000$ — ₹2,50,000 a year.',
        'Across two years the stake is ₹5,00,000.',
        'After the rival exits (assumed), price rises to ₹110 and quantity falls to 9,000 units, as the demand curve requires.',
        'Gain over the old baseline is $(110 - 100) \\times 9,000 = 90,000$, or ₹90,000 a year.',
        'Break-even needs $500,000/90,000 \\approx 5.6$ years of ₹110 pricing with no new entrant.',
        'Hence nearly six extra years must pass before predation pays — recoupment is the weak link.',
      ],
      answer: 'About 5.6 years of post-exit overpricing to recover ₹5,00,000 of below-cost losses — plausible only if re-entry is slow.',
    },
    {
      kind: 'figure',
      caption: 'The alleged predation and the assumed recoupment, on illustrative values. Price ₹100 is cut to ₹60, below the ₹85 unit cost, for two years — the below-cost band marks a loss of ₹25 per unit. After the assumed exit, price rises to ₹110, earning ₹10 per unit on 9,000 units, so the ₹5,00,000 stake refills at ₹90,000 a year and break-even arrives near year 8.6.',
      svg: '<svg viewBox="0 0 940 500" width="100%" role="img" aria-label="Timeline of an alleged predation and an assumed recoupment, with price cut below cost and break-even near year 8.6" font-family="Arial, sans-serif"><text x="470" y="26" text-anchor="middle" font-size="18" font-weight="bold" fill="#1e293b">The alleged predation and the assumed recoupment</text><text x="470" y="46" text-anchor="middle" font-size="12" fill="#059669">illustrative price path — every value on this chart is assumed</text><text x="96" y="70" font-size="11" fill="#1e293b">price (₹ per unit)</text><rect x="96" y="84" width="88" height="20" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><text x="140" y="98" text-anchor="middle" font-size="10.5" fill="#1e293b">baseline</text><rect x="184" y="84" width="176" height="20" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.2"/><text x="272" y="98" text-anchor="middle" font-size="10.5" fill="#1e293b">alleged predation</text><rect x="360" y="84" width="528" height="20" fill="#e2e8f0" stroke="#d97706" stroke-width="1.2"/><text x="624" y="98" text-anchor="middle" font-size="10.5" fill="#1e293b">assumed recoupment</text><rect x="96" y="229" width="792" height="191" fill="#e2e8f0" fill-opacity="0.45"/><line x1="96" y1="335" x2="888" y2="335" stroke="#94a3b8" stroke-width="1.2"/><line x1="96" y1="165" x2="888" y2="165" stroke="#94a3b8" stroke-width="1.2"/><line x1="96" y1="123" x2="888" y2="123" stroke="#94a3b8" stroke-width="1.2"/><line x1="96" y1="229" x2="888" y2="229" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="7 5"/><text x="492" y="222" text-anchor="middle" font-size="10.5" fill="#dc2626">unit cost ₹85 (assumed)</text><rect x="184" y="229" width="176" height="106" fill="#dc2626" fill-opacity="0.15"/><rect x="360" y="123" width="487" height="42" fill="#d97706" fill-opacity="0.18"/><path d="M 96 165 L 184 165" stroke="#2563eb" stroke-width="2.5" fill="none"/><path d="M 184 165 L 184 335 L 360 335" stroke="#dc2626" stroke-width="3" fill="none"/><path d="M 360 335 L 360 123" stroke="#d97706" stroke-width="3" fill="none"/><path d="M 360 123 L 888 123" stroke="#d97706" stroke-width="3" fill="none"/><line x1="847" y1="123" x2="847" y2="420" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/><text x="847" y="456" text-anchor="middle" font-size="10.5" fill="#dc2626">break-even ≈ year 8.6</text><text x="140" y="157" text-anchor="middle" font-size="11" fill="#2563eb">₹100</text><text x="272" y="354" text-anchor="middle" font-size="11" fill="#dc2626">₹60 — below cost (assumed)</text><text x="370" y="140" font-size="11" fill="#d97706">₹110 (assumed)</text><text x="650" y="139" text-anchor="middle" font-size="10.5" fill="#d97706">gain ₹10 per unit over ₹100</text><text x="650" y="154" text-anchor="middle" font-size="10.5" fill="#d97706">= ₹90,000 per year (assumed)</text><text x="272" y="290" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">loss ₹25 per unit</text><text x="272" y="307" text-anchor="middle" font-size="10.5" fill="#dc2626">sacrifice ₹2,50,000 per year</text><text x="99" y="252" font-size="10.5" fill="#7c3aed">below-cost band</text><text x="366" y="316" font-size="10.5" font-style="italic" fill="#d97706">rival exits, price rises (assumed)</text><text x="88" y="424" text-anchor="end" font-size="10.5" fill="#1e293b">₹40</text><text x="88" y="339" text-anchor="end" font-size="10.5" fill="#1e293b">₹60</text><text x="88" y="233" text-anchor="end" font-size="10.5" fill="#1e293b">₹85</text><text x="88" y="169" text-anchor="end" font-size="10.5" fill="#1e293b">₹100</text><text x="88" y="127" text-anchor="end" font-size="10.5" fill="#1e293b">₹110</text><text x="96" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">0</text><text x="184" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">1</text><text x="272" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">2</text><text x="360" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">3</text><text x="448" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">4</text><text x="536" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">5</text><text x="624" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">6</text><text x="712" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">7</text><text x="800" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">8</text><text x="888" y="438" text-anchor="middle" font-size="10.5" fill="#1e293b">9</text><text x="800" y="474" text-anchor="end" font-size="11" fill="#1e293b">time (years)</text><line x1="96" y1="84" x2="96" y2="420" stroke="#1e293b" stroke-width="1.6"/><line x1="96" y1="420" x2="888" y2="420" stroke="#1e293b" stroke-width="1.6"/></svg>',
    },
    {
      kind: 'para',
      text: 'Read the figure with three questions. How deep is the below-cost band? ₹25 a unit for two years — the ₹5,00,000 stake. How fast does it refill? At ₹90,000 a year, a ₹10 margin on 9,000 units. When does it break even? Near year 8.6, six years of assumed overpricing after three years of alleged sacrifice. An entrant arriving in year five turns the investment into a dead loss — which is why recoupment demands a market where entry is slow.',
    },
    {
      kind: 'para',
      text: 'Authorities operationalise the test in two steps. First, a cost benchmark decides whether the price is truly below cost — a famous 1975 proposal by Areeda and Turner argued for average variable cost, since any price above it still contributes toward fixed costs. Second, the recoupment screen asks whether market structure — the predator\'s share, entry, the elasticity of demand — makes the future rise plausible. The United States Supreme Court built this into doctrine in the early 1990s; India\'s Commission reads the same economics into its abuse test. Below cost, in short, is never enough alone.',
    },
    {
      kind: 'formula',
      name: 'Recoupment break-even horizon',
      latex: 'T_r = \\frac{(c - P_p) Q_p T_p}{(P_r - P_0) Q_r}',
      note: 'Years of post-exit overpricing needed to repay below-cost losses; predation pays only when this is short relative to re-entry.',
    },
    {
      kind: 'heading',
      text: 'The Measurement Doorway',
    },
    {
      kind: 'para',
      text: 'Modern antitrust leans on this book\'s tools. Market definition leans on **cross elasticities**: if a small rise in the price of one product sends a significant stream of buyers to a second, the two are substitutes in one relevant market — arithmetic first met in Lesson 4.3. Market power leans on the **Lerner index** of Lesson 6.1: the gap between price and marginal cost, scaled by price. Merger review runs **simulations**: calibrate a demand system, assume a conduct model such as Cournot or Bertrand from this chapter, and compute the predicted post-merger price. The classroom numbers are the courtroom numbers.',
    },
    {
      kind: 'para',
      text: 'What the tools cannot do is dissolve the controversies. A cross elasticity can establish that two products compete; it cannot say whether a price floor protects service or margins. A Lerner index measures power; it cannot distinguish power that innovation earned from power that predation seized. Economics measures; the judgment remains.',
    },
    {
      kind: 'formula',
      name: 'Lerner index',
      latex: 'L = \\frac{P - MC}{P}',
      note: 'The markup screen of Lesson 6.1: 0 for a price-taker, toward 1 for a monopolist; a high value flags power, not guilt.',
    },
    {
      kind: 'formula',
      name: 'Cross-price elasticity',
      latex: 'E_{xy} = \\frac{\\% \\Delta Q_x}{\\% \\Delta P_y}',
      note: 'Positive for substitutes; a large value puts two products in one relevant market.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam drill',
      text: 'Exam-style items here are usually definitional or short-compute. Be ready to state the difference between conscious parallelism and cartel agreement; between per se condemnation and the rule of reason; and the two parts of the predation test. Expect one computation: a Lerner index or a recoupment break-even. Write the distinction, not the slogan.',
    },
    {
      kind: 'heading',
      text: 'Closing the Chapter',
    },
    {
      kind: 'para',
      text: 'The chapter reads as one argument. Interdependence — not any contract — holds oligopoly prices together; that creates the first controversy, because the law punishes agreements while economics watches outcomes. Interdependence runs vertically, through dealers and bundled products, where the same conduct can exclude rivals or support service; that is the second. Interdependence in time — sacrificing today to collect tomorrow — is the predatory-pricing arithmetic; that is the third. One idea, three courtrooms.',
    },
    {
      kind: 'para',
      text: 'Carry three sentences. Identical prices prove interdependence, not agreement. A vertical restraint is judged by its effects, not by its name. And below-cost pricing is an investment that must be repaid — so always ask whether the repayment is plausible. Argue both readings of each controversy, then name the evidence that would settle it.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Antitrust law',
          def: 'Statutes protecting the competitive process — against cartels, abuse of dominance, and anticompetitive mergers.',
        },
        {
          term: 'Conscious parallelism',
          def: 'Identical pricing by interdependent firms, each acting alone because matching is the best response, with no agreement.',
        },
        {
          term: 'Facilitating practice',
          def: 'Conduct easing coordinated pricing without an agreement — advance announcements, data exchange, most-favoured-customer clauses.',
        },
        {
          term: 'Vertical restraint',
          def: 'A limit an upstream supplier sets on its dealers — resale price maintenance, exclusive dealing, or tying.',
        },
        {
          term: 'Resale price maintenance',
          def: 'A manufacturer\'s fixing of the retail price, often a floor, that dealers may charge.',
        },
        {
          term: 'Exclusive dealing',
          def: 'A dealer\'s agreement to carry only one supplier\'s line, foreclosing rivals from distribution.',
        },
        {
          term: 'Tying',
          def: 'Making the purchase of one product conditional on buying a second.',
        },
        {
          term: 'Free-riding (dealer)',
          def: 'Buying cheap from a no-service dealer after sampling a rival\'s costly presale service.',
        },
        {
          term: 'Rule of reason',
          def: 'Case-by-case weighing of a restraint\'s harm to competition against its efficiency justification.',
        },
        {
          term: 'Per se rule',
          def: 'Outright condemnation of a category of conduct without weighing justifications.',
        },
        {
          term: 'Predatory pricing',
          def: 'Pricing below an appropriate cost measure to exclude rivals, so price can later be raised to recoup.',
        },
        {
          term: 'Recoupment',
          def: 'Recovery of predation losses through later prices above the pre-predation level; its plausibility is half the test.',
        },
        {
          term: 'Lerner index',
          def: 'The markup screen $L = (P - MC)/P$, from 0 for a price-taker toward 1 for a monopolist.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Two fuel stations across a road have charged identical prices for years; investigators find no call, note, or meeting. Which statement is best?',
          options: [
            'Identical prices alone prove a cartel agreement.',
            'Matching can be each firm\'s best response, so prices alone prove nothing either way.',
            'The stations must be price takers.',
            'The stations are secretly one firm.',
          ],
          answer: 1,
          explain: 'Lessons 7.1 and 7.5 make parallel pricing a Nash outcome with no communication, so outcomes cannot separate agreement from self-interest. The first option is the inference the law refuses to draw; price takers cannot choose price; a single firm raises a merger question.',
        },
        {
          q: 'Which statement is the free-riding argument for resale price maintenance?',
          options: [
            'It guarantees buyers the lowest price in the market.',
            'It fixes wholesale prices, which the law always permits.',
            'Without a floor, discounters undercut the dealers who paid for the service, so service dies.',
            'It eliminates upstream market power.',
          ],
          answer: 2,
          explain: 'Presale service is costly, and a discounter can undercut precisely because someone else paid for the demonstration; a floor removes that weapon. The first option describes a most-favoured-customer clause; the second confuses retail with wholesale; no retail restraint abolishes upstream power.',
        },
        {
          q: 'A predatory-pricing allegation, properly stated, requires evidence of two things. Which pair?',
          options: [
            'Price below an appropriate cost measure, and plausible recoupment later.',
            'A price at least 50% below the rival\'s, and proof of exit.',
            'A dominant firm and a complaining rival.',
            'A price rise in the past and a fall in the present.',
          ],
          answer: 0,
          explain: 'Below-cost pricing alone is not enough, because low prices are also how competition works; recoupment is what makes predation an investment. No test uses a fixed percentage, exit is not required, and the last option reverses the story.',
        },
        {
          q: 'A market sells at ₹250 per unit and marginal cost is ₹175. The Lerner index is:',
          options: ['0.10', '0.30', '0.75', '3.33'],
          answer: 1,
          explain: 'Compute $L = (P - MC)/P = (250 - 175)/250 = 0.30$. 0.75 is the rupee margin unscaled; 0.10 would follow a ₹25 gap; 3.33 is the implied inverse elasticity.',
        },
        {
          q: 'Which of the following is generally weighed under the rule of reason rather than condemned outright?',
          options: [
            'A price-fixing agreement between direct competitors.',
            'Bid rigging in a public tender.',
            'Market division between two competing manufacturers.',
            'An exclusive-dealing arrangement between a supplier and its dealers.',
          ],
          answer: 3,
          explain: 'Vertical restraints such as exclusive dealing can protect dealer investment or foreclose rivals, so effects are weighed case by case. The others are hard-core horizontal cartel practices, condemned with little weighing — per se in the United States, under a presumption of harm in India.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Practice Exercises',
      sets: [
        {
          level: 'L2',
          questions: [
            {
              q: 'Parallel pricing as self-interest (assumed numbers). A firm sells at ₹200, unit cost ₹120, 2,000 units. Above the kink elasticity is 2.5; below it, 0.5. Test a 10% rise and a 10% cut.',
              solution: [
                'Take the baseline: profit at ₹200 is $(200 - 120) \\times 2000 = 160000$, or ₹1,60,000.',
                'Test a rise to ₹220: elasticity 2.5 cuts quantity 25% to 1,500, so profit is $(220 - 120) \\times 1500 = 150000$.',
                'Test a cut to ₹180: elasticity 0.5 raises quantity 5% to 2,100, so profit is $(180 - 120) \\times 2100 = 126000$.',
                'Compare: ₹1,50,000 and ₹1,26,000 both fall short of ₹1,60,000.',
                'Hence neither move pays, and the firm stays at ₹200.',
              ],
              answer: 'The firm stays at ₹200; parallel pricing is optimal.',
              figures: [
                {
                  caption: 'Staying at ₹200 earns the most; raising earns ₹1,50,000, cutting ₹1,26,000.',
                  svg: '<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Bar chart of profit under three moves" font-family="Arial, sans-serif"><text x="320" y="24" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Profit under three moves (₹ lakh)</text><line x1="70" y1="170" x2="610" y2="170" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="90" x2="610" y2="90" stroke="#94a3b8" stroke-width="1.2"/><rect x="100" y="90" width="100" height="160" fill="#2563eb"/><rect x="290" y="100" width="100" height="150" fill="#7c3aed"/><rect x="480" y="124" width="100" height="126" fill="#dc2626"/><text x="150" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">₹1.60 lakh</text><text x="340" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#7c3aed">₹1.50 lakh</text><text x="530" y="112" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">₹1.26 lakh</text><text x="150" y="268" text-anchor="middle" font-size="10.5" fill="#1e293b">stay at ₹200</text><text x="340" y="268" text-anchor="middle" font-size="10.5" fill="#1e293b">raise to ₹220</text><text x="530" y="268" text-anchor="middle" font-size="10.5" fill="#1e293b">cut to ₹180</text><text x="62" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">₹0</text><text x="62" y="174" text-anchor="end" font-size="10.5" fill="#1e293b">₹0.8</text><text x="62" y="94" text-anchor="end" font-size="10.5" fill="#1e293b">₹1.6</text><line x1="70" y1="40" x2="70" y2="250" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="250" x2="610" y2="250" stroke="#1e293b" stroke-width="1.6"/><text x="70" y="30" font-size="10.5" fill="#1e293b">profit (₹ lakh)</text></svg>',
                },
              ],
            },
            {
              q: 'Recoupment on fresh assumed numbers. Unit cost ₹50; the incumbent prices at ₹35 for three years on 20,000 units a year. After the exit, price is ₹60 against a baseline of ₹55 on 15,000 units. Find the break-even horizon.',
              solution: [
                'Split the problem into sacrifice and recovery.',
                'Take the sacrifice: $50 - 35 = 15$ per unit, or $15 \\times 20000 = 300000$ a year — ₹3,00,000.',
                'Scale it: three years make the stake ₹9,00,000.',
                'Now, the gain: $(60 - 55) \\times 15000 = 75000$, or ₹75,000 a year.',
                'So, break-even needs $900000/75000 = 12$ years of ₹60 pricing.',
                'Hence twelve quiet years must follow three costly ones — implausible unless entry is slow.',
              ],
              answer: 'Break-even at 12 years of post-exit overpricing.',
              figures: [
                {
                  caption: 'Sacrifice and cumulative gains reach equal height only after 12 years.',
                  svg: '<svg viewBox="0 0 640 300" width="100%" role="img" aria-label="Bar chart comparing the total sacrifice with cumulative recovery" font-family="Arial, sans-serif"><text x="320" y="24" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Break-even after 12 years (assumed values)</text><line x1="70" y1="183" x2="610" y2="183" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="117" x2="610" y2="117" stroke="#94a3b8" stroke-width="1.2"/><line x1="70" y1="50" x2="610" y2="50" stroke="#94a3b8" stroke-width="1.2"/><rect x="120" y="50" width="110" height="200" fill="#dc2626"/><rect x="380" y="50" width="110" height="200" fill="#d97706"/><text x="175" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">₹9,00,000</text><text x="435" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#d97706">₹9,00,000</text><text x="175" y="268" text-anchor="middle" font-size="10.5" fill="#1e293b">sacrifice: 3 years at ₹3,00,000</text><text x="435" y="268" text-anchor="middle" font-size="10.5" fill="#1e293b">recovery: 12 years at ₹75,000</text><text x="62" y="254" text-anchor="end" font-size="10.5" fill="#1e293b">₹0</text><text x="62" y="187" text-anchor="end" font-size="10.5" fill="#1e293b">₹3.0 lakh</text><text x="62" y="121" text-anchor="end" font-size="10.5" fill="#1e293b">₹6.0 lakh</text><text x="62" y="54" text-anchor="end" font-size="10.5" fill="#1e293b">₹9.0 lakh</text><line x1="70" y1="40" x2="70" y2="250" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="250" x2="610" y2="250" stroke="#1e293b" stroke-width="1.6"/><text x="70" y="30" font-size="10.5" fill="#1e293b">value (₹ lakh)</text></svg>',
                },
              ],
            },
            {
              q: 'A screening exercise (assumed figures). Two markets sell at ₹250; marginal cost is ₹175 in Market A, ₹225 in Market B. Compute each Lerner index and say which market is screened first — and why the index convicts no one.',
              solution: [
                'Take the screen as $L = (P - MC)/P$.',
                'Check Market A: $L = (250 - 175)/250 = 0.30$.',
                'Check Market B: $L = (250 - 225)/250 = 0.10$.',
                'So, Market A\'s markup is three times Market B\'s — screened first.',
                'But the index flags power, not guilt; the markup may reward efficiency.',
                'Hence A is investigated first, and no one is convicted on the number.',
              ],
              answer: 'Market A (L = 0.30) is screened before Market B (L = 0.10).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The lesson\'s example burned ₹5,00,000 over two predation years, gaining ₹90,000 a year thereafter. Show that discounting at 10% per year stretches the recoupment horizon from 5.6 years to about nine.',
              solution: [
                'Take the gain stream: ₹90,000 per year at 10%.',
                'Recall the annuity factor: $a(n) = (1 - (1.1)^{-n})/0.1$.',
                'Check n = 8: $a(8) = 5.335$, so the present value is $90000 \\times 5.335 \\approx 480150$ — short of ₹5,00,000.',
                'Now, take n = 9: $a(9) = 5.759$, so the present value is $90000 \\times 5.759 \\approx 518300$ — above the stake.',
                'So, discounting stretches the horizon to just under nine years.',
                'Hence recoupment is harder still once time has a price.',
              ],
              answer: 'About nine discounted years rather than 5.6.',
            },
            {
              q: 'An exam-style discussion: an espresso-machine manufacturer fixes the retail price and forbids dealers from selling rival brands. Argue both readings, and state what the rule of reason must weigh.',
              solution: [
                'State the restraint: a fixed retail price plus exclusive dealing.',
                'Argue for it: demonstrations and advice are costly, and without price protection discounters free-ride until service dies.',
                'Argue against it: exclusive dealing forecloses rivals, and the fixed price removes retail discipline.',
                'Now, the rule of reason: weigh foreclosure against service quality — shares, entry, duration.',
                'Hence the verdict turns on evidence, not the practice\'s name.',
              ],
              answer: 'Both readings are serious; the weighing decides on the facts.',
            },
            {
              q: 'Distinguish conscious parallelism from a cartel agreement, explain why the distinction is hard for enforcers, and name two facilitating practices.',
              solution: [
                'Define the agreement: communication plus commitment to a common plan.',
                'Define the parallelism: matching behaviour with no communication, driven by interdependence.',
                'Check the difficulty: the kink and the repeated game produce the same price path either way.',
                'Name practice one: advance price announcements, broadcasting intentions before they bind.',
                'Name practice two: price-data exchange, letting every firm police the line.',
                'Hence enforcers hunt for the communication itself, not the outcome.',
              ],
              answer: 'Agreement adds communication and commitment to interdependence.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'oligopoly-and-game-theory',
  title: 'Oligopoly and Game Theory',
  summary:
    'The few-firm register: the kinked-demand honesty told; Cournot and Bertrand solved as the classic duopoly pair; the Stackelberg leader; the prisoner’s dilemma as the repeated-game register; and the Nash equilibrium grammar introduced (the mathematics shelf’s OR book cross-referenced for the formal side).',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6],
}
