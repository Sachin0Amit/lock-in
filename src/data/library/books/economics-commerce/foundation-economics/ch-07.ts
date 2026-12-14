import type { Chapter, Lesson } from '../../../types'

/**
 * Foundation Economics — Chapter 7: GDP and the Macro Economy: First Pass
 *
 * LESSONS WRITTEN: 7.1 The GDP Idea, 7.2 The Expenditure Map, 7.3 The Twin Worries, 7.4 The Long-Run Question
 * Exposition original; figures code-computed SVG in the house palette.
 */

const lesson1: Lesson = {
  id: 'fecon-the-gdp-idea',
  number: '7.1',
  title: 'The GDP Idea',
  concepts: [
    'gross domestic product',
    'market value',
    'final and intermediate goods',
    'value added',
    'double counting',
    'flow versus stock',
    'what GDP leaves out',
    'activity versus wellbeing',
  ],
  objectives: [
    'State the definition of GDP and unpack each of its six key phrases',
    'Sort a given rupee flow into final, intermediate, second-hand or purely financial',
    "Compute a small economy's GDP by the final-goods rule and by value added, and show the two agree",
    'Name the main exclusions of GDP and explain why it measures activity rather than wellbeing',
  ],
  prerequisites: ['fecon-the-circular-flow'],
  blocks: [
    {
      kind: 'para',
      text: "In Lesson 2.4 you drew the circular flow: households spend, firms produce, and every rupee of spending returns as someone's income — spending, output and income are one flow seen from three windows. Since then this book has looked inside that circle, one market or firm at a time. Now the camera pulls all the way back: **how is the whole economy doing**?",
    },
    {
      kind: 'para',
      text: "The new question needs a single number for the whole flow — a thermometer for the economy. That number is the gross domestic product, GDP: governments take credit for its growth, oppositions attack it, markets move on it. Before you can join any of those arguments, you must know what it counts, how it is built — and what it leaves out on purpose.",
    },
    {
      kind: 'para',
      text: "This lesson builds the idea from the circular flow you already own. By the end you will compute a small economy's GDP with a pencil — and say which parts of life it cannot see.",
    },
    { kind: 'heading', text: 'One Number for a Whole Nation' },
    {
      kind: 'para',
      text: "The circular flow hands national accounting its central gift. Everything firms produce is bought by someone, and every rupee paid becomes somebody's income — wages, rent, interest, profit. Output, spending and income are the same flow of rupees counted at three windows; the whole craft of measuring an economy is built on that fact.",
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Definition of GDP',
      text: "Gross domestic product is said to be the market value of all final goods and services produced within a country during a given period. Thus, $\\text{GDP} = \\sum p_i \\times q_i$, summed over every final good or service produced at home in the period.",
    },
    {
      kind: 'para',
      text: 'Every phrase in the definition — **market value**, **final**, **goods and services**, **produced**, **within a country**, **during a given period** — is a small machine doing one precise job. Almost every mistake in this subject comes from forgetting one of these machines. We take them in turn.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Born in a Depression',
      text: "Governments began measuring national income in the 1930s, when the Great Depression forced them to see the whole economy, not guess at it. Simon Kuznets led the team that built the first comprehensive estimates for the United States Congress — work recognised with the 1971 Nobel Prize in Economics — and he warned from the start that a nation's welfare could not be read off its national income. This lesson ends with that warning.",
    },
    {
      kind: 'para',
      text: "Why so fussy? Because the rule must cover millions of trades — every sack of wheat, every bus ticket, every hour of an engineer's time. A rule for millions of cases needs hard edges, and each phrase is one.",
    },
    { kind: 'heading', text: 'Unpacking Every Word of the Definition' },
    {
      kind: 'para',
      text: '**Market value** solves an impossible problem of addition. A year of production holds sacks of wheat, scooters, metres of cloth, hours of surgery — and tonnes, units, metres and hours add up to nothing meaningful. The trick that makes GDP possible is to price every output in rupees: a haircut at ₹150 and a tuition hour at ₹300 add cleanly to ₹450, while one haircut plus one hour adds to nothing.',
    },
    {
      kind: 'para',
      text: 'The yardstick is honest but not innocent. Market prices weight each good by what buyers pay for it, not by how much it matters to a life: two crore on luxury watches counts exactly as much as two crore on textbooks. GDP counts rupees, and says so.',
    },
    {
      kind: 'para',
      text: '**Final** is the phrase that prevents the worst error in the subject, double counting. A good or service is said to be final if it is bought for final use during the period — neither resold nor used up in producing something else within the period. Thus, flour sold to a bakery is not final; the bread baked from it and sold to a family is. For example, over one year:',
    },
    {
      kind: 'list',
      items: [
        'flour bought by a bakery is intermediate — it vanishes into bread within the year;',
        'bread bought by a family is final — it is eaten, an end in itself;',
        'a delivery van bought by the bakery is final too — it produces for years, which makes it a capital good.',
      ],
      marker: 'roman',
    },
    {
      kind: 'para',
      text: "**Produced** means new output created inside the period, and this word strikes out two enormous classes of rupee flows. Second-hand sales: a 2019 scooter changing hands this year for ₹40,000 produces nothing new, so it does not enter this year's GDP. Purely financial trades: buying a hundred shares creates no good or service — you have swapped money for a paper claim on future profits — a transfer, not production. One nuance: the broker's commission pays for a service produced this year, so that part counts.",
    },
    {
      kind: 'para',
      text: "**Within a country** is a rule of location, not nationality. A car factory in Pune owned from Tokyo produces inside India's borders, so its output enters India's GDP; an Indian engineer in Dubai produces inside the Emirates, so hers enters their GDP. A nationality-based cousin exists — gross national income — but here we only need the geography rule: within the borders, whoever owns the producer.",
    },
    {
      kind: 'para',
      text: "**During a given period** tells you what kind of quantity GDP is: a flow, not a stock. Picture a water system: GDP is the litres flowing through the pipe per year; the country's machines, roads, buildings and dams are the water in the tank. The tank is a stock, measured at a moment; the pipe is a flow, measured per period. GDP is always rupees per year, never simply rupees.",
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Flow, Not a Stock',
      text: "GDP is measured per period, like a salary, not at a moment, like a bank balance. Mixing the two creates classic exam-style errors — adding a country's stock of factories to this year's output. Keep the tap and the tank apart and half the confusion of macroeconomics never starts.",
    },
    {
      kind: 'para',
      text: 'The figure below assembles these tests into one sorting routine you can run on any rupee flow you meet.',
    },
    {
      kind: 'figure',
      caption: "The sorting routine for any rupee flow: three tests — newly produced, produced here, final use — decide whether it enters this year's GDP; the standing traps are routed out at the gates.",
      svg: '<svg viewBox="0 0 880 512" width="100%" role="img" aria-label="Sorting a rupee flow through three tests to decide whether it enters GDP"><defs><marker id="fa1" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 z" fill="#d97706"/></marker><marker id="fa2" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 z" fill="#2563eb"/></marker></defs><text x="440" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1e293b">Does it enter GDP? Three tests decide</text><rect x="40" y="44" width="310" height="72" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="195" y="68" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">Test 1 · Newly produced this period?</text><text x="195" y="90" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">second-hand goods and share purchases fail here</text><line x1="350" y1="80" x2="422" y2="80" stroke="#d97706" stroke-width="2.5" marker-end="url(#fa1)"/><text x="388" y="72" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#d97706">No</text><line x1="195" y1="116" x2="195" y2="162" stroke="#2563eb" stroke-width="2.5" marker-end="url(#fa2)"/><text x="206" y="144" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb">Yes</text><rect x="430" y="44" width="420" height="72" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><text x="640" y="68" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#dc2626">OUT — nothing new was produced</text><text x="640" y="90" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">second-hand sales · shares and bonds · gifts of money</text><rect x="40" y="168" width="310" height="72" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="195" y="192" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">Test 2 · Produced within the country?</text><text x="195" y="214" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">location counts, not the nationality of the owner</text><line x1="350" y1="204" x2="422" y2="204" stroke="#d97706" stroke-width="2.5" marker-end="url(#fa1)"/><text x="388" y="196" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#d97706">No</text><line x1="195" y1="240" x2="195" y2="286" stroke="#2563eb" stroke-width="2.5" marker-end="url(#fa2)"/><text x="206" y="268" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb">Yes</text><rect x="430" y="168" width="420" height="72" rx="8" fill="#e2e8f0" stroke="#dc2626" stroke-width="2"/><text x="640" y="192" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#dc2626">OUT — it belongs to another country</text><text x="640" y="214" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">an Indian-owned plant abroad · work done abroad by residents</text><rect x="40" y="292" width="310" height="72" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="195" y="316" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">Test 3 · Bought for final use?</text><text x="195" y="338" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">not used up as an input, not resold on</text><line x1="350" y1="328" x2="422" y2="328" stroke="#d97706" stroke-width="2.5" marker-end="url(#fa1)"/><text x="388" y="320" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#d97706">No</text><line x1="195" y1="364" x2="195" y2="392" stroke="#2563eb" stroke-width="2.5" marker-end="url(#fa2)"/><text x="206" y="384" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb">Yes · final</text><rect x="430" y="292" width="420" height="72" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="640" y="316" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#7c3aed">No separate entry — it hides inside a final price</text><text x="640" y="338" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">wheat and flour are already inside the ₹80 of bread</text><rect x="40" y="396" width="810" height="64" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2.5"/><text x="445" y="420" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">Yes, final — it COUNTS in the GDP of this period</text><text x="445" y="442" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">bread for a household · a new delivery van for a firm · output made but unsold (inventories)</text><text x="440" y="488" text-anchor="middle" font-family="sans-serif" font-size="12" font-style="italic" fill="#059669">Never at any gate: unpaid home work, leisure, pollution damage — GDP is silent on all three.</text></svg>',
    },
    {
      kind: 'para',
      text: "A no at any gate routes the rupee out — into last year's GDP, another country's GDP, or no GDP at all. And unpaid home work, leisure and pollution damage never reach any gate: they never pass through a market. That silence gets a section below.",
    },
    {
      kind: 'example',
      title: 'Sort five rupee flows of one week',
      steps: [
        'Take the three tests: newly produced, produced here, final use.',
        'Bread bought by a household for ₹80 is new, home and final: it enters.',
        'Wheat bought by the miller for ₹20 is intermediate: it enters only inside the ₹80, never separately.',
        'A student buying shares transfers a paper claim: nothing new is produced.',
        'A man reselling his old scooter for ₹15,000 sells past output: nothing enters.',
        'A salon haircut for ₹150 is a service produced and sold now: it enters.',
        'Hence this week adds $80 + 150 = 230$ to GDP.',
      ],
      answer: '₹230 enters: bread and haircut only.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Gross domestic product (GDP)', def: 'The market value of all final goods and services produced within a country in a given period.' },
        { term: 'Market value', def: 'The rupee price at which a good or service trades — the common yardstick for adding unlike outputs.' },
        { term: 'Final good or service', def: 'A good or service bought for final use in the period — not resold, not used up in producing something else.' },
        { term: 'Intermediate good', def: 'A good bought by a producer to use up or transform within the period; it enters GDP only inside the final good.' },
        { term: 'Double counting', def: 'Counting the same output more than once by adding intermediate sales on top of the final sale that contains them.' },
      ],
    },
    { kind: 'heading', text: 'Three Ways Round One Circle' },
    {
      kind: 'para',
      text: 'Because output, spending and income are the same rupees seen from three windows, GDP can be measured at any of the three stations — careful systems measure at all three as a cross-check. Count at the producers: add the value added of every firm. Count at the buyers: add all spending on final home output. Count at the earners: add wages, rent, interest and profit.',
    },
    {
      kind: 'para',
      text: "One number, three routes — not a coincidence but the circular-flow identity at work. Every rupee of final output is bought by someone, so counting spending must reach the same total; every rupee of sales becomes somebody's income. If the routes disagreed, a rupee had fallen out of the circle somewhere.",
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One Circle, Three Stations',
      text: 'Production, spending and income are not three economies; they are one economy counted at three windows. Whenever you meet a GDP figure, ask which window it was counted at. This lesson counts at the production window; the next opens the spending window — the most used map in macroeconomics.',
    },
    {
      kind: 'para',
      text: 'In symbols:',
    },
    {
      kind: 'equation',
      latex: '\\text{GDP} = \\sum \\text{value added} = C + I + G + NX = \\text{wages} + \\text{rent} + \\text{interest} + \\text{profit}',
      note: 'The one circular flow counted at its three stations; the spending route unfolds in the next lesson.',
    },
    { kind: 'heading', text: 'A Worked Economy: From Wheat to Bread' },
    {
      kind: 'para',
      text: 'Now build an economy small enough to hold in your head. A farmer sells wheat to a miller for ₹20; the miller sells flour to a baker for ₹45; the baker sells bread to households for ₹80. The chain produces exactly one final good — the bread, worth ₹80. Such chains are the norm: your shirt and phone each sit at the end of one.',
    },
    {
      kind: 'example',
      title: 'Count the bread economy without double counting',
      steps: [
        'A farmer, a miller and a baker form one chain; the sales are wheat ₹20, flour ₹45, bread ₹80.',
        'Apply the final-goods rule: only the bread reaches a final user, so count ₹80.',
        'Take value added: farmer $20 - 0 = 20$; miller $45 - 20 = 25$; baker $80 - 45 = 35$.',
        'Add the stages: $20 + 25 + 35 = 80$.',
        'Hence GDP is ₹80 by either route; the tempting sum of sales, $20 + 45 + 80 = 145$, is wrong.',
      ],
      answer: 'GDP = ₹80 by the final-goods rule and by value added alike.',
    },
    {
      kind: 'para',
      text: 'The same economy as a ledger:',
    },
    {
      kind: 'table',
      caption: "The bread economy ledger: the value-added column, ₹80, is the chain's GDP; total sales, ₹145, double counts the wheat and the flour.",
      head: ['Stage', 'Sells', 'Sale value (₹)', 'Bought-in cost (₹)', 'Value added (₹)'],
      rows: [
        ['Farmer', 'wheat to the miller', '20', '0', '20'],
        ['Miller', 'flour to the baker', '45', '20', '25'],
        ['Baker', 'bread to households', '80', '45', '35'],
        ['Whole chain', 'one final good: bread', '145', '65', '80'],
      ],
    },
    {
      kind: 'para',
      text: "Read the ledger's cross-checks. The value-added column sums to ₹80, exactly the final sale. And total sales ₹145 minus bought-in cost ₹65 also gives ₹80. The naive ₹145 counts the wheat three times — alone, inside the flour's price, inside the bread's — and the flour twice.",
    },
    {
      kind: 'para',
      text: "The figure below is the picture to carry in your head: each stage's sale, purchase and value added, with the three chips meeting the price of bread exactly.",
    },
    {
      kind: 'figure',
      caption: 'The wheat–flour–bread chain as a ledger: each stage with its sale, purchase and value added; the value-added column (20 + 25 + 35) meets the final price (₹80), while the naive sum of sales (₹145) counts the wheat and flour again.',
      svg: '<svg viewBox="0 0 880 420" width="100%" role="img" aria-label="Ledger of the wheat flour bread chain with sales, purchases and value added at each stage"><defs><marker id="fb1" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 z" fill="#d97706"/></marker></defs><text x="440" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1e293b">One chain, three stages, one final price</text><rect x="30" y="52" width="220" height="190" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="140" y="78" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1e293b">FARMER</text><line x1="45" y1="90" x2="235" y2="90" stroke="#64748b" stroke-width="1.5"/><text x="48" y="114" font-family="sans-serif" font-size="13" fill="#1e293b">Sells wheat · ₹20</text><text x="48" y="140" font-family="sans-serif" font-size="13" fill="#1e293b">Buys inputs · ₹0</text><rect x="42" y="196" width="196" height="34" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="140" y="218" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">Value added ₹20</text><rect x="330" y="52" width="220" height="190" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="440" y="78" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1e293b">MILLER</text><line x1="345" y1="90" x2="535" y2="90" stroke="#64748b" stroke-width="1.5"/><text x="348" y="114" font-family="sans-serif" font-size="13" fill="#1e293b">Sells flour · ₹45</text><text x="348" y="140" font-family="sans-serif" font-size="13" fill="#1e293b">Buys wheat · ₹20</text><rect x="342" y="196" width="196" height="34" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="440" y="218" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">Value added ₹25</text><rect x="630" y="52" width="220" height="190" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="740" y="78" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1e293b">BAKER</text><line x1="645" y1="90" x2="835" y2="90" stroke="#64748b" stroke-width="1.5"/><text x="648" y="114" font-family="sans-serif" font-size="13" fill="#1e293b">Sells bread · ₹80</text><text x="648" y="140" font-family="sans-serif" font-size="13" fill="#1e293b">Buys flour · ₹45</text><rect x="642" y="196" width="196" height="34" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="740" y="218" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#334155">Value added ₹35</text><line x1="252" y1="147" x2="326" y2="147" stroke="#d97706" stroke-width="2.5" marker-end="url(#fb1)"/><text x="289" y="136" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#d97706">wheat ₹20</text><line x1="552" y1="147" x2="626" y2="147" stroke="#d97706" stroke-width="2.5" marker-end="url(#fb1)"/><text x="589" y="136" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#d97706">flour ₹45</text><line x1="740" y1="242" x2="740" y2="272" stroke="#d97706" stroke-width="2.5" marker-end="url(#fb1)"/><text x="726" y="262" text-anchor="end" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#d97706">bread ₹80 to households</text><rect x="30" y="280" width="820" height="118" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="440" y="304" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#1e293b">Two honest routes, one number — and one famous mistake</text><text x="60" y="330" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#334155">Final-goods rule</text><text x="60" y="352" font-family="sans-serif" font-size="13" fill="#1e293b">count only bread: ₹80</text><text x="340" y="330" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#334155">Value-added rule</text><text x="340" y="352" font-family="sans-serif" font-size="13" fill="#1e293b">20 + 25 + 35 = ₹80</text><text x="640" y="330" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626">Naive sum (wrong)</text><text x="640" y="352" font-family="sans-serif" font-size="13" fill="#dc2626">20 + 45 + 80 = ₹145</text><text x="440" y="382" text-anchor="middle" font-family="sans-serif" font-size="12" font-style="italic" fill="#059669">the wheat and the flour are already inside the price of bread</text></svg>',
    },
    {
      kind: 'para',
      text: 'The agreement is arithmetic, not luck. A short derivation shows why value added must equal the final sale:',
    },
    {
      kind: 'derivation',
      title: 'Value Added Adds Up to the Final Price',
      statement: "For the three-stage chain, the stages' value added must sum to the final sale — and the same argument works for any chain.",
      steps: [
        { label: 'Name the sales', formula: 'S_1 = 20, \\quad S_2 = 45, \\quad S_3 = 80', explanation: 'Each stage makes one sale in the year; the farmer buys nothing in.' },
        { label: 'State the rule', formula: 'V_i = S_i - \\text{(cost of bought-in inputs)}', explanation: 'Value added is what a producer adds on top of goods bought from the stage before.' },
        { label: 'Compute each stage', formula: 'V_1 = 20, \\quad V_2 = 45 - 20 = 25, \\quad V_3 = 80 - 45 = 35', explanation: 'Each sale, minus what was paid to the stage before.' },
        { label: 'Add the three stages', formula: 'V_1 + V_2 + V_3 = 20 + 25 + 35 = 80', explanation: 'The bought-in costs of later stages cancel the sale values of earlier ones, rupee for rupee.' },
        { label: 'Recognise the final sale', formula: 'S_3 = 80', explanation: 'The final price already contains every rupee of the earlier stages, once each.' },
      ],
      result: 'For any chain, value added sums to the final sale value: $V_1 + V_2 + V_3 = S_3 = 80$.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The ₹145 Mistake',
      text: 'Adding every sale in the economy counts most output several times over. If an exam-style question hands you the total sales of all firms as GDP, subtract intermediate consumption — everything firms bought from one another. ₹145 minus ₹65 leaves ₹80: the double counting is gone.',
    },
    {
      kind: 'para',
      text: "Scale this ledger up and you have the production method of national accounting: millions of chains, each contributing its value added. India's statisticians collect accounts from firms, farms and government departments, estimate the corners where accounts do not exist, and publish the national ledger.",
    },
    { kind: 'heading', text: 'What GDP Leaves Out' },
    {
      kind: 'para',
      text: 'Now the honesty lesson. GDP is a careful measure of market activity; it was never designed to measure wellbeing, and it does not pretend to. Five silences matter most.',
    },
    {
      kind: 'para',
      text: "Unpaid household work. A hired cook's meals enter GDP; a parent cooking the same meals at home produces nothing that enters it. Cleaning, child care and elder care are enormous, valuable activities outside any market, invisible to the number. A country that stops hiring help shows lower GDP while losing nothing real.",
    },
    {
      kind: 'para',
      text: "The informal sector. A large share of India's production and trade happens off the books: the kirana shop that keeps no accounts, the day labourer paid in cash, the pavement mechanic, barter between neighbours. Statisticians estimate these corners with surveys and adjustments, but the border is fuzzy and part of the flow escapes observation. For India this is a serious, much-debated measurement issue — the harder the activity is to see, the more it rests on estimation.",
    },
    {
      kind: 'para',
      text: 'Leisure. If a whole country switched to a six-day week, GDP would rise — and everyone would have lost a day. GDP counts the extra output and is silent on the time given up; two economies with identical GDP can offer very different amounts of free time.',
    },
    {
      kind: 'para',
      text: "Environmental damage. Chapter 5 gave you the name: an externality. A factory's output enters GDP; the smoke it releases enters nothing. Worse, GDP counts the scrubber the factory installs and the asthma medicines the neighbourhood buys — the damage itself is never subtracted. A country can run down its forests and rivers and still post a rising GDP: the number records activity, not cost.",
    },
    {
      kind: 'para',
      text: "Distribution. GDP per head is merely GDP divided by population — an average. An average can rise while most people stand still: one household gaining a hundred crore lifts GDP per head on paper for everyone. GDP cannot say who received the income, so it says nothing about poverty or inequality — those questions get their own tools later in this book.",
    },
    {
      kind: 'para',
      text: "So what does GDP claim? To measure the market activity of a country in one comparable number — and it does that job superbly: it moves with jobs, tax revenue and the resources a society can command. It does not claim to measure welfare, fairness or sustainability. Used as a thermometer for activity, it is excellent; used as a verdict on a nation's life, the wrong instrument.",
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A Thermometer, Not a Verdict',
      text: 'GDP tells you how hard the economic engine is running, not whether the journey is worth taking. Keep the two jobs separate and you will read every growth headline with the right amount of respect — and of suspicion.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Value added', def: "The sale value of a producer's output minus the cost of inputs bought from other producers." },
        { term: 'Flow', def: 'A quantity measured per period of time, such as income per year; GDP is a flow.' },
        { term: 'Stock', def: "A quantity measured at a point in time, such as the nation's accumulated machines and buildings." },
        { term: 'Informal sector', def: "Production and trade outside recorded accounts — a large, partly invisible part of India's economy." },
        { term: 'GDP per head', def: 'GDP divided by population — an average that conceals who receives the income.' },
        { term: 'National income accounting', def: "The rules by which statisticians measure a country's total output, income and spending." },
      ],
    },
    { kind: 'heading', text: 'Before You Move On' },
    {
      kind: 'para',
      text: "You can now state the definition of GDP and defend every word: market value as the yardstick, final to prevent double counting, produced to exclude second-hand and financial flows, within the country as a location rule, during a period as a flow. And you can compute a small economy's GDP at the production window; the other windows return the same number.",
    },
    {
      kind: 'para',
      text: 'You also know the honest limits: the market measures only what passes through it, and unpaid work, the informal economy, leisure, environmental damage and distribution all stay outside the number. GDP measures activity — never more.',
    },
    {
      kind: 'para',
      text: 'The next lesson opens the spending window into a full map and asks the question this one has been circling: who buys the output of an economy? The answer is four letters long — you will use it for the rest of the book.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-Style Sorting',
      text: "Classification questions are exam staples: a list of rupee flows, and you must say which enter GDP. Run the three tests in order — newly produced? produced here? final? — and the standing traps cannot fool you.",
    },
    {
      kind: 'formula',
      name: 'Value added',
      latex: '\\text{value added} = \\text{sale value} - \\text{cost of bought-in inputs}',
      note: 'The production window: each producer contributes only what it adds itself.',
    },
    {
      kind: 'formula',
      name: 'GDP by value added',
      latex: '\\text{GDP} = \\sum \\text{value added over all producers}',
      note: 'Equals the value of all final home output; the spending window returns the same number.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: "Which of these rupee flows enters India's GDP this year?",
          options: [
            'A used 2018 scooter resold this year',
            'Bread bought and eaten by a household',
            '₹50,000 of shares bought on the market',
            'Wheat bought by a flour mill',
          ],
          answer: 1,
          explain: 'The bread is a final good produced and sold in the period. The scooter is second-hand, the shares a transfer, the wheat intermediate — counted only inside the flour.',
        },
        {
          q: 'A miller buys wheat for ₹20 and sells flour for ₹45. Value added is:',
          options: ['₹20', '₹25', '₹45', '₹65'],
          answer: 1,
          explain: "Value added is sale value minus bought-in cost: $45 - 20 = ₹25$. ₹20 is the farmer's contribution, ₹45 the sale price, ₹65 the wheat counted twice.",
        },
        {
          q: 'Which of these enters the GDP of India?',
          options: [
            'Cars made in Detroit by an Indian-owned company',
            'Software services produced in Bengaluru by a foreign-owned firm',
            'Wheat grown in Australia and imported by Indian mills',
            'An Indian engineer working in Dubai',
          ],
          answer: 1,
          explain: "GDP follows location, not nationality: produced inside India counts, whoever owns the producer. The Detroit cars, Australian wheat and Dubai services belong to other countries' GDP.",
        },
        {
          q: 'GDP does NOT count which of the following?',
          options: ['A dinner at a restaurant', 'A haircut at a salon', 'A parent cooking dinner at home', 'A new fridge bought by a household'],
          answer: 2,
          explain: 'Home cooking is unpaid household work — real production that never passes through a market, so GDP is silent on it. The dinner, haircut and fridge are market purchases, so all three count.',
        },
        {
          q: 'A student adds every sale in the bread chain, $20 + 45 + 80 = ₹145$, and calls it GDP. What went wrong?',
          options: [
            'Nothing — ₹145 is GDP',
            'The price of bread should have been halved',
            'Intermediate sales were counted again inside later prices — double counting',
            'Services were forgotten',
          ],
          answer: 2,
          explain: 'The ₹145 counts the wheat three times and the flour twice — both already live inside the price of bread. Only final goods, or value added $20 + 25 + 35 = ₹80$, is correct.',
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
              q: "A dairy sells milk to a paneer maker for ₹60, who sells paneer to a restaurant for ₹110, which sells paneer dishes to diners for ₹200. Find this economy's GDP by the final-goods rule and by value added.",
              solution: [
                'Take the chain: milk ₹60, paneer ₹110, dishes ₹200 in one year.',
                'Apply the final-goods rule: only the dishes are final, so count ₹200.',
                'Take value added: dairy $60 - 0 = 60$; paneer maker $110 - 60 = 50$; restaurant $200 - 110 = 90$.',
                'Add: $60 + 50 + 90 = 200$.',
                'Hence GDP is ₹200 by both routes.',
              ],
              answer: 'GDP = ₹200 by either route.',
              figures: [
                {
                  caption: 'The paneer chain: value added 60 + 50 + 90 sums to the ₹200 of final dishes.',
                  svg: '<svg viewBox="0 0 760 226" width="100%" role="img" aria-label="The paneer chain as three boxes with sales and value added, summing to the final sale"><defs><marker id="fc1" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L8,4.5 L0,9 z" fill="#d97706"/></marker></defs><text x="380" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">The paneer chain: value added on the way to dinner</text><rect x="40" y="44" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="130" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">Dairy</text><text x="130" y="84" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">sells milk · ₹60</text><text x="130" y="104" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#334155">value added ₹60</text><rect x="300" y="44" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="390" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">Paneer maker</text><text x="390" y="84" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">sells paneer · ₹110</text><text x="390" y="104" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#334155">value added ₹50</text><rect x="560" y="44" width="180" height="84" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="650" y="64" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e293b">Restaurant</text><text x="650" y="84" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">sells dishes · ₹200</text><text x="650" y="104" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#334155">value added ₹90</text><line x1="222" y1="86" x2="296" y2="86" stroke="#d97706" stroke-width="2.5" marker-end="url(#fc1)"/><text x="259" y="76" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#d97706">₹60</text><line x1="482" y1="86" x2="556" y2="86" stroke="#d97706" stroke-width="2.5" marker-end="url(#fc1)"/><text x="519" y="76" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#d97706">₹110</text><rect x="40" y="150" width="700" height="56" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="390" y="174" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#1e293b">Final sale ₹200 = value added 60 + 50 + 90</text><text x="390" y="194" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b">only the dishes are final — the milk and the paneer live inside them</text></svg>',
                },
              ],
            },
            {
              q: "Say whether each flow enters this year's GDP of India, with one-line reasons: (i) a family cooks dinner at home; (ii) the same dinner at a restaurant for ₹900; (iii) shares worth ₹50,000; (iv) a ten-year-old flat for ₹40 lakh; (v) a new delivery van for ₹8 lakh.",
              solution: [
                'Run the three tests: newly produced, produced here, final.',
                'Home cooking never reaches a market: nothing enters.',
                'The restaurant dinner is a final service produced and sold this year: ₹900 enters.',
                'Shares transfer a paper claim, not production: nothing enters.',
                'The old flat is second-hand, produced years ago: nothing new now.',
                'The new van is a capital good produced this year and final: ₹8 lakh enters.',
                'Hence only the dinner and the van enter.',
              ],
              answer: 'Only the restaurant dinner (₹900) and the new van (₹8 lakh) enter GDP.',
            },
            {
              q: "A second-hand scooter changes hands for ₹60,000; the dealer charges the seller a ₹3,000 commission for finding the buyer. How much enters this year's GDP, and why?",
              solution: [
                'Take the scooter: produced in an earlier year, so its resale adds nothing.',
                'Take the commission: it buys a matching service produced this year.',
                'So the price stays out, and the commission enters.',
                'Hence ₹3,000 enters this year\'s GDP.',
              ],
              answer: '₹3,000 — the commission only, not the price of the scooter.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A farm sells cotton for ₹40 to a spinner; the spinner sells yarn for ₹90 to a weaver; the weaver sells cloth for ₹160 to a shirt maker; the shirt maker sells shirts for ₹300 to households. A barber earns ₹30 in haircuts. Find GDP by the final-goods rule and by value added.',
              solution: [
                'Take the chain plus the service: 40, 90, 160, 300, and haircuts 30.',
                'Split final from intermediate: shirts and haircuts are final; cotton, yarn and cloth are not.',
                'Take value added: farm 40; spinner $90 - 40 = 50$; weaver $160 - 90 = 70$; shirt maker $300 - 160 = 140$; barber 30.',
                'Add: $40 + 50 + 70 + 140 + 30 = 330$.',
                'Check: final goods $300 + 30 = 330$.',
                'Hence GDP is ₹330 by both routes.',
              ],
              answer: 'GDP = ₹330, identical by both routes.',
            },
            {
              q: "A mill sells flour worth ₹50 to a bakery. The bakery bakes bread worth ₹150 in total: ₹120 sold to households, ₹30 still on the shelf unsold at year end. Find this economy's GDP by both routes, and name where the unsold bread sits.",
              solution: [
                'Take output first: the bakery produced ₹150 of bread, sold or not.',
                'So take final output: sold ₹120 plus unsold ₹30, giving ₹150.',
                'Take value added: mill $50 - 0 = 50$; bakery $150 - 50 = 100$.',
                'Add: $50 + 100 = 150$.',
                'The unsold ₹30 sits in the bakery inventories — output of the year, waiting to be sold.',
                'Hence GDP is ₹150 by both routes.',
              ],
              answer: 'GDP = ₹150; the unsold bread is output of the year, sitting in inventories.',
            },
            {
              q: '(exam-style) A finance minister announces that GDP grew by six per cent this year, so the country is six per cent better off. Give three distinct reasons why the conclusion does not follow from the number.',
              solution: [
                'Take the claim apart: growth of measured market activity is being read as growth of wellbeing.',
                'First, GDP per head is an average: the gains may have gone to a few while most stand still.',
                'Second, it is silent on non-market life — unpaid home work, the informal economy, leisure — which can move the other way.',
                'Third, it subtracts no environmental damage: output may have grown by running down resources.',
                'So the six per cent is a statement about measured market activity, no more.',
                'Hence better-off does not follow; the number only hints.',
              ],
              answer: 'Distribution, non-market work and environmental cost sit outside GDP: it claims activity, not wellbeing.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson2: Lesson = {
  id: 'fecon-the-expenditure-map',
  number: '7.2',
  title: 'The Expenditure Map',
  concepts: [
    'expenditure identity',
    'consumption',
    'investment and inventories',
    'government purchases versus transfers',
    'net exports',
    'why imports are subtracted',
    'the two-car comparison',
    'expenditure shares of GDP',
  ],
  objectives: [
    'Write the expenditure identity and name the buyer behind each of its four letters.',
    'Sort any listed purchase into C, I, G, X or M, rejecting the two classic confusions: share-buying counted as investment, transfers counted as government purchases.',
    'Compute GDP from a component ledger and compute the share of each bin, checking that the shares sum to one.',
    'Show with the two-car comparison why an imported consumer good leaves home GDP unchanged.',
    'Explain why each letter of the identity is a policy handle for the chapters ahead.',
  ],
  prerequisites: ['fecon-the-gdp-idea'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 7.1 defined GDP as the market value of all **final** goods and services produced within a country\'s borders over a period, and met the circular-flow identity: what is produced is bought, and every rupee of buying is somebody\'s income. This lesson opens the buying side of the circle and turns it into a map, answering one plain question: **who buys the output?**',
    },
    {
      kind: 'para',
      text: 'The answer has exactly four parts. Whatever an economy produces is bought by households, by firms, by governments, or by buyers abroad — and anything produced but not sold is, by a convention met below, booked as the firm buying its own output. Give each buyer a letter, add the four letters, and you hold the most used equation in macroeconomics.',
    },
    { kind: 'heading', text: 'The Four Buyers and the Identity' },
    {
      kind: 'para',
      text: 'Picture one year of production in India: wheat and vegetables, lakhs of scooters and mixer-grinders, software, cement and steel. Every item is paid for by someone, and the national accounts ask one question — **who is doing the buying?** A household buying groceries lands in one bin; a firm buying a new machine in another; a government paying a contractor to resurface a highway in a third; a German firm buying Indian software in the fourth. The bins never overlap and never miss: every rupee of final spending has exactly one home.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The Expenditure Identity',
      text: 'GDP, measured from the expenditure side, is said to be the sum of the four buyer bins — consumption, investment, government purchases and net exports. Thus, $GDP = C + I + G + NX$. The letters never overlap and never miss, which makes the equation an identity: it holds by construction in every period, boom or bust.',
    },
    {
      kind: 'para',
      text: 'The figure below draws the map: four boxes, one for each kind of buyer; each arrow is the stream of rupees that buyer pays for final goods produced at home; and all four arrows drain into one lake, the year\'s GDP.',
    },
    {
      kind: 'figure',
      caption: 'The expenditure map. Four buyers — households (C), firms (I), governments (G) and the world (NX) — send their final-good rupees into one lake: GDP. Notice that the boxes are kinds of buyer, not kinds of good: the same scooter rides into two different boxes depending on who pays for it.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 520" width="100%" role="img" aria-label="Four expenditure boxes for households, firms, government and net exports, each with a letter badge and an Indian example, with arrows flowing into a central GDP box"><defs><marker id="arrp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 Z" fill="#d97706"/></marker></defs><rect x="24" y="28" width="372" height="104" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><circle cx="64" cy="80" r="26" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="64" y="87" text-anchor="middle" font-size="20" font-weight="700" fill="#1e293b">C</text><text x="104" y="64" font-size="14" font-weight="700" fill="#1e293b">Consumption — households</text><text x="104" y="88" font-size="12" fill="#334155">goods and services, durables included</text><text x="104" y="110" font-size="11.5" fill="#64748b">e.g. a family buys a mixer-grinder</text><rect x="24" y="152" width="372" height="104" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><circle cx="64" cy="204" r="26" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="64" y="211" text-anchor="middle" font-size="20" font-weight="700" fill="#1e293b">I</text><text x="104" y="188" font-size="14" font-weight="700" fill="#1e293b">Investment — firms</text><text x="104" y="212" font-size="12" fill="#334155">new machines, buildings, inventories</text><text x="104" y="234" font-size="11.5" fill="#64748b">e.g. a bakery installs a new oven</text><rect x="24" y="276" width="372" height="104" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><circle cx="64" cy="328" r="26" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="64" y="335" text-anchor="middle" font-size="20" font-weight="700" fill="#1e293b">G</text><text x="104" y="312" font-size="14" font-weight="700" fill="#1e293b">Government — all levels</text><text x="104" y="336" font-size="12" fill="#334155">goods, services, public construction</text><text x="104" y="358" font-size="11.5" fill="#64748b">e.g. a municipality repaves a road</text><rect x="24" y="400" width="372" height="104" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><circle cx="64" cy="452" r="26" fill="#e2e8f0" stroke="#7c3aed" stroke-width="2"/><text x="64" y="457" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">NX</text><text x="104" y="436" font-size="14" font-weight="700" fill="#1e293b">Net exports — the world</text><text x="104" y="460" font-size="12" fill="#334155">exports minus imports: X − M</text><text x="104" y="482" font-size="11.5" fill="#64748b">e.g. garments out, crude oil in</text><rect x="560" y="170" width="336" height="180" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="3"/><text x="728" y="216" text-anchor="middle" font-size="26" font-weight="700" fill="#1e293b">GDP</text><text x="728" y="242" text-anchor="middle" font-size="12.5" fill="#334155">the value of all final goods</text><text x="728" y="260" text-anchor="middle" font-size="12.5" fill="#334155">produced at home in the period</text><text x="728" y="306" text-anchor="middle" font-size="16" font-weight="700" fill="#7c3aed">GDP = C + I + G + NX</text><path d="M 404 80 Q 486 80 552 200" fill="none" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrp)"/><path d="M 404 204 Q 486 204 552 240" fill="none" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrp)"/><path d="M 404 328 Q 486 328 552 280" fill="none" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrp)"/><path d="M 404 452 Q 486 452 552 320" fill="none" stroke="#d97706" stroke-width="2.5" marker-end="url(#arrp)"/><text x="432" y="73" font-size="13" font-weight="700" fill="#d97706">C</text><text x="432" y="197" font-size="13" font-weight="700" fill="#d97706">I</text><text x="432" y="321" font-size="13" font-weight="700" fill="#d97706">G</text><text x="432" y="429" font-size="13" font-weight="700" fill="#d97706">NX</text></svg>',
    },
    {
      kind: 'equation',
      latex: 'GDP = C + I + G + NX',
      note: 'where C is consumption, I investment, G government purchases and NX net exports, all for the same period.',
    },
    {
      kind: 'para',
      text: 'One habit to build early: the letters sort by **buyer**, not by good. The same scooter is $C$ when a family buys it for the school run, and $I$ when a delivery start-up buys it for the parcel run. Who signs the cheque decides the bin — with one exception, houses, noted below.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Same Good, Two Bins',
      text: 'A car bought by a household is consumption; the identical car bought by a radio-taxi fleet is investment. The bin depends on the buyer, not the metal. Keep asking \'who paid, and for what use?\' and the sorting becomes automatic.',
    },
    { kind: 'heading', text: 'Consumption: What Households Buy' },
    {
      kind: 'para',
      text: 'The first and heaviest box. **Consumption** is the expenditure of households on final goods and services during a period. Groceries and restaurant meals, bus fares and mobile recharges, medicines — all of it lands in $C$. Recall from Lesson 7.1: the bakery\'s flour is intermediate, the family\'s bread is final, and only the family\'s bread bill enters the map.',
    },
    {
      kind: 'para',
      text: 'Consumption includes **durables** — goods that last years and yield services as they age. A refrigerator, a washing machine, a two-wheeler: the full price is booked in $C$ when the household pays it, not spread over the years of use. For example,',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'toothpaste — a non-durable, used up within weeks;',
        'a quarterly bus pass — a service consumed over three months;',
        'a washing machine — a durable, booked in full when bought;',
        'a monthly streaming subscription — each payment in that month\'s $C$.',
      ],
    },
    {
      kind: 'para',
      text: 'One household purchase does not land in $C$: a newly built house or flat. A dwelling is a capital good yielding housing services for decades, so residential construction is counted in $I$. A resale flat is in neither bin — it already existed, and buying it moves an existing asset between owners; so are second-hand scooters, existing plots and shares. That border between the real and the financial is the next box\'s whole lesson.',
    },
    {
      kind: 'para',
      text: 'How heavy is the $C$ box in India? Qualitatively, and worth saying firmly: consumption is the largest component of India\'s GDP by a wide margin, larger than the other three boxes combined. Festivals, harvests and household incomes move the growth number as nothing else does, which is why analysts track two-wheeler and fast-moving-goods sales as demand pulse-checks. A first pass needs only the ranking, and it ends with $C$.',
    },
    { kind: 'heading', text: 'Investment: New Capital, Not Share Certificates' },
    {
      kind: 'para',
      text: 'The second box is where the classic confusion lives. In the GDP map, **investment** is expenditure on **newly produced** capital goods — machines, equipment, factory sheds, computers — plus any change in firms\' inventories. Thus, $I$ = new fixed capital + the change in inventories. A bakery installing a new oven is investing; so is a builder completing a block of flats, because a dwelling is a capital good.',
    },
    {
      kind: 'para',
      text: '**Inventories** look like an accounting trick but are plain common sense. Suppose a steel mill produces ₹90 lakh of steel in a year and sells only ₹80 lakh of it. The unsold ₹10 lakh was produced, so it must appear in GDP: the firm is treated as buying its own unsold output, and that purchase is inventory investment. When stocks are later run down, the change is negative and subtracts. Nothing produced falls out of the ledger. For example,',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'a bakery installs a new ₹5 lakh oven — fixed capital;',
        'a mill ends the year holding ₹10 lakh of unsold steel — inventory build-up;',
        'a completed new flat — residential capital;',
        'a shop runs its stock down by ₹2 lakh — negative inventory investment.',
      ],
    },
    {
      kind: 'para',
      text: 'Now the trap. Everyday speech says \'I invested ₹2 lakh in shares\' or \'I invested in a second flat\'. In the GDP map neither is investment. Buying shares swaps one financial asset for another; no factory was built. Buying an existing flat transfers a good produced years ago; nothing new was produced. GDP investment is **real**: it requires new production of capital goods. Finance courses may call share-buying investment; the national accounts refuse.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Investment Is Not Buying Shares',
      text: 'Shares, existing flats and plots of land are trades in existing assets — nothing new is produced, so nothing enters GDP. Only newly produced capital goods and inventory build-ups count in $I$. Exam-style papers love the dressed-up version: \'a firm buys a second-hand machine from another firm\' — still not $I$, it was produced in an earlier period.',
    },
    { kind: 'heading', text: 'Government Purchases: Roads and Nurses, Not Pensions' },
    {
      kind: 'para',
      text: 'The third box belongs to governments — the Union, the states, and local bodies such as municipalities. **Government purchases** are government spending on final goods and services: salaries of civil servants, teachers in government schools and nurses in public hospitals (the government buying their labour services), stationery and vaccines, and the construction of highways and metro lines. The test: something was produced, and the government paid for it.',
    },
    {
      kind: 'para',
      text: 'What does **not** belong is the item most people reach for first: transfers. A pension, a scholarship, an interest payment on old debt — the government hands over purchasing power and receives no good or service in return. Nothing was produced, so nothing enters GDP. The money is not lost: it reaches households, and when the pensioner buys rice, the rice enters $C$. Transfers move claims; purchases buy output. For example,',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'a state government hires 500 nurses — a purchase of services, in $G$;',
        'a municipal corporation buys buses — a purchase of goods, in $G$;',
        'the Union government credits an old-age pension — a transfer, in none of the four boxes.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A Pension Is Not a Purchase',
      text: 'Government budgets blend two flows: purchases, which sit in $G$, and transfers, which sit outside GDP until the recipient spends them. When a question hands you \'government spending of ₹60 crore, of which ₹15 crore is pensions\', strip the transfers out before touching $G$. The same logic removes the sale of an old office building from $G$.',
    },
    { kind: 'heading', text: 'Net Exports: The World on Both Sides of the Counter' },
    {
      kind: 'para',
      text: 'The fourth box is the only one with a minus sign, and the minus is where nearly everyone stumbles. **Exports** ($X$) are goods and services produced at home and sold to buyers abroad: garments stitched in Tiruppur, software written in Bengaluru, basmati shipped to the Gulf. **Imports** ($M$) are goods and services produced abroad and bought by residents: crude oil, Korean phones, German machinery, a Thai holiday booked from Nagpur.',
    },
    {
      kind: 'para',
      text: '**Net exports** are said to be the value of exports minus the value of imports. Thus, $NX = X - M$. When exports exceed imports, net exports are positive; when imports exceed exports, they are negative — a normal state for many countries.',
    },
    {
      kind: 'para',
      text: 'Why subtract at all? The first three bins are sorted by buyer, and buyers do not check the factory\'s pin code. An Indian household that buys an imported phone has done consumption — the rupee lands in $C$. But the phone was produced abroad, so each of $C$, $I$ and $G$ carries foreign content. The correction: subtract the whole import bill once, and add exports separately — foreigners\' purchases sit in no domestic bin.',
    },
    {
      kind: 'derivation',
      title: 'Why Imports Enter With A Minus',
      statement: 'From the three domestic bins, which include foreign-made goods, we recover spending on home-made output.',
      steps: [
        {
          label: 'Split each bin by origin',
          formula: 'C + I + G = (C_{\\text{home}} + C_{\\text{imp}}) + (I_{\\text{home}} + I_{\\text{imp}}) + (G_{\\text{home}} + G_{\\text{imp}})',
          explanation: 'Every rupee of domestic spending buys a good made at home or a good imported from abroad.',
        },
        {
          label: 'Total the imports',
          formula: 'C_{\\text{imp}} + I_{\\text{imp}} + G_{\\text{imp}} = M',
          explanation: 'All imported goods bought by residents, whoever the buyer, make up the import bill.',
        },
        {
          label: 'Add foreign buyers',
          formula: 'Y = C_{\\text{home}} + I_{\\text{home}} + G_{\\text{home}} + X',
          explanation: 'Home output is bought by home buyers or foreign buyers; exports are the foreign bill for home goods.',
        },
        {
          label: 'Substitute and regroup',
          formula: 'Y = (C + I + G) - M + X = C + I + G + (X - M)',
          explanation: 'Replace home-made parts with the full bins minus imports; collect the trade terms.',
        },
      ],
      result: 'Spending on home output is the four-bin sum with imports netted out: $Y = C + I + G + NX$.',
    },
    {
      kind: 'para',
      text: 'Read the minus sign correctly: it is **geography, not judgement**. Subtracting $M$ does not say imports are harmful — imports are real goods that make buyers better off. It says only that GDP counts production at home, so the foreign-made content of $C + I + G$ must be stripped back out.',
    },
    {
      kind: 'formula',
      name: 'The expenditure identity',
      latex: 'GDP = C + I + G + NX',
      note: 'The total of the four buyer bins over the same period; recall it cold.',
    },
    {
      kind: 'formula',
      name: 'Net exports',
      latex: 'NX = X - M',
      note: 'Exports minus imports; negative when the world sells us more than we sell it.',
    },
    {
      kind: 'terms',
      items: [
        {
          term: 'Consumption (C)',
          def: 'Household spending on final goods and services, durables included; the largest component of India\'s GDP.',
        },
        {
          term: 'Durable goods',
          def: 'Goods yielding services for years, like a refrigerator; booked in full in C.',
        },
        {
          term: 'Investment (I)',
          def: 'Newly produced capital goods plus the change in inventories; shares and resale property do not count.',
        },
        {
          term: 'Inventories',
          def: 'Stocks held by firms; a build-up is investment because the output was produced, even if unsold.',
        },
        {
          term: 'Government purchases (G)',
          def: 'Government spending on goods and services — public salaries, goods, construction; transfers excluded.',
        },
        {
          term: 'Transfer payments',
          def: 'Payments with nothing received in return, like pensions; outside GDP until spent.',
        },
        {
          term: 'Exports (X)',
          def: 'Home-produced goods and services sold to buyers abroad.',
        },
        {
          term: 'Imports (M)',
          def: 'Foreign-produced goods and services bought by residents; they enter with a minus.',
        },
        {
          term: 'Net exports (NX)',
          def: 'Exports minus imports; negative when imports exceed exports.',
        },
        {
          term: 'Expenditure identity',
          def: 'GDP = C + I + G + NX: all final spending sorted by buyer.',
        },
        {
          term: 'Expenditure approach',
          def: 'Measuring GDP by adding the four buyer bins.',
        },
      ],
    },
    { kind: 'heading', text: 'A Worked Map and the Two-Car Test' },
    {
      kind: 'para',
      text: 'Numbers make the map solid. Take a small economy for one year, in ₹ lakh: consumption 600, investment 150, government purchases 150, exports 120, imports 130. The example turns the ledger into GDP, and the table lines up each bin\'s share.',
    },
    {
      kind: 'example',
      title: 'Compute GDP from the expenditure ledger (all values in ₹ lakh)',
      steps: [
        'The ledger gives $C = 600$, $I = 150$, $G = 150$, $X = 120$ and $M = 130$ for the year.',
        'Combine the trade items: $NX = X - M = 120 - 130 = -10$, a deficit of ₹10 lakh.',
        'Add the four bins: $GDP = 600 + 150 + 150 + (-10) = 890$.',
        'Hence the economy produced ₹890 lakh of output, with consumption about two-thirds of it.',
      ],
      answer: 'GDP = ₹890 lakh, with net exports of −₹10 lakh.',
    },
    {
      kind: 'table',
      caption: 'The expenditure ledger of the small economy, in ₹ lakh',
      head: ['Item', 'Letter', 'Value (₹ lakh)', 'Share of GDP'],
      rows: [
        ['Consumption', 'C', '600', '0.6742'],
        ['Investment', 'I', '150', '0.1685'],
        ['Government purchases', 'G', '150', '0.1685'],
        ['Exports', 'X', '120', '—'],
        ['Imports (subtracted)', 'M', '−130', '—'],
        ['Net exports', 'X − M', '−10', '−0.0112'],
        ['GDP', 'C + I + G + NX', '890', '1.0000'],
      ],
    },
    {
      kind: 'para',
      text: 'Exports and imports get no share of their own: they enter GDP only through net exports. The four bins that carry shares sum to exactly one, and the derivation below shows this is a law, not a coincidence.',
    },
    {
      kind: 'derivation',
      title: 'The Four Shares Sum To One',
      statement: 'Dividing the expenditure identity by GDP turns each bin into a share of home output.',
      steps: [
        {
          label: 'Divide both sides by GDP',
          formula: '\\frac{C}{Y} + \\frac{I}{Y} + \\frac{G}{Y} + \\frac{NX}{Y} = \\frac{Y}{Y} = 1',
          explanation: 'Write $Y$ for GDP and divide $Y = C + I + G + NX$ through by it.',
        },
        {
          label: 'Insert the ledger',
          formula: '\\frac{600}{890} + \\frac{150}{890} + \\frac{150}{890} + \\frac{-10}{890} = 1',
          explanation: 'Each bin of the ₹890 lakh economy divided by its own total.',
        },
        {
          label: 'Read the decimals',
          formula: '0.6742 + 0.1685 + 0.1685 - 0.0112 = 1.0000',
          explanation: 'Consumption takes about two-thirds and net exports a small negative sliver.',
        },
      ],
      result: 'The expenditure shares of GDP always sum to one: $C/Y + I/Y + G/Y + NX/Y = 1$.',
    },
    {
      kind: 'para',
      text: 'Now the test that fixes the import treatment in memory. Two cars, each worth ₹10 lakh: one rolls out of a factory in Chennai, the other off a ship at Mumbai\'s port. An Indian household buys one of each, in separate scenarios. The example works both; the figure sets them side by side.',
    },
    {
      kind: 'example',
      title: 'Two cars worth ₹10 lakh each: one made at home, one imported',
      steps: [
        'Start from the ledger above: $C = 600$, $I = 150$, $G = 150$, $X = 120$, $M = 130$, GDP $= 890$ (₹ lakh).',
        'Case 1, home-made car: a household buys it, so $C$ rises by 10 to 610 and nothing else moves.',
        'New GDP: $610 + 150 + 150 + (120 - 130) = 900$ lakh — up 10.',
        'Case 2, imported car: $C$ still rises to 610 — but the car was produced abroad, so $M$ rises to 140.',
        'New GDP: $610 + 150 + 150 + (120 - 140) = 890$. GDP is where it started.',
        'Hence the import\'s twin entries — up in $C$, up in $M$ — cancel: the world produced a car; we did not.',
      ],
      answer: 'Home-made car: GDP rises to ₹900 lakh. Imported car: GDP stays at ₹890 lakh.',
    },
    {
      kind: 'figure',
      caption: 'The two-car test. Both panels start from the same ledger, GDP = ₹890 lakh. In Panel A a home-made car raises C and GDP by ₹10 lakh each. In Panel B an imported car raises C and M together — net exports fall ₹10 lakh — and GDP does not move.',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 464" width="100%" role="img" aria-label="Two side-by-side ledgers: a car made in India raises GDP from 890 to 900, while an imported car raises C and M together and leaves GDP at 890"><rect x="16" y="24" width="430" height="416" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="36" y="54" font-size="15" font-weight="700" fill="#1e293b">Panel A · Car made in India</text><text x="36" y="74" font-size="12" fill="#334155">a household buys it for ₹10 lakh</text><g transform="translate(352,36)"><path d="M 3 21 L 10 10 Q 11 8 14 8 L 32 8 Q 35 8 36 10 L 43 21 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><rect x="1" y="21" width="44" height="4" rx="2" fill="#1e293b"/><circle cx="12" cy="27" r="4.5" fill="#1e293b"/><circle cx="34" cy="27" r="4.5" fill="#1e293b"/><text x="23" y="44" text-anchor="middle" font-size="10.5" fill="#334155">made in India</text></g><rect x="36" y="88" width="390" height="280" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><text x="52" y="112" font-size="12" font-weight="700" fill="#334155">Item</text><text x="292" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Before</text><text x="382" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">After</text><line x1="44" y1="120" x2="418" y2="120" stroke="#64748b" stroke-width="1.2"/><text x="52" y="141" font-size="12.5" fill="#1e293b">Consumption C</text><text x="292" y="141" text-anchor="middle" font-size="12.5" fill="#1e293b">600</text><text x="382" y="141" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">610</text><text x="52" y="175" font-size="12.5" fill="#1e293b">Investment I</text><text x="292" y="175" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="382" y="175" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="52" y="209" font-size="12.5" fill="#1e293b">Government G</text><text x="292" y="209" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="382" y="209" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="52" y="243" font-size="12.5" fill="#1e293b">Exports X</text><text x="292" y="243" text-anchor="middle" font-size="12.5" fill="#1e293b">120</text><text x="382" y="243" text-anchor="middle" font-size="12.5" fill="#1e293b">120</text><text x="52" y="277" font-size="12.5" fill="#1e293b">Imports M</text><text x="292" y="277" text-anchor="middle" font-size="12.5" fill="#1e293b">130</text><text x="382" y="277" text-anchor="middle" font-size="12.5" fill="#1e293b">130</text><text x="52" y="311" font-size="12.5" fill="#1e293b">Net exports NX</text><text x="292" y="311" text-anchor="middle" font-size="12.5" fill="#1e293b">−10</text><text x="382" y="311" text-anchor="middle" font-size="12.5" fill="#1e293b">−10</text><rect x="42" y="328" width="378" height="30" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="52" y="348" font-size="12.5" font-weight="700" fill="#1e293b">GDP = C + I + G + NX</text><text x="292" y="348" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">890</text><text x="382" y="348" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">900</text><text x="231" y="388" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">C rises 10 and GDP rises 10</text><text x="231" y="408" text-anchor="middle" font-size="11.5" fill="#64748b">the rupee stays in the home circle</text><rect x="474" y="24" width="430" height="416" rx="12" fill="#e2e8f0" stroke="#2563eb" stroke-width="2"/><text x="494" y="54" font-size="15" font-weight="700" fill="#1e293b">Panel B · Car imported</text><text x="494" y="74" font-size="12" fill="#334155">a household buys it for ₹10 lakh</text><g transform="translate(810,36)"><path d="M 3 21 L 10 10 Q 11 8 14 8 L 32 8 Q 35 8 36 10 L 43 21 Z" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/><rect x="1" y="21" width="44" height="4" rx="2" fill="#1e293b"/><circle cx="12" cy="27" r="4.5" fill="#1e293b"/><circle cx="34" cy="27" r="4.5" fill="#1e293b"/><text x="23" y="44" text-anchor="middle" font-size="10.5" fill="#334155">imported</text></g><rect x="494" y="88" width="390" height="280" rx="6" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><text x="510" y="112" font-size="12" font-weight="700" fill="#334155">Item</text><text x="750" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">Before</text><text x="840" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">After</text><line x1="502" y1="120" x2="876" y2="120" stroke="#64748b" stroke-width="1.2"/><text x="510" y="141" font-size="12.5" fill="#1e293b">Consumption C</text><text x="750" y="141" text-anchor="middle" font-size="12.5" fill="#1e293b">600</text><text x="840" y="141" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">610</text><text x="510" y="175" font-size="12.5" fill="#1e293b">Investment I</text><text x="750" y="175" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="840" y="175" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="510" y="209" font-size="12.5" fill="#1e293b">Government G</text><text x="750" y="209" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="840" y="209" text-anchor="middle" font-size="12.5" fill="#1e293b">150</text><text x="510" y="243" font-size="12.5" fill="#1e293b">Exports X</text><text x="750" y="243" text-anchor="middle" font-size="12.5" fill="#1e293b">120</text><text x="840" y="243" text-anchor="middle" font-size="12.5" fill="#1e293b">120</text><text x="510" y="277" font-size="12.5" fill="#1e293b">Imports M</text><text x="750" y="277" text-anchor="middle" font-size="12.5" fill="#1e293b">130</text><text x="840" y="277" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">140</text><text x="510" y="311" font-size="12.5" fill="#1e293b">Net exports NX</text><text x="750" y="311" text-anchor="middle" font-size="12.5" fill="#1e293b">−10</text><text x="840" y="311" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7c3aed">−20</text><rect x="500" y="328" width="378" height="30" rx="4" fill="#e2e8f0" stroke="#d97706" stroke-width="1.5"/><text x="510" y="348" font-size="12.5" font-weight="700" fill="#1e293b">GDP = C + I + G + NX</text><text x="750" y="348" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">890</text><text x="840" y="348" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">890</text><text x="689" y="388" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">C rises 10, M rises 10, NX falls 10</text><text x="689" y="408" text-anchor="middle" font-size="11.5" fill="#64748b">the rupee leaves the home circle</text></svg>',
    },
    {
      kind: 'para',
      text: 'One honest footnote: an Indian dealer selling an imported car does add home-produced services — the showroom, the paperwork, the delivery — so strictly speaking only the car\'s landed cost is the import. Our ledgers book the whole ₹10 lakh as imported to keep the arithmetic clean. The lesson survives: what raises GDP is value added at home, wherever the rupee starts.',
    },
    {
      kind: 'para',
      text: 'Notice what the two-car test teaches about the news. Household spending can roar ahead while GDP barely moves — if the extra spending drains into imports. \'Strong demand\' and \'strong domestic production\' are different sentences, and the map keeps them apart.',
    },
    { kind: 'heading', text: 'Why the Map Matters: Four Policy Handles' },
    {
      kind: 'para',
      text: 'If the identity were mere bookkeeping, it would still deserve a lesson. It is more: each letter of $GDP = C + I + G + NX$ is a **handle** policy genuinely pulls. A cut in the GST rate on two-wheelers aims at $C$; tax breaks for new factories aim at $I$; the Union Budget\'s capital expenditure line pulls $G$ — and through new roads and ports, $I$ too; a trade agreement opening European shelves to Indian textiles pulls $X$.',
    },
    {
      kind: 'para',
      text: 'The macro half of this book is a tour of the handles. Money and banking (Chapter 8) works on $I$: the interest rate is what a firm weighs before building. The government (Chapter 9) works on $G$, on the taxes that touch $C$, and on transfers that leave GDP untouched until spent. International trade (Chapter 10) works on $X$ and $M$. Each chapter could begin the same way: spread this map, then pull one handle.',
    },
    {
      kind: 'para',
      text: 'The map also upgrades your newspaper. \'Consumption demand is weakening\' means the heaviest box is sagging — and you know how heavy it is in India. \'Capex revival\' means the $I$ box is filling. \'Trade deficit widens\' means $NX$ has turned more negative, which by itself says nothing about GDP\'s direction. Four letters, one translation key.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Who Drew the Map?',
      text: 'The expenditure split became standard equipment when Second World War governments had to plan budgets at full employment, and was wired into official statistics by the national-account builders of the 1940s — Richard Stone\'s UK system earned the 1984 Nobel memorial prize in economics. India\'s National Statistical Office publishes the same C + I + G + NX split every quarter, which is why a newspaper can report a \'consumption-led slowdown\' at all.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'What Exam-Style Questions Do Here',
      text: 'Two confusions carry most of the marks: \'investment\' dressed up as share-buying or resale property, and \'government spending\' dressed up as G when a chunk is transfers. A third favourite is the imported consumer good — the two-car test in disguise. Build the strip-down reflex: strike the non-purchases, net the trade items, then add.',
    },
    {
      kind: 'formula',
      name: 'Expenditure shares',
      latex: '1 = \\frac{C}{Y} + \\frac{I}{Y} + \\frac{G}{Y} + \\frac{NX}{Y}',
      note: 'Divide the identity by GDP to read each bin as a share; the shares must always sum to one.',
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of the following counts as investment in the GDP accounts?',
          options: [
            'Sneha buys 200 shares of a steel company',
            'A steel firm builds a new rolling mill',
            'Ravi buys his neighbour\'s old flat',
            'The government credits an old-age pension',
          ],
          answer: 1,
          explain: 'Only the rolling mill is newly produced capital, so only it enters I. The shares and the resale flat are trades in existing assets; the pension is a transfer, outside GDP until spent.',
        },
        {
          q: 'A state government spends ₹60 crore: ₹45 crore on nurses\' salaries and ₹15 crore on pensions. How much enters government purchases G?',
          options: ['₹60 crore', '₹45 crore', '₹15 crore', '₹0 crore'],
          answer: 1,
          explain: 'The nurses\' salaries buy a produced service, so they are in G. Pensions are transfers — nothing is received in return — so they are excluded until pensioners spend them, when purchases enter C.',
        },
        {
          q: 'A family in Nagpur buys an imported phone for ₹50,000. What happens to India\'s GDP?',
          options: [
            'It rises by ₹50,000 because consumption rose',
            'It is unchanged, because C and M both rise by ₹50,000',
            'It falls by ₹50,000 because imports are a leakage',
            'It rises by ₹100,000, in C and in G',
          ],
          answer: 1,
          explain: 'C rises ₹50,000; but the phone was produced abroad, so M rises ₹50,000 and net exports fall likewise. The entries cancel: GDP is unchanged; subtracting M removes foreign output, it is not a penalty.',
        },
        {
          q: 'An economy reports C = 400, I = 120, G = 100, X = 60 and M = 90, in ₹ crore. GDP is:',
          options: ['₹590 crore', '₹770 crore', '₹680 crore', '₹530 crore'],
          answer: 0,
          explain: 'Net exports first: X − M = 60 − 90 = −30. Then GDP = 400 + 120 + 100 − 30 = 590. ₹770 adds imports; ₹680 ignores them; ₹530 forgets exports.',
        },
        {
          q: 'Why do imports enter the expenditure identity with a minus sign?',
          options: [
            'Because imports reduce national welfare',
            'Because the C, I and G bins include foreign-made goods, which must be removed to leave home production',
            'Because exports are always larger than imports',
            'Because imports are paid for in foreign currency',
          ],
          answer: 1,
          explain: 'The bins are sorted by buyer, and buyers purchase foreign goods too. Subtracting M strips the foreign content from C + I + G, while X adds home output bought by foreigners. The minus is geography, not welfare.',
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
              q: 'A small economy records, for one year: C = ₹800 crore, I = ₹200 crore, G = ₹250 crore, X = ₹180 crore and M = ₹230 crore. Compute net exports and GDP.',
              solution: [
                'Split the trade items: $NX = 180 - 230 = -50$ crore.',
                'Now add: $GDP = 800 + 200 + 250 + (-50) = 1200$ crore.',
                'Check: $800/1200 + 200/1200 + 250/1200 - 50/1200 = 1.000$.',
                'Hence GDP is ₹1,200 crore, with net exports of −₹50 crore.',
              ],
              answer: 'GDP = ₹1,200 crore; NX = −₹50 crore.',
              figures: [
                {
                  caption: 'The four bins as bars: consumption towers over the rest and net exports is the only negative bar; together they add to GDP of ₹1,200 crore.',
                  svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 250" width="100%" role="img" aria-label="Bar chart of expenditure components: C 800, I 200, G 250 and NX minus 50, adding to GDP of 1200 crore"><line x1="150" y1="24" x2="150" y2="204" stroke="#1e293b" stroke-width="1.5"/><text x="150" y="18" text-anchor="middle" font-size="11" fill="#1e293b">0</text><text x="150" y="222" text-anchor="middle" font-size="10.5" fill="#1e293b">₹ crore</text><rect x="150" y="32" width="368" height="28" fill="#2563eb"/><text x="100" y="51" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">C</text><text x="524" y="51" font-size="11.5" fill="#1e293b">800</text><rect x="150" y="76" width="92" height="28" fill="#334155"/><text x="100" y="95" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">I</text><text x="248" y="95" font-size="11.5" fill="#1e293b">200</text><rect x="150" y="120" width="115" height="28" fill="#d97706"/><text x="100" y="139" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">G</text><text x="271" y="139" font-size="11.5" fill="#1e293b">250</text><rect x="127" y="164" width="23" height="28" fill="#dc2626"/><text x="100" y="183" text-anchor="end" font-size="12" font-weight="700" fill="#1e293b">NX</text><text x="138.5" y="160" text-anchor="middle" font-size="11.5" fill="#dc2626">−50</text><text x="280" y="236" text-anchor="middle" font-size="12" fill="#334155">GDP = 800 + 200 + 250 − 50 = ₹1,200 crore</text></svg>',
                },
              ],
            },
            {
              q: 'The same government announces extra spending of ₹40 crore on old-age pensions and ₹25 crore on domestically produced vaccines. By how much do G and GDP rise?',
              solution: [
                'The pensions are a transfer, so they never enter G.',
                'So, G changes by zero.',
                'The vaccines are a purchase of home-produced goods: G and GDP rise by ₹25 crore.',
                'Hence G and GDP each rise by ₹25 crore.',
              ],
              answer: 'G and GDP each rise by ₹25 crore.',
            },
            {
              q: 'A household buys a scooter worth ₹1.2 lakh. Find the change in C, NX and GDP if the scooter is (a) made in India, (b) imported.',
              solution: [
                'Case (a): C rises ₹1.2 lakh and no import occurs, so NX is unchanged.',
                'So, GDP rises by ₹1.2 lakh.',
                'Case (b): C rises ₹1.2 lakh again, but the scooter was made abroad, so M rises ₹1.2 lakh.',
                'Now, NX falls ₹1.2 lakh, cancelling the rise in C.',
                'Hence in (a) GDP rises ₹1.2 lakh; in (b) it is unchanged.',
              ],
              answer: '(a) ΔGDP = +₹1.2 lakh; (b) ΔC = +₹1.2 lakh, ΔM = +₹1.2 lakh, ΔGDP = 0.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'An economy has GDP ₹2,000 crore, with C = ₹1,300 crore, I = ₹500 crore and G = ₹400 crore. Find net exports and interpret the sign.',
              solution: [
                'Split the identity: $NX = GDP - C - I - G$.',
                'Substitute: $NX = 2000 - 1300 - 500 - 400 = -200$ crore.',
                'Check: $1300 + 500 + 400 - 200 = 2000$, as required.',
                'Hence NX = −₹200 crore: residents bought more from the world than they sold.',
              ],
              answer: 'NX = −₹200 crore.',
            },
            {
              q: 'A mill produces flour worth ₹90 lakh and sells ₹80 lakh to households; take the flour as entirely the mill\'s value added. Find C, I and GDP.',
              solution: [
                'Households bought ₹80 lakh of final goods, so $C = 80$ lakh.',
                'The unsold ₹10 lakh was produced, so it enters as a rise in inventories.',
                'So, $I = 10$ lakh, all inventory investment.',
                'Now add: $GDP = C + I = 80 + 10 = 90$ lakh.',
                'Hence C = ₹80 lakh, I = ₹10 lakh, GDP = ₹90 lakh.',
              ],
              answer: 'C = ₹80 lakh, I = ₹10 lakh, GDP = ₹90 lakh.',
            },
            {
              q: 'From the ₹890 lakh economy (C = 600, I = 150, G = 150, X = 120, M = 130), a firm imports a machine worth ₹20 lakh and the government buys home-produced vaccines worth ₹15 lakh. Find the new GDP.',
              solution: [
                'Take the machine: an imported capital good, so I rises by 20 and M rises by 20.',
                'So, the entries cancel and the machine adds nothing to home output.',
                'Now the vaccines: G rises by 15 on home-produced goods, raising GDP by 15.',
                'Check the ledger: $GDP = 600 + 170 + 165 + (120 - 150) = 905$ lakh.',
                'Hence the new GDP is ₹905 lakh.',
              ],
              answer: 'GDP = ₹905 lakh: the machine adds 0, the vaccines add 15.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson3: Lesson = {
  id: 'fecon-the-twin-worries',
  number: '7.3',
  title: 'The Twin Worries',
  concepts: [
    'Inflation as a sustained rise in the general price level',
    'The Consumer Price Index basket',
    'Purchasing power and its quiet erosion',
    'Real versus nominal interest rates',
    'The labour force and the unemployment rate',
    'Lost output and the production possibility frontier',
    'The see-saw: a short-run first pass',
  ],
  objectives: [
    'Define inflation and distinguish it from a single good becoming dearer',
    'Compute a basket cost, turn it into an index with a base year, and read off the inflation rate',
    'Compute a first-pass real interest rate as nominal minus inflation',
    'Define the labour force and compute an unemployment rate over it',
    'Explain why unemployment wastes output, not only income, using the frontier idea',
  ],
  prerequisites: ['fecon-the-expenditure-map'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 7.2 mapped spending: GDP as C + I + G + NX. But a total alone cannot say whether life in that economy is going well. Two questions matter, the classic worries of macroeconomics. Are the rupees in people\'s pockets still buying what they used to buy? Are the people who want to work actually working? When prices rise too fast, money quietly loses its meaning; when willing hands sit idle, output is lost for good. These are the twin worries — inflation and unemployment — and this lesson takes a first pass at each: what it is, how it is measured, why it matters.',
    },
    {
      kind: 'heading',
      text: 'Inflation: When All Prices Drift Up Together',
    },
    {
      kind: 'para',
      text: 'Begin with what inflation is not. A single good becoming dearer — mangoes off-season, onions after a poor harvest — is a relative price change: one price climbing against the others, answered the ordinary way by planting more onions. Inflation is different: a sustained rise in the general price level, the whole carpet of prices rising together, year after year. When everything is dearer at once, there is no single crop to plant more of. The deep mechanism belongs to Macroeconomics, a later book on this shelf; here we need the idea, the gauge, and the arithmetic.',
    },
    {
      kind: 'para',
      text: 'How do we measure the rise of a whole carpet of prices? Statisticians fix a basket. The Consumer Price Index, or CPI, takes one unchanging basket of what a typical household buys and records its cost, period after period. If the same basket costs more this year than last, the general price level has risen. Hold quantities fixed, let only prices move, and the change in the bill is the change in the price level — the backbone of inflation measurement everywhere.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Inflation',
      text: 'Inflation is said to be a sustained rise in the general price level if the cost of a fixed basket of goods and services rises period after period. The inflation rate is the percentage change in the price index between two periods.',
    },
    {
      kind: 'para',
      text: 'Written with symbols: if the price index stands at $P_1$ last year and $P_2$ this year, the inflation rate is $\\pi = \\frac{P_2 - P_1}{P_1} \\times 100\%$. Thus, inflation is measured on the index of the whole basket, never on the price of a single item.',
    },
    {
      kind: 'para',
      text: 'For example, imagine the statistics office starts with a deliberately tiny basket, three lines, so every step can be shown in the open:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Rice: 40 kilograms, priced at ₹40 a kilogram',
        'Cloth: 20 metres, priced at ₹50 a metre',
        'Bus travel: 20 trips, priced at ₹30 a trip',
      ],
    },
    {
      kind: 'example',
      title: 'Compute this year\'s basket cost; then, with every price up 10%, next year\'s cost, the two index values, and the inflation rate',
      steps: [
        'Set up this year\'s bill: rice 40 × ₹40 = ₹1,600; cloth 20 × ₹50 = ₹1,000; bus 20 × ₹30 = ₹600.',
        'Add them: ₹1,600 + ₹1,000 + ₹600 = ₹3,200, this year\'s basket cost.',
        'Now, raise every price by 10%: rice ₹44, cloth ₹55, a bus trip ₹33.',
        'Recompute the same basket: 40 × ₹44 = ₹1,760; 20 × ₹55 = ₹1,100; 20 × ₹33 = ₹660.',
        'Add again: ₹1,760 + ₹1,100 + ₹660 = ₹3,520, next year\'s basket cost.',
        'Index it, this year as base: ₹3,520 ÷ ₹3,200 × 100 = 110, against 100.',
        'Hence inflation = (110 - 100) ÷ 100 = 10% — exactly the rise built into every price.',
      ],
      answer: 'The basket costs ₹3,200 then ₹3,520; the index goes from 100 to 110; inflation is 10%.',
    },
    {
      kind: 'table',
      caption: 'The same basket, priced in two years: only the prices change, never the quantities.',
      head: ['Basket item', 'Quantity', 'Price, Year 1', 'Cost, Year 1', 'Price, Year 2', 'Cost, Year 2'],
      rows: [
        ['Rice', '40 kg', '₹40', '₹1,600', '₹44', '₹1,760'],
        ['Cloth', '20 m', '₹50', '₹1,000', '₹55', '₹1,100'],
        ['Bus travel', '20 trips', '₹30', '₹600', '₹33', '₹660'],
        ['Basket cost', 'fixed', '—', '₹3,200', '—', '₹3,520'],
      ],
    },
    {
      kind: 'para',
      text: 'The table above is the same computation in ledger form, and the figure below walks the path from basket costs to the inflation rate. Notice what made the arithmetic honest: the quantities never changed, so only prices moved. And notice how the index works: the base year is scaled to 100 by definition, so Year 2\'s 110 says the basket now costs 1.10 times its base-year cost.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The CPI basket ledger. The same fixed basket — 40 kg rice, 20 m cloth, 20 bus trips — costs ₹3,200 in Year 1 and ₹3,520 in Year 2; with Year 1 as the base (index 100), Year 2 reads 110: inflation of 10%. No single item drives the rise — every price climbed, so the general level climbed.',
      svg: '<svg viewBox="0 0 760 460" width="100%" role="img" aria-label="CPI basket ledger: basket costs for two years, two index values, and a 10 percent inflation rate"><rect x="0" y="0" width="760" height="460" fill="#ffffff"/><text x="380" y="30" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">One basket, two years: the CPI ledger</text><rect x="24" y="48" width="712" height="176" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/><rect x="24" y="48" width="712" height="30" fill="#e2e8f0"/><rect x="592" y="78" width="144" height="146" fill="#e2e8f0"/><line x1="24" y1="78" x2="736" y2="78" stroke="#2563eb" stroke-width="1.2"/><line x1="24" y1="112" x2="736" y2="112" stroke="#2563eb" stroke-width="1.2"/><line x1="24" y1="146" x2="736" y2="146" stroke="#2563eb" stroke-width="1.2"/><line x1="24" y1="180" x2="736" y2="180" stroke="#2563eb" stroke-width="1.2"/><text x="104" y="68" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Basket item</text><text x="224" y="68" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Qty</text><text x="318" y="68" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Price Yr 1</text><text x="432" y="68" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Cost Yr 1</text><text x="542" y="68" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Price Yr 2</text><text x="664" y="68" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#1e293b">Cost Yr 2</text><text x="104" y="100" text-anchor="middle" font-size="12" fill="#1e293b">Rice (kg)</text><text x="224" y="100" text-anchor="middle" font-size="12" fill="#1e293b">40</text><text x="318" y="100" text-anchor="middle" font-size="12" fill="#1e293b">₹40</text><text x="432" y="100" text-anchor="middle" font-size="12" fill="#1e293b">₹1,600</text><text x="542" y="100" text-anchor="middle" font-size="12" fill="#1e293b">₹44</text><text x="664" y="100" text-anchor="middle" font-size="12" fill="#1e293b">₹1,760</text><text x="104" y="134" text-anchor="middle" font-size="12" fill="#1e293b">Cloth (m)</text><text x="224" y="134" text-anchor="middle" font-size="12" fill="#1e293b">20</text><text x="318" y="134" text-anchor="middle" font-size="12" fill="#1e293b">₹50</text><text x="432" y="134" text-anchor="middle" font-size="12" fill="#1e293b">₹1,000</text><text x="542" y="134" text-anchor="middle" font-size="12" fill="#1e293b">₹55</text><text x="664" y="134" text-anchor="middle" font-size="12" fill="#1e293b">₹1,100</text><text x="104" y="168" text-anchor="middle" font-size="12" fill="#1e293b">Bus trips</text><text x="224" y="168" text-anchor="middle" font-size="12" fill="#1e293b">20</text><text x="318" y="168" text-anchor="middle" font-size="12" fill="#1e293b">₹30</text><text x="432" y="168" text-anchor="middle" font-size="12" fill="#1e293b">₹600</text><text x="542" y="168" text-anchor="middle" font-size="12" fill="#1e293b">₹33</text><text x="664" y="168" text-anchor="middle" font-size="12" fill="#1e293b">₹660</text><text x="104" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">Basket cost</text><text x="432" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">₹3,200</text><text x="664" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">₹3,520</text><rect x="30" y="246" width="250" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="155" y="268" text-anchor="middle" font-size="11.5" fill="#1e293b">Year 1 basket cost</text><text x="155" y="291" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">₹3,200</text><line x1="280" y1="273" x2="306" y2="273" stroke="#d97706" stroke-width="2"/><polygon points="306,268 306,278 316,273" fill="#d97706"/><rect x="322" y="246" width="250" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="447" y="268" text-anchor="middle" font-size="11.5" fill="#1e293b">Index, Year 1 (base = 100)</text><text x="447" y="291" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">100</text><rect x="30" y="312" width="250" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="155" y="334" text-anchor="middle" font-size="11.5" fill="#1e293b">Year 2 basket cost</text><text x="155" y="357" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">₹3,520</text><line x1="280" y1="339" x2="306" y2="339" stroke="#d97706" stroke-width="2"/><polygon points="306,334 306,344 316,339" fill="#d97706"/><rect x="322" y="312" width="410" height="54" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="527" y="334" text-anchor="middle" font-size="11.5" fill="#1e293b">Index, Year 2 = 3,520 ÷ 3,200 × 100</text><text x="527" y="357" text-anchor="middle" font-size="16" font-weight="bold" fill="#7c3aed">= 110</text><rect x="30" y="390" width="700" height="56" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/><text x="380" y="413" text-anchor="middle" font-size="12.5" fill="#1e293b">Inflation rate = (110 - 100) ÷ 100</text><text x="380" y="436" text-anchor="middle" font-size="15" font-weight="bold" fill="#dc2626">= 10% a year</text></svg>',
    },
    {
      kind: 'derivation',
      title: 'From Basket Costs to the Inflation Rate',
      statement: 'How the two basket costs produce the index pair and the inflation rate.',
      steps: [
        { label: 'Price the basket in the base year', formula: 'C_1 = 40 \\times 40 + 20 \\times 50 + 20 \\times 30 = 3200', explanation: 'quantities fixed; only Year 1 prices enter' },
        { label: 'Price it again next year', formula: 'C_2 = 40 \\times 44 + 20 \\times 55 + 20 \\times 33 = 3520', explanation: 'same quantities, Year 2 prices' },
        { label: 'Scale to an index', formula: 'I_1 = 100, \\quad I_2 = \\frac{C_2}{C_1} \\times 100 = 110', explanation: 'cost measured against the base year' },
        { label: 'Read off inflation', formula: '\\pi = \\frac{I_2 - I_1}{I_1} \\times 100\% = 10\%', explanation: 'the percentage change of the index' },
      ],
      result: 'Thus, the index pair $(100, 110)$ says the basket costs 10% more: $\\pi = 10\%$.',
    },
    {
      kind: 'formula',
      name: 'Consumer Price Index',
      latex: 'CPI_t = \\frac{\\text{basket cost in year } t}{\\text{basket cost in the base year}} \\times 100',
      note: 'quantities held fixed; only prices move',
    },
    {
      kind: 'formula',
      name: 'Inflation rate',
      latex: '\\pi = \\frac{CPI_t - CPI_{t-1}}{CPI_{t-1}} \\times 100\%',
      note: 'the year-on-year percentage change of the price index',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'One dearer good is not inflation',
      text: 'A 40% jump in onion prices is a relative price change: onions got dearer against everything else. Inflation means the general level rose — the fixed basket as a whole costs more. Judge inflation by the basket, never by the loudest price in the news.',
    },
    {
      kind: 'heading',
      text: 'What Inflation Does: Eroding, Blurring, Redistributing',
    },
    {
      kind: 'para',
      text: 'Why worry about a rising price level? First, inflation erodes purchasing power — what each rupee buys. Take ₹5,000 held as cash through a year of 4% inflation: what cost ₹5,000 now costs ₹5,000 × 1.04 = ₹5,200, so the idle ₹5,000 buys only ₹5,000 ÷ 1.04 ≈ ₹4,808 of last year\'s goods — a silent loss of about 3.8%. Sellers of goods climb with the tide, and so do workers who renegotiate; the sitting ducks are cash and fixed nominal promises — pensions, annuities, loans at fixed rupee rates.',
    },
    {
      kind: 'para',
      text: 'The second damage is subtler: inflation blurs price signals. A price is information — a dearer good tells buyers to economise and producers to make more. That signalling works when prices move one against another. When the whole carpet rises together, a dearer good may only mean "the rupee is cheaper", not "this is scarcer, make more". Buyers and sellers waste effort telling the cases apart, rupee contracts become guesses, and long planning horizons — where investment lives — get harder to trust.',
    },
    {
      kind: 'para',
      text: 'The third effect is felt least but matters most: inflation redistributes. It helps borrowers with fixed-interest debt and hurts lenders, because a loan repaid at a fixed rupee rate is easy to honour with rupees that buy less. Between the two, someone must absorb the surprise of inflation, and the contract has already decided who: the lender. To size that transfer we need one tool — nominal versus real interest rates.',
    },
    {
      kind: 'derivation',
      title: 'The Real Interest Rate at First Pass',
      statement: 'How the nominal rate and inflation combine into the real rate a lender actually earns.',
      steps: [
        { label: 'Grow the loan in rupees', formula: '100 \\times (1 + 0.08) = 108', explanation: 'a ₹100 loan at a nominal 8% repays ₹108 next year' },
        { label: 'Grow the price of the old basket', formula: '100 \\times (1 + 0.05) = 105', explanation: 'at 5% inflation, last year\'s ₹100 basket now costs ₹105' },
        { label: 'Subtract to find the real gain', formula: '108 - 105 = 3', explanation: 'the surplus over merely standing still' },
        { label: 'State the first-pass rule', formula: 'r \\approx i - \\pi = 8\% - 5\% = 3\%', explanation: 'inflation subtracted from the nominal rate' },
      ],
      result: 'Thus, $r \\approx i - \\pi$: lending at 8% while prices rise 5% earns about 3% in real terms.',
    },
    {
      kind: 'example',
      title: 'A bank lends ₹10,000 for a year at 8% nominal. Inflation turns out to be 5%. Find the real interest rate, and check it in rupees.',
      steps: [
        'Take the nominal deal: the bank is repaid ₹10,000 × 1.08 = ₹10,800.',
        'Now, standing still requires ₹10,000 × 1.05 = ₹10,500 to buy last year\'s goods.',
        'Check the real gain: ₹10,800 - ₹10,500 = ₹300, which is 3% of the ₹10,000 lent.',
        'Hence the first-pass real interest rate is 8% minus 5% = 3%.',
      ],
      answer: 'Real rate ≈ 3%: about ₹300 of purchasing power gained on ₹10,000.',
    },
    {
      kind: 'formula',
      name: 'Real interest rate (first pass)',
      latex: 'r \\approx i - \\pi',
      note: 'nominal rate minus inflation; a close approximation at small rates',
    },
    {
      kind: 'para',
      text: 'A caveat for the careful: subtracting is a first-pass rule, not an exact identity. The exact real rate divides: $\\frac{1.08}{1.05} - 1 \\approx 2.9\%$, a shade under 3%, and the subtraction gets closer the smaller the rates. Give 3% at this level, knowing it is an approximation: 8% promised is not 8% earned when the rupee itself is shrinking.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Inflation picks quiet winners and losers',
      text: 'Unexpected inflation helps borrowers with fixed-interest debt and hurts lenders — repayments are fixed in rupees that now buy less. Nobody signs a loan expecting this transfer. That is why stable, predictable money is part of the institutional frame a growing economy needs — a theme the next lesson develops.',
    },
    {
      kind: 'heading',
      text: 'Unemployment: Willing Hands Without Work',
    },
    {
      kind: 'para',
      text: 'Now the second worry, and again begin with what it is not. Unemployment is not "not having a job". A full-time student, a retired teacher, a homemaker not seeking paid work — none of them is unemployed. Unemployment is wanting work, seeking work, and not finding it: without work, available to start, actively searching. Only when all three hold does a jobless person count as unemployed; jobless and not searching is outside the labour force altogether.',
    },
    {
      kind: 'para',
      text: 'That boundary gives the map every macro course uses. Divide the adult population into two groups. The labour force is everyone employed plus everyone unemployed — everyone working or looking for work. Everyone else — students, retirees, homemakers, the discouraged who have stopped searching — is outside the labour force and outside the gauge. The unemployment rate is the share of the labour force that is unemployed, and the figure below draws the whole map with numbers attached, so you can watch the rate computed on the map itself.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Unemployment and the labour force',
      text: 'A person is said to be unemployed if they are without work, available for work, and actively seeking it. The labour force collects the employed and the unemployed; everyone else is outside it.',
    },
    {
      kind: 'para',
      text: 'Written with symbols: the labour force $L$ is the employed $E$ plus the unemployed $U$, and the unemployment rate is $u = \\frac{U}{L} \\times 100\%$. Thus, the denominator is the labour force — never the whole population.',
    },
    {
      kind: 'para',
      text: 'For example, sort four residents of one town:',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'A shop clerk behind the counter: employed',
        'An engineering graduate sending out applications every week: unemployed',
        'A retired bus driver contentedly gardening: not in the labour force',
        'A homemaker not looking for paid work: not in the labour force',
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The labour-force map. Of 200 adults, 100 are in the labour force (80 employed + 20 unemployed) and 100 are outside it. The unemployment rate divides the unemployed by the labour force: 20 ÷ 100 = 20% — the 100 outside never enter the denominator.',
      svg: '<svg viewBox="0 0 760 450" width="100%" role="img" aria-label="Labour force map: 200 adults split into a labour force of 100 with 80 employed and 20 unemployed, and 100 not in the labour force; unemployment rate 20 percent"><rect x="0" y="0" width="760" height="450" fill="#ffffff"/><text x="380" y="28" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">The labour-force map of one town</text><rect x="280" y="44" width="200" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="380" y="66" text-anchor="middle" font-size="11.5" fill="#1e293b">Adult population</text><text x="380" y="90" text-anchor="middle" font-size="17" font-weight="bold" fill="#1e293b">200</text><path d="M380,100 L380,116" stroke="#d97706" stroke-width="2" fill="none"/><path d="M200,116 L570,116" stroke="#d97706" stroke-width="2" fill="none"/><path d="M200,116 L200,132" stroke="#d97706" stroke-width="2" fill="none"/><path d="M570,116 L570,132" stroke="#d97706" stroke-width="2" fill="none"/><rect x="90" y="132" width="220" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="200" y="154" text-anchor="middle" font-size="11.5" fill="#1e293b">In the labour force</text><text x="200" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">100 = 80 + 20</text><rect x="460" y="132" width="220" height="56" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/><text x="570" y="154" text-anchor="middle" font-size="11.5" fill="#1e293b">Not in the labour force</text><text x="570" y="178" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">100</text><text x="570" y="206" text-anchor="middle" font-size="10.5" fill="#64748b">students, retirees, those not</text><text x="570" y="222" text-anchor="middle" font-size="10.5" fill="#64748b">seeking paid work</text><path d="M200,188 L200,212" stroke="#d97706" stroke-width="2" fill="none"/><path d="M130,212 L330,212" stroke="#d97706" stroke-width="2" fill="none"/><path d="M130,212 L130,228" stroke="#d97706" stroke-width="2" fill="none"/><path d="M330,212 L330,228" stroke="#d97706" stroke-width="2" fill="none"/><rect x="35" y="228" width="190" height="56" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="130" y="250" text-anchor="middle" font-size="11.5" fill="#1e293b">Employed</text><text x="130" y="274" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e293b">80</text><rect x="235" y="228" width="190" height="56" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="330" y="250" text-anchor="middle" font-size="11.5" fill="#1e293b">Unemployed</text><text x="330" y="274" text-anchor="middle" font-size="16" font-weight="bold" fill="#7c3aed">20</text><text x="130" y="302" text-anchor="middle" font-size="10.5" fill="#334155">at work, producing GDP</text><text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="340" y="302" font-size="10.5" fill="#dc2626">seeking work, output lost</text><path d="M330,284 L330,318" stroke="#dc2626" stroke-width="1.8" fill="none"/><rect x="90" y="318" width="580" height="74" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/><text x="380" y="344" text-anchor="middle" font-size="12.5" fill="#1e293b">Unemployment rate = unemployed ÷ labour force</text><text x="380" y="372" text-anchor="middle" font-size="17" font-weight="bold" fill="#dc2626">= 20 ÷ 100 = 20%</text><text x="380" y="424" text-anchor="middle" font-size="11.5" font-style="italic" fill="#334155">The 100 outside the labour force never enter the denominator.</text></svg>',
    },
    {
      kind: 'para',
      text: 'Trace the two branches from the top. Down the left, the labour force is 100, split 80 employed and 20 unemployed; down the right, an equal 100 sit outside the gauge entirely. The rate is computed only inside the left branch — that is the point of the figure.',
    },
    {
      kind: 'example',
      title: 'A town has 80 employed adults, 20 unemployed adults and 100 adults not in the labour force. Find the unemployment rate.',
      steps: [
        'Set up the labour force: 80 employed + 20 unemployed = 100.',
        'Now, form the ratio: 20 ÷ 100 = 0.20, i.e. 20%.',
        'Check the trap: 20 ÷ 200 = 10% divides by the whole population and is not the unemployment rate.',
        'Hence the rate is 20%, even though only 10% of all adults are unemployed.',
      ],
      answer: 'Labour force 100; unemployment rate = 20 ÷ 100 = 20%.',
    },
    {
      kind: 'derivation',
      title: 'The Unemployment Rate',
      statement: 'How the labour-force counts combine into the unemployment rate.',
      steps: [
        { label: 'Collect the labour force', formula: 'L = E + U = 80 + 20 = 100', explanation: 'everyone working or looking' },
        { label: 'Form the share', formula: 'u = \\frac{U}{L} \\times 100\%', explanation: 'the unemployed as a share of the labour force' },
        { label: 'Substitute', formula: 'u = \\frac{20}{100} \\times 100\% = 20\%', explanation: 'one in five is seeking work' },
      ],
      result: 'Thus, $u = 20\%$: one in five members of the labour force wants work and cannot find it.',
    },
    {
      kind: 'formula',
      name: 'Unemployment rate',
      latex: 'u = \\frac{U}{L} \\times 100\% = \\frac{U}{E + U} \\times 100\%',
      note: 'divide by the labour force, never by the whole population',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The classic slip',
      text: 'Dividing the unemployed by the entire population understates the rate. The denominator is the labour force — those working or looking. Students, retirees and others not seeking work are outside this gauge, not inside it.',
    },
    {
      kind: 'heading',
      text: 'Idle Hands, Lost Output: Back to the Frontier',
    },
    {
      kind: 'para',
      text: 'A jobless household loses income — real and painful. But the economy as a whole loses something further, which no transfer can repair: the output those idle hands would have produced — cloth unwoven, deliveries undriven. GDP is simply lower than the country\'s resources allow. The wage, a transfer can return; the goods never made, nothing can.',
    },
    {
      kind: 'para',
      text: 'Chapter 2 drew exactly this picture with the production possibility frontier: the boundary of what an economy can produce with its resources fully and efficiently used. Full employment puts the economy on the frontier; unemployment plants it inside, producing less than its people, machines and land could produce. A recession, seen this way, is not a rest — it is scarcity made worse, output permanently missing. That is why macroeconomists treat high unemployment as waste, and why Chapter 2\'s frontier returns in macroeconomic clothing.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Inside the frontier',
      text: 'Unemployment is the clearest case of an economy inside its production possibility frontier: willing workers, idle machines, output forgone. The lost goods are not stored up for a better year — they are lost outright.',
    },
    {
      kind: 'heading',
      text: 'The Twin Worries as a See-Saw: First Pass Only',
    },
    {
      kind: 'para',
      text: 'Put the two worries side by side and a tension appears. When spending runs hot — shops busy, order books full — firms hire and unemployment falls, but with everyone bidding for the same workers and goods, prices drift upward. When spending cools, the arrows reverse: prices calm, but hiring slows and jobs thin out. Push one worry down and the other tends to pop up. Economists sometimes draw this first-pass tension as a see-saw: inflation on one seat, unemployment on the other, total spending rocking the plank.',
    },
    {
      kind: 'para',
      text: 'Use the picture honestly, though. The see-saw is a short-run relationship in the simple story, not a law of economics. In the long run the two can move together, or either can move while the other stays put; the true long-run relationship is subtler than any see-saw, and Macroeconomics, the next book on this shelf, owns that deep treatment. For a first pass, hold the picture and its label together: a see-saw, yes — and a short-run one.',
    },
    {
      kind: 'table',
      caption: 'The twin worries at a glance.',
      head: ['Worry', 'The gauge', 'Why it hurts', 'Who feels it first'],
      rows: [
        ['Inflation', 'CPI: cost of a fixed basket, indexed to a base year', 'rupees buy less; fixed incomes shrink; price signals blur', 'cash savers, pensioners, lenders at fixed rates'],
        ['Unemployment', 'unemployment rate: unemployed ÷ labour force', 'income lost to households; output lost to the economy', 'job-seekers first; the whole economy sits inside its frontier'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam-style tip',
      text: 'At this level, exam-style questions ask three computations: an index from a basket, a first-pass real rate, and an unemployment rate over the labour force. State each formula before substituting, and call the see-saw a short-run idea — examiners reward the honesty.',
    },
    {
      kind: 'heading',
      text: 'Carrying Both Gauges',
    },
    {
      kind: 'para',
      text: 'You now hold both gauges of macroeconomic health. Inflation is measured with a basket: fix the quantities, watch the bill, read the price level off the index. Unemployment is measured with the labour force: define who counts, take the share seeking work. You can do both computations from raw numbers, and say why each worries us — eroded purchasing power and blurred signals on one side; lost income and, beyond it, lost output on the other.',
    },
    {
      kind: 'para',
      text: 'Both worries, though, are about the short run — this year\'s prices, this year\'s jobs, the economy wobbling around its path. The deepest question in economics is about the path itself: what makes an economy produce more year after year, so that each generation lives better than the last? That is the long-run question, and it is where this chapter now turns.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Inflation', def: 'A sustained rise in the general price level, measured as the year-on-year percentage rise in the cost of a fixed basket of goods and services.' },
        { term: 'General price level', def: 'The average level of all prices in the economy, tracked by a price index rather than by any single good.' },
        { term: 'Consumer Price Index (CPI)', def: 'The cost of a fixed basket of goods and services bought by a typical household, expressed as an index with the base year set to 100.' },
        { term: 'Base year', def: 'The reference year whose basket cost is scaled to an index of exactly 100; all other years are measured against it.' },
        { term: 'Inflation rate', def: 'The percentage change in the price index from one period to the next.' },
        { term: 'Purchasing power', def: 'What a given amount of money can actually buy; inflation reduces the purchasing power of every rupee held or promised in fixed rupee terms.' },
        { term: 'Nominal interest rate', def: 'The interest rate stated in current rupees, before any adjustment for inflation.' },
        { term: 'Real interest rate', def: 'At a first pass, the nominal interest rate minus inflation: the true gain in purchasing power from lending.' },
        { term: 'Labour force', def: 'Everyone employed plus everyone unemployed: all adults either working or actively looking for work.' },
        { term: 'Unemployed', def: 'Without work, available for it, and actively seeking it; jobless but not searching does not count.' },
        { term: 'Unemployment rate', def: 'The unemployed as a share of the labour force: unemployed divided by employed plus unemployed, times 100 per cent.' },
        { term: 'Not in the labour force', def: 'Adults neither working nor seeking work: students, retirees, homemakers and others outside the job gauge.' },
        { term: 'See-saw', def: 'The first-pass short-run tension: hot spending lowers unemployment but raises inflation, and cooling does the reverse.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'Which of these is best described as inflation?',
          options: [
            'Mangoes become dearer for two summer months and cheapen again',
            'The whole basket of goods and services costs more, year after year',
            'Onions become dearer for a season after a poor harvest',
            'Petrol becomes dearer while bus fares stay unchanged',
          ],
          answer: 1,
          explain: 'Inflation is a sustained rise in the general price level — the whole basket, not one good. The mango, onion and petrol cases are single-item, seasonal or relative moves; all can occur with zero inflation.',
        },
        {
          q: 'A fixed basket costs ₹3,200 this year. Next year every price in it rises by 10%. If this year is the base year, the index next year is',
          options: ['105', '110', '112', '120'],
          answer: 1,
          explain: 'The new basket cost is ₹3,200 × 1.10 = ₹3,520, so the index is 3,520 ÷ 3,200 × 100 = 110. 120 would mean 20% inflation, 112 a 12% rise, 105 a 5% rise — none matches a uniform 10% rise in every price.',
        },
        {
          q: 'A deposit pays a nominal 8% while inflation runs at 5%. The first-pass real interest rate is',
          options: ['13%', '8%', '5%', '3%'],
          answer: 3,
          explain: 'First pass, the real rate is the nominal rate minus inflation: 8% minus 5% = 3%. 13% adds the two; 8% ignores inflation; 5% is just the inflation rate — the gain needed merely to stand still.',
        },
        {
          q: 'A town has 80 employed adults, 20 unemployed adults and 100 adults not in the labour force. Its unemployment rate is',
          options: ['10%', '20%', '25%', '50%'],
          answer: 1,
          explain: 'The labour force is 80 + 20 = 100, so the rate is 20 ÷ 100 = 20%. 10% wrongly divides by all 200 adults; 25% wrongly divides by the 80 employed; 50% has no valid reading here.',
        },
        {
          q: 'Beyond the income lost by jobless households, unemployment is a waste for the whole economy because',
          options: [
            'it permanently raises the general price level',
            'the output idle hands would have produced is lost forever, leaving the economy inside its frontier',
            'it reduces the number of people counted in the labour force',
            'it lowers the nominal interest rate',
          ],
          answer: 1,
          explain: 'Idle hands mean goods never get made: the economy produces inside its frontier, and lost output is not stored up. Seeking work is what puts a person in the labour force, and unemployment does not itself raise prices or lower interest rates.',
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
              q: 'A basket holds 30 kg of wheat at ₹30 a kilogram and 40 bus rides at ₹20 a ride this year. Next year wheat costs ₹36 a kilogram and a bus ride ₹21. Compute both basket costs, the index for next year (this year is the base), and the inflation rate.',
              solution: [
                'Take this year as the base: the basket costs 30 × ₹30 + 40 × ₹20 = ₹1,700.',
                'Now, reprice the same basket: 30 × ₹36 + 40 × ₹21 = ₹1,920.',
                'So, the index for next year = ₹1,920 ÷ ₹1,700 × 100 ≈ 112.9.',
                'Hence the inflation rate = (112.9 - 100) ÷ 100 ≈ 12.9% a year.',
              ],
              answer: 'Basket costs ₹1,700 then ₹1,920; index ≈ 112.9; inflation ≈ 12.9%.',
            },
            {
              q: 'A saver deposits ₹5,000 at 9% for a year, while inflation is 6%. Find the first-pass real interest rate and verify it in rupees.',
              solution: [
                'Split the nominal gain: the deposit grows to ₹5,000 × 1.09 = ₹5,450.',
                'Now, standing still needs ₹5,000 × 1.06 = ₹5,300 for the same goods.',
                'Check the real gain: ₹5,450 - ₹5,300 = ₹150, which is 150 ÷ 5,000 = 3%.',
                'Hence the first-pass real rate = 9% - 6% = 3%.',
              ],
              answer: 'Real interest rate ≈ 3%, a real gain of ₹150 on ₹5,000.',
            },
            {
              q: 'A district has 90 employed adults, 10 unemployed adults and 40 adults not in the labour force. Find the labour force and the unemployment rate.',
              solution: [
                'Split the adults: the labour force = 90 employed + 10 unemployed = 100.',
                'Now, the 40 not in the labour force stay outside the gauge.',
                'So, the unemployment rate = 10 ÷ 100 = 10%.',
                'Hence one in ten labour-force members is seeking work, in a district of 140 adults.',
              ],
              answer: 'Labour force 100; unemployment rate 10%.',
              figures: [
                {
                  caption: 'The district\'s labour-force map: 140 adults split 90 employed, 10 unemployed, 40 outside the labour force; the rate divides 10 by the labour force of 100.',
                  svg: '<svg viewBox="0 0 560 250" width="100%" role="img" aria-label="Mini labour force map: 140 adults, labour force 100 with 90 employed and 10 unemployed, 40 not in the labour force, unemployment rate 10 percent"><rect x="0" y="0" width="560" height="250" fill="#ffffff"/><rect x="180" y="10" width="200" height="44" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="280" y="27" text-anchor="middle" font-size="11" fill="#1e293b">Adults</text><text x="280" y="46" text-anchor="middle" font-size="14" font-weight="bold" fill="#1e293b">140</text><path d="M280,54 L280,68" stroke="#d97706" stroke-width="1.8" fill="none"/><path d="M150,68 L410,68" stroke="#d97706" stroke-width="1.8" fill="none"/><path d="M150,68 L150,82" stroke="#d97706" stroke-width="1.8" fill="none"/><path d="M410,68 L410,82" stroke="#d97706" stroke-width="1.8" fill="none"/><rect x="50" y="82" width="200" height="50" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="150" y="102" text-anchor="middle" font-size="11" fill="#1e293b">Labour force</text><text x="150" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">100 = 90 + 10</text><rect x="310" y="82" width="200" height="50" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/><text x="410" y="102" text-anchor="middle" font-size="11" fill="#1e293b">Not in labour force</text><text x="410" y="122" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">40</text><path d="M150,132 L150,150" stroke="#d97706" stroke-width="1.8" fill="none"/><path d="M100,150 L300,150" stroke="#d97706" stroke-width="1.8" fill="none"/><path d="M100,150 L100,166" stroke="#d97706" stroke-width="1.8" fill="none"/><path d="M300,150 L300,166" stroke="#d97706" stroke-width="1.8" fill="none"/><rect x="20" y="166" width="160" height="46" rx="8" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="100" y="186" text-anchor="middle" font-size="11" fill="#1e293b">Employed</text><text x="100" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">90</text><rect x="220" y="166" width="160" height="46" rx="8" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.5"/><text x="300" y="186" text-anchor="middle" font-size="11" fill="#1e293b">Unemployed</text><text x="300" y="206" text-anchor="middle" font-size="13" font-weight="bold" fill="#7c3aed">10</text><text x="280" y="240" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#dc2626">Rate = 10 ÷ 100 = 10%</text></svg>',
                },
              ],
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A student keeps ₹2,000 in cash through a year of 4% inflation. What does it buy at the end, in last year\'s terms, and what percentage of its value was lost?',
              solution: [
                'Take the price rise: what cost ₹2,000 a year ago now costs ₹2,000 × 1.04 = ₹2,080.',
                'So, the idle ₹2,000 buys ₹2,000 ÷ 1.04 ≈ ₹1,923 of last year\'s goods.',
                'Check the loss: ₹2,000 - ₹1,923 ≈ ₹77, about 3.8% of the holding.',
                'Hence idle cash loses roughly 3.8% of its value to inflation in a year.',
              ],
              answer: 'It buys what about ₹1,923 bought a year ago: a loss of roughly 3.8%.',
            },
            {
              q: 'A farmer borrows ₹50,000 at a fixed 7% for a year. Inflation turns out to be 10%. Who gains in real terms, and by about how much?',
              solution: [
                'Take the repayment: ₹50,000 × 1.07 = ₹53,500 due after a year.',
                'Now, standing still needs ₹50,000 × 1.10 = ₹55,000 to buy the same goods.',
                'So, the repayment runs ₹1,500 short of standing still: about 3% of the loan (first pass: 7% - 10% = -3%).',
                'Hence the surprise inflation shifts about 3% of the loan\'s purchasing power from lender to borrower.',
              ],
              answer: 'The borrower gains about 3% in real terms; the lender loses about the same.',
            },
            {
              q: 'Exam-style. The CPI of a country stands at 100 at the start, 110 after one year and 121 after two. Find the inflation rate in each year and the total rise in the price level over the two years.',
              solution: [
                'Split year 1: (110 - 100) ÷ 100 = 10%.',
                'Now, year 2: (121 - 110) ÷ 110 = 11 ÷ 110 = 10%.',
                'Check the path: prices multiplied by 1.10 twice, and 1.10 × 1.10 = 1.21.',
                'Hence the price level rises 21% over two years — compounding, not simple addition.',
              ],
              answer: '10% in each year; the price level ends 21% higher, not 20%.',
            },
          ],
        },
      ],
    },
  ],
}

const lesson4: Lesson = {
  id: 'fecon-the-long-run-question',
  number: '7.4',
  title: 'The Long-Run Question',
  concepts: [
    'The long-run question: growth, not fluctuations',
    'The four engines: labour, capital, technology, institutions',
    'Human capital',
    'Compounding of growth rates',
    'The rule of 72',
    'Level shifts versus growth-rate shifts',
    'India since the reforms era',
  ],
  objectives: [
    'State the long-run question and distinguish a growth trend from year-to-year fluctuations',
    'Name the four engines of growth and give a one-line example of each',
    'Verify doubling times with growth multiples: 3% doubles in about 24 years, 6% in about 12',
    'Use the rule of 72 and check it against compounding arithmetic',
    'Distinguish a one-off level shift from a change in the growth rate, and say why the difference compounds',
  ],
  prerequisites: ['fecon-the-gdp-idea'],
  blocks: [
    {
      kind: 'para',
      text: 'Lesson 7.3 left us with two gauges — inflation and unemployment — and both measure an economy wobbling around its path: prices a little too hot, jobs a little too scarce. This lesson turns from the wobble to the path itself. Some countries produce several times more per person than their grandparents\' generation did; others, over the same decades, barely more at all. On that difference rests most of what we mean by a country becoming rich or staying poor. The long-run question of economics is not why GDP rose this year or fell last year. It is what makes GDP grow year after year, decade after decade — and this lesson states the question, names the four engines a first pass gives us, and works the one piece of arithmetic that explains why the world watches growth rates so anxiously.',
    },
    {
      kind: 'heading',
      text: 'The Long-Run Question, Stated',
    },
    {
      kind: 'para',
      text: 'GDP rises in good years and stalls in bad ones; a monsoon fails, a festival peaks, the world economy sneezes. Those movements are fluctuations — the weather. Beneath the weather lies the climate: the slow path around which the yearly ups and downs wobble. The long-run question ignores the weather and asks about the climate. What makes an economy produce more year after year? Not a good harvest once, not a one-off boom, but a sustained rise in what the country can produce — generation after generation. That is economic growth.',
    },
    {
      kind: 'para',
      text: 'Growth of GDP can come from two places: more people producing, or more produced per person. Both count, and a first pass need not separate them. What we must separate is growth from blip. A single strong year leaves no trace on the following years; a higher growth rate, held for decades, transforms everything. Growth is about the trend of output, not its ups and downs, and the tool that measures the trend is the year-on-year growth rate.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Economic growth',
      text: 'Economic growth is said to be a sustained rise in what an economy produces if real GDP follows a rising trend over a long stretch of years. The growth rate is the percentage change in real GDP from one year to the next.',
    },
    {
      kind: 'para',
      text: 'Written with symbols: if real GDP is $Y_{t-1}$ last year and $Y_t$ this year, the growth rate is $g = \\frac{Y_t - Y_{t-1}}{Y_{t-1}} \\times 100\%$. Thus, growth is positive whenever output this year exceeds output last year — and it is sustained growth, many such years strung together, that answers the long-run question.',
    },
    {
      kind: 'formula',
      name: 'GDP growth rate',
      latex: 'g = \\frac{Y_t - Y_{t-1}}{Y_{t-1}} \\times 100\%',
      note: 'the year-on-year percentage change of real GDP',
    },
    {
      kind: 'para',
      text: 'One honest reminder about the word real. To compare two years\' output you must value both years\' production at the same prices — otherwise price rises masquerade as extra output. GDP stripped of price changes is real GDP, and every growth rate in this lesson is a real one. The mechanics of that stripping belong to the national accounts; here, "valued at the same prices" is all you need to carry.',
    },
    {
      kind: 'heading',
      text: 'The Four Engines: A First Pass',
    },
    {
      kind: 'para',
      text: 'Ask why one economy produces more each year and another does not, and four answers come back again and again, in every country and every century. First, labour: more workers — and healthier, better-skilled workers. Second, capital: more machines, roads and factories, produced by investment. Third, technology: better ways of doing things, more output from the same inputs. Fourth — the quiet one — institutions: the property rights, stable money and functioning courts that let the other three work. Everything deeper in growth economics elaborates one of these four; at a first pass, the four names are enough to organise your thinking.',
    },
    {
      kind: 'para',
      text: 'Labour grows in two ways, and the second matters more: in quantity, as a workforce grows, and in quality — health, knowledge, skill. Economists call that quality human capital, and it is built the way physical capital is: by investing, in nutrition, schooling and training, with returns that arrive over decades. A workforce that reads, recovers from illness and can learn new tools is a different engine from one that merely counts more hands. The figure below gathers all four engines into one picture, each pushing the same arrow.',
    },
    {
      kind: 'list',
      ordered: true,
      marker: 'roman',
      items: [
        'Labour: more workers, and healthier, better-skilled workers — human capital',
        'Capital: machines, roads, factories — produced means of production, built by investment',
        'Technology: better recipes — more output from the same inputs',
        'Institutions: property rights, stable money, functioning courts — the frame',
      ],
    },
    {
      kind: 'table',
      caption: 'The four engines at a glance, in an Indian register.',
      head: ['Engine', 'What it adds', 'One-line Indian register'],
      rows: [
        ['Labour and human capital', 'More hands, and healthier, better-schooled hands', 'A young workforce gaining schooling, nutrition and skills'],
        ['Capital and investment', 'Machines, roads, factories: produced means of production', 'Highways, power lines and factory floors built to last decades'],
        ['Technology', 'Better recipes: more output from the same inputs', 'High-yield seeds; digital payments that move money in seconds'],
        ['Institutions', 'The frame: rules that let the other three engines work', 'Courts that enforce contracts; a rupee that keeps its meaning'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The four engines of growth. Labour (with its human capital), capital (built by investment), technology and institutions all feed the same rising arrow — a GDP that grows year after year. Institutions are drawn as the frame: they do not produce output directly; they let the other three engines work.',
      svg: '<svg viewBox="0 0 760 480" width="100%" role="img" aria-label="Four engines of growth: labour and human capital, capital and investment, technology, and institutions, feeding one rising GDP arrow"><rect x="0" y="0" width="760" height="480" fill="#ffffff"/><text x="380" y="28" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">The four engines feed one arrow</text><rect x="30" y="48" width="310" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="45" y="74" font-size="13" font-weight="bold" fill="#1e293b">1 · Labour and human capital</text><text x="45" y="98" font-size="10.5" fill="#1e293b">More workers, and healthier,</text><text x="45" y="116" font-size="10.5" fill="#1e293b">better-skilled ones: schooling, health</text><rect x="30" y="152" width="310" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="45" y="178" font-size="13" font-weight="bold" fill="#1e293b">2 · Capital and investment</text><text x="45" y="202" font-size="10.5" fill="#1e293b">Machines, roads, factories:</text><text x="45" y="220" font-size="10.5" fill="#1e293b">built by investment, used for years</text><rect x="30" y="256" width="310" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5"/><text x="45" y="282" font-size="13" font-weight="bold" fill="#1e293b">3 · Technology</text><text x="45" y="306" font-size="10.5" fill="#1e293b">Better ways of doing things:</text><text x="45" y="324" font-size="10.5" fill="#1e293b">from high-yield seeds to digital payments</text><rect x="30" y="360" width="310" height="88" rx="10" fill="#e2e8f0" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="7 4"/><text x="45" y="386" font-size="13" font-weight="bold" fill="#1e293b">4 · Institutions: the frame</text><text x="45" y="410" font-size="10.5" fill="#1e293b">Property rights, stable money,</text><text x="45" y="428" font-size="10.5" fill="#1e293b">courts that enforce contracts</text><path d="M340,92 C420,92 430,200 478,200" stroke="#d97706" stroke-width="2" fill="none"/><path d="M340,196 C420,196 430,232 478,232" stroke="#d97706" stroke-width="2" fill="none"/><path d="M340,300 C420,300 430,264 478,264" stroke="#d97706" stroke-width="2" fill="none"/><path d="M340,404 C420,404 430,296 478,296" stroke="#d97706" stroke-width="2" fill="none"/><polygon points="472,195 472,205 484,200" fill="#d97706"/><polygon points="472,227 472,237 484,232" fill="#d97706"/><polygon points="472,259 472,269 484,264" fill="#d97706"/><polygon points="472,291 472,301 484,296" fill="#d97706"/><polygon points="572,122 630,122 601,78" fill="#7c3aed"/><rect x="590" y="120" width="22" height="52" fill="#7c3aed"/><rect x="480" y="172" width="250" height="170" rx="10" fill="#e2e8f0" stroke="#7c3aed" stroke-width="1.8"/><text x="605" y="244" text-anchor="middle" font-size="30" font-weight="bold" fill="#1e293b">GDP</text><text x="605" y="274" text-anchor="middle" font-size="11.5" fill="#1e293b">growing year after year,</text><text x="605" y="292" text-anchor="middle" font-size="11.5" fill="#1e293b">decade after decade</text><text x="605" y="366" text-anchor="middle" font-size="11" font-style="italic" fill="#334155">all four engines push the same arrow</text></svg>',
    },
    {
      kind: 'para',
      text: 'Capital is the engine you have already met in the accounts: Lesson 7.2\'s expenditure map carried investment as its own stream, the I in C + I + G + NX, and that stream is precisely the flow that adds to the stock of machines, roads and factories. Investment is costly in the short run — resources used to build machines cannot be consumed today, the classic trade of present goods for future ones. A country that invests a steady share of its GDP, decade after decade, piles up capital the way the next section\'s arithmetic piles up percentages.',
    },
    {
      kind: 'para',
      text: 'Technology is the recipe book: ways of combining inputs that squeeze more output from the same land, labour and machines — new seed varieties, new processes, new ways of organising work. Institutions, last, do not produce output directly at all. Property rights persuade a person to plant a tree whose fruit ripens in ten years; stable money persuades a lender to lend for twenty; functioning courts persuade a stranger to sign a contract with an unknown buyer. Institutions are the frame within which labour, capital and technology dare to operate. How the four interact is, at research depth, most of growth economics; that depth is for later books on this shelf.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Institutions are the frame, not a fifth engine',
      text: 'Property rights, stable money and functioning courts appear in no photograph of progress, yet without them nobody builds a factory, lends long, or plants for a harvest after the next election. Institutions do not push the arrow; they let the other three engines push it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'An investment year is not growth forever',
      text: 'Building a bridge adds to GDP once, and to the capital stock for decades — it raises the level of output. A permanently higher growth rate needs engines working year after year, not one heroic year. The last section of this lesson makes that distinction precise.',
    },
    {
      kind: 'heading',
      text: 'The Arithmetic of Compounding',
    },
    {
      kind: 'para',
      text: 'Why does the whole world watch growth rates — small percentages, seemingly dull — with such anxiety? Because growth compounds. A 3% economy is not 3% richer than its starting point each year; it is 3% richer than last year, every year, on a base that is itself growing 3% every year. Each year\'s gain is built on all the previous gains. The mathematics is elementary and its consequences are enormous, so this section does it slowly and honestly.',
    },
    {
      kind: 'para',
      text: 'Two claims will carry the weight, and both sound like guesses until you check them: at 3% a year an economy doubles in about 24 years, and at 6% a year it doubles in about 12. The checks need nothing beyond multiplication, done in the clever order called repeated squaring, and they are worth doing once by hand so the numbers become yours rather than borrowed.',
    },
    {
      kind: 'derivation',
      title: 'The Growth Multiple',
      statement: 'What one rupee of GDP becomes after t years of growing at rate g per year.',
      steps: [
        { label: 'Grow one year', formula: 'Y_1 = Y_0 \\times (1 + g)', explanation: 'each year\'s output is last year\'s plus g per cent of last year' },
        { label: 'Grow a second year on the first', formula: 'Y_2 = Y_0 \\times (1 + g)^2', explanation: 'the second year\'s percentage applies to the enlarged base' },
        { label: 'Repeat for t years', formula: 'Y_t = Y_0 \\times (1 + g)^t', explanation: 'the same multiplication, applied t times over' },
        { label: 'Specialise to 3% for 24 years', formula: '(1.03)^{24} \\approx 2.03', explanation: 'GDP ends at about 2.03 times its starting value' },
      ],
      result: 'Thus, $Y_t = Y_0 (1 + g)^t$: after $t$ years of growth at rate $g$, output is multiplied by $(1 + g)^t$.',
    },
    {
      kind: 'formula',
      name: 'Growth multiple after t years',
      latex: '\\text{multiple} = (1 + g)^t',
      note: 'each year builds on all previous years; this is compounding',
    },
    {
      kind: 'example',
      title: 'Verify that an economy growing at 3% a year roughly doubles its GDP in 24 years.',
      steps: [
        'Take the base: $1.03^{2} = 1.0609$.',
        'Square up: $1.03^{4} = 1.0609^{2} \\approx 1.1255$; $1.03^{8} = 1.1255^{2} \\approx 1.2668$; $1.03^{16} = 1.2668^{2} \\approx 1.6047$.',
        'Now, assemble 24 as 16 + 8: $1.03^{24} \\approx 1.6047 \\times 1.2668 \\approx 2.0328$.',
        'Check: 2.0328 sits just above 2, so the doubling arrives a shade inside 24 years.',
        'Hence 3% a year doubles GDP in about 24 years.',
      ],
      answer: '1.03 multiplied by itself 24 times is about 2.03: a doubling in about 24 years.',
    },
    {
      kind: 'example',
      title: 'Verify the faster claim the same way: 6% a year doubles GDP in about 12 years.',
      steps: [
        'Take the base: $1.06^{2} = 1.1236$.',
        'Square up: $1.06^{4} = 1.1236^{2} \\approx 1.2625$; $1.06^{8} = 1.2625^{2} \\approx 1.5938$.',
        'Now, assemble 12 as 8 + 4: $1.06^{12} \\approx 1.5938 \\times 1.2625 \\approx 2.0122$.',
        'Check: 2.0122 sits just above 2, so the doubling lands a shade inside 12 years.',
        'Hence 6% a year doubles GDP in about 12 years.',
      ],
      answer: '1.06 multiplied by itself 12 times is about 2.01: a doubling in about 12 years.',
    },
    {
      kind: 'equation',
      latex: '(1.03)^{24} \\approx 2.03 \\qquad (1.06)^{12} \\approx 2.01',
      note: 'a 3% economy doubles in about 24 years; a 6% economy in about 12',
    },
    {
      kind: 'table',
      caption: 'What ₹1 of GDP becomes, growing at 3% and at 6% a year.',
      head: ['Years from start', 'At 3% a year', 'At 6% a year'],
      rows: [
        ['0', '1.00', '1.00'],
        ['6', '1.19', '1.42'],
        ['12', '1.43', '2.01'],
        ['18', '1.70', '2.85'],
        ['24', '2.03', '4.05'],
      ],
    },
    {
      kind: 'para',
      text: 'The table above and the figure below carry the same numbers. Watch what the years do: at first almost nothing, then everything.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · Two compounding paths from one start. At 3% a year, GDP doubles by about year 24 (index ≈ 203). At 6% a year, it doubles by about year 12 (index ≈ 201) and doubles again by year 24 (index ≈ 405) — four times the start while the slow path has only just reached twice. Notice how the paths hug each other early on: compounding keeps its powder dry for the later years.',
      svg: '<svg viewBox="0 0 760 440" width="100%" role="img" aria-label="Two compounding growth paths: GDP index starting at 100, rising to about 203 after 24 years at 3 percent and to about 405 after 24 years at 6 percent, with doubling points marked"><rect x="0" y="0" width="760" height="440" fill="#ffffff"/><text x="380" y="24" text-anchor="middle" font-size="15" font-weight="bold" fill="#1e293b">Two growth paths from one start</text><line x1="70" y1="256.9" x2="710" y2="256.9" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="6 4"/><line x1="70" y1="153.8" x2="710" y2="153.8" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="6 4"/><line x1="70" y1="50.6" x2="710" y2="50.6" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="6 4"/><line x1="70" y1="36" x2="70" y2="360" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="360" x2="716" y2="360" stroke="#1e293b" stroke-width="1.6"/><text x="62" y="364" text-anchor="end" font-size="10.5" fill="#1e293b">100</text><text x="62" y="261" text-anchor="end" font-size="10.5" fill="#1e293b">200</text><text x="62" y="158" text-anchor="end" font-size="10.5" fill="#1e293b">300</text><text x="62" y="55" text-anchor="end" font-size="10.5" fill="#1e293b">400</text><line x1="70" y1="360" x2="70" y2="366" stroke="#1e293b" stroke-width="1.4"/><line x1="230" y1="360" x2="230" y2="366" stroke="#1e293b" stroke-width="1.4"/><line x1="390" y1="360" x2="390" y2="366" stroke="#1e293b" stroke-width="1.4"/><line x1="550" y1="360" x2="550" y2="366" stroke="#1e293b" stroke-width="1.4"/><line x1="710" y1="360" x2="710" y2="366" stroke="#1e293b" stroke-width="1.4"/><text x="70" y="382" text-anchor="middle" font-size="11" fill="#1e293b">0</text><text x="230" y="382" text-anchor="middle" font-size="11" fill="#1e293b">6</text><text x="390" y="382" text-anchor="middle" font-size="11" fill="#1e293b">12</text><text x="550" y="382" text-anchor="middle" font-size="11" fill="#1e293b">18</text><text x="710" y="382" text-anchor="middle" font-size="11" fill="#1e293b">24</text><text x="393" y="406" text-anchor="middle" font-size="12" fill="#1e293b">Years from today</text><text transform="rotate(-90 26 200)" x="26" y="200" text-anchor="middle" font-size="11" fill="#1e293b">GDP index (Year 0 = 100)</text><text x="76" y="248" font-size="10.5" fill="#334155">index 200: double the start</text><polyline points="70,360 177,347 283,332 390,316 497,298 603,277 710,254" fill="none" stroke="#334155" stroke-width="2.5"/><polyline points="70,360 177,333 283,299 390,256 497,201 603,132 710,46" fill="none" stroke="#7c3aed" stroke-width="2.5"/><circle cx="710" cy="254" r="6" fill="#ffffff" stroke="#334155" stroke-width="2.5"/><circle cx="390" cy="256" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/><circle cx="710" cy="46" r="5" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><text x="600" y="108" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#7c3aed">6% a year</text><text x="640" y="296" text-anchor="middle" font-size="12.5" font-weight="bold" fill="#334155">3% a year</text><text x="402" y="280" font-size="11" fill="#7c3aed">6% doubles by year 12</text><text x="700" y="236" text-anchor="end" font-size="11" fill="#334155">3% doubles by year 24</text><text x="704" y="30" text-anchor="end" font-size="10.5" fill="#7c3aed">doubles again by 24: about 405</text></svg>',
    },
    {
      kind: 'para',
      text: 'In the early years the two lines hug each other and the difference looks like nothing; by year 24 the fast economy stands at 405 against the slow one\'s 203 on a base of 100 — roughly twice as large, from nothing but three extra percentage points a year. The fast path has doubled twice while the slow path has doubled once.',
    },
    {
      kind: 'formula',
      name: 'Rule of 72 (doubling time)',
      latex: 't_{\\text{double}} \\approx \\frac{72}{g\%}',
      note: 'divide 72 by the growth rate in per cent: at 3%, about 24 years; at 6%, about 12',
    },
    {
      kind: 'derivation',
      title: 'Verifying the Rule of 72',
      statement: 'Checking the doubling-time shortcut against the compounding arithmetic at both rates.',
      steps: [
        { label: 'Take the rule at 3%', formula: '72 \\div 3 = 24 \\text{ years}', explanation: 'the rule\'s estimate of the doubling time' },
        { label: 'Check against compounding', formula: '(1.03)^{24} \\approx 2.03', explanation: 'just above a double, so the true time is a shade under 24 years' },
        { label: 'Take the rule at 6%', formula: '72 \\div 6 = 12 \\text{ years}', explanation: 'the rule\'s estimate at the faster rate' },
        { label: 'Check again', formula: '(1.06)^{12} \\approx 2.01', explanation: 'again just above a double, so a shade under 12 years' },
      ],
      result: 'Thus, the rule of 72 lands within about half a year of the exact doubling times at these rates — a good approximation, and worth saying so.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the world watches small numbers',
      text: 'Over 24 years, 3% multiplies GDP by about 2.03 while 6% multiplies it by about 4.05. Extend the horizon to 40 years and the multiples are about 3.3 against about 10.3: doubling once against doubling three times, within a single working lifetime. That is why half a percentage point makes headlines.',
    },
    {
      kind: 'heading',
      text: 'Level Shifts versus Growth-Rate Shifts',
    },
    {
      kind: 'para',
      text: 'The compounding arithmetic lets us name a distinction that organises every growth debate. A one-time event — a good monsoon, a bridge built, a gas field discovered — lifts the level of GDP once, and then the path continues with its old slope. A change in the growth rate — better schooling arriving every year, institutions that keep every engine turning — tilts the path itself, and the tilt compounds forever. The first kind is a level shift; the second is a growth-rate shift. Confusing the two is the commonest error in reading economic news.',
    },
    {
      kind: 'para',
      text: 'This is the arithmetic behind the anxiety. A policy that raises GDP once, however handsomely, spends its force in a single year. A policy that raises the growth rate, however modestly, repeats its favour every year, on a growing base, without end. Over decades, tiny differences in rates dominate huge differences in one-off lifts — which is why long-run economics, and the policy debates that never quite close, circle endlessly around fractions of a percentage point.',
    },
    {
      kind: 'example',
      title: 'A one-time push lifts GDP by 10% this year and nothing after, with growth otherwise at 3%. A quiet reform instead keeps the baseline but raises the growth rate to 4% forever. Compare both paths after 24 years with the 3% baseline.',
      steps: [
        'Take the baseline: 24 years at 3% multiply GDP by $1.03^{24} \\approx 2.03$.',
        'Now, the one-time push: multiply once by 1.10, then follow the same 3% path: $1.10 \\times 2.03 \\approx 2.24$.',
        'Check the reform path: 24 years at 4%: $1.04^{24} \\approx 2.56$.',
        'So, the splash ends at 2.24 against the baseline 2.03 — one-tenth richer, once and for all.',
        'Hence the quiet permanent change ends at 2.56, clearly past the splash, and pulls further ahead every year after.',
      ],
      answer: 'One-off path ≈ 2.24 times the start; reform path ≈ 2.56 times — the permanent rate change wins by year 24 and keeps widening the gap.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Level versus rate: the classic confusion',
      text: 'A single bridge, a single good harvest, a single discovery: each raises the level of GDP once. Only a change in the growth rate compounds. Ask of every policy claim: does it lift the path once, or tilt the path for good?',
    },
    {
      kind: 'heading',
      text: 'India\'s Story, Told Gently',
    },
    {
      kind: 'para',
      text: 'India\'s own recent history is the case in point, and it must be told here qualitatively — no invented statistics in a first-pass lesson. In the decades after Independence, India\'s growth rate was modest, so modest that slow growth became part of the country\'s economic identity. From the 1980s, and decisively after the reforms of 1991 — licensing rolled back, tariffs brought down, the economy opened to trade and investment — the growth rate stepped up, and broadly it stayed up: the same monsoons, the same people, a faster trend. Nothing in this lesson explains why the step happened; that is a question about the engines. What the arithmetic explains is what the step meant: a compounding machine shifted to a higher gear, and the gap between the old path and the new has been widening ever since.',
    },
    {
      kind: 'para',
      text: 'Notice what the qualitative telling concedes. A growth rate is a number, and this lesson deliberately supplies none for India: an honest first pass points at the shape of the story — a sustained rise in the growth rate since the reforms era — and leaves the measurement, the explanation and the debate to the courses that own them. That is the doorway: why growth rates differ, across countries and across decades, is one of the two great questions of Macroeconomics and of Development Economics, the later books on this shelf, and they take it in full depth.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The reforms era',
      text: 'In 1991 India liberalised: industrial licensing was rolled back, tariffs came down, and the economy opened to trade and investment. The decades that followed ran, broadly, at a higher growth trend than the decades before. Why the step came, and why it held, is one of the great questions of Development Economics — a later course on this shelf.',
    },
    {
      kind: 'heading',
      text: 'The First Pass, Complete',
    },
    {
      kind: 'para',
      text: 'With this lesson the first pass over the macro economy closes. You know what GDP is and how it is spent; you know the two short-run worries — inflation measured with a basket, unemployment measured with the labour force — and you now know the long-run question and the four engines a first answer gives: labour, capital, technology and the institutional frame that lets them work. The compounding arithmetic is the spine of it all: growth rates, however small, multiply forever.',
    },
    {
      kind: 'para',
      text: 'Keep two habits from this lesson. Whenever you hear a growth rate, think of its doubling time — divide 72 by the percentage, and check. Whenever you hear a policy praised, ask the sorting question: does it lift the level of GDP once, or does it tilt the growth rate for good? Readers who carry those two habits already think the way growth economists think; the deep treatments that follow will only add machinery.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Economic growth', def: 'A sustained rise in what an economy produces, seen as a long stretch of positive year-on-year growth in real GDP.' },
        { term: 'Growth rate', def: 'The percentage change in real GDP from one year to the next.' },
        { term: 'Real GDP', def: 'GDP valued at the prices of a single reference year, so that comparisons across years show volume changes, not price changes.' },
        { term: 'Labour (engine of growth)', def: 'The first engine: more workers, and healthier, better-skilled workers.' },
        { term: 'Human capital', def: 'The health, knowledge and skills embodied in workers, built by nutrition, schooling and training.' },
        { term: 'Physical capital', def: 'Produced means of production — machines, roads, factories — built by investment and used for years.' },
        { term: 'Technology (first pass)', def: 'The recipes of production: better ways of combining inputs to get more output from the same inputs.' },
        { term: 'Institutions', def: 'The rules of the game — property rights, stable money, functioning courts; the frame that lets the other engines work.' },
        { term: 'Compounding', def: 'Growth applied to an ever-larger base: each year\'s percentage gain builds on all previous gains.' },
        { term: 'Rule of 72', def: 'A quick approximation for doubling time: divide 72 by the growth rate in per cent.' },
        { term: 'Level shift', def: 'A one-time change in GDP that lifts the path once without changing its slope.' },
        { term: 'Doubling time', def: 'The number of years a growth rate needs to multiply GDP by two: about 24 years at 3%, about 12 at 6%.' },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check Your Understanding',
      items: [
        {
          q: 'The long-run question of this lesson asks',
          options: [
            'why GDP jumps in an unusually good year',
            'what makes an economy produce more year after year, decade after decade',
            'how to build a consumer price index',
            'how to bring unemployment down in a slump',
          ],
          answer: 1,
          explain: 'The long-run question is about the trend — sustained growth of real GDP — not the ups and downs around it. A good year is a fluctuation; the price index belongs to Lesson 7.3; unemployment in a slump is a short-run worry.',
        },
        {
          q: 'By the rule of 72, an economy growing at 3% a year doubles its GDP in roughly',
          options: ['8 years', '12 years', '24 years', '36 years'],
          answer: 2,
          explain: 'The rule says doubling time is about 72 divided by the growth rate: 72 ÷ 3 = 24 years, matching the check that $1.03^{24} \\approx 2.03$. 12 years is the answer at 6%; 36 years suits roughly 2%; 8 years would need about 9%.',
        },
        {
          q: 'Which of these is a level shift rather than a growth-rate shift?',
          options: [
            'a one-time discovery of natural gas that lifts GDP once by 5% and then nothing more',
            'a schooling reform that adds half a percentage point to the growth rate every year',
            'a permanent rise in the share of GDP invested each year',
            'a steady improvement in the enforcement of contracts',
          ],
          answer: 0,
          explain: 'A single discovery lifts the level of GDP once, and the path then resumes its old slope. The other three keep working year after year, tilting the path itself — they change the growth rate, and so they compound.',
        },
        {
          q: 'Two economies are identical today. One grows at 3% a year, the other at 6%. After 24 years, the 6% economy is roughly',
          options: ['the same size', '1.5 times the first', '2 times the first', '10 times the first'],
          answer: 2,
          explain: 'Over 24 years the 3% economy multiplies its GDP by about 2.03 and the 6% economy by about 4.05 — roughly twice as large, from doubling twice instead of once. Nothing big happens in any single year; the gap is pure compounding.',
        },
        {
          q: 'Which of these belongs to the engine called institutions?',
          options: ['More bulldozers at construction sites', 'A new high-yield variety of seed', 'Courts that enforce contracts quickly', 'More workers joining the labour force'],
          answer: 2,
          explain: 'Institutions are the frame — property rights, stable money, functioning courts. Bulldozers are capital, the seed is technology, and the new workers are labour.',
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
              q: 'Use the rule of 72 to estimate the doubling time at growth rates of 2%, 4% and 8% a year; then verify the 8% case with the growth multiple.',
              solution: [
                'Take the rule: doubling time is about 72 ÷ growth rate in per cent.',
                'So, at 2%: about 36 years; at 4%: about 18 years; at 8%: about 9 years.',
                'Now, verify the 8% case: $1.08^{2} = 1.1664$, so $1.08^{4} \\approx 1.3605$ and $1.08^{8} \\approx 1.8509$.',
                'Then $1.08^{9} \\approx 1.8509 \\times 1.08 \\approx 1.999$, essentially a doubling.',
                'Hence the rule\'s 9-year answer at 8% is confirmed by the arithmetic.',
              ],
              answer: 'About 36, 18 and 9 years; at 8%, nine years of growth multiply GDP by about 2.00.',
            },
            {
              q: 'Two economies start identical. A grows at 2% a year and B at 6% a year. Compare their sizes after 36 years.',
              solution: [
                'Split the work: 36 = 3 × 12, so each economy\'s multiple is its 12-year multiple, cubed.',
                'Take A: $1.02^{12} \\approx 1.268$, so A ends at about $1.268^{3} \\approx 2.04$ times the start.',
                'Now, B: $1.06^{12} \\approx 2.012$, so B ends at about $2.012^{3} \\approx 8.15$ times the start.',
                'Check the gap: 8.15 ÷ 2.04 ≈ 4.',
                'Hence after 36 years B is roughly four times as large as A — three doublings against one.',
              ],
              answer: 'A ends at about 2.04 times the start, B at about 8.15 times: B is about four times A.',
              figures: [
                {
                  caption: 'After 36 years: the 2% economy has multiplied its GDP by about 2.04, the 6% economy by about 8.15 — the same start, three doublings apart.',
                  svg: '<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="Bar comparison after 36 years: economy A at 2 percent growth reaches about 2.04 times its start; economy B at 6 percent reaches about 8.15 times"><rect x="0" y="0" width="560" height="300" fill="#ffffff"/><text x="280" y="24" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e293b">After 36 years</text><text x="66" y="34" font-size="10.5" fill="#64748b">size as a multiple of the start</text><line x1="60" y1="44" x2="60" y2="260" stroke="#1e293b" stroke-width="1.6"/><line x1="60" y1="260" x2="520" y2="260" stroke="#1e293b" stroke-width="1.6"/><rect x="140" y="210" width="90" height="50" fill="#334155"/><rect x="340" y="60" width="90" height="200" fill="#7c3aed"/><text x="185" y="200" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">2.04×</text><text x="385" y="50" text-anchor="middle" font-size="13" font-weight="bold" fill="#7c3aed">8.15×</text><text x="185" y="282" text-anchor="middle" font-size="11" fill="#1e293b">A: 2% a year</text><text x="385" y="282" text-anchor="middle" font-size="11" fill="#1e293b">B: 6% a year</text></svg>',
                },
              ],
            },
            {
              q: 'Classify each change under the engine it feeds: a new container port; mid-day meals in schools; a faster debt-recovery tribunal; a cheaper process for making steel.',
              solution: [
                'Take each item and ask what it adds: produced structures, human capacity, the frame, or better methods.',
                'So, the port is capital: a produced structure used in production for decades.',
                'Now, mid-day meals build healthier, better-schooled children: labour, through human capital.',
                'The tribunal shortens contract disputes: institutions, the frame that lets the others work.',
                'Hence the steel process is technology: a better recipe for the same output.',
              ],
              answer: 'Port: capital; mid-day meals: labour, via human capital; tribunal: institutions; steel process: technology.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'An economy grows at 3% a year. A reform lifts the growth rate to 4% forever. By roughly how much larger is GDP after 24 years than on the no-reform path?',
              solution: [
                'Split the comparison: reform path $1.04^{24}$ against baseline $1.03^{24}$.',
                'Take the two multiples: $1.03^{24} \\approx 2.03$ and $1.04^{24} \\approx 2.56$.',
                'Check the ratio: 2.56 ÷ 2.03 ≈ 1.26.',
                'Hence a one-point rise in the growth rate leaves the economy about 26% larger after 24 years, and the gap keeps widening.',
              ],
              answer: 'About 26% larger: 2.56 versus 2.03 times the start.',
            },
            {
              q: 'A one-time construction boom lifts GDP by 20% this year and nothing after, with growth otherwise at 3% a year. A quiet reform instead raises the growth rate from 3% to 4% permanently. Compare both against the 3% baseline after 24 years.',
              solution: [
                'Take the baseline: 24 years at 3% multiply GDP by $1.03^{24} \\approx 2.03$.',
                'Now, the one-time boom: multiply once by 1.20, then follow the same 3% path: 1.20 × 2.03 ≈ 2.44.',
                'Check the reform path: 24 years at 4%: $1.04^{24} \\approx 2.56$.',
                'So, the splash ends at about 2.44 and the quiet reform at about 2.56 — the rate change wins by year 24.',
                'Hence even a 20% one-off lift is overtaken within a working lifetime by a single point of growth.',
              ],
              answer: 'Boom ≈ 2.44 times the start; reform ≈ 2.56 times: the rate change wins and pulls further ahead each year.',
            },
            {
              q: 'Exam-style. The rule of 72 says an economy doubles in 9 years. Find the implied growth rate, verify the doubling with the growth multiple, and state one reason the rule is only an approximation.',
              solution: [
                'Take the rule in reverse: growth rate ≈ 72 ÷ 9 = 8% a year.',
                'Now, verify: $1.08^{2} = 1.1664$, so $1.08^{4} \\approx 1.3605$ and $1.08^{8} \\approx 1.8509$.',
                'So, $1.08^{9} \\approx 1.8509 \\times 1.08 \\approx 1.999$ — a doubling in nine years, as promised.',
                'Hence the rule approximates rather than computes: it rounds the exact compounding, and its accuracy drifts slightly at very small and very large rates.',
              ],
              answer: 'About 8% a year; 1.08 to the power 9 ≈ 2.00, so nine years doubles GDP; the rule rounds and drifts a little at extreme rates.',
            },
          ],
        },
      ],
    },
  ],
}

export const chapter7: Chapter = {
  number: 7,
  slug: 'gdp-and-macro-first-pass',
  title: 'GDP and the Macro Economy: First Pass',
  summary:
    'The GDP idea with the expenditure map — C, I, G and the external ledger; inflation and unemployment named as the twin worries; the central bank\u2019s rate register previewed; and the growth register told as the long-run question.',
  status: 'complete',
  plannedLessons: [],
  lessons: [lesson1, lesson2, lesson3, lesson4],
}
