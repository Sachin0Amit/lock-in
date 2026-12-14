import type { Chapter, Lesson } from '../../../types'

/**
 * Microeconomics — Chapter 8: Factor Markets and Factor Pricing
 *
 * LESSONS WRITTEN: 8.1 Derived Demand, 8.2 VMP and MRP, 8.3 The Labour-Supply Honesty, 8.4 The Monopsony Named, 8.5 Earnings and Discrimination
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'micro-derived-demand',
  number: '8.1',
  title: 'Derived Demand',
  concepts: [
    'derived demand',
    'factor markets',
    'value of marginal product',
    'the VMP hiring rule',
    'the demand curve for labour',
    'shifters of factor demand',
    'least-cost rule',
  ],
  objectives: [
    'Define derived demand and trace a worker\'s wage to the price of the product the worker helps produce',
    'Compute the value of marginal product $VMP_L = P \\times MP_L$ from a product table at a fixed price',
    'Find the profit-maximising workforce from the rule $VMP_L \\ge w$, treating $VMP_L = w$ honestly as a boundary',
    'Explain why the falling VMP schedule is the firm\'s short-run demand curve for labour and how price, technology and other input prices shift it',
    'State and numerically verify the least-cost rule $MP_L / w = MP_K / r$',
  ],
  prerequisites: ['micro-the-price-takers-condition', 'micro-the-product-curves'],
  blocks: [
    {
      kind: 'para',
      text: 'Chapters 1 to 7 priced the things firms sell. This chapter prices the things firms buy: the hours of a weaver, the plot of a landlord, the machine-hours of a sewing unit. A product market decides what a shirt is worth; a factor market decides what the labour, land and capital that make it are worth. One sharp idea binds the two: the demand for a factor is never a demand for its own sake. Nobody hires an hour of tailoring to hang it in a cupboard.',
    },
    {
      kind: 'para',
      text: 'This lesson builds the firm\'s demand for labour from first arithmetic. We define the derived demand for a factor, convert the marginal product of labour into money at a fixed price, and find that the falling value-of-marginal-product schedule is itself the demand curve for labour. We close by naming, honestly, what this one-input derivation cannot do.',
    },
    { kind: 'heading', text: 'Where a Wage Comes From' },
    {
      kind: 'para',
      text: 'Picture a tailor who sells each shirt for ₹25. Orders pile up, and he hires two assistants at ₹200 a day. Why pay them at all? Not for their company, but because customers want shirts: the wages are paid out of the price of the shirts the assistants help produce. If fashion turns against shirts, the customers vanish and no assistant keeps a job, however skilled — no fund of customers\' money remains to pay a wage from.',
    },
    {
      kind: 'para',
      text: 'Reverse the experiment. A film star is photographed in exactly this shirt and orders double at the old price. The tailor now begs for more assistants and competes with other tailors for them, and the wage is bid up. Nothing about the assistants has changed — not their skill, not their hours. What changed is the demand for shirts. The demand for assistants is an echo of that change: economists say it is **derived** from the demand for the product.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Derived demand',
      text: 'The demand for a factor of production is said to be **derived** if it exists only because there is a demand for the product the factor helps produce. Thus, the tailor\'s demand for assistants depends on his customers\' demand for shirts — on the shirt\'s price, never on any direct usefulness of an assistant.',
    },
    {
      kind: 'para',
      text: 'The word to underline is **only**. A household demands a shirt for the utility of wearing it — a final demand. A firm demands an hour of assistant-time for the revenue it generates — a demand derived from somebody else\'s final demand. That is why factor pricing comes after product pricing: the product-market chapters were the foundation of every wage, rent and interest rate in this chapter.',
    },
    {
      kind: 'para',
      text: 'For example, each of the following is a derived demand; name the product it hangs on:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) a bakery\'s demand for bakers — derived from households\' demand for bread;',
        '(ii) a builder\'s demand for excavators — derived from buyers\' demand for flats.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The market flips',
      text: 'In a product market, households buy and firms sell. In a factor market the roles reverse: households sell labour, land and capital services, and firms buy them. Reading a factor-market diagram with the product-market reflex is the commonest error of this chapter.',
    },
    { kind: 'heading', text: 'The Competitive Firm\'s Input Choice' },
    {
      kind: 'para',
      text: 'A perfectly competitive firm is the easiest place to build the demand for labour. As in the lesson on price takers, the firm is too small a seller to influence its product price — and, by the same token, too small a buyer in the labour market to move the going wage: it hires all it wants at the ruling rate and no worker below it. Set the shirt price at ₹25 and the wage at ₹200 per worker-day. Both are givens; the firm\'s only decision is how many workers to hire.',
    },
    {
      kind: 'para',
      text: 'One more input arrives from the lesson on product curves: the short-run product table. Capital — the shop, the machines, the cutting tables — is fixed in the short run, and labour is the only variable input. The marginal products of the eight possible workers are 10, 14, 15, 13, 8, 6, 4 and 2 shirts: rising at first, while extra hands specialise and fill out the fixed machines, then falling — diminishing returns, steepening as the shop gets crowded.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Value of marginal product',
      text: 'The value of marginal product of labour is said to be the money value of the extra output of one more worker, each unit valued at the ruling product price. Thus, $VMP_L = P \\times MP_L$: at a shirt price of ₹25, a worker whose marginal product is 13 shirts has a VMP of ₹325.',
    },
    {
      kind: 'equation',
      latex: 'VMP_L = P \\times MP_L',
      note: 'P is the ruling product price and MP_L the marginal product of labour: the rupee value of what the L-th worker adds.',
    },
    {
      kind: 'derivation',
      title: 'The Hiring Rule From Total Profit',
      statement: 'We derive how many workers a profit-maximising firm hires.',
      steps: [
        {
          label: 'Write total profit',
          formula: '\\pi(L) = P \\times TP(L) - w \\times L',
          explanation: 'Revenue is price times total product; the only variable cost is the wage bill.',
        },
        {
          label: 'Add the L-th worker',
          formula: '\\pi(L) - \\pi(L-1) = P \\times MP_L - w',
          explanation: 'One more worker adds his marginal product and costs one more wage.',
        },
        {
          label: 'Recognise the VMP',
          formula: 'P \\times MP_L - w = VMP_L - w',
          explanation: 'The worker raises profit if and only if the money value of his output exceeds his pay.',
        },
        {
          label: 'State the rule',
          formula: 'VMP_L \\ge w',
          explanation: 'Every worker whose VMP covers his wage adds to profit; the first who falls short subtracts.',
        },
      ],
      result: 'Hire every worker up to the largest $L$ with $VMP_L \\ge w$.',
    },
    {
      kind: 'para',
      text: 'Why multiply by the price at all? Because profit is measured in rupees, and a worker produces shirts, not rupees. Only a number in rupees can stand beside a ₹200 wage and be compared with it: the multiplication turns a productivity fact into a hiring fact. So run it at every workforce — every multiplication is shown — and set each VMP against the wage.',
    },
    {
      kind: 'table',
      caption: 'The product table valued in money at P = ₹25, set against the ₹200 wage.',
      head: [
        'L',
        'TP (shirts)',
        'MPL (shirts)',
        'P × MPL (₹)',
        'VMP (₹)',
        'Gain vs wage ₹200 (₹)',
      ],
      rows: [
        ['1', '10', '10', '25 × 10 = 250', '250', '+50'],
        ['2', '24', '14', '25 × 14 = 350', '350', '+150'],
        ['3', '39', '15', '25 × 15 = 375', '375', '+175'],
        ['4', '52', '13', '25 × 13 = 325', '325', '+125'],
        ['5', '60', '8', '25 × 8 = 200', '200', '0'],
        ['6', '66', '6', '25 × 6 = 150', '150', '−50'],
        ['7', '70', '4', '25 × 4 = 100', '100', '−100'],
        ['8', '72', '2', '25 × 2 = 50', '50', '−150'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the last column as the firm\'s arithmetic. The first worker is worth ₹250 and costs ₹200: he adds ₹50, and the firm wants him. The next three add ₹150, ₹175 and ₹125. The fifth is the boundary this table was built to expose: his shirts are worth exactly ₹200 and he costs exactly ₹200, so he adds nothing and takes nothing away. The sixth destroys ₹50, and the losses deepen. The firm hires **four** workers with certainty; the fifth is a matter of complete indifference to profit.',
    },
    {
      kind: 'para',
      text: 'The scan deserves a brute-force check. At four workers, revenue is $25 \\times 52 = 1300$ rupees against a wage bill of $200 \\times 4 = 800$: ₹500 over labour cost. At five, $25 \\times 60 = 1500$ against $1000$ — again ₹500. At six, $25 \\times 66 = 1650$ against $1200$: ₹450. The tie between four and five is exact, and an honest answer says so.',
    },
    {
      kind: 'example',
      title: 'How many workers at a wage of ₹200?',
      steps: [
        'Setup: shirts sell at ₹25, the wage is ₹200, each VMP is 25 times the marginal product.',
        'Take the VMP column: ₹250, ₹350, ₹375, ₹325, ₹200, ₹150, ₹100, ₹50.',
        'Check: workers 1 to 4 are worth more than ₹200; worker 5 is worth exactly ₹200; worker 6, ₹150.',
        'Hence the firm hires 4 workers for a surplus of ₹500; the fifth — a boundary whose gain is zero — leaves it unchanged.',
      ],
      answer: '4 workers hired; the fifth is an indifferent boundary.',
    },
    {
      kind: 'para',
      text: 'The figure below sets the two views side by side: panel A the physical world, shirts per worker; panel B the money world, each marginal product multiplied by ₹25. The dashed line is the wage; the open ring marks the boundary worker who sits exactly on it.',
    },
    {
      kind: 'figure',
      caption:
        'Left: the marginal product of labour in shirts — rising, then falling. Right: the same schedule in money at a fixed price of ₹25, with the ₹200 wage dashed in. The firm hires up to L = 4, where the VMP of ₹325 still exceeds the wage; the open ring at L = 5 sits exactly on the wage line — the boundary worker worth just what he is paid. Read at any wage, the falling VMP schedule is the demand curve for labour.',
      svg: '<svg viewBox="0 0 920 460" width="100%" role="img" aria-label="Panel A: bar chart of the marginal product of labour for one to eight workers, rising to 15 shirts and falling to 2. Panel B: the value of marginal product at a shirt price of ₹25 as a falling curve, with a wage line at ₹200, the hiring point marked at four workers and a boundary ring at five">\n  <text x="460" y="30" text-anchor="middle" font-size="14.5" font-weight="600" fill="#1e293b">From physical product to the demand for labour</text>\n  <text x="246" y="56" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">A · Marginal product of labour</text>\n  <line x1="62" y1="70" x2="62" y2="380" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="62" y1="380" x2="430" y2="380" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="62" y1="303" x2="430" y2="303" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="62" y1="225" x2="430" y2="225" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="62" y1="148" x2="430" y2="148" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="62" y1="70" x2="430" y2="70" stroke="#94a3b8" stroke-width="1.2"/>\n  <text x="56" y="384" text-anchor="end" font-size="11" fill="#1e293b">0</text>\n  <text x="56" y="306.5" text-anchor="end" font-size="11" fill="#1e293b">4</text>\n  <text x="56" y="228.5" text-anchor="end" font-size="11" fill="#1e293b">8</text>\n  <text x="56" y="151.5" text-anchor="end" font-size="11" fill="#1e293b">12</text>\n  <text x="56" y="73.5" text-anchor="end" font-size="11" fill="#1e293b">16</text>\n  <rect x="70" y="186.25" width="30" height="193.75" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <rect x="116" y="108.75" width="30" height="271.25" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <rect x="162" y="89.38" width="30" height="290.62" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <rect x="208" y="128.13" width="30" height="251.87" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <rect x="254" y="225" width="30" height="155" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <rect x="300" y="263.75" width="30" height="116.25" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <rect x="346" y="302.5" width="30" height="77.5" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <rect x="392" y="341.25" width="30" height="38.75" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/>\n  <text x="85" y="180.25" text-anchor="middle" font-size="11" fill="#1e293b">10</text>\n  <text x="131" y="102.75" text-anchor="middle" font-size="11" fill="#1e293b">14</text>\n  <text x="177" y="83.38" text-anchor="middle" font-size="11" fill="#1e293b">15</text>\n  <text x="223" y="122.13" text-anchor="middle" font-size="11" fill="#1e293b">13</text>\n  <text x="269" y="219" text-anchor="middle" font-size="11" fill="#1e293b">8</text>\n  <text x="315" y="257.75" text-anchor="middle" font-size="11" fill="#1e293b">6</text>\n  <text x="361" y="296.5" text-anchor="middle" font-size="11" fill="#1e293b">4</text>\n  <text x="407" y="335.25" text-anchor="middle" font-size="11" fill="#1e293b">2</text>\n  <text x="350" y="162" text-anchor="middle" font-size="11.5" font-style="italic" fill="#64748b">MPL rises, then falls</text>\n  <text x="85" y="399" text-anchor="middle" font-size="11" fill="#1e293b">1</text>\n  <text x="131" y="399" text-anchor="middle" font-size="11" fill="#1e293b">2</text>\n  <text x="177" y="399" text-anchor="middle" font-size="11" fill="#1e293b">3</text>\n  <text x="223" y="399" text-anchor="middle" font-size="11" fill="#1e293b">4</text>\n  <text x="269" y="399" text-anchor="middle" font-size="11" fill="#1e293b">5</text>\n  <text x="315" y="399" text-anchor="middle" font-size="11" fill="#1e293b">6</text>\n  <text x="361" y="399" text-anchor="middle" font-size="11" fill="#1e293b">7</text>\n  <text x="407" y="399" text-anchor="middle" font-size="11" fill="#1e293b">8</text>\n  <text x="246" y="421" text-anchor="middle" font-size="12" fill="#1e293b">Labour L (workers)</text>\n  <text x="26" y="225" text-anchor="middle" font-size="12" fill="#1e293b" transform="rotate(-90 26 225)">Shirts per worker</text>\n  <text x="706" y="56" text-anchor="middle" font-size="12.5" font-weight="600" fill="#334155">B · VMP = P × MPL at P = ₹25</text>\n  <line x1="522" y1="70" x2="522" y2="380" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="522" y1="380" x2="890" y2="380" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="522" y1="302.5" x2="890" y2="302.5" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="522" y1="225" x2="890" y2="225" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="522" y1="147.5" x2="890" y2="147.5" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="522" y1="70" x2="890" y2="70" stroke="#94a3b8" stroke-width="1.2"/>\n  <text x="516" y="384" text-anchor="end" font-size="11" fill="#1e293b">0</text>\n  <text x="516" y="306.5" text-anchor="end" font-size="11" fill="#1e293b">100</text>\n  <text x="516" y="229" text-anchor="end" font-size="11" fill="#1e293b">200</text>\n  <text x="516" y="151.5" text-anchor="end" font-size="11" fill="#1e293b">300</text>\n  <text x="516" y="74" text-anchor="end" font-size="11" fill="#1e293b">400</text>\n  <polyline points="545,186.25 591,108.75 637,89.38 683,127.63 729,225 775,263.75 821,302.5 867,341.25" fill="none" stroke="#2563eb" stroke-width="2.5"/>\n  <line x1="522" y1="225" x2="890" y2="225" stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"/>\n  <text x="886" y="218" text-anchor="end" font-size="11.5" font-weight="600" fill="#d97706">w = ₹200</text>\n  <circle cx="545" cy="186.25" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="591" cy="108.75" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="637" cy="89.38" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="775" cy="263.75" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="821" cy="302.5" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="867" cy="341.25" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="683" cy="127.63" r="5.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/>\n  <circle cx="729" cy="225" r="5.5" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>\n  <text x="545" y="204" text-anchor="middle" font-size="11" fill="#1e293b">250</text>\n  <text x="591" y="97.75" text-anchor="middle" font-size="11" fill="#1e293b">350</text>\n  <text x="637" y="78.5" text-anchor="middle" font-size="11" fill="#1e293b">375</text>\n  <text x="683" y="114.5" text-anchor="middle" font-size="11" fill="#1e293b">325</text>\n  <text x="775" y="251" text-anchor="middle" font-size="11" fill="#1e293b">150</text>\n  <text x="821" y="290.5" text-anchor="middle" font-size="11" fill="#1e293b">100</text>\n  <text x="867" y="330.5" text-anchor="middle" font-size="11" fill="#1e293b">50</text>\n  <text x="683" y="98" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c3aed">hire up to L = 4</text>\n  <text x="736" y="212" font-size="11" font-weight="600" fill="#dc2626">L = 5: VMP = w</text>\n  <text x="545" y="399" text-anchor="middle" font-size="11" fill="#1e293b">1</text>\n  <text x="591" y="399" text-anchor="middle" font-size="11" fill="#1e293b">2</text>\n  <text x="637" y="399" text-anchor="middle" font-size="11" fill="#1e293b">3</text>\n  <text x="683" y="399" text-anchor="middle" font-size="11" fill="#1e293b">4</text>\n  <text x="729" y="399" text-anchor="middle" font-size="11" fill="#1e293b">5</text>\n  <text x="775" y="399" text-anchor="middle" font-size="11" fill="#1e293b">6</text>\n  <text x="821" y="399" text-anchor="middle" font-size="11" fill="#1e293b">7</text>\n  <text x="867" y="399" text-anchor="middle" font-size="11" fill="#1e293b">8</text>\n  <text x="706" y="421" text-anchor="middle" font-size="12" fill="#1e293b">Labour L (workers)</text>\n  <text x="486" y="225" text-anchor="middle" font-size="12" fill="#1e293b" transform="rotate(-90 486 225)">VMP (₹ per worker)</text>\n</svg>',
    },
    {
      kind: 'formula',
      name: 'Value of marginal product',
      latex: 'VMP_L = P \\times MP_L',
      note: 'converts a physical marginal product into money at the ruling price: the hiring yardstick of a price taker.',
    },
    {
      kind: 'formula',
      name: 'The hiring rule',
      latex: 'VMP_L \\ge w',
      note: 'hire each worker whose VMP covers the wage; at an interior optimum the last worker satisfies $VMP_L = w$.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Derived demand',
          def: 'demand for a factor that exists only because the product it helps produce is demanded.',
        },
        {
          term: 'Factor market',
          def: 'a market in which households sell factor services — labour, land, capital — and firms buy them.',
        },
        {
          term: 'Final demand',
          def: 'demand for a good valued for its own sake, as a household demands a shirt to wear.',
        },
        {
          term: 'Wage-taker',
          def: 'a firm too small a buyer to affect the going wage; it hires all it wants at that wage.',
        },
        {
          term: 'Value of marginal product (VMP)',
          def: 'the money value of the extra output of one more unit of an input, at the ruling product price.',
        },
      ],
    },
    { kind: 'heading', text: 'The Falling Schedule Is the Demand Curve' },
    {
      kind: 'para',
      text: 'A demand curve answers: at each price, how much is bought? Read the VMP column against a series of wages. At ₹180 the firm hires 5 workers — the fifth is worth ₹200, the sixth ₹150. At ₹200 it hires 4, the fifth being the boundary. At ₹220 it hires 4 again, the fifth now worth less than he costs. The readings trace the VMP schedule itself.',
    },
    {
      kind: 'para',
      text: 'This is the same object read in two directions, not a coincidence to memorise. Downward, the schedule answers "at this wage, how many workers?"; upward, "for this workforce, what is the marginal worker worth?" The **demand curve for labour is the falling portion of the VMP schedule**, sloping downward for one reason only: the marginal product of labour falls as the fixed shop fills up. And the wage-taker can hire all it wants at ₹200 — a horizontal supply of labour at that wage, set by the market.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The scan has one fine print',
      text: 'The rule "hire while VMP ≥ w" presumes every worker up to the last hired is worth at least w. Our schedule rises before it falls (250, 350, 375), so a wage between ₹250 and ₹325 stops the scan at worker 1 even while the four-worker team still covers its wage bill. When the wage cuts the rising part of a hump-shaped schedule, compare total profit — an exercise below does exactly that.',
    },
    {
      kind: 'derivation',
      title: 'Why the Demand for Labour Slopes Down',
      statement: 'We show the workforce falls as the wage rises, so the VMP schedule is a downward-sloping demand curve.',
      steps: [
        {
          label: 'Start from the definition',
          formula: 'VMP_L = P \\times MP_L',
          explanation: 'The price is fixed by the market; all movement of the VMP comes from the marginal product.',
        },
        {
          label: 'Use diminishing returns',
          formula: 'MP_L \\text{ falls as } L \\text{ rises}',
          explanation: 'Beyond the third worker each extra hand adds fewer shirts: 13, then 8, 6, 4, 2.',
        },
        {
          label: 'Fix the hiring point',
          formula: 'VMP_{L^*} \\ge w > VMP_{L^*+1}',
          explanation: 'The firm hires up to the last worker whose VMP clears the wage; a higher wage pushes the boundary left.',
        },
      ],
      result: 'The workforce $L^*$ falls as the wage $w$ rises: the falling VMP schedule, read at w, is the demand curve for labour.',
    },
    {
      kind: 'para',
      text: 'One footnote keeps the claim honest: this curve belongs to a product-market price taker. A firm facing a downward-sloping demand for its own product finds that selling one more shirt lowers the price on all shirts, so its yardstick uses marginal revenue rather than price — a refinement met later in this chapter. The market demand for labour is the market\'s business, not this lesson\'s.',
    },
    { kind: 'heading', text: 'What Shifts the Demand for Labour' },
    {
      kind: 'para',
      text: 'A movement along the demand curve and a shift of it are different events. If the wage changes, the firm slides along its VMP schedule. If anything else inside $VMP_L = P \\times MP_L$ changes, the whole schedule moves. Three such things exist: the product price, technology, and the prices of other inputs.',
    },
    {
      kind: 'para',
      text: 'The first shifter is the product price, acting through pure multiplication. The demand for shirts rises and the price climbs from ₹25 to ₹30. Not one worker produces a shirt more; only the rupee tag on each shirt has changed. Yet every VMP is recomputed at 30 instead of 25:',
    },
    {
      kind: 'table',
      caption: 'The same workers, the same marginal products, a new price: the whole VMP schedule scaled up.',
      head: [
        'L',
        'MPL (shirts)',
        'P × MPL (₹)',
        'VMP at ₹30 (₹)',
        'Gain vs wage ₹200 (₹)',
      ],
      rows: [
        ['1', '10', '30 × 10 = 300', '300', '+100'],
        ['2', '14', '30 × 14 = 420', '420', '+220'],
        ['3', '15', '30 × 15 = 450', '450', '+250'],
        ['4', '13', '30 × 13 = 390', '390', '+190'],
        ['5', '8', '30 × 8 = 240', '240', '+40'],
        ['6', '6', '30 × 6 = 180', '180', '−20'],
        ['7', '4', '30 × 4 = 120', '120', '−80'],
        ['8', '2', '30 × 2 = 60', '60', '−140'],
      ],
    },
    {
      kind: 'derivation',
      title: 'A Price Rise Scales the Whole Schedule',
      statement: 'We derive the effect of a product-price rise on the VMP schedule and on hiring.',
      steps: [
        {
          label: 'Write the old VMP',
          formula: 'VMP_L = 25 \\times MP_L',
          explanation: 'each VMP is the marginal product times the old price.',
        },
        {
          label: 'Write the new VMP',
          formula: 'VMP^{new}_L = 30 \\times MP_L',
          explanation: 'the same marginal products, the new price.',
        },
        {
          label: 'Take the ratio',
          formula: '\\frac{VMP^{new}_L}{VMP_L} = \\frac{30}{25} = 1.2',
          explanation: 'the whole schedule is multiplied by 30/25 = 1.2 — every VMP rises by twenty per cent.',
        },
        {
          label: 'Re-read the wage',
          formula: '240 \\ge 200 > 180',
          explanation: 'at the unchanged wage of 200 rupees the fifth worker now clears the bar while the sixth fails it; hiring rises from 4 to 5.',
        },
      ],
      result: 'The price rise scales the schedule by $30/25 = 1.2$ and moves the hiring point from $L = 4$ to $L = 5$ at the same wage.',
    },
    {
      kind: 'para',
      text: 'At the unchanged wage of ₹200 the firm now hires 5 workers: the fifth is worth ₹240 — a clean ₹40 gain — while the sixth is worth ₹180, which is ₹20 short. The surplus over the wage bill at five is $30 \\times 60 - 200 \\times 5 = 1800 - 1000 = 800$ rupees, against $30 \\times 66 - 200 \\times 6 = 1980 - 1200 = 780$ at six. The hiring point has moved from 4 to 5 at the same wage — precisely what a rightward shift of the demand curve means. The figure below draws the two schedules against the unchanged wage line.',
    },
    {
      kind: 'example',
      title: 'The price rises to ₹30 — find the new workforce.',
      steps: [
        'Setup: the wage stays at ₹200; the new price ₹30 multiplies every marginal product.',
        'Multiply: the schedule becomes ₹300, ₹420, ₹450, ₹390, ₹240, ₹180, ₹120, ₹60.',
        'Check: ₹240 against ₹200 is a ₹40 gain; ₹180 is a ₹20 loss.',
        'Hence the firm hires 5 workers, one more than at ₹25 — shirts became more valuable, so the workers who make them became worth more.',
      ],
      answer: '5 workers at the same ₹200 wage.',
    },
    {
      kind: 'figure',
      caption:
        'A price rise from ₹25 to ₹30 multiplies every VMP by 30/25 = 1.2, lifting the whole schedule from the teal curve to the orange one — no worker\'s productivity has changed. At the unchanged wage line the hiring point moves from A (L = 4, ₹325) to B (L = 5, ₹240); C marks the old boundary, where the fifth worker\'s VMP equalled the wage exactly.',
      svg: '<svg viewBox="0 0 920 460" width="100%" role="img" aria-label="Two value-of-marginal-product curves at shirt prices ₹25 and ₹30, with a wage line at ₹200; the hiring point moves from four workers at the old price to five workers at the new price">\n  <text x="475" y="32" text-anchor="middle" font-size="14.5" font-weight="600" fill="#1e293b">A rise in the product price shifts the demand for labour</text>\n  <line x1="70" y1="60" x2="70" y2="380" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="70" y1="380" x2="880" y2="380" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="70" y1="316" x2="880" y2="316" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="70" y1="252" x2="880" y2="252" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="70" y1="188" x2="880" y2="188" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="70" y1="124" x2="880" y2="124" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="70" y1="60" x2="880" y2="60" stroke="#94a3b8" stroke-width="1.2"/>\n  <text x="64" y="384" text-anchor="end" font-size="11" fill="#1e293b">0</text>\n  <text x="64" y="320" text-anchor="end" font-size="11" fill="#1e293b">100</text>\n  <text x="64" y="256" text-anchor="end" font-size="11" fill="#1e293b">200</text>\n  <text x="64" y="192" text-anchor="end" font-size="11" fill="#1e293b">300</text>\n  <text x="64" y="128" text-anchor="end" font-size="11" fill="#1e293b">400</text>\n  <text x="64" y="64" text-anchor="end" font-size="11" fill="#1e293b">500</text>\n  <line x1="70" y1="252" x2="880" y2="252" stroke="#d97706" stroke-width="2" stroke-dasharray="7 5"/>\n  <text x="874" y="244" text-anchor="end" font-size="11.5" font-weight="600" fill="#d97706">w = ₹200</text>\n  <polyline points="171.25,220 272.5,156 373.75,140 475,172 576.25,252 677.5,284 778.75,316 880,348" fill="none" stroke="#334155" stroke-width="2.5"/>\n  <polyline points="171.25,188 272.5,111.2 373.75,92 475,130.4 576.25,226.4 677.5,264.8 778.75,303.2 880,341.6" fill="none" stroke="#7c3aed" stroke-width="2.5"/>\n  <circle cx="171.25" cy="220" r="3" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>\n  <circle cx="272.5" cy="156" r="3" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>\n  <circle cx="373.75" cy="140" r="3" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>\n  <circle cx="677.5" cy="284" r="3" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>\n  <circle cx="778.75" cy="316" r="3" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>\n  <circle cx="880" cy="348" r="3" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>\n  <circle cx="171.25" cy="188" r="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>\n  <circle cx="272.5" cy="111.2" r="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>\n  <circle cx="373.75" cy="92" r="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>\n  <circle cx="475" cy="130.4" r="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>\n  <circle cx="677.5" cy="264.8" r="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>\n  <circle cx="778.75" cy="303.2" r="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>\n  <circle cx="880" cy="341.6" r="3" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>\n  <rect x="640" y="66" width="232" height="62" rx="6" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/>\n  <line x1="652" y1="86" x2="682" y2="86" stroke="#7c3aed" stroke-width="2.5"/>\n  <text x="688" y="90" font-size="11.5" fill="#1e293b">VMP at P = ₹30 (new)</text>\n  <line x1="652" y1="108" x2="682" y2="108" stroke="#334155" stroke-width="2.5"/>\n  <text x="688" y="112" font-size="11.5" fill="#1e293b">VMP at P = ₹25 (old)</text>\n  <line x1="475" y1="178" x2="475" y2="380" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/>\n  <line x1="576.25" y1="232" x2="576.25" y2="380" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 4"/>\n  <circle cx="475" cy="172" r="5" fill="#334155" stroke="#ffffff" stroke-width="1.5"/>\n  <circle cx="576.25" cy="226.4" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/>\n  <circle cx="576.25" cy="252" r="5" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>\n  <text x="472" y="150" text-anchor="end" font-size="11" font-weight="600" fill="#334155">A: ₹325</text>\n  <text x="588" y="224" font-size="11" font-weight="600" fill="#7c3aed">B: ₹240</text>\n  <text x="562" y="276" text-anchor="end" font-size="11" font-weight="600" fill="#dc2626">C: ₹200 = w</text>\n  <text x="171.25" y="399" text-anchor="middle" font-size="11" fill="#1e293b">1</text>\n  <text x="272.5" y="399" text-anchor="middle" font-size="11" fill="#1e293b">2</text>\n  <text x="373.75" y="399" text-anchor="middle" font-size="11" fill="#1e293b">3</text>\n  <text x="475" y="399" text-anchor="middle" font-size="11" fill="#1e293b">4</text>\n  <text x="576.25" y="399" text-anchor="middle" font-size="11" fill="#1e293b">5</text>\n  <text x="677.5" y="399" text-anchor="middle" font-size="11" fill="#1e293b">6</text>\n  <text x="778.75" y="399" text-anchor="middle" font-size="11" fill="#1e293b">7</text>\n  <text x="880" y="399" text-anchor="middle" font-size="11" fill="#1e293b">8</text>\n  <text x="475" y="420" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">L = 4</text>\n  <text x="576.25" y="420" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">L = 5</text>\n  <text x="475" y="443" text-anchor="middle" font-size="12" fill="#1e293b">Labour L (workers)</text>\n  <text x="24" y="220" text-anchor="middle" font-size="12" fill="#1e293b" transform="rotate(-90 24 220)">VMP (₹ per worker)</text>\n</svg>',
    },
    {
      kind: 'para',
      text: 'The second shifter is technology — anything that changes the marginal product schedule itself. Suppose a better cutter raises every worker\'s marginal product by a fifth. Since $VMP_L = P \\times MP_L$, a twenty-per-cent rise in every marginal product does exactly what the price rise from ₹25 to ₹30 did: multiplication cannot tell which of its two factors rose. Better technology raises the demand for labour here, because each given worker becomes worth more; whether machines displace workers is a question about marginal products and machine prices, never about demand curves in the abstract.',
    },
    {
      kind: 'para',
      text: 'The third shifter is the prices of other inputs. Capital was held fixed — that is what made the one-input derivation possible — but in the longer run the firm rents machine-hours as well as hiring hands. If machine rental falls and machines substitute for stitchers, it buys fewer workers at every wage: labour demand shifts leftward. If machines and labour are complements — a cheaper machine makes each worker more productive — the marginal product schedule itself rises and labour demand shifts rightward.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) the product price P: a higher P multiplies every VMP up and shifts labour demand rightward, a lower P leftward;',
        '(ii) technology: anything raising the marginal product of labour shifts demand rightward, anything lowering it leftward;',
        '(iii) the prices of other inputs: a cheaper substitute input shifts labour demand leftward, a cheaper complement rightward;',
        '(iv) and the wage itself shifts nothing — a wage change moves the firm along its given VMP schedule.',
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style watchpoint',
      text: 'Exam-style questions on derived demand almost always test movement against shift: a wage change moves the firm along its VMP schedule; product price, technology or other input prices shift it. Ask which side of $VMP_L = P \\times MP_L$ the named event enters.',
    },
    { kind: 'heading', text: 'The Honesty of the Derivation' },
    {
      kind: 'para',
      text: 'Everything so far was derived in the short run with a single variable input: capital sat fixed while labour varied, and the falling marginal product did all the work of making the demand curve slope downward. Two things were quietly assumed: the marginal product of any given workforce was read off one fixed technique; and in the long run the firm chooses labour and capital together, so the demand for each responds to the price of the other.',
    },
    {
      kind: 'para',
      text: 'The full two-input treatment draws isoquants — the combinations of labour and capital that yield the same output — and rolls an isocost line along them; the cheapest technique is the tangency. That derivation belongs to the long-run theory of production; this lesson only states the rule it delivers and checks it numerically: at the least-cost combination, the marginal product per rupee is the same for every input.',
    },
    {
      kind: 'equation',
      latex: '\\frac{MP_L}{w} = \\frac{MP_K}{r}',
      note: 'r is the price of a unit of capital services: at the least-cost technique the last rupee buys the same extra output whichever input it is spent on.',
    },
    {
      kind: 'example',
      title: 'A numeric check of the least-cost rule (no derivation).',
      steps: [
        'Setup: the wage is ₹200 per worker-day, machine rental ₹50 per machine-day; $MP_L = 10$ shirts per worker and $MP_K = 2.5$ per machine.',
        'Check labour: $\\frac{10}{200} = 0.05$ shirts per rupee.',
        'Check capital: $\\frac{2.5}{50} = 0.05$ shirts per rupee.',
        'Now suppose $MP_K = 4$: then $\\frac{4}{50} = 0.08 > 0.05$, and a rupee shifted from wages to machines would buy more shirts — that mix would not be least-cost.',
        'Hence the original technique passes: each input\'s last rupee returns the same 0.05 shirts.',
      ],
      answer: 'Least-cost: 10/200 = 2.5/50 = 0.05 shirts per rupee.',
    },
    {
      kind: 'formula',
      name: 'The least-cost rule',
      latex: '\\frac{MP_L}{w} = \\frac{MP_K}{r}',
      note: 'the long-run companion of the hiring rule: equal marginal product per rupee across all variable inputs.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Marshall and the echo',
      text: 'The term derived demand was introduced by Alfred Marshall in his Principles of Economics (1890). His point survives every restatement: it is not the cost of making a shirt that makes the shirt valuable — it is the value of the shirt that gives value to the labour and the cloth that make it. The wage is paid out of the shirt\'s price, not the shirt priced out of the wage.',
    },
    { kind: 'heading', text: 'Recap and the Road Ahead' },
    {
      kind: 'para',
      text: 'See the chain whole: customers demand shirts; the shirt has a price; the price converts each worker\'s marginal product into a value of marginal product; diminishing returns make that value fall; the falling schedule, read against the wage, hires labour — and therefore is the demand curve for labour. A wage is the last link of a chain that begins in somebody\'s decision to buy a shirt.',
    },
    {
      kind: 'para',
      text: 'The road ahead confronts this demand curve with the supply of labour, then relaxes our two simplifications — price-taking and fixed capital — to ask how wages, rents and interest are settled.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) factor demand is derived: it exists only because the product is demanded, and is paid out of the product\'s price;',
        '(ii) $VMP_L = P \\times MP_L$ converts physical productivity into the hiring yardstick;',
        '(iii) the firm hires while $VMP_L \\ge w$, with $VMP_L = w$ an honest boundary;',
        '(iv) the falling VMP schedule is the firm\'s short-run demand curve for labour;',
        '(v) product price, technology and other input prices shift it; the wage moves the firm along it;',
        '(vi) in the long run the least-cost rule $\\frac{MP_L}{w} = \\frac{MP_K}{r}$ governs the technique.',
      ],
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Hiring rule',
          def: 'hire each worker whose VMP is at least the wage; at an interior optimum the last worker satisfies VMP = w.',
        },
        {
          term: 'Demand curve for labour (short run)',
          def: 'the falling VMP schedule of a price-taking firm, read against alternative wages.',
        },
        {
          term: 'Boundary worker',
          def: 'a worker whose VMP equals the wage exactly; hiring him neither adds nor subtracts profit.',
        },
        {
          term: 'Shifters of labour demand',
          def: 'the product price, technology and other input prices; a wage change is not among them.',
        },
        {
          term: 'Least-cost rule',
          def: 'at the cheapest technique every input\'s last rupee buys the same extra output.',
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A tailor\'s demand for assistants rises. Which of these could NOT, by itself, produce that rise?',
          options: [
            'Customers demand many more shirts.',
            'The price of shirts has risen.',
            'A new cutter raises each assistant\'s marginal product.',
            'The daily wage of assistants has risen.',
          ],
          answer: 3,
          explain:
            'More shirt demand, a higher shirt price and a better cutter all raise the VMP schedule and shift the tailor\'s demand rightward. A wage rise is a change in the price of labour itself: the firm slides along an unchanged demand curve and hires fewer.',
        },
        {
          q: 'A firm sells at ₹40 a unit. The marginal products of its first four workers are 8, 6, 5 and 3 units. The VMP of the third worker is:',
          options: ['₹120', '₹200', '₹240', '₹5'],
          answer: 1,
          explain:
            'VMP is price times marginal product: $40 \\times 5 = 200$ rupees. ₹120 is the fourth worker\'s ($40 \\times 3$), ₹240 the second\'s ($40 \\times 6$), and ₹5 is the bare marginal product with the price left out.',
        },
        {
          q: 'The lesson\'s firm (VMPs ₹250, ₹350, ₹375, ₹325, ₹200, ₹150, ₹100, ₹50) faces a wage of ₹210. Its profit-maximising workforce is:',
          options: ['3 workers', '4 workers', '5 workers', '6 workers'],
          answer: 1,
          explain:
            'Workers 1 to 4 are each worth more than ₹210 — the fourth alone adds $325 - 210 = 115$ rupees; the fifth is worth ₹200, ten rupees short. Three throws away the fourth\'s gain; five or six destroys profit. At ₹200 the fifth would have been an exact boundary.',
        },
        {
          q: 'The shirt price rises from ₹25 to ₹30 while the wage stays at ₹200. The lesson\'s firm:',
          options: [
            'hires fewer workers, since costs have risen',
            'still hires 4, since marginal products are unchanged',
            'hires 5, since every VMP is multiplied by 30/25',
            'hires 8, since revenue is higher',
          ],
          answer: 2,
          explain:
            'Every VMP is multiplied by $30/25 = 1.2$: the fifth is now worth $1.2 \\times 200 = 240$ rupees — a ₹40 gain — while the sixth is worth ₹180 and fails. The wage, not costs, is unchanged; marginal products are unchanged but their rupee value rose; and the eighth worker is worth only ₹60.',
        },
        {
          q: 'A firm pays ₹200 per worker-day and ₹50 per machine-day. At its current technique $MP_L = 15$ shirts and $MP_K = 4$ shirts. It should:',
          options: [
            'keep the technique: the ratios are equal',
            'use more labour: 15 shirts beats 4',
            'shift toward capital: 4/50 = 0.08 beats 15/200 = 0.075',
            'draw isoquants first',
          ],
          answer: 2,
          explain:
            'Compare marginal product per rupee: labour gives $15/200 = 0.075$ shirts per rupee, capital gives $4/50 = 0.08$, so the last rupee buys more from machines and spending shifts toward capital until the ratios equalise. The ratios are not equal; raw marginal products ignore prices; the four numbers suffice without isoquants.',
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
              q: 'A firm sells at ₹20 a unit. The marginal products of its first six workers are 12, 10, 8, 6, 4 and 2 units; the wage is ₹150 a day. Build the VMP schedule and find the profit-maximising workforce.',
              solution: [
                'Setup: each VMP is 20 times the marginal product; the wage is ₹150.',
                'Multiply: $20 \\times 12 = 240$, $20 \\times 10 = 200$, $20 \\times 8 = 160$, $20 \\times 6 = 120$, $20 \\times 4 = 80$, $20 \\times 2 = 40$ rupees.',
                'Scan: workers 1 to 3 are worth at least ₹150; worker 4 is worth ₹120, which is ₹30 short.',
                'Hence the firm hires 3 workers — the third adds ₹10, the fourth would subtract ₹30 — as the sketch shows the schedule crossing the wage line between them.',
              ],
              answer: '3 workers.',
              figures: [
                {
                  caption: 'The VMP schedule at P = ₹20 crosses the ₹150 wage line between the third and fourth workers.',
                  svg: '<svg viewBox="0 0 460 312" width="100%" role="img" aria-label="Value of marginal product schedule at product price ₹20 with a wage line at ₹150; hiring stops at the third worker">\n  <line x1="60" y1="40" x2="60" y2="260" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="60" y1="260" x2="430" y2="260" stroke="#2563eb" stroke-width="1.6"/>\n  <line x1="60" y1="216" x2="430" y2="216" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="60" y1="172" x2="430" y2="172" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="60" y1="128" x2="430" y2="128" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="60" y1="84" x2="430" y2="84" stroke="#94a3b8" stroke-width="1.2"/>\n  <line x1="60" y1="40" x2="430" y2="40" stroke="#94a3b8" stroke-width="1.2"/>\n  <text x="54" y="264" text-anchor="end" font-size="11" fill="#1e293b">0</text>\n  <text x="54" y="220" text-anchor="end" font-size="11" fill="#1e293b">50</text>\n  <text x="54" y="176" text-anchor="end" font-size="11" fill="#1e293b">100</text>\n  <text x="54" y="132" text-anchor="end" font-size="11" fill="#1e293b">150</text>\n  <text x="54" y="88" text-anchor="end" font-size="11" fill="#1e293b">200</text>\n  <text x="54" y="44" text-anchor="end" font-size="11" fill="#1e293b">250</text>\n  <polyline points="121.7,48.8 183.3,84 245,119.2 306.7,154.4 368.3,189.6 430,224.8" fill="none" stroke="#2563eb" stroke-width="2.5"/>\n  <line x1="60" y1="128" x2="430" y2="128" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/>\n  <text x="426" y="120" text-anchor="end" font-size="11" font-weight="600" fill="#d97706">w = ₹150</text>\n  <circle cx="121.7" cy="48.8" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="183.3" cy="84" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="306.7" cy="154.4" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="368.3" cy="189.6" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="430" cy="224.8" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>\n  <circle cx="245" cy="119.2" r="5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/>\n  <text x="121.7" y="37.5" text-anchor="middle" font-size="11" fill="#1e293b">240</text>\n  <text x="183.3" y="73" text-anchor="middle" font-size="11" fill="#1e293b">200</text>\n  <text x="245" y="108" text-anchor="middle" font-size="11" fill="#1e293b">160</text>\n  <text x="306.7" y="143" text-anchor="middle" font-size="11" fill="#1e293b">120</text>\n  <text x="368.3" y="178.5" text-anchor="middle" font-size="11" fill="#1e293b">80</text>\n  <text x="430" y="213.5" text-anchor="middle" font-size="11" fill="#1e293b">40</text>\n  <text x="245" y="88" text-anchor="middle" font-size="11" font-weight="600" fill="#7c3aed">hire up to L = 3</text>\n  <text x="121.7" y="279" text-anchor="middle" font-size="11" fill="#1e293b">1</text>\n  <text x="183.3" y="279" text-anchor="middle" font-size="11" fill="#1e293b">2</text>\n  <text x="245" y="279" text-anchor="middle" font-size="11" fill="#1e293b">3</text>\n  <text x="306.7" y="279" text-anchor="middle" font-size="11" fill="#1e293b">4</text>\n  <text x="368.3" y="279" text-anchor="middle" font-size="11" fill="#1e293b">5</text>\n  <text x="430" y="279" text-anchor="middle" font-size="11" fill="#1e293b">6</text>\n  <text x="245" y="298" text-anchor="middle" font-size="12" fill="#1e293b">Labour L (workers)</text>\n  <text x="18" y="150" text-anchor="middle" font-size="12" fill="#1e293b" transform="rotate(-90 18 150)">VMP (₹ per worker)</text>\n</svg>',
                },
              ],
            },
            {
              q: 'The lesson\'s firm (VMPs ₹250, ₹350, ₹375, ₹325, ₹200, ₹150, ₹100, ₹50) faces a wage of ₹300. A classmate says it hires nobody, since the first worker is worth only ₹250. Check by total profit.',
              solution: [
                'Setup: profit at workforce L is $25 \\times TP(L) - 300 \\times L$, with total products 10, 24, 39, 52, 60, 66, 70, 72.',
                'Take small workforces: $25 \\times 10 - 300 = -50$; $25 \\times 24 - 600 = 0$; $25 \\times 39 - 900 = 75$.',
                'Now the rest: $25 \\times 52 - 1200 = 100$; $25 \\times 60 - 1500 = 0$; $25 \\times 66 - 1800 = -150$, and worse after.',
                'So the best workforce is 4, earning ₹100 over the wage bill — better than hiring nobody.',
                'Hence the classmate is wrong: workers 2, 3 and 4 are each worth over ₹300, and their surplus covers worker 1; the scan failed because the wage cut the rising part of the schedule.',
              ],
              answer: 'Wrong — the firm hires 4 workers and earns ₹100 over the wage bill.',
            },
            {
              q: 'The shirt price rises to ₹30 and the wage is ₹250 (not ₹200). Find the new workforce and compare it with the ₹25 case at the same wage.',
              solution: [
                'Setup: at P = 30 the VMPs are ₹300, ₹420, ₹450, ₹390, ₹240, ₹180, ₹120, ₹60.',
                'Scan at ₹250: workers 1 to 4 are worth at least ₹250; worker 5 is worth ₹240 — ten rupees short.',
                'Check the old price: at P = 25 the VMPs are ₹250, ₹350, ₹375, ₹325, ₹200 — worker 4 is hired, worker 5 is not: also 4 workers.',
                'Compare: $30 \\times 52 - 250 \\times 4 = 560$ rupees against $25 \\times 52 - 250 \\times 4 = 300$.',
                'Hence the workforce stays 4 though the curve shifted right — at this wage the fifth worker stayed ₹10 out of reach.',
              ],
              answer: '4 workers at both prices; the surplus rises from ₹300 to ₹560.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A firm pays w = ₹300 per worker-day and r = ₹100 per machine-day. At its current technique $MP_L = 12$ shirts and $MP_K = 3.5$ shirts. Is the technique least-cost? If not, which way should spending move?',
              solution: [
                'Compute labour per rupee: $\\frac{12}{300} = 0.04$ shirts.',
                'Compute capital per rupee: $\\frac{3.5}{100} = 0.035$ shirts.',
                'Check: $0.04 > 0.035$ — the last rupee on labour buys more shirts than the last rupee on machines.',
                'Hence not least-cost: shift spending from machines toward labour until the ratios equalise.',
              ],
              answer: 'Not least-cost: 0.04 beats 0.035 shirts per rupee; move toward more labour.',
            },
            {
              q: 'For a firm with constant product price, technology and other input prices, classify each event as a shift of its labour demand curve or a movement along it: (a) the wage falls from ₹200 to ₹150; (b) the shirt price rises; (c) a better cutter raises every worker\'s marginal product; (d) machine rental falls and machines substitute for stitchers.',
              solution: [
                'Take (a): the wage is the price of labour itself — the firm slides down its unchanged VMP schedule and hires more workers: a movement along the curve.',
                'Now (b): a higher product price multiplies every VMP up — the schedule itself rises: a rightward shift.',
                'So (c): a better cutter raises the marginal product schedule — again a rightward shift.',
                'Check (d): cheaper substitute machines shift labour demand to the left at every wage.',
                'Hence only (a) is a movement; (b), (c) and (d) are shifts.',
              ],
              answer: '(a) movement down the curve; (b) and (c) shift right; (d) shift left.',
            },
            {
              q: 'The wage in the lesson\'s town falls from ₹200 to ₹180, the shirt price staying at ₹25. Find the new workforce and the surplus over the wage bill.',
              solution: [
                'Setup: the VMPs are unchanged at ₹250, ₹350, ₹375, ₹325, ₹200, ₹150, ₹100, ₹50; the wage is now ₹180.',
                'Scan: workers 1 to 5 are worth at least ₹180; worker 6 is worth ₹150, ₹30 short.',
                'Check: $25 \\times 60 - 180 \\times 5 = 600$ rupees, against $25 \\times 52 - 180 \\times 4 = 580$ at four.',
                'Hence the firm hires 5 workers at the lower wage — a slide down the same demand curve, not a shift.',
              ],
              answer: '5 workers; ₹600 over the wage bill.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'micro-vmp-and-mrp',
  number: '8.2',
  title: 'VMP and MRP',
  concepts: [
    'marginal revenue product',
    'value of the marginal product',
    'MRP versus VMP under product-market power',
    'the markup\'s shadow on labour demand',
    'horizontal summation of firm VMP schedules',
    'competitive market wage',
    'wage bill, transfer earnings and economic rent',
  ],
  objectives: [
    'Define MRP and VMP and state precisely when the two schedules coincide',
    'Derive the VMP and MRP schedules of a firm facing P = 100 − 2Q with a constant marginal product of 5',
    'Compute and explain the monopolist\'s lower employment at a given wage, and interpret the VMP–MRP gap',
    'Build market labour demand by horizontal summation and compute a competitive market equilibrium wage',
  ],
  prerequisites: ['micro-derived-demand'],
  blocks: [
    { kind: 'para', text: 'Lesson 8.1 established that the demand for labour is derived demand: firms hire workers because workers produce sellable output, and compressed the logic into one schedule — the value of the marginal product, each worker\'s marginal product times the output price. That compression holds only while the firm can sell all it likes at the going price. Once it faces a downward-sloping demand curve for its product, two questions that used to share one answer come apart: what is the worker\'s output worth, and what does the worker add to the firm\'s takings? This lesson builds both schedules, pins down when they coincide, and aggregates them into the market wage.' },

    { kind: 'para', text: 'We define the marginal revenue product, prove it equals the value of the marginal product exactly for a product-market price taker, work a monopolist\'s numbers end to end, compare hiring at a common wage, and finally sum the firm schedules into the market wage.' },

    { kind: 'heading', text: 'Two Ways to Price a Worker' },

    { kind: 'callout', tone: 'definition', title: 'Marginal Revenue Product', text: 'The *marginal revenue product of labour* is said to be the addition to a firm\'s total revenue from employing one more unit of labour, other inputs held constant. Thus, $MRP_L = \\Delta R / \\Delta L$, or smoothly $dR/dL$.' },

    { kind: 'para', text: 'Recall that the *value of the marginal product* values the same marginal product at the output price: $VMP_L = MP_L \\times P$. The VMP asks what the extra worker\'s output is worth at the prices consumers already pay; the MRP asks what the extra worker does to revenue. For a price taker the answers coincide, since every unit sells at the same price and $MR = P$. For a firm with product-market power, selling one more unit requires a price cut on every unit, so $MR < P$ and the answers split apart.' },

    { kind: 'equation', latex: 'MRP_L = MP_L \\times MR \\qquad VMP_L = MP_L \\times P', note: 'MRP prices the marginal product at marginal revenue; VMP at the ruling output price. They coincide exactly when MR = P.' },

    { kind: 'para', text: 'The coincidence is easiest to see on numbers we already computed. In Lesson 8.1 the firm sold at a fixed price of ₹25, with marginal products 10, 14, 15, 13, 8, 6, 4 and 2 for the first eight workers. Its marginal revenue is the same ₹25, so the two columns below come out identical.' },

    { kind: 'table', caption: 'A price-taking firm at P = MR = ₹25: the VMP and MRP columns coincide worker by worker.', head: ['L', 'MPL', 'P = MR (₹)', 'VMP = MP × P (₹)', 'MRP = MP × MR (₹)'], rows: [['1', '10', '25', '250', '250'], ['2', '14', '25', '350', '350'], ['3', '15', '25', '375', '375'], ['4', '13', '25', '325', '325'], ['5', '8', '25', '200', '200'], ['6', '6', '25', '150', '150'], ['7', '4', '25', '100', '100'], ['8', '2', '25', '50', '50']] },

    { kind: 'para', text: 'Read the last two columns: they never differ. Every unit of a worker\'s output sells at exactly ₹25 — no price effect, no margin effect. The table proves the next proposition by arithmetic.' },

    { kind: 'derivation', title: 'When the Two Schedules Coincide', statement: 'For a firm that takes its output price as given, the marginal revenue product of labour equals the value of the marginal product.', steps: [
      { label: 'Start from the definition', formula: 'MRP_L = MP_L \\times MR', explanation: 'The extra worker is worth marginal product priced at marginal revenue.' },
      { label: 'Let the firm be a price taker', formula: 'MR = P', explanation: 'Any quantity sells at the going price; no price cut is needed.' },
      { label: 'Substitute', formula: 'MRP_L = MP_L \\times P = VMP_L', explanation: 'The MRP formula collapses into the VMP formula.' },
    ], result: 'For a product-market price taker, $MRP_L = VMP_L$ worker by worker: the two schedules are a single curve.' },

    { kind: 'para', text: 'Now give the same firm a downward-sloping product demand curve. Lesson 6.1 showed why marginal revenue then lies below price: the firm must cut the price on every unit, not just the last, so each extra unit brings its own price minus the concession on all earlier units. The same two effects operate when the extra output comes from an extra worker: valued at the new price the contribution is the VMP, while the contribution to takings — extra units minus the price cut — is the MRP. Since the VMP ignores the bad news, $MRP_L < VMP_L$ at every positive output a monopolist sells.' },

    { kind: 'callout', tone: 'theorem', title: 'MRP Never Exceeds VMP', text: 'For any seller $MR \\le P$, equality holding exactly for a product-market price taker. Multiplying by a positive marginal product gives $MRP_L \\le VMP_L$, so a monopolist\'s labour demand curve — its MRP schedule — lies to the left of the matching VMP schedule and crosses any wage line at a smaller employment.' },

    { kind: 'heading', text: 'The Monopolist\'s Two Schedules: A Worked Table' },

    { kind: 'para', text: 'Take a firm with product demand $P = 100 - 2Q$ and — to isolate the revenue side — a constant marginal product $MP_L = 5$ units per worker, so $Q = 5L$; treat both as assumed values. The worker\'s five extra units are worth the new price: that is the VMP. What those five units do to revenue is the MRP. The honest route to both runs through total revenue.' },

    { kind: 'derivation', title: 'The Two Schedules of a Monopolist', statement: 'For a firm with product demand P = 100 − 2Q and constant MPL = 5, derive the VMP and MRP schedules as functions of employment.', steps: [
      { label: 'Express price as a function of L', formula: 'P = 100 - 2Q = 100 - 2(5L) = 100 - 10L', explanation: 'Every extra worker lowers the price by ₹10 on every unit sold.' },
      { label: 'Value of the marginal product', formula: 'VMP_L = P \\times MP_L = (100 - 10L) \\times 5 = 500 - 50L', explanation: 'The five extra units are valued at the price ruling once they exist.' },
      { label: 'Total revenue as a function of L', formula: 'R = P \\times Q = (100 - 10L)(5L) = 500L - 50L^2', explanation: 'Revenue, not price, is what hiring responds to.' },
      { label: 'Differentiate with respect to labour', formula: 'MRP_L = \\frac{dR}{dL} = 500 - 100L', explanation: 'MRP is the slope of revenue in employment.' },
      { label: 'Check through marginal revenue', formula: 'MR = 100 - 4Q = 100 - 20L \\quad MRP_L = MR \\times MP_L = 500 - 100L', explanation: 'Pricing the marginal product at MR gives the same answer.' },
    ], result: '$VMP_L = 500 - 50L$ while $MRP_L = 500 - 100L$: the same intercept, but the MRP falls twice as fast — ₹100 per worker against ₹50.' },

    { kind: 'equation', latex: 'VMP_L = 500 - 50L \\qquad MRP_L = 500 - 100L', note: 'Same intercept, twice the slope: the price cut on all units drives the schedules apart.' },

    { kind: 'para', text: 'A tempting shortcut deserves a warning. Substitute $Q = 5L$ into the demand curve, call $100 - 10L$ the marginal revenue, multiply by 5 and announce $MRP = 500 - 50L$ — which is just the VMP again, as if monopoly made no difference. The slip: $100 - 10L$ is the price, not marginal revenue — it forgets the price cut on all earlier units. The true MR is $100 - 4Q = 100 - 20L$ (twice the slope, the Lesson 6.1 logic), and pricing the worker\'s five units at that gives the honest MRP.' },

    { kind: 'table', caption: 'The worked monopolist at P = 100 − 2Q with MPL = 5: VMP falls ₹50 per worker, MRP falls ₹100 per worker.', head: ['L', 'Q = 5L', 'P (₹)', 'VMP = 500 − 50L', 'MR (₹)', 'MRP = 500 − 100L', 'Revenue R (₹)'], rows: [['1', '5', '90', '450', '80', '400', '450'], ['2', '10', '80', '400', '60', '300', '800'], ['3', '15', '70', '350', '40', '200', '1,050'], ['4', '20', '60', '300', '20', '100', '1,200'], ['5', '25', '50', '250', '0', '0', '1,250'], ['6', '30', '40', '200', '−20', '−100', '1,200']] },

    { kind: 'callout', tone: 'warn', title: 'Reading the Revenue Column', text: 'The MRP column is the smooth, calculus value $dR/dL$ at each $L$. Subtracting successive revenue entries — the third worker\'s discrete gain is ₹1,050 − ₹800 = ₹250 — reads the smooth MRP at the midpoint, since $500 - 100(2.5) = 250$. Both readings are correct; at the wages met below they dictate the same employment.' },

    { kind: 'para', text: 'Both schedules begin at ₹500, since with no workers there is no output and no price pressure. The VMP column then falls exactly ₹50 per worker — the price effect alone; the MRP column falls ₹100 — the price effect plus the squeeze on units already being sold. At $L = 5$ marginal revenue reaches zero, so the MRP does too and revenue peaks at ₹1,250; at $L = 6$ the MRP is negative. The row $L = 5$ confirms the display equation: VMP = 250 against MRP = 0.' },

    { kind: 'example', title: 'VMP and MRP at three workers', steps: [
      'The firm employs $L = 3$ workers, so output is $Q = 5 \\times 3 = 15$ units and the price is $P = 100 - 2 \\times 15 = 70$, i.e. ₹70.',
      'The marginal product is 5 units, valued at the going price: $VMP = 70 \\times 5 = 350$, or ₹350.',
      'Marginal revenue at that output: $MR = 100 - 4 \\times 15 = 40$, or ₹40 per unit.',
      'So the MRP is $40 \\times 5 = 200$ — or, from the schedule, $500 - 100 \\times 3 = 200$.',
      'Hence the third worker produces output worth ₹350 but adds only ₹200 to revenue: the gap is ₹150.',
    ], answer: 'VMP = ₹350, MRP = ₹200; the gap is ₹150 = 5 × (70 − 40).' },

    { kind: 'para', text: 'The gap has a form worth memorising: at any employment, $VMP_L - MRP_L = MP_L \\times (P - MR)$ — the marginal product times the markup of price over marginal revenue. At $L = 3$ that is $5 \\times (70 - 40) = 150$. The markup is created in the product market and reappears, unit for unit, as a gap in the labour market: product-market power follows the worker into the hiring decision.' },

    { kind: 'heading', text: 'Hiring at a Given Wage: Half the Workers' },

    { kind: 'para', text: 'The firm treats the wage as given: a powerful seller in its product market is still one buyer among many in a competitive labour market. It hires until the wage equals the marginal revenue product, $MRP_L = w$; for a price taker the rule reads $VMP_L = w$. Take a wage of ₹200.' },

    { kind: 'example', title: 'Hiring at a wage of ₹200', steps: [
      'Price-taking rule: $500 - 50L = 200$, so $50L = 300$ and $L = 6$.',
      'Check: the sixth worker produces 5 units at ₹40, worth exactly the ₹200 wage.',
      'Monopoly rule: $500 - 100L = 200$, so $100L = 300$ and $L = 3$.',
      'Check: at $L = 3$, MR is ₹40 per unit and MRP $= 40 \\times 5 = 200$, again the wage.',
      'Hence the price taker employs 6 workers and the monopolist 3 — half as many, with the same technology and the same product demand.',
    ], answer: 'The price taker hires 6 workers; the monopolist hires 3 — exactly half.' },

    { kind: 'figure', caption: 'One firm, two labour-demand schedules: with product demand P = 100 − 2Q and constant MPL = 5, VMP is w = 500 − 50L and MRP is w = 500 − 100L — same intercept, MRP twice as steep. At a wage of ₹200 the price-taking rule (hire until VMP = w) stops at 6 workers, the monopoly rule (hire until MRP = w) at 3. The open marker shows that at L = 3 the third worker\'s output is still worth ₹350; the ₹150 gap is MP × (P − MR), and the shaded wedge is the labour demand that product-market power removes.', svg: '<svg viewBox="0 0 720 500" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VMP and MRP schedules of one firm with a wage line at 200, hiring points at 6 and 3 workers, and the gap of 150 at L equals 3"><polygon points="140,105 500,430 500,267.5" fill="#e2e8f0" opacity="0.55"/><line x1="140" y1="105" x2="660" y2="105" stroke="#94a3b8" stroke-width="1" opacity="0.35"/><line x1="140" y1="170" x2="660" y2="170" stroke="#94a3b8" stroke-width="1" opacity="0.35"/><line x1="140" y1="235" x2="660" y2="235" stroke="#94a3b8" stroke-width="1" opacity="0.35"/><line x1="140" y1="365" x2="660" y2="365" stroke="#94a3b8" stroke-width="1" opacity="0.35"/><line x1="140" y1="430" x2="656" y2="430" stroke="#1e293b" stroke-width="2"/><polygon points="668,430 654,424 654,436" fill="#1e293b"/><line x1="140" y1="430" x2="140" y2="96" stroke="#1e293b" stroke-width="2"/><polygon points="140,84 134,97 146,97" fill="#1e293b"/><line x1="140" y1="105" x2="644" y2="332.5" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><line x1="140" y1="105" x2="500" y2="430" stroke="#7c3aed" stroke-width="3" stroke-linecap="round"/><line x1="140" y1="300" x2="655" y2="300" stroke="#dc2626" stroke-width="2" stroke-dasharray="8 5"/><line x1="356" y1="300" x2="356" y2="430" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 4"/><line x1="572" y1="300" x2="572" y2="430" stroke="#64748b" stroke-width="1.4" stroke-dasharray="3 4"/><line x1="356" y1="202.5" x2="356" y2="300" stroke="#d97706" stroke-width="2.2" stroke-dasharray="4 3"/><circle cx="356" cy="202.5" r="4" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><circle cx="356" cy="300" r="4.5" fill="#7c3aed" stroke="#ffffff" stroke-width="1.5"/><circle cx="572" cy="300" r="4.5" fill="#2563eb" stroke="#ffffff" stroke-width="1.5"/><line x1="140" y1="430" x2="140" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="212" y1="430" x2="212" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="284" y1="430" x2="284" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="356" y1="430" x2="356" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="428" y1="430" x2="428" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="500" y1="430" x2="500" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="572" y1="430" x2="572" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="644" y1="430" x2="644" y2="436" stroke="#1e293b" stroke-width="1.5"/><text x="140" y="448" font-size="11" fill="#1e293b" text-anchor="middle">0</text><text x="212" y="448" font-size="11" fill="#1e293b" text-anchor="middle">1</text><text x="284" y="448" font-size="11" fill="#1e293b" text-anchor="middle">2</text><text x="356" y="448" font-size="11.5" fill="#7c3aed" font-weight="bold" text-anchor="middle">3</text><text x="428" y="448" font-size="11" fill="#1e293b" text-anchor="middle">4</text><text x="500" y="448" font-size="11" fill="#1e293b" text-anchor="middle">5</text><text x="572" y="448" font-size="11.5" fill="#2563eb" font-weight="bold" text-anchor="middle">6</text><text x="644" y="448" font-size="11" fill="#1e293b" text-anchor="middle">7</text><text x="130" y="434" font-size="11" fill="#1e293b" text-anchor="end">0</text><text x="130" y="369" font-size="11" fill="#1e293b" text-anchor="end">100</text><text x="130" y="304" font-size="11" fill="#1e293b" text-anchor="end">200</text><text x="130" y="239" font-size="11" fill="#1e293b" text-anchor="end">300</text><text x="130" y="174" font-size="11" fill="#1e293b" text-anchor="end">400</text><text x="130" y="109" font-size="11" fill="#1e293b" text-anchor="end">500</text><text x="398" y="478" font-size="13" fill="#1e293b" text-anchor="middle">labour L (workers)</text><text transform="translate(28,267) rotate(-90)" font-size="13" fill="#1e293b" text-anchor="middle">wage w (₹ per worker)</text><text x="366" y="199" font-size="12" fill="#1e293b">VMP = 350</text><text x="340" y="330" font-size="12.5" fill="#7c3aed" text-anchor="end">monopolist hires L = 3</text><text x="584" y="272" font-size="12.5" fill="#1e293b">price-taker</text><text x="584" y="288" font-size="12.5" fill="#1e293b">hires L = 6</text><text x="364" y="255" font-size="12" fill="#d97706">gap = 150</text><text x="364" y="272" font-size="12" fill="#d97706">= MP × (P − MR)</text><text x="480" y="318" font-size="12" fill="#334155" font-style="italic" text-anchor="middle">power wedge</text><line x1="110" y1="48" x2="138" y2="48" stroke="#2563eb" stroke-width="3"/><text x="146" y="53" font-size="13" fill="#1e293b">VMP = 500 − 50L</text><line x1="290" y1="48" x2="318" y2="48" stroke="#7c3aed" stroke-width="3"/><text x="326" y="53" font-size="13" fill="#1e293b">MRP = 500 − 100L</text><line x1="480" y1="48" x2="508" y2="48" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="7 4"/><text x="516" y="53" font-size="13" fill="#1e293b">wage w = 200</text></svg>' },

    { kind: 'para', text: 'The figure above draws both schedules. The wage line at ₹200 meets the green VMP schedule at $L = 6$ and the orange MRP schedule at $L = 3$. The open marker above the monopolist\'s hiring point shows the third worker\'s output still worth ₹350 at the prices consumers pay — value the firm cannot capture, because hiring the worker means cutting the price on every unit sold. The shaded wedge is the demand for labour that monopoly power removes; the vertical gap of ₹150 at $L = 3$ is the markup\'s shadow.' },

    { kind: 'para', text: 'Here is the welfare reading. In a competitive labour market the monopolist pays the going wage; its power does not push the wage down directly. What power does is shift the whole demand for labour leftward: every worker is worth less, because part of each contribution dies as a price cut on inframarginal units. Workers tied to a monopolist\'s industry face a lower derived demand for their labour — in equilibrium lower wages, lower employment, or both — than they would facing a competitive product market of the same size. Part of the product-market deadweight loss of Lesson 6.1 is thus paid out of wages: the markup is created at the cash register, but its shadow falls on the labour market.' },

    { kind: 'callout', tone: 'insight', title: 'The Markup\'s Shadow', text: 'The vertical distance between the VMP and MRP schedules at any employment is $MP_L \\times (P - MR)$ — the product-market markup translated, worker by worker, into lost labour demand. A monopolist need not squeeze its workers; the arithmetic of its price cut does it for them.' },

    { kind: 'callout', tone: 'exam', title: 'Exam Style', text: 'Three exam-style shapes recur: the definitional distinction (MRP uses marginal revenue and never exceeds VMP); the numerical hiring problem (derive MRP from total revenue, never from price); and aggregation (sum firm schedules horizontally at each wage).' },

    { kind: 'formula', name: 'Marginal revenue product', latex: 'MRP_L = MP_L \\times MR', note: 'the hiring-relevant value of one more worker; where MR < P it lies below VMP' },

    { kind: 'formula', name: 'Value of the marginal product', latex: 'VMP_L = MP_L \\times P', note: 'output valued at the going price; equals MRP exactly for a price taker' },

    { kind: 'formula', name: 'The profit-maximising hiring rule', latex: 'MRP_L = w', note: 'hire until the marginal revenue product just covers the wage; for a price taker, VMP = w' },

    { kind: 'heading', text: 'The Market Wage: Summing the VMP Schedules' },

    { kind: 'para', text: 'A single firm\'s VMP schedule is its demand for labour, and market demand adds the firms\' schedules horizontally: at each wage, ask how many workers each firm wants at that wage, and add across firms. The summation runs at a common wage because the wage is the price every firm takes as given; adding wages at a common quantity is the classic error. The market curve inherits the downward slope of the firm curves — a higher wage bites further down each VMP ladder. Monopolist firms bring their MRP schedules to the same sum.' },

    { kind: 'para', text: 'Here is the market we shall compute with: ten identical price-taking firms, each with the assumed firm-level schedule $VMP = 500 - 100L_f$ — a schedule that a diminishing marginal product at a fixed product price would generate.' },

    { kind: 'para', text: 'For example, read the summation off at three wages:' },

    { kind: 'list', ordered: true, marker: 'roman', items: [
      '(i) at ₹200 each firm solves $500 - 100L_f = 200$ and wants $L_f = 3$, so the market demands $10 \\times 3 = 30$;',
      '(ii) at ₹400 each firm wants $L_f = 1$, so the market demands 10;',
      '(iii) at ₹100 each firm wants $L_f = 4$, so the market demands 40.',
    ] },

    { kind: 'para', text: 'Joining such points traces the market demand $w = 500 - 10L$ — ten times flatter than the firm schedule, since a ₹100 fall inside each firm corresponds, at a common wage, to ten firms each taking one more worker. The check at (i) closes the loop: at $L = 30$, $w = 500 - 300 = 200$.' },

    { kind: 'example', title: 'The competitive market wage', steps: [
      'At wage $w$ each firm hires until its VMP equals the wage, so $L_f = (500 - w)/100$.',
      'Summing horizontally over ten firms: $L = 10(500 - w)/100 = (500 - w)/10$, which rearranges to $w = 500 - 10L$.',
      'Set against supply: $500 - 10L = 100 + 30L$, so $400 = 40L$ and $L^* = 10$.',
      'Then $w^* = 400$; check the supply side: $100 + 30(10) = 400$.',
      'Per firm: $500 - 100L_f = 400$ gives $L_f = 1$, and ten firms make the total of 10.',
      'Hence the market clears at ₹400 with 10 workers employed.',
    ], answer: 'L* = 10 workers at w* = ₹400, one worker per firm.' },

    { kind: 'figure', caption: 'The market wage. Ten price-taking firms with firm-level VMP = 500 − 100L_f sum horizontally into market demand w = 500 − 10L, meeting supply w = 100 + 30L at E = (10, 400). The wage-bill rectangle is 10 × ₹400 = ₹4,000, split by the supply curve into transfer earnings ₹2,500 and economic rent ₹1,500; the small triangle between demand and the wage, ₹500, is the employers\' surplus. Check: 500 − 10 × 10 = 400 = 100 + 30 × 10.', svg: '<svg viewBox="0 0 720 500" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Market labour demand and supply crossing at 10 workers and wage 400, with the wage bill, economic rent and employers surplus shaded"><rect x="130" y="166" width="320" height="264" fill="#e2e8f0" opacity="0.75"/><polygon points="130,100 130,166 450,166" fill="#94a3b8" opacity="0.4"/><polygon points="130,364 130,166 450,166" fill="#e2e8f0" opacity="0.9"/><line x1="130" y1="100" x2="660" y2="100" stroke="#94a3b8" stroke-width="1" opacity="0.35"/><line x1="130" y1="298" x2="660" y2="298" stroke="#94a3b8" stroke-width="1" opacity="0.35"/><line x1="130" y1="364" x2="660" y2="364" stroke="#94a3b8" stroke-width="1" opacity="0.35"/><line x1="130" y1="100" x2="642" y2="205.6" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/><line x1="130" y1="364" x2="546" y2="106.6" stroke="#334155" stroke-width="3" stroke-linecap="round"/><line x1="130" y1="166" x2="450" y2="166" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/><line x1="450" y1="166" x2="450" y2="430" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="450" cy="166" r="5" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/><line x1="130" y1="430" x2="656" y2="430" stroke="#1e293b" stroke-width="2"/><polygon points="668,430 654,424 654,436" fill="#1e293b"/><line x1="130" y1="430" x2="130" y2="96" stroke="#1e293b" stroke-width="2"/><polygon points="130,84 124,97 136,97" fill="#1e293b"/><line x1="130" y1="430" x2="130" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="194" y1="430" x2="194" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="258" y1="430" x2="258" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="322" y1="430" x2="322" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="386" y1="430" x2="386" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="450" y1="430" x2="450" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="514" y1="430" x2="514" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="578" y1="430" x2="578" y2="436" stroke="#1e293b" stroke-width="1.5"/><line x1="642" y1="430" x2="642" y2="436" stroke="#1e293b" stroke-width="1.5"/><text x="130" y="448" font-size="11" fill="#1e293b" text-anchor="middle">0</text><text x="194" y="448" font-size="11" fill="#1e293b" text-anchor="middle">2</text><text x="258" y="448" font-size="11" fill="#1e293b" text-anchor="middle">4</text><text x="322" y="448" font-size="11" fill="#1e293b" text-anchor="middle">6</text><text x="386" y="448" font-size="11" fill="#1e293b" text-anchor="middle">8</text><text x="450" y="448" font-size="11.5" fill="#d97706" font-weight="bold" text-anchor="middle">10</text><text x="514" y="448" font-size="11" fill="#1e293b" text-anchor="middle">12</text><text x="578" y="448" font-size="11" fill="#1e293b" text-anchor="middle">14</text><text x="642" y="448" font-size="11" fill="#1e293b" text-anchor="middle">16</text><line x1="124" y1="430" x2="130" y2="430" stroke="#1e293b" stroke-width="1.5"/><line x1="124" y1="364" x2="130" y2="364" stroke="#1e293b" stroke-width="1.5"/><line x1="124" y1="298" x2="130" y2="298" stroke="#1e293b" stroke-width="1.5"/><line x1="124" y1="232" x2="130" y2="232" stroke="#1e293b" stroke-width="1.5"/><line x1="124" y1="166" x2="130" y2="166" stroke="#1e293b" stroke-width="1.5"/><line x1="124" y1="100" x2="130" y2="100" stroke="#1e293b" stroke-width="1.5"/><text x="120" y="434" font-size="11" fill="#1e293b" text-anchor="end">0</text><text x="120" y="368" font-size="11" fill="#1e293b" text-anchor="end">100</text><text x="120" y="302" font-size="11" fill="#1e293b" text-anchor="end">200</text><text x="120" y="236" font-size="11" fill="#1e293b" text-anchor="end">300</text><text x="120" y="170" font-size="11.5" fill="#d97706" font-weight="bold" text-anchor="end">400</text><text x="120" y="104" font-size="11" fill="#1e293b" text-anchor="end">500</text><text x="398" y="478" font-size="13" fill="#1e293b" text-anchor="middle">market labour L (workers)</text><text transform="translate(28,265) rotate(-90)" font-size="13" fill="#1e293b" text-anchor="middle">wage w (₹ per worker)</text><text x="660" y="228" font-size="12.5" fill="#1e293b" text-anchor="end">labour demand w = 500 − 10L</text><text x="240" y="350" font-size="12.5" fill="#334155">labour supply w = 100 + 30L</text><text x="222" y="254" font-size="12.5" fill="#1e293b" text-anchor="middle">economic rent = 1,500</text><text x="250" y="398" font-size="12.5" fill="#1e293b" text-anchor="middle">transfer earnings = 2,500</text><text x="140" y="88" font-size="12" fill="#334155">firms\' surplus = 500</text><text x="150" y="158" font-size="12" fill="#1e293b">w* = 400</text><text x="442" y="420" font-size="12" fill="#1e293b" text-anchor="end">L* = 10</text></svg>' },

    { kind: 'para', text: 'The figure above shades the areas the analysis lives on. The wage bill is the rectangle under the wage line: $400 \\times 10 = 4{,}000$. The supply curve splits it in two: below, transfer earnings $\\frac{1}{2}(100 + 400) \\times 10 = 2{,}500$ — the least payment keeping the ten workers from next-best uses; above, economic rent $\\frac{1}{2}(400 - 100) \\times 10 = 1{,}500$ — the surplus of workers who would have stayed for less. The parts add exactly: $2{,}500 + 1{,}500 = 4{,}000$. Above the wage, the employers\' surplus triangle is $\\frac{1}{2}(500 - 400) \\times 10 = 500$, so the whole area under demand up to ten workers is $4{,}500$.' },

    { kind: 'para', text: 'Why does supply slope upward? Workers differ in what they would do otherwise, so expanding employment means bidding away people with better alternatives, and the wage required at the margin rises. Economic rent is the mirror of that heterogeneity: inframarginal workers collect the difference between the common wage and their own supply price. Minimum wages, payroll taxes and union wage floors are all analysed by moving exactly these pieces.' },

    { kind: 'callout', tone: 'warn', title: 'Horizontal, Not Vertical', text: 'Market labour demand adds quantities at a common wage, never wages at a common quantity. The firm schedules are demand curves with the wage on the vertical axis, so aggregation runs along the horizontal axis, exactly as market consumer demand is built from individual demands.' },

    { kind: 'formula', name: 'Market labour demand', latex: 'L_D(w) = \\sum_i L_i(w)', note: 'horizontal summation: at each wage, add every firm\'s desired employment' },

    { kind: 'terms', items: [
      { term: 'Marginal revenue product (MRP)', def: 'The addition to total revenue from one more unit of labour: $MRP_L = MP_L \\times MR$.' },
      { term: 'Value of the marginal product (VMP)', def: 'The marginal product of labour valued at the output price: $VMP_L = MP_L \\times P$.' },
      { term: 'Product-market price taker', def: 'A firm able to sell any quantity at the going price, so $MR = P$ and MRP coincides with VMP.' },
      { term: 'Monopoly labour demand', def: 'A product-market monopolist\'s demand for labour, its MRP schedule; it lies below VMP, so employment is lower at every wage.' },
      { term: 'The markup\'s shadow', def: 'The vertical gap between VMP and MRP at a given employment: $MP_L \\times (P - MR)$, the markup reappearing as lost labour demand.' },
      { term: 'Horizontal summation', def: 'Building market demand by fixing the price — here the wage — and adding the quantities every buyer demands.' },
      { term: 'Market labour demand', def: 'Total labour demanded at each wage: the horizontal sum of the firms\' VMP or MRP schedules.' },
      { term: 'Market labour supply', def: 'Total labour offered at each wage; upward-sloping because expansion requires bidding away workers with better alternatives.' },
      { term: 'Wage bill', def: 'Total wage payments, $w \\times L$: the rectangle under the equilibrium wage line.' },
      { term: 'Transfer earnings', def: 'The area under the supply curve up to equilibrium employment: the minimum payment that keeps the employed workers in this use.' },
      { term: 'Economic rent (of labour)', def: 'The surplus of the wage over the supply price of inframarginal workers: the area above supply and below the wage.' },
    ] },

    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'A firm is a price taker in its product market. At its fifth worker the marginal product is 8 units and the output price is ₹25. Which statement is correct?', options: ['MRP = ₹200 but VMP = ₹250', 'MRP = ₹250 but VMP = ₹200', 'MRP = ₹175 and VMP = ₹200', 'MRP = ₹200 and VMP = ₹200'], answer: 3, explain: 'A price taker has MR = P = ₹25, so MRP = 8 × 25 = ₹200 and VMP = 8 × 25 = ₹200 — identical. The first two options split the measures, which happens only when MR differs from P; the third mis-multiplies.' },
      { q: 'A product-market monopolist faces P = 100 − 2Q and has a constant MPL = 5, so Q = 5L. At L = 3 its marginal revenue product is:', options: ['₹350', '₹250', '₹200', '₹150'], answer: 2, explain: 'At L = 3, MR = 100 − 4(15) = ₹40, so MRP = 40 × 5 = ₹200. ₹350 is the VMP (70 × 5), the trap of valuing the worker at price; ₹250 is the third worker\'s discrete gain (1,050 − 800); ₹150 is the gap.' },
      { q: 'A monopolist and a price-taking firm share the same production function and the same product demand curve. At any common wage the monopolist employs fewer workers because:', options: ['its MR lies below P, so each worker adds less to revenue than the value of their output', 'its VMP schedule lies below the price taker\'s VMP schedule', 'monopolists must pay higher wages than price takers', 'its marginal product of labour is lower than the price taker\'s'], answer: 0, explain: 'The same technology gives the same MPL and the same VMP schedule, so the second fails. The monopolist\'s schedule is MRP = MP × MR < VMP because MR < P — the first option. The wage is given in a competitive labour market and the production function is shared, so the third and fourth fail.' },
      { q: 'Market labour demand is w = 500 − 10L and market labour supply is w = 100 + 30L. The competitive equilibrium is:', options: ['w = ₹380, L = 12', 'w = ₹400, L = 10', 'w = ₹300, L = 10', 'w = ₹350, L = 15'], answer: 1, explain: 'Equate: 500 − 10L = 100 + 30L gives 40L = 400, so L = 10 and w = ₹400. At L = 12 demand pays ₹380 against supply ₹460, so the first is not an equilibrium; at L = 10 both curves give ₹400, not ₹300; at L = 15, ₹350 against ₹550.' },
      { q: 'Each of 100 identical firms is a product-market price taker with firm-level VMP = 600 − 10L_f. At a wage of ₹400, market labour demand is:', options: ['20 workers', '200 workers', '2,000 workers', '1,000 workers'], answer: 2, explain: 'Each firm hires where VMP equals the wage: 600 − 10L_f = 400 gives L_f = 20; the horizontal sum over 100 firms is 2,000. The first option is one firm alone, the last halves the market, the second suits only ten firms.' },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'A firm sells in a perfectly competitive product market at ₹40 per unit. The marginal products of its first five workers are 8, 6, 5, 3 and 1 units. Find how many workers it employs at a wage of ₹200 per period.', solution: [
          'The firm is a price taker, so $MR = P$ and every worker is worth $VMP = MRP = MP \\times 40$.',
          'So the schedule is ₹320, ₹240, ₹200, ₹120 and ₹40 for workers one to five.',
          'Now apply VMP ≥ ₹200: the first three workers add ₹320, ₹240 and ₹200 — each at least the wage — while the fourth adds only ₹120.',
          'Hence the firm employs 3 workers, the third exactly covering the wage.',
        ], answer: '3 workers; VMP = MRP = ₹320, ₹240, ₹200, ₹120, ₹40.' },
        { q: 'A product-market monopolist faces P = 60 − Q and has constant MPL = 4, so Q = 4L. Derive its VMP and MRP schedules. At a wage of ₹80, how many workers does it employ, and how many would the VMP schedule alone justify?', solution: [
          'Take the substitution first: $Q = 4L$ in the demand curve gives $P = 60 - 4L$.',
          'So, $VMP = (60 - 4L) \\times 4 = 240 - 16L$.',
          'Now write revenue as a function of labour: $R = 4L(60 - 4L) = 240L - 16L^2$, so $MRP = dR/dL = 240 - 32L$.',
          'Check through MR: $MR = 60 - 2Q = 60 - 8L$, and $(60 - 8L) \\times 4 = 240 - 32L$.',
          'At ₹80 the VMP schedule gives $240 - 16L = 80$, so $L = 10$; the MRP schedule gives $240 - 32L = 80$, so $L = 5$.',
          'Hence the monopolist employs 5 workers against 10: with constant MPL and linear demand, MRP falls exactly twice as fast.',
        ], answer: 'VMP = 240 − 16L, MRP = 240 − 32L; at ₹80 it hires 5 workers against 10.' },
        { q: 'In a competitive labour market, demand is w = 400 − 5L and supply is w = 40 + 15L. Find the equilibrium wage and employment, the wage bill, and its split into transfer earnings and economic rent.', solution: [
          'Equate demand and supply: $400 - 5L = 40 + 15L$, so $360 = 20L$ and $L = 18$.',
          'So, $w = 400 - 5(18) = 310$; check the supply side: $40 + 15(18) = 310$.',
          'Now the wage bill: $310 \\times 18 = 5{,}580$.',
          'Take transfer earnings, under the supply curve up to 18: $\\frac{1}{2}(40 + 310)(18) = 3{,}150$.',
          'And economic rent, above supply below the wage: $\\frac{1}{2}(310 - 40)(18) = 2{,}430$.',
          'Check: $3{,}150 + 2{,}430 = 5{,}580$, the wage bill. Hence $w^* = 310$ with $L^* = 18$.',
        ], answer: 'w* = ₹310, L* = 18; wage bill ₹5,580 = transfer earnings ₹3,150 + economic rent ₹2,430.', figures: [
          { caption: 'Demand w = 400 − 5L meets supply w = 40 + 15L at (18, 310); the shaded rectangle is the ₹5,580 wage bill.', svg: '<svg viewBox="0 0 560 360" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demand and supply in the exercise market crossing at 18 workers and wage 310, with the wage bill shaded"><rect x="110" y="117.8" width="360" height="192.2" fill="#e2e8f0" opacity="0.7"/><line x1="110" y1="62" x2="510" y2="124" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round"/><line x1="110" y1="285.2" x2="490" y2="108.5" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/><line x1="110" y1="117.8" x2="470" y2="117.8" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="470" y1="117.8" x2="470" y2="310" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="470" cy="117.8" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><line x1="110" y1="310" x2="546" y2="310" stroke="#1e293b" stroke-width="2"/><polygon points="556,310 544,304 544,316" fill="#1e293b"/><line x1="110" y1="310" x2="110" y2="48" stroke="#1e293b" stroke-width="2"/><polygon points="110,38 104,50 116,50" fill="#1e293b"/><line x1="110" y1="310" x2="110" y2="315" stroke="#1e293b" stroke-width="1.4"/><line x1="210" y1="310" x2="210" y2="315" stroke="#1e293b" stroke-width="1.4"/><line x1="310" y1="310" x2="310" y2="315" stroke="#1e293b" stroke-width="1.4"/><line x1="410" y1="310" x2="410" y2="315" stroke="#1e293b" stroke-width="1.4"/><line x1="510" y1="310" x2="510" y2="315" stroke="#1e293b" stroke-width="1.4"/><text x="110" y="326" font-size="10.5" fill="#1e293b" text-anchor="middle">0</text><text x="210" y="326" font-size="10.5" fill="#1e293b" text-anchor="middle">5</text><text x="310" y="326" font-size="10.5" fill="#1e293b" text-anchor="middle">10</text><text x="410" y="326" font-size="10.5" fill="#1e293b" text-anchor="middle">15</text><text x="510" y="326" font-size="10.5" fill="#1e293b" text-anchor="middle">20</text><line x1="104" y1="310" x2="110" y2="310" stroke="#1e293b" stroke-width="1.4"/><line x1="104" y1="248" x2="110" y2="248" stroke="#1e293b" stroke-width="1.4"/><line x1="104" y1="186" x2="110" y2="186" stroke="#1e293b" stroke-width="1.4"/><line x1="104" y1="124" x2="110" y2="124" stroke="#1e293b" stroke-width="1.4"/><line x1="104" y1="62" x2="110" y2="62" stroke="#1e293b" stroke-width="1.4"/><text x="100" y="314" font-size="10.5" fill="#1e293b" text-anchor="end">0</text><text x="100" y="252" font-size="10.5" fill="#1e293b" text-anchor="end">100</text><text x="100" y="190" font-size="10.5" fill="#1e293b" text-anchor="end">200</text><text x="100" y="128" font-size="10.5" fill="#1e293b" text-anchor="end">300</text><text x="100" y="66" font-size="10.5" fill="#1e293b" text-anchor="end">400</text><text x="330" y="346" font-size="12" fill="#1e293b" text-anchor="middle">labour L (workers)</text><text transform="translate(24,180) rotate(-90)" font-size="12" fill="#1e293b" text-anchor="middle">wage w (₹ per worker)</text><text x="150" y="48" font-size="12" fill="#2563eb">demand w = 400 − 5L</text><text x="310" y="215" font-size="12" fill="#334155">supply w = 40 + 15L</text><text x="118" y="110" font-size="11.5" fill="#1e293b">w* = 310</text><text x="462" y="300" font-size="11.5" fill="#1e293b" text-anchor="end">L* = 18</text><text x="290" y="290" font-size="11.5" fill="#1e293b" text-anchor="middle">wage bill = 5,580</text></svg>' },
        ] },
      ] },
      { level: 'L4', questions: [
        { q: 'A product-market monopolist faces P = 120 − 3Q with constant MPL = 6, so Q = 6L. At L = 2 compute the price, the VMP, marginal revenue and the MRP; verify that the VMP–MRP gap equals MPL × (P − MR).', solution: [
          'Take $L = 2$: output is $Q = 12$ and $P = 120 - 3(12) = 84$.',
          'So, $VMP = 84 \\times 6 = 504$.',
          'Now, $R = 120Q - 3Q^2$, so $MR = 120 - 6Q = 48$ per unit at $Q = 12$.',
          'Then $MRP = 48 \\times 6 = 288$; equivalently $R = 720L - 108L^2$, so $MRP = 720 - 216L = 288$ at $L = 2$.',
          'Check the gap: $504 - 288 = 216$, and $6 \\times (84 - 48) = 216$.',
          'Hence the second worker\'s output is worth ₹504 at the prevailing price but adds only ₹288 to revenue.',
        ], answer: 'P = ₹84, VMP = ₹504, MR = ₹48, MRP = ₹288; the gap ₹216 = MPL × (P − MR).' },
        { q: 'Ten identical price-taking firms each have the VMP schedule w = 500 − 20L_f. Derive the market labour demand curve. With supply w = 100 + 8L, find the equilibrium wage, total employment and each firm\'s employment.', solution: [
          'At wage $w$ each firm hires where its VMP equals the wage, so $L_f = (500 - w)/20$.',
          'Sum horizontally over ten firms: $L = 10(500 - w)/20 = (500 - w)/2$, so market demand is $w = 500 - 2L$.',
          'Now set against supply: $500 - 2L = 100 + 8L$ gives $400 = 10L$, so $L = 40$.',
          'So, $w = 100 + 8(40) = 420$; check demand: $500 - 2(40) = 420$.',
          'Per firm: $(500 - 420)/20 = 4$ workers, and $10 \\times 4 = 40$.',
          'Hence the market clears at ₹420 with 40 workers, four per firm.',
        ], answer: 'Market demand w = 500 − 2L; w* = ₹420, L* = 40, with 4 workers per firm.' },
        { q: 'For the lesson\'s market (demand w = 500 − 10L, supply w = 100 + 30L, L* = 10 at w* = ₹400), compute the total value of the employed labour\'s marginal product, the wage bill, the employers\' surplus, transfer earnings and economic rent, and check the parts add up.', solution: [
          'Take the total value first, the area under labour demand up to 10: $\\frac{1}{2}(500 + 400)(10) = 4{,}500$.',
          'Now the wage bill: $400 \\times 10 = 4{,}000$.',
          'So, the employers\' surplus between demand and the wage is $\\frac{1}{2}(500 - 400)(10) = 500$; check: $4{,}000 + 500 = 4{,}500$.',
          'And transfer earnings, under supply up to 10: $\\frac{1}{2}(100 + 400)(10) = 2{,}500$.',
          'Then economic rent, above supply below the wage: $\\frac{1}{2}(400 - 100)(10) = 1{,}500$.',
          'Check: $2{,}500 + 1{,}500 = 4{,}000$, the wage bill — every part accounted for.',
        ], answer: 'Value ₹4,500 = wage bill ₹4,000 + employers\' surplus ₹500; wage bill ₹4,000 = transfer earnings ₹2,500 + rent ₹1,500.' },
      ] },
    ] },
  ],
}

const lesson3: Lesson = {
  id: 'micro-the-labour-supply-honesty',
  number: '8.3',
  title: 'The Labour-Supply Honesty',
  concepts: [
    'income–leisure choice',
    'price of leisure',
    'substitution effect of a wage rise',
    'income effect of a wage rise',
    'backward-bending labour supply',
    'Slutsky decomposition for labour',
    'labour-force participation',
    'market labour supply',
  ],
  objectives: [
    'Set up the income–leisure budget constraint and compute income readings at a given wage',
    'Explain why a wage rise carries a substitution effect and an income effect that push hours in opposite directions',
    'Locate the backward bend in a stated hours–wage table and say which effect dominates over each wage range',
    'Split a wage change into its compensated and uncompensated parts',
    'Describe the participation, migration and self-employment margins of Indian labour supply qualitatively',
  ],
  prerequisites: ['micro-derived-demand'],
  blocks: [
    { kind: 'para', text: 'Lessons 8.1 and 8.2 built the demand side of the labour market: the firm hires until $w = \\text{VMP}$, and market demand $w = 500 - 10L$ met a supply curve $w = 100 + 30L$ at $L = 10$, $w = 400$. But notice how the supply curve arrived: handed to us, an innocent upward-sloping line. This lesson opens the box it came in.' },
    { kind: 'para', text: 'Labour supply is not handed down. It is chosen, hour by hour, by the same agent we met as the consumer of Chapter 3 — only now the agent sells time instead of buying goods. Set out honestly, the choice yields the central discovery of the lesson: nothing in the theory guarantees that a higher wage brings forth more hours.' },
    { kind: 'callout', tone: 'insight', title: 'Why the Title Says Honesty', text: 'A supply curve is an assumption until it is derived. Derived from the worker\'s own choice, it is honest enough to admit it can slope the wrong way at high wages. The upward-sloping line of Lesson 8.2 is a special case, not a law.' },
    { kind: 'heading', text: 'The Worker\'s Choice: Leisure Is a Good' },
    { kind: 'para', text: 'Begin with the mirror of the consumer\'s problem. The consumer owned a money budget; the worker owns a stock of time. Take the waking day as 16 hours, an assumed endowment. Every hour goes either to work, paid $w$ per hour, or to leisure — everything else, from rest and meals to family and festivals. With hours worked $H$ and leisure $\\ell$, $H + \\ell = 16$: no more can be sold, no more enjoyed.' },
    { kind: 'para', text: 'Income, the second good, is manufactured at home out of time: sell an hour, earn $w$. The choice runs between leisure $\\ell$ and income $I$, linked by the income–leisure budget line.' },
    { kind: 'callout', tone: 'definition', title: 'The Income–Leisure Choice', text: 'A worker\'s waking time is said to be allocated between work and leisure when every hour is assigned to exactly one of the two. The income–leisure choice problem is to pick $\\ell$ — and with it $H = 16 - \\ell$ — to make utility as large as the budget line permits. Thus, $I = w \\times (16 - \\ell)$.' },
    { kind: 'para', text: 'For example, take a day of 16 waking hours at a wage of ₹40 per hour:' },
    { kind: 'list', items: ['All work, no leisure: 16 hours sold, $40 \\times 16 = 640$ rupees.', 'Ten hours of leisure: 6 hours sold, $40 \\times 6 = 240$ rupees.', 'All leisure: nothing sold, nothing earned.'], ordered: true, marker: 'roman' },
    { kind: 'equation', latex: 'I = w \\times (16 - \\ell)', note: 'w is the hourly wage, I the day\'s earned income, and 16 the waking-hours endowment; the bracket is hours worked.' },
    { kind: 'derivation', title: 'The Budget Line at a Wage of Fifty', statement: 'From the time endowment and the wage, build the income–leisure budget line and find its endpoints and slope at a wage of 50.', steps: [{ label: 'Fix the endowment', formula: 'T = 16 = H + \\ell', explanation: 'The day splits into work and leisure — no third use of an hour exists.' }, { label: 'Write earned income', formula: 'I = w \\times H', explanation: 'Each hour worked earns the wage; income is earned, not given.' }, { label: 'Substitute work out', formula: 'I = w \\times (16 - \\ell)', explanation: 'State the constraint in the two goods the worker chooses between.' }, { label: 'Compute the endpoints', formula: 'I = 50 \\times (16 - \\ell)', explanation: 'At zero leisure: 16 × 50 = 800 rupees; at all leisure: 0. The line joins the two.' }, { label: 'Read the slope', formula: '\\text{slope} = -50', explanation: 'One more hour of leisure costs 50 rupees of income.' }], result: 'At $w = 50$ the line runs from $(0, 800)$ at no leisure to $(16, 0)$ at all leisure, with slope $-50$.' },
    { kind: 'formula', name: 'The income–leisure budget line', latex: 'I = w \\times (16 - \\ell)', note: 'The wage is the price of leisure; the largest income, 16w, is earned at zero leisure.' },
    { kind: 'example', title: 'At a wage of 50, what income does each leisure choice allow?', steps: ['Take 16 waking hours and $w = 50$: income is $50 \\times (16 - \\ell)$.', 'At zero leisure: $50 \\times (16 - 0) = 800$ rupees.', 'At eight hours of leisure: $50 \\times (16 - 8) = 400$ rupees.', 'At sixteen hours: $50 \\times (16 - 16) = 0$ rupees.', 'Hence the line joins $(0, 800)$ to $(16, 0)$ through $(8, 400)$, as drawn below.'], answer: 'At w = 50: leisure 0 → ₹800; leisure 8 → ₹400; leisure 16 → ₹0.' },
    { kind: 'figure', caption: 'The income–leisure budget line at a wage of 50: from ₹800 at zero leisure (A) to ₹0 at sixteen hours of leisure (C), through ₹400 at eight hours (B). The slope is −50 — each extra hour of leisure costs ₹50: the wage is the price of leisure.', svg: '<svg viewBox="0 0 660 420" width="100%" style="height:auto" role="img" aria-label="Income-leisure budget line at wage 50: a straight line from 800 rupees at zero leisure to zero rupees at sixteen hours of leisure, with points A, B and C marked and dashed guides to both axes."><rect x="0" y="0" width="660" height="420" fill="#ffffff"/><g stroke="#1e293b" stroke-width="1.8"><line x1="90" y1="360" x2="632" y2="360"/><line x1="90" y1="360" x2="90" y2="42"/></g><polygon points="644,360 630,355.5 630,364.5" fill="#1e293b"/><polygon points="90,30 85.5,42 94.5,42" fill="#1e293b"/><g stroke="#1e293b" stroke-width="1.4"><line x1="90" y1="360" x2="90" y2="366"/><line x1="222.5" y1="360" x2="222.5" y2="366"/><line x1="355" y1="360" x2="355" y2="366"/><line x1="487.5" y1="360" x2="487.5" y2="366"/><line x1="620" y1="360" x2="620" y2="366"/><line x1="90" y1="360" x2="96" y2="360"/><line x1="90" y1="282.5" x2="96" y2="282.5"/><line x1="90" y1="205" x2="96" y2="205"/><line x1="90" y1="127.5" x2="96" y2="127.5"/><line x1="90" y1="50" x2="96" y2="50"/></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="90" y="380">0</text><text x="222.5" y="380">4</text><text x="355" y="380">8</text><text x="487.5" y="380">12</text><text x="620" y="380">16</text></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="82" y="364">0</text><text x="82" y="286.5">200</text><text x="82" y="209">400</text><text x="82" y="131.5">600</text><text x="82" y="54">800</text></g><text x="102" y="26" font-size="12" fill="#1e293b">Income (₹ per day)</text><text x="355" y="402" font-size="12" fill="#1e293b" text-anchor="middle">Leisure (hours per day)</text><line x1="355" y1="205" x2="355" y2="360" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="355" y1="205" x2="90" y2="205" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><line x1="90" y1="50" x2="620" y2="360" stroke="#2563eb" stroke-width="2.8"/><text x="150" y="70" font-size="11.5" font-style="italic" fill="#334155">slope = −50: each extra hour of leisure costs ₹50</text><circle cx="90" cy="50" r="5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.4"/><circle cx="355" cy="205" r="5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.4"/><circle cx="620" cy="360" r="5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.4"/><text x="112" y="48" font-size="11" fill="#1e293b">A · 0 h leisure · ₹800</text><text x="367" y="199" font-size="11" fill="#1e293b">B · 8 h leisure · ₹400</text><text x="600" y="396" font-size="11" fill="#1e293b" text-anchor="end">C · 16 h leisure · ₹0</text></svg>' },
    { kind: 'para', text: 'Two features of the line carry everything that follows. The leisure intercept is fixed: no wage stretches the day past 16 hours. And a wage rise pivots the line about that endpoint — the income intercept climbs from $16 \\times 50 = 800$ to $16 \\times 60 = 960$ as the wage rises from 50 to 60. A wage rise is a rotation, not a shift: steeper means leisure dearer at the margin.' },
    { kind: 'para', text: 'Which point on the line the worker occupies is a matter of tastes — indifference curves over income and leisure, as in Chapter 3. The tangency story is not needed here: this lesson is about the direction of response. When the line pivots, the chosen point slides, and the next section\'s two arrows pull it in opposite directions.' },
    { kind: 'terms', items: [{ term: 'Leisure', def: 'Time spent outside paid work — rest, meals, family, idleness — consumed with the hours not sold.' }, { term: 'Time endowment', def: 'The fixed total of waking hours to split between work and leisure; 16 a day here.' }, { term: 'Income–leisure choice', def: 'The worker\'s problem of choosing leisure hours — hence work hours — to make utility as large as $I = w \\times (16 - \\ell)$ allows.' }, { term: 'Price of leisure', def: 'The wage forgone per hour of leisure: one more hour of not working costs $w$ rupees.' }, { term: 'Income–leisure budget line', def: 'The reachable leisure–income pairs: slope $-w$, income intercept $16w$, leisure intercept fixed at 16 hours.' }] },
    { kind: 'heading', text: 'Two Arrows in Opposition: Substitution and Income' },
    { kind: 'para', text: 'Raise the wage and two things happen at once — the doubling is the heart of the lesson. A higher wage is a relative-price change, because each hour of not working now costs more; and it is a purchasing-power rise, because the same hours bring home more income. Price logic and income logic point in different directions on hours worked.' },
    { kind: 'para', text: 'The **substitution effect** runs through relative price. When leisure becomes dearer, the worker buys less of it, exactly as a shopper abandons a good whose price has jumped. Less leisure means more hours worked: this arrow points unambiguously toward more work.' },
    { kind: 'para', text: 'The **income effect** runs through purchasing power. A higher wage makes the worker richer at any hours, since the whole line has pivoted outward. Leisure is a normal good for most people over most ranges: richer buys more of it, and more leisure means fewer hours. This arrow points toward less work — and it is just as legitimate, since income is what hours are for.' },
    { kind: 'list', items: ['Substitution arrow: leisure dearer at the margin, the worker substitutes toward work — hours rise.', 'Income arrow: the worker richer at any hours, leisure normal, more of it bought — hours fall.', 'Both act on every wage change; theory alone does not say which wins.'], ordered: true, marker: 'roman' },
    { kind: 'para', text: 'This is why labour supply differs from the ordinary demand curve of Chapter 3. There, a price change moved both effects in the same direction for a normal good: cheaper plus richer said buy more. Here the price change and the income change are fused into one event, so the effects oppose each other and the sign of the total response is an empirical matter, not a theorem.' },
    { kind: 'callout', tone: 'warn', title: 'The Common Error', text: 'Never claim a higher wage always increases the hours offered. Theory guarantees only that the compensated response raises hours; the observed response can rise, hold, or fall. An always-upward supply curve is asserted, not derived.' },
    { kind: 'heading', text: 'The Backward Bend, Worked Honestly' },
    { kind: 'para', text: 'Now let the arrows compete on numbers. The table is a stated preference table — taken as given for the illustration, tastes folded into each row — and every row is consistent: work plus leisure always exhausts the 16 hours.' },
    { kind: 'table', caption: 'One worker\'s offered hours at five wages (assumed for illustration)', head: ['Wage (₹ per hour)', 'Hours worked', 'Hours of leisure', 'Response'], rows: [['25', '9', '7', '—'], ['50', '10', '6', '+1: substitution dominates'], ['75', '10', '6', '0: the effects cancel'], ['100', '9', '7', '−1: income effect dominates'], ['150', '8', '8', '−1: income effect dominates']] },
    { kind: 'para', text: 'Read the last column as the running score. From ₹25 to ₹50 the offer rises an hour: substitution outweighs income, plausible at a low income where extra rupees are urgent. From ₹50 to ₹75 it does not move: the effects exactly offset. From ₹75 on, income wins twice running — hours fall to 9, then 8, as the wage climbs to ₹150. The implied supply curve rises, flattens, and bends back; the figure below draws it from the table.' },
    { kind: 'example', title: 'Where does the income effect start to win?', steps: ['Take the table as given: hours run 9, 10, 10, 9, 8 as the wage runs 25, 50, 75, 100, 150.', 'From 25 to 50: $10 - 9 = +1$ hour — substitution dominates.', 'From 50 to 75: $10 - 10 = 0$ — the effects cancel.', 'From 75 to 150: $8 - 10 = -2$ hours — income dominates, twice.', 'Hence hours peak at 10 over wages 50–75: that flat top is the bend.'], answer: 'The bend sits at w = 50–75, where hours peak at 10; beyond it each rise lowers the offer.' },
    { kind: 'figure', caption: 'The supply curve of the worked table: hours rise from 9 at w = 25 to a peak of 10 over w = 50–75 — the dashed ellipse marks the bend — then fall to 8 at w = 150. The arrows split the rise from 100 to 150: substitution would add hours, income pulls back more, and the total (dashed) lands on 8.', svg: '<svg viewBox="0 0 660 430" width="100%" style="height:auto" role="img" aria-label="Backward-bending labour supply curve: hours worked peak at 10 over wages 50 to 75 and then fall as the wage rises further; arrows mark the substitution and income effects of the wage rise from 100 to 150."><rect x="0" y="0" width="660" height="430" fill="#ffffff"/><g stroke="#1e293b" stroke-width="1.8"><line x1="90" y1="360" x2="632" y2="360"/><line x1="90" y1="360" x2="90" y2="42"/></g><polygon points="644,360 630,355.5 630,364.5" fill="#1e293b"/><polygon points="90,30 85.5,42 94.5,42" fill="#1e293b"/><g stroke="#1e293b" stroke-width="1.4"><line x1="90" y1="360" x2="90" y2="366"/><line x1="170" y1="360" x2="170" y2="366"/><line x1="250" y1="360" x2="250" y2="366"/><line x1="330" y1="360" x2="330" y2="366"/><line x1="410" y1="360" x2="410" y2="366"/><line x1="490" y1="360" x2="490" y2="366"/><line x1="570" y1="360" x2="570" y2="366"/><line x1="90" y1="360" x2="96" y2="360"/><line x1="90" y1="311.6" x2="96" y2="311.6"/><line x1="90" y1="263.1" x2="96" y2="263.1"/><line x1="90" y1="214.7" x2="96" y2="214.7"/><line x1="90" y1="166.3" x2="96" y2="166.3"/><line x1="90" y1="117.8" x2="96" y2="117.8"/><line x1="90" y1="69.4" x2="96" y2="69.4"/></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="90" y="380">0</text><text x="170" y="380">2</text><text x="250" y="380">4</text><text x="330" y="380">6</text><text x="410" y="380">8</text><text x="490" y="380">10</text><text x="570" y="380">12</text></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="82" y="364">0</text><text x="82" y="315.6">25</text><text x="82" y="267.1">50</text><text x="82" y="218.7">75</text><text x="82" y="170.3">100</text><text x="82" y="121.8">125</text><text x="82" y="73.4">150</text></g><text x="102" y="26" font-size="12" fill="#1e293b">Wage (₹ per hour)</text><text x="330" y="404" font-size="12" fill="#1e293b" text-anchor="middle">Hours worked (per day)</text><ellipse cx="490" cy="239" rx="22" ry="52" fill="none" stroke="#d97706" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="512" y1="239" x2="524" y2="241" stroke="#d97706" stroke-width="1.4"/><text x="528" y="244" font-size="11" fill="#d97706">the bend</text><polyline points="450,311.6 490,263.1 490,214.7 450,166.3 410,69.4" fill="none" stroke="#334155" stroke-width="2.8" stroke-linejoin="round"/><line x1="447.3" y1="159.8" x2="412.7" y2="75.9" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/><text x="402" y="130" font-size="11" fill="#64748b" text-anchor="end">total: 9 h → 8 h</text><line x1="453.1" y1="160" x2="474" y2="118" stroke="#2563eb" stroke-width="2.2"/><polygon points="474,118 465.1,125.8 473.1,129.8" fill="#2563eb"/><text x="482" y="106" font-size="11" fill="#2563eb">substitution: work more</text><line x1="474" y1="118" x2="425.6" y2="81.3" stroke="#dc2626" stroke-width="2.2"/><polygon points="416.8,74.6 422.9,84.9 428.3,77.7" fill="#dc2626"/><text x="482" y="84" font-size="11" fill="#dc2626">income: work less</text><line x1="477" y1="87" x2="439" y2="88" stroke="#dc2626" stroke-width="1.2"/><circle cx="450" cy="311.6" r="4.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.2"/><circle cx="490" cy="263.1" r="4.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.2"/><circle cx="490" cy="214.7" r="4.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.2"/><circle cx="450" cy="166.3" r="4.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.2"/><circle cx="410" cy="69.4" r="4.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.2"/><text x="500" y="316" font-size="11" fill="#1e293b">w = 25 → 9 h</text><text x="520" y="267" font-size="11" fill="#1e293b">w = 50 → 10 h</text><text x="520" y="219" font-size="11" fill="#1e293b">w = 75 → 10 h</text><text x="442" y="171" font-size="11" fill="#1e293b" text-anchor="end">w = 100 → 9 h</text><text x="402" y="66" font-size="11" fill="#1e293b" text-anchor="end">w = 150 → 8 h</text></svg>' },
    { kind: 'para', text: 'Notice what this does to Lesson 8.2, where $w = 100 + 30L$ sloped up everywhere. The worker of the table violates it: at every wage above ₹75, a rise reduces the labour on offer. The honest statement is that hours rise with the wage where substitution dominates and fall where income dominates — which stretch a worker occupies is a fact about that worker, not a deduction.' },
    { kind: 'callout', tone: 'definition', title: 'The Backward-Bending Supply Curve', text: 'An individual labour supply curve is said to bend backward if, beyond some wage, a further rise in the wage reduces the hours offered. Thus, hours rise with $w$ up to the bend, and fall with $w$ beyond it.' },
    { kind: 'para', text: 'For example, in the worked table above:' },
    { kind: 'list', items: ['Below the bend, ₹25 to ₹50: hours rise — substitution dominates.', 'At the bend, ₹50 to ₹75: hours hold at the peak — the effects cancel.', 'Beyond the bend, ₹75 to ₹150: hours fall — income dominates.'], ordered: true, marker: 'roman' },
    { kind: 'formula', name: 'The sign of the labour-supply response', latex: '\\frac{\\Delta H}{\\Delta w} > 0 \\text{ (substitution dominates)} \\qquad \\frac{\\Delta H}{\\Delta w} < 0 \\text{ (income dominates)}', note: 'Hours rise with the wage below the bend and fall above it; the sign is empirical for each worker.' },
    { kind: 'terms', items: [{ term: 'Substitution effect of a wage rise', def: 'The change in hours from leisure becoming dearer, purchasing power held constant; it always raises hours.' }, { term: 'Income effect of a wage rise', def: 'The change in hours from the worker being richer at any hours; with leisure normal, it lowers hours.' }, { term: 'Backward-bending labour supply curve', def: 'A supply curve along which, beyond some wage, higher wages bring forth fewer hours offered.' }] },
    { kind: 'heading', text: 'The Slutsky Link Back to Chapter 3' },
    { kind: 'para', text: 'Chapter 3 gave this situation a name and a machine: the Slutsky decomposition, which split a price change into a substitution part and an income part. Re-pointed at the worker, the price that moves is the wage — the price of leisure. Hold purchasing power constant and raise the wage: leisure is dearer, the worker substitutes toward work, and the compensated effect on hours is always positive — the guaranteed arrow. Release the compensation: the worker is also richer, and with leisure normal the income effect pulls hours down. The observed, uncompensated response is the sum, and the machine refuses to say which part wins. Chapter 3\'s consumer and Chapter 8\'s worker run the same arithmetic; only the good whose price changed is renamed, from groceries to time.' },
    { kind: 'derivation', title: 'The Slutsky Split for Hours Worked', statement: 'Split the change in hours after a wage rise into substitution and income parts; the total stays unsigned.', steps: [{ label: 'State the total change', formula: '\\Delta H = H_{\\text{new}} - H_{\\text{old}}', explanation: 'The observed move in hours, nothing held fixed.' }, { label: 'Insert the compensated choice', formula: 'H_{\\text{new}} - H_{\\text{comp}} + H_{\\text{comp}} - H_{\\text{old}}', explanation: 'Add and subtract the hours chosen at the new wage with purchasing power restored.' }, { label: 'Name the two parts', formula: '\\Delta H = \\Delta H^{\\text{sub}} + \\Delta H^{\\text{inc}}', explanation: 'The first bracket is relative-price logic; the second is the pull of being richer.' }, { label: 'Sign the substitution part', formula: '\\Delta H^{\\text{sub}} > 0', explanation: 'With purchasing power held, dearer leisure means less leisure: hours rise.' }, { label: 'Sign the income part', formula: '\\Delta H^{\\text{inc}} < 0', explanation: 'Richer buys more leisure when leisure is normal: hours fall.' }, { label: 'Total the signs', formula: '\\Delta H = (+) + (-)', explanation: 'A positive plus a negative is unsigned by theory: more work, no change, or the bend.' }], result: 'A wage rise changes hours by $\\Delta H = \\Delta H^{\\text{sub}} + \\Delta H^{\\text{inc}}$, with $\\Delta H^{\\text{sub}} > 0$ and, for normal leisure, $\\Delta H^{\\text{inc}} < 0$: the sign of the total is empirical.' },
    { kind: 'formula', name: 'The Slutsky equation for labour supply', latex: '\\Delta H = \\Delta H^{\\text{sub}} + \\Delta H^{\\text{inc}}, \\qquad \\Delta H^{\\text{sub}} > 0', note: 'Compensated wage changes always raise hours; the uncompensated total depends on whether income outweighs substitution.' },
    { kind: 'callout', tone: 'historical', title: 'Where the Split Comes From', text: 'The decomposition is named for the Russian statistician Eugen Slutsky, who split a price change into substitution and income parts in a 1915 paper; Hicks and Allen re-derived it in 1934. This lesson re-points that toolkit at the wage, the price of time.' },
    { kind: 'para', text: 'The split tells you what to ask of any numbers. A compensated experiment — wage up, income adjusted to hold purchasing power — must show hours rising; numbers that show otherwise are not measuring a substitution effect. A plain uncompensated rise can show anything, and its distance from the compensated outcome measures the income effect. The exercises drill this reading.' },
    { kind: 'callout', tone: 'exam', title: 'The Exam-Style Register', text: 'Exam-style items here typically give an hours-by-wage table and ask where income dominates; ask what a compensated rise does to hours (always raises them); or ask which curve can bend backward (an individual supply of hours, not the demand for labour). State the two arrows separately before totalling.' },
    { kind: 'heading', text: 'From One Worker to the Market: The Indian Register' },
    { kind: 'para', text: 'The market supply curve is assembled the way the demand curves of 8.1 and 8.2 were: horizontally. Fix a wage, read each worker\'s offered hours off that worker\'s own curve — bending or not — and add; repeat across wages. Two margins deserve names, because in the Indian register they do most of the work.' },
    { kind: 'para', text: 'The first is the **participation decision**. Every worker has a reservation wage — the lowest pay at which entering work is worth it. Below it, zero hours are supplied and the worker is out of the labour force; above it, the worker participates and supplies hours along the curve above. So wage movements act on the intensive margin (hours per participant) and the extensive margin (in or out, all or nothing). At low wages the extensive margin carries the biggest response: a modest rise can flip whole groups from out to in, adding a full working day at once, so entrants push the market curve upward even where participants drift over their bends.' },
    { kind: 'example', title: 'Assemble the market supply of three workers', steps: ['Take worker A as the worked-table worker: hours 9, 10, 10, 9, 8 at wages 25, 50, 75, 100, 150.', 'Take worker B as out until 50, then offering 6, 6, 5, 5 at wages 50, 75, 100, 150.', 'Take worker C as out until 100, then offering 7 and 7 at wages 100 and 150.', 'Now, add at each wage: at 25, $9 + 0 + 0 = 9$ hours; at 50 and 75, $10 + 6 + 0 = 16$ at both.', 'At 100: $9 + 5 + 7 = 21$; at 150: $8 + 5 + 7 = 20$.', 'Hence the market curve is 9, 16, 16, 21, 20: entry lifts it at 50 and again at 100, and the top still bends back as A and B cut hours.'], answer: 'Market hours: 9, 16, 16, 21, 20 at w = 25, 50, 75, 100, 150.' },
    { kind: 'para', text: 'The Indian register makes the margins concrete — described here without inventing a single statistic. Migration is the extensive margin in motion: workers move toward wage gaps, harvest hands crossing districts for the cutting season, construction and service workers moving to cities and remitting earnings home. A wage gap across regions is read by the same logic: enter where the going wage clears your reservation wage, stay out where it does not.' },
    { kind: 'para', text: 'The self-employed — shopkeeper, farmer, artisan, hawker — are a large and distinctive part of Indian employment, and no wage is posted for them at all. The day divides between the shop or field and the household, and the price of an hour is an implicit average earning. The two arrows still apply: a better-earning day makes an hour away from the stall dearer to give up, and makes the household richer — longer or shorter hours is the same contest. Participation, most visibly for women, is where much of the Indian action is: whether a second earner enters paid work responds to wages, household income, care duties and norms together. Naming the forces is this lesson\'s job; measuring them is empirical work.' },
    { kind: 'callout', tone: 'insight', title: 'The Doorway to Lesson 8.4', text: 'Everything so far — demand in 8.1 and 8.2, supply here — assumed the buyer side is a crowd of wage-taking firms. The next lesson names the buyer\'s side\'s imperfection: monopsony, a single buyer of labour facing this supply curve, and shows why the wage lands below the competitive one.' },
    { kind: 'terms', items: [{ term: 'Compensated wage change', def: 'A wage change with income adjusted to hold purchasing power constant, isolating substitution; a compensated rise always increases hours.' }, { term: 'Slutsky decomposition for labour', def: 'The split of a wage change\'s effect on hours into a substitution part (always raising hours) and an income part (lowering them when leisure is normal).' }, { term: 'Reservation wage', def: 'The lowest wage at which a person enters paid work; below it, zero hours are supplied.' }, { term: 'Labour-force participation', def: 'The in-or-out decision to offer any hours at all — the extensive margin.' }, { term: 'Market labour supply', def: 'The sum over participants of hours offered at each wage; entrants push it upward even where individuals bend back.' }] },
    { kind: 'quiz', title: 'Check Your Understanding', items: [{ q: 'A worker has 16 waking hours and a wage of ₹50. With 10 hours of leisure, the day\'s earned income is:', options: ['₹300', '₹500', '₹600', '₹800'], answer: 0, explain: 'Income is 50 × (16 − 10) = ₹300 — six hours of work. ₹500 treats the ten hours of leisure as work; ₹600 is twelve hours worked; ₹800 is the zero-leisure income.' }, { q: 'The wage is called the price of leisure because:', options: ['each hour of leisure needs a money payment of w rupees', 'each hour of leisure is an hour not worked, costing w rupees of forgone earnings', 'leisure is a luxury only high incomes can afford', 'the wage measures enjoyment of free time'], answer: 1, explain: 'Not working for an hour is an hour of pay forgone — an opportunity cost, not a money payment. The third confuses normality with price; the fourth has no meaning in the model.' }, { q: 'The substitution effect of a wage rise, on hours worked:', options: ['raises hours, because leisure is relatively dearer', 'lowers hours, because the worker is richer', 'is zero, because the day is fixed at 16 hours', 'may go either way, depending on income'], answer: 0, explain: 'Substitution is relative-price logic: dearer leisure is replaced, so hours rise. The second option is the income effect; a fixed day caps hours but does not stop substitution at the margin; the last describes the uncompensated total.' }, { q: 'In the worked table (hours 9, 10, 10, 9, 8 at ₹25–₹150), the income effect dominates over:', options: ['₹25 to ₹50', '₹50 to ₹75', '₹75 to ₹150', 'every range'], answer: 2, explain: 'From ₹75 to ₹150 hours fall from 10 to 8, so income outweighs substitution. From ₹25 to ₹50 hours rise — substitution dominates; from ₹50 to ₹75 they cancel; the ranges are not alike.' }, { q: 'For a compensated wage rise (purchasing power held constant), hours worked:', options: ['always rise — only substitution is at work', 'always fall — leisure is normal', 'stay put — the compensation cancels the rise', 'rise only for low-income workers'], answer: 0, explain: 'Compensation strips the income effect, leaving substitution, which unambiguously raises hours. The second mistakes the income channel for the whole; the third confuses holding purchasing power with cancelling the price change; the fourth describes the uncompensated total.' }] },
    { kind: 'exercises', title: 'Exercises', sets: [{ level: 'L2', questions: [{ q: 'A worker has 16 waking hours at a wage of ₹40. Find income at 0, 8 and 16 hours of leisure, state the slope, and give the same readings at ₹60.', solution: ['Take the constraint: income $= 40 \\times (16 - \\ell)$.', 'At zero leisure: $40 \\times 16 = 640$ rupees.', 'At eight hours of leisure: $40 \\times 8 = 320$ rupees.', 'At sixteen hours: $0$ rupees.', 'So, the slope is $-40$ and the income intercept 640.', 'Now, at ₹60 the readings become $960$, $480$ and $0$.', 'Hence the rise pivots the line about the all-leisure endpoint, steepening the slope to $-60$.'], answer: 'At ₹40: ₹640, ₹320, ₹0 at leisure 0, 8, 16; at ₹60: ₹960, ₹480, ₹0; the slope steepens from −40 to −60.' }, { q: 'A second worker offers 7, 8, 8, 7, 6 hours at wages ₹20, ₹40, ₹60, ₹80, ₹120, taken as given. Check each row, locate the bend, and say which effect dominates over each stretch.', solution: ['Take each row: leisure is $16 - H$, giving 9, 8, 8, 9, 10 — every row sums to 16, so the table is consistent.', 'From ₹20 to ₹40: $8 - 7 = +1$ — substitution dominates.', 'From ₹40 to ₹60: $8 - 8 = 0$ — the effects cancel.', 'From ₹60 to ₹120: $6 - 8 = -2$ — income dominates.', 'Hence hours peak at 8 over ₹40–60: that flat top is the bend.'], answer: 'The bend is at ₹40–60, hours peaking at 8; substitution below, cancellation across, income above.', figures: [{ caption: 'The second worker\'s supply: hours peak at 8 over wages 40–60; beyond the bend, income dominates and hours fall to 6.', svg: '<svg viewBox="0 0 380 306" width="100%" style="height:auto" role="img" aria-label="Second worker supply curve: hours rise from 7 to 8, hold at the bend over wages 40 to 60, then fall to 6 as the wage rises to 120."><rect x="0" y="0" width="380" height="306" fill="#ffffff"/><g stroke="#1e293b" stroke-width="1.6"><line x1="55" y1="255" x2="368" y2="255"/><line x1="55" y1="255" x2="55" y2="30"/></g><g stroke="#1e293b" stroke-width="1.3"><line x1="55" y1="255" x2="55" y2="261"/><line x1="115" y1="255" x2="115" y2="261"/><line x1="175" y1="255" x2="175" y2="261"/><line x1="235" y1="255" x2="235" y2="261"/><line x1="295" y1="255" x2="295" y2="261"/><line x1="355" y1="255" x2="355" y2="261"/><line x1="55" y1="255" x2="61" y2="255"/><line x1="55" y1="193" x2="61" y2="193"/><line x1="55" y1="131" x2="61" y2="131"/><line x1="55" y1="69" x2="61" y2="69"/></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="55" y="273">0</text><text x="115" y="273">2</text><text x="175" y="273">4</text><text x="235" y="273">6</text><text x="295" y="273">8</text><text x="355" y="273">10</text></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="49" y="258.5">0</text><text x="49" y="196.5">40</text><text x="49" y="134.5">80</text><text x="49" y="72.5">120</text></g><text x="66" y="20" font-size="10.5" fill="#1e293b">Wage (₹ per hour)</text><text x="212" y="290" font-size="10.5" fill="#1e293b" text-anchor="middle">Hours worked (per day)</text><polyline points="265,224 295,193 295,162 265,131 235,69" fill="none" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="295" cy="177.5" rx="15" ry="36" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="5 4"/><text x="274" y="181" font-size="10.5" fill="#d97706" text-anchor="end">the bend</text><text x="315" y="178" font-size="10.5" fill="#334155">peak: 8 h</text><circle cx="265" cy="224" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="295" cy="193" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="295" cy="162" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="265" cy="131" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="235" cy="69" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="273" y="229" font-size="10.5" fill="#1e293b">7 h at ₹20</text><text x="246" y="62" font-size="10.5" fill="#1e293b">6 h at ₹120</text></svg>' }] }, { q: 'At ₹50 a worker supplies 7 hours. A compensated rise to ₹75 would move her to 8 hours; the actual uncompensated rise moves her to 6. Split the total change.', solution: ['Take the total: $6 - 7 = -1$ hour, the uncompensated move.', 'Take the compensated move: $8 - 7 = +1$ — the substitution effect.', 'Split off income as uncompensated minus compensated: $6 - 8 = -2$ hours.', 'Check the parts reassemble: $+1 + (-2) = -1$, the total.', 'So, income (−2 hours) outweighs substitution (+1): the worker is past her bend.'], answer: 'Substitution +1 hour; income −2; total −1 — income dominates.', figures: [{ caption: 'The split on a line of hours: substitution moves the worker from 7 to 8; income then pulls back two hours to the actual 6.', svg: '<svg viewBox="0 0 400 176" width="100%" style="height:auto" role="img" aria-label="Decomposition on a line of hours: substitution raises hours from 7 to 8; the income effect then pulls back two hours to the actual 6."><rect x="0" y="0" width="400" height="176" fill="#ffffff"/><line x1="50" y1="105" x2="350" y2="105" stroke="#1e293b" stroke-width="1.6"/><text x="356" y="109" font-size="10.5" fill="#1e293b">hours</text><g stroke="#1e293b" stroke-width="1.3"><line x1="98" y1="101" x2="98" y2="109"/><line x1="146" y1="101" x2="146" y2="109"/><line x1="194" y1="101" x2="194" y2="109"/><line x1="242" y1="101" x2="242" y2="109"/><line x1="290" y1="101" x2="290" y2="109"/><line x1="338" y1="101" x2="338" y2="109"/></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="98" y="125">5</text><text x="146" y="125">6</text><text x="194" y="125">7</text><text x="242" y="125">8</text><text x="290" y="125">9</text><text x="338" y="125">10</text></g><line x1="199" y1="85" x2="237" y2="85" stroke="#2563eb" stroke-width="2"/><polygon points="244,85 233,81 233,89" fill="#2563eb"/><text x="218" y="74" font-size="10.5" fill="#2563eb" text-anchor="middle">substitution: +1 h</text><line x1="238" y1="62" x2="151" y2="62" stroke="#dc2626" stroke-width="2"/><polygon points="144,62 155,58 155,66" fill="#dc2626"/><text x="194" y="50" font-size="10.5" fill="#dc2626" text-anchor="middle">income: −2 h</text><circle cx="194" cy="105" r="4.5" fill="#1e293b"/><circle cx="242" cy="105" r="4.5" fill="#ffffff" stroke="#2563eb" stroke-width="2"/><circle cx="146" cy="105" r="4.5" fill="#7c3aed"/><text x="194" y="143" font-size="10.5" fill="#1e293b" text-anchor="middle">start: 7 h</text><text x="242" y="157" font-size="10.5" fill="#1e293b" text-anchor="middle">compensated: 8 h</text><text x="146" y="157" font-size="10.5" fill="#1e293b" text-anchor="middle">actual: 6 h</text></svg>' }] }] }, { level: 'L4', questions: [{ q: 'Workers A, B and C face wages ₹25, ₹50, ₹75, ₹100, ₹150. A offers 9, 10, 10, 9, 8 hours; B is out until ₹75, then offers 4, 4, 3; C is out until ₹150, then offers 6. Assemble the market supply.', solution: ['Take each wage in turn and add.', 'At ₹25: $9 + 0 + 0 = 9$; at ₹50: $10 + 0 + 0 = 10$ — only A participates.', 'At ₹75: $10 + 4 + 0 = 14$ — B enters on the extensive margin, adding 4 hours at once.', 'At ₹100: $9 + 4 + 0 = 13$ — A slips past the bend and cuts an hour.', 'At ₹150: $8 + 3 + 6 = 17$ — C enters (+6) even as A and B each cut an hour.', 'Hence the market curve is 9, 10, 14, 13, 17: entry lifts it, A\'s bend dents it at ₹100, C\'s entry lifts the top.'], answer: 'Market hours 9, 10, 14, 13, 17 at ₹25–₹150; the extensive margin acts at ₹75 and ₹150, the intensive bend at ₹100.', figures: [{ caption: 'The assembled market supply: entry by B at ₹75 and C at ₹150 lifts the curve; A\'s bend dents it at ₹100.', svg: '<svg viewBox="0 0 400 312" width="100%" style="height:auto" role="img" aria-label="Market labour supply from three workers: the curve rises with entry at wage 75 and again at 150, with a dent where worker A cuts hours at wage 100."><rect x="0" y="0" width="400" height="312" fill="#ffffff"/><g stroke="#1e293b" stroke-width="1.6"><line x1="60" y1="260" x2="368" y2="260"/><line x1="60" y1="260" x2="60" y2="34"/></g><g stroke="#1e293b" stroke-width="1.3"><line x1="60" y1="260" x2="60" y2="266"/><line x1="131" y1="260" x2="131" y2="266"/><line x1="202" y1="260" x2="202" y2="266"/><line x1="274" y1="260" x2="274" y2="266"/><line x1="345" y1="260" x2="345" y2="266"/><line x1="60" y1="260" x2="66" y2="260"/><line x1="60" y1="187.5" x2="66" y2="187.5"/><line x1="60" y1="115" x2="66" y2="115"/><line x1="60" y1="42.5" x2="66" y2="42.5"/></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="60" y="278">0</text><text x="131" y="278">4</text><text x="202" y="278">8</text><text x="274" y="278">12</text><text x="345" y="278">16</text></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="54" y="263.5">0</text><text x="54" y="191">50</text><text x="54" y="118.5">100</text><text x="54" y="46">150</text></g><text x="68" y="22" font-size="10.5" fill="#1e293b">Wage (₹ per hour)</text><text x="214" y="298" font-size="10.5" fill="#1e293b" text-anchor="middle">Hours offered (all workers)</text><polyline points="220,224 238,188 309,151 291,115 363,43" fill="none" stroke="#334155" stroke-width="2.4" stroke-linejoin="round"/><text x="230" y="162" font-size="10.5" fill="#1e293b" text-anchor="end">B enters at ₹75 (+4 h)</text><text x="346" y="37" font-size="10.5" fill="#1e293b" text-anchor="end">C enters at ₹150 (+6 h)</text><text x="281" y="118" font-size="10.5" fill="#1e293b" text-anchor="end">A bends back here</text><circle cx="220" cy="224" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="238" cy="188" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="309" cy="151" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="291" cy="115" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><circle cx="363" cy="43" r="4" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/></svg>' }] }, { q: 'Name the channel — substitution, income, or both — and whether hours rise or fall: (i) a low-income worker\'s wage rises and she offers two more hours; (ii) a consultant\'s fee rises and she cuts a day a week; (iii) a worker receives room rent, her wage unchanged; (iv) the wage falls for a worker on the backward bend.', solution: ['Take (i): more hours after a wage rise — substitution dominates; hours rise.', 'Take (ii): fewer hours after a fee rise — income dominates on the bend; hours fall.', 'Take (iii): non-labour income moves purchasing power only — a pure income effect; hours fall.', 'Check (iv): a wage fall makes leisure cheaper (substitution says work less) and the worker poorer (income says work more); past the bend income is stronger, so hours rise.', 'Hence each observed direction identifies the winning channel.'], answer: '(i) substitution, rise; (ii) income, fall; (iii) pure income, fall; (iv) income dominates, hours rise as the wage falls.' }, { q: 'A firm needs exactly 10 hours a day from the worker of the worked table (hours 9, 10, 10, 9, 8 at ₹25–₹150). It pays ₹100. What is going wrong, and what wage should it offer instead?', solution: ['Take the table: at ₹100 the worker offers 9 hours — one short.', 'Check the peak: hours top out at 10 over ₹50–75.', 'So, paying more only shortens the offer — 8 hours at ₹150 — since income dominates beyond the bend.', 'Hence the firm should move back to the peak: ₹50, or ₹75, buys the full 10 hours.'], answer: 'At ₹100 only 9 hours are offered; ₹50–₹75 buys the peak of 10 — beyond that, a higher wage buys less labour, not more.' }] }] },
  ],
}

const lesson4: Lesson = {
  id: 'micro-the-monopsony-named',
  number: '8.4',
  title: 'The Monopsony Named',
  concepts: [
    'Monopsony',
    'Marginal factor cost',
    'MFC = 100 + 60L',
    'Monopsony equilibrium: MFC = VMP',
    'Monopsonistic exploitation',
    'Deadweight loss of monopsony',
    'Minimum wage in a monopsony',
    'Oligopsony',
  ],
  objectives: [
    'Define monopsony and identify its real-world registers, including oligopsony and bilateral monopoly.',
    'Derive marginal factor cost from an upward-sloping labour supply curve and verify it on a numerical schedule.',
    'Solve for monopsony employment and the monopsony wage, and compare them with the competitive equilibrium.',
    'Compute the deadweight loss of monopsony from the geometry of the VMP and supply curves.',
    'Determine when a minimum wage raises employment in a monopsony and when it cuts it.',
  ],
  prerequisites: ['micro-vmp-and-mrp', 'micro-derived-demand'],
  blocks: [
    { kind: 'para', text: 'Lessons 8.1 to 8.3 built the demand side of the labour market: VMP, MRP, and the market demand $w = 500 - 10L$ that met supply $w = 100 + 30L$ at the competitive equilibrium $L = 10$, $w = 400$. Throughout, the firm was a **wage-taker**, too small for its own hiring to move the wage. This lesson drops that assumption: the market now has **one buyer** of labour.' },
    { kind: 'para', text: 'A monopoly is a single seller facing many buyers; its mirror image, a single buyer facing many sellers, is a **monopsony**. Every monopolist result reappears with the labels swapped: restrict the quantity, hold the price away from the marginal curve, leave a deadweight triangle. We name the structure, build the buyer-side marginal cost, solve for wage and employment, measure the loss, and meet the policy twist that makes monopsony famous: a minimum wage that raises employment.' },
    { kind: 'heading', text: 'One Buyer, Many Sellers' },
    { kind: 'para', text: 'A factor market is said to be a **monopsony** if it contains exactly one buyer of the factor, so that the buyer faces the entire market supply curve. Thus, the firm\'s labour supply curve is the market supply curve: the wage it pays is a consequence of how much it hires. The single buyer, the **monopsonist**, must offer more to attract more workers.' },
    { kind: 'callout', tone: 'definition', title: 'Monopsony', text: 'A factor market is said to be a monopsony if it has a single buyer, who therefore faces the whole market supply of the factor. Thus, the buyer\'s supply curve is the market supply curve, and the firm is not a price-taker on the purchasing side.' },
    { kind: 'para', text: 'Joan Robinson coined the word in 1932, joining the Greek mono (single) to opsōnia (a purchase), the exact twin of mon-opoly. Where the monopolist looks down a downward-sloping demand curve and marks price above marginal cost, the monopsonist looks up an upward-sloping supply curve and pushes the wage below the value of the marginal product. For example, the classic registers are:' },
    { kind: 'list', ordered: true, marker: 'roman', items: [
      'The single large employer in a mill town: the mill is the only source of pay cheques, and workers cannot commute elsewhere.',
      'The defence ministry buying aircraft: one government buyer facing several arms manufacturers.',
      'A dominant health insurer negotiating with hospitals: it buys most of the patient volume in a region.',
    ] },
    { kind: 'para', text: 'Between the one-buyer extreme and the competitive many-buyer world lies **oligopsony**, a few large buyers such as the hospital systems that hire most nurses in a metropolitan area. When a single employer faces a single seller, a union, the structure is a **bilateral monopoly** and the wage is bargained inside a range. In all of them, how much the buyer buys determines the price it pays.' },
    { kind: 'table', caption: 'The monopoly–monopsony mirror', head: ['', 'Monopoly (seller power)', 'Monopsony (buyer power)'], rows: [
      ['Who is alone', 'One seller, many buyers', 'One buyer, many sellers'],
      ['Curve faced', 'Market demand, downward', 'Market supply of the factor, upward'],
      ['Effect of one more unit', 'Price cut on all units: MR below price', 'Wage rise on all workers: MFC above wage'],
      ['Choice rule', 'MR = MC', 'MFC = VMP'],
      ['Price set', 'Above marginal cost', 'Wage below VMP'],
      ['Quantity', 'Below competitive output', 'Below competitive employment'],
      ['Welfare loss', 'Triangle between demand and MC', 'Triangle between VMP and supply'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'The marginal curves are twins', text: 'Selling one more unit means cutting the price on every unit, so MR lies below price. Hiring one more worker means raising the wage on every worker, so MFC lies above the wage. MR and MFC are the same two-effects construction on opposite sides of the market, and each is why its equilibrium distorts away from the competitive benchmark.' },
    { kind: 'terms', items: [
      { term: 'Monopsony', def: 'a factor market with exactly one buyer, who faces the whole market supply of the factor.' },
      { term: 'Monopsonist', def: 'the single buyer in a monopsony; not a price-taker on the purchasing side.' },
      { term: 'Wage-taker', def: 'a buyer too small to affect the factor price; it faces a horizontal factor supply.' },
      { term: 'Oligopsony', def: 'a factor market with a few large buyers; the buyer-side analogue of oligopoly.' },
      { term: 'Bilateral monopoly', def: 'one seller and one buyer, such as a union facing a single employer; the price is bargained.' },
    ] },
    { kind: 'heading', text: 'Marginal Factor Cost: The Price Of One More Worker' },
    { kind: 'para', text: 'Take the supply curve $w = 100 + 30L$ seriously as the firm\'s constraint. Standing at $L = 2$, the firm pays ₹160 per worker. To attract one more it must bid above ₹160, and because all its workers earn the same wage, every existing worker must be matched at the higher wage too. The cost of one more worker is therefore **two** amounts: her own wage, plus a raise across the entire existing payroll.' },
    { kind: 'callout', tone: 'definition', title: 'Marginal factor cost', text: 'The **marginal factor cost** (MFC) of labour is the increase in the total wage bill when the firm employs one more unit of labour. Thus, if the bill is $W(L)$, then $\\text{MFC} = \\Delta W / \\Delta L$, the slope of the bill.' },
    { kind: 'derivation', title: 'From Labour Supply To Marginal Factor Cost', statement: 'Derive MFC when the firm faces the supply curve $w = 100 + 30L$.', steps: [
      { label: 'Write the wage bill', formula: 'W(L) = (100 + 30L)\\,L = 100L + 30L^2', explanation: 'All L workers earn the same wage, so the bill is wage times headcount.' },
      { label: 'Differentiate the bill', formula: '\\text{MFC} = \\frac{dW}{dL} = 100 + 60L', explanation: 'MFC is the rate at which the bill grows with employment.' },
      { label: 'Split into two effects', formula: '\\text{MFC} = (100 + 30L) + 30L', explanation: 'The new worker\'s wage, then the ₹30 raise owed to each of the L workers already hired.' },
      { label: 'Compare with supply', formula: '\\text{MFC} - w = 30L', explanation: 'Same ₹100 intercept, twice the slope: at employment L it sits 30L above the wage.' },
    ], result: 'Facing $w = 100 + 30L$, marginal factor cost is $\\text{MFC} = 100 + 60L$: same intercept, twice the slope.' },
    { kind: 'equation', latex: '\\text{MFC} = 100 + 60L \\quad \\text{alongside} \\quad w = 100 + 30L', note: 'marginal factor cost against the wage for the supply curve $w = 100 + 30L$.' },
    { kind: 'example', title: 'Verify MFC at L = 2 and L = 4', steps: [
      'Setup: supply $w = 100 + 30L$ gives wage ₹160 at $L = 2$ and ₹220 at $L = 4$.',
      'At $L = 2$ the marginal worker costs about ₹160, and the two already hired must each get ₹30 more.',
      'So the extra charge on existing staff is $30 \\times 2 = 60$, and $\\text{MFC} = 160 + 60 = 220 = 100 + 60(2)$.',
      'At $L = 4$ the same logic gives $\\text{MFC} = 220 + 30 \\times 4 = 340 = 100 + 60(4)$.',
      'Check on the bill: from $L = 2$ to $L = 4$ it grows from ₹320 to ₹880, that is ₹280 per worker, exactly MFC at the midpoint $L = 3$.',
      'Hence MFC always runs ₹30 per existing worker above the wage.',
    ], answer: 'At $L = 2$: wage 160, MFC 220; at $L = 4$: wage 220, MFC 340.' },
    { kind: 'table', caption: 'Supply, the wage bill, MFC and VMP (₹)', head: ['L', 'Wage 100 + 30L', 'Bill 100L + 30L²', 'MFC 100 + 60L', 'VMP 500 − 10L'], rows: [
      ['0', '100', '0', '100', '500'],
      ['2', '160', '320', '220', '480'],
      ['4', '220', '880', '340', '460'],
      ['6', '280', '1,680', '460', '440'],
      ['8', '340', '2,720', '580', '420'],
      ['10', '400', '4,000', '700', '400'],
    ] },
    { kind: 'para', text: 'Three readings matter. MFC and the wage start together at ₹100: the first worker costs only her own wage, with nobody yet to give a raise to. The MFC column runs ahead of the wage by exactly 30L, the payroll effect of one more hire. And MFC crosses VMP between $L = 4$ (340 below 460) and $L = 6$ (460 above 440): the monopsonist stops inside that gap.' },
    { kind: 'callout', tone: 'warn', title: 'MFC is not the wage', text: 'MFC is not the wage of the next worker; it is the whole extra bill. At $L = 4$ the next worker costs ₹220 in her own wage plus ₹120 in raises for the four already hired: ₹340 in total. Treating supply as the firm\'s marginal cost curve is the wage-taker\'s habit, and the standard error in monopsony problems.' },
    { kind: 'formula', name: 'Marginal factor cost (linear supply)', latex: 'w = a + bL \\quad \\Rightarrow \\quad \\text{MFC} = a + 2bL', note: 'for supply $w = a + bL$: same intercept, twice the slope; the twin of MR = a − 2bL on the seller side.' },
    { kind: 'heading', text: 'The Monopsony Hires Less And Pays Less' },
    { kind: 'para', text: 'The monopsonist hires by the marginal logic we have always used: keep hiring while the next worker adds more to revenue than to cost, stop where the marginals are equal. The revenue side is VMP, and since the monopsonist is the only buyer, its VMP curve is the market demand $w = 500 - 10L$. The cost side is MFC, not the wage. So the rule is $\\text{MFC} = \\text{VMP}$, the twin of MR = MC, and the figure below assembles the whole picture.' },
    { kind: 'derivation', title: 'The Monopsony Employment And Wage', statement: 'Find the monopsony employment and wage given MFC $= 100 + 60L$ and VMP $= 500 - 10L$.', steps: [
      { label: 'Set the marginal condition', formula: '\\text{MFC} = \\text{VMP}', explanation: 'Hire while the last worker adds more to revenue than to cost; stop where the two meet.' },
      { label: 'Substitute the curves', formula: '100 + 60L = 500 - 10L', explanation: 'Marginal cost on the left, value of the marginal product on the right.' },
      { label: 'Collect terms', formula: '70L = 400', explanation: 'L-terms to one side, constants to the other.' },
      { label: 'Solve for employment', formula: 'L = \\frac{40}{7} \\approx 5.7', explanation: 'About 5.7 units of labour, well short of the competitive 10.' },
      { label: 'Read the wage off supply', formula: 'w = 100 + 30 \\times \\frac{40}{7} = \\frac{1900}{7} \\approx 271', explanation: 'The firm pays only what supply demands at L = 40/7, not the VMP.' },
      { label: 'Check against VMP', formula: '\\text{VMP}\\left(\\frac{40}{7}\\right) = \\frac{3100}{7} \\approx 443', explanation: 'At the last worker hired, VMP is about ₹443 against the ₹271 wage actually paid.' },
    ], result: 'The monopsonist hires $L = 40/7 \\approx 5.7$ and pays $w = 1900/7 \\approx 271$, against the competitive pair $(10, 400)$: less labour, lower wage.' },
    { kind: 'figure', caption: 'The monopsony equilibrium. Supply (green) and MFC (orange) share the ₹100 intercept, but MFC climbs twice as fast: at employment L it runs 30L above the wage. The firm hires where MFC crosses VMP, at point E (L = 40/7 ≈ 5.7), yet pays only the supply wage ₹271 at M, far below both the VMP ₹443 there and the competitive ₹400 at C. The shaded triangle is the deadweight loss, ≈ ₹367.', svg: '<svg viewBox="0 0 720 500" width="100%" style="height:auto" role="img" aria-label="Monopsony labour market: supply curve w = 100 plus 30L, marginal factor cost 100 plus 60L rising twice as fast, VMP demand 500 minus 10L, the monopsony point M at 5.7 workers and wage 271, the competitive point C at 10 workers and wage 400, and the shaded deadweight loss triangle between VMP and supply."><rect x="0" y="0" width="720" height="500" fill="#ffffff"/><polygon points="380.5,295.2 380.5,203.8 598.3,226.7" fill="#e2e8f0" fill-opacity="0.9" stroke="#7c3aed" stroke-width="1.2"/><g stroke="#64748b" stroke-width="1.3" stroke-dasharray="6 4"><line x1="90" y1="295.2" x2="380.5" y2="295.2"/><line x1="380.5" y1="295.2" x2="380.5" y2="440"/><line x1="90" y1="226.7" x2="598.3" y2="226.7"/><line x1="598.3" y1="226.7" x2="598.3" y2="440"/></g><g stroke="#1e293b" stroke-width="1.8"><line x1="90" y1="40" x2="90" y2="440"/><line x1="90" y1="440" x2="700" y2="440"/></g><g stroke="#1e293b" stroke-width="1.4"><line x1="85" y1="386.7" x2="90" y2="386.7"/><line x1="85" y1="295.2" x2="90" y2="295.2"/><line x1="85" y1="226.7" x2="90" y2="226.7"/><line x1="85" y1="203.8" x2="90" y2="203.8"/><line x1="380.5" y1="440" x2="380.5" y2="446"/><line x1="598.3" y1="440" x2="598.3" y2="446"/></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="82" y="444">0</text><text x="82" y="390.2">100</text><text x="82" y="298.7">271</text><text x="82" y="230.2">400</text><text x="82" y="207.3">443</text></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="380.5" y="459">5.7</text><text x="598.3" y="459">10</text></g><text x="395" y="476" font-size="13" fill="#1e293b" text-anchor="middle">Labour L (workers)</text><text x="30" y="240" font-size="13" fill="#1e293b" text-anchor="middle" transform="rotate(-90 30 240)">Wage w (₹ per worker)</text><line x1="90" y1="386.7" x2="649.2" y2="210.7" stroke="#2563eb" stroke-width="2.6"/><line x1="90" y1="386.7" x2="517" y2="117.9" stroke="#d97706" stroke-width="2.6"/><line x1="90" y1="173.3" x2="649.2" y2="232" stroke="#334155" stroke-width="2.6"/><line x1="380.5" y1="203.8" x2="380.5" y2="295.2" stroke="#dc2626" stroke-width="1.6"/><circle cx="380.5" cy="203.8" r="4.5" fill="#d97706" stroke="#ffffff" stroke-width="1.2"/><circle cx="380.5" cy="295.2" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><circle cx="598.3" cy="226.7" r="4.5" fill="#334155" stroke="#ffffff" stroke-width="1.2"/><text x="150" y="404" font-size="11.5" fill="#2563eb">S: w = 100 + 30L</text><text x="524" y="121" font-size="11.5" fill="#d97706">MFC = 100 + 60L</text><text x="122" y="160" font-size="11.5" fill="#334155">VMP = 500 − 10L (demand)</text><text x="460" y="250" font-size="12" fill="#7c3aed" text-anchor="middle" font-weight="bold">DWL ≈ 367</text><text x="374" y="268" font-size="10.5" fill="#dc2626" text-anchor="end">gap ₹171</text><text x="366" y="314" font-size="12" fill="#dc2626" text-anchor="end" font-weight="bold">M</text><text x="372" y="193" font-size="12" fill="#d97706" text-anchor="end" font-weight="bold">E</text><text x="606" y="218" font-size="12" fill="#334155" font-weight="bold">C</text></svg>' },
    { kind: 'para', text: 'Put the two equilibria side by side. Competition hires 10 workers at ₹400: the last worker is paid what she produces. The monopsony hires only $40/7 \\approx 5.7$ and pays ₹271. Because the relevant marginal cost is MFC, which runs above supply, the firm stops early at E, then slides back down the supply curve to the lowest wage that retains 5.7 workers: ₹271 at M.' },
    { kind: 'callout', tone: 'theorem', title: 'The monopsony outcome', text: 'With upward-sloping factor supply, the monopsonist hires where MFC = VMP and pays the supply wage at that employment. Employment and the wage are both below their competitive levels, and the wage sits below the VMP of the last worker: ₹271 against ₹443 here.' },
    { kind: 'para', text: 'Robinson named the gap at the last worker **monopsonistic exploitation**: the marginal worker produces $3100/7 \\approx 443$ and takes home $1900/7 \\approx 271$, a mark of buyer power worth $1200/7 \\approx 171$, exactly as price above marginal cost marks seller power. Be careful with the accounting: the ₹129 gap between ₹400 and ₹271 on the 5.7 hires is a transfer to profit, not a loss. The loss lives with the workers never hired.' },
    { kind: 'formula', name: 'The monopsony hiring rule', latex: '\\text{MFC} = \\text{VMP}, \\qquad w_m = 100 + 30L_m', note: 'hire where the marginals cross, then read the wage off supply at that employment, not off VMP.' },
    { kind: 'heading', text: 'The Deadweight Loss Of Monopsony Power' },
    { kind: 'para', text: 'Which trades die? Every unit between $L_m = 40/7$ and $L = 10$ is worth more than the wage its owner would accept: at $L = 7$, VMP is $500 - 70 = 430$ while the supply wage is only $100 + 210 = 310$. Each such hire is worth the gap, and none happens. Since the gap shrinks linearly from about ₹171 at $L = 40/7$ to zero at $L = 10$, the lost surplus is a triangle, the one shaded in the figure above.' },
    { kind: 'derivation', title: 'The Deadweight Loss Of The Monopsony', statement: 'Compute the surplus lost on units between $L = 40/7$ and $L = 10$, where VMP exceeds supply but nobody is hired.', steps: [
      { label: 'Locate the vertices', formula: '\\left(\\tfrac{40}{7}, \\tfrac{1900}{7}\\right), \\ \\left(\\tfrac{40}{7}, \\tfrac{3100}{7}\\right), \\ (10, 400)', explanation: 'The monopsony point on supply; directly above it on VMP; the competitive crossing.' },
      { label: 'Measure the base', formula: '10 - \\frac{40}{7} = \\frac{30}{7} \\approx 4.29', explanation: 'The units competition would hire and the monopsonist does not.' },
      { label: 'Measure the height', formula: '\\frac{3100}{7} - \\frac{1900}{7} = \\frac{1200}{7} \\approx 171.4', explanation: 'At L = 40/7, the gap between the worker\'s worth (≈ ₹443) and her supply wage (≈ ₹271).' },
      { label: 'Halve base times height', formula: '\\text{DWL} = \\frac{1}{2} \\times \\frac{30}{7} \\times \\frac{1200}{7} = \\frac{18000}{49} \\approx 367', explanation: 'The gap narrows linearly to zero at L = 10, so the region is a triangle.' },
    ], result: 'The monopsony destroys $\\frac{18000}{49} \\approx 367$ rupees of surplus on the unhired units from $40/7$ to $10$.' },
    { kind: 'para', text: 'About ₹367 of surplus evaporates: nobody receives it, and nobody pays it as a transfer. It is not the wage cut on hired workers, which is a redistribution invisible to total surplus. It is the value of the missing hires: workers whose product exceeded their asking price and who were never employed at all.' },
    { kind: 'callout', tone: 'warn', title: 'Measure the height from the VMP curve', text: 'The upper vertex sits on the **VMP curve** at $L = 40/7$, at $3100/7 \\approx 443$, not at the competitive wage ₹400. The shortcut height $400 - 271 \\approx 129$ gives $\\frac{1}{2} \\times 4.29 \\times 129 \\approx 277$, but that triangle (exactly $13500/49 \\approx 275.5$) counts only what the unhired workers would have kept; the firm would have earned a further $4500/49 \\approx 91.8$ on them, and $275.5 + 91.8 = 367.3$ is the honest total.' },
    { kind: 'terms', items: [
      { term: 'Marginal factor cost (MFC)', def: 'the increase in the total wage bill from hiring one more unit of labour; the slope of the bill.' },
      { term: 'Labour supply curve to the firm', def: 'the wage the firm must offer to attract each employment level; upward-sloping for a monopsonist.' },
      { term: 'Monopsonistic exploitation', def: 'the gap between the VMP of the last worker hired and the wage the monopsonist pays her.' },
      { term: 'Deadweight loss of monopsony', def: 'surplus lost on units between monopsony and competitive employment, where VMP exceeds the supply price.' },
      { term: 'Minimum wage', def: 'a legal wage floor; it cuts employment in a competitive market but can raise it under monopsony.' },
    ] },
    { kind: 'heading', text: 'The Minimum Wage Turns The Analysis Upside Down' },
    { kind: 'para', text: 'In a competitive labour market a binding minimum wage cuts employment: the floor pushes employers up their demand curve. The general price-floor analysis belongs to the earlier Microeconomics lesson on controls; here we need only its conclusion. A ₹450 floor, above the ₹400 equilibrium, takes employment from 10 to the $L$ where $\\text{VMP} = 450$, namely 5, while supply at ₹450 is 11.67 workers: about 6.7 left idle. High floor, fewer jobs.' },
    { kind: 'para', text: 'Now impose a moderate floor on the monopsonist, say ₹310, and the cost structure itself changes. The floor attracts $100 + 30L = 310$ workers, up to $L = 7$, and within that range the firm hires at a flat ₹310: it no longer bids wages up, the floor does the bidding, and paying less is illegal. Hiring one more worker raises nobody\'s wage, so MFC goes flat at ₹310 up to the kink at $L = 7$. VMP at the kink is ₹430, so the firm hires right through.' },
    { kind: 'example', title: 'A ₹310 minimum wage in the monopsony labour market', steps: [
      'Setup: supply $w = 100 + 30L$, VMP $= 500 - 10L$; the unregulated monopsony sits at $L = 40/7 \\approx 5.7$, $w \\approx 271$.',
      'The floor ₹310 attracts $100 + 30L = 310$: that is $L = 7$ workers.',
      'So up to 7 workers the firm pays a flat ₹310 each: MFC is the constant 310 on that stretch, not the rising $100 + 60L$.',
      'Check the kink: VMP at $L = 7$ is $500 - 70 = 430$, well above 310, so it hires through to 7.',
      'Now, past $L = 7$ extra workers need rising wages, and MFC jumps to $100 + 60(7) = 520$, far above VMP.',
      'Hence employment rises from 5.7 to 7 and the wage from ₹271 to ₹310: both up.',
    ], answer: 'With the ₹310 floor: $L = 7$, $w = 310$.' },
    { kind: 'para', text: 'The figure below sets the two regimes side by side: the same kind of floor that destroys jobs in Panel A creates them in Panel B.' },
    { kind: 'figure', caption: 'A minimum wage in two regimes. Panel A, competitive: a ₹450 floor above the ₹400 equilibrium slides employers up their demand curve; employment falls from 10 (C) to 5 (F), 6.7 of the 11.7 willing workers are left idle, and the shaded triangle is the surplus destroyed. Panel B, monopsony: a ₹310 floor flattens MFC at ₹310 to L = 7; VMP at 7 is ₹430, so the firm hires through the kink to N, and employment rises from 5.7 (M) to 7 as the wage rises from ₹271 to ₹310.', svg: '<svg viewBox="0 0 920 440" width="100%" style="height:auto" role="img" aria-label="Two panels: in a competitive labour market a 450 floor cuts employment from 10 to 5 and leaves 6.7 workers idle; in a monopsony a 310 floor flattens the marginal factor cost, and employment rises from 5.7 to 7 as the wage rises from 271 to 310."><rect x="0" y="0" width="920" height="440" fill="#ffffff"/><polygon points="215,261.7 215,175 365,196.7" fill="#e2e8f0" fill-opacity="0.9" stroke="#7c3aed" stroke-width="1.1"/><g stroke="#64748b" stroke-width="1.3" stroke-dasharray="6 4"><line x1="65" y1="196.7" x2="365" y2="196.7"/><line x1="365" y1="196.7" x2="365" y2="370"/><line x1="215" y1="175" x2="215" y2="370"/></g><g stroke="#1e293b" stroke-width="1.8"><line x1="65" y1="40" x2="65" y2="370"/><line x1="65" y1="370" x2="425" y2="370"/></g><line x1="65" y1="175" x2="420" y2="175" stroke="#dc2626" stroke-width="2.4"/><line x1="65" y1="326.7" x2="415" y2="175" stroke="#2563eb" stroke-width="2.6"/><line x1="65" y1="153.3" x2="395" y2="201" stroke="#334155" stroke-width="2.6"/><line x1="219" y1="168" x2="411" y2="168" stroke="#7c3aed" stroke-width="1.6"/><polygon points="219,168 226,164.5 226,171.5" fill="#7c3aed"/><polygon points="411,168 404,164.5 404,171.5" fill="#7c3aed"/><circle cx="215" cy="175" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><circle cx="365" cy="196.7" r="4.5" fill="#334155" stroke="#ffffff" stroke-width="1.2"/><g stroke="#1e293b" stroke-width="1.4"><line x1="60" y1="326.7" x2="65" y2="326.7"/><line x1="60" y1="196.7" x2="65" y2="196.7"/><line x1="60" y1="175" x2="65" y2="175"/><line x1="215" y1="370" x2="215" y2="376"/><line x1="365" y1="370" x2="365" y2="376"/></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="57" y="374">0</text><text x="57" y="330.2">100</text><text x="57" y="200.2">400</text><text x="57" y="178.5">450</text></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="215" y="388">5</text><text x="365" y="388">10</text></g><text x="245" y="28" font-size="13" fill="#1e293b" text-anchor="middle" font-weight="bold">A · Competitive market</text><text x="95" y="340" font-size="10.5" fill="#2563eb">S</text><text x="78" y="142" font-size="10.5" fill="#334155">D (VMP)</text><text x="70" y="170" font-size="10.5" fill="#dc2626">floor ₹450</text><text x="206" y="191" font-size="11" fill="#dc2626" text-anchor="end" font-weight="bold">F</text><text x="373" y="191" font-size="11" fill="#334155" font-weight="bold">C</text><text x="272" y="216" font-size="10.5" fill="#7c3aed" text-anchor="middle">lost surplus</text><text x="315" y="158" font-size="10.5" fill="#7c3aed" text-anchor="middle">6.7 willing workers idle</text><text x="245" y="410" font-size="11" fill="#1e293b" text-anchor="middle">L (workers)</text><text x="40" y="205" font-size="11" fill="#1e293b" text-anchor="middle" transform="rotate(-90 40 205)">w (₹)</text><g stroke="#64748b" stroke-width="1.3" stroke-dasharray="6 4"><line x1="495" y1="252.4" x2="666.4" y2="252.4"/><line x1="666.4" y1="252.4" x2="666.4" y2="370"/><line x1="705" y1="235.7" x2="705" y2="370"/><line x1="795" y1="196.7" x2="795" y2="370"/><line x1="495" y1="196.7" x2="795" y2="196.7"/></g><g stroke="#1e293b" stroke-width="1.8"><line x1="495" y1="40" x2="495" y2="370"/><line x1="495" y1="370" x2="855" y2="370"/></g><line x1="495" y1="235.7" x2="730" y2="235.7" stroke="#dc2626" stroke-width="2.4"/><line x1="495" y1="326.7" x2="825" y2="183.7" stroke="#2563eb" stroke-width="2.6"/><line x1="495" y1="153.3" x2="825" y2="201" stroke="#334155" stroke-width="2.6"/><line x1="705" y1="235.7" x2="705" y2="144.7" stroke="#d97706" stroke-width="1.5" stroke-dasharray="2.5 3"/><line x1="705" y1="144.7" x2="747" y2="108.3" stroke="#d97706" stroke-width="2.2" stroke-dasharray="7 5"/><path d="M 672 263 Q 690 256 694 245" fill="none" stroke="#dc2626" stroke-width="1.8"/><polygon points="694,245 694.6,253.7 688,251.3" fill="#dc2626"/><circle cx="666.4" cy="252.4" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><circle cx="705" cy="235.7" r="4.5" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/><circle cx="795" cy="196.7" r="4.5" fill="#334155" stroke="#ffffff" stroke-width="1.2"/><g stroke="#1e293b" stroke-width="1.4"><line x1="490" y1="326.7" x2="495" y2="326.7"/><line x1="490" y1="252.4" x2="495" y2="252.4"/><line x1="490" y1="235.7" x2="495" y2="235.7"/><line x1="490" y1="196.7" x2="495" y2="196.7"/><line x1="666.4" y1="370" x2="666.4" y2="376"/><line x1="705" y1="370" x2="705" y2="376"/><line x1="795" y1="370" x2="795" y2="376"/></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="487" y="374">0</text><text x="487" y="330.2">100</text><text x="487" y="255.9">271</text><text x="487" y="239.2">310</text><text x="487" y="200.2">400</text></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="666.4" y="388">5.7</text><text x="705" y="388">7</text><text x="795" y="388">10</text></g><text x="675" y="28" font-size="13" fill="#1e293b" text-anchor="middle" font-weight="bold">B · Monopsony market</text><text x="505" y="342" font-size="10.5" fill="#2563eb">S</text><text x="508" y="142" font-size="10.5" fill="#334155">D (VMP)</text><text x="501" y="226" font-size="10.5" fill="#dc2626">floor ₹310 = flat MFC to L = 7</text><text x="730" y="158" font-size="10.5" fill="#d97706">MFC beyond the floor</text><text x="654" y="278" font-size="11" fill="#dc2626" text-anchor="end" font-weight="bold">M</text><text x="713" y="254" font-size="11" fill="#dc2626" font-weight="bold">N</text><text x="787" y="187" font-size="11" fill="#334155" text-anchor="end" font-weight="bold">C</text><text x="675" y="410" font-size="11" fill="#1e293b" text-anchor="middle">L (workers)</text><text x="470" y="205" font-size="11" fill="#1e293b" text-anchor="middle" transform="rotate(-90 470 205)">w (₹)</text></svg>' },
    { kind: 'para', text: 'The result generalises into two regimes. A floor at or below ₹271 does nothing. A floor between ₹271 and ₹400 raises **both** wage and employment (₹310 took the market from (5.7, 271) to (7, 310)), and the employment-maximising floor is exactly ₹400, which restores (10, 400) in full. Above ₹400 the ordinary floor logic returns: employment falls below 10 and willing workers queue. Up to the competitive wage, a minimum wage in a monopsony is a job-creator.' },
    { kind: 'table', caption: 'Floors and outcomes (supply w = 100 + 30L, VMP = 500 − 10L)', head: ['Floor', 'Employment', 'Wage', 'Reading'], rows: [
      ['none', '40/7 ≈ 5.7', '≈ 271', 'unregulated monopsony'],
      ['310', '7', '310', 'MFC flattened: both rise'],
      ['400', '10', '400', 'competitive outcome restored'],
      ['450', '5', '450', 'too high: employment falls, 6.7 idle'],
    ] },
    { kind: 'callout', tone: 'historical', title: 'From Robinson to Card and Krueger', text: 'Robinson coined monopsony in The Economics of Imperfect Competition (1932). The modern empirical debate it powers was lit by David Card and Alan Krueger\'s 1994 study of fast-food restaurants in New Jersey and eastern Pennsylvania, which found no fall, if anything a small rise, in employment after a minimum-wage increase. Where employers hold wage-setting power, the prediction that floors destroy jobs can fail.' },
    { kind: 'callout', tone: 'exam', title: 'Exam-style checkpoints', text: 'Monopsony items at UGC NET or university level test three moves: derive MFC = a + 2bL, solve MFC = VMP for employment, read the wage off supply. The trap options are the competitive pair (L = 10, w = 400) and the VMP at the monopsony employment (443). When a floor appears, first ask which regime it sits in: at or below ₹400 it can raise employment.' },
    { kind: 'para', text: 'How real is monopsony? Pure single-buyer towns are rare, but concentrated buying is not: company towns and mining districts, defence procurement, a dominant insurer facing hospitals. Modern labour economics adds studies of employer concentration, with nursing markets across a few hospital systems the classic example, generally finding that where a handful of employers account for most local hiring, comparable workers earn less than in less concentrated markets. Buyer power pushes pay below productivity.' },
    { kind: 'quiz', title: 'Check Your Understanding', items: [
      { q: 'A monopsonist\'s MFC exceeds the wage it pays because:', options: ['labour supply to the firm is perfectly elastic', 'hiring one more worker raises the wage paid to every existing worker', 'the new worker\'s entire wage must be paid to each existing worker', 'MFC equals VMP at the optimum'], answer: 1, explain: 'The key is the two-effects logic: the newcomer\'s wage plus the raise on all existing workers. Perfectly elastic supply would make the firm a wage-taker with MFC = w. The entire-wage option overcounts: existing workers get only the raise. The MFC-equals-VMP option confuses the optimum condition with the cost concept.' },
      { q: 'With labour supply $w = 100 + 30L$, the MFC curve is:', options: ['$w = 100 + 30L$', '$w = 100 + 60L$', '$w = 30L^2 + 100L$', '$w = 100 + 15L$'], answer: 1, explain: 'The bill $100L + 30L^2$ has slope $100 + 60L$: same intercept, twice the slope. The first option is supply itself. The third is the total bill, a level not a margin. The fourth halves the slope, the wrong direction.' },
      { q: 'With VMP $= 500 - 10L$ and supply $w = 100 + 30L$, monopsony employment is:', options: ['$L = 10$', '$L = 40/7 \\approx 5.7$', '$w = 400$', '$w \\approx 271$'], answer: 1, explain: 'MFC = VMP gives $100 + 60L = 500 - 10L$, so $70L = 400$ and $L = 40/7$. The first option is the competitive employment, where supply equals VMP. The last two are wages, not employment: the classic trap.' },
      { q: 'Compared with the competitive market, the monopsony:', options: ['hires more and pays a higher wage', 'hires less and pays a higher wage', 'hires less and pays a lower wage', 'hires more and pays a lower wage'], answer: 2, explain: 'MFC lies above supply, so the firm stops early (5.7 against 10) and pays the supply wage there (₹271 against ₹400). A lower wage for more labour is impossible against upward supply, ruling out the hire-more options; the pays-more option has the wage direction wrong.' },
      { q: 'In this lesson\'s monopsony, a floor set between ₹271 and ₹400:', options: ['cuts employment as in a competitive market', 'is non-binding', 'raises both wage and employment', 'necessarily leaves willing workers unemployed'], answer: 2, explain: 'The floor flattens MFC up to the labour it attracts, so the firm hires further out: the ₹310 floor takes employment from 5.7 to 7 with no idle queue, since it hires everyone willing at the floor. Unemployment appears only above ₹400; below ₹271 the floor would not bind at all.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'A tea estate is the only employer in its valley: supply $w = 20 + 10L$, VMP $= 260 - 10L$. Find the monopsony and the competitive wage–employment pairs and compare.', solution: [
          'Take supply $w = 20 + 10L$: the bill is $20L + 10L^2$, so $\\text{MFC} = 20 + 20L$.',
          'Set MFC = VMP: $20 + 20L = 260 - 10L$, so $30L = 240$ and $L = 8$.',
          'Take the wage off supply: $w = 20 + 10(8) = 100$.',
          'Now, competition sets supply equal to VMP: $20 + 10L = 260 - 10L$, so $L = 12$, $w = 140$.',
          'Hence the estate hires 8 rather than 12 workers and pays ₹100 rather than ₹140.',
        ], answer: 'Monopsony $(8, 100)$; competitive $(12, 140)$: hires less, pays less.' },
        { q: 'A hospital faces nursing supply $w = 50 + 10L$: the first nurse joins at ₹60, each further one needs ₹10 more. Compute the MFC of the 3rd and 4th nurses and split each into its two parts.', solution: [
          'Take the rule: wages are ₹60, ₹70, ₹80, ₹90 for $L = 1$ to $4$.',
          'So the wage bills are 60, 140, 240, 360 rupees.',
          'Split the 3rd: her wage ₹80, plus ₹10 to each of the two already hired, an extra ₹20.',
          'Hence her MFC $= 80 + 20 = 100 = 240 - 140$.',
          'Check the 4th: ₹90 plus $3 \\times 10 = 30$ on the three hired, so MFC $= 120 = 360 - 240$.',
        ], answer: '3rd nurse: ₹100 = 80 + 2 × 10; 4th: ₹120 = 90 + 3 × 10.' },
        { q: 'In the lesson\'s market (supply $w = 100 + 30L$, VMP $= 500 - 10L$, monopsony at 5.7 and ₹271), the state sets a ₹340 floor. Find the new employment and wage, and compare with both earlier outcomes.', solution: [
          'Take the floor: it attracts $100 + 30L = 340$, that is $L = 8$.',
          'So up to 8 the firm hires at a flat ₹340: MFC is constant at 340 on that stretch.',
          'Check the kink: VMP at 8 is $500 - 80 = 420 > 340$, so it hires through to 8.',
          'Now, beyond 8 MFC jumps to $100 + 60(8) = 580$, far above VMP, so it stops.',
          'Hence $L = 8$ at ₹340: up from 5.7 and ₹271, still short of competitive (10, 400).',
        ], answer: 'With the ₹340 floor: $L = 8$, $w = 340$.', figures: [{ caption: 'The ₹340 floor flattens MFC up to L = 8; VMP at 8 is ₹420, so the firm hires through the kink, and the shaded triangle is the deadweight loss the floor claws back.', svg: '<svg viewBox="0 0 470 320" width="100%" style="height:auto" role="img" aria-label="Monopsony with a 340 floor: MFC flattens at 340 up to 8 workers, VMP at 8 is 420, so the firm hires 8 instead of 5.7 and the shaded triangle marks the deadweight loss recovered."><rect x="0" y="0" width="470" height="320" fill="#ffffff"/><polygon points="236.7,188.8 236.7,132.5 309.4,166.3" fill="#e2e8f0" fill-opacity="0.9" stroke="#7c3aed" stroke-width="1.1"/><g stroke="#64748b" stroke-width="1.3" stroke-dasharray="6 4"><line x1="55" y1="188.8" x2="236.7" y2="188.8"/><line x1="236.7" y1="188.8" x2="236.7" y2="278"/><line x1="309.4" y1="166.3" x2="309.4" y2="278"/><line x1="373" y1="146.9" x2="373" y2="278"/><line x1="55" y1="146.9" x2="373" y2="146.9"/></g><g stroke="#1e293b" stroke-width="1.8"><line x1="55" y1="40" x2="55" y2="278"/><line x1="55" y1="278" x2="420" y2="278"/></g><line x1="55" y1="166.3" x2="340" y2="166.3" stroke="#dc2626" stroke-width="2.4"/><line x1="55" y1="245.1" x2="405" y2="137" stroke="#2563eb" stroke-width="2.5"/><line x1="55" y1="245.1" x2="319" y2="81.5" stroke="#d97706" stroke-width="2.2" stroke-dasharray="7 5"/><line x1="309.4" y1="166.3" x2="309.4" y2="87.4" stroke="#d97706" stroke-width="1.5" stroke-dasharray="2.5 3"/><line x1="55" y1="114.3" x2="405" y2="149.9" stroke="#334155" stroke-width="2.5"/><line x1="236.7" y1="132.5" x2="236.7" y2="188.8" stroke="#dc2626" stroke-width="1.5"/><circle cx="236.7" cy="188.8" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.1"/><circle cx="236.7" cy="132.5" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.1"/><circle cx="309.4" cy="166.3" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.1"/><circle cx="373" cy="146.9" r="4.2" fill="#334155" stroke="#ffffff" stroke-width="1.1"/><g stroke="#1e293b" stroke-width="1.3"><line x1="50" y1="245.1" x2="55" y2="245.1"/><line x1="50" y1="188.8" x2="55" y2="188.8"/><line x1="50" y1="166.3" x2="55" y2="166.3"/><line x1="50" y1="146.9" x2="55" y2="146.9"/><line x1="236.7" y1="278" x2="236.7" y2="284"/><line x1="309.4" y1="278" x2="309.4" y2="284"/><line x1="373" y1="278" x2="373" y2="284"/></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="47" y="248.6">100</text><text x="47" y="192.3">271</text><text x="47" y="169.8">340</text><text x="47" y="150.4">400</text></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="236.7" y="298">5.7</text><text x="309.4" y="298">8</text><text x="373" y="298">10</text></g><text x="70" y="258" font-size="10.5" fill="#2563eb">S</text><text x="324" y="86" font-size="10.5" fill="#d97706">MFC</text><text x="68" y="108" font-size="10.5" fill="#334155">D (VMP)</text><text x="60" y="159" font-size="10.5" fill="#dc2626">floor ₹340</text><text x="66" y="181" font-size="10.5" fill="#7c3aed">flat MFC</text><text x="228" y="205" font-size="11" fill="#dc2626" text-anchor="end" font-weight="bold">M</text><text x="226" y="124" font-size="11" fill="#d97706" text-anchor="end" font-weight="bold">E</text><text x="317" y="180" font-size="11" fill="#dc2626" font-weight="bold">N</text><text x="380" y="163" font-size="11" fill="#334155" font-weight="bold">C</text><text x="237" y="312" font-size="10.5" fill="#1e293b" text-anchor="middle">L (workers)</text><text x="24" y="160" font-size="10.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 24 160)">w (₹)</text></svg>' }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Exam-style. A coal town has a single large mine: supply $w = 60 + 20L$, VMP $= 300 - 20L$. Find the monopsony outcome, the competitive outcome, and the deadweight loss.', solution: [
          'Take supply $w = 60 + 20L$: the bill is $60L + 20L^2$, so $\\text{MFC} = 60 + 40L$.',
          'Set MFC = VMP: $60 + 40L = 300 - 20L$, so $L = 4$; off supply, $w = 60 + 80 = 140$.',
          'Note VMP at 4 is 220: the wage sits ₹80 below the marginal product.',
          'Now, competition: $60 + 20L = 300 - 20L$ gives $L = 6$, $w = 180$.',
          'Split the loss triangle: base $6 - 4 = 2$, height $220 - 140 = 80$.',
          'Hence $\\text{DWL} = \\frac{1}{2} \\times 2 \\times 80 = 80$.',
        ], answer: 'Monopsony $(4, 140)$; competitive $(6, 180)$; DWL = ₹80.', figures: [{ caption: 'The mine hires where MFC = VMP (L = 4) but pays the supply wage ₹140; the shaded triangle between VMP and supply from 4 to 6 is the ₹80 deadweight loss.', svg: '<svg viewBox="0 0 470 300" width="100%" style="height:auto" role="img" aria-label="Coal town monopsony: supply, MFC and VMP curves; the mine hires 4 workers where MFC equals VMP, pays the supply wage 140, and the triangle between VMP and supply from 4 to 6 workers is the deadweight loss 80."><rect x="0" y="0" width="470" height="300" fill="#ffffff"/><polygon points="255,165.75 255,110.75 355,138.25" fill="#e2e8f0" fill-opacity="0.9" stroke="#7c3aed" stroke-width="1.1"/><g stroke="#64748b" stroke-width="1.3" stroke-dasharray="6 4"><line x1="55" y1="165.75" x2="255" y2="165.75"/><line x1="255" y1="165.75" x2="255" y2="262"/><line x1="55" y1="138.25" x2="355" y2="138.25"/><line x1="355" y1="138.25" x2="355" y2="262"/></g><g stroke="#1e293b" stroke-width="1.8"><line x1="55" y1="30" x2="55" y2="262"/><line x1="55" y1="262" x2="425" y2="262"/></g><line x1="55" y1="220.75" x2="385" y2="130" stroke="#2563eb" stroke-width="2.5"/><line x1="55" y1="220.75" x2="305" y2="83.25" stroke="#d97706" stroke-width="2.5"/><line x1="55" y1="55.75" x2="405" y2="152" stroke="#334155" stroke-width="2.5"/><circle cx="255" cy="165.75" r="4.2" fill="#dc2626" stroke="#ffffff" stroke-width="1.1"/><circle cx="255" cy="110.75" r="4.2" fill="#d97706" stroke="#ffffff" stroke-width="1.1"/><circle cx="355" cy="138.25" r="4.2" fill="#334155" stroke="#ffffff" stroke-width="1.1"/><g stroke="#1e293b" stroke-width="1.3"><line x1="50" y1="220.75" x2="55" y2="220.75"/><line x1="50" y1="165.75" x2="55" y2="165.75"/><line x1="50" y1="138.25" x2="55" y2="138.25"/><line x1="50" y1="110.75" x2="55" y2="110.75"/><line x1="255" y1="262" x2="255" y2="268"/><line x1="355" y1="262" x2="355" y2="268"/></g><g font-size="10.5" fill="#1e293b" text-anchor="end"><text x="47" y="224.3">60</text><text x="47" y="169.3">140</text><text x="47" y="141.8">180</text><text x="47" y="114.3">220</text></g><g font-size="10.5" fill="#1e293b" text-anchor="middle"><text x="255" y="282">4</text><text x="355" y="282">6</text></g><text x="75" y="235" font-size="10.5" fill="#2563eb">S</text><text x="311" y="86" font-size="10.5" fill="#d97706">MFC</text><text x="80" y="50" font-size="10.5" fill="#334155">D (VMP)</text><text x="241" y="186" font-size="11" fill="#dc2626" text-anchor="end" font-weight="bold">M</text><text x="238" y="98" font-size="11" fill="#d97706" text-anchor="end" font-weight="bold">E</text><text x="363" y="153" font-size="11" fill="#334155" font-weight="bold">C</text><text x="240" y="294" font-size="10.5" fill="#1e293b" text-anchor="middle">L (workers)</text><text x="24" y="150" font-size="10.5" fill="#1e293b" text-anchor="middle" transform="rotate(-90 24 150)">w (₹)</text></svg>' }] },
        { q: 'Exam-style. In the coal town above, compare two floors: ₹160 and ₹240. For each, give employment, the wage paid, and the number of willing workers left idle.', solution: [
          'Take ₹160 first: it attracts $60 + 20L = 160$, that is $L = 5$.',
          'So MFC is flat at 160 to $L = 5$; VMP at 5 is $300 - 100 = 200 > 160$, so the mine hires all 5.',
          'Hence the moderate floor, between 140 and 180, raises employment from 4 to 5 and the wage to 160, nobody idle.',
          'Now, ₹240 exceeds the competitive wage, so the mine hires where VMP equals it: $300 - 20L = 240$ gives $L = 3$.',
          'Check the queue: $60 + 20L = 240$ attracts 9 workers, so 6 are willing at ₹240 but idle.',
          'Hence a moderate floor helps and a high floor hurts: employment falls to 3, below even 4.',
        ], answer: '₹160: $L = 5$, $w = 160$, none idle. ₹240: $L = 3$, $w = 240$, 6 idle.' },
        { q: 'Exam-style. A hospital chain is the only employer of nurses in a city: supply $w = 40 + 20L$, VMP $= 340 - 20L$. Find (i) the free-monopsony outcome, (ii) the competitive outcome, (iii) the outcome under a floor set exactly at the competitive wage.', solution: [
          'Take supply $w = 40 + 20L$: the bill is $40L + 20L^2$, so $\\text{MFC} = 40 + 40L$.',
          'Set MFC = VMP: $40 + 40L = 340 - 20L$, so $60L = 300$, $L = 5$ and $w = 140$.',
          'Now, competition: $40 + 20L = 340 - 20L$ gives $L = 7.5$, $w = 190$.',
          'So the floor is ₹190: it attracts $L = 7.5$ and flattens MFC at 190 up to the kink.',
          'Check the kink: VMP at 7.5 is $340 - 150 = 190$, exactly the floor, so the chain hires through to 7.5.',
          'Hence the floor at the competitive wage restores the competitive outcome in full.',
        ], answer: 'Free monopsony $(5, 140)$; competitive $(7.5, 190)$; the ₹190 floor delivers exactly $(7.5, 190)$.' },
      ] },
    ] },
  ],
}

const lesson5: Lesson = {
  id: 'micro-earnings-and-discrimination',
  number: '8.5',
  title: 'Earnings and Discrimination',
  concepts: [
    'compensating differentials',
    'human capital as investment',
    'forgone earnings and payback',
    'signalling and screening',
    'economic discrimination',
    'wage decomposition',
    'taste-based versus statistical discrimination',
    'competition and the cost of prejudice',
  ],
  objectives: [
    'Predict the direction of a compensating differential from a job\'s non-wage attributes',
    'Compute the cost, total gain, net gain and payback period of a training investment from assumed numbers',
    'State the human-capital and signalling readings of education\'s payoff and one policy implication that separates them',
    'Explain why a raw wage gap cannot be read as discrimination, and how decomposition compares like with like',
    'Use the VMP logic to show why a prejudiced employer pays for prejudice, and name two limits of that argument',
  ],
  prerequisites: ['micro-the-labour-supply-honesty', 'micro-vmp-and-mrp'],
  blocks: [
    { kind: 'heading', text: 'The Earnings-Differences Question' },
    {
      kind: 'para',
      text: 'The chapter has priced labour like every factor: firms hire until the value of the marginal product equals the wage, workers supply hours from a genuine trade-off, and market structure decides where the wage settles. What strikes every reader is the spread: two people in one city, with similar schooling, can earn multiples of one another. This lesson sorts the explanations into two families — differences in the job the wage must compensate, and differences in the person the wage must reward.',
    },
    {
      kind: 'para',
      text: 'Keep the earlier tools close: demand ties pay to the value of the last hour\'s product; supply pays the worker enough to surrender the next-best use of the time. Read every gap as a difference in what the job extracts, what the person produces, or what employers believe.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The Wage Is a Price on a Bundle',
      text: 'A job is never just hours. It is hours bundled with risk, schedule, location and dignity. When a market prices a job it prices the whole bundle, so two wages can differ even when the effort is identical.',
    },
    { kind: 'heading', text: 'Compensating Differentials: When the Job Pays for Its Own Drawbacks' },
    {
      kind: 'para',
      text: 'Begin with the worker fixed and the job varied. People care about the whole post, not just the cheque, so an unpleasant, risky or unsocial job — night shifts, deep-sea work, months away from family — attracts fewer applicants at any wage, and its wage must rise until enough volunteer. A pleasant post already faces a queue, so its wage settles lower. The gap is not one of skill; it is the price of worse attributes.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Compensating Differential (definition)',
      text: 'A **compensating differential** is said to exist if two jobs demanding the same skill and effort from the same worker carry different money wages, the difference just enough to offset the difference in non-wage attributes.',
    },
    {
      kind: 'para',
      text: 'Thus, $U(w_A,\\ a_A) = U(w_B,\\ a_B)$: the higher wage buys back exactly the utility the worse attributes take away, leaving the worker indifferent.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Adam Smith\'s Five Circumstances',
      text: 'In The Wealth of Nations (1776), Adam Smith listed five circumstances to allow for before comparing wages across employments: the agreeableness of the work, the cost of learning it, the constancy of employment, the trust reposed in the worker, and the chance of success. The first is this section\'s differential.',
    },
    {
      kind: 'para',
      text: 'For example, take one worker facing three posts, every wage assumed:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Night-shift nursing pays more than day-shift: same skill, different sleep.',
        'Deep-sea welders earn far more than equally skilled shore welders: the sea and the danger must be bought back.',
        'A quiet garden posting pays less than dangerous work of equal skill: pleasantness is paid for in wages.',
      ],
    },
    {
      kind: 'para',
      text: 'The figure below places two of these posts side by side. Both are open to the same worker, so both must match in total attractiveness: the ₹25,000 gap between the bars prices the sea, the night and the risk, not the person. A larger gap would draw workers to the rig until it shrank; a smaller one would leave the rig unstaffed.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — Compensating differentials (all values assumed). Two posts open to the same worker: the pleasant garden job pays ₹25,000 a month; the risky night-shift deep-sea post pays ₹50,000. The orange segment is the differential — ₹25,000 — buying back the sea, the night and the risk.',
      svg: '<svg viewBox="0 0 720 340" width="100%" role="img" aria-label="Two job cards compared: a pleasant garden caretaker job paying 25,000 rupees a month and a risky night-shift deep-sea welder job paying 50,000 rupees a month, the extra 25,000 rupees being the compensating differential." xmlns="http://www.w3.org/2000/svg"><rect x="20" y="24" width="325" height="230" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="36" y="54" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">Job A — Garden caretaker</text><text x="36" y="82" font-family="sans-serif" font-size="12" fill="#334155">• day shifts only</text><text x="36" y="104" font-family="sans-serif" font-size="12" fill="#334155">• safe, gentle, outdoors</text><text x="36" y="126" font-family="sans-serif" font-size="12" fill="#334155">• home every evening</text><text x="36" y="158" font-family="sans-serif" font-size="11" fill="#059669">Monthly wage (assumed)</text><rect x="36" y="172" width="125" height="34" fill="#2563eb"/><text x="44" y="194" font-family="sans-serif" font-size="12" fill="#ffffff">₹25,000</text><text x="36" y="232" font-family="sans-serif" font-size="11.5" fill="#1e293b">the pleasant post settles low</text><rect x="375" y="24" width="325" height="230" rx="10" fill="#e2e8f0" stroke="#d97706" stroke-width="1.6"/><text x="391" y="54" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">Job B — Night-shift deep-sea welder</text><text x="391" y="82" font-family="sans-serif" font-size="12" fill="#334155">• night shifts, weeks offshore</text><text x="391" y="104" font-family="sans-serif" font-size="12" fill="#334155">• high injury risk</text><text x="391" y="126" font-family="sans-serif" font-size="12" fill="#334155">• family time broken</text><text x="391" y="158" font-family="sans-serif" font-size="11" fill="#059669">Monthly wage (assumed)</text><rect x="391" y="172" width="125" height="34" fill="#2563eb"/><text x="399" y="194" font-family="sans-serif" font-size="12" fill="#ffffff">₹25,000</text><rect x="516" y="172" width="125" height="34" fill="#7c3aed"/><text x="524" y="194" font-family="sans-serif" font-size="12" fill="#ffffff">+₹25,000</text><text x="391" y="232" font-family="sans-serif" font-size="11.5" fill="#1e293b">total ₹50,000 = ₹25,000 + ₹25,000 premium</text><line x1="20" y1="272" x2="700" y2="272" stroke="#d97706" stroke-width="1.4" stroke-dasharray="6 5"/><text x="360" y="296" text-anchor="middle" font-family="sans-serif" font-size="12.5" fill="#334155">Same worker, same skill, same VMP — only the job\'s attributes differ.</text><text x="360" y="318" text-anchor="middle" font-family="sans-serif" font-size="12.5" fill="#1e293b">The market must pay Job B ₹25,000 more to fill the post.</text></svg>',
    },
    {
      kind: 'para',
      text: 'The same logic explains why pleasant jobs can pay surprisingly little. A safe, daytime, prestigious posting rations itself through its own queue: workers accept less money for the non-money advantages. The prediction is equality of total compensation, not of wages; a comparison ignoring the bundled attributes compares different goods.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Never Read a Raw Wage Gap in One Move',
      text: 'A differential holds the worker fixed and varies the job. A human-capital gap holds the job fixed and varies the worker. Discrimination holds both fixed and varies the group. The raw gap alone settles nothing.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'compensating differential', def: 'The wage gap between two jobs, for equally productive workers, exactly offsetting a difference in non-wage attributes.' },
        { term: 'non-wage job attributes', def: 'Features of a job other than pay — safety, schedule, location, prestige — that enter the worker\'s valuation.' },
      ],
    },
    { kind: 'heading', text: 'Human Capital: Education and Training as Investment' },
    {
      kind: 'para',
      text: 'Now hold the job fixed and vary the person. Earnings differ because productivity differs — and productivity is produced, by schooling, training and health. The accumulated stock is **human capital**, and the worker who enrolls in a course acts like a firm buying a machine: paying now to raise output later. The cost has two parts: the fees on the receipt, and the larger part that appears on no receipt — the earnings given up while studying. The foundation book called this opportunity cost; here it is **forgone earnings**.',
    },
    {
      kind: 'equation',
      latex: 'C = F + w_0',
      note: 'the full cost of a study year: fees $F$ plus the earnings forgone during it, $w_0$.',
    },
    {
      kind: 'derivation',
      title: 'Net Gain and Payback of a One-Year Course',
      statement: 'A one-year course costs fees $F$ and forgone earnings $w_0$; earnings then rise by $\\Delta w$ a year for $T$ working years. Derive the net gain and payback.',
      steps: [
        { label: 'Total cost', formula: 'C = F + w_0', explanation: 'Fees plus the whole year of sacrificed earnings.' },
        { label: 'Total gain', formula: 'G = \\Delta w \\times T', explanation: 'The annual raise collected over the remaining working years.' },
        { label: 'Net gain', formula: 'N = G - C = \\Delta w \\times T - (F + w_0)', explanation: 'The career\'s raise minus the full cost, forgone earnings included.' },
        { label: 'Payback', formula: 'P = \\frac{F + w_0}{\\Delta w}', explanation: 'Years of the raise needed to recover the whole cost.' },
      ],
      result: 'Hence $N = \\Delta w \\times T - (F + w_0)$ and $P = \\frac{F + w_0}{\\Delta w}$ years.',
    },
    {
      kind: 'example',
      title: 'A one-year course — worth it? (all numbers assumed)',
      steps: [
        'Take the assumed values: fees $F$ = ₹40,000, forgone earnings $w_0$ = ₹80,000, raise $\\Delta w$ = ₹25,000 a year for $T$ = 40 years.',
        'Cost: ₹40,000 + ₹80,000 = ₹1,20,000 — ₹1.2 lakh.',
        'Gain: ₹25,000 × 40 = ₹10,00,000 — ₹10 lakh.',
        'Net gain: ₹10,00,000 − ₹1,20,000 = ₹8,80,000.',
        'Payback: ₹1,20,000 ÷ ₹25,000 = 4.8 years.',
        'Hence the raise repays the cost inside the fifth year and adds ₹8.8 lakh over the career.',
      ],
      answer: 'Net gain ₹8.8 lakh; the ₹1.2 lakh cost is recovered in 4.8 of the 40 years.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the worked numbers. The cost bar is short — ₹1.2 lakh, fees and forgone earnings stacked — while the strip of forty cells runs more than eight times as far, one cell per year\'s ₹25,000. The dashed red line lands inside the fifth cell: after 4.8 years the strip passes the cost bar, and all to its right is net gain.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — The investment arithmetic (all values assumed). The course costs ₹1.2 lakh: fees ₹40,000 (green) plus forgone earnings ₹80,000 (orange). The forty-year strip of extra earnings runs to ₹10 lakh. The dashed red line marks payback: after 4.8 years the raises have repaid the ₹1.2 lakh; the remaining 35.2 years deliver ₹8.8 lakh of net gain.',
      svg: '<svg viewBox="0 0 720 330" width="100%" role="img" aria-label="A cost bar of 1.2 lakh rupees against a forty-cell strip of extra earnings reaching 10 lakh rupees, with payback marked at 4.8 years." xmlns="http://www.w3.org/2000/svg"><text x="360" y="32" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#059669">One year of training: cost versus career gain (all values assumed)</text><text x="16" y="94" font-family="sans-serif" font-size="12.5" fill="#1e293b">Cost (1 year)</text><rect x="150" y="72" width="20" height="40" fill="#2563eb"/><rect x="170" y="72" width="40" height="40" fill="#7c3aed"/><text x="222" y="94" font-family="sans-serif" font-size="12" fill="#1e293b">= ₹1.2 lakh: fees ₹40,000 + forgone earnings ₹80,000</text><rect x="222" y="118" width="10" height="10" fill="#2563eb"/><text x="238" y="127" font-family="sans-serif" font-size="11" fill="#1e293b">fees</text><rect x="278" y="118" width="10" height="10" fill="#7c3aed"/><text x="294" y="127" font-family="sans-serif" font-size="11" fill="#1e293b">forgone earnings</text><line x1="210" y1="58" x2="210" y2="245" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/><text x="218" y="160" font-family="sans-serif" font-size="11.5" fill="#dc2626">payback after 4.8 years (₹1.2 lakh ÷ ₹25,000)</text><text x="16" y="210" font-family="sans-serif" font-size="12.5" fill="#1e293b">Gain (40 years)</text><rect x="150" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="162.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="175" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="187.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="200" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="212.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="225" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="237.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="250" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="262.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="275" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="287.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="300" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="312.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="325" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="337.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="350" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="362.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="375" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="387.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="400" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="412.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="425" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="437.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="450" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="462.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="475" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="487.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="500" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="512.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="525" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="537.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="550" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="562.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="575" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="587.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="600" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="612.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="625" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><rect x="637.5" y="185" width="12.5" height="44" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.2"/><text x="650" y="176" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#64748b">each cell = ₹25,000 a year</text><line x1="150" y1="229" x2="150" y2="236" stroke="#1e293b" stroke-width="1.2"/><line x1="275" y1="229" x2="275" y2="236" stroke="#1e293b" stroke-width="1.2"/><line x1="400" y1="229" x2="400" y2="236" stroke="#1e293b" stroke-width="1.2"/><line x1="525" y1="229" x2="525" y2="236" stroke="#1e293b" stroke-width="1.2"/><line x1="650" y1="229" x2="650" y2="236" stroke="#1e293b" stroke-width="1.2"/><text x="150" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">0</text><text x="275" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">10</text><text x="400" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">20</text><text x="525" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">30</text><text x="650" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">40</text><text x="400" y="268" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#059669">working years</text><text x="360" y="298" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1e293b">Net gain = ₹10 lakh − ₹1.2 lakh = ₹8.8 lakh over the 40-year career</text></svg>',
    },
    {
      kind: 'formula',
      name: 'Net gain of a training investment',
      latex: 'N = \\Delta w \\times T - (F + w_0)',
      note: 'compare the career\'s raise with fees plus forgone earnings; state every input as assumed.',
    },
    {
      kind: 'formula',
      name: 'Payback period of training',
      latex: 'P = \\frac{F + w_0}{\\Delta w}',
      note: 'years of the raise needed to recover the full cost of the course.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two Honest Cautions on the Arithmetic',
      text: 'First, the sum ignores time: a rupee in the fortieth working year is not a rupee today, so at any positive interest rate the true gain is smaller — present value belongs to later registers. Second, the arithmetic assumes the course caused the raise — the next section puts that on trial.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'human capital', def: 'The stock of skill, training and health a worker carries, built by investment.' },
        { term: 'forgone earnings', def: 'The income given up while studying — the opportunity cost of study time.' },
        { term: 'payback period', def: 'The years of higher earnings needed to recover the cost of training.' },
      ],
    },
    { kind: 'heading', text: 'Ability, Signalling and Screening: Two Readings of the Payoff' },
    {
      kind: 'para',
      text: 'Every number above rested on one assumption: that the classroom caused the raise. The **human-capital** reading says it does — education builds skill as practice builds craft; measured output per hour rises, and the demand side lifts the wage with the product.',
    },
    {
      kind: 'para',
      text: 'The rival reading has an old pedigree. Suppose the course teaches nothing: could the raise survive? It could, if finishing is itself informative. This is **signalling**, the model associated with Michael Spence. The student buys not productivity but proof: the course is costly in effort and forgone earnings, cheaper for the able, so the finishers are sorted by type though nothing was taught. The employer\'s side is **screening**: unable to see a stranger\'s output before hiring, the employer filters by the certificate, paying its holders more because their pool is more productive on average.',
    },
    {
      kind: 'para',
      text: 'Both readings deserve a fair hearing, for they agree on every wage observed and disagree only about the counterfactual. On the human-capital view, education creates productivity, so the graduate premium is a return on skill and a subsidy raises output. On the signalling view, education reveals productivity, so the premium is the value of sorting and a subsidy buys sorting, not skill. They are separated by the empty-classroom question, not by any pay slip.',
    },
    {
      kind: 'table',
      caption: 'Two readings of the same graduate premium',
      head: ['Question', 'Human-capital reading', 'Signalling–screening reading'],
      rows: [
        ['What does education do?', 'Builds skill; raises output per hour', 'Sorts able from less able'],
        ['Why do graduates earn more?', 'They produce more per hour', 'Employers infer ability from credentials'],
        ['Does a subsidy raise output?', 'Yes — more skill is more output', 'Not necessarily — it buys sorting'],
        ['If the course taught nothing?', 'The premium should vanish', 'The signal still separates'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style: Spotting the Register',
      text: 'Competitive and NET-style items love this distinction. The giveaway is any version of "even if the course added nothing to skill". If the premium survives without learning, the item tests signalling or screening; if output rises, it tests human capital.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'signalling', def: 'A costly, visible credential that reveals one\'s own type when ability cannot be seen.' },
        { term: 'screening', def: 'The employer\'s side of signalling: filtering applicants by credentials before productivity can be observed.' },
        { term: 'ability bias', def: 'Crediting education with a premium that partly reflects students\' own ability.' },
      ],
    },
    { kind: 'heading', text: 'Discrimination: The Economic Definition' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Economic Discrimination (definition)',
      text: '**Economic discrimination** is said to occur when equally productive workers in the same job are paid differently, or treated differently in hiring, for reasons unrelated to productivity.',
    },
    {
      kind: 'para',
      text: 'Thus, $w_i \\ne w_j$ while $VMP_i = VMP_j$, the gap traceable to the worker\'s group, not to anything the worker produces. The definition is deliberately narrow: a differential is not discrimination, for the job differs; a human-capital gap is not discrimination, for productivity differs. Only the residual case qualifies: same job, same output, different pay because of the group.',
    },
    {
      kind: 'para',
      text: 'The clean definition now meets a messy world. The **raw wage gap** — the difference between two groups\' average pay — mixes schooling, experience, occupation and any discrimination together. The economist\'s answer is **decomposition**: compare like with like. Match workers on measured attributes — schooling, experience, occupation — and ask how much of the raw gap those differences account for. What survives is the adjusted, or residual, gap: a candidate for discrimination, never a proof, since unmeasured differences may remain.',
    },
    {
      kind: 'example',
      title: 'Decomposing a raw gap (all numbers assumed)',
      steps: [
        'Take group P averaging ₹60,000 a month and group Q ₹45,000.',
        'Raw gap: ₹60,000 − ₹45,000 = ₹15,000, which is 25% of P\'s pay.',
        'Matching on schooling, experience and occupation accounts for ₹12,000.',
        'Adjusted gap: ₹15,000 − ₹12,000 = ₹3,000, which is 5% of P\'s pay.',
        'Hence the ₹3,000 residual is a candidate for discrimination, not a verdict.',
      ],
      answer: 'Raw gap ₹15,000 (25% of P); adjusted ₹3,000 (5%); all values assumed.',
    },
    {
      kind: 'table',
      caption: 'A decomposition in words (values from the worked example, all assumed)',
      head: ['Step', 'Amount', 'Reading'],
      rows: [
        ['Raw average gap (P − Q)', '₹15,000 (25%)', 'Conflates attributes and any discrimination'],
        ['Explained by schooling, experience, occupation', '₹12,000', 'Like-for-like, measured differences'],
        ['Adjusted (residual) gap', '₹3,000 (5%)', 'Candidate for discrimination, not proof'],
      ],
    },
    {
      kind: 'para',
      text: 'Where does discrimination come from? The classic answer, from Gary Becker, models prejudice as a taste. In **taste-based discrimination** the employer behaves as if hiring from the disliked group carried a psychic cost, and the distaste works like a price the employer will pay to avoid contact: no inference, only dislike. The taste can also sit with customers, who take their business elsewhere, or with employees, who demand a premium to work alongside the group.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Becker\'s Taste for Theory',
      text: 'Gary Becker\'s doctoral work, published as The Economics of Discrimination in 1957, treated prejudice as a preference with a price. It remains the standard first model of employer prejudice.',
    },
    {
      kind: 'para',
      text: 'The second register needs no hostility. In **statistical discrimination** the employer is not prejudiced but uninformed: individual productivity cannot be observed before hiring, so the employer infers it from group averages and prices the individual by the group\'s average. Each employer may be acting reasonably on thin information, yet equally productive individuals are treated differently. The belief can even feed itself: paid less, the group invests less in skill — the average that justified the gap comes true. The registers differ in cause — dislike versus inference — so the remedies differ: taste calls for penalties, statistics for better information.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'economic discrimination', def: 'Paying differently between equally productive workers for reasons unrelated to productivity.' },
        { term: 'raw wage gap', def: 'The unadjusted difference between two groups\' average pay.' },
        { term: 'adjusted gap', def: 'The gap left after matching on measured attributes; a candidate, not proof.' },
        { term: 'taste-based discrimination', def: 'Becker\'s model of prejudice as a taste: the employer pays to avoid equally productive workers.' },
        { term: 'statistical discrimination', def: 'Judging an individual by group averages; inference, not hostility.' },
      ],
    },
    { kind: 'heading', text: 'Does the Market Punish the Prejudiced Employer?' },
    {
      kind: 'para',
      text: 'Here the chapter\'s own tools make a surprising argument: competition levies its own fine on bigotry. Two workers produce the same value of marginal product, and the preferred group\'s market wage equals that value. An employer who refuses the second group must staff the post from the scarcer preferred pool alone, bidding its wage up or leaving output unproduced. A rival without the prejudice hires the refused workers at the wage the refusal has depressed and undercuts.',
    },
    {
      kind: 'derivation',
      title: 'The Cost Penalty of a Discriminating Employer',
      statement: 'Two workers produce the same value $V$; the preferred group earns $w_A$, the refused group is available at $w_B < w_A$. Derive the penalty.',
      steps: [
        { label: 'Equal productivity', formula: 'VMP_A = VMP_B = V', explanation: 'The definition requires equal productivity; only the group differs.' },
        { label: 'Discriminator\'s cost', formula: '\\frac{w_A}{V}', explanation: 'The wage the prejudiced employer pays per rupee of value.' },
        { label: 'Rival\'s cost', formula: '\\frac{w_B}{V}', explanation: 'The wage the unprejudiced rival pays for the same value.' },
        { label: 'Penalty per worker', formula: 'w_A - w_B > 0', explanation: 'The wage gap, paid purely to keep the prejudice.' },
      ],
      result: 'Hence the prejudiced employer pays $w_A - w_B$ more per worker for identical value produced.',
    },
    {
      kind: 'example',
      title: 'The rival\'s cost advantage (all numbers assumed)',
      steps: [
        'Take two equally productive workers, each worth $VMP$ = ₹800 a day.',
        'The preferred group earns ₹800; the refused group is available at ₹600.',
        'The prejudiced employer pays ₹800 for ₹800 of value; the rival pays ₹600 for the same value.',
        'The rival\'s edge: ₹800 − ₹600 = ₹200 per worker per day.',
        'Hence on 20 posts the rival saves 20 × ₹200 = ₹4,000 a day for identical output.',
      ],
      answer: '₹200 per worker per day — ₹4,000 a day on 20 posts.',
    },
    {
      kind: 'para',
      text: 'Powerful as it is, the argument\'s limits must be stated as honestly. First, the penalty lands only on the employer\'s own taste: if the prejudice sits with customers or fellow employees, the unprejudiced employer pays the penalty instead, and competition protects rather than erodes the discrimination. Second, the argument presumes information and free entry; statistical discrimination survives competition because it is an information failure, not a taste. Third, adjustment takes time, and a dominant monopsonist — the previous lesson\'s mirror — can indulge prejudice longer than any competitor.',
    },
    {
      kind: 'para',
      text: 'This is why every modern economy also legislates. India\'s register runs from the constitutional guarantees of equality and non-discrimination — Articles 14, 15 and 16, the last securing equal opportunity in public employment — through the Equal Remuneration Act, 1976, since subsumed under the Code on Wages, 2019, requiring equal remuneration for the same or similar work regardless of gender. The market penalises costly prejudice where competition operates; the law reaches the cases the market\'s fine never charges.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style: the "Competition Ends Discrimination" Trap',
      text: 'Assertion–reason items pair "competition punishes prejudiced employers" with "so discrimination cannot persist in competitive markets". The first half is right; the second is the trap. Cite the escape routes — customer and employee prejudice, information failure, slow adjustment.',
    },
    { kind: 'heading', text: 'Where the Door Opens Next' },
    {
      kind: 'para',
      text: 'The earnings question now has its full anatomy: the job attributes a wage must compensate, the human capital and signals a worker carries, and the discrimination that neither explains. Each head has a literature of its own — search and matching, the economics of education, the measurement of discrimination — and the deep treatment belongs to the shelf\'s specialised registers in labour economics and public policy. This chapter had a narrower task: it priced the tools.',
    },
    {
      kind: 'para',
      text: 'Hold the chapter\'s instruments together: derived demand prices the product, marginal revenue product the hire, labour supply the time, monopsony the price, and the anatomy of earnings differences the gaps. With these, any factor market can be read.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'A deep-sea crew is paid ₹25,000 a month more than equally skilled garden caretakers. The difference is:',
          options: [
            'A compensating differential for risk and unsocial hours',
            'Discrimination against garden workers',
            'A signalling premium',
            'A monopsony mark-down',
          ],
          answer: 0,
          explain: 'Skill is equal while the jobs differ in risk, hours and comfort, so the gap prices job attributes. Discrimination needs equal job and productivity; a mark-down needs a single buyer.',
        },
        {
          q: 'In the investment computation, the ₹80,000 of forgone earnings is included because:',
          options: [
            'Tuition fees are the only true cost',
            'The earnings given up while studying are the opportunity cost of the year',
            'Interest on a student loan',
            'A transfer from the employer',
          ],
          answer: 1,
          explain: 'The sacrificed earnings are the opportunity cost of study — usually education\'s largest cost. Fees alone understate cost; no loan or transfer appears in the computation.',
        },
        {
          q: 'A diploma raises pay although its holders\' measured output matches non-graduates. The premium is best read as:',
          options: [
            'Human capital created in the classroom',
            'A compensating differential for hard study',
            'Screening: the diploma filters applicants when ability is unseen',
            'Taste-based discrimination against non-holders',
          ],
          answer: 2,
          explain: 'Output is equal, so the premium cannot reward taught skill; the certificate pays by filtering the pool. Hard study is a cost of the signal, not a job attribute; the gap follows a credential.',
        },
        {
          q: 'Two workers with identical output in the same job are paid differently because the manager dislikes one\'s group. This is:',
          options: [
            'A compensating differential',
            'Statistical discrimination',
            'Taste-based discrimination',
            'A human-capital difference',
          ],
          answer: 2,
          explain: 'The gap springs from dislike at equal productivity — Becker\'s case. Statistical discrimination would infer from group averages; a differential needs different job attributes; human capital is ruled out by the identical output.',
        },
        {
          q: 'The claim that competition punishes prejudiced employers rests on which mechanism?',
          options: [
            'Customers reward firms sharing their prejudice',
            'Refused, equally productive workers can be hired below their VMP, so rivals cut costs',
            'Education signals tolerance',
            'Minimum wages force compliance',
          ],
          answer: 1,
          explain: 'Refusal leaves equally productive workers available below their value, and rivals profit by hiring them. Customer prejudice is the limit, not the engine; the rest are beside the point.',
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
              q: 'A warehouse pays day staff ₹28,000 a month and night staff ₹29,500 (assumed). Night work carries an assumed 2% chance a year of an accident costing the worker ₹45,000. Split the ₹1,500 premium between the parts pricing risk and schedule.',
              solution: [
                'Take the expected annual accident loss: 2% of ₹45,000 is ₹900.',
                'Convert to a month: ₹900 a year is ₹75.',
                'So the risk justifies ₹75 of the ₹29,500 − ₹28,000 = ₹1,500 premium.',
                'The remainder is ₹1,500 − ₹75 = ₹1,425 a month.',
                'Hence the night hours carry almost the whole premium.',
              ],
              answer: '₹75 a month prices the risk; ₹1,425 the night schedule.',
            },
            {
              q: 'A two-year diploma costs ₹60,000 in fees and means giving up a ₹90,000-a-year job for both years (all assumed). It raises earnings by ₹30,000 a year for a 35-year career. Compute the cost, gain, net gain and payback period.',
              solution: [
                'Cost: ₹60,000 + 2 × ₹90,000 = ₹2,40,000 — two study years sacrificed.',
                'Gain: ₹30,000 × 35 = ₹10,50,000 over the career.',
                'Net gain: ₹10,50,000 − ₹2,40,000 = ₹8,10,000.',
                'Payback: ₹2,40,000 ÷ ₹30,000 = 8 years of the raise.',
                'Hence the diploma repays in 8 of 35 years.',
              ],
              answer: 'Cost ₹2.4 lakh; gain ₹10.5 lakh; net gain ₹8.1 lakh; payback 8 years.',
            },
            {
              q: 'Classify each case (all assumed) as a compensating differential, human capital, signalling–screening, or economic discrimination: (i) offshore riggers earn 40% more than equally skilled onshore riggers; (ii) a machinist\'s output rises 15% after an apprenticeship and pay follows; (iii) course graduates earn 10% more although their first-year output matches non-graduates; (iv) two packers with identical output in one plant are paid differently by caste.',
              solution: [
                'Take (i): same skill, different risk — a compensating differential.',
                'Take (ii): output rises with training, so skill was built — human capital.',
                'Take (iii): equal output but pay follows the credential — screening.',
                'Take (iv): same job, same output, pay differing by group identity — discrimination by definition.',
                'Hence differential, human capital, screening, discrimination.',
              ],
              answer: '(i) differential; (ii) human capital; (iii) screening–signalling; (iv) economic discrimination.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Group X averages ₹50,000 a month, group Y ₹42,000 (assumed). Matching on schooling, experience and occupation accounts for ₹6,000 of the raw gap. Compute the raw gap and the adjusted gap, each in rupees and as a percentage of X\'s pay, and state what the adjusted gap does and does not show.',
              solution: [
                'Raw gap: ₹50,000 − ₹42,000 = ₹8,000, and ₹8,000 ÷ ₹50,000 = 16% of X\'s pay.',
                'Explained: ₹6,000 is matched by measured attributes.',
                'Adjusted gap: ₹8,000 − ₹6,000 = ₹2,000, and ₹2,000 ÷ ₹50,000 = 4% of X\'s pay.',
                'Hence the ₹2,000 residual is a candidate for discrimination, not proof — unmeasured differences may remain.',
              ],
              answer: 'Raw gap ₹8,000 (16% of X); adjusted ₹2,000 (4%); a candidate, not a verdict.',
              figures: [
                {
                  caption: 'The ₹8,000 raw gap (assumed): ₹6,000 explained, ₹2,000 residual — the candidate part.',
                  svg: '<svg viewBox="0 0 700 200" width="100%" role="img" aria-label="The 8,000 rupee raw wage gap split into 6,000 rupees explained by measured attributes and a 2,000 rupee residual." xmlns="http://www.w3.org/2000/svg"><text x="350" y="34" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#059669">Group X ₹50,000 vs group Y ₹42,000 a month (all values assumed)</text><text x="110" y="62" font-family="sans-serif" font-size="11.5" fill="#1e293b">the ₹8,000 raw gap = 16% of group X\'s pay</text><rect x="110" y="72" width="360" height="38" fill="#2563eb"/><text x="290" y="96" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#ffffff">explained ₹6,000</text><rect x="470" y="72" width="120" height="38" fill="#7c3aed"/><text x="530" y="96" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#ffffff">residual ₹2,000</text><text x="290" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">matched on schooling, experience, occupation</text><text x="530" y="132" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#7c3aed">candidate for discrimination</text><text x="350" y="164" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#334155">The residual is a candidate measure, not proof of discrimination.</text></svg>',
                },
              ],
            },
            {
              q: 'A state proposes to subsidise a certification course. Testing shows it adds nothing to measured productivity, yet graduates earn 12% more (assumed). In the signalling–screening framework, explain where the 12% comes from and evaluate the claim that the subsidy raises output.',
              solution: [
                'Take the given: measured productivity is identical for graduates and non-graduates.',
                'So the premium cannot reward skill created by the course — human capital is ruled out.',
                'Now take finishing to be cheap for the able and dear for the less able: the certificate separates types.',
                'Employers pay more because the certified pool is more productive on average — the premium prices the revealed type.',
                'Hence the subsidy pays for sorting; output does not rise, and the course\'s resources are a net cost.',
              ],
              answer: 'The premium is the value of the sorted pool; the subsidy buys sorting, not output.',
            },
            {
              q: 'For each register, taste-based and statistical discrimination, give the cause in one line and state whether a perfectly competitive market erodes it. Reason through the VMP logic.',
              solution: [
                'Taste-based: the employer dislikes the group and pays to avoid it, though members are equally productive.',
                'Under competition the refused workers sit below their VMP, so rivals hire them and undercut; the taste becomes a cost penalty and erodes with free entry.',
                'Statistical: the employer infers expected productivity from group averages because individual output is unseen.',
                'Competition does not supply the missing information, so the inference persists until information improves.',
                'Hence penalties suit the taste; better information suits the statistics.',
              ],
              answer: 'Taste-based discrimination is penalised by competition; statistical discrimination survives it on incomplete information.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter8: Chapter = {
  number: 8,
  slug: 'factor-markets',
  title: 'Factor Markets and Factor Pricing',
  summary:
    'The derived-demand logic for labour; the marginal-product arithmetic — VMP and MRP; the labour supply curve’s income-substitution honesty; the wage differentials register; land and capital priced by the same grammar; and the monopsony register named.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
}
